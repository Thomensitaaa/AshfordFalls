// ===== El Túnel de Fairhaven por dentro =====
// Se entra por la puerta de servicio de la casa del generador (oeste). Pasarela de tablas junto a la pared y el cauce
// seco de las barcas. Barcas-cisne varadas, el decorado de la nube con los ocho nombres y, al este, la puerta de hierro
// con el símbolo (cerrada: la sala del ritual, Día 4). A oscuras: manda la linterna. Un Rezagado (engine/rezagados.js).
import { paintTunelBack, TN } from '../../art/tunel.js';

const tx = px => px / 16;
const op = [];
const s = (kind, x, y, o = {}) => op.push({ kind, x, y, ...o });
s('barca', 9, 3, { n: '2', c: '#e8e0d0' }); s('barca', 15, 4, { n: '5', c: '#d8c8b8' }); s('barca', 21, 3, { n: '8', c: '#e8d8c0', id: 'tnBarca8' }); s('barca', 26, 4, { n: '1', c: '#d0c8c0' });
s('escombros', 12, 1, { seed: 5, block: false }); s('escombros', 29, 2, { seed: 9, block: false });

export const TUNEL = {
  id: 'tunel', name: 'El Túnel', w: 32, h: 6, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 32, y1: 6 },
  groundAt(x, y) { return y <= 1 ? 'tnAnden' : 'tnCauce'; },
  groundDeco: { ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.2 : 0, fy < 0.5 ? (0.5 - fy) * 1.4 : 0, fx > 31.6 ? (fx - 31.6) * 1.2 : 0) },
  room: { W: 32, D: 6, H: 80, paintBack: paintTunelBack, paintLeft: (x, ex, W, H) => { x.fillStyle = '#0e1226'; x.fillRect(0, 0, W, H); } },
  ambiente: { escaparate: false },
  props: op,
  bounds: { x0: 0, y0: 0, x1: 32, y1: 6 },
  doors: [
    { id: 'tnServicio', x: tx(TN.servicio) + 0.6, y: 0.6, r: 0.8, to: 'fairhaven', tx: 55.5, ty: 5.2, dir: 'S', label: 'Volver a la casa del generador' },
  ],
  edges: [],
  points: { entry: [tx(TN.servicio) + 0.8, 1.4] },
  ambAt: () => [0.05, 0.05, 0.09],
  tick: (g, dt) => {
    g._tnT = (g._tnT || 0) - dt;
    if (g._tnT <= 0) { g._tnT = 2 + Math.random() * 3; if (g.audio && g.audio.ready) g.audio.play('gota', { vol: 0.03 + Math.random() * 0.04 }); }
  },
  lights: [
    { kind: 'never', x: tx(TN.servicio) + 1.0, y: 0.4, z: 20, color: 0xffc860, r: 70, k: 0.45, glow: 0.4, id: 'tnMotor' },
    { kind: 'never', x: tx(TN.puerta) + 1.0, y: 0.4, z: 30, color: 0x80c8ff, r: 60, k: 0.3, glow: 0.5, id: 'tnSimbolo' },
  ],
  interact: [
    { id: 'tnCartel', x: tx(TN.cartel) + 2.2, y: 0.3, r: 1.2, label: 'Cartel' },
    { id: 'tnLuna', x: tx(TN.luna), y: 0.3, r: 1.3, label: 'La luna dormida' },
    { id: 'tnNube', x: tx(TN.nube) + 2.0, y: 0.4, r: 1.3, label: 'Decorado de la nube' },
    { id: 'tnCastillo', x: tx(TN.castillo) + 1.2, y: 0.4, r: 1.1, label: 'Castillo de cartón' },
    { id: 'tnPuerta', x: tx(TN.puerta) + 1.0, y: 0.4, r: 1.2, label: 'Puerta de hierro' },
    { id: 'tnBarca8', x: 21.5, y: 4.1, r: 1.1, label: 'Barca nº 8' },
    { id: 'tnCauce', x: 18, y: 5.2, r: 1.2, label: 'Cauce', pri: 0.4 },
  ],
  music: { day: 'colector', night: 'colector' },
};
