// ===== Interior de Pawn & Loan (Calle Mayor este) =====
// Casa de empeños de Mort (Mortimer Kessler, inventado: ver docs/EN_EL_JUEGO.md). Mort atiende delante de la
// vitrina-mostrador (data/textos_pawn.js) y vende un bate y unos walkie-talkies (uno no va). Junto al escaparate,
// de espaldas a la calle, el pedestal con la cajita de música de 1962 «NO SE VENDE». Abierto de 10 a 19 h.
import { paintPawnBack } from '../../art/pawn.js';

const pp = [];
const q = (kind, x, y, p = {}) => pp.push({ kind, x, y, ...p });
q('estantePawn', 0, 0, { fw: 2, v: 'casa', seed: 4 });
q('estantePawn', 2, 0, { fw: 2, v: 'ocio', seed: 9 });
// vitrina-mostrador a la derecha
['relojes', 'anillos', 'caja', 'libro', 'medallas'].forEach((v, i) => q('vitrinaPawn', 7 + i, 3, { v, end: i === 0 ? 'L' : i === 4 ? 'R' : null }));
// junto al escaparate (delante): la cajita de 1962, cajas y el baúl
q('pedestalCajita', 2, 6);
q('cjCajas', 4, 6, { text: 'LP' });
q('baulPawn', 11, 6);
q('cjCajas', 12, 6, { text: '?', n: 1 });

export const PAWN = {
  id: 'pawn', name: 'Pawn & Loan', w: 14, h: 8, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 14, y1: 8 },
  groundAt() { return 'roble'; },
  groundDeco: { ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0) },
  room: { W: 14, D: 8, H: 76, paintBack: (x, ex, W, H) => paintPawnBack(x, ex, W, H), paintLeft: (x, ex, W, H) => { x.fillStyle = '#a89060'; x.fillRect(0, 0, W, H); } },
  props: pp,
  bounds: { x0: 0, y0: 0, x1: 14, y1: 8 },
  exit: { x0: 6.2, x1: 7.8, y: 7.62, to: 'mayorEste', tx: 13.5, ty: 5.0, dir: 'S', label: 'Salir a la calle' },
  edges: ['door'],
  points: { door: [7.0, 7.4], entry: [7.0, 6.9], mortIn: [9.5, 4.4] },
  lights: [
    { kind: 'ceiling', x: 3.5, y: 3.0, z: 74, color: 0xffd890, r: 120, k: 0.28 }, { kind: 'ceiling', x: 10.0, y: 3.0, z: 74, color: 0xffd890, r: 120, k: 0.28 },
    { kind: 'power', x: 9.0, y: 3.5, z: 22, color: 0xfff0c0, r: 40, glow: 0.25 },   // luz de la vitrina
    { kind: 'always', x: 7.0, y: 7.9, z: 10, color: 0xff3030, r: 30, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'pwGold', x: 1.8, y: 0.4, r: 1.0, label: 'Cartel', pri: 0.3 },
    { id: 'pwLicencia', x: 1.6, y: 0.9, r: 0.6, label: 'Licencia' },
    { id: 'pwCasa', x: 1.0, y: 1.0, r: 1.0, label: 'Estantería de trastos' },
    { id: 'pwOcio', x: 3.0, y: 1.0, r: 1.0, label: 'Trofeos, cámaras y discos' },
    { id: 'pwGuitarras', x: 5.8, y: 0.6, r: 1.4, label: 'Guitarras' },
    { id: 'pwRelojes', x: 9.6, y: 0.5, r: 1.3, label: 'Muro de relojes' },
    { id: 'pwCortina', x: 12.6, y: 0.6, r: 0.9, label: 'Cortina de la trastienda' },
    { id: 'pwVitrinaRelojes', x: 7.5, y: 4.0, r: 0.7, label: 'Vitrina: relojes' },
    { id: 'pwAnillos', x: 8.5, y: 4.0, r: 0.7, label: 'Vitrina: anillos' },
    { id: 'pwLibro', x: 10.5, y: 4.0, r: 0.7, label: 'Libro de empeños' },
    { id: 'pwMedallas', x: 11.5, y: 4.0, r: 0.7, label: 'Vitrina: medallas' },
    { id: 'pwCajita', x: 2.5, y: 6.9, r: 0.9, label: 'Cajita de música' },
    { id: 'pwDiscos', x: 4.5, y: 6.9, r: 0.8, label: 'Caja de discos' },
    { id: 'pwBaul', x: 11.5, y: 6.9, r: 0.9, label: 'Baúl' },
  ],
  music: { day: 'pawn', night: 'pawn' },
};
