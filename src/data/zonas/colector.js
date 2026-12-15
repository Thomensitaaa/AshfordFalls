// ===== Colector de la Calle Mayor (alcantarilla pluvial de 1954) =====
// Túnel de ladrillo bajo la calle. Oeste: rejilla con candado hacia la Plaza y el tubo de Kevin. Pates que suben a la
// tapa de registro del sótano del arcade. En medio, la grieta que deja ver el Conducto Bajo de 1934. Este: el socavón
// de las obras, con la escalera de los obreros que sube a la calzada. Todo a oscuras: manda la linterna.
import { paintColectorBack, COL } from '../../art/colector.js';

const op = [];
const s = (kind, x, y, o = {}) => op.push({ kind, x, y, ...o });
// bombillas de obra colgadas (solo con el interruptor «7» del cuadro de la calle: data/cuadro.js)
[5, 13, 20].forEach((x, i) => s('cjBombilla', x, 1, { light: 'never', id: 'colObra' + (i + 1), block: false }));
s('escombros', 23, 0, { seed: 3 }); s('escombros', 28, 1, { seed: 7 }); s('escombros', 27, 3, { seed: 11, block: false });
const tx = px => px / 16; // de px de la pared a casillas

export const COLECTOR = {
  id: 'colector', name: 'Colector de la Calle Mayor', w: 30, h: 5, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 30, y1: 5 },
  groundAt(x, y) { return y === 2 ? 'reguera' : 'colector'; },
  groundDeco: { ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.2 : 0, fy < 0.5 ? (0.5 - fy) * 1.4 : 0, fx > 29.6 ? (fx - 29.6) * 1.2 : 0) },
  room: { W: 30, D: 5, H: 64, paintBack: paintColectorBack, paintLeft: (x, ex, W, H) => { x.fillStyle = '#2a1e18'; x.fillRect(0, 0, W, H); } },
  ambiente: { escaparate: false },
  props: op,
  bounds: { x0: 0, y0: 0, x1: 30, y1: 5 },
  doors: [
    // pates al registro del sótano del arcade: la tapa está trabada; desde abajo se puede empujar (INTERACT.colPates)
    { id: 'colPates', x: tx(COL.pates) + 0.5, y: 0.6, r: 0.7, to: 'arcadeSotano', tx: 8.5, ty: 6.3, dir: 'S', needFlag: 'registroAbierto', label: 'Pates de hierro', labelOpen: 'Subir al sótano del arcade' },
    { id: 'colSocavon', x: tx(COL.socavon) + 1.6, y: 0.6, r: 0.8, to: 'street', tx: 38.0, ty: 10.6, dir: 'S', label: 'Subir por el socavón' },
  ],
  edges: [],
  points: { entry: [tx(COL.socavon) + 1.6, 1.4] },
  ambAt: () => [0.07, 0.065, 0.09],
  tick: (g, dt) => {
    g._colT = (g._colT || 0) - dt;
    if (g._colT <= 0) { g._colT = 1.8 + Math.random() * 2.5; if (g.audio && g.audio.ready) g.audio.play('gota', { vol: 0.03 + Math.random() * 0.03 }); }
  },
  lights: [
    ...[5, 13, 20].map((x, i) => ({ kind: 'never', x: x + 0.5, y: 1.5, z: 50, color: 0xffd080, r: 110, glow: 0.8, k: 0.75, flicker: 0.08, id: 'colObra' + (i + 1) })),
    { kind: 'day', x: tx(COL.socavon) + 1.6, y: 0.8, z: 50, color: 0xfff0d0, r: 90, k: 0.55, glow: 0.4 },
    { kind: 'lamp', x: tx(COL.socavon) + 1.6, y: 0.8, z: 50, color: 0xffb860, r: 70, k: 0.35, glow: 0.3 },
  ],
  interact: [
    { id: 'colRejilla', x: 1.1, y: 0.3, r: 0.8, label: 'Rejilla con candado' },
    { id: 'colTubo', x: 4.5, y: 0.4, r: 0.7, label: 'Tubo de desagüe' },
    { id: 'colPalotes', x: 9.8, y: 0.3, r: 0.5, label: 'Marcas de tiza' },
    { id: 'colPlaca', x: 13.2, y: 0.3, r: 0.8, label: 'Placa' },
    { id: 'colGrieta', x: 18.4, y: 0.3, r: 0.9, label: 'Grieta en la pared' },
    { id: 'colReguera', x: 15.5, y: 2.5, r: 1.0, label: 'Reguera' },
    { id: 'colEco', x: 21.5, y: 3.6, r: 1.2, label: 'Escuchar', pri: 0.4 },
    { id: 'colEscombros', x: 23.5, y: 1.0, r: 0.9, label: 'Escombros' },
  ],
  music: { day: 'colector', night: 'colector' },
};
