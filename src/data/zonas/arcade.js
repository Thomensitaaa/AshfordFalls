// ===== Interior del Galaxy Arcade =====
// Moqueta de confeti, recreativas en la pared del fondo bajo el neón GALAXY, la tabla de récords de COMET RUN,
// dos pinballs, una mesa de air hockey, el mostrador de premios y la máquina de cambio.
// Kevin y Danny juegan aquí por la tarde (16-19.30 h; ver data/npcs_arcade.js).
const ap = [];
const a = (kind, x, y, p = {}) => ap.push({ kind, x, y, ...p });
// recreativas del fondo (la 5 es COMET RUN; la 10 está estropeada)
const MAQ = [['#3a2a5a', '#ff3cac', 'maze'], ['#2a3a6a', '#28e0ff', 'race'], ['#1a4a3a', '#40e060', 'bichos'], ['#5a1a2a', '#ffe23c', 'boxeo'],
  ['#2a2a5a', '#ff3cac', 'comet'], ['#3a2a1a', '#ff8a20', 'race'], ['#4a1a4a', '#28e0ff', 'maze'], ['#1a3a5a', '#ff3cac', 'bichos']];
MAQ.forEach(([c, m, game], i) => a('recreativa', 4 + i, 0, { c, m, game, seed: 10 + i, light: 'power', broken: i === 6 }));
a('cambio', 12, 0, { light: 'power' });
a('pinball', 0, 3, { c: '#2a4a8a', t: 'STAR', fw: 2, light: 'power' }); a('pinball', 0, 7, { c: '#8a2a4a', t: 'SURF', fw: 2, light: 'power' });
a('airHockey', 6, 4, { fw: 2 });
a('mostradorPremios', 13, 5, { seed: 1, jar: true, light: 'power' }); a('mostradorPremios', 14, 5, { seed: 2, light: 'power' }); a('mostradorPremios', 15, 5, { seed: 3, light: 'power' });
a('trash', 11, 8); a('trash', 4, 8);

export const ARCADE = {
  id: 'arcade', name: 'Galaxy Arcade', w: 16, h: 9, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 16, y1: 9 },
  groundAt() { return 'carpet'; },
  groundDeco: { ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0) },
  room: { W: 16, D: 9, H: 76, paintBack: (x, ex, W, H) => ARCADE_BACK(x, ex, W, H), paintLeft: (x, ex, W, H) => { x.fillStyle = '#1e1238'; x.fillRect(0, 0, W, H); } },
  props: ap,
  bounds: { x0: 0, y0: 0, x1: 16, y1: 9 },
  exit: { x0: 7.2, x1: 8.8, y: 8.62, to: 'street', tx: 32.5, ty: 5.0, dir: 'S', label: 'Salir a la calle' },
  doors: [{ id: 'arcSotano', x: 14.4, y: 0.6, r: 0.7, to: 'arcadeSotano', tx: 3.4, ty: 1.3, dir: 'S', need: 'llaveSotano', label: 'Puerta del sótano' }],
  edges: ['door'],
  points: { door: [8.0, 8.4], entry: [8.0, 7.9], louIn: [13.8, 6.4], kevArc: [8.5, 1.45], danArc: [9.4, 1.75], danArc2: [7.6, 1.9], danArc3: [10.5, 3.4] },
  lights: [
    { kind: 'ceiling', x: 4.0, y: 4.0, z: 74, color: 0xb080ff, r: 140, k: 0.28 }, { kind: 'ceiling', x: 11.5, y: 4.0, z: 74, color: 0xb080ff, r: 140, k: 0.28 },
    { kind: 'always', x: 8.0, y: 0.3, z: 62, color: 0xff3cac, r: 70, glow: 0.45 },
    { kind: 'power', x: 6.0, y: 1.2, z: 30, color: 0x60c0ff, r: 50, glow: 0.4 }, { kind: 'power', x: 10.0, y: 1.2, z: 30, color: 0xff60c0, r: 50, glow: 0.4 },
    { kind: 'power', x: 1.0, y: 3.5, z: 26, color: 0x6080ff, r: 40, glow: 0.3 }, { kind: 'power', x: 14.0, y: 5.5, z: 24, color: 0x40e0ff, r: 40, glow: 0.3 },
    { kind: 'always', x: 8.0, y: 8.9, z: 10, color: 0xff3030, r: 34, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'arcHiScores', x: 2.0, y: 0.5, r: 1.6, label: 'Tabla de récords' },
    { id: 'arcCometRun', x: 8.5, y: 0.9, r: 0.8, label: 'COMET RUN' },
    { id: 'arcMaze', x: 4.5, y: 0.9, r: 0.8, label: 'Recreativa' },
    { id: 'arcRace', x: 5.5, y: 0.9, r: 0.8, label: 'Recreativa' },
    { id: 'arcBichos', x: 6.5, y: 0.9, r: 0.8, label: 'Recreativa' },
    { id: 'arcBoxeo', x: 7.5, y: 0.9, r: 0.8, label: 'Recreativa' },
    { id: 'arcRota', x: 10.5, y: 0.9, r: 0.8, label: 'Recreativa estropeada' },
    { id: 'arcCambio', x: 12.5, y: 0.9, r: 0.8, label: 'Máquina de cambio' },
    { id: 'arcPoster', x: 13.3, y: 0.5, r: 1.0, label: 'Póster de COMET RUN' },
    { id: 'arcNeon', x: 8.0, y: 0.3, r: 1.5, label: 'Neón', pri: 0.3 },
    { id: 'arcPinball', x: 1.0, y: 3.9, r: 1.2, label: 'Pinball' },
    { id: 'arcPinball2', x: 1.0, y: 7.9, r: 1.2, label: 'Pinball' },
    { id: 'arcHockey', x: 7.0, y: 4.9, r: 1.3, label: 'Air hockey' },
    { id: 'arcPremios', x: 14.0, y: 5.9, r: 1.5, label: 'Mostrador de premios' },
  ],
  music: { day: 'arcadeIn', night: 'arcadeIn' },
};
import { paintArcadeBack as ARCADE_BACK } from '../../art/arcade.js';
