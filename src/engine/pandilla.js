// ===== La pandilla: seguidores y rueda de cambio de personaje (docs/JUGABLES.md) =====
// g.st.pandilla = { ids: [...], ctrl } (se guarda con la partida). El personaje que llevas es siempre g.player:
// al cambiar, el jugador y el seguidor elegido se intercambian sitio, aspecto e id (los demás siguen detrás).
// Rueda: mantener Q (teclado) o LB (mando) → cuatro retratos; se elige con la dirección y se suelta.
// Un toque corto de LB sigue alejando el zoom.
import { Character } from './entities.js';
import { dist, clamp } from '../util.js';

export const MIEMBROS = ['jason', 'kevin', 'danny', 'carla'];
export const NOMBRE = { jason: 'Jason', kevin: 'Kevin', danny: 'Danny', carla: 'Carla' };
// Cuando un texto de objeto es de Jason (en su voz) pero Jason no está contigo, el que llevas dice una de estas
export const SIN_JASON = {
  kevin: ['Bah. Esto se lo dejo a Jason, que se fija en todo.', 'Nada. Bueno, nada que se pueda patear.', 'Si Jason estuviera aquí, ya le habría sacado una historia a esto.'],
  danny: ['Nada medible aquí. Sigo.', 'Lo apunto mentalmente. Luego se lo cuento a Jason.', 'Interesante. No. No mucho.'],
  carla: ['Jason sabría qué es esto. Yo solo veo… esto.', 'Lo miro bien. Nada raro. Por ahora.', 'Me lo guardo para contárselo a Jason.'],
};
export const jasonCerca = g => (g.player.id || 'jason') === 'jason' || (g.seguidores || []).some(c => c.id === 'jason');
const POS = { jason: [0, -1], kevin: [1, 0], danny: [0, 1], carla: [-1, 0] };   // sitio de cada retrato en la rueda
const HOLD = 0.22, PASO = 0.12, HUECO = 1.0;                                    // seg. para abrir · rastro · distancia entre seguidores

function arte(g, id) {
  const A = g._artesP || (g._artesP = {});
  if (!A[id]) {
    if (id === 'jason') A.jason = g._artJason;
    else { const d = g.npcDefs.find(n => n.id === id); A[id] = g.artFor(d.sheet || id, d.spec); }
  }
  return A[id];
}
function quitar(g) { for (const c of g.seguidores || []) if (c.view.parent) c.view.parent.removeChild(c.view); g.seguidores = []; }

// Forma (o rehace) la pandilla; quien manda es g.player
export function formarPandilla(g, ids = MIEMBROS) { g.st.pandilla = { ids: [...ids], ctrl: g.player.id || 'jason' }; montar(g); }
export function deshacerPandilla(g) {
  quitar(g); g.st.pandilla = null; g._rastro = [];
  if (g.player.id !== 'jason') { g.player.id = 'jason'; g.player.setArt(g._artJason); }
}
// Quiénes te siguen: todos menos el que llevas y el que va por su cuenta (P.solo); si llevas al que va solo, nadie
const quienesSiguen = P => (P.solo && P.ctrl === P.solo ? [] : P.ids.filter(id => id !== P.ctrl && id !== P.solo));
function montar(g) {
  quitar(g);
  const P = g.st.pandilla, p = g.player;
  if (p.id !== P.ctrl) { p.id = P.ctrl; p.setArt(arte(g, P.ctrl)); }
  g.seguidores = quienesSiguen(P).map(id => new Character(id, arte(g, id), g.shadowTex));
  colocarPandilla(g);
}

// ---------------------------------------------------------------- separarse (Día 2, tramo 4: Danny se va solo al poste)
// P.solo: el que va por su cuenta; P.soloPos: dónde está mientras llevas al grupo; P.grupoPos: dónde se quedó el grupo
// mientras llevas al que va solo. Saltar de uno a otro con la rueda cambia de escena.
export function separar(g, id, scene, x, y, dir = 'S') {
  const P = g.st.pandilla; if (!P) return;
  if (P.ctrl === id) cambiarA(g, P.ids.find(i => i !== id), true);
  P.solo = id; P.soloPos = { scene, x, y, dir }; P.grupoPos = null; montar(g);
}
// El que llevas se va solo (Día 3: Kevin se cuela en Fairhaven); el grupo se queda en pos. Con la rueda vuelves al grupo
export function irSolo(g, pos) {
  const P = g.st.pandilla; if (!P) return;
  P.solo = P.ctrl; P.grupoPos = pos; P.soloPos = null; montar(g);
}
export function juntar(g) {
  const P = g.st.pandilla; if (!P || !P.solo) return;
  P.solo = null; P.soloPos = P.grupoPos = null; montar(g);
}
// Dónde está ahora un miembro (escena y posición), lo lleves o no
export function dondeEsta(g, id) {
  const P = g.st.pandilla, p = g.player;
  if (!P || id === P.ctrl) return { scene: g.sceneId, x: p.x, y: p.y };
  if (P.solo === id) return P.soloPos;
  if (P.solo && P.ctrl === P.solo) return P.grupoPos;
  const c = (g.seguidores || []).find(s => s.id === id); return c ? { scene: g.sceneId, x: c.x, y: c.y } : null;
}
function saltar(g, id) {
  const P = g.st.pandilla, p = g.player, aqui = { scene: g.sceneId, x: p.x, y: p.y, dir: p.dir };
  let dest;
  if (id === P.solo) { P.grupoPos = aqui; dest = P.soloPos; }
  else { P.soloPos = aqui; dest = P.grupoPos; P.grupoPos = null; }
  P.ctrl = id; montar(g);
  g.audio.play('select'); g.ui.toast('Ahora llevas a ' + NOMBRE[id], 'quest');
  if (g.sceneId === dest.scene) { p.x = dest.x; p.y = dest.y; p.dir = dest.dir || 'S'; colocarPandilla(g); g.snapCamera(); }
  else g.goScene(dest.scene, dest.x, dest.y, dest.dir || 'S');
  return true;
}
// Al entrar en una escena: los seguidores aparecen junto al jugador (donde haya sitio)
export function colocarPandilla(g) {
  if (!g.st.pandilla) { if (g.seguidores && g.seguidores.length) quitar(g); return; }
  if (!g.seguidores || g.seguidores.length !== quienesSiguen(g.st.pandilla).length) return montar(g);
  const p = g.player, W = g.world; g._rastro = [];
  g.seguidores.forEach((c, i) => {
    const k = HUECO * (i + 1); let pos = [p.x, p.y];
    for (const [dx, dy] of [[-k, 0], [k, 0], [0, k], [0, -k], [-k * 0.7, k * 0.7], [k * 0.7, k * 0.7]]) if (!W.solidAt(p.x + dx, p.y + dy, 0.22)) { pos = [p.x + dx, p.y + dy]; break; }
    c.x = pos[0]; c.y = pos[1]; c.dir = p.dir; c.setPose('idle');
    if (!c.view.parent) g.R.worldObj.addChild(c.view);
    c.refresh();
  });
}

// Cada fotograma: los seguidores van por el rastro del jugador, cada uno un poco más atrás
export function updatePandilla(g, dt) {
  if (!g.st.pandilla || !g.seguidores) return;
  const p = g.player, R = g._rastro || (g._rastro = []), last = R[R.length - 1];
  if (!last || dist(last[0], last[1], p.x, p.y) > PASO) { R.push([p.x, p.y]); if (R.length > 90) R.shift(); }
  g.seguidores.forEach((c, i) => {
    const idx = R.length - 1 - Math.round((i + 1) * HUECO / PASO);
    if (idx >= 0) {
      const [tx, ty] = R[idx], d = dist(c.x, c.y, tx, ty);
      if (d > 5) { c.x = tx; c.y = ty; }
      else if (d > 0.05) { const sp = clamp(d * 4, 2.2, 6); c.stepTo(g.world, tx, ty, sp, dt, sp > 4); }
      else { c.setPose('idle'); c.face(p.x, p.y); }
    } else { c.setPose('idle'); if (dist(c.x, c.y, p.x, p.y) > 0.3) c.face(p.x, p.y); }
    c.animate(dt); c.refresh();
  });
}

// Cambiar al personaje id (deben estar juntos: el cambio es instantáneo)
export function cambiarA(g, id, callado) {
  const P = g.st.pandilla, p = g.player; if (!P) return false;
  if (P.solo && id !== P.ctrl && (id === P.solo || P.ctrl === P.solo)) return saltar(g, id);   // está en otro sitio
  const c = (g.seguidores || []).find(s => s.id === id); if (!c) return false;
  const t = { x: p.x, y: p.y, dir: p.dir, art: p.art, id: p.id };
  p.x = c.x; p.y = c.y; p.dir = c.dir; p.id = c.id; p.setArt(c.art); p.setPose('idle');
  c.x = t.x; c.y = t.y; c.dir = t.dir; c.id = t.id; c.setArt(t.art); c.setPose('idle');
  P.ctrl = id; g._rastro = [];
  if (!callado) { g.audio.play('select'); g.ui.toast('Ahora llevas a ' + NOMBRE[id], 'quest'); }
  return true;
}

// ---------------------------------------------------------------- rueda
let dom = null;
function ruedaDom() {
  if (dom) return dom;
  const el = document.createElement('div'); el.id = 'rueda';
  el.style.cssText = 'position:fixed;inset:0;display:none;align-items:center;justify-content:center;z-index:25;pointer-events:none;background:radial-gradient(circle,rgba(10,6,20,.55),rgba(10,6,20,.15) 60%,transparent)';
  const box = document.createElement('div'); box.style.cssText = 'position:relative;width:340px;height:340px';
  const slots = {};
  for (const id of MIEMBROS) {
    const [dx, dy] = POS[id], s = document.createElement('div');
    s.style.cssText = `position:absolute;left:${130 + dx * 115}px;top:${118 + dy * 115}px;width:80px;text-align:center;font:20px VT323,monospace;color:#f4ecd8;transition:transform .08s`;
    const cv = document.createElement('canvas'); cv.width = 72; cv.height = 72;
    cv.style.cssText = 'width:72px;height:72px;image-rendering:pixelated;border:3px solid #5a4a7a;border-radius:8px;background:#2a1f3d;display:block;margin:0 auto';
    const nm = document.createElement('div'); nm.textContent = NOMBRE[id]; nm.style.cssText = 'margin-top:2px;text-shadow:2px 2px 0 #000';
    s.append(cv, nm); box.appendChild(s); slots[id] = { s, cv };
  }
  const hint = document.createElement('div'); hint.style.cssText = 'position:absolute;left:0;right:0;top:350px;text-align:center;font:18px VT323,monospace;color:#c8b8e8;text-shadow:2px 2px 0 #000';
  hint.textContent = 'elige y suelta';
  box.appendChild(hint); el.appendChild(box); document.body.appendChild(el);
  return (dom = { el, slots });
}
function pintarRueda(g, sel) {
  const D = ruedaDom(), P = g.st.pandilla;
  for (const id of MIEMBROS) {
    const { s, cv } = D.slots[id], esta = P.ids.includes(id), on = id === sel;
    s.style.opacity = esta ? 1 : 0.25; s.style.transform = on ? 'scale(1.18)' : 'scale(1)';
    cv.style.borderColor = on ? '#ffd23c' : id === P.ctrl ? '#8ad0f0' : '#5a4a7a';
    const x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.clearRect(0, 0, 72, 72);
    const pr = arte(g, id).portrait; if (pr) x.drawImage(pr, 0, 0, 72, 72);
  }
}
export const ruedaAbierta = g => !!(g._rueda && g._rueda.open);
// Devuelve true mientras la rueda está abierta (el jugador no se mueve)
export function inputRueda(g, dt, I) {
  const R = g._rueda || (g._rueda = { t: 0, open: false, sel: null, pad: false });
  const P = g.st.pandilla, puede = P && P.ids.length > 1 && !g.locked && g.mode === 'play';
  if (I.down('rueda')) {
    R.t += dt; R.pad = R.pad || I.padHeld.has('rueda');
    if (!R.open && R.t > HOLD && puede) { R.open = true; R.sel = P.ctrl; ruedaDom().el.style.display = 'flex'; pintarRueda(g, R.sel); g.audio.play('select'); }
    if (R.open) {
      const [ax, ay] = I.axis;
      if (Math.hypot(ax, ay) > 0.5) {
        let best = R.sel, bd = -2; for (const id of P.ids) { const [px, py] = POS[id], d = (px * ax + py * ay) / Math.hypot(ax, ay); if (d > bd) { bd = d; best = id; } }
        if (best !== R.sel) { R.sel = best; pintarRueda(g, R.sel); g.audio.play('blip'); }
      }
    }
    return R.open;
  }
  const estaba = R.open;
  if (estaba) { ruedaDom().el.style.display = 'none'; if (R.sel && R.sel !== P.ctrl && !g.locked) cambiarA(g, R.sel); }
  else if (R.t > 0 && R.t <= HOLD && R.pad) g.userZoom = Math.max(1, (g.userZoom || g.zoomDefault()) - 1); // toque corto de LB: zoom
  g._rueda = null;
  return estaba;
}
