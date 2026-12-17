// ===== Tommy sonámbulo (Día 2, tramo 4) =====
// A medianoche Tommy sale de casa dormido y camina despacio hacia el agua: Elm baja → verja → sendero → orilla →
// hasta el final del embarcadero (REGLAS: los sonámbulos van al embalse; si llegan al agua antes de las 3:33,
// desaparecen; despertarlos de golpe es peligroso). Su avance va con el reloj del juego, así que sigue andando
// aunque estés en otra escena (con Danny en la colina, por ejemplo).
//  - Si alguien de la pandilla se le pone delante, se para un rato y luego lo rodea.
//  - Con luz (el haz de la linterna sobre todo; las farolas, un poco) va más despacio.
// Estado en g.st.son (se guarda con la partida). Lo usa data/dia2e.js.
import { toS, WS } from '../iso.js';
import { clamp, dist } from '../util.js';
import { Character } from './entities.js';
import { SCENES } from '../data/scenes.js';
import { centroSenda } from '../data/zonas/sendero.js';
import { luzEnPunto, enCono } from './linterna.js';
import { dondeEsta } from './pandilla.js';

const senda = []; for (let x = 3; x < 62; x += 3) senda.push([x, centroSenda(x) + 0.2]); senda.push([62.6, centroSenda(62.6) + 0.2]);
export const RUTA = {
  elmBaja: { pts: [[25.6, 6.0], [29, 9.6], [35, 13.8], [44.8, 14.4]], sig: ['sendero', 1.4, 8.4] },
  sendero: { pts: senda, sig: ['orilla', 1.4, 9.0] },
  orilla: { pts: [[6, 9.2], [20, 9.4], [36, 9.2], [41, 9.0], [53.4, 9.0]], sig: null },   // el último punto: el agua
};
export const VEL = 0.85;           // casillas por minuto de juego, andando sin estorbos
const PARADA = 2.2;                // minutos de juego que se queda quieto delante de alguien antes de rodearlo
const K_HAZ = 0.35, K_FAROLA = 0.75;

export const sonActivo = g => !!(g.st.son && !g.st.son.fin);
export function empezarSonambulo(g, scene = 'elmBaja', i = 0) {
  const p = RUTA[scene].pts[i];
  g.st.son = { scene, i: i + 1, x: p[0], y: p[1], lastT: g.clock.t, parado: 0, rodeo: null, agua: false, fin: false, murmT: 3 };
}
export function pararSonambulo(g) { if (g.st.son) g.st.son.fin = true; quitarVista(g); }

// ---------------------------------------------------------------- vista (solo en la escena de Tommy)
function quitarVista(g) { const c = g._tommy; if (c && c.view.parent) c.view.parent.removeChild(c.view); }
function vista(g) {
  const s = g.st.son;
  if (!s || s.fin || s.scene !== g.sceneId || s.agua) { quitarVista(g); return null; }
  let c = g._tommy;
  if (!c || c.view.destroyed) {
    const d = g.npcDefs.find(n => n.id === 'tommy');
    c = g._tommy = new Character('tommy', g.artFor(d.sheet || 'tommy', d.spec), g.shadowTex);
  }
  if (!c.view.parent) g.R.worldObj.addChild(c.view);
  return c;
}
export const tommyEnt = g => (g.st.son && g.st.son.scene === g.sceneId ? g._tommy : null);

// ---------------------------------------------------------------- quién le estorba
function estorbos(g) {
  const s = g.st.son, out = [];
  if (s.scene === g.sceneId) { out.push(g.player); for (const c of g.seguidores || []) out.push(c); }
  const P = g.st.pandilla;
  if (P && P.solo) for (const id of P.ids) { if (id === P.ctrl) continue; const w = dondeEsta(g, id); if (w && w.scene === s.scene && !(s.scene === g.sceneId && (g.seguidores || []).some(c => c.id === id))) out.push(w); }
  return out;
}
// luz sobre Tommy: 1 sin luz, K_HAZ con el haz encima, K_FAROLA bajo una farola encendida
function factorLuz(g, s) {
  if (s.scene === g.sceneId) {
    if (g.st.flashOn && enCono(g, s.x, s.y)) return K_HAZ;
    return luzEnPunto(g, s.x, s.y, false) > 0.2 ? K_FAROLA : 1;
  }
  return luzEstatica(s.scene, s.x, s.y) > 0.2 ? K_FAROLA : 1;
}
// Luz de las farolas de una escena que no está cargada (de noche siempre encendidas)
export function luzEstatica(scene, x, y) {
  let l = 0;
  for (const L of SCENES[scene].lights || []) {
    if (L.kind !== 'lamp') continue;
    const r = L.r || 60, d = Math.hypot((L.x - x) / (r / 32), (L.y - y) / (r / 24));
    if (d < 1) l += (1 - d) * 0.8;
  }
  return l;
}

// ---------------------------------------------------------------- cada fotograma
export function updateSonambulo(g, dt) {
  const s = g.st.son; if (!s || s.fin) { quitarVista(g); return; }
  const dm = clamp(g.clock.t - s.lastT, 0, 90); s.lastT = g.clock.t;   // minutos de juego desde el último fotograma
  const c = vista(g);
  if (s.agua) return;
  const R = RUTA[s.scene], dest = s.rodeo ? s.rodeo[0] : R.pts[s.i];
  const dx = dest[0] - s.x, dy = dest[1] - s.y, d = Math.hypot(dx, dy), dn = d || 1;
  const mx = dx / dn, my = dy / dn;
  // ¿alguien delante?
  let bloq = null;
  if (!s.rodeo) for (const e of estorbos(g)) { const ex = e.x - s.x, ey = e.y - s.y, de = Math.hypot(ex, ey); if (de < 0.95 && (ex * mx + ey * my) / (de || 1) > 0.25) { bloq = e; break; } }
  if (bloq) {
    s.parado += dm; s.bloqT = (s.bloqT || 0) + dm;
    if (!s.avisoBloq) { s.avisoBloq = true; g.st.flags.d4Frenado = true; }
    if (s.parado >= PARADA) {                                  // lo rodea por el lado que tenga sitio
      const B = SCENES[s.scene].bounds, enMuelle = s.scene === 'orilla' && s.x > 41;
      const y0 = enMuelle ? 8.25 : B.y0 + 0.4, y1 = enMuelle ? 9.75 : B.y1 - 0.4;
      let side = s.y >= bloq.y ? 1 : -1; if (s.y + side * 1.2 > y1 || s.y + side * 1.2 < y0) side = -side;
      const yy = clamp(s.y + side * 1.2, y0, y1);
      s.rodeo = [[s.x + mx * 0.6, yy], [s.x + mx * 2.2, yy]]; s.parado = 0;
      if (!s.rodeo0 && Math.hypot(dest[0] - bloq.x, dest[1] - bloq.y) < 1.6 && s.i < R.pts.length - 1) s.i++;   // el punto al que iba está ocupado: sigue al siguiente
    }
    if (c) { c.setPose('idle'); c.face(bloq.x, bloq.y); }
  } else {
    s.parado = Math.max(0, s.parado - dm * 0.5);
    // recorre lo que le toca en este fotograma (puede pasar varios puntos, o de escena, si el reloj ha saltado)
    let resto = VEL * factorLuz(g, s) * dm, ux = mx, uy = my;
    for (let n = 0; n < 40 && resto > 1e-4 && !s.agua; n++) {
      const R2 = RUTA[s.scene], t = s.rodeo ? s.rodeo[0] : R2.pts[s.i];
      const ex = t[0] - s.x, ey = t[1] - s.y, de = Math.hypot(ex, ey);
      if (de > 1e-4) { ux = ex / de; uy = ey / de; }
      const paso = Math.min(de, resto); s.x += ux * paso; s.y += uy * paso; resto -= paso;
      if (de - paso < 0.02) {
        if (s.rodeo) { s.rodeo.shift(); if (!s.rodeo.length) s.rodeo = null; }
        else if (++s.i >= R2.pts.length) {
          if (R2.sig) { const [sc, x, y] = R2.sig; s.scene = sc; s.i = 0; s.x = x; s.y = y; quitarVista(g); }
          else { s.agua = true; s.aguaT = g.clock.t; }
        }
      }
    }
    if (c && s.scene === g.sceneId) { c.face(s.x + ux, s.y + uy); c.setPose(dm > 0 ? 'walk' : 'idle'); }
  }
  if (c && s.scene === g.sceneId && !s.agua) {
    c.x = s.x; c.y = s.y; c.animate(dt * 0.6); c.refresh();
    s.murmT -= dt; if (s.murmT <= 0 && dist(c.x, c.y, g.player.x, g.player.y) < 7) { s.murmT = 7 + Math.random() * 6; g.ui.bubble(c, ['la campana…', 'ya voy…', 'tres, tres, tres…', 'me llama…', 'está muy fría…'][Math.floor(Math.random() * 5)], 2.4); }
  }
}

// ¿A cuántas casillas de un punto (en la escena de Tommy) está?
export function distTommy(g, scene, x, y) { const s = g.st.son; return s && s.scene === scene ? Math.hypot(s.x - x, s.y - y) : Infinity; }
// Para las pruebas y la tarjeta final
export const estadoSon = g => { const s = g.st.son; return s ? { scene: s.scene, x: +s.x.toFixed(1), y: +s.y.toFixed(1), i: s.i, agua: s.agua, rodeo: !!s.rodeo, parado: +s.parado.toFixed(1) } : null; };
