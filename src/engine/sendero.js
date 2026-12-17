// ===== Apagones del sendero de la ladera =====
// Las farolas viejas del sendero fallan: cada poco, zumban, parpadean y se apagan todas a la vez durante unos
// segundos. A oscuras el Rezagado del sendero avanza (engine/rezagados.js), así que en un apagón solo queda la
// linterna. Los apagones solo pasan de noche. Usa st.lightOverride con los id de las farolas (sdLamp0…5).
import { FAROLAS_SENDERO } from '../data/zonas/sendero.js';

const IDS = FAROLAS_SENDERO.map((x, i) => 'sdLamp' + i);
const A = { t: 6, fase: 'normal', dur: 0, limpio: true };

function poner(g, v) { for (const id of IDS) { if (v == null) delete g.st.lightOverride[id]; else g.st.lightOverride[id] = v; } }
export const enApagon = () => A.fase === 'apagon';

export function updateSendero(g, dt) {
  if (g.sceneId !== 'sendero' || g.mode !== 'play' || g.env.night < 0.5) {
    if (!A.limpio) { poner(g, null); A.limpio = true; A.fase = 'normal'; A.t = 6; }
    return;
  }
  A.limpio = false;
  if (g.locked) return;
  A.t -= dt;
  if (A.fase === 'normal') {
    if (A.t <= 0) { A.fase = 'aviso'; A.t = 1.1; g.audio.play('static', { dur: 0.9, vol: 0.12 }); }
  } else if (A.fase === 'aviso') {                       // zumbido: parpadean todas a la vez
    poner(g, Math.sin(g.R.time * 40) > 0.2 ? 1 : 0.1);
    if (A.t <= 0) {
      A.fase = 'apagon'; A.t = 2.6 + Math.random() * 2.2; poner(g, 0); g.audio.play('switch', { vol: 0.5 });
      if (!g.st.flags.sdApagon) { g.st.flags.sdApagon = true; g.ui.toast('Apagón: a oscuras el Rezagado avanza. Usa la linterna (F)', 'quest'); }
    }
  } else if (A.fase === 'apagon') {
    if (A.t <= 0) { A.fase = 'vuelve'; A.t = 0.5; }
  } else if (A.fase === 'vuelve') {                      // vuelven a trompicones
    poner(g, Math.random() < 0.5 ? 1 : 0);
    if (A.t <= 0) { A.fase = 'normal'; A.t = 8 + Math.random() * 7; poner(g, null); }
  }
}
