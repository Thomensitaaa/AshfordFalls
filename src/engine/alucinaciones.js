// ===== Alucinaciones (REGLAS, «Medidor de miedo»: cuando está alto) =====
// A partir de miedo 0,55, cada cierto tiempo (más a menudo cuanto más miedo) pasa una de estas cosas:
//   · silueta: una figura como la del Rezagado, a 5-8 casillas, a la espalda o en un lado. Si la miras, se deshace
//     con un chasquido de estática; si no, se va sola en unos segundos.
//   · voz: un susurro con subtítulo («…Jason…»).
//   · pasos: pasos detrás de Jason que no son de nadie.
//   · objeto: un objeto de la escena aparece corrido una casilla; vuelve a su sitio al rato.
// Además, los PNJ notan el miedo: al hablarles con miedo alto, a veces comentan lo pálido que está Jason.
// Nada de esto hace daño: solo es miedo. En las salas seguras con luz no pasa nada.
import { toS, DIR_VEC, WS } from '../iso.js';
import { clamp } from '../util.js';
import { SALAS_SEGURAS } from './linterna.js';

const UMBRAL = 0.55;
const VOCES = ['…Jason…', '…¿me oyes?…', '…vuelve dentro…', '…duérmete ya, cielo…', '…tres, tres, tres…', '…no le quites los ojos de encima…', '…¿por qué no vienes a jugar?…', '…Jason, cariño…'];
const PNJ = ['¿Estás bien, chico? Estás blanco como la pared.', 'Te tiemblan las manos. ¿Has visto un fantasma?', 'Chaval, ¿has dormido algo esta noche?', 'Respira, hijo. Respira.', '¿Qué miras detrás de mí? …No hay nadie.'];
const pick = a => a[Math.floor(Math.random() * a.length)];

let sil = null, obj = null, susEl = null, susT = 0, pasos = 0, pasosT = 0;

export function limpiarAluc(g) {
  if (sil) { for (const v of [sil.view, sil.ojos]) if (!v.destroyed) { if (v.parent) v.parent.removeChild(v); v.destroy({ children: true }); } sil = null; }
  if (obj) { devolver(); }
  pasos = 0;
  g.alucT = Math.max(g.alucT || 0, 8); // al cambiar de escena, unos segundos de respiro
}
function devolver() { if (!obj) return; for (const v of obj.views) if (!v.destroyed) v.x -= obj.dx; obj = null; }

function susurro(texto) {
  if (!susEl) susEl = document.getElementById('susurro');
  if (!susEl) return;
  susEl.textContent = texto; susEl.classList.add('on'); susT = 2.6;
}

// ¿Dónde poner algo «a la espalda» de Jason? Busca un sitio libre a 5-8 casillas, detrás o a un lado.
function sitioDetras(g) {
  const p = g.player, f = DIR_VEC[p.dir] || [0, 1], b = g.scene.bounds;
  for (let k = 0; k < 20; k++) {
    const ang = Math.atan2(-f[1], -f[0]) + (Math.random() - 0.5) * 2.2, d = 5 + Math.random() * 3;
    const x = p.x + Math.cos(ang) * d, y = p.y + Math.sin(ang) * d * 0.5;
    if (x < b.x0 + 0.5 || x > b.x1 - 0.5 || y < b.y0 + 0.4 || y > b.y1 - 0.4) continue;
    if (g.world.isBlocked(Math.floor(x), Math.floor(y))) continue;
    return [x, y];
  }
  return null;
}

function silueta(g) {
  const s = sitioDetras(g); if (!s) return false;
  const view = new PIXI.Container(), spr = new PIXI.Sprite(g.rezTex[0]); spr.anchor.set(0.5, 0.97); spr.scale.set(WS); view.addChild(spr);
  const [sx, sy] = toS(s[0], s[1]); view.position.set(Math.round(sx), Math.round(sy)); view.zIndex = s[1] * 100; view.alpha = 0;
  g.R.worldObj.addChild(view);
  // ojos: un par de puntos que brillan aunque esté oscuro (capa glow, sin lightmap)
  const ojos = new PIXI.Graphics(); ojos.beginFill(0xe8fff0); ojos.drawRect(-2 * WS, -42 * WS, WS, WS); ojos.drawRect(1 * WS, -42 * WS, WS, WS); ojos.endFill();
  ojos.position.copyFrom(view.position); ojos.blendMode = PIXI.BLEND_MODES.ADD; ojos.alpha = 0; g.R.glow.addChild(ojos);
  sil = { view, spr, ojos, x: s[0], y: s[1], t: 0, vida: 2.5 + Math.random() * 2, ft: 0 };
  return true;
}

function objeto(g) {
  const p = g.player, cand = (g.world.props || []).filter(pr => !pr.p.deco && pr.views && pr.views.length && Math.abs(pr.p.x - p.x) < 9 && Math.abs(pr.p.x - p.x) > 2 && !['car', 'tree', 'hedge', 'lamp'].includes(pr.p.kind));
  if (!cand.length) return false;
  const pr = pick(cand), dx = (Math.random() < 0.5 ? -1 : 1) * 16 * WS;
  for (const v of pr.views) v.x += dx;
  obj = { views: pr.views, dx, t: 7 + Math.random() * 5 };
  if (!g.st.flags.alucObjeto) { g.st.flags.alucObjeto = true; setTimeout(() => { if (g.mode === 'play' && !g.locked) g.ui.toast('¿Eso estaba ahí antes?'); }, 1500); }
  return true;
}

export function updateAluc(g, dt) {
  // subtítulo del susurro
  if (susT > 0) { susT -= dt; if (susT <= 0 && susEl) susEl.classList.remove('on'); }
  // pasos falsos (unos cuantos, espaciados)
  if (pasos > 0) { pasosT -= dt; if (pasosT <= 0) { pasos--; pasosT = 0.3 + Math.random() * 0.08; g.audio.play('step', { vol: 0.03 + pasos * 0.006, indoor: !g.scene.outdoor }); } }
  // objeto corrido: vuelve a su sitio con un parpadeo de la imagen
  if (obj) { obj.t -= dt; if (obj.t <= 0) { devolver(); g.weather.flash = Math.max(g.weather.flash || 0, 0.15); } }
  // silueta: aparece, se queda, se deshace si la miras
  if (sil) {
    const p = g.player, f = DIR_VEC[p.dir] || [0, 1], d = Math.hypot(sil.x - p.x, sil.y - p.y) || 1;
    const mirando = (f[0] * (sil.x - p.x) + f[1] * (sil.y - p.y)) / d > 0.6;
    sil.t += dt; sil.ft -= dt; if (sil.ft <= 0) { sil.ft = 0.1 + Math.random() * 0.2; sil.spr.texture = g.rezTex[Math.floor(Math.random() * 3)]; }
    const fin = sil.t > sil.vida || (mirando && sil.t > 0.6); // se deja ver un instante de reojo
    if (fin && !sil.yendo) { sil.yendo = true; if (mirando) g.audio.play('static', { dur: 0.15, vol: 0.15 }); }
    const a = sil.yendo ? Math.max(0, sil.view.alpha - dt * (mirando ? 6 : 1.5)) : Math.min(0.85, sil.view.alpha + dt * 2);
    sil.view.alpha = a; sil.ojos.alpha = a;
    if (sil.yendo && a <= 0) { for (const v of [sil.view, sil.ojos]) if (!v.destroyed) { v.parent && v.parent.removeChild(v); v.destroy(); } sil = null; }
  }
  // ¿toca una nueva?
  const m = g.st.miedo || 0;
  if (g.mode !== 'play' || g.locked || g.ui.dlgOpen || g.st.flags.dayOver || m < UMBRAL) return;
  if (SALAS_SEGURAS.includes(g.sceneId) && g.st.power !== false) return;
  g.alucT = (g.alucT ?? 10) - dt;
  if (g.alucT > 0 || sil || obj) return;
  const k = clamp((m - UMBRAL) / (1 - UMBRAL), 0, 1);
  g.alucT = 40 - k * 28 + Math.random() * 12;   // de ~40-52 s con miedo justo a ~12-24 s con el miedo al máximo
  g.st.flags.alucinaciones = (g.st.flags.alucinaciones || 0) + 1;
  const r = Math.random();
  if (r < 0.35 && silueta(g)) return;
  if (r < 0.6) { g.audio.play('whisper'); susurro(pick(VOCES)); return; }
  if (r < 0.8) { pasos = 4 + Math.floor(Math.random() * 3); pasosT = 0.2; return; }
  if (!objeto(g)) { g.audio.play('whisper'); susurro(pick(VOCES)); }
}

// Los PNJ notan el miedo (antes de su charla normal)
export function reaccionPNJ(g, n) {
  if ((g.st.miedo || 0) < 0.6 || Math.random() > 0.5 || !n || !n.view) return;
  g.ui.bubble(n, pick(PNJ), 2.4);
}

// para pruebas: qué hay ahora mismo
export const estadoAluc = () => ({ silueta: sil ? [sil.x.toFixed(1), sil.y.toFixed(1), sil.view.alpha.toFixed(2)].join(',') : false, objeto: !!obj, pasos, susurro: susT > 0 ? (susEl && susEl.textContent) : '' });
