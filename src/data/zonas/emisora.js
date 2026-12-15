// ===== Colina del Canal 9 · explanada de la emisora =====
// Lo alto de la colina, al final de la carretera (que llega por el oeste desde la falda). Al fondo: el bosque, la
// emisora del Canal 9 (cerrada desde 1962, puerta encadenada con el candado del logo), la caseta del transmisor y
// la base de la antena con su valla. En la explanada: la furgoneta de exteriores, una parabólica y la E caída.
// Cap. 1: se investiga desde fuera; el interior y la antena, en el Cap. 4.
import { rng } from '../../util.js';
const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

add('furgonetaTV', 20, 8, { id: 'furgoneta', fw: 3 });
add('parabolica', 9, 6, { id: 'parabolica' });
add('letraCaida', 15, 5, { block: false });
add('farolaParque', 6, 12); add('farolaParque', 27, 12);
add('trash', 24, 5);
// bordes: abetos arriba y abajo
for (const y of [4, 5, 6, 7]) add('hedge', 0, y);
for (let y = 4; y <= 12; y++) add('hedge', 43, y);
for (let x = 0; x < 44; x++) add('guardarrail', x, 13, { reflect: x % 4 === 1, block: true });
[[41, 6, 751], [2, 12, 752]].forEach(([x, y, seed]) => add('fir', x, y, { seed, h: 80, fade: true }));
const rr = rng(98);
for (let x = -8; x < 52; x += 2 + Math.floor(rr() * 3)) for (const y of [20, 23]) if (rr() > 0.5) add('fir', x + Math.floor(rr() * 2), y + Math.floor(rr() * 2), { seed: x * 5 + y, h: 34 + Math.floor(rr() * 20), deco: true, dark: true });

export const EMISORA = {
  id: 'emisora', name: 'Emisora del Canal 9', w: 44, h: 16, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 54, y1: 26 },
  cam: { top: -280, margen: 8 },                       // la torre es altísima
  groundAt(x, y) {
    if (y >= 13 || y < 4) return 'grass';
    if (x < 4 && y >= 8 && y < 12) return 'road';
    if (y >= 12) return 'arcen';
    return 'asfaltoViejo';
  },
  groundDeco: {
    ao: (fx, fy) => (fy >= 3.9 && fy < 4.4 ? (4.4 - fy) * 0.9 : 0),
    decals: [{ k: 'stain', x: 12, y: 9.5, r: 0.7 }, { k: 'stain', x: 33, y: 7, r: 0.5 }],
  },
  buildings: [
    { id: 'emBosque', gap: 'feriaBosque', x0: 0, x1: 4, D: 4, H: 150, seed: 761 },
    { id: 'emisora', facade: 'emisora', x0: 4, x1: 22, D: 4, H: 84, wall: 'stucco', color: '#a8a49a', trim: '#7a766c', roof: '#4a4a50', seed: 771, door: 14 },
    { id: 'transmisor', facade: 'generador', x0: 22, x1: 27, D: 4, H: 56, wall: 'stucco', color: '#8a8a84', trim: '#6a6a64', roof: '#4a4a50', seed: 781, door: 24.5 },
    { id: 'emAntena', gap: 'antenaBase', x0: 27, x1: 39, D: 4, H: 280, seed: 791 },
    { id: 'emBosque2', gap: 'feriaBosque', x0: 39, x1: 44, D: 4, H: 150, seed: 801 },
  ],
  props,
  bounds: { x0: 1, y0: 4, x1: 43, y1: 12.6 },
  sideExits: { left: { to: 'colina', tx: 54.2, ty: 10, dir: 'W' } },
  points: { fromColina: [1.6, 10], start: [1.6, 10] },
  patrol: [[3, 10], [12, 8], [20, 11], [30, 7], [38, 10], [20, 5], [3, 10]],
  lights: [],
  interact: [
    { id: 'emisoraDoor', x: 14.0, y: 4.3, r: 1.0, label: 'Puerta del estudio' },
    { id: 'emisoraLetras', x: 9.0, y: 4.3, r: 1.6, label: 'El letrero', pri: 0.3 },
    { id: 'letraCaida', x: 15.5, y: 5.6, r: 0.8, label: 'Letra caída' },
    { id: 'recepcion', x: 5.5, y: 4.3, r: 1.0, label: 'Ventanilla' },
    { id: 'transmisor', x: 24.5, y: 4.3, r: 1.2, label: 'Caseta del transmisor' },
    { id: 'antenaBase', x: 33.0, y: 4.3, r: 2.4, label: 'La antena' },
    { id: 'furgoneta', x: 21.5, y: 9.2, r: 1.6, label: 'Furgoneta del Canal 9' },
    { id: 'parabolica', x: 9.5, y: 7.0, r: 1.0, label: 'Parabólica' },
    { id: 'huellas', x: 30.0, y: 8.0, r: 1.2, label: 'Huellas', pri: 0.5 },
  ],
  music: { day: 'streetNight', night: 'streetNight' },
};
