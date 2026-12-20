// ===== Entidades: personajes, NPC con rutinas, tráfico y el Rezagado =====
import { toS, toN, VIEW, VIEW4, WS, dirFromTile, DIR_VEC } from '../iso.js';
import { POSE_INDEX, CH, SHEET, SHEET_ANIM } from '../art/characters.js';
import { paintProp } from '../art/props.js';
import { clamp, lerp, dist, pick } from '../util.js';

export class Character {
  constructor(id, art, shadowTex) {
    this.id = id; this.art = art; this.x = 0; this.y = 0; this.dir = 'S'; this.pose = 'idle'; this.frame = 0; this.animT = 0;
    this.radius = 0.22; this.visible = true; this.zBias = 0;
    this.view = new PIXI.Container(); this.view.__entity = true;
    this.shadow = new PIXI.Sprite(shadowTex); this.shadow.anchor.set(0.5);
    this.body = new PIXI.Sprite();
    this.setArt(art);
    this.view.addChild(this.shadow, this.body);
    this.stepT = 0;
  }
  // Hojas del modelo 2 a escala 1; personajes del generador antiguo (20×32) a escala del decorado
  setArt(art) {
    this.art = art;
    if (art.sheet) { this.body.anchor.set(0.5, ((art.foot ?? SHEET.FOOT) + 0.5) / (art.fh || SHEET.FH)); this.k = 1; }
    else { this.body.anchor.set(0.5, (CH - 1.5) / CH); this.k = art.kid ? 1.5 : WS; }
    this.body.scale.set(this.k); this.shadow.scale.set(art.sheet ? 1.3 : this.k * 0.75, art.sheet ? 1 : this.k * 0.6);
  }
  setPose(p) { if (this.pose !== p) { this.pose = p; this.frame = 0; this.animT = 0; } }
  animate(dt) {
    if (this.art.sheet) {
      const [, n, fps, hold] = SHEET_ANIM[this.pose] || SHEET_ANIM.idle;
      this.animT += dt * fps; this.frame = hold ? Math.min(n - 1, Math.floor(this.animT)) : Math.floor(this.animT) % n;
      return;
    }
    const fps = this.pose === 'walk' ? 8 : this.pose === 'run' ? 12 : this.pose === 'idle' ? 1.6 : 1;
    const n = this.pose === 'walk' || this.pose === 'run' ? 4 : this.pose === 'idle' ? 2 : 1;
    this.animT += dt * fps; this.frame = Math.floor(this.animT) % n;
  }
  refresh() {
    let tex, m = 1;
    if (this.art.sheet) {
      const [c0, n] = SHEET_ANIM[this.pose] || SHEET_ANIM.idle;
      tex = this.art.frames[VIEW4[this.dir]][c0 + Math.min(this.frame, n - 1)];
    } else {
      const [v, mm] = VIEW[this.dir]; m = mm;
      tex = this.art.frames[v][POSE_INDEX[this.pose + this.frame]];
    }
    if (this.body.texture !== tex) this.body.texture = tex;
    this.body.scale.x = m * this.k;
    const [sx, sy] = toS(this.x, this.y);
    this.view.position.set(Math.round(sx), Math.round(sy));
    this.view.zIndex = this.y * 100 + this.zBias + this.x * 0.001;
    this.view.visible = this.visible;
    this.shadow.visible = this.pose !== 'sit';
  }
  face(tx, ty) { const dx = tx - this.x, dy = ty - this.y; if (Math.hypot(dx, dy) > 0.05) this.dir = dirFromTile(dx, dy); }
  // Avanza hacia un punto; devuelve true al llegar
  stepTo(world, tx, ty, speed, dt, run = false) {
    const dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy);
    if (d < 0.06) { this.x = tx; this.y = ty; return true; }
    const s = Math.min(d, speed * dt);
    this.x += dx / d * s; this.y += dy / d * s;
    this.dir = dirFromTile(dx, dy); this.setPose(run ? 'run' : 'walk');
    return false;
  }
}

// ---------------------------------------------------------------- NPC
// Comportamientos: stand, sit, wander, patrol, visit, inside, leave, absent, shelter, ped
export class NPC extends Character {
  constructor(def, art, shadowTex, g) {
    super(def.id, art, shadowTex);
    this.def = def; this.g = g; this.scene = def.scene || 'street';
    this.state = 'absent'; this.actKey = null; this.task = null; this.path = null; this.waitT = Math.random() * 3; this.speed = def.speed || 1.45;
    this.bubbleCD = 0; this.chatCD = 5 + Math.random() * 10; this.talking = false;
  }
  get P() { return this.g.sceneDef(this.scene).points; }
  pt(name) { if (Array.isArray(name)) return name; const p = this.P[name]; return p ? p : [this.x, this.y]; }
  currentAct() {
    const h = this.g.clock.hourAbs;
    if (this.def.override) return this.def.override;
    const sched = (this.def.porDia && this.def.porDia[this.g.clock.day]) || this.def.schedule || []; // def.porDia[día]: horario propio de ese día
    let a = sched.find(s => h >= s.from && h < s.to) || { act: 'absent' };
    const w = this.g.weather;
    if (w.rain > 0.35 && this.g.sceneDef(this.scene)?.outdoor && this.def.rain && !['absent', 'inside'].includes(a.act)) {
      if (this.def.rain === 'shelter') a = { act: 'shelter', key: 'rainShelter' };
      else if (this.def.rain === 'inside') a = { act: 'inside', door: this.def.home, key: 'rainIn' };
      else if (this.def.rain === 'leave') a = { act: 'leave', run: true, key: 'rainLeave' };
    }
    return a;
  }
  nearestEdge() { const sd = this.g.sceneDef(this.scene); let best = sd.edges[0], bd = 1e9; for (const e of sd.edges) { const p = sd.points[e]; const d = dist(p[0], p[1], this.x, this.y); if (d < bd) { bd = d; best = e; } } return best; }
  appear(at) { const p = this.pt(at); this.x = p[0]; this.y = p[1]; this.state = 'out'; this.visible = true; this.g.attachNPC(this); }
  hide(state) { this.state = state; this.visible = false; this.path = null; this.task = null; this.g.detachNPC(this); }
  goTo(target, then, run = false) {
    const p = this.pt(target);
    if (this.scene === this.g.sceneId) this.path = this.g.world.findPath(this.x, this.y, p[0], p[1]); else this.path = [p];
    this.then = then; this.run = run;
  }
  // Coloca al NPC directamente en su actividad (al cargar un escenario)
  snap() {
    const a = this.currentAct(); this.actKey = null; this.path = null;
    if (a.act === 'absent' || a.act === 'leave') { this.hide('absent'); return; }
    if (a.act === 'inside') { this.hide('inside'); return; }
    const at = a.at || (a.pts && pick(a.pts)) || (a.act === 'patrol' && this.g.sceneDef(this.scene).patrol[0]) || (a.act === 'shelter' && this.g.sceneDef(this.scene).shelter[0]) || 'start';
    this.appear(at);
  }
  update(dt) {
    const g = this.g;
    this.bubbleCD -= dt; this.chatCD -= dt;
    if (this.talking) { this.setPose(this.sitting ? 'sit' : 'idle'); this.animate(dt); return; }
    const a = this.currentAct();
    const key = a.key || JSON.stringify(a);
    if (key !== this.actKey) { this.actKey = key; this.begin(a); }
    if (this.state !== 'out') return;
    // seguir ruta
    if (this.path && this.path.length) {
      this.sitting = false;
      const [tx, ty] = this.path[0];
      const sp = this.speed * (this.run ? 2 : 1);
      // ceder el paso al jugador
      const pl = g.player;
      // (si el jugador no se aparta en 1,2 s, sigue andando; antes el contador se reiniciaba y se quedaba clavado)
      if (g.sceneId === this.scene && dist(pl.x, pl.y, this.x, this.y) < 0.55 && dist(pl.x, pl.y, tx, ty) < dist(this.x, this.y, tx, ty)) { this.waitBlock = (this.waitBlock || 0) + dt; if (this.waitBlock < 1.2) { this.setPose('idle'); this.animate(dt); return; } }
      else this.waitBlock = 0;
      // si el último punto está ocupado por el jugador (que aparta a los que andan), llegar a su lado cuenta como llegar
      const ocupado = this.path.length === 1 && g.sceneId === this.scene && dist(pl.x, pl.y, tx, ty) < 0.7 && dist(this.x, this.y, tx, ty) < 1.1;
      if (ocupado || this.stepTo(g.world, tx, ty, sp, dt, this.run)) { this.path.shift(); if (!this.path.length) { this.path = null; const t = this.then; this.then = null; this.setPose('idle'); if (t) t(); } }
      if (g.sceneId === this.scene) { this.stepT -= dt; if (this.stepT <= 0 && dist(pl.x, pl.y, this.x, this.y) < 6) { this.stepT = this.run ? 0.17 : 0.3; g.audio.play('step', { vol: 0.015, wet: g.weather.wet > 0.3 }); } }
    } else {
      this.tick(a, dt);
      if (!this.sitting) this.setPose('idle'); else this.setPose('sit');
      // reaccionar al jugador
      const pl = g.player;
      if (g.sceneId === this.scene && !this.sitting && dist(pl.x, pl.y, this.x, this.y) < 1.8) this.face(pl.x, pl.y);
    }
    this.animate(dt);
  }
  begin(a) {
    this.task = null; this.waitT = 0.5 + Math.random();
    if (a.act === 'absent') { if (this.state === 'out') this.goTo(this.nearestEdge(), () => this.hide('absent')); else this.hide('absent'); return; }
    if (a.act === 'inside') { const door = a.door || this.def.home; if (this.state === 'out') this.goTo(door, () => this.hide('inside')); else this.hide('inside'); return; }
    if (a.act === 'leave') {
      const edge = a.edge || this.nearestEdge();
      if (this.state === 'inside') this.appear(this.def.home);
      else if (this.state === 'absent') { this.hide('absent'); return; }
      this.goTo(edge, () => this.hide('absent'), a.run); return;
    }
    // actividades en exterior: aparecer si hace falta
    if (this.state === 'inside') this.appear(a.door || this.def.home || this.nearestEdge());
    else if (this.state === 'absent') this.appear(a.spawn || this.edgeNear(a));
    this.sitting = false;
    if (a.act === 'stand' || a.act === 'sit') this.goTo(a.at, () => { this.dir = a.dir || this.dir; if (a.act === 'sit') { const p = this.pt(a.at); this.x = p[0]; this.y = p[1]; this.sitting = true; } });
    if (a.act === 'shelter') { const sh = this.g.sceneDef(this.scene).shelter; let best = sh[0], bd = 1e9; for (const s of sh) { const taken = this.g.npcs.some(n => n !== this && n.shelterAt === s); const d = dist(s[0], s[1], this.x, this.y) + (taken ? 50 : 0); if (d < bd) { bd = d; best = s; } } this.shelterAt = best; this.goTo(best, () => (this.dir = 'S'), true); }
  }
  edgeNear(a) {
    const target = this.pt(a.at || (a.pts && a.pts[0]) || (a.act === 'patrol' ? this.g.sceneDef(this.scene).patrol[0] : 'start'));
    const sd = this.g.sceneDef(this.scene); let best = sd.edges[0], bd = 1e9;
    for (const e of sd.edges) { const p = sd.points[e]; const d = dist(p[0], p[1], target[0], target[1]); if (d < bd) { bd = d; best = e; } }
    return best;
  }
  tick(a, dt) {
    this.waitT -= dt;
    if (this.waitT > 0) return;
    const sd = this.g.sceneDef(this.scene);
    switch (a.act) {
      case 'stand':
        if (a.wanderR && Math.random() < 0.5) { const p = this.pt(a.at); const tx = p[0] + (Math.random() - 0.5) * a.wanderR * 2, ty = p[1] + (Math.random() - 0.5) * a.wanderR; this.goTo([tx, ty], () => this.goTo(a.at, () => (this.dir = a.dir || this.dir))); }
        else if (Math.random() < 0.3) this.dir = pick(['S', 'SW', 'SE', a.dir || 'S']);
        this.waitT = 4 + Math.random() * 6; break;
      case 'wander':
        if (a.door && Math.random() < (a.insideChance || 0)) { this.goTo(a.door, () => { this.hide('inside'); setTimeout(() => { if (this.state === 'inside' && this.actKey === (a.key || JSON.stringify(a))) { this.appear(a.door); this.waitT = 1; } }, 6000 + Math.random() * 8000); }); }
        else this.goTo(pick(a.pts), null);
        this.waitT = 3 + Math.random() * 6; break;
      case 'patrol': {
        const P = sd.patrol; this.pi = ((this.pi ?? -1) + 1) % P.length;
        this.goTo(P[this.pi], null); this.waitT = 1 + Math.random() * 3; break; }
      case 'visit': {
        // alterna dentro (recreativos) / fuera charlando
        if (!this.task || this.task.until < this.g.clock.t) {
          const inside = !this.task || !this.task.inside;
          this.task = { inside, until: this.g.clock.t + (inside ? a.inMin : a.outMin) * (0.7 + Math.random() * 0.6) };
          if (inside) this.goTo(a.door, () => this.hide('inside'));
        } else if (!this.task.inside) { this.goTo(pick(a.pts), null, Math.random() < 0.25); }
        this.waitT = 2 + Math.random() * 4; break; }
      case 'ped': {
        // peatón: (a veces da un rodeo por a.via) y se va por a.target; si no hay camino, desaparece
        const irse = () => { this.hide('absent'); this.gone = true; };
        if (this.path) { this.waitT = 999; break; }
        if (a.via && !this.viaHecha) { this.viaHecha = true; this.goTo(a.via, () => { this.waitT = 1.5 + Math.random() * 3; }, a.run); }
        else this.goTo(a.target || this.nearestEdge(), irse, a.run);
        if (!this.path || !this.path.length) { irse(); break; }
        this.waitT = 999; break; }
      default: this.waitT = 2;
    }
  }
  // NPC "dentro" que vuelve a salir en visitas
  insideTick() {
    const a = this.currentAct();
    if (a.act === 'visit' && this.state === 'inside' && this.task && this.task.until < this.g.clock.t) { this.task.inside = false; this.task.until = this.g.clock.t + a.outMin; this.appear(a.door); this.waitT = 0.5; }
  }
}

// ---------------------------------------------------------------- tráfico
const carArt = new Map();
export class Car {
  constructor(g, lane, color, model) {
    this.g = g; this.dir = lane.dir; this.y = lane.y; const T = g.scene.traffic;
    this.x = lane.dir > 0 ? T.x0 : T.x1; this.speed = (T.speed || 1) * (4.2 + Math.random() * 1.5); this.v = this.speed; this.honked = 0;
    const key = color + lane.dir + model;
    if (!carArt.has(key)) { const a = paintProp('car', { color, model, rear: lane.dir < 0, lights: true }); carArt.set(key, { a, tex: PIXI.Texture.from(a.canvas), etex: PIXI.Texture.from(a.emissive) }); }
    const { a, tex, etex } = carArt.get(key); this.a = a;
    const c = new PIXI.Container(); c.__entity = true;
    const sp = new PIXI.Sprite(tex), e = new PIXI.Sprite(etex); e.alpha = 0;
    c.addChild(sp, e); c.e = e; c.scale.set(WS * (lane.dir > 0 ? 1 : -1), WS);
    this.views = [c]; g.R.worldObj.addChild(c);
    // faros
    const R = g.R;
    this.beams = [0, 1].map(() => { const s = new PIXI.Sprite(R.tex.light); s.anchor.set(0.5); s.blendMode = PIXI.BLEND_MODES.ADD; s.tint = lane.dir > 0 ? 0xfff2c8 : 0xff3020; s.scale.set((lane.dir > 0 ? 0.9 : 0.4) * WS, (lane.dir > 0 ? 0.35 : 0.2) * WS); R.lightPool.addChild(s); return s; });
  }
  update(dt) {
    const g = this.g, pl = g.player;
    // frenar si el jugador está delante en el carril
    const ahead = (pl.x - (this.x + (this.dir > 0 ? 3 : 0))) * this.dir;
    const inLane = g.mode === 'play' && Math.abs(pl.y - (this.y)) < 0.8;
    const target = inLane && ahead > -0.6 && ahead < 2.6 ? 0 : this.speed;
    if (target === 0 && this.honked <= 0 && this.v > 1) { g.audio.play('horn'); this.honked = 4; g.ui.bubbleAt(this.x + 1, this.y, '¡Eh, chaval, aparta!', 2.2); }
    this.honked -= dt;
    this.v = lerp(this.v, target, Math.min(1, dt * (target ? 1.2 : 5)));
    this.x += this.v * this.dir * dt;
    const yTop = this.y - 0.5;
    const [nx, ny] = toN(this.x, yTop);
    const night = g.env.night;
    for (const c of this.views) {
      // reflejado cuando va hacia la izquierda: el origen pasa al otro extremo (2 tiles)
      const ox = this.dir > 0 ? nx - this.a.ox : nx + 48 + this.a.ox;
      c.position.set(Math.round(ox * WS), Math.round((ny - this.a.oy) * WS));
      c.zIndex = (yTop + 0.9) * 100;
      c.e.alpha = night > 0.3 ? 1 : 0;
    }
    const fx = this.dir > 0 ? this.x + 3.6 : this.x - 0.6;
    this.beams.forEach((b, i) => { const [bx, by] = toS(fx, yTop + 0.25 + i * 0.5); b.position.set(bx, by); b.alpha = night > 0.3 ? 0.9 : 0; });
    const T = g.scene.traffic;
    this.dead = this.x < T.x0 - 1 || this.x > T.x1 + 1;
    return dist(pl.x, pl.y, this.x + 1.5, this.y);
  }
  destroy() { for (const c of this.views) if (!c.destroyed) c.destroy({ children: true }); for (const b of this.beams) if (!b.destroyed) b.destroy(); }
}
