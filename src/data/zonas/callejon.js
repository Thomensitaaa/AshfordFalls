// ===== El callejón de detrás de la Calle Mayor =====
// Corre de oeste a este por detrás de la Calle Mayor. Se entra por dos bocas: el callejón de la lavandería
// (Calle Mayor oeste) y el de detrás del cine (Calle Mayor centro). Al norte: almacén de Pioneer Foods,
// la imprenta del Courier, un edificio tapiado, la puerta de artistas del Rialto y unos garajes de alquiler.
// La rejilla del colector humea (por ahí se llega, más adelante, al socavón).
import { rolloVisible } from '../secundarias2.js';
const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

// contenedores, cajas y basura junto a las fachadas
add('dumpster', 3, 5, { id: 'dumpster1', fw: 2 });
add('dumpster', 23, 5, { id: 'dumpster2', fw: 2, open: true, color: '#3a5a8a', label: 'COURIER' });
add('cat', 23, 5, { deco: true, z: 24, id: 'cat' });
add('dumpster', 49, 5, { id: 'dumpster3', fw: 2, color: '#7a2a2a', label: 'RIALTO' });
add('crates', 11, 5, { label: 'EGGS' }); add('crates', 33, 5, { n: 2 }); add('crates', 64, 5, { n: 3 });
add('trashbags', 6, 5, { block: false, deco: true }); add('trashbags', 26, 5, { block: false, deco: true }); add('trashbags', 41, 5, { block: false, deco: true }); add('trashbags', 52, 5, { block: false, deco: true });
add('bin', 15, 5, { color: '#6a7078', trash: true }); add('bin', 44, 5, { color: '#8a9098' });
// rejilla del colector (vapor animado)
// latas del rollo 3 de NOCHE ROJA junto a la puerta de artistas (secundaria «El rollo perdido»)
add('lataRollo', 51, 6, { block: false, deco: true, visibleIf: rolloVisible });
add('grate', 36, 8, { id: 'grate', frames: 6, fps: 5, block: false, deco: true });
// postes con bombilla
const LAMPS = [9, 29, 46, 62];
LAMPS.forEach(x => add('alleylamp', x, 5, { id: 'aLamp' + x }));
// muro del fondo de los patios de la Calle Mayor, con las dos bocas (x 7–9 y 59–61)
const TAGS = { 14: 'MK', 27: 'RIP', 38: '3:33', 52: 'MK', 67: 'ZAP' };
for (let x = 0; x < 70; x++) if ((x < 7 || x > 9) && (x < 59 || x > 61)) add('lowwall', x, 11, { tag: TAGS[x], tagColor: x === 38 ? '#3a8ad8' : '#8a4a8a', color: x < 34 ? '#8a5444' : '#7a5a4a' });
add('lowwall', 0, 10, { color: '#8a5444' }); add('lowwall', 69, 10, { color: '#7a5a4a' });

export const CALLEJON = {
  id: 'callejon', name: 'Callejón', w: 70, h: 14, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 80, y1: 22 },
  cam: { top: -110, margen: 10 },
  groundAt(x, y) {
    if (y < 4) return 'concrete';
    if (y >= 11) return 'concrete';
    return 'alley';
  },
  groundDeco: {
    ao: (fx, fy) => (fy >= 3.9 && fy < 4.6 ? (4.6 - fy) * 0.8 : 0),
    decals: [
      { k: 'stain', x: 8, y: 7.6, r: 0.7 }, { k: 'stain', x: 19, y: 8.6, r: 0.5 }, { k: 'stain', x: 31, y: 6.8, r: 0.6 }, { k: 'stain', x: 43, y: 8.2, r: 0.8 },
      { k: 'stain', x: 56, y: 7.4, r: 0.5 }, { k: 'stain', x: 66, y: 8.8, r: 0.6 }, { k: 'drain', x: 20.5, y: 7.6 }, { k: 'drain', x: 54.5, y: 7.6 }, { k: 'manhole', x: 12.5, y: 8.4 },
    ],
  },
  buildings: [
    { id: 'almacen', facade: 'trasera', x0: 0, x1: 13, D: 4, H: 70, wall: 'block', color: '#a8a090', trim: '#6a6458', roof: '#4a4650', seed: 501,
      t: { rollup: [1, 5], open: 5, door: [10], sign: { text: 'PIONEER FOODS STORAGE', fg: '#f4f0e6', bg: '#2a6a42', at: 5 }, pipes: [0], lit: 0.2 } },
    { id: 'courier', facade: 'trasera', x0: 13, x1: 27, D: 4, H: 86, wall: 'brick', color: '#7a4a3a', trim: '#4a2a20', roof: '#3e3a46', seed: 511,
      t: { fire: 3, door: [8], rollup: [11], ac: [6], win: 'barred', lit: 0.5, sign: { text: 'ASHFORD COURIER', fg: '#1a1a1e', bg: '#e8dcc0', at: 8.5 }, pipes: [13] } },
    { id: 'pasaje', gap: 'alley', x0: 27, x1: 31, D: 4, H: 78, seed: 521 },
    { id: 'tapiado', facade: 'trasera', x0: 31, x1: 45, D: 4, H: 74, wall: 'brick', color: '#6a5a50', trim: '#3a3028', roof: '#3a3840', seed: 531,
      t: { win: 'boarded', door: [6], doorColor: '#3a2a20', graffiti: [['MK', 2, 44, '#8a4a8a', 2], ['NO ENTRAR', 9, 50, '#c8c0b0']] } },
    { id: 'rialtoBack', facade: 'trasera', x0: 45, x1: 58, D: 4, H: 92, wall: 'brick', color: '#8a3a34', trim: '#4a1a18', roof: '#4a4048', seed: 541,
      t: { door: [3], doorColor: '#7a1820', fire: 9, ac: [6], pipes: [12], lit: 0.4, sign: { text: 'RIALTO STAGE DOOR', fg: '#f4e9c8', bg: '#7a1820', at: 3.5 } } },
    { id: 'garajes', facade: 'trasera', x0: 58, x1: 70, D: 4, H: 46, wall: 'block', color: '#b8b0a0', trim: '#7a7468', roof: '#4a4650', seed: 551,
      t: { rollup: [0, 2.4, 4.8, 7.2, 9.6], open: 7.2, sign: { text: 'GARAGES FOR RENT', fg: '#1a1a1e', bg: '#e8c040', at: 6 } } },
  ],
  props,
  bounds: { x0: 1, y0: 4, x1: 69, y1: 11 },
  exits: [
    { y: 10.4, x0: 6.6, x1: 9.4, to: 'mayorOeste', tx: 18.5, ty: 4.9, dir: 'S', label: 'Calle Mayor oeste' },
    { y: 10.4, x0: 58.6, x1: 61.4, to: 'street', tx: 41.5, ty: 4.9, dir: 'S', label: 'Calle Mayor' },
  ],
  points: {
    fromOeste: [8, 9.8], fromStreet: [60, 9.8], start: [60, 9.8],
    courierDoor: [21.5, 4.35], rialtoDoor: [48.5, 4.35], almacenDoor: [10.5, 4.35],
    vince1: [47.4, 5.0], vince2: [44.2, 5.6], vince3: [50.6, 5.2],
    edgeW: [8, 10.6], edgeE: [60, 10.6],
  },
  wander: [[5, 7], [14, 8], [22, 7.2], [30, 8.4], [38, 7], [46, 8], [55, 7.4], [64, 8]],
  shelter: [[5, 4.4], [18, 4.4], [29, 4.4], [40, 4.4], [56, 4.4], [66, 4.4]],
  patrol: [[60, 9.6], [36, 7.6], [8, 9.6], [36, 7.6], [60, 9.6]],
  edges: ['edgeW', 'edgeE'],
  pedDoors: [{ id: 'courierDoor', until: 23 }, { id: 'almacenDoor', until: 22 }],
  traffic: null,
  lights: [
    ...LAMPS.map(x => ({ kind: 'lamp', x: x + 1.0, y: 5.6, z: 46, color: 0xffd890, r: 80, glow: 0.8, refl: 1, flicker: x === 29 ? 0.5 : 0, id: 'aLamp' + x })),
    { kind: 'night', x: 10.7, y: 4.4, z: 30, color: 0xfff0c0, r: 36, glow: 0.6 }, { kind: 'night', x: 21.7, y: 4.4, z: 30, color: 0xfff0c0, r: 36, glow: 0.6 },
    { kind: 'night', x: 37.7, y: 4.4, z: 30, color: 0xfff0c0, r: 30, glow: 0.5, flicker: 0.6 }, { kind: 'night', x: 48.7, y: 4.4, z: 30, color: 0xffd0b0, r: 40, glow: 0.7 },
    { kind: 'night', x: 66.4, y: 4.6, color: 0xffb060, r: 40 },
    { kind: 'always', x: 36.8, y: 8.5, color: 0x80c0d0, r: 30 },
  ],
  interact: [
    { id: 'almacenDoor', x: 10.5, y: 4.3, r: 0.8, label: 'Puerta del almacén' },
    { id: 'dumpster1', x: 4, y: 6.2, r: 1.2, label: 'Contenedor' },
    { id: 'courierDoor', x: 21.5, y: 4.3, r: 0.8, label: 'Imprenta del Courier' },
    { id: 'dumpster2', x: 24, y: 6.2, r: 1.2, label: 'Contenedor del Courier' },
    { id: 'cat', x: 23.6, y: 5.6, r: 0.9, label: 'Gato', pri: -0.1 },
    { id: 'pasaje', x: 29, y: 4.3, r: 1.0, label: 'Pasadizo' },
    { id: 'grate', x: 36.8, y: 8.6, r: 1.1, label: 'Rejilla del colector' },
    { id: 'tapiado', x: 37.5, y: 4.3, r: 1.2, label: 'Puerta tapiada' },
    { id: 'tag333', x: 38.5, y: 10.4, r: 1.0, label: 'Pintada' },
    { id: 'tagMK', x: 14.5, y: 10.4, r: 1.0, label: 'Pintada' },
    { id: 'rialtoDoor', x: 48.5, y: 4.3, r: 0.8, label: 'Puerta de artistas del Rialto' },
    { id: 'lataRollo', x: 51.5, y: 6.6, r: 1.0, label: 'Latas de película', pri: -0.4, when: rolloVisible },
    { id: 'dumpster3', x: 50, y: 6.2, r: 1.2, label: 'Contenedor del Rialto' },
    { id: 'garaje', x: 66.4, y: 4.3, r: 1.2, label: 'Garaje entreabierto' },
  ],
  music: { day: 'streetDay', night: 'streetNight' },
};
