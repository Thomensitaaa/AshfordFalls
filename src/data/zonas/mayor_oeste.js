// ===== Calle Mayor · oeste =====
// Mismo formato que STREET (80 × 18). De oeste a este: tienda de segunda mano, lavandería, callejón,
// supermercado, barbería, seguros, farmacia con bar de sodas, librería, boca de Elm Street y caja de ahorros.
// El extremo oeste está cortado por obras (hacia la Carretera 9); el este enlaza andando con la Calle Mayor centro.
import { rng } from '../../util.js';

const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

const BACK_LAMPS = [5, 13, 22, 30, 38, 47, 55, 63, 68, 77], FRONT_LAMPS = [3, 11, 19, 27, 35, 43, 51, 59, 67, 75];
BACK_LAMPS.forEach(x => add('lamp', x, 6, { id: 'oLamp' + x }));
FRONT_LAMPS.forEach(x => add('lamp', x, 13, { flip: true, id: 'oLampF' + x }));
// árboles del fondo y mobiliario de la acera de las tiendas
[[7, 50, false], [23, 51, true], [35, 54, false], [42, 52, false], [62, 53, true]].forEach(([x, seed, blossom]) => add('tree', x, 6, { seed, blossom }));
add('bench', 16, 6); add('bench', 49, 6); add('bench', 65, 6);
add('trash', 9, 6); add('trash', 28, 6); add('trash', 44, 6); add('trash', 61, 6); add('trash', 74, 6);
add('newsbox', 32, 6); add('mailbox', 53, 6); add('newsbox', 70, 6);
add('planter', 1, 4); add('planter', 19, 5); add('planter', 46, 4); add('planter', 69, 4);
// supermercado: carritos fuera y pizarra de ofertas
add('cart', 21, 4, { n: 3, id: 'carts' }); add('cart', 34, 4, { n: 2 });
add('aboard', 30, 5, { lines: ['SALE', 'EGGS', '89C'], accent: '#ffd060' });
// barbería: poste giratorio, sillón en la acera y pizarra
add('barberpole', 39, 4, { frames: 6, fps: 7, light: 'night', id: 'pole' });
add('barberchair', 37, 4, { part: 'back', block: false }); add('barberchair', 37, 5, { part: 'front', block: false });
add('aboard', 42, 4, { lines: ['CUT', '3.00', 'SHAVE'], accent: '#ff8080' });
// farmacia y sodas
add('gumball', 52, 4, { id: 'gumball' });
add('aboard', 61, 4, { lines: ['MALT', '50C', 'FLOAT'], accent: '#ff9ad8' });
add('planter', 57, 5);
// lavandería
add('aboard', 14, 4, { lines: ['WASH', '25C', 'DRY'], accent: '#9ad0ff' });
// acera delantera y parque
add('phone', 23, 12, { id: 'oPhone' }); add('hydrant', 39, 12); add('hydrant', 71, 12); add('trash', 31, 12); add('trash', 63, 12);
[8, 29, 47, 62].forEach(x => add('bench', x, 14));
[4, 10, 17, 25, 33, 39, 45, 53, 61, 69, 77].forEach((x, i) => add('tree', x, 15, { seed: 60 + i, blossom: i % 3 === 1, fade: true }));
add('planter', 21, 15); add('planter', 56, 15);
for (let x = 0; x < 80; x++) add('hedge', x, 17);
// extremo oeste: obras hacia la Carretera 9
for (let y = 7; y <= 11; y++) add('barrier', 0, y);
[4, 5, 6, 12, 13, 14, 15, 16].forEach(y => add('hedge', 0, y));
add('roadsign', 1, 14, { light: 'blink', id: 'rte9' });
// coches aparcados (modelos variados)
add('car', 2, 7, { color: '#6a3a8a', model: 'hatch' }); add('car', 11, 7, { color: '#d8d0c0', model: 'van' });
add('car', 23, 7, { color: '#2f8a6a', model: 'wagon' }); add('car', 33, 7, { color: '#c8a040', model: 'muscle' });
add('car', 51, 7, { color: '#9a3a2a', model: 'pickup' }); add('car', 63, 7, { color: '#3a6ab0', model: 'sedan' });
add('car', 6, 11, { color: '#e8e0c8', model: 'sedan' }); add('car', 27, 11, { color: '#5a3a2a', model: 'pickup' });
add('car', 44, 11, { color: '#e8b820', model: 'taxi' }); add('car', 57, 11, { color: '#b83a3a', model: 'wagon' }); add('car', 69, 11, { color: '#2a2a34', model: 'hatch' });
// árboles decorativos fuera del área jugable
const rr = rng(171);
for (let x = -8; x < 88; x += 2 + Math.floor(rr() * 3)) for (const y of [19, 22, 25]) if (rr() > 0.3) add('tree', x + Math.floor(rr() * 2), y + Math.floor(rr() * 2), { seed: x * 5 + y, deco: true, blossom: rr() > 0.8 });

export const MAYOR_OESTE = {
  id: 'mayorOeste', name: 'Calle Mayor · oeste', w: 80, h: 18, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 90, y1: 28 },
  groundAt(x, y) { if (y < 7) return 'sidewalk'; if (y < 12) return 'road'; if (y < 14) return 'sidewalk'; return 'grass'; },
  groundDeco: {
    lanes: 9.5, roadY: [7, 12], curbs: [7], curbsTop: [12],
    ao: (fx, fy) => (fy >= 3.9 && fy < 4.4 ? (4.4 - fy) * 0.9 : 0),
    decals: [
      { k: 'manhole', x: 15.5, y: 9.9 }, { k: 'manhole', x: 40.5, y: 8.6 }, { k: 'manhole', x: 66.5, y: 9.9 },
      { k: 'drain', x: 8.5, y: 6.98 }, { k: 'drain', x: 29.5, y: 6.98 }, { k: 'drain', x: 48.5, y: 6.98 }, { k: 'drain', x: 66.5, y: 6.98 },
      { k: 'stain', x: 20, y: 8.4, r: 0.5 }, { k: 'stain', x: 47, y: 10.2, r: 0.4 }, { k: 'stain', x: 61, y: 8.8, r: 0.45 }, { k: 'stain', x: 3, y: 9.6, r: 0.6 },
    ],
  },
  buildings: [
    { id: 'thrift', x0: 0, x1: 8, D: 4, H: 70, wall: 'siding', color: '#c8a878', trim: '#6a3a5a', roof: '#4a4650', seed: 113,
      sign: { text: 'TWICE NICE', fg: '#f4e9c8', bg: '#6a3a5a' }, door: 3, shop: 'thrift', doorColor: '#6a3a5a',
      awning: { a0: 0.5, a1: 7.5, c1: '#8a4a7a', c2: '#f0e6d8' }, openUntil: 18, litChance: 0.5 },
    { id: 'laundry', x0: 8, x1: 17, D: 4, H: 78, wall: 'tile', color: '#cfe4e8', trim: '#2a8aa8', roof: '#4c4a56', seed: 121,
      sign: { text: 'SUDS CITY LAUNDROMAT', fg: '#6ae8ff', bg: '#0e2a3a', neon: true }, door: 12, shop: 'laundry', doorColor: '#2a8aa8',
      roofSign: { text: 'WASH', fg: '#6ae8ff', bg: '#0a1a2a', scale: 2 }, openUntil: 21, litChance: 0.6 },
    { id: 'alleyO', gap: 'alley', x0: 17, x1: 20, D: 4, H: 74, seed: 131 },
    { id: 'market', x0: 20, x1: 36, D: 4, H: 70, wall: 'brick', color: '#b88a58', trim: '#2a7a4a', roof: '#4a4a50', seed: 141, tank: true,
      sign: { text: 'PIONEER FOODS', fg: '#f4f0d8', bg: '#2a7a4a' }, door: 27, shop: 'market', doorColor: '#2a6a42',
      awning: { a0: 20.5, a1: 35.5, c1: '#2a8a52', c2: '#f4efe0' }, roofSign: { text: 'GROCERY', fg: '#ffe23c', bg: '#14301e', scale: 2 }, openUntil: 22, litChance: 0.3 },
    { id: 'barber', x0: 36, x1: 43, D: 4, H: 70, wall: 'siding', color: '#e8e4d8', trim: '#2a4a8a', roof: '#4a4650', seed: 151,
      sign: { text: "SAL'S BARBER", fg: '#c8283c', bg: '#f4f0e6' }, door: 40, shop: 'barber', doorColor: '#2a4a8a',
      awning: { a0: 36.5, a1: 42.5, c1: '#c8283c', c2: '#f4f0e6' }, openUntil: 19, litChance: 0.6 },
    { id: 'office', x0: 43, x1: 49, D: 4, H: 82, wall: 'brick', color: '#7a7a82', trim: '#d8d0b8', roof: '#44424c', seed: 161,
      sign: { text: 'KESSLER INS.', fg: '#1a2a3a', bg: '#d8d0b8' }, door: 45, shop: 'office', doorColor: '#3a2a20', openUntil: 17, litChance: 0.2 },
    { id: 'pharmacy', x0: 49, x1: 63, D: 4, H: 72, wall: 'tile', color: '#f0e8e0', trim: '#c8283c', roof: '#544c58', seed: 171,
      sign: { text: "PRUITT'S DRUGS & SODA", fg: '#ff6aa8', bg: '#1a0e18', neon: true }, door: 56, shop: 'pharmacy', doorColor: '#c8283c',
      awning: { a0: 49.5, a1: 62.5, c1: '#2aa0a0', c2: '#f4efe6' }, roofSign: { text: 'SODAS', fg: '#ff6ac8', bg: '#140a1c', scale: 2 }, openUntil: 23, litChance: 0.4 },
    { id: 'books', x0: 63, x1: 70, D: 4, H: 70, wall: 'brick', color: '#3a6a5a', trim: '#e8d890', roof: '#3a3a48', seed: 181,
      sign: { text: 'PAGE TURNER', fg: '#3a2a10', bg: '#e8d890' }, door: 66, shop: 'comics', doorColor: '#2a4a3a',
      awning: { a0: 63.5, a1: 69.5, c1: '#8a2a3a', c2: '#e8d890' }, openUntil: 20 },
    { id: 'elm', gap: 'street', far: 'houses', label: 'ELM ST', x0: 70, x1: 74, D: 4, H: 74, seed: 191 },
    { id: 'bank', x0: 74, x1: 80, D: 4, H: 88, wall: 'stucco', color: '#d8ccb0', trim: '#5a4a3a', roof: '#4a4650', seed: 201, flag: 79.2,
      sign: { text: 'CASCADE SAVINGS', fg: '#f4e9c8', bg: '#3a2a20' }, door: 76, shop: 'office', doorColor: '#3a2a20', openUntil: 17, litChance: 0.2 },
  ],
  props,
  bounds: { x0: 1, y0: 4, x1: 79, y1: 17 },
  sideExits: { right: { to: 'street', tx: 1.6, ty: 5.6, dir: 'E' } },
  points: {
    thriftDoor: [3.5, 4.35], laundryDoor: [12.5, 4.35], marketDoor: [27.5, 4.35], barberDoor: [40.5, 4.35], officeDoor: [45.5, 4.35],
    pharmacyDoor: [56.5, 4.35], booksDoor: [66.5, 4.35], bankDoor: [76.5, 4.35], elmMouth: [72, 4.45],
    edgeL1: [1.4, 5.3], edgeR1: [78.6, 5.3], edgeL2: [1.4, 12.7], edgeR2: [78.6, 12.7],
    wandaSpot: [11.2, 4.95], wandaSpot2: [15.2, 5.3], wandaSpot3: [9.6, 5.6],
    darrylSpot: [24.4, 4.95], darrylSpot2: [31.5, 5.6], darrylSpot3: [33.4, 5.3],
    salSpot: [38.35, 5.45], barberSeat: [37.5, 5.62],
    pruittSpot: [54.6, 4.95], pruittSpot2: [58.4, 5.2],
    fromElm: [72, 5.4], fromStreet: [78.4, 5.6],
    start: [72, 5.4],
  },
  patrol: [[3, 5.6], [14, 5.7], [26, 5.6], [36, 5.8], [48, 5.6], [60, 5.6], [72, 5.5], [77, 5.5], [77, 12.6], [64, 12.8], [50, 13.2], [36, 12.7], [22, 12.8], [8, 12.6], [3, 12.6]],
  shelter: [[1.8, 4.4], [3, 4.4], [6.6, 4.4], [21.2, 4.4], [24, 4.4], [26.4, 4.4], [29, 4.4], [32.6, 4.4], [37.6, 4.4], [50.4, 4.4], [53.6, 4.4], [59, 4.4], [64.4, 4.4], [68, 4.4]],
  wander: [[4, 5.6], [10, 5.8], [18.5, 5.5], [26, 5.9], [35, 5.6], [44, 5.6], [52, 5.8], [60, 5.6], [67, 5.5], [76, 5.6], [10, 12.7], [24, 13.1], [36, 12.6], [50, 12.8], [66, 13.2], [74, 12.7]],
  edges: ['edgeL1', 'edgeR1', 'edgeL2', 'edgeR2', 'elmMouth'],
  pedDoors: [
    { id: 'laundryDoor', until: 21 }, { id: 'marketDoor', until: 22 }, { id: 'marketDoor', until: 22 }, { id: 'barberDoor', until: 19 },
    { id: 'pharmacyDoor', until: 23 }, { id: 'booksDoor', until: 20 }, { id: 'thriftDoor', until: 18 }, { id: 'bankDoor', until: 17 },
  ],
  traffic: { lanes: [{ y: 8.45, dir: 1 }, { y: 10.55, dir: -1 }], x0: -6, x1: 88 },
  lights: [
    ...BACK_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 7.0, z: 58, color: 0xffd394, r: 120, glow: 1, refl: 1, flicker: x === 47 ? 0.3 : 0, id: 'oLamp' + x })),
    ...FRONT_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 13.0, z: 58, color: 0xffd394, r: 110, glow: 1, refl: 1, id: 'oLampF' + x })),
    { kind: 'shop', b: 'thrift', x: 2, y: 4.7, color: 0xffd8a0, r: 55 }, { kind: 'shop', b: 'thrift', x: 6, y: 4.7, color: 0xffd8a0, r: 55 },
    { kind: 'shop', b: 'laundry', x: 10, y: 4.7, color: 0xc8f0ff, r: 80 }, { kind: 'shop', b: 'laundry', x: 15, y: 4.7, color: 0xc8f0ff, r: 80 },
    { kind: 'neon', b: 'laundry', x: 12.5, y: 4.4, z: 40, color: 0x50e0ff, r: 60, glow: 0.7, refl: 1 },
    { kind: 'shop', b: 'market', x: 23, y: 4.7, color: 0xfff4d0, r: 90 }, { kind: 'shop', b: 'market', x: 27.5, y: 4.7, color: 0xfff4d0, r: 80 }, { kind: 'shop', b: 'market', x: 32, y: 4.7, color: 0xfff4d0, r: 90 },
    { kind: 'shop', b: 'barber', x: 38, y: 4.7, color: 0xd0fff0, r: 60 }, { kind: 'shop', b: 'barber', x: 41.6, y: 4.7, color: 0xd0fff0, r: 55 },
    { kind: 'neon', b: 'barber', x: 39.5, y: 4.5, z: 34, color: 0xff6070, r: 40, glow: 0.8 },
    { kind: 'shop', b: 'office', x: 46, y: 4.7, color: 0xffe8c0, r: 45 },
    { kind: 'shop', b: 'pharmacy', x: 52, y: 4.7, color: 0xe0ffe8, r: 75 }, { kind: 'shop', b: 'pharmacy', x: 60, y: 4.7, color: 0xffd0e0, r: 80 },
    { kind: 'neon', b: 'pharmacy', x: 56, y: 4.4, z: 40, color: 0xff5aa8, r: 80, glow: 0.9, refl: 1 },
    { kind: 'shop', b: 'books', x: 65, y: 4.7, color: 0xffe0a0, r: 55 }, { kind: 'shop', b: 'books', x: 68.4, y: 4.7, color: 0xffe0a0, r: 50 },
    { kind: 'always', x: 18.5, y: 3.6, z: 50, color: 0xffd890, r: 34, glow: 0.4 },
    { kind: 'lamp', x: 70.4, y: 4.6, z: 40, color: 0xffe0a0, r: 46, glow: 0.7 }, { kind: 'lamp', x: 73.6, y: 4.6, z: 40, color: 0xffe0a0, r: 46, glow: 0.7 },
    { kind: 'night', x: 23.5, y: 12.5, z: 46, color: 0xfff0c0, r: 44, glow: 0.5 },
    ...[7, 9, 11].map(y => ({ kind: 'blink', x: 0.5, y: y + 0.6, z: 20, color: 0xff9020, r: 26, glow: 0.6 })),
    { kind: 'blink', x: 1.6, y: 14.6, z: 46, color: 0xff9020, r: 30, glow: 0.6 },
  ],
  interact: [
    { id: 'barrierOeste', x: 1.2, y: 9.5, r: 1.2, label: 'Calle cortada' },
    { id: 'rte9', x: 1.5, y: 13.6, r: 1.2, label: 'Leer la señal' },
    { id: 'thriftDoor', x: 3.5, y: 4.3, r: 0.6, label: 'Twice Nice' },
    { id: 'laundryDoor', x: 12.5, y: 4.3, r: 0.6, label: 'Lavandería' },
    { id: 'laundryWin', x: 10, y: 4.3, r: 0.9, label: 'Mirar las lavadoras' },
    { id: 'alleyOeste', x: 18.5, y: 4.3, r: 0.9, label: 'Callejón' },
    { id: 'carts', x: 22.5, y: 4.6, r: 1.0, label: 'Carritos' },
    { id: 'marketDoor', x: 27.5, y: 4.3, r: 0.6, label: 'Pioneer Foods' },
    { id: 'marketWin', x: 31.5, y: 4.3, r: 0.9, label: 'Mirar las ofertas' },
    { id: 'barberPole', x: 39.5, y: 4.6, r: 0.7, label: 'Poste de barbero' },
    { id: 'barberDoor', x: 40.5, y: 4.3, r: 0.6, label: "Sal's Barber" },
    { id: 'officeDoor', x: 45.5, y: 4.3, r: 0.6, label: 'Kessler Insurance' },
    { id: 'gumball', x: 52.5, y: 4.6, r: 0.8, label: 'Máquina de chicles' },
    { id: 'pharmacyDoor', x: 56.5, y: 4.3, r: 0.6, label: "Pruitt's Drugs" },
    { id: 'sodaWin', x: 60, y: 4.3, r: 0.9, label: 'Mirar el bar de sodas' },
    { id: 'booksDoor', x: 66.5, y: 4.3, r: 0.6, label: 'Page Turner' },
    { id: 'elmGate', x: 72, y: 4.3, r: 1.2, label: 'Elm Street' },
    { id: 'bankDoor', x: 76.5, y: 4.3, r: 0.6, label: 'Cascade Savings' },
    { id: 'oPhone', x: 23.5, y: 12.6, r: 1.0, label: 'Teléfono público' },
  ],
  music: { day: 'streetDay', night: 'streetNight' },
};
