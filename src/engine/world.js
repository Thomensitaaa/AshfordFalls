// ===== Mundo: construye escenarios por capas, colisiones, rutas y luces =====
import { paintGround, paintBuilding, paintRoom, paintProp } from '../art/props.js';
import { paintEscaparate, paintVentanas } from '../art/ambiente.js';
import { toS, toN, WS } from '../iso.js';
import { clamp, lerp, mkCanvas, hash2, rgbNum } from '../util.js';

const LIGHT_RULE = { lamp: 'lamp', phone: 'night', barrier: 'blink', counter: 'interior', arcade: 'power', popcorn: 'power', tvstand: 'tv' };
function whiteMask(c) {
  const [m, x] = mkCanvas(c.width, c.height); x.drawImage(c, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), a = d.data;
  for (let i = 0; i < a.length; i += 4) { a[i] = a[i + 1] = a[i + 2] = 255; }
  x.putImageData(d, 0, 0); return m;
}
const texCache = new Map();
function propArt(p) {
  const key = p.kind + JSON.stringify({ ...p, x: 0, y: 0, id: 0 });
  if (texCache.has(key)) return texCache.get(key);
  const a = paintProp(p.kind, p);
  const hasE = hasPixels(a.emissive);
  const art = { ...a, tex: PIXI.Texture.from(a.canvas), etex: hasE ? PIXI.Texture.from(a.emissive) : null, mtex: hasE ? PIXI.Texture.from(whiteMask(a.emissive)) : null };
  texCache.set(key, art); return art;
}
function hasPixels(c) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 16) if (d[i]) return true; return false; }

export class World {
  constructor(R) { this.R = R; this.cache = {}; this.def = null; }
  paintScene(def) {
    const g = paintGround(def);
    const out = { ground: { tex: PIXI.Texture.from(g.canvas), wet: PIXI.Texture.from(g.wet), x: g.x, y: g.y }, buildings: [], room: null };
    if (def.room) { const r = paintRoom(def.room, def); out.room = { tex: PIXI.Texture.from(r.canvas), etex: PIXI.Texture.from(r.emissive), x: r.x, y: r.y }; }
    if (def.room && !def.outdoor) { // luz de la calle que entra por el escaparate y ventanas del fondo (art/ambiente.js)
      const A = def.ambiente || {}, T = o => o && { dia: PIXI.Texture.from(o.dia), noche: PIXI.Texture.from(o.noche), x: o.x, y: o.y };
      out.amb = { esc: A.escaparate === false ? null : T(paintEscaparate(def.room.W, def.room.D, A.escaparate)), ven: def.room.ventanas ? T(paintVentanas(def.room.W, def.room.H, def.room.ventanas)) : null };
    }
    for (const b of def.buildings || []) { const r = paintBuilding(b); out.buildings.push({ def: b, tex: PIXI.Texture.from(r.canvas), etex: PIXI.Texture.from(r.emissive), x: r.x, y: r.y }); }
    return out;
  }
  load(def) {
    const R = this.R;
    for (const c of [R.worldBack, R.lightPool, R.emit, R.backEmit, R.groundFx, R.glow, R.shade, R.winLight, R.lightTop]) c.removeChildren().forEach(ch => ch.destroy && ch.destroy({ children: true }));
    for (const ch of [...R.worldObj.children]) if (!ch.__entity) { R.worldObj.removeChild(ch); ch.destroy({ children: true }); }
    this.def = def; this.w = def.w; this.h = def.h;
    const art = this.cache[def.id] || (this.cache[def.id] = this.paintScene(def));
    // suelo + versión mojada
    const place = (sp, x, y) => { sp.position.set(x * WS, y * WS); sp.scale.set(WS); return sp; };
    const gs = place(new PIXI.Sprite(art.ground.tex), art.ground.x, art.ground.y); R.worldBack.addChild(gs);
    this.wetSprite = place(new PIXI.Sprite(art.ground.wet), art.ground.x, art.ground.y); this.wetSprite.alpha = 0; R.worldBack.addChild(this.wetSprite);
    // paredes / edificios
    this.bEmit = [];
    if (art.room) { const s = place(new PIXI.Sprite(art.room.tex), art.room.x, art.room.y); R.worldBack.addChild(s); const e = place(new PIXI.Sprite(art.room.etex), art.room.x, art.room.y); e.blendMode = PIXI.BLEND_MODES.ADD; R.backEmit.addChild(e); this.bEmit.push({ s: e, b: '__room' }); }
    for (const b of art.buildings) {
      const s = place(new PIXI.Sprite(b.tex), b.x, b.y); R.worldBack.addChild(s);
      const e = place(new PIXI.Sprite(b.etex), b.x, b.y); e.blendMode = PIXI.BLEND_MODES.ADD; e.alpha = 0; R.backEmit.addChild(e);
      this.bEmit.push({ s: e, b: b.def.id });
    }
    // colisiones
    this.blocked = []; for (let y = 0; y < this.h; y++) this.blocked.push(new Uint8Array(this.w));
    for (const b of def.buildings || []) for (let y = 0; y < b.D; y++) for (let x = b.x0; x < b.x1; x++) this.setBlock(x, y);
    // objetos
    this.props = [];
    for (const p of def.props) this.addProp(p);
    // luces
    this.lights = def.lights.map(L => this.makeLight(L));
    this.interact = def.interact;
    this.loadAmbiente(def, art);
  }
  // Interiores: escaparate (día/noche, en el mapa de luz), ventanas del fondo y zonas más oscuras (def.ambiente.zonas,
  // p. ej. una sala de cine: { x0, y0, x1, y1, dia: [r,g,b], noche: [r,g,b] } que multiplica la luz ambiente)
  loadAmbiente(def, art) {
    const R = this.R, A = def.ambiente || {}, place = (sp, x, y) => { sp.position.set(x * WS, y * WS); sp.scale.set(WS); return sp; };
    this.amb = { zonas: [], lay: [] };
    if (!art.amb) return;
    for (const z of A.zonas || []) {
      const g = new PIXI.Graphics(), [x0, y0] = toS(z.x0, z.y0, (def.room.H || 70) + 8), [x1, y1] = toS(z.x1, z.y1);
      g.beginFill(0xffffff).drawRect(x0, y0, x1 - x0, y1 - y0).endFill(); g.blendMode = PIXI.BLEND_MODES.MULTIPLY;
      R.shade.addChild(g); this.amb.zonas.push({ g, z });
      // las luces de dentro de la zona (p. ej. la pantalla) se suman después de oscurecerla
      for (const o of this.lights) if (o.L.x >= z.x0 && o.L.x <= z.x1 && o.L.y >= z.y0 && o.L.y <= z.y1) R.lightTop.addChild(o.s);
    }
    const lay = (L, parent, k) => { if (!L) return; for (const t of ['dia', 'noche']) { if (!L[t]) continue; const s = place(new PIXI.Sprite(L[t]), L.x, L.y); s.blendMode = PIXI.BLEND_MODES.ADD; s.alpha = 0; parent.addChild(s); this.amb.lay.push({ s, t, k }); } };
    // escaparate: el sol se suma al color del suelo (capa emisiva); la luz azul de la noche entra en el mapa de luz
    if (art.amb.esc) { lay({ ...art.amb.esc, noche: null }, R.backEmit, A.sol ?? 0.55); lay({ ...art.amb.esc, dia: null }, R.winLight, A.luzCalle ?? 1); }
    lay(art.amb.ven, R.backEmit, 1);
    this.amb.techo = A.techoNoche ?? 0.3;
  }
  updateAmbiente(env) {
    if (!this.amb) return;
    for (const { g, z } of this.amb.zonas) { const D = z.dia || [1, 1, 1], N = z.noche || D; g.tint = rgbNum(...D.map((v, i) => lerp(v, N[i], env.night))); }
    for (const l of this.amb.lay) l.s.alpha = (l.t === 'dia' ? clamp(1 - env.night * 1.3, 0, 1) : clamp(env.night * 1.3 - 0.3, 0, 1)) * l.k;
  }
  setBlock(x, y, v = 1) { if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.blocked[y][x] = v; }
  addProp(p) {
    const R = this.R, a = propArt(p);
    const [sx, sy] = toN(p.x, p.y);
    const isCar = p.kind === 'car';
    const fw = isCar ? 3 : (p.fw || 1), fd = p.fd || 1; // huella: ancho (x) y fondo hacia atrás (y)
    // orden de dibujo: el borde delantero de la huella (en vista lateral solo cuenta la profundidad)
    const obj = { p, a, views: [], emits: [], masks: [], key: (p.key ?? p.y + 0.9) + p.x * 0.0001, /* p.key: orden fijo (planos que se pisan, como el embarcadero) */ rule: p.light || LIGHT_RULE[p.kind] || null, alpha: 1 };
    const mkView = (tex, etex, key, crop) => {
      const c = new PIXI.Container();
      const s = new PIXI.Sprite(crop ? new PIXI.Texture(tex.baseTexture, crop) : tex);
      c.addChild(s);
      if (etex) { const e = new PIXI.Sprite(crop ? new PIXI.Texture(etex.baseTexture, crop) : etex); e.alpha = 0; c.addChild(e); obj.emits.push(e); }
      const ox = crop ? crop.x : 0;
      c.position.set((sx - a.ox + ox) * WS, (sy - a.oy) * WS); c.scale.set(WS); c.zIndex = key * 100;
      R.worldObj.addChild(c); obj.views.push(c);
      if (a.mtex) { const m = new PIXI.Sprite(crop ? new PIXI.Texture(a.mtex.baseTexture, crop) : a.mtex); m.position.copyFrom(c.position); m.scale.set(WS); m.alpha = 0; R.emit.addChild(m); obj.masks.push(m); }
    };
    mkView(a.tex, a.etex, obj.key, null);
    if (p.frames) obj.frames = Array.from({ length: p.frames }, (_, k) => propArt({ ...p, frame: k })); // objetos animados (p. ej. poste de barbero)
    if (p.block !== false && !p.deco) for (let i = 0; i < fw; i++) for (let j = 0; j < fd; j++) this.setBlock(p.x + (p.bx || 0) + i, p.y - j);
    this.props.push(obj);
    return obj;
  }
  makeLight(L) {
    const R = this.R;
    const s = new PIXI.Sprite(R.tex.light); s.anchor.set(0.5); s.blendMode = PIXI.BLEND_MODES.ADD; s.tint = L.color;
    const [sx, sy] = toS(L.x, L.y); s.position.set(sx, sy); s.scale.set(L.r / 64 * WS, (L.r / 64) * WS * 0.5); s.alpha = 0;
    R.lightPool.addChild(s);
    const o = { L, s, v: 0, seed: hash2(L.x * 10, L.y * 10, 3) * 100 };
    if (L.glow) { const g = new PIXI.Sprite(R.tex.soft); g.anchor.set(0.5); g.blendMode = PIXI.BLEND_MODES.ADD; g.tint = L.color; const [gx, gy] = toS(L.x, L.y, L.z || 0); g.position.set(gx, gy); g.scale.set((0.5 + L.r / 200) * WS); g.alpha = 0; R.glow.addChild(g); o.g = g; }
    if (L.refl) { const f = new PIXI.Sprite(R.tex.reflect); f.anchor.set(0.5, 0); f.blendMode = PIXI.BLEND_MODES.ADD; f.tint = L.color; f.position.set(sx, sy - 2 * WS); f.scale.set(WS, 0.9 * WS); f.alpha = 0; R.groundFx.addChild(f); o.f = f; }
    return o;
  }
  // Reglas de encendido según el entorno
  lightOn(kind, env, b) {
    const pw = env.power;
    switch (kind) {
      case 'lamp': return pw && env.night > 0.35;
      case 'shop': return pw && env.night > 0.25 && env.open[b];
      case 'neon': return pw && env.night > 0.15 && env.open[b];
      case 'night': return pw && env.night > 0.3;
      case 'blink': return env.night > 0.2 && Math.sin(env.time * 4) > 0;
      case 'ceiling': case 'bulb': case 'interior': return pw && env.lightsOn;
      case 'always': case 'power': return pw;
      case 'tv': return env.tvOn;
      case 'day': return env.dayF > 0.42; // ventanas de interior: luz de día
      case 'flicker': return pw && Math.sin(env.time * 23) + Math.sin(env.time * 7.3) > -1.3; // proyector: casi siempre encendido, con parpadeos
      default: return false;
    }
  }
  updateLights(env, dt) {
    for (const o of this.lights) {
      const L = o.L;
      let target = this.lightOn(L.kind, env, L.b) ? 1 : 0;
      if (L.id && env.lightOverride && L.id in env.lightOverride) target = env.lightOverride[L.id];
      if (target && L.flicker && Math.sin(env.time * 13 + o.seed) + Math.sin(env.time * 31 + o.seed * 2) > 2 - L.flicker * 3) target = 0.15;
      if (L.kind === 'tv' && target) target = 0.7 + Math.random() * 0.3;
      o.v = L.kind === 'blink' || L.kind === 'tv' ? target : lerp(o.v, target, Math.min(1, dt * 6));
      // de noche, dentro, las lámparas del techo bajan y mandan las luces puntuales (neones, pantallas, máquinas)
      const boost = env.outdoor ? 1 : L.kind === 'ceiling' ? lerp(1, this.amb ? this.amb.techo ?? 1 : 1, env.night) : 1 + env.night * 0.2;
      o.s.alpha = o.v * (L.k || 1) * boost;
      if (o.g) o.g.alpha = o.v * L.glow * 0.35 * (env.outdoor ? env.night : 1);
      if (o.f) o.f.alpha = o.v * env.wet * env.night * 0.55;
    }
    for (const be of this.bEmit) {
      const open = be.b === '__room' ? env.power : env.open[be.b];
      be.s.alpha = be.b === '__room' ? (env.power ? (env.lightsOn ? 0.5 + env.night * 0.35 : 1) : 0) : (env.power ? env.night * (open ? 1 : 0.3) : 0);
    }
    for (const pr of this.props) {
      if (pr.frames) { const a = pr.frames[pr.frame ?? Math.floor(env.time * (pr.p.fps || 8)) % pr.frames.length]; /* pr.frame: fotograma fijado por la escena */ pr.views[0].children[0].texture = a.tex; if (pr.emits[0] && a.etex) pr.emits[0].texture = a.etex; if (pr.masks[0] && a.mtex) pr.masks[0].texture = a.mtex; }
      if (!pr.rule) continue;
      let v = this.lightOn(pr.rule, env) ? 1 : 0;
      if (pr.rule === 'lamp' || pr.rule === 'night') v *= 1;
      if (pr.p.id && env.lightOverride && pr.p.id in env.lightOverride) v = env.lightOverride[pr.p.id];
      for (const e of pr.emits) e.alpha = v;
      for (const m of pr.masks) m.alpha = v;
    }
    this.wetSprite.alpha = env.outdoor ? env.wet * 0.85 : 0;
    this.updateAmbiente(env);
  }
  // Oclusión: objetos marcados como "fade" se transparentan si el jugador queda detrás
  updateFades(px, py) {
    for (const pr of this.props) {
      if (!pr.p.fade) continue;
      const reach = pr.p.fadeReach ?? (pr.p.kind === 'tree' ? 2.2 : 1.4), cx = pr.p.x + (pr.p.fadeCx ?? 0.5);   // fadeReach/fadeCx/fadeDepth: props anchos (el Arco)
      const behind = py < pr.key && pr.key - py < (pr.p.fadeDepth ?? (pr.p.kind === 'tree' ? 6 : 5)) && Math.abs(px - cx) < reach;
      pr.alpha = lerp(pr.alpha, behind ? (pr.p.fadeTo ?? 0.3) : 1, 0.2); // fadeTo: cuánto se transparenta (las paredes de casa de muñecas, casi del todo)
      for (const v of pr.views) v.alpha = pr.alpha;
    }
  }
  isBlocked(tx, ty) {
    const b = this.def.bounds;
    if (tx < b.x0 || ty < b.y0 || tx >= b.x1 || ty >= b.y1) return true;
    if (tx < 0 || ty < 0 || tx >= this.w || ty >= this.h) return true;
    return this.blocked[ty][tx] === 1;
  }
  solidAt(x, y, r) {
    return this.isBlocked(Math.floor(x - r), Math.floor(y - r)) || this.isBlocked(Math.floor(x + r), Math.floor(y - r)) ||
      this.isBlocked(Math.floor(x - r), Math.floor(y + r)) || this.isBlocked(Math.floor(x + r), Math.floor(y + r));
  }
  move(e, dx, dy) {
    const r = e.radius;
    let moved = false;
    if (dx && !this.solidAt(e.x + dx, e.y, r)) { e.x += dx; moved = true; }
    if (dy && !this.solidAt(e.x, e.y + dy, r)) { e.y += dy; moved = true; }
    return moved;
  }
  nearestFree(x, y) {
    const tx = Math.floor(x), ty = Math.floor(y);
    if (!this.isBlocked(tx, ty)) return [tx, ty];
    for (let rad = 1; rad < 6; rad++) {
      let best = null, bd = 1e9;
      for (let j = -rad; j <= rad; j++) for (let i = -rad; i <= rad; i++) {
        if (Math.max(Math.abs(i), Math.abs(j)) !== rad) continue;
        if (!this.isBlocked(tx + i, ty + j)) { const d = Math.hypot(tx + i + 0.5 - x, ty + j + 0.5 - y); if (d < bd) { bd = d; best = [tx + i, ty + j]; } }
      }
      if (best) return best;
    }
    return [tx, ty];
  }
  // A* en rejilla (8 direcciones, sin cortar esquinas)
  findPath(ax, ay, bx, by) {
    const [sx, sy] = this.nearestFree(ax, ay), [gx, gy] = this.nearestFree(bx, by);
    const W = this.w, key = (x, y) => y * W + x;
    const open = [[sx, sy]], g = new Map([[key(sx, sy), 0]]), came = new Map(), f = new Map([[key(sx, sy), 0]]);
    const closed = new Set(); let it = 0;
    while (open.length && it++ < 2500) {
      let bi = 0; for (let i = 1; i < open.length; i++) if (f.get(key(...open[i])) < f.get(key(...open[bi]))) bi = i;
      const [cx, cy] = open.splice(bi, 1)[0], ck = key(cx, cy);
      if (cx === gx && cy === gy) {
        const path = [[bx, by]]; let k = ck;
        while (came.has(k)) { k = came.get(k); const x = k % W, y = (k / W) | 0; if (x !== sx || y !== sy) path.unshift([x + 0.5, y + 0.5]); }
        if (this.isBlocked(Math.floor(bx), Math.floor(by))) path[path.length - 1] = [gx + 0.5, gy + 0.5];
        return path;
      }
      closed.add(ck);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const nx = cx + dx, ny = cy + dy, nk = key(nx, ny);
        if (this.isBlocked(nx, ny) || closed.has(nk)) continue;
        if (dx && dy && (this.isBlocked(cx + dx, cy) || this.isBlocked(cx, cy + dy))) continue;
        const ng = g.get(ck) + (dx && dy ? 1.414 : 1);
        if (!g.has(nk) || ng < g.get(nk)) { g.set(nk, ng); f.set(nk, ng + Math.hypot(gx - nx, gy - ny)); came.set(nk, ck); if (!open.some(o => o[0] === nx && o[1] === ny)) open.push([nx, ny]); }
      }
    }
    return [[bx, by]];
  }
}
