// ===== Interior de la Ferretería de Gus =====
// Estanterías en la pared del fondo y en el lateral, góndolas en el pasillo, el mostrador a la derecha
// (con el tablón de llaves detrás) y barriles de clavos. Gus atiende detrás del mostrador (npcs.js).
// Abierto hasta las 19 h.
const fp = [];
const f = (kind, x, y, p = {}) => fp.push({ kind, x, y, ...p });
// estanterías del fondo
f('estanteFerr', 0, 0, { v: ['pilas', 'pilas', 'velas', 'velas'], seed: 1 });
f('estanteFerr', 1, 0, { v: ['linternas', 'linternas', 'pilas', 'velas'], seed: 2, left: 1, tag: 'SOLD OUT' });
f('estanteFerr', 2, 0, { v: ['pintura', 'pintura', 'pintura', 'pintura'], seed: 3 });
f('estanteFerr', 3, 0, { v: ['tornillos', 'tornillos', 'cuerda', 'cuerda'], seed: 4 });
f('barril', 4, 0);
// góndolas del pasillo
f('gondola', 2, 3, { v: ['tornillos', 'pilas'], seed: 5, v2: 'bombillas' }); f('gondola', 3, 3, { v: ['velas', 'tornillos'], seed: 6 }); f('gondola', 4, 3, { v: ['pintura', 'cuerda'], seed: 7 });
// mostrador (derecha) con el tablón de llaves detrás
['libro', 'caja', 'timbre', 'llaves', 'radio'].forEach((v, i) => f('mostradorFerr', 9 + i, 3, { v, end: i === 0 ? 'L' : i === 4 ? 'R' : null, light: v === 'radio' ? 'power' : undefined }));
// barriles, cortacésped y botas
f('barril', 1, 6, { t: '3"' }); f('barril', 2, 6, { t: '2"' }); f('cortacesped', 4, 6); f('botas', 11, 6);

export const FERRETERIA = {
  id: 'ferreteria', name: 'Ferretería de Gus', w: 14, h: 8, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 14, y1: 8 },
  groundAt() { return 'roble'; },
  groundDeco: { ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0) },
  room: { W: 14, D: 8, H: 76, paintBack: (x, ex, W, H) => FERR_BACK(x, ex, W, H), paintLeft: (x, ex, W, H) => { x.fillStyle = '#a89878'; x.fillRect(0, 0, W, H); } },
  props: fp,
  bounds: { x0: 0, y0: 0, x1: 14, y1: 8 },
  exit: { x0: 6.2, x1: 7.8, y: 7.62, to: 'street', tx: 5.5, ty: 5.0, dir: 'S', label: 'Salir a la calle' },
  edges: ['door'],
  points: { door: [7.0, 7.4], entry: [7.0, 6.9], gusIn: [10.6, 4.4] },
  lights: [
    { kind: 'ceiling', x: 3.5, y: 3.0, z: 74, color: 0xffe6b0, r: 130, k: 0.32 }, { kind: 'ceiling', x: 10.5, y: 3.0, z: 74, color: 0xffe6b0, r: 130, k: 0.32 },
    { kind: 'power', x: 13.4, y: 3.4, z: 26, color: 0xffd880, r: 34, glow: 0.3 },
    { kind: 'always', x: 7.0, y: 7.9, z: 10, color: 0xff3030, r: 30, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'ferRotulo', x: 2.5, y: 1.0, r: 1.4, label: 'Rótulo', pri: 0.4 },
    { id: 'ferPilas', x: 0.5, y: 1.0, r: 0.9, label: 'Pilas y velas' },
    { id: 'ferLinternas', x: 1.5, y: 1.0, r: 0.9, label: 'Linternas' },
    { id: 'ferPintura', x: 2.6, y: 1.0, r: 0.8, label: 'Pintura' },
    { id: 'ferCuerda', x: 3.5, y: 1.0, r: 0.9, label: 'Tornillos y cuerda' },
    { id: 'ferHerramientas', x: 7.4, y: 0.8, r: 1.4, label: 'Tablero de herramientas', pri: 0.6 },
    { id: 'ferCalendario', x: 6.3, y: 0.5, r: 1.2, label: 'Calendario' },
    { id: 'ferGondola', x: 3.5, y: 4.0, r: 1.4, label: 'Estantes del pasillo' },
    { id: 'ferLibro', x: 9.5, y: 4.0, r: 0.8, label: 'Libro de pedidos' },
    { id: 'ferCaja', x: 10.5, y: 4.0, r: 0.8, label: 'Caja registradora' },
    { id: 'ferTimbre', x: 11.5, y: 4.0, r: 0.8, label: 'Tocar el timbre' },
    { id: 'ferLlaves', x: 12.5, y: 4.0, r: 0.8, label: 'Máquina de copiar llaves' },
    { id: 'ferRadio', x: 13.5, y: 4.0, r: 0.8, label: 'Radio' },
    { id: 'ferTableroLlaves', x: 11.5, y: 2.2, r: 1.9, label: 'Tablero de llaves', pri: 0.5 },
    { id: 'ferBarril', x: 4.5, y: 1.0, r: 0.8, label: 'Barril de clavos' },
    { id: 'ferBarriles', x: 1.5, y: 7.0, r: 1.2, label: 'Barriles de clavos' },
    { id: 'ferCortacesped', x: 4.5, y: 7.0, r: 1.0, label: 'Cortacésped' },
    { id: 'ferBotas', x: 11.5, y: 7.0, r: 1.0, label: 'Botas de agua' },
  ],
  music: { day: 'ferreteria', night: 'ferreteria' },
};
import { paintFerrBack as FERR_BACK } from '../../art/ferreteria.js';
