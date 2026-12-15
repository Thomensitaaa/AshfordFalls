// ===== Plaza del Condado =====
// Al norte de la Calle Mayor (se entra por el arco de la plaza, en el extremo este de la calle).
// Al fondo, de oeste a este: biblioteca municipal (1935), juzgado del condado con la torre del reloj
// y la Oficina del Sheriff con su garaje. En medio, la fuente seca del acueducto y la estatua de Elias Dalton.
// Abierta siempre; los interiores de biblioteca y comisaría llegan más adelante.
const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

// fuente (huella 5 × 3: x 27–31, y 10–12) y estatua
add('fountain', 29, 12, { id: 'fountain', fw: 5, fd: 3, bx: -2 });
add('statue', 13, 10, { id: 'statue' });
add('pigeons', 25, 10, { block: false, deco: true }); add('pigeons', 15, 11, { block: false, deco: true });
// farolas: fila del fondo (acera de los edificios) y corona alrededor de la fuente
const BACK_LAMPS = [2, 20, 39, 56], RING_LAMPS = [[22, 8], [37, 8], [22, 14], [37, 14]];
BACK_LAMPS.forEach(x => add('lamp', x, 6, { id: 'pLamp' + x }));
RING_LAMPS.forEach(([x, y]) => add('lamp', x, y, { flip: y > 10, id: 'pLampR' + x + '_' + y }));
add('lamp', 8, 14, { flip: true, id: 'pLampF8' }); add('lamp', 51, 14, { flip: true, id: 'pLampF51' });
// bancos mirando a la fuente
add('bench', 24, 9); add('bench', 34, 9); add('bench', 24, 14); add('bench', 34, 14); add('bench', 10, 12); add('bench', 47, 12);
// árboles en los huecos entre edificios y en los parterres de las esquinas
[[19, 3, 301], [20, 3, 302], [38, 3, 303], [39, 3, 304]].forEach(([x, y, seed]) => add('tree', x, y, { seed, deco: true }));
[[2, 9, 311], [5, 15, 312], [16, 15, 313], [43, 15, 314], [54, 15, 315], [57, 10, 316], [17, 8, 317], [42, 8, 318]].forEach(([x, y, seed], i) => add('tree', x, y, { seed, blossom: i % 3 === 0, fade: true }));
add('planter', 4, 6); add('planter', 18, 6); add('planter', 23, 6); add('planter', 36, 6);
// mobiliario
add('notices', 7, 6, { id: 'notices' });
add('flagpole', 40, 6, { id: 'flag' });
add('trash', 15, 6); add('trash', 26, 15); add('trash', 33, 15); add('trash', 44, 6);
add('newsbox', 9, 6); add('mailbox', 41, 7); add('phone', 49, 7, { id: 'pPhone' });
add('hydrant', 53, 7);
// aparcamiento de la comisaría (patrulla del sheriff y el coche del ayudante)
add('car', 54, 5, { color: '#1c1f2a', model: 'police', id: 'sheriffCar' });
add('car', 54, 8, { color: '#6a5a40', model: 'pickup' });
// entrada desde la Calle Mayor: pilares y seto; hueco en x 26–33
add('pillar', 25, 16, { id: 'pillarL' }); add('pillar', 34, 16, { id: 'pillarR' });
for (let x = 0; x < 60; x++) if (x < 25 || x > 34) add('hedge', x, 16);
[4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].forEach(y => { add('hedge', 0, y); add('hedge', 59, y); });
// sin árboles delante del seto: taparían la entrada desde la Calle Mayor

export const PLAZA = {
  id: 'plaza', name: 'Plaza del Condado', w: 60, h: 18, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 70, y1: 28 },
  cam: { top: -205, margen: 8 },                       // la torre del reloj es alta: desde la acera de atrás la cámara sube todo lo que puede
  groundAt(x, y) {
    if (y >= 17) return 'grass';
    if (y < 4) return (x >= 19 && x < 21) || (x >= 38 && x < 40) || x < 3 || x >= 54 ? 'grass' : 'sidewalk';
    if (x >= 54 && y < 10) return 'asphalt';
    if (y < 6) return 'sidewalk';
    if (y >= 13 && (x < 9 || x > 50) || (x < 2 || x > 57)) return 'grass';
    return 'plaza';
  },
  groundDeco: {
    ao: (fx, fy) => (fy >= 3.9 && fy < 4.4 ? (4.4 - fy) * 0.9 : 0),
    decals: [{ k: 'drain', x: 20.5, y: 6.98 }, { k: 'drain', x: 39.5, y: 6.98 }, { k: 'stain', x: 56, y: 7.2, r: 0.5 }, { k: 'manhole', x: 46.5, y: 10.5 }],
  },
  buildings: [
    { id: 'library', facade: 'library', x0: 3, x1: 19, D: 4, H: 96, wall: 'brick', color: '#9a4a38', trim: '#d8ccb0', roof: '#4a4048', seed: 211, door: 11, openFrom: 9, openUntil: 20 },
    { id: 'courthouse', facade: 'courthouse', roofExtra: 'courthouse', extraTop: 170, x0: 21, x1: 38, D: 4, H: 104, wall: 'stucco', color: '#d8ccb0', trim: '#efe6d0', roof: '#5a6a60', seed: 223, door: 29, openFrom: 9, openUntil: 17 },
    { id: 'sheriff', facade: 'sheriff', x0: 40, x1: 54, D: 4, H: 80, wall: 'brick', color: '#b89a70', trim: '#6a5a48', roof: '#44424c', seed: 233, door: 45 },
  ],
  props,
  bounds: { x0: 1, y0: 4, x1: 59, y1: 17 },
  exit: { y: 16.4, x0: 25.6, x1: 34.4, to: 'street', tx: 76.5, ty: 4.9, dir: 'S', label: 'Calle Mayor' },
  points: {
    libraryDoor: [11.5, 4.35], courtDoor: [29.5, 4.35], sheriffDoor: [45.5, 4.35],
    fromStreet: [29.5, 15.6], start: [29.5, 15.6],
    edgeL1: [1.4, 6.2], edgeR1: [58.6, 11.0], edgeS: [29.5, 16.6],
    bibSpot: [12.6, 5.0], bibSpot2: [9.6, 5.4], bibSpot3: [15.4, 5.2],
    deputySpot: [47.2, 5.0], deputySpot2: [50.6, 6.0],
    fitchSeat: [24.5, 9.66], pigeons: [25.4, 10.2],
  },
  wander: [[6, 7.5], [14, 8.5], [20, 11], [26, 13.4], [33, 13.5], [39, 11], [45, 9], [50, 7.5], [12, 14.4], [47, 14.4], [29.5, 8.4], [29.5, 14.2]],
  shelter: [[8, 4.4], [14, 4.4], [24, 4.6], [27, 4.6], [32, 4.6], [35, 4.6], [43, 4.4], [49, 4.4]],
  patrol: [[29.5, 15], [22, 12], [14, 8], [29.5, 7.6], [45, 7], [40, 12], [29.5, 15]],
  edges: ['edgeL1', 'edgeR1', 'edgeS'],
  pedDoors: [{ id: 'libraryDoor', until: 20 }, { id: 'courtDoor', until: 17 }, { id: 'sheriffDoor' }],
  lights: [
    ...BACK_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 7.0, z: 58, color: 0xffd394, r: 110, glow: 1, refl: 1, id: 'pLamp' + x })),
    ...RING_LAMPS.map(([x, y]) => ({ kind: 'lamp', x: x + 0.5, y: y + 1, z: 58, color: 0xffd394, r: 110, glow: 1, refl: 1, flicker: x === 37 && y === 14 ? 0.3 : 0, id: 'pLampR' + x + '_' + y })),
    { kind: 'lamp', x: 8.5, y: 15, z: 58, color: 0xffd394, r: 100, glow: 1, refl: 1, id: 'pLampF8' }, { kind: 'lamp', x: 51.5, y: 15, z: 58, color: 0xffd394, r: 100, glow: 1, refl: 1, id: 'pLampF51' },
    { kind: 'shop', b: 'library', x: 6, y: 4.6, color: 0xffd890, r: 60 }, { kind: 'shop', b: 'library', x: 16, y: 4.6, color: 0xffd890, r: 60 },
    { kind: 'night', x: 7.2, y: 4.4, z: 34, color: 0xfff0c0, r: 40, glow: 0.6 }, { kind: 'night', x: 15.6, y: 4.4, z: 34, color: 0xfff0c0, r: 40, glow: 0.6 },
    { kind: 'shop', b: 'courthouse', x: 29.5, y: 4.6, color: 0xffe8b0, r: 70 },
    { kind: 'night', x: 29.5, y: 1.4, z: 175, color: 0xfff2c8, r: 60, glow: 0.8 },           // esfera del reloj iluminada
    { kind: 'always', x: 44.4, y: 4.4, z: 24, color: 0x6a9aff, r: 46, glow: 0.8, refl: 1 }, { kind: 'always', x: 46.4, y: 4.4, z: 24, color: 0x6a9aff, r: 46, glow: 0.8, refl: 1 },
    { kind: 'night', x: 45.5, y: 4.6, color: 0xc8e0ff, r: 50 },
    { kind: 'night', x: 25.5, y: 16.2, z: 40, color: 0xffe6a0, r: 40, glow: 0.6 }, { kind: 'night', x: 34.5, y: 16.2, z: 40, color: 0xffe6a0, r: 40, glow: 0.6 },
    { kind: 'night', x: 49.5, y: 7.5, z: 46, color: 0xfff0c0, r: 40, glow: 0.5 },
  ],
  // biblioteca (9-20 h), juzgado (9-17 h) y comisaría (siempre abierta); si está cerrada, INTERACT[id] dice la frase
  doors: [
    { id: 'libraryDoor', x: 11.5, y: 4.3, r: 0.7, to: 'biblioteca', tx: 10.5, ty: 8.9, dir: 'N', label: 'Entrar en la biblioteca', shop: 'library' },
    { id: 'courtDoor', x: 29.5, y: 4.3, r: 0.7, to: 'juzgado', tx: 7.5, ty: 8.9, dir: 'N', label: 'Entrar en el juzgado', shop: 'courthouse' },
    { id: 'sheriffDoor', x: 45.5, y: 4.3, r: 0.7, to: 'comisaria', tx: 9.0, ty: 8.9, dir: 'N', label: 'Entrar en la Oficina del Sheriff' },
  ],
  interact: [
    { id: 'notices', x: 7.5, y: 6.6, r: 1.0, label: 'Tablón de anuncios' },
    { id: 'statue', x: 13.5, y: 10.9, r: 1.2, label: 'Estatua de Elias Dalton' },
    { id: 'courtClock', x: 29.5, y: 5.0, r: 2.4, label: 'Mirar el reloj', pri: 0.6 },
    { id: 'fountain', x: 29.5, y: 12.9, r: 1.4, label: 'Fuente seca' },
    { id: 'fountainBack', x: 29.5, y: 9.2, r: 1.3, label: 'Fuente seca' },
    { id: 'flag', x: 40.5, y: 6.6, r: 0.9, label: 'Bandera' },
    { id: 'garage', x: 52, y: 4.3, r: 1.2, label: 'Garaje' },
    { id: 'sheriffCar', x: 55.5, y: 6.2, r: 1.2, label: 'Coche del sheriff' },
    { id: 'pPhone', x: 49.5, y: 7.6, r: 1.0, label: 'Teléfono público' },
    { id: 'pigeons', x: 25.4, y: 10.4, r: 1.0, label: 'Palomas' },
  ],
  music: { day: 'streetDay', night: 'streetNight' },
};
