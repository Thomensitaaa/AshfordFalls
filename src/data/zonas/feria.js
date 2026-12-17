// ===== Museo de Ashford Falls y explanada de la Feria del Cometa =====
// Al final de la Calle Mayor este, pasado el Arco (se llega andando por la acera norte).
// Al fondo, el museo (1910) con pórtico de columnas y la cúpula del observatorio; a los lados, pinos y,
// a lo lejos por el este, la noria parada del parque Fairhaven. En la explanada se monta la Feria del Cometa
// (sábado 5 de abril): el jueves está a medio montar, con casetas sin terminar, el escenario y los telescopios.
import { rng } from '../../util.js';
import { feriaAbierta } from '../dia3_estado.js';
const cerrada = g => !feriaAbierta(g);
const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

// delante del museo: farolas, maceteros, telescopios de aficionados y la figura del cometa
const LAMPS = [[19, 6], [39, 6], [8, 13], [48, 14]];
LAMPS.forEach(([x, y]) => add('lamp', x, y, { flip: y > 10, id: 'fLamp' + x }));
add('planter', 17, 5); add('planter', 41, 5); add('planter', 25, 5); add('planter', 33, 5);
add('telescopio', 22, 7, { id: 'telescopio', cartel: true }); add('telescopio', 24, 8, { flip: true });
add('cometaFigura', 35, 8, { id: 'cometaFigura' });
add('bench', 20, 9); add('bench', 37, 9); add('trash', 26, 9); add('trash', 32, 9);
// entrada desde la Calle Mayor (oeste): taquilla y cartel
add('taquillaFeria', 4, 8, { id: 'taquilla' });
add('cartelFeria', 6, 5, { id: 'cartelFeria', t1: 'SAB 5', t2: '6 PM' });
add('guirnalda', 1, 7, { block: false }); add('guirnalda', 2, 7, { block: false }); add('guirnalda', 3, 7, { block: false, end: true });
// fila de casetas (y 12, dos tiles de ancho): unas listas, otras a medio montar
add('caseta', 9, 12, { id: 'casetaPeluches', label: 'PREMIOS', goods: 'peluches', c1: '#c8283c' });
add('caseta', 12, 12, { done: false, c1: '#3a6ab0', id: 'casetaMedio', visibleIf: cerrada });
add('caseta', 12, 12, { label: 'TARTAS', goods: 'tartas', c1: '#3a6ab0', id: 'casetaTartas', visibleIf: feriaAbierta });
add('caseta', 15, 12, { id: 'casetaAlgodon', label: 'ALGODON', goods: 'algodon', c1: '#e86aa8' });
add('caseta', 18, 12, { done: false, c1: '#3a9a5a', visibleIf: cerrada });
add('caseta', 18, 12, { label: 'ANILLAS', goods: 'anillas', c1: '#3a9a5a', id: 'casetaAnillas', visibleIf: feriaAbierta });
add('caseta', 36, 12, { id: 'casetaCometas', label: 'COMETAS', goods: 'cometas', c1: '#2a3a7a' });
add('caseta', 39, 12, { label: 'HOT DOGS', goods: 'hotdog', c1: '#d89a10', id: 'casetaHotdog' });
add('caseta', 42, 12, { done: false, c1: '#7a3ad8', visibleIf: cerrada });
add('caseta', 42, 12, { label: 'TOMBOLA', goods: 'tombola', c1: '#7a3ad8', id: 'casetaTombola', visibleIf: feriaAbierta });
add('crates', 14, 14); add('crates', 20, 15); add('crates', 44, 14);
// guirnaldas sobre el paseo central (x 27–31)
[27, 28, 29, 30].forEach(x => add('guirnalda', x, 11, { block: false })); add('guirnalda', 31, 11, { block: false, end: true });
// escenario al este con su guirnalda
add('escenario', 49, 8, { id: 'escenario' });
[45, 46, 47].forEach(x => add('guirnalda', x, 7, { block: false })); add('guirnalda', 48, 7, { block: false, end: true });
add('crates', 53, 8); add('crates', 53, 9); add('bench', 51, 12); add('trash', 54, 12);
// camino a Fairhaven, cortado
[8, 9, 11, 12].forEach(y => add('barrier', 59, y));   // falta una valla (y 10): por ahí se cuela uno a Fairhaven
add('cartelFeria', 57, 7, { id: 'fairhavenSign', t1: 'PARK', t2: 'CLOSED' });
// límites: setos y árboles
for (let x = 0; x < 60; x++) add('hedge', x, 17);
[7, 8, 9, 10, 11, 12, 13, 14, 15, 16].forEach(y => add('hedge', 0, y));
[4, 5, 6, 7, 13, 14, 15, 16].forEach(y => add('hedge', 59, y));
[[3, 15, 401], [56, 15, 405], [25, 16, 402], [33, 16, 403]].forEach(([x, y, seed]) => add('tree', x, y, { seed, fade: true }));
[[13, 3, 411], [15, 3, 412], [43, 3, 413], [45, 3, 414]].forEach(([x, y, seed]) => add('tree', x, y, { seed, deco: true }));
const rr = rng(57);
for (let x = -8; x < 68; x += 2 + Math.floor(rr() * 3)) for (const y of [23, 26]) if (rr() > 0.45) add('tree', x + Math.floor(rr() * 2), y + Math.floor(rr() * 2), { seed: x * 5 + y, deco: true });

export const FERIA = {
  id: 'feria', name: 'Museo y explanada', w: 60, h: 18, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 70, y1: 28 },
  cam: { top: -240, margen: 8 },                       // la cúpula del museo es alta
  groundAt(x, y) {
    if (y >= 17) return 'grass';
    if (y < 4) return 'grass';
    if (y < 6.5 && x >= 16 && x < 42) return 'grava';           // explanada de grava delante del museo
    if (x >= 27.5 && x < 31.5) return 'grava';                   // paseo central
    if (y >= 9.5 && y < 11 && x > 1) return 'grava';             // paseo de las casetas
    if (x < 9 && y < 7) return 'grava';                          // llegada desde la Calle Mayor
    return 'explanada';
  },
  groundDeco: {
    ao: (fx, fy) => (fy >= 3.9 && fy < 4.4 ? (4.4 - fy) * 0.9 : 0),
    decals: [{ k: 'stain', x: 50, y: 11, r: 0.5 }, { k: 'drain', x: 29.5, y: 6.98 }, { k: 'manhole', x: 46.5, y: 15.2 }],
  },
  buildings: [
    { id: 'bosqueW', gap: 'feriaBosque', x0: 0, x1: 16, D: 4, H: 150, seed: 501 },
    { id: 'museo', facade: 'museo', roofExtra: 'museo', extraTop: 130, x0: 16, x1: 42, D: 4, H: 100, wall: 'stucco', color: '#ddd4c0', trim: '#f2ecdc', roof: '#5a6a60', seed: 511, door: 29, openFrom: 10, openUntil: 18 },
    { id: 'bosqueE', gap: 'feriaBosque', noria: true, x0: 42, x1: 60, D: 4, H: 150, seed: 521 },
  ],
  props,
  bounds: { x0: 1, y0: 4, x1: 59, y1: 17 },
  sideExits: { left: { to: 'mayorEste', tx: 48.4, ty: 5.2, dir: 'W' }, right: { to: 'fairhaven', tx: 1.6, ty: 10.3, dir: 'E' } },
  points: {
    museoDoor: [29.5, 4.35], fromStreet: [1.6, 5.4], start: [1.6, 5.4],
    edgeL1: [1.2, 5.4],
    // Día 3 (data/dia3b.js): puestos, la entrada y el camino de Fairhaven
    dotT: [13.0, 13.9], ferianteT: [19.0, 13.9], gusT: [43.0, 13.9], marcusPt: [16.4, 14.0], ednaB: [20.5, 9.66],
    marshPt: [6.4, 9.3], okoroPt: [8.2, 9.0], obreroPt: [57.0, 8.9], ashbyPt: [50.5, 10.6], fG1: [24, 13], fG2: [33, 14.5], fG3: [46, 12.5], fG4: [27, 8], fG5: [11, 15.5], fG6: [52, 14],
    op1: [13.0, 14.0], op2: [19.0, 14.0], op3: [43.0, 14.0], op4: [50.5, 10.8], op5: [29.5, 12.5],
  },
  wander: [[8, 6], [14, 8], [22, 10.4], [29.5, 8], [36, 10.4], [45, 10], [29.5, 14.5], [12, 15.5], [50, 15]],
  shelter: [[24, 4.6], [27, 4.6], [32, 4.6], [35, 4.6]],
  patrol: [[2, 5.4], [14, 10.3], [29.5, 8], [45, 10.3], [29.5, 14], [2, 5.4]],
  edges: ['edgeL1'],
  pedDoors: [{ id: 'museoDoor', until: 18 }],
  lights: [
    ...LAMPS.map(([x, y]) => ({ kind: 'lamp', x: x + 0.5, y: y + 1, z: 58, color: 0xffd394, r: 110, glow: 1, refl: 1, id: 'fLamp' + x })),
    { kind: 'shop', b: 'museo', x: 29.5, y: 4.6, color: 0xffe8b0, r: 70 },
    // bombillas de las casetas montadas y focos del escenario
    { kind: 'night', x: 10.0, y: 12.9, z: 36, color: 0xffe890, r: 46, glow: 0.6 }, { kind: 'night', x: 16.0, y: 12.9, z: 36, color: 0xffe890, r: 46, glow: 0.6 },
    { kind: 'night', x: 37.0, y: 12.9, z: 36, color: 0xffe890, r: 46, glow: 0.6 }, { kind: 'night', x: 40.0, y: 12.9, z: 36, color: 0xffe890, r: 46, glow: 0.6 },
    { kind: 'night', x: 50.5, y: 8.4, z: 60, color: 0xfff0c0, r: 60, glow: 0.5 },
    { kind: 'night', x: 4.5, y: 8.9, z: 22, color: 0xffe6a0, r: 36, glow: 0.4 },
    { kind: 'night', x: 29.5, y: 11.5, z: 46, color: 0xffe890, r: 50, glow: 0.5 },
  ],
  doors: [
    { id: 'museoDoor', x: 29.5, y: 4.3, r: 0.8, to: 'museo', tx: 12.5, ty: 8.9, dir: 'N', label: 'Entrar en el museo', shop: 'museo' },
  ],
  interact: [
    { id: 'telescopio', x: 22.5, y: 7.9, r: 1.0, label: 'Telescopio' },
    { id: 'cometaFigura', x: 35.5, y: 8.9, r: 1.1, label: 'Figura del cometa' },
    { id: 'taquilla', x: 4.5, y: 9.0, r: 1.0, label: 'Taquilla' },
    { id: 'cartelFeria', x: 6.5, y: 5.8, r: 0.9, label: 'Cartel de la Feria' },
    { id: 'casetaPeluches', x: 10.0, y: 13.1, r: 1.0, label: 'Caseta de premios' },
    { id: 'casetaMedio', x: 13.0, y: 13.1, r: 1.0, label: 'Caseta a medio montar', when: cerrada },
    { id: 'casetaTartas', x: 13.0, y: 13.1, r: 1.0, label: 'Concurso de tartas', when: feriaAbierta },
    { id: 'casetaAnillas', x: 19.0, y: 13.1, r: 1.0, label: 'Lanzar anillas', when: feriaAbierta },
    { id: 'casetaTombola', x: 43.0, y: 13.1, r: 1.0, label: 'Tómbola', when: feriaAbierta },
    { id: 'casetaAlgodon', x: 16.0, y: 13.1, r: 1.0, label: 'Algodón de azúcar' },
    { id: 'casetaCometas', x: 37.0, y: 13.1, r: 1.0, label: 'Caseta de cometas' },
    { id: 'casetaHotdog', x: 40.0, y: 13.1, r: 1.0, label: 'Perritos calientes' },
    { id: 'escenario', x: 50.5, y: 9.2, r: 1.6, label: 'Escenario' },
    { id: 'fairhavenSign', x: 58.2, y: 10, r: 1.4, label: 'Camino del parque Fairhaven' },
    { id: 'noria', x: 52, y: 4.4, r: 2.0, label: 'Mirar la noria', pri: 0.5 },
    { id: 'feriaRejilla', x: 46.5, y: 15.2, r: 0.9, label: 'Tapa de alcantarilla' },
    { id: 'cupula', x: 29.5, y: 5.2, r: 2.6, label: 'Mirar la cúpula', pri: 0.4 },
  ],
  music: { day: 'streetDay', night: 'streetNight' },
};
