// ===== Interior de ACE TV & Radio (Calle Mayor este) =====
// Taller de reparación de Ace (Horace Pell, inventado: ver docs/EN_EL_JUEGO.md). A la izquierda, un muro de teles
// con nieve que no se apaga nunca (de vez en cuando forman todas la misma cara: la señal de Pip); en el centro la
// mesa de trabajo, a la derecha la estantería de radios y una tele de consola sintonizada en el 9. Abierto de 9 a 18 h.
import { paintTvBack } from '../../art/tvshop.js';

const tp = [];
const t = (kind, x, y, p = {}) => tp.push({ kind, x, y, ...p });
t('muroTeles', 0, 0, { fw: 3, frames: 7, fps: 8, light: 'always', id: 'muroTeles' });
t('cjCajas', 4, 0, { text: 'TUB|!!' });
t('estanteRadios', 10, 0, { fw: 2 });
t('cjCajas', 12, 0, { text: 'RCA|N9', n: 1 });
t('bancoTV', 5, 3, { fw: 3 });
t('teleConsola', 12, 4, { light: 'always' });
t('cjCajas', 1, 6, { text: 'ANT' }); t('cjCajas', 2, 6, { text: 'TUB', n: 1 });

// la cara: cada 16-26 s todas las teles del muro enseñan la misma cara durante un instante
function tickTV(g, dt) {
  const s = g._tv || (g._tv = { t: 0, prox: 8 + Math.random() * 6, cara: 0 });
  s.t += dt; s.prox -= dt;
  if (s.prox <= 0) { s.cara = 0.16; s.prox = 16 + Math.random() * 10; }
  if (s.cara > 0) s.cara -= dt;
  const muro = g.world.props.find(p => p.p && p.p.id === 'muroTeles');
  if (muro) muro.frame = s.cara > 0 ? 6 : Math.floor(s.t * 8) % 6;
  // la primera vez que lo ve (cerca del muro), Jason lo comenta
  if (s.cara > 0 && !g.st.flags.caraTeles && g.player && g.player.x < 6 && !g.locked && g.mode === 'play') {
    g.st.flags.caraTeles = true; g.locked = true;
    if (g.st.miedo != null) g.st.miedo = Math.min(1, g.st.miedo + 0.08);
    setTimeout(async () => { await g.say('jason', '…Todas las teles han hecho lo mismo a la vez. Por un momento. Como una cara.'); g.locked = false; }, 300);
  }
}

export const TVSHOP = {
  id: 'tvshop', name: 'ACE TV & Radio', w: 14, h: 8, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 14, y1: 8 },
  groundAt() { return 'linoleo'; },
  groundDeco: { ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0) },
  room: { W: 14, D: 8, H: 76, paintBack: (x, ex, W, H) => paintTvBack(x, ex, W, H), paintLeft: (x, ex, W, H) => { x.fillStyle = '#7a968a'; x.fillRect(0, 0, W, H); } },
  props: tp,
  bounds: { x0: 0, y0: 0, x1: 14, y1: 8 },
  exit: { x0: 6.2, x1: 7.8, y: 7.62, to: 'mayorEste', tx: 3.5, ty: 5.0, dir: 'S', label: 'Salir a la calle' },
  edges: ['door'],
  points: { door: [7.0, 7.4], entry: [7.0, 6.9], aceIn: [6.5, 4.4] },
  tick: tickTV,
  lights: [
    { kind: 'ceiling', x: 4.0, y: 3.0, z: 74, color: 0xe8f0ff, r: 120, k: 0.26 }, { kind: 'ceiling', x: 10.5, y: 3.0, z: 74, color: 0xe8f0ff, r: 120, k: 0.26 },
    { kind: 'always', x: 1.5, y: 1.0, z: 34, color: 0xb8c8ff, r: 70, glow: 0.5, flicker: 0.25, id: 'muroTelesLuz' }, // la nieve del muro
    { kind: 'always', x: 12.5, y: 4.6, z: 18, color: 0xd0d0ff, r: 34, glow: 0.3 },                                     // la carta de ajuste
    { kind: 'power', x: 6.0, y: 3.5, z: 26, color: 0xff9a40, r: 26, glow: 0.3 },                                        // válvulas de la tele abierta
    { kind: 'always', x: 7.0, y: 7.9, z: 10, color: 0xff3030, r: 30, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'tvRotulo', x: 6.0, y: 0.6, r: 1.2, label: 'Rótulo', pri: 0.4 },
    { id: 'tvMuro', x: 1.5, y: 1.0, r: 1.5, label: 'Muro de teles' },
    { id: 'tvValvulas', x: 4.5, y: 1.0, r: 0.8, label: 'Cajas de válvulas' },
    { id: 'tvPoster', x: 6.8, y: 0.4, r: 0.8, label: 'Póster' },
    { id: 'tvEncargos', x: 8.9, y: 0.5, r: 1.0, label: 'Tablón de encargos' },
    { id: 'tvRadios', x: 11.0, y: 1.0, r: 1.1, label: 'Estantería de radios' },
    { id: 'tvCajaRCA', x: 12.5, y: 1.0, r: 0.7, label: 'Caja' },
    { id: 'tvReloj', x: 13.1, y: 0.4, r: 0.6, label: 'Reloj' },
    { id: 'tvBanco', x: 5.6, y: 3.6, r: 0.9, label: 'Tele destripada' },
    { id: 'tvLupa', x: 7.4, y: 3.6, r: 0.8, label: 'Lupa y soldador' },
    { id: 'tvConsola', x: 12.5, y: 4.9, r: 0.9, label: 'Tele de consola' },
    { id: 'tvAntenas', x: 2.0, y: 6.8, r: 1.1, label: 'Cajas' },
  ],
  music: { day: 'tvshop', night: 'tvshop' },
};
