// ===== Calle Mayor · este: El Arco =====
// Mismo formato que STREET (50 × 18). Entre la Calle Mayor centro (oeste) y la explanada del museo (este).
// Uno de los Trece Arcos del acueducto cruza la calle por encima (x 17..29): el arco del fondo con la escalera
// de mantenimiento (Kevin) y su pareja delantera, que se transparenta al pasar por debajo.
// Tiendas: reparación de teles (con el escaparate de televisores), casa de empeños y el bar The Spillway.
// La calzada está cortada en los dos extremos; el canal abierto corre por la acera sur.
const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

const BACK_LAMPS = [3, 12, 32, 42], FRONT_LAMPS = [7, 38];
BACK_LAMPS.forEach(x => add('lamp', x, 6, { id: 'eLamp' + x }));
FRONT_LAMPS.forEach(x => add('lamp', x, 13, { flip: true, id: 'eLampF' + x }));
// tienda de teles: escaparate en la acera
add('tvEscaparate', 6, 4, { id: 'tvs', cartel: true }); add('tvEscaparate', 7, 4);
// casa de empeños y bar
add('aboard', 15, 4, { lines: ['BUY', 'SELL', 'LOAN'], accent: '#ffd060' });
add('aboard', 36, 4, { lines: ['BEER', 'POOL', 'TV'], accent: '#80e0ff' });
add('trash', 10, 6); add('trash', 30, 6); add('newsbox', 31, 6); add('hydrant', 13, 12); add('trash', 33, 12);
add('bench', 44, 6); add('planter', 38, 5);
add('aboard', 46, 4, { lines: ['FAIR', 'SAT5', '>>>'], accent: '#ffe15a', id: 'museoSign' });
// coches aparcados (la calle está cortada: no pasa tráfico)
add('car', 3, 7, { color: '#8a6a3a', model: 'wagon' }); add('car', 34, 7, { color: '#2a2a32', model: 'muscle' });
add('car', 41, 11, { color: '#c8c0a8', model: 'pickup' });
// vallas en los dos extremos de la calzada
for (let y = 7; y <= 11; y++) { add('barrier', 0, y); add('barrier', 49, y); }
// orilla del canal (acera sur) y la pareja delantera del Arco, con las pilas dentro del canal
for (let x = 0; x < 50; x++) add('lowwall', x, 14, { color: '#8a8070', block: false });
add('arcoFrente', 17, 16, { block: false, fade: true, fadeTo: 0.22, fadeReach: 7, fadeCx: 6, fadeDepth: 14 });

export const MAYOR_ESTE = {
  id: 'mayorEste', name: 'Calle Mayor · este', w: 50, h: 18, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 60, y1: 28 },
  cam: { top: -200, margen: 8 },
  groundAt(x, y) { if (y < 7) return 'sidewalk'; if (y < 12) return 'road'; if (y < 14) return 'sidewalk'; if (y < 15) return 'canaledge'; return 'canal'; },
  groundDeco: {
    lanes: 9.5, roadY: [7, 12], curbs: [7], curbsTop: [12],
    ao: (fx, fy) => (fy >= 3.9 && fy < 4.4 ? (4.4 - fy) * 0.9 : 0),
    decals: [{ k: 'manhole', x: 23.5, y: 9.4 }, { k: 'drain', x: 9.5, y: 6.98 }, { k: 'drain', x: 39.5, y: 6.98 }, { k: 'stain', x: 26, y: 10.2, r: 0.5 }, { k: 'stain', x: 12, y: 8.6, r: 0.4 }],
  },
  buildings: [
    { id: 'tvshop', x0: 0, x1: 9, D: 4, H: 78, wall: 'brick', color: '#6a5a8a', trim: '#e8dcc0', roof: '#44424c', seed: 711,
      sign: { text: 'ACE TV & RADIO', fg: '#ffe15a', bg: '#1a1a2a' }, door: 3, shop: 'tvshop', doorColor: '#2a2a3a',
      awning: { a0: 0.5, a1: 8.5, c1: '#3a6ab0', c2: '#f0ead8' }, openFrom: 9, openUntil: 18, litChance: 0.4 },
    { id: 'pawn', x0: 9, x1: 17, D: 4, H: 72, wall: 'stucco', color: '#c8b088', trim: '#5a3a20', roof: '#4a4650', seed: 721,
      sign: { text: 'PAWN & LOAN', fg: '#1a1a1a', bg: '#e8c040' }, door: 13, shop: 'pawn', doorColor: '#5a3a20', openFrom: 10, openUntil: 19, litChance: 0.3 },
    { id: 'arco', gap: 'arcoMayor', x0: 17, x1: 29, D: 4, H: 176, seed: 731 },
    { id: 'spillway', x0: 29, x1: 38, D: 4, H: 74, wall: 'brick', color: '#5a3a2a', trim: '#c8a060', roof: '#3a3440', seed: 741,
      sign: { text: 'THE SPILLWAY', fg: '#40e0ff', bg: '#0a1420', neon: true }, door: 33, shop: 'spillway', doorColor: '#2a1a10', openFrom: 16, openUntil: 24, litChance: 0.5 },
    { id: 'bosqueE', gap: 'feriaBosque', x0: 38, x1: 50, D: 4, H: 150, seed: 751 },
  ],
  props,
  bounds: { x0: 1, y0: 4, x1: 49, y1: 14 },
  doors: [{ id: 'tvDoor', x: 3.5, y: 4.3, r: 0.6, to: 'tvshop', tx: 7.0, ty: 6.9, dir: 'N', label: 'Entrar en ACE TV & Radio', shop: 'tvshop' },
    { id: 'pawnDoor', x: 13.5, y: 4.3, r: 0.6, to: 'pawn', tx: 7.0, ty: 6.9, dir: 'N', label: 'Entrar en Pawn & Loan', shop: 'pawn' },
    { id: 'spillwayDoor', x: 33.5, y: 4.3, r: 0.6, to: 'spillway', tx: 7.0, ty: 6.9, dir: 'N', label: 'Entrar en The Spillway', shop: 'spillwayMenores' }],
  sideExits: { left: { to: 'street', tx: 78.2, ty: 5.2, dir: 'W' }, right: { to: 'feria', tx: 1.6, ty: 5.4, dir: 'E' } },
  points: {
    tvDoor: [3.5, 4.35], pawnDoor: [13.5, 4.35], spillwayDoor: [33.5, 4.35],
    edgeL1: [1.4, 5.3], edgeR1: [48.6, 5.3], edgeL2: [1.4, 12.7], edgeR2: [48.6, 12.7], start: [1.6, 5.4],
    nellTv: [6.6, 4.95], lyleBanco: [44.5, 6.66], dekeFuma: [35.3, 5.05], dekeFuma2: [32.0, 5.2],
  },
  wander: [[5, 5.6], [12, 5.5], [21, 5.8], [27, 5.4], [35, 5.6], [44, 5.8], [8, 12.7], [20, 12.8], [30, 12.6], [43, 12.7]],
  shelter: [[1.6, 4.4], [5.6, 4.4], [7.6, 4.4], [10.5, 4.4], [15.5, 4.4], [30.5, 4.4], [36.5, 4.4]],
  patrol: [[2, 5.5], [12, 5.6], [23, 5.8], [35, 5.5], [47, 5.5], [47, 12.6], [35, 12.8], [23, 12.6], [12, 12.7], [2, 12.6]],
  edges: ['edgeL1', 'edgeR1', 'edgeL2', 'edgeR2'],
  pedDoors: [{ id: 'tvDoor', until: 18 }, { id: 'pawnDoor', until: 19 }, { id: 'spillwayDoor' }],
  pedMax: 7, // calle concurrida: más peatones de día

  lights: [
    ...BACK_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 7.0, z: 58, color: 0xffd394, r: 120, glow: 1, refl: 1, flicker: x === 32 ? 0.3 : 0, id: 'eLamp' + x })),
    ...FRONT_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 13.0, z: 58, color: 0xffd394, r: 110, glow: 1, refl: 1, id: 'eLampF' + x })),
    { kind: 'shop', b: 'tvshop', x: 2, y: 4.7, color: 0xc8d8ff, r: 60 }, { kind: 'shop', b: 'tvshop', x: 7, y: 4.7, color: 0xc8d8ff, r: 60 },
    { kind: 'always', x: 7.0, y: 4.9, z: 16, color: 0xb0c8ff, r: 40, glow: 0.6, id: 'tvs' },     // las teles del escaparate no se apagan nunca
    { kind: 'shop', b: 'pawn', x: 12, y: 4.7, color: 0xffe0a0, r: 55 },
    { kind: 'shop', b: 'spillway', x: 31, y: 4.7, color: 0xffb070, r: 65 }, { kind: 'shop', b: 'spillway', x: 36, y: 4.7, color: 0xffb070, r: 65 },
    { kind: 'neon', b: 'spillway', x: 33.5, y: 4.4, z: 42, color: 0x40e0ff, r: 70, glow: 0.8, refl: 1 },
    ...[8, 10].map(y => ({ kind: 'blink', x: 0.5, y: y + 0.6, z: 20, color: 0xff9020, r: 26, glow: 0.6 })),
    ...[8, 10].map(y => ({ kind: 'blink', x: 49.5, y: y + 0.6, z: 20, color: 0xff9020, r: 26, glow: 0.6 })),
  ],
  interact: [
    { id: 'tvs', x: 7, y: 5.0, r: 1.2, label: 'Escaparate de teles' },
    { id: 'pawnWindow', x: 11, y: 4.4, r: 0.9, label: 'Escaparate de la casa de empeños' },
    { id: 'arcoEscalera', x: 18.0, y: 4.3, r: 0.9, label: 'Escalera del Arco' },
    { id: 'arcoPlaca', x: 23.0, y: 4.3, r: 1.4, label: 'Mirar el Arco', pri: 0.3 },
    { id: 'arcoCalle', x: 26.5, y: 4.3, r: 0.9, label: 'Calle del norte' },
    { id: 'canalE', x: 23, y: 13.6, r: 2.0, label: 'Canal', pri: 0.4 },
    { id: 'barrierE', x: 1.3, y: 9.5, r: 1.2, label: 'Calle cortada' },
    { id: 'barrierE2', x: 48.7, y: 9.5, r: 1.2, label: 'Calle cortada' },
    { id: 'museoSign', x: 46.5, y: 5.0, r: 0.9, label: 'Cartel' },
  ],
  music: { day: 'streetDay', night: 'streetNight' },
};
