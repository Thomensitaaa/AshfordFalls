// ===== Linterna y miedo =====
// Linterna: la roja de Gus (linternaGus) o la del sótano (linterna). Tecla F (o LT en el mando) o «Usar» en el
// inventario. Da un cono de luz hacia donde mira Jason (se suma al lightmap como una luz más) y gasta pilas
// (st.bat, 0..1); con un pack de pilas se recarga. Con poca batería parpadea; sin pilas se apaga.
// Miedo (st.miedo, 0..1): sube a oscuras sin luz y con los sustos (st.terror); baja con luz, en salas seguras y
// comiendo. Se ve en el HUD y alimenta el grano, la viñeta y la música de tensión. Con mucho miedo Jason corre
// peor y se le puede caer la linterna (REGLAS, «Medidor de miedo»).
import { toS, DIR_VEC, WS } from '../iso.js';
import { clamp } from '../util.js';

const BAT_SEG = 300;          // segundos reales que dura una carga completa
const LARGO = 7;            // alcance del cono, en casillas
export const LINTERNAS = ['linternaGus', 'linterna'];
export const SALAS_SEGURAS = ['video', 'diner', 'casaJason', 'casaSalon', 'casaPasillo', 'casaMama'];
export const COMIDA = { cafe: 0.25, tarta: 0.4, batido: 0.4, palomitas: 0.3 };

let coneTex = null, haloTex = null;
function texturas() {
  if (coneTex) return;
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const x = c.getContext('2d'), ox = 14, oy = 64;
  const g = x.createRadialGradient(ox, oy, 4, ox, oy, 240);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.7, 'rgba(255,255,255,0.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.beginPath(); x.moveTo(ox, oy);
  const a = 0.42; x.lineTo(ox + 240 * Math.cos(-a), oy + 240 * Math.sin(-a)); x.arc(ox, oy, 240, -a, a); x.closePath(); x.fill();
  x.globalCompositeOperation = 'destination-in'; // bordes suaves del cono
  const e = x.createLinearGradient(0, 0, 0, 128); e.addColorStop(0, 'rgba(0,0,0,0)'); e.addColorStop(0.2, 'rgba(0,0,0,1)'); e.addColorStop(0.8, 'rgba(0,0,0,1)'); e.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = e; x.fillRect(0, 0, 256, 128);
  coneTex = PIXI.Texture.from(c);
  const h = document.createElement('canvas'); h.width = h.height = 64; const y = h.getContext('2d');
  const r = y.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,0.9)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  y.fillStyle = r; y.fillRect(0, 0, 64, 64); haloTex = PIXI.Texture.from(h);
}

export const tieneLinterna = g => LINTERNAS.some(id => g.has(id));

// Encender o apagar
export function toggleLinterna(g) {
  if (!tieneLinterna(g)) { g.ui.toast('No tienes linterna'); return; }
  if (!g.st.flashOn && (g.st.bat ?? 0.6) <= 0) { g.ui.toast('La linterna no tiene pilas'); g.audio.play('switch'); return; }
  g.st.flashOn = !g.st.flashOn; g.audio.play('switch');
}

// Usar un objeto del inventario. Devuelve el texto que dice Jason (o null)
// Usos especiales que registra la historia (p. ej. los petardos en el tramo 4): id → fn(g) que devuelve texto, null o undefined (= uso normal)
export const USOS = {};
export function usarObjeto(g, id) {
  if (USOS[id]) { const r = USOS[id](g); if (r !== undefined) return r; }
  if (LINTERNAS.includes(id)) { toggleLinterna(g); return null; }
  if (id === 'pilas') {
    if (!tieneLinterna(g)) return 'Pilas sin linterna. Muy útil.';
    if ((g.st.bat ?? 0.6) > 0.95) return 'La linterna ya tiene las pilas nuevas.';
    gastar(g, id); g.st.bat = 1; g.audio.play('switch'); g.ui.toast('Linterna: pilas nuevas');
    return 'Pilas nuevas. Luz para un buen rato.';
  }
  if (id in COMIDA) {
    gastar(g, id); g.st.miedo = Math.max(0, (g.st.miedo || 0) - COMIDA[id]); g.audio.play('pickup');
    return { cafe: 'Café de Dot. Amargo y caliente. Se me pasa un poco el tembleque.', tarta: 'Tarta de manzana. Durante un minuto, el mundo es un sitio normal.', batido: 'Batido de fresa. Imposible tener miedo con un batido en la mano.', palomitas: 'Palomitas de ayer. Masticar algo ayuda a no pensar.' }[id];
  }
  if (id === 'velas') return 'Velas para un apagón. Mejor guardarlas para cuando haga falta de verdad.';
  if (id === 'cinta') return 'Cinta americana. Ya encontraré algo que arreglar.';
  return 'No sé qué hacer con esto ahora mismo.';
}
function gastar(g, id) { const n = g.qty(id); if (n > 1) g.inv.qty[id] = n - 1; else g.take(id); }

// ¿Cuánta luz hay en un punto? (ambiente + luces encendidas cercanas), 0..1+. Sin la linterna.
export function luzEnPunto(g, x, y, conAmbiente = true) {
  const a = g.env.ambient, lum = (((a >> 16) & 255) + ((a >> 8) & 255) + (a & 255)) / 765;
  let l = conAmbiente ? lum : 0;
  for (const o of g.world.lights || []) {
    if (o.v < 0.2) continue;
    // la mancha de luz mide r/32 casillas a lo ancho y r/24 a lo hondo (textura de 128 px, escala r/64, y a la mitad)
    const r = o.L.r || 60, ex = (o.L.x - x) / (r / 32), ey = (o.L.y - y) / (r / 24), d = Math.hypot(ex, ey);
    if (d < 1) l += o.v * Math.min(1, o.L.k || 1) * (1 - d) * 0.8;
  }
  return l;
}
const luzEn = g => luzEnPunto(g, g.player.x, g.player.y);
// Fuerza del haz en este fotograma (0 apagada, 0.15 en un parpadeo, 1 encendida) y si un punto cae dentro del cono
export let flashK = 0;
export function enCono(g, x, y) {
  if (flashK < 0.5) return false;
  const p = g.player, f = DIR_VEC[p.dir] || [0, 1], dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy);
  if (d > LARGO) return false; if (d < 0.6) return true;
  return Math.acos(clamp((f[0] * dx + f[1] * dy) / (d * Math.hypot(f[0], f[1])), -1, 1)) < 0.5;
}

// Cada fotograma: batería, cono de luz y miedo
export function updateLinterna(g, dt) {
  texturas();
  const R = g.R, p = g.player, st = g.st;
  if (st.bat == null) st.bat = 0.6;
  if (st.flashOn && !tieneLinterna(g)) st.flashOn = false;
  // batería
  if (st.flashOn && !g.locked) {
    st.bat = Math.max(0, st.bat - dt / BAT_SEG);
    if (st.bat === 0) { st.flashOn = false; g.ui.toast('La linterna se ha quedado sin pilas'); g.audio.play('switch'); }
    else if ((st.miedo || 0) > 0.85 && Math.random() < dt / 20) { st.flashOn = false; g.ui.toast('¡Te tiemblan las manos y se te cae la linterna! (F)'); g.audio.play('switch'); }
  }
  // cono (se recrea si la escena ha vaciado la capa de luces)
  if (!g.flashC || !g.flashC.parent || g.flashC.destroyed) {
    const c = new PIXI.Container(), cone = new PIXI.Sprite(coneTex), halo = new PIXI.Sprite(haloTex);
    cone.anchor.set(14 / 256, 0.5); cone.blendMode = PIXI.BLEND_MODES.ADD; cone.tint = 0xfff0c8;
    halo.anchor.set(0.5); halo.blendMode = PIXI.BLEND_MODES.ADD; halo.tint = 0xfff0c8;
    const cone2 = new PIXI.Sprite(coneTex); cone2.anchor.copyFrom(cone.anchor); cone2.blendMode = PIXI.BLEND_MODES.ADD; cone2.tint = 0xffffff; // segunda pasada: más brillo en el centro
    c.addChild(cone, cone2, halo); c.cone = cone; c.cone2 = cone2; c.halo = halo; R.lightPool.addChild(c); g.flashC = c;
  }
  const c = g.flashC, on = st.flashOn && p.visible;
  let k = on ? 1 : 0;
  if (on && st.bat < 0.15 && Math.sin(R.time * 17) + Math.sin(R.time * 5.3) > 1.2) k = 0.15; // pocas pilas: parpadea
  c.visible = k > 0; flashK = k;
  if (c.visible) {
    const [sx, sy] = toS(p.x, p.y); c.position.set(sx, sy - 6 * WS);
    const f = DIR_VEC[p.dir] || [0, 1];
    c.scale.set(1, 6 / 16);                                 // de casillas a pantalla (16 px de ancho por 6 de fondo)
    c.cone.rotation = Math.atan2(f[1], f[0]);
    const s = (LARGO * 16 * WS) / 242; c.cone.scale.set(s, s * 1.1);
    c.halo.scale.set(1.6 * WS, 1.6 * WS * 2.2);
    c.cone.alpha = k * (0.85 + 0.15 * Math.min(1, st.bat * 3)); c.halo.alpha = k * 0.45;
    c.cone2.rotation = c.cone.rotation; c.cone2.scale.copyFrom(c.cone.scale); c.cone2.alpha = c.cone.alpha * 0.6;
  }
  // miedo
  if (st.miedo == null) st.miedo = 0;
  if (g.mode === 'play' && !st.flags.dayOver) {
    const luz = luzEn(g) + (on ? 0.45 : 0), oscuro = luz < 0.4;
    const segura = SALAS_SEGURAS.includes(g.sceneId) && st.power !== false;
    let d = 0;
    if (oscuro) d += on ? 0.002 : 0.012; else d -= 0.006;
    if (segura) d -= 0.02;
    d += (st.terror || 0) * 0.02;
    st.miedo = clamp(st.miedo + d * dt, 0, 1);
    st.oscuro = oscuro;
  }
}

// con miedo alto Jason corre peor (REGLAS): de 4,3 a 3,0 casillas/s entre miedo 0,5 y 1
export const velCorrer = g => 4.3 - Math.max(0, (g.st.miedo || 0) - 0.5) * 2.6;
