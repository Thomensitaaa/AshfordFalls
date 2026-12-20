// ===== Juego: bucle principal, estado, interacción, historia y guardado =====
import { Renderer } from './render.js';
import { MONEY_START, fmt } from '../data/tiendas.js';
import { updateLinterna, toggleLinterna, usarObjeto, velCorrer } from './linterna.js';
import { entrarEscenaRez, updateRezSub } from './rezagados.js';
import { updateSendero } from './sendero.js';
import { updateTramo4 } from '../data/dia2e.js';
import { updateAluc, limpiarAluc, reaccionPNJ } from './alucinaciones.js';
import { farolasOverride } from '../data/cuadro.js';
import { empezarDia2 } from '../data/dia2.js';
import { updateDia3 } from '../data/dia3.js';
import { updateTramo2D3 } from '../data/dia3b.js';
import { updateTramo3D3 } from '../data/dia3c.js';
import { updateTramo4D3 } from '../data/dia3d.js';
import { recreo, finTramo1, FIN_TRAMO1, carlaExpediente } from '../data/dia2b.js';
import { FIN_TRAMO2, finTramo2, enTramo2, llegarCasaTramo2 } from '../data/dia2c.js';
import { updateTramo3, entrarCasaBriggs } from '../data/dia2d.js';
import { updateEstatica, estaticaAturde } from './estatica.js';
import { colocarPandilla, updatePandilla, inputRueda, deshacerPandilla, NOMBRE as NOMBRE_PANDILLA, SIN_JASON, jasonCerca } from './pandilla.js';
import { World } from './world.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { UI, esc } from './ui.js';
import { Clock, Weather, environment } from './weather.js';
import { pickFresh, SALUDOS } from '../data/dialogos.js';
import { Character, NPC, Car } from './entities.js';
import { buildCharacter, buildSheet, shadowTexture, buildRezagado } from '../art/characters.js';
import { SCENES } from '../data/scenes.js';
import { JASON, NPCS, PEDS, pedSpec } from '../data/npcs.js';
import * as STORY from '../data/story.js';
import { toS, tileDirFromInput, dirFromTile, DIR_VEC, WS, TW, TYN } from '../iso.js';
import { clamp, lerp, dist, wait, pick, pixelText } from '../util.js';

const SAVE_KEY = 'ashfordfalls.save.v1';
const HUD_ALTO = 64; // px de pantalla que ocupa el recuadro de estado arriba
const PED_NAMES = ['Vecino', 'Vecina', 'Señor Kowalski', 'Señora Pratt', 'Estudiante', 'Repartidor', 'Señor Lee', 'Señora Ortiz', 'Cartero'];

export class Game {
  constructor(host, sheets = {}) {
    this.sheets = sheets;
    this.R = new Renderer(host);
    this.world = new World(this.R);
    this.input = new Input(); this.audio = new Audio(); this.ui = new UI(this);
    this.clock = new Clock(); this.weather = new Weather();
    this.data = STORY; this.mode = 'title'; this.env = { night: 0, dayF: 1 }; this.locked = false; this.userZoom = null;
    this.shadowTex = shadowTexture();
    this.player = new Character('jason', this.artFor('jason', JASON.spec), this.shadowTex);
    this._artJason = this.player.art; this.seguidores = []; // la pandilla (engine/pandilla.js)
    this.portraits = { jason: this.player.art.portrait };
    this.pedArts = PEDS.filter(([s]) => this.sheets[s]).map(([s, names]) => ({ art: buildSheet(this.sheets[s].img, null, { portraitBg: '#2a1f3d' }), names, sheet: s }));
    if (!this.pedArts.length) this.pedArts = Array.from({ length: 10 }, (_, i) => ({ art: buildCharacter(pedSpec(1000 + i * 37)), names: PED_NAMES }));
    this.rezTex = buildRezagado();
    this.npcDefs = NPCS;
    this.resetState();
    this.cars = []; this.carT = 5; this.pedT = 2; this.chatT = 3; this.ringT = 0; this.pedN = 0;
    this.clock.t = 20.4 * 60;
    this.loadScene('street', 20, 9, 'S');
    this.R.app.ticker.add(() => this.update(Math.min(this.R.app.ticker.deltaMS / 1000, 0.05)));
  }
  resetState() {
    this.st = { flags: {}, power: true, lightsOn: true, tvOn: false, blackout: false, rayGone: false, phoneRinging: false, mem: {}, rel: {}, terror: 0, terrorTarget: 0, terrorMusic: false, lightOverride: {}, free: false };
    this.inv = { items: [], docs: [], col: [], notes: [] };
    this.qs = {}; this.sides = {};
    if (this.npcs) for (const n of this.npcs) this.detachNPC(n);
    this.npcs = this.npcDefs.map(d => { const def = { ...d, override: null }; const n = new NPC(def, this.artFor(d.sheet || d.id, d.spec), this.shadowTex, this); this.portraits[d.id] = n.art.portrait; return n; });
    if (this.rez) { this.rez.view.destroy(); this.rez = null; }
    this.clock = new Clock(); this.weather = new Weather();
    if (this._artJason) deshacerPandilla(this); // sin pandilla: vuelve a ser Jason
    const g = this;
    this.q = {
      active: id => g.qs[id] === 'active', isDone: id => g.qs[id] === 'done',
      activate(id) { if (g.qs[id] !== 'active') { g.qs[id] = 'active'; g.audio.play('quest'); g.ui.toast('Nuevo objetivo: ' + g.questText(id), 'quest'); } },
      done(id) { g.qs[id] = 'done'; },
      refresh() { g._qdirty = true; },
    };
  }
  // Personaje con hoja del modelo 2 si la hay; si no, el generador antiguo (provisional)
  artFor(id, spec) {
    const sh = this.sheets[id];
    if (sh) return buildSheet(sh.img, sh.portrait, spec);
    const a = buildCharacter(spec); a.kid = !!spec.kid; return a;
  }
  sceneDef(id) { return SCENES[id]; }
  get sceneId() { return this.scene.id; }
  questText(id) { const t = STORY.QUESTS[id]; return typeof t === 'function' ? t(this) : t; }

  // ------------------------------------------------------------ escenas
  loadScene(id, x, y, dir) {
    this.scene = SCENES[id];
    for (const c of this.cars) c.destroy(); this.cars = [];
    this.world.load(this.scene);
    if (!this.player.view.parent) this.R.worldObj.addChild(this.player.view);
    this.player.x = x; this.player.y = y; this.player.dir = dir || 'S'; this.player.setPose('idle');
    colocarPandilla(this); // los de la pandilla llegan con el jugador
    for (const n of this.npcs) { if (n.scene === id) n.snap(); else this.detachNPC(n); }
    this.npcs = this.npcs.filter(n => !n.def.ped);
    if (this.rez) this.rez.view.visible = id === 'street';
    entrarEscenaRez(this); // Rezagados del subsuelo (colector)
    limpiarAluc(this);
    this.ui.clearBubbles();
    this.snapCamera();
  }
  // distancia mínima: los personajes no se amontonan unos encima de otros ni encima de Jason (los sentados no se mueven)
  separarPNJ(dt) {
    const W = this.world, p = this.player, MIN = 0.62, out = this.npcs.filter(n => n.state === 'out' && n.scene === this.sceneId && !n.sitting);
    const empuja = (n, vx, vy, k) => { const l = Math.hypot(vx, vy) || 1; W.move(n, (vx / l) * k, (vy / l) * k); };
    for (let i = 0; i < out.length; i++) {
      const a = out[i];
      for (let j = i + 1; j < out.length; j++) {
        const b = out[j], d = dist(a.x, a.y, b.x, b.y);
        if (d < MIN) { // si uno anda y el otro está quieto en su sitio (un dependiente), se aparta el que anda
          const k = Math.min(MIN - d, dt * 2.5), vx = d > 0.01 ? a.x - b.x : 1, vy = d > 0.01 ? a.y - b.y : 0.3, am = !!a.path, bm = !!b.path;
          if (am === bm) { empuja(a, vx, vy, k / 2); empuja(b, -vx, -vy, k / 2); } else if (am) empuja(a, vx, vy, k); else empuja(b, -vx, -vy, k);
          // si el que anda iba a pararse justo donde está el otro (mismo punto de paseo), se queda aquí y no insiste
          for (const [m, q] of [[a, b], [b, a]]) if (m.path && !q.path && !m.then) { const f = m.path[m.path.length - 1]; if (dist(f[0], f[1], q.x, q.y) < MIN) { m.path = null; m.setPose('idle'); } }
        }
      }
      const dp = dist(a.x, a.y, p.x, p.y);
      if (dp < (a.path ? MIN : 0.45) && !a.talking) empuja(a, dp > 0.01 ? a.x - p.x : 1, dp > 0.01 ? a.y - p.y : 0, Math.min(MIN - dp, dt * 2.5));
    }
  }
  attachNPC(n) { if (n.scene === this.sceneId && !n.view.parent) this.R.worldObj.addChild(n.view); }
  detachNPC(n) { if (n.view.parent) n.view.parent.removeChild(n.view); }
  async goScene(id, x, y, dir) {
    // cambio de zona instantáneo (sin fundido)
    this.locked = true; this.audio.play('door');
    this.loadScene(id, x, y, dir); this._cambioT = this.R.time + 0.35; // un respiro antes de que las puertas vuelvan a saltar solas
    this.locked = false;
    this.onEnter(id);
  }
  zoomDefault() {
    // interiores: la sala (con un poco de techo y de suelo delantero) llena el alto de la pantalla; pasos de 0,5 para
    // que cada píxel del dibujo siga ocupando un número entero de píxeles de pantalla (WS = 2)
    const r = this.scene && !this.scene.outdoor && this.scene.room;
    if (r) return clamp(Math.floor(2 * (this.R.H - HUD_ALTO) / (this.roomSpan(r) * WS)) / 2, 2, 6);
    return clamp(Math.round(this.R.H / 330), 2, 6);
  }
  roomSpan(r) { return r.H + 8 + TYN * r.D + 6; } // alto en píxeles nativos: techo visible + pared + suelo + frente
  // Vista lateral: la cámara sigue en horizontal y encuadra desde el tejado hasta el borde delantero
  camBounds() {
    const r = !this.scene.outdoor && this.scene.room;
    // arriba se deja el alto del HUD (en px de mundo) para que no tape los rótulos altos de la pared
    if (r) return { x0: TW * -0.6, x1: TW * (r.W + 0.6), y0: (-r.H - 8) * WS - HUD_ALTO / this.R.cam.z, y1: (TYN * r.D + 6) * WS };
    const b = this.scene.bounds, top = Math.max(this.scene.outdoor ? 150 : 96, this.scene.cam && this.scene.cam.top != null ? TYN * b.y0 - this.scene.cam.top : 0);
    return { x0: TW * (b.x0 - 1), x1: TW * (b.x1 + 1), y0: (TYN * b.y0 - top) * WS, y1: (TYN * b.y1 + 14) * WS };
  }
  camTarget() {
    if (this.mode === 'title') { const t = this.R.time * 0.6; return toS(8 + (Math.sin(t * 0.08) * 0.5 + 0.5) * 24, 9, 30); }
    const [x, y] = toS(this.player.x, this.player.y, 26), C = this.scene.cam;
    if (!C || C.top == null) return [x, y];
    // scene.cam.top (px nativos sobre la fila 0): mientras el jugador está al fondo (filas < cam.desde) la cámara sube
    // lo justo para que se vea hasta esa altura (p. ej. tejados altos), sin dejar sus pies fuera; vuelve a lo normal en cam.hasta
    const hh = this.R.H / 2 / this.R.cam.z, feet = toS(0, this.player.y)[1];
    const yr = Math.max(Math.min(y, C.top * WS + hh), feet - hh + (C.margen ?? 14) * WS);
    return [x, lerp(yr, y, clamp((this.player.y - (C.desde ?? 8.5)) / ((C.hasta ?? 12) - (C.desde ?? 8.5)), 0, 1))];
  }
  clampCam() {
    const c = this.R.cam, B = this.camBounds(), hw = this.R.W / 2 / c.z, hh = this.R.H / 2 / c.z;
    c.x = B.x1 - B.x0 < hw * 2 ? (B.x0 + B.x1) / 2 : clamp(c.x, B.x0 + hw, B.x1 - hw);
    c.y = B.y1 - B.y0 < hh * 2 ? (B.y0 + B.y1) / 2 : clamp(c.y, B.y0 + hh, B.y1 - hh);
  }
  snapCamera() { const c = this.R.cam; c.z = this.userZoom || this.zoomDefault(); [c.x, c.y] = this.camTarget(); this.clampCam(); }

  // ------------------------------------------------------------ utilidades de historia
  mem(id) { return this.st.mem[id] || (this.st.mem[id] = { talks: 0 }); }
  rel(id, d) { this.st.rel[id] = (this.st.rel[id] || 0) + d; }
  has(id) { return this.inv.items.includes(id); }
  give(id, silent) { if (!this.has(id)) this.inv.items.push(id); if (!silent) { this.audio.play('pickup'); this.ui.toast('Objeto: ' + STORY.ITEMS[id].name); } }
  take(id) { this.inv.items = this.inv.items.filter(i => i !== id); if (this.inv.qty) delete this.inv.qty[id]; }
  // usar un objeto desde el inventario (data: engine/linterna.js)
  async useItem(id) {
    const t = usarObjeto(this, id); this.ui.toggleInv(false);
    if (t && this.mode === 'play') { this.locked = true; await this.say(this.player.id || 'jason', t); this.locked = false; } // lo dice el personaje que llevas
  }
  // dinero (céntimos, en st para que se guarde) y objetos acumulables (data/tiendas.js)
  get money() { return this.st.money ?? MONEY_START; }
  addMoney(c, why) { this.st.money = this.money + c; this.audio.play('coin'); this.ui.toast(`+${fmt(c)}${why ? ' · ' + why : ''}`); }
  spend(c) { this.st.money = Math.max(0, this.money - c); this.audio.play('coin'); }
  qty(id) { return this.has(id) ? (this.inv.qty && this.inv.qty[id]) || 1 : 0; }
  addItem(id, n = 1) {
    const it = STORY.ITEMS[id];
    if (it && it.stack && this.has(id)) { this.inv.qty = this.inv.qty || {}; this.inv.qty[id] = this.qty(id) + n; this.audio.play('pickup'); this.ui.toast(`Objeto: ${it.name} (×${this.inv.qty[id]})`); }
    else { this.give(id); if (it && it.stack && n > 1) { this.inv.qty = this.inv.qty || {}; this.inv.qty[id] = n; } } // la primera vez también cuenta n
  }
  addDoc(id) { if (this.inv.docs.includes(id)) return; this.inv.docs.push(id); this.audio.play('pickup'); this.ui.toast('Nuevo documento: ' + STORY.DOCS[id].title + ' (I para leer)', 'doc'); }
  addSticker(id) { if (this.inv.col.includes(id)) return; this.inv.col.push(id); this.audio.play('pickup'); this.ui.toast(`Pegatina del cometa (${this.inv.col.length}/${STORY.STICKERS.length})`, 'col'); }
  addNote(id) { if (this.inv.notes.includes(id)) return; this.inv.notes.push(id); this.audio.play('sting'); this.ui.toast('Nueva entrada en el Cuaderno de criaturas', 'note'); }
  side(id, step) { const prev = this.sides[id]; if (prev === step) return; this.sides[id] = step; const S = STORY.SIDE[id]; if (!prev) { this.audio.play('quest'); this.ui.toast('Misión secundaria: ' + S.title, 'quest'); } else if (step === 'done') { this.audio.play('quest'); this.ui.toast('Completada: ' + S.title, 'quest'); } }
  sideStep(id) { return this.sides[id]; }
  npc(id) { return this.npcs.find(n => n.id === id); }
  async say(who, text, opt = {}) {
    // textos en la voz de Jason con Jason lejos (p. ej. Danny solo en la colina): habla el que llevas, con una frase suya
    if (who === 'jason' && !opt.choices && !jasonCerca(this) && SIN_JASON[this.player.id]) { who = this.player.id; text = pick(SIN_JASON[who]); }
    let name = who, portrait = null;
    if (who === 'jason') { name = 'Jason'; portrait = this.portraits.jason; }
    else if (who && this.npc(who)) { name = this.npc(who).def.name; portrait = this.portraits[who]; }
    this.input.pressed.clear();
    return this.ui.say(name, text, { portrait, ...opt });
  }
  ask(who, text, choices) { return this.say(who, text, { choices }); }
  checkCierre() {
    if (this.q.isDone('cintas') && this.q.isDone('entregar') && !this.q.active('cierre') && !this.q.isDone('cierre')) {
      this.q.activate('cierre');
      const r = this.npc('ray'); if (r.state === 'out' && r.scene === this.sceneId) this.ui.bubble(r, '¡Buen trabajo, chaval! Tómate un respiro.', 3);
    }
  }

  // ------------------------------------------------------------ partida
  async newGame() {
    this.ui.closeMenu(); document.getElementById('title').classList.add('gone');
    this._titleShown = true; this.mode = 'play'; this.locked = true;
    this.audio.start();
    await this.ui.fade(1, 500);
    this.resetState(); this.mode = 'play'; this.locked = true;
    this.clock.t = 16 * 60; this.clock.cap = 21.8 * 60;
    this.loadScene('street', ...SCENES.street.points.start, 'SE');
    this.ui.hud(false);
    await this.ui.card('<h1>Ashford Falls</h1><p>Oregón · jueves, 3 de abril de 1986</p>', 2600);
    this.ui.hideCard(); this.ui.hud(true);
    await this.ui.fade(0, 1200);
    await this.say('jason', 'Primer día de trabajo en el videoclub del tío Ray.');
    await this.say('jason', 'Rewind Video, a mitad de calle. Si llego tarde el primer día, mamá me mata.');
    this.q.activate('llegar');
    this.ui.toast(this.input.usingPad ? 'Stick: mover · B: correr · A: interactuar · Y: inventario · Select: misiones · Start: menú' : 'WASD/flechas: mover · Shift: correr · E: interactuar · I: inventario · M: misiones · Esc: menú · +/−: zoom', 'help');
    this.locked = false;
  }
  onEnter(id) {
    if (id === 'video' && this.q.active('llegar')) {
      this.q.done('llegar'); this.q.activate('hablarRay');
      const r = this.npc('ray'); if (r.state === 'out') this.ui.bubble(r, '¡Jason! Ven aquí, chaval.', 3);
    }
    if (id === 'street' && this.st.flags.event333 && !this.st.flags.nightStreet) this.startNightStreet();
    if (id === 'video' && this.q.active('que') && this.st.flags.nightStreet) { this.q.done('que'); this.q.activate('volver'); }
    if (id === 'video' && this.q.active('volver')) this.say('jason', 'Cerrado. Con llave. Dos veces. Ahora… al sofá.');
    if (id === 'escuela' && this.q.active('d2_recreo') && !this.st.pandilla) recreo(this); // Día 2: se forma la pandilla
    if (id === 'casaBriggs') entrarCasaBriggs(this); // Día 2, tramo 3: la radio de Tommy
    if (id === 'casaSalon' && enTramo2(this) && this.q.active('d2t_casa')) llegarCasaTramo2(this); // Día 2: fin del tramo 2 al volver a casa
  }
  save() {
    if (this.locked) { this.ui.toast('Ahora no se puede guardar'); return; }
    const p = this.player;
    const data = { v: 1, scene: this.sceneId, p: [p.x, p.y, p.dir], t: this.clock.t, day: this.clock.day, cap: this.clock.cap, wmode: this.weather.mode, wet: this.weather.wet, st: { ...this.st, rez: undefined }, inv: this.inv, qs: this.qs, sides: this.sides, rezAlive: !!this.rez, when: Date.now() };
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); this.ui.toast('Partida guardada'); this.audio.play('confirm'); } catch (e) { this.ui.toast('No se ha podido guardar en este navegador'); }
  }
  hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } }
  async load() {
    let d; try { d = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { d = null; }
    if (!d) { this.ui.toast('No hay partida guardada'); return; }
    this.ui.closeMenu(); document.getElementById('title').classList.add('gone'); this.audio.start();
    this._titleShown = true; this.mode = 'play';
    await this.ui.fade(1, 400);
    this.resetState(); this.mode = 'play';
    Object.assign(this.st, d.st); this.inv = d.inv; this.qs = d.qs; this.sides = d.sides || {};
    this.clock.t = d.t; this.clock.day = d.day || 1; this.clock.cap = d.cap ?? null; this.weather.mode = d.wmode || 'auto'; this.weather.wet = d.wet || 0;
    if (this.st.rayGone) this.npc('ray').def.override = { act: 'absent', key: 'gone' };
    this.loadScene(d.scene, d.p[0], d.p[1], d.p[2]);
    if (this.st.flags.nightStreet && d.rezAlive && !this.st.flags.dayOver) this.spawnRez();
    this.ui.hud(true); this.ui.hideCard();
    await this.ui.fade(0, 500);
    this.ui.toast('Partida cargada');
  }
  openPause() {
    const g = this, speeds = [1, 4, 10], modes = ['auto', 'clear', 'rain', 'storm', 'fog'], mName = { auto: 'Automático (guion)', clear: 'Despejado', rain: 'Lluvia', storm: 'Tormenta', fog: 'Niebla' };
    this.ui.openMenu([
      { label: 'Continuar', fn: () => g.ui.closeMenu() },
      { label: 'Guardar partida', fn: () => { g.save(); } },
      { label: 'Cargar partida', fn: () => g.load() },
      { label: 'Inventario y documentos', fn: () => { g.ui.closeMenu(); g.ui.toggleInv(true); } },
      ...(this.st.pandilla && this.player.id === 'carla' ? [{ label: 'Repasar el expediente (Carla)', fn: () => { g.ui.closeMenu(); carlaExpediente(g); } }] : []), // habilidad de Carla
      { label: () => 'Clima: ' + mName[g.weather.mode], fn: () => { g.weather.mode = modes[(modes.indexOf(g.weather.mode) + 1) % modes.length]; } },
      { label: () => 'Velocidad del tiempo: x' + g.clock.speed, fn: () => { g.clock.speed = speeds[(speeds.indexOf(g.clock.speed) + 1) % speeds.length]; } },
      { label: () => 'Adelantar 1 hora (' + g.clock.label + ')', fn: () => { const cap = g.clock.cap; g.clock.cap = null; g.clock.t = cap ? Math.min(g.clock.t + 60, cap) : g.clock.t + 60; g.clock.cap = cap; } },
      { label: () => 'Música: ' + Math.round(g.audio.vol.music * 100) + '%', fn: () => { g.audio.vol.music = g.audio.vol.music >= 0.8 ? 0 : g.audio.vol.music + 0.2; if (g.audio.ready) g.audio.music.gain.value = g.audio.vol.music; } },
      { label: 'Volver al título', fn: () => g.toTitle() },
    ], 'Pausa · ' + this.clock.label);
  }
  showTitle() {
    const g = this;
    document.getElementById('title').classList.remove('gone'); this.ui.hud(false);
    const items = [{ label: 'Nueva partida', fn: () => g.newGame() }];
    if (this.hasSave()) items.push({ label: 'Continuar partida guardada', fn: () => g.load() });
    items.push({ label: this.input.usingPad ? 'Controles: stick, A, B, Y, Start' : 'Controles: WASD · Shift · E · I · Esc', info: true });
    this.ui.openMenu(items, '');
    this.ui.el.menu.classList.add('title');
  }
  async toTitle() {
    this.ui.closeMenu(); await this.ui.fade(1, 400);
    this.resetState(); this.mode = 'title'; this.locked = false;
    this.clock.t = 20.4 * 60; this.loadScene('street', 20, 9, 'S');
    this.ui.hideCard(); this.showTitle(); await this.ui.fade(0, 600);
  }

  // ------------------------------------------------------------ secuencias del Día 1
  async closingScene() {
    this.locked = true;
    await this.ui.fade(1, 700);
    if (this.clock.hourAbs < 22) this.clock.t = 22 * 60;
    this.clock.cap = null;
    const ray = this.npc('ray');
    ray.def.override = { act: 'stand', at: 'rayCounter', dir: 'E', key: 'rayClose' }; ray.actKey = null; ray.x = 1.15; ray.y = 6.4; ray.path = null;
    this.player.x = 3.7; this.player.y = 6.5; this.player.dir = 'W';
    this.snapCamera();
    await this.ui.fade(0, 600);
    const R = t => this.say('ray', t);
    await R('Bueno, yo me largo, que mañana abro temprano.');
    await R('Apaga las luces, rebobina las cintas de la trastienda y cierra por dentro. Si se te hace tarde, duerme en el sofá. Ya se lo he dicho a tu madre.');
    await this.say('jason', '¿Me dejas solo en la tienda? ¿De noche?');
    await R('Es Ashford Falls, Jason. Aquí nunca pasa nada.');
    this.give('llaves');
    ray.def.override = { act: 'stand', at: 'rayDoor', dir: 'S', key: 'rayLeaving' }; ray.actKey = null;
    for (let i = 0; i < 120 && dist(ray.x, ray.y, 6.5, 9.4) > 0.2; i++) await wait(50);
    this.audio.play('door');
    ray.def.override = { act: 'absent', key: 'gone' }; ray.hide('absent'); ray.actKey = 'gone';
    this.st.rayGone = true;
    this.q.done('cierre'); this.q.activate('luces'); this.q.activate('rebobinar');
    this.locked = false;
  }
  async event333() {
    this.locked = true; this.q.done('rebobinar'); this.st.flags.event333 = true;
    await this.say(null, 'Jason mete la primera cinta en la rebobinadora. El zumbido es tan monótono que…');
    await this.ui.fade(1, 1400);
    this.clock.t = (24 + 3) * 60 + 31;
    const p = this.player; p.x = 12.5; p.y = 3.95; p.dir = 'S'; p.setPose('sit'); p.sitting = true; this.snapCamera(); // sentado delante del respaldo (el sofá ocupa la fila 3)
    this.audio.setSong('silence');
    this.ui.hud(false);
    await this.ui.card('<h2>3:31</h2>', 1800); this.ui.hideCard();
    await this.ui.fade(0, 1500); this.ui.hud(true);
    await wait(1800);
    this.st.tvOn = true; this.audio.play('static', { dur: 1.5, vol: 0.45 }); this.weather.flash = 0.6; this.st.terrorTarget = 0.25; this.st.terrorMusic = true;
    p.sitting = false; p.setPose('idle'); p.y = 2.5; p.dir = 'N'; // se levanta hacia la tele: la fila 2 comunica con la cortina (la 4 queda encerrada entre sofá y pared)
    await wait(700);
    await this.say('jason', '¿Qué…? La tele estaba apagada. Y el vídeo… está grabando.');
    await this.broadcast();
    this.st.tvOn = false; this.st.power = false; this.st.lightOverride = { exitSign: 1 }; this.audio.play('sting'); this.st.terrorTarget = 0.35;
    await wait(1200);
    await this.say('jason', 'Vale. Vale. Seguro que es una broma de alguien… ¿verdad?');
    await this.say(null, 'El vídeo escupe la cinta. La etiqueta, escrita a mano: "CANAL 9 — 3:33". Jason no la había visto nunca.');
    this.give('cinta333');
    this.st.terrorTarget = 0.15;
    await wait(400);
    this.st.phoneRinging = true; this.audio.play('ring');
    await this.say(null, 'Fuera, en la calle, empieza a sonar un teléfono.');
    this.q.activate('que');
    this.locked = false;
  }
  async broadcast() {
    const tv = this.ui.el.tv, cv = document.getElementById('tv-c'), cap = document.getElementById('tv-cap'), x = cv.getContext('2d');
    tv.hidden = false; let alive = true, glitch = 0, t0 = performance.now();
    const draw = () => {
      if (!alive) return;
      const t = (performance.now() - t0) / 1000;
      drawPip(x, t, glitch);
      requestAnimationFrame(draw);
    };
    draw();
    for (const [i, line] of STORY.BROADCAST.entries()) {
      cap.textContent = '';
      if (i === 4) { glitch = 1; this.audio.play('whisper'); this.st.terrorTarget = 0.7; }
      for (let k = 0; k < line.length; k++) { cap.textContent = line.slice(0, k + 1); if (k % 3 === 0) this.audio.play('blip', { pitch: -260 - glitch * 120 }); await wait(i === 4 ? 85 : 42); }
      await wait(i === 4 ? 1400 : 900);
      if (i === 5) glitch = 2;
    }
    this.audio.play('static', { dur: 0.6, vol: 0.5 }); await wait(500);
    alive = false; tv.hidden = true; this.st.terrorTarget = 0.3;
  }
  startNightStreet() {
    this.st.flags.nightStreet = true; this.st.blackout = true; this.st.power = false;
    this.st.lightOverride = { lamp35: 1, phone: 1 };
    this.spawnRez();
  }
  spawnRez() {
    const s = new PIXI.Sprite(this.rezTex[0]); s.anchor.set(0.5, 0.97); s.scale.set(WS);
    const c = new PIXI.Container(); c.__entity = true; c.addChild(s); this.R.worldObj.addChild(c);
    this.rez = { view: c, s, x: 35.6, y: 7.6, active: false, seen: false, jumpT: 0, ft: 0 };
  }
  async answerPhone() {
    this.st.phoneRinging = false; this.locked = true;
    this.audio.play('static', { dur: 2.2, vol: 0.2 });
    await this.say(null, 'Jason descuelga. Solo hay estática… y, muy lejos, una respiración.');
    await this.say('???', '…Jason… ¿me oyes?…', { pitch: -220 });
    await this.say('???', 'No le quites los ojos de encima. Solo se mueve cuando no la miras.', { pitch: -220 });
    await this.say('???', 'Y vuelve dentro. Ya.', { pitch: -220 });
    this.audio.play('static', { dur: 0.4, vol: 0.4 });
    await this.say(null, 'La línea se corta.');
    if (this.rez) this.rez.active = true;
    if (this.q.active('que')) { this.q.done('que'); this.q.activate('volver'); }
    this.locked = false;
  }
  async rezSeen() {
    this.rez.seen = true; this.locked = true;
    await this.say('jason', '…¿Hola? ¿Quién anda ahí?');
    this.addNote('rezagado');
    if (this.q.active('que')) { this.q.done('que'); this.q.activate('volver'); }
    this.locked = false;
    setTimeout(() => { if (this.rez) this.rez.active = true; }, 3500);
  }
  async caught() {
    this.locked = true; this.rez.active = false;
    this.audio.play('scare'); this.st.terror = 1; this.weather.flash = 1;
    await wait(700);
    await this.ui.fade(1, 200);
    this.endDay(true);
  }
  async endDay(caught = false) {
    this.locked = true; this.st.flags.dayOver = true;
    await this.ui.fade(1, 900);
    this.audio.setSong('silence'); this.st.terrorTarget = 0; this.st.terror = 0; this.st.terrorMusic = false;
    if (this.rez) { this.rez.view.destroy(); this.rez = null; }
    this.ui.hud(false);
    const intro = caught ? '<p class="small">Jason abre los ojos en el sofá de la trastienda. No recuerda haber vuelto.</p>' : '<p class="small">Jason no pega ojo en toda la noche.</p>';
    await this.ui.card(`<h2>Fin del Día 1</h2>${intro}<p>A la mañana siguiente, Tommy Briggs no fue a clase. «Está enfermo», dijo su madre.</p><p>Tommy no habla. Solo sueña con agua. Le queda hasta esta noche.</p><p class="small">Documentos: ${this.inv.docs.length}/6 · Pegatinas: ${this.inv.col.length}/3 · Secundarias completadas: ${Object.values(this.sides).filter(v => v === 'done').length}/2</p>`, 400);
    const g = this;
    this.ui.openMenu([{ label: 'Empezar el Día 2', fn: () => empezarDia2(g) }, { label: 'Seguir explorando (modo libre)', fn: () => g.freeMode() }, { label: 'Volver al título', fn: () => g.toTitle() }], 'Continuará…');
  }
  async freeMode() {
    this.ui.closeMenu(); this.ui.hideCard();
    Object.assign(this.st, { power: true, lightsOn: true, blackout: false, rayGone: false, tvOn: false, lightOverride: {}, free: true, phoneRinging: false });
    this.npc('ray').def.override = null;
    for (const k in this.qs) this.qs[k] = 'done';
    this.clock.day = this.st.flags.dia3 ? 3 : 2; this.clock.t = 16 * 60; this.clock.cap = null; this.weather.wet = this.st.flags.dia3 ? 0.1 : 0.5;
    this.loadScene('street', 14.5, 5.2, 'S'); this.locked = false; this.ui.hud(true);
    await this.ui.fade(0, 800);
    this.ui.toast(this.st.flags.c2Fin4 ? 'Modo libre: el pueblo sigue su vida. El Día 4 (la comisaría) llegará en el próximo hito.' : this.st.flags.c2Fin3 ? 'Modo libre: el pueblo sigue su vida. Fairhaven de noche (tramo 4) llegará en el próximo hito.' : this.st.flags.c2Fin2 ? 'Modo libre: el pueblo sigue su vida. La noche de la Feria (tramo 3) llegará en el próximo hito.' : this.st.flags.c2Fin1 ? 'Modo libre: el pueblo sigue su vida. La Feria del Cometa (tramo 2) llegará en el próximo hito.' : this.st.flags.d2Fin4 ? 'Modo libre: el pueblo sigue su vida. El Día 3 llegará en el próximo hito.' : this.st.flags.d2Fin3 ? 'Modo libre: el pueblo sigue su vida. El tramo 4 (la caza) llegará en el próximo hito.' : this.st.flags.d2Fin2 ? 'Modo libre: el pueblo sigue su vida. El tramo 3 (la noche) llegará en el próximo hito.' : this.st.flags.d2Fin ? 'Modo libre: el pueblo sigue su vida. El tramo 2 llegará en el próximo hito.' : 'Modo libre: el pueblo sigue su vida. El Día 2 llegará en el próximo hito.', 'quest');
  }

  // ------------------------------------------------------------ bucle
  update(dt) {
    const I = this.input; I.update();
    const g = this, p = this.player;
    if (this.mode === 'title' && !this.ui.menuOpen && !this._titleShown) { this._titleShown = true; this.showTitle(); }
    const busy = this.ui.dlgOpen || this.ui.menuOpen || this.ui.invOpen;
    if (this.ui.dlgOpen) { /* el diálogo lee la entrada */ }
    else if (this.ui.menuOpen) this.ui.menuInput();
    else if (this.ui.invOpen) this.ui.invInput();
    else if (this.mini) this.mini.update(dt, I); // minijuego en pantalla (engine/minijuegos.js)
    else if (!this.ui.dlgOpen && this.mode === 'play') {
      if (I.consume('menu')) this.openPause();
      else if (I.consume('inv')) { this.ui.toggleInv(true); this.audio.play('select'); }
      if (I.consume('quest')) { this.ui.el.quest.classList.toggle('plegado'); this.audio.play('select'); } // plegar/desplegar las misiones
      if (I.consume('zoomIn')) { this.userZoom = Math.min(6, (this.userZoom || this.zoomDefault()) + 1); }
      if (I.consume('zoomOut')) { this.userZoom = Math.max(1, (this.userZoom || this.zoomDefault()) - 1); }
      if (I.consume('light') && !this.locked) toggleLinterna(this);
      const rueda = inputRueda(this, dt, I); // rueda de personaje (mantener Q / LB)
      if (!this.locked && !rueda && !estaticaAturde(this)) this.controlPlayer(dt); // la Estática deja aturdido un momento
      if (this.clock.day === 2 && this.st.pandilla && !this.st.flags.d2Fin && this.clock.t >= FIN_TRAMO1 && !this.locked) finTramo1(this); // fin del tramo 1 del Día 2
      if (enTramo2(this) && this.clock.t >= FIN_TRAMO2 && !this.locked) finTramo2(this); // fin del tramo 2
      updateTramo3(this); // tramo 3: la señora Briggs a las 21:00 y el fin a medianoche
    }
    if (this.mode === 'title' && this.ui.menuOpen) this.audio.ready && this.audio.setSong('title');
    if (this.mode === 'title' && !this.audio.ready && (I.hit('act') || I.hit('up') || I.hit('down'))) this.audio.start();
    if (!this.ui.dlgOpen && p.pose !== 'sit' && (this.locked || busy)) { if (p.pose === 'walk' || p.pose === 'run') p.setPose('idle'); }
    const timeRuns = !(this.ui.menuOpen || this.ui.invOpen || this.mini) && this.mode === 'play'; // en los minijuegos el reloj se para (el trabajo cuenta 20 min al acabar)
    if (timeRuns && !(this.ui.dlgOpen && this.mode === 'play')) this.clock.update(dt);
    this.weather.update(dt, this.clock.hourAbs, this.audio);
    // NPC
    for (const n of this.npcs) { if (n.scene !== this.sceneId) continue; if (n.state === 'inside') n.insideTick(); n.update(dt); if (n.state === 'out') n.refresh(); }
    this.separarPNJ(dt);
    updatePandilla(this, dt);
    this.npcs = this.npcs.filter(n => !(n.def.ped && n.gone));
    if (this.scene.outdoor) { if (this.scene.edges) this.spawnPeds(dt); if (this.scene.traffic) this.updateTraffic(dt); }
    if (this.scene.tick) this.scene.tick(this, dt);
    this.chatter(dt); this.greetings();
    this.updateRez(dt);
    // entorno
    const h = this.clock.hour, ha = this.clock.hourAbs;
    const env = this.env = environment(this.clock, this.weather, this.scene, this.st);
    env.power = this.st.power; env.lightsOn = this.st.lightsOn; env.tvOn = this.st.tvOn; env.time = this.R.time;
    env.open = { hardware: ha < (this.clock.day === 2 ? 21 : 19), // los viernes (Día 2) Gus cierra a las nueve
      video: !this.st.rayGone && ha < 22.5, diner: ha < 23, arcade: ha < 22, cinema: ha < 24 && ha > 11, comics: ha < 20, post: ha < 17, tvshop: (ha % 24) >= 9 && (ha % 24) < 18, spillwayMenores: (ha % 24) >= 16 && (ha % 24) < 21, alley: true, plaza: true };
    for (const b of this.scene.buildings || []) if (!(b.id in env.open)) env.open[b.id] = b.gap ? true : b.openUntil ? h >= (b.openFrom ?? 7) && h < b.openUntil : true; // horario de tiendas de otras zonas
    if (this.scene.openAt) Object.assign(env.open, this.scene.openAt(ha, this));
    if (this.st.lightOverride.lamp35) this.st.lightOverride.lamp35 = Math.random() < 0.08 ? 0.1 : 1;
    const fo = farolasOverride(this); env.lightOverride = Object.keys(fo).length ? { ...fo, ...this.st.lightOverride } : this.st.lightOverride; // cuadro eléctrico de la calle (data/cuadro.js)
    this.world.updateLights(env, dt);
    for (const pr of this.world.props) if (pr.p.visibleIf) { const v = !!pr.p.visibleIf(this); for (const w of pr.views) w.visible = v; } // objetos que aparecen según la historia
    this.world.updateFades(p.x, p.y);
    this.st.terror = lerp(this.st.terror, this.st.terrorTarget, Math.min(1, dt * 2));
    updateLinterna(this, dt);
    updateRezSub(this, dt);
    updateSendero(this, dt); // apagones de las farolas del sendero de la ladera
    updateTramo4(this, dt); // tramo 4: Tommy sonámbulo y los finales de las 3:33
    updateDia3(this, dt); // Día 3 · tramo 1: Mercer en casa, la cabina y la pandilla en la Feria
    updateTramo2D3(this, dt); // Día 3 · tramo 2: la Feria del Cometa (12:00–18:00)
    updateTramo3D3(this, dt); // Día 3 · tramo 3: R.V. (18:15–00:00)
    updateTramo4D3(this, dt); // Día 3 · tramo 4: Fairhaven de noche (00:00–3:33)
    updateAluc(this, dt);
    updateEstatica(this, dt);
    env.terror = Math.max(this.st.terror, (this.st.miedo || 0) * 0.6); // el miedo también da grano y viñeta
    p.visible = this.mode !== 'title'; p.animate(dt); p.refresh();
    // cámara
    const c = this.R.cam; c.z = this.userZoom || this.zoomDefault();
    const [tx, ty] = this.camTarget(); const k = this.mode === 'title' ? 1 : Math.min(1, dt * 5);
    c.x = lerp(c.x, tx, k); c.y = lerp(c.y, ty, k); this.clampCam();
    this.R.frame(env, dt);
    // audio
    if (this.audio.ready) {
      let song = this.mode === 'title' ? 'title' : this.st.terrorMusic ? 'terror' : this.sceneId === 'video' ? (this.st.rayGone ? 'streetNight' : 'video') : !this.scene.outdoor && this.scene.music ? this.scene.music[env.night > 0.55 ? 'night' : 'day'] : env.night > 0.55 ? 'streetNight' : 'streetDay';
      if (this.st.flags.dayOver && this.mode === 'play' && !this.st.free && this.clock.day === 1) song = 'silence';
      this.audio.setSong(song);
      this.audio.setTension(clamp(Math.max(this.st.terror, (this.st.miedo || 0) * 0.7) * 1.2, 0, 1));
      this.audio.setMuffle(this.scene.outdoor ? this.weather.rain * 0.35 : 0.15);
      const carD = this.cars.reduce((m, cc) => Math.min(m, dist(cc.x + 1.5, cc.y, p.x, p.y)), 99);
      this.audio.ambience({ outdoor: this.scene.outdoor, rain: this.weather.rain, storm: this.weather.storm, fog: this.weather.fog, day: env.dayF, lightsOn: this.st.lightsOn && this.st.power, static: this.st.tvOn ? 0.25 : 0, engine: carD < 10 ? (1 - carD / 10) * 0.12 : 0 }, dt);
      if (this.st.phoneRinging) { this.ringT -= dt; if (this.ringT <= 0) { this.ringT = 3; if (this.sceneId === 'street' || Math.random() < 0.5) this.audio.play('ring'); } }
    }
    // HUD
    this.ui.setClock(this.clock.dateLabel, this.clock.label, this.scene.outdoor ? this.weather.label : 'Interior · ' + this.scene.name, fmt(this.money), this.st.miedo || 0, this.st.flashOn ? this.st.bat ?? 0.6 : null);
    this.updateQuestHud();
    this.ui.updateBubbles(dt);
    if (!this.ui.dlgOpen) I.endFrame();
  }
  controlPlayer(dt) {
    const I = this.input, p = this.player, W = this.world;
    const [ix, iy] = I.axis;
    if (ix || iy) {
      p.sitting = false;
      const [dx, dy] = tileDirFromInput(ix, iy), mag = Math.min(1, Math.hypot(ix, iy));
      const run = I.down('run');
      const sp = (run ? velCorrer(this) : 2.5) * mag; // con miedo alto corre peor
      const ox = p.x, oy = p.y;
      W.move(p, dx * sp * dt, dy * sp * dt);
      // empuje suave con NPC
      for (const n of this.npcs) if (n.state === 'out' && n.scene === this.sceneId) { const d = dist(n.x, n.y, p.x, p.y); if (d < 0.42 && d > 0.001) { p.x = ox; p.y = oy; } }
      p.dir = dirFromTile(dx, dy); p.setPose(run ? 'run' : 'walk');
      p.stepT -= dt; if (p.stepT <= 0) { p.stepT = run ? 0.16 : 0.27; this.audio.play('step', { vol: 0.045, indoor: !this.scene.outdoor, wet: this.weather.wet > 0.3 }); }
    } else if (p.pose !== 'sit') p.setPose('idle');
    // puertas y salida automáticas
    const sc = this.scene, enfriando = this.R.time < (this._cambioT || 0);
    if (sc.doors && !enfriando) for (const d of sc.doors) if (!d.manual && dist(p.x, p.y, d.x, d.y) < d.r && iy < -0.4) { // d.manual: solo con E (tapas en el suelo)
      if (!this.doorOpen(d)) { if (!(this.R.time < this._doorNag)) { this._doorNag = this.R.time + 6; this.doInteract({ it: d }); } continue; }
      this.goScene(d.to, d.tx, d.ty, d.dir); return;
    }
    if (!enfriando) for (const X of sc.exits || (sc.exit ? [sc.exit] : [])) if (p.y > X.y && p.x > X.x0 && p.x < X.x1 && iy > 0.4) { this.goScene(X.to, X.tx, X.ty, X.dir); return; } // salidas por abajo (sc.exits: varias)
    // salir andando por un lateral hacia la calle de al lado
    if (sc.sideExits && !enfriando) {
      const L = sc.sideExits.left, Rr = sc.sideExits.right;
      if (L && SCENES[L.to] && p.x < sc.bounds.x0 + 0.4 && ix < -0.4) { this.goScene(L.to, L.tx, L.ty, L.dir || 'W'); return; }
      if (Rr && SCENES[Rr.to] && p.x > sc.bounds.x1 - 0.4 && ix > 0.4) { this.goScene(Rr.to, Rr.tx, Rr.ty, Rr.dir || 'E'); return; }
    }
    // objetivo de interacción
    const T = this.target = this.findTarget();
    this.ui.prompt(T ? T.label : '');
    this.actCD = (this.actCD || 0) - dt;
    if (T && this.actCD <= 0 && I.consume('act')) this.doInteract(T);
  }
  // Puertas con horario (d.shop) o con llave (d.need): si no se puede entrar, se lanza INTERACT[d.id]
  doorOpen(d) { return (!d.need || this.has(d.need)) && (!d.needFlag || !!this.st.flags[d.needFlag]) && (!d.shop || !!(this.env.open && this.env.open[d.shop])); } // d.need: hace falta una llave
  findTarget() {
    const p = this.player, f = DIR_VEC[p.dir], sc = this.scene;
    let best = null, bs = 1e9;
    const consider = (x, y, r, t) => {
      const d = dist(p.x, p.y, x, y); if (d > r) return;
      const dot = d < 0.01 ? 1 : (f[0] * (x - p.x) + f[1] * (y - p.y)) / d;
      if (dot < -0.15 && d > 0.6) return;
      // vendedores tras el mostrador (talkR): si los miras de frente, ganan a los objetos del mostrador
      const s = t.npc && t.npc.def.talkR && dot > 0.9 ? -1 : d - dot * 0.6 + (t.pri || 0);
      if (s < bs) { bs = s; best = t; }
    };
    // los de la pandilla: solo si los miras y no estás encima (tras cambiar de personaje se quedan en tu sitio); los objetos ganan
    for (const c of this.seguidores || []) if (dist(p.x, p.y, c.x, c.y) > 0.35) consider(c.x, c.y, 1.2, { label: 'Hablar con ' + NOMBRE_PANDILLA[c.id], gang: c, pri: 0.35 });
    for (const n of this.npcs) if (n.state === 'out' && n.scene === sc.id && n.visible) consider(n.x, n.y, n.def.talkR || 1.4, { label: 'Hablar con ' + n.def.name, npc: n, pri: -0.3 });
    for (const it of sc.interact) if (!it.when || it.when(this)) consider(it.x, it.y, it.r, { label: it.id === 'phone' && this.st.phoneRinging ? 'Descolgar el teléfono' : it.label, it, pri: it.pri || 0 }); // it.pri < 0: gana a lo de alrededor
    if (sc.doors) for (const d of sc.doors) consider(d.x, d.y, d.r + 0.3, { label: d.labelOpen && this.doorOpen(d) ? d.labelOpen : d.label, door: d, pri: -0.2 });
    for (const X of sc.exits || (sc.exit ? [sc.exit] : [])) if (p.y > X.y - 0.5 && p.x > X.x0 && p.x < X.x1) best = { label: X.label, exit: X };
    return best;
  }
  async doInteract(T) {
    if (this.busyInteract) return;
    if (T.door && !this.doorOpen(T.door)) T = { it: T.door };
    else if (T.door) return this.goScene(T.door.to, T.door.tx, T.door.ty, T.door.dir);
    if (T.exit) return this.goScene(T.exit.to, T.exit.tx, T.exit.ty, T.exit.dir);
    this.locked = true; this.busyInteract = true; this.ui.prompt('');
    try {
      if (T.npc) {
        const n = T.npc; n.talking = true; n.face(this.player.x, this.player.y); this.player.face(n.x, n.y);
        reaccionPNJ(this, n); // con miedo alto, el PNJ lo nota
        const fn = STORY.TALK[n.def.ped ? 'ped' : n.id];
        if (fn) await fn(this, n);
        this.mem(n.id).talks++; n.talking = false; n.greetAt = performance.now() + 60000;
      } else if (T.gang) {
        const c = T.gang; c.face(this.player.x, this.player.y); this.player.face(c.x, c.y); c.refresh();
        if (STORY.TALK_PANDILLA) await STORY.TALK_PANDILLA(this, c.id);
      } else if (T.it) {
        this.player.face(T.it.x, T.it.y); this.player.setPose('act'); this.player.refresh();
        const fn = STORY.INTERACT[T.it.id]; if (fn) await fn(this, T.it);
      }
    } catch (e) { console.error(e); }
    if (this.player.pose === 'act') this.player.setPose('idle');
    this.busyInteract = false; this.actCD = 0.25; this.input.pressed.delete('act');
    this.locked = false;
  }
  updateQuestHud() {
    const items = [];
    for (const id of Object.keys(STORY.QUESTS)) if (this.qs[id] === 'active') items.push({ text: this.questText(id) });
    for (const [id, step] of Object.entries(this.sides)) if (step !== 'done') items.push({ text: '◇ ' + STORY.SIDE[id].steps[step] });
    const title = this.st.free ? 'Modo libre' : this.clock.day === 3 ? 'Día 3 · La Feria del Cometa' : this.clock.day === 2 ? 'Día 2 · Tommy no despierta' : this.st.flags.event333 ? 'La hora del sueño' : 'Primer turno';
    if (!items.length && this.st.free) items.push({ text: this.st.flags.c2Fin4 ? 'Explora Ashford Falls. El Día 4 llegará pronto.' : this.st.flags.c2Fin3 ? 'Explora Ashford Falls. Fairhaven de noche llegará pronto.' : this.st.flags.c2Fin2 ? 'Explora Ashford Falls. La noche de la Feria llegará pronto.' : this.st.flags.c2Fin1 ? 'Explora Ashford Falls. La Feria del Cometa llegará pronto.' : this.st.flags.d2Fin4 ? 'Explora Ashford Falls. El Día 3 llegará pronto.' : this.st.flags.d2Fin3 ? 'Explora Ashford Falls. El rescate de Tommy llegará pronto.' : this.st.flags.d2Fin2 ? 'Explora Ashford Falls. La noche del Día 2 llegará pronto.' : this.st.flags.d2Fin ? 'Explora Ashford Falls. El tramo 2 del Día 2 llegará pronto.' : 'Explora Ashford Falls. El Día 2 llegará pronto.' });
    this.ui.setQuest(title, items);
  }
  // ------------------------------------------------------------ vida en la calle
  spawnPeds(dt) {
    const ha = this.clock.hourAbs; this.pedT -= dt;
    if (this.pedT > 0 || this.st.blackout) return;
    this.pedT = 5 + Math.random() * 8;
    const hh = ha % 24;
    const sd = this.scene, base = hh >= 7 && hh < 19 ? 4 : hh < 21 ? 2 : hh < 23 ? 1 : 0;
    const max = Math.round(base * (sd.pedMax || 4) / 4); // sd.pedMax: peatones de día en calles concurridas
    const peds = this.npcs.filter(n => n.def.ped);
    if (peds.length >= max) return;
    // nunca nacen encima del jugador (al entrar por un lateral estás justo en el borde)
    const pl = this.player, libres = sd.edges.filter(e => { const q = sd.points[e]; return q && dist(q[0], q[1], pl.x, pl.y) > 4; });
    if (!libres.length) return;
    const from = pick(libres);
    const doors = sd.pedDoors ? sd.pedDoors.filter(d => !d.until || ha < d.until).map(d => d.id) : this.sceneId !== 'street' ? [] : ['dinerDoor', ...(ha < 22 ? ['arcadeDoor'] : []), ...(ha < 19 ? ['hwDoor', 'videoDoor'] : []), ...(ha < 24 ? ['cinemaDoor'] : []), ...(ha < 20 ? ['comicsDoor'] : []), ...(ha < 17 ? ['postDoor'] : [])];
    const otros = sd.edges.filter(e => e !== from);
    let target = (Math.random() < 0.3 && doors.length) || !otros.length ? pick(doors) : pick(otros);
    // calles con una sola salida (la Feria): dan un paseo y vuelven por donde vinieron
    if (!target) target = from;
    const via = (target === from || Math.random() < 0.35) && sd.wander && sd.wander.length ? pick(sd.wander) : null;
    const id = 'ped' + (this.pedN++);
    const pa = pick(this.pedArts);
    const def = { id, name: pick(pa.names), sheet: pa.sheet, scene: this.sceneId, ped: true, speed: 1.1 + Math.random() * 0.6, override: { act: 'ped', target, via, run: this.weather.raining, key: 'ped' } };
    const n = new NPC(def, pa.art, this.shadowTex, this);
    this.portraits[id] = pa.art.portrait;
    this.npcs.push(n); n.appear(from);
  }
  updateTraffic(dt) {
    this.carT -= dt;
    const hh = this.clock.hour;
    if (this.carT <= 0 && !this.st.blackout && this.cars.length < 2 && (hh > 6 || hh < 1)) {
      this.carT = (6 + Math.random() * 12 + (hh > 21 || hh < 6 ? 20 : 0)) * (this.scene.traffic.every || 1);
      const lane = pick(this.scene.traffic.lanes);
      if (!this.cars.some(c => c.dir === lane.dir)) this.cars.push(new Car(this, lane, pick(['#3a6ab0', '#b83a3a', '#e8e0c8', '#2f8a6a', '#6a3a8a', '#d8a020', '#5a3a2a', '#9aa0a8']), pick(['sedan', 'sedan', 'wagon', 'pickup', 'van', 'hatch', 'muscle', 'taxi', 'police'])));
    }
    for (const c of this.cars) c.update(dt);
    this.cars = this.cars.filter(c => { if (c.dead) { c.destroy(); return false; } return true; });
  }
  chatter(dt) {
    this.chatT -= dt; if (this.chatT > 0) return; this.chatT = 2.5;
    const idle = this.npcs.filter(n => n.scene === this.sceneId && n.state === 'out' && !n.path && !n.talking && n.chatCD <= 0);
    for (let i = 0; i < idle.length; i++) for (let j = i + 1; j < idle.length; j++) {
      const a = idle[i], b = idle[j];
      if (dist(a.x, a.y, b.x, b.y) > 2.6) continue;
      const kids = [a, b].every(n => n.id === 'kevin' || n.id === 'danny' || n.id === 'lucy' || n.id === 'tommy' || (n.def.sheet || '').startsWith('nin'));
      const pool = kids ? STORY.CHATTER.kids : this.weather.raining ? STORY.CHATTER.rain : this.env && this.env.night > 0.6 ? STORY.CHATTER.night : STORY.CHATTER.day;
      const [l1, l2] = pickFresh('chat_' + (kids ? 'kids' : pool === STORY.CHATTER.rain ? 'rain' : pool === STORY.CHATTER.night ? 'night' : 'day'), pool);
      if (!a.sitting) a.face(b.x, b.y); if (!b.sitting) b.face(a.x, a.y);
      this.ui.bubble(a, l1, 3); setTimeout(() => { if (b.state === 'out') this.ui.bubble(b, l2, 3); }, 2600);
      a.chatCD = b.chatCD = 28 + Math.random() * 20;
      return;
    }
  }
  greetings() {
    if (this.mode !== 'play' || this.ui.dlgOpen) return;
    const p = this.player;
    for (const n of this.npcs) {
      if (n.scene !== this.sceneId || n.state !== 'out' || n.talking || (n.greetAt && performance.now() < n.greetAt)) continue;
      if (dist(n.x, n.y, p.x, p.y) < 1.7) {
        // Vuelven a saludar pasado un rato, y nunca repiten frase hasta agotar su repertorio
        n.greetAt = performance.now() + (n.def.ped ? 90000 : 50000 + Math.random() * 30000);
        const g = STORY.GREET[n.id], k = n.def.ped && STORY.pedKind(this, n);
        const line = n.def.ped ? (Math.random() < 0.5 ? pickFresh('pedgreet_' + k, SALUDOS[k]) : null) : Array.isArray(g) ? pickFresh('greet_' + n.id, g) : g;
        if (line) this.ui.bubble(n, line, 2.4);
      }
    }
  }
  updateRez(dt) {
    const z = this.rez; if (!z) return;
    const p = this.player;
    z.view.visible = this.sceneId === 'street';
    z.ft -= dt; if (z.ft <= 0) { z.ft = 0.08 + Math.random() * 0.25; z.s.texture = this.rezTex[Math.floor(Math.random() * 3)]; z.s.alpha = 0.85 + Math.random() * 0.15; }
    const [sx, sy] = toS(z.x, z.y); z.view.position.set(Math.round(sx), Math.round(sy)); z.view.zIndex = z.y * 100;
    if (this.sceneId !== 'street') { this.st.terrorTarget = this.st.flags.dayOver ? 0 : 0.12; return; }
    const d = dist(z.x, z.y, p.x, p.y);
    this.st.terrorTarget = clamp(1.05 - d / 12, 0.15, 0.75);
    if (!z.seen && d < 16 && !this.locked) { const [scx] = this.R.toScreen(sx, sy); if (scx > 0 && scx < this.R.W) this.rezSeen(); }
    if (!z.active || this.locked) return;
    const vx = (z.x - p.x) / d, vy = (z.y - p.y) / d, f = DIR_VEC[p.dir];
    const looking = f[0] * vx + f[1] * vy > 0.45;
    if (!looking) {
      z.jumpT -= dt;
      if (z.jumpT <= 0) { z.jumpT = 0.55 + Math.random() * 0.4; const step = Math.min(0.95, d - 0.5); z.x -= vx * step; z.y -= vy * step; this.audio.play('static', { dur: 0.12, vol: 0.12 + (1 - d / 14) * 0.2 }); }
    }
    if (d < 0.85) this.caught();
  }
}

// Emisión del Canal 9: la Señorita Pip (blanco y negro, 160x120)
function drawPip(x, t, glitch) {
  const W = 160, H = 120, jit = glitch ? Math.round((Math.random() - 0.5) * 4 * glitch) : 0;
  x.fillStyle = '#5a5a5a'; x.fillRect(0, 0, W, H);
  for (let j = 0; j < H; j += 2) { x.fillStyle = `rgba(0,0,0,${0.12 + Math.sin(j * 0.3 + t * 8) * 0.04})`; x.fillRect(0, j, W, 1); }
  // decorado: sol con cara y nubes
  x.fillStyle = '#c8c8c8'; x.beginPath(); x.arc(28 + jit, 28, 14, 0, 7); x.fill();
  x.fillStyle = '#222'; x.fillRect(22 + jit, 24, 3, 3); x.fillRect(32 + jit, 24, 3, 3); x.fillRect(23 + jit, 33, 11, 2);
  x.fillStyle = '#9a9a9a'; x.fillRect(110, 18, 30, 8); x.fillRect(118, 12, 16, 8);
  x.fillStyle = '#3a3a3a'; x.fillRect(0, 92, W, 28);
  // la presentadora
  const cx = 80 + jit, by = 98;
  x.fillStyle = '#e0e0e0'; x.fillRect(cx - 18, by - 34, 36, 36);
  x.fillStyle = '#ffffff'; x.fillRect(cx - 10, by - 34, 20, 6);
  x.fillStyle = '#d0d0d0'; x.fillRect(cx - 3, by - 42, 6, 8);
  x.fillStyle = '#d8d8d8'; x.beginPath(); x.arc(cx, by - 56, 15, 0, 7); x.fill();
  x.fillStyle = '#1a1a1a'; x.fillRect(cx - 17, by - 72, 34, 10); x.fillRect(cx - 18, by - 64, 6, 18); x.fillRect(cx + 12, by - 64, 6, 18);
  const ey = glitch > 1 ? 4 : 2;
  x.fillStyle = '#000'; x.fillRect(cx - 7, by - 59, 3, ey); x.fillRect(cx + 4, by - 59, 3, ey);
  const mw = 12 + glitch * 7 + Math.sin(t * 3) * 1;
  x.fillStyle = '#111'; x.fillRect(cx - mw / 2, by - 50, mw, 3 + glitch);
  if (glitch) { x.fillStyle = '#eee'; for (let i = 0; i < mw - 2; i += 3) x.fillRect(cx - mw / 2 + 1 + i, by - 50, 2, 2); }
  // logo
  x.fillStyle = '#fff'; pixelText(x, 'CANAL 9', 6, 104, '#ffffff', 1);
  // estática
  const n = 600 + glitch * 1800;
  for (let i = 0; i < n; i++) { const v = Math.random() * 255 | 0; x.fillStyle = `rgba(${v},${v},${v},${0.25 + glitch * 0.15})`; x.fillRect(Math.random() * W | 0, Math.random() * H | 0, 1, 1); }
  if (Math.random() < 0.08 + glitch * 0.15) { const y = Math.random() * H | 0; x.drawImage(x.canvas, 0, y, W, 8, (Math.random() - 0.5) * 20, y, W, 8); }
}
