// ===== Interior de The Spillway (Calle Mayor este) =====
// Bar con el nombre del aliviadero de la presa (inventado: ver docs/EN_EL_JUEGO.md). Roz atiende de pie al final de
// la barra y vende refrescos y cacahuetes; Clem, un pescador jubilado, se sienta en la barra mirando la tele.
// Abre a las 16 h; los menores pueden entrar hasta las 21 h (después, el portero no deja pasar a Jason y, si
// sigue dentro, Roz lo saca). La tele del soporte no se apaga nunca: echa el partido y, de vez en cuando, nieve.
import { paintSpillwayBack } from '../../art/spillway.js';

const sp = [];
const s = (kind, x, y, p = {}) => sp.push({ kind, x, y, ...p });
['grifos', 'vasos', 'caja', 'cacahuetes', 'ceniceros'].forEach((v, i) => s('barraBar', i, 2, { v, end: i === 0 ? 'L' : i === 4 ? 'R' : null }));
for (let i = 0; i <= 4; i++) s('taburete', i, 3, { block: false });
s('teleBar', 4, 0, { frames: 3, fps: 2, light: 'always', id: 'teleBar', block: false, deco: true });
s('gramola', 7, 0, { light: 'power' });
s('mesaBillar', 8, 3, { fw: 2 });
s('reservado', 11, 1, { fw: 3, c: '#2a5a3a' }); s('reservado', 11, 5, { fw: 3, c: '#5a2a2a', cups: true });
s('cjCajas', 0, 6, { text: 'KEG' }); s('cjCajas', 1, 6, { text: 'KEG', n: 1 });

// la tele: partido (fotogramas 0-1) y, cada 25-40 s, un rato de nieve en el que el bar entero se calla
function tickBar(g, dt) {
  const st = g._bar || (g._bar = { t: 0, prox: 10 + Math.random() * 8, nieve: 0 });
  st.t += dt; st.prox -= dt;
  if (st.prox <= 0) { st.nieve = 1.4; st.prox = 25 + Math.random() * 15; }
  if (st.nieve > 0) st.nieve -= dt;
  const tv = g.world.props.find(p => p.p && p.p.id === 'teleBar');
  if (tv) tv.frame = st.nieve > 0 ? 2 : Math.floor(st.t * 2) % 2;
  if (st.nieve > 0 && !g.st.flags.teleBarNieve && !g.locked && g.mode === 'play') {
    g.st.flags.teleBarNieve = true; g.locked = true;
    setTimeout(async () => {
      await g.say('jason', 'La tele se queda en nieve. Y el bar entero se calla a la vez: nadie habla, nadie bebe, nadie mira. Hasta que vuelve el partido.');
      await g.say('roz', '¡Clem, dale un golpe!');
      g.locked = false;
    }, 200);
  }
  // a las 21 h, fuera los menores
  const h = g.clock.hourAbs % 24;
  if ((h >= 21 || h < 16) && !g.locked && g.mode === 'play' && !st.echado) {
    st.echado = true; g.locked = true;
    setTimeout(async () => {
      await g.say('roz', 'Son las nueve, chico. A partir de ahora esto es un bar de verdad. Fuera, y saluda a tu madre.');
      g.locked = false; g._bar = null; g.goScene('mayorEste', 33.5, 5.0, 'S');
    }, 200);
  }
}

export const SPILLWAY = {
  id: 'spillway', name: 'The Spillway', w: 14, h: 8, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 14, y1: 8 },
  groundAt() { return 'roble'; },
  groundDeco: { ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0) },
  room: { W: 14, D: 8, H: 76, paintBack: (x, ex, W, H) => paintSpillwayBack(x, ex, W, H), paintLeft: (x, ex, W, H) => { x.fillStyle = '#4a2a22'; x.fillRect(0, 0, W, H); } },
  props: sp,
  bounds: { x0: 0, y0: 0, x1: 14, y1: 8 },
  exit: { x0: 6.2, x1: 7.8, y: 7.62, to: 'mayorEste', tx: 33.5, ty: 5.0, dir: 'S', label: 'Salir a la calle' },
  edges: ['door'],
  points: { door: [7.0, 7.4], entry: [7.0, 6.9], rozIn: [5.7, 2.9], clemSeat: [2.0, 3.35] },
  ambAt: (dayF, on) => on ? [0.62, 0.52, 0.46] : [0.1, 0.08, 0.1], // bar en penumbra, luz cálida
  tick: tickBar,
  lights: [
    { kind: 'power', x: 2.5, y: 1.0, z: 60, color: 0xffb070, r: 100, k: 0.3 },
    { kind: 'power', x: 9.0, y: 3.5, z: 62, color: 0xffe0a0, r: 70, k: 0.35 },   // lámpara del billar
    { kind: 'power', x: 12.5, y: 3.0, z: 60, color: 0xffa060, r: 90, k: 0.25 },
    { kind: 'always', x: 4.5, y: 0.8, z: 52, color: 0x80c0ff, r: 40, glow: 0.4, flicker: 0.2, id: 'teleBarLuz' },
    { kind: 'power', x: 1.4, y: 0.2, z: 64, color: 0xff5a3a, r: 40, glow: 0.4 },  // neón RIVER BOCK
    { kind: 'power', x: 3.6, y: 0.2, z: 64, color: 0x40e0ff, r: 36, glow: 0.4 },  // neón ON TAP
    { kind: 'power', x: 7.5, y: 0.6, z: 30, color: 0xff60c0, r: 34, glow: 0.4 },  // gramola
    { kind: 'always', x: 7.0, y: 7.9, z: 10, color: 0xff3030, r: 30, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'spNeon', x: 1.4, y: 1.4, r: 1.0, label: 'Botellas y neones', pri: 0.4 },
    { id: 'spGrifos', x: 0.5, y: 3.4, r: 0.7, label: 'Grifos de cerveza' },
    { id: 'spCacahuetes', x: 3.5, y: 3.4, r: 0.7, label: 'Cuenco de cacahuetes' },
    { id: 'spCenicero', x: 4.5, y: 3.4, r: 0.6, label: 'Cenicero' },
    { id: 'spTele', x: 4.5, y: 1.2, r: 0.9, label: 'La tele del bar' },
    { id: 'spPorra', x: 6.6, y: 0.5, r: 1.0, label: 'Pizarra de la porra' },
    { id: 'spGramola', x: 7.5, y: 1.0, r: 0.8, label: 'Gramola' },
    { id: 'spFotos', x: 10.0, y: 0.5, r: 0.9, label: 'Fotos de la presa' },
    { id: 'spTrucha', x: 10.2, y: 1.2, r: 0.7, label: 'Trucha disecada' },
    { id: 'spBillar', x: 9.0, y: 4.3, r: 1.2, label: 'Mesa de billar' },
    { id: 'spDiana', x: 12.6, y: 0.4, r: 0.7, label: 'Diana' },
    { id: 'spCartel', x: 12.8, y: 0.9, r: 0.6, label: 'Cartel' },
    { id: 'spReservado', x: 12.5, y: 4.2, r: 1.1, label: 'Reservado' },
    { id: 'spBarriles', x: 1.0, y: 6.8, r: 0.9, label: 'Barriles' },
  ],
  music: { day: 'spillway', night: 'spillway' },
};
