// ===== Escuela del condado: fachada y parada del autobús =====
// Al final de School Road (se entra desde la boca de School Road, en la Calle Mayor centro).
// Al fondo, de oeste a este: gimnasio, edificio principal (aulas, campanario), cafetería y el campo de béisbol,
// con un tramo de los Trece Arcos detrás («el puente»: prohibido subir). Delante, el bucle del autobús y el césped.
// Abierta siempre; pasillos, aulas y gimnasio llegan más adelante.
const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

// bucle del autobús
add('schoolbus', 6, 8, { id: 'bus', fw: 4 });
add('busstop', 12, 10, { id: 'busStop' });
add('car', 31, 7, { color: '#8a3a2a', model: 'wagon' }); add('car', 37, 7, { color: '#d8d0c0', model: 'hatch' });
// acera de la escuela
add('bikerack', 33, 5, { id: 'bikes' });
add('planter', 15, 5); add('planter', 23, 5); add('planter', 29, 5); add('planter', 39, 5);
add('trash', 12, 5); add('trash', 41, 5); add('newsbox', 46, 5);
add('notices', 19, 5, { id: 'schoolBoard' });
// acera delantera y césped
add('bench', 17, 10); add('bench', 36, 10); add('trash', 22, 10); add('trash', 32, 10);
add('flagpole', 21, 12, { id: 'schoolFlag' });
add('schoolsign', 31, 12, { id: 'schoolSign' });
[[3, 13, 401], [9, 15, 402], [15, 13, 403], [37, 14, 404], [42, 12, 405], [44, 15, 406]].forEach(([x, y, seed], i) => add('tree', x, y, { seed, blossom: i % 2 === 1, fade: true }));
add('shrub', 19, 14, { w: 8, h: 7, flower: '#ffe23c' }); add('shrub', 34, 15, { w: 8, h: 8 });
// farolas
const BACK_LAMPS = [9, 21, 35], FRONT_LAMPS = [4, 14, 24, 30, 40];
BACK_LAMPS.forEach(x => add('lamp', x, 5, { id: 'sLamp' + x }));
FRONT_LAMPS.forEach(x => add('lamp', x, 10, { flip: true, id: 'sLampF' + x }));
// campo de béisbol
add('backstop', 52, 14, { id: 'backstop' });
add('bleachers', 48, 15, { id: 'bleachers', fw: 3 });
add('floodlight', 48, 5, { id: 'flood1' }); add('floodlight', 58, 6, { id: 'flood2' });
add('bench', 56, 15);
// límites: setos (hueco de School Road en x 25–28) y laterales
for (let x = 0; x < 60; x++) if (x < 25 || x > 28) add('hedge', x, 16);
for (let y = 4; y < 16; y++) { add('hedge', 0, y); add('hedge', 59, y); }

export const ESCUELA = {
  id: 'escuela', name: 'Escuela', w: 60, h: 18, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 70, y1: 28 },
  cam: { top: -130, margen: 10 },
  groundAt(x, y) {
    if (y >= 17) return 'grass';
    if (x >= 47) return y < 4 ? 'grass' : 'field';
    if (y < 6) return 'sidewalk';
    if (y < 10) return 'road';
    if (y < 11) return 'sidewalk';
    if (x >= 25 && x < 29) return 'road';
    return 'grass';
  },
  groundDeco: {
    roadY: [6, 10], curbs: [6], curbsTop: [10],
    ao: (fx, fy) => (fy >= 3.9 && fy < 4.4 ? (4.4 - fy) * 0.9 : 0),
    decals: [{ k: 'drain', x: 18.5, y: 5.98 }, { k: 'drain', x: 38.5, y: 5.98 }, { k: 'manhole', x: 26.5, y: 13.5 }, { k: 'stain', x: 8, y: 8.6, r: 0.6 }, { k: 'stain', x: 22, y: 7.8, r: 0.4 }],
  },
  buildings: [
    { id: 'gym', facade: 'gym', x0: 1, x1: 14, D: 4, H: 84, wall: 'brick', color: '#b8865a', trim: '#6a4a30', roof: '#4a4650', seed: 301, door: 7, openFrom: 7, openUntil: 21 },
    { id: 'school', facade: 'school', roofExtra: 'school', extraTop: 100, x0: 14, x1: 40, D: 4, H: 92, wall: 'brick', color: '#a85a48', trim: '#efe6d0', roof: '#4a4048', seed: 311, door: 26, openFrom: 7, openUntil: 17 },
    { id: 'cafeteria', x0: 40, x1: 47, D: 4, H: 60, wall: 'brick', color: '#a85a48', trim: '#efe6d0', roof: '#4a4650', seed: 321,
      sign: { text: 'CAFETERIA', fg: '#6a2a20', bg: '#efe6d0' }, door: 43, shop: 'none', doorColor: '#2a5a3a', openFrom: 7, openUntil: 15, litChance: 0.3 },
    { id: 'arcos', gap: 'arcos', x0: 47, x1: 60, D: 4, H: 150, seed: 331 },
  ],
  props,
  bounds: { x0: 1, y0: 4, x1: 59, y1: 17 },
  exit: { y: 16.4, x0: 24.6, x1: 28.4, to: 'street', tx: 64, ty: 4.9, dir: 'S', label: 'School Road' },
  points: {
    gymDoor: [7.5, 4.35], schoolDoor: [26.5, 4.35], cafeDoor: [43.5, 4.35],
    fromStreet: [26.5, 15.6], start: [26.5, 15.6],
    edgeL1: [1.4, 5.2], edgeS: [26.5, 16.6], edgeR1: [58.6, 9.0],
    conserje1: [20.4, 5.2], conserje2: [30.6, 5.4], conserje3: [37.2, 5.0], conserje4: [11.2, 5.3],
    coachSpot: [49.6, 11.8], batter: [53.0, 13.4], fielder: [55.6, 10.4], fielder2: [51.0, 10.2],
  },
  wander: [[5, 5.4], [16, 5.6], [27, 5.5], [38, 5.4], [8, 10.6], [20, 10.7], [34, 10.6], [44, 10.6], [26.5, 13.5], [50, 8], [56, 8.5]],
  shelter: [[4, 4.4], [10, 4.4], [25, 4.6], [28, 4.6], [42, 4.4], [45, 4.4]],
  patrol: [[26.5, 15], [26.5, 11], [12, 10.6], [3, 5.6], [26.5, 5.4], [45, 5.6], [52, 9], [26.5, 15]],
  edges: ['edgeL1', 'edgeS'],
  pedDoors: [{ id: 'schoolDoor', until: 17 }, { id: 'gymDoor', until: 21 }],
  lights: [
    ...BACK_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 6.0, z: 58, color: 0xffd394, r: 110, glow: 1, refl: 1, id: 'sLamp' + x })),
    ...FRONT_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 10.0, z: 58, color: 0xffd394, r: 100, glow: 1, refl: 1, flicker: x === 40 ? 0.3 : 0, id: 'sLampF' + x })),
    { kind: 'shop', b: 'gym', x: 7.5, y: 4.6, color: 0xdff0ff, r: 60 },
    { kind: 'shop', b: 'school', x: 26.5, y: 4.6, color: 0xffe6a8, r: 60 },
    { kind: 'night', x: 26.5, y: 4.4, z: 30, color: 0xfff0c0, r: 44, glow: 0.6 },
    { kind: 'night', x: 48.5, y: 5.6, z: 100, color: 0xf0f4ff, r: 150, glow: 0.8, flicker: 0.4, id: 'flood1' },
    { kind: 'night', x: 58.5, y: 6.6, z: 100, color: 0xf0f4ff, r: 150, glow: 0.8, id: 'flood2' },
    { kind: 'night', x: 31.5, y: 12.6, z: 22, color: 0xfffbe8, r: 30, glow: 0.4 },
  ],
  // escuela (7-17 h) y gimnasio (7-21 h); si está cerrado, INTERACT[id] dice la frase
  doors: [
    { id: 'gymDoor', x: 7.5, y: 4.3, r: 0.7, to: 'gimnasio', tx: 7.5, ty: 8.9, dir: 'N', label: 'Entrar en el gimnasio', shop: 'gym' },
    { id: 'schoolDoor', x: 26.5, y: 4.3, r: 0.7, to: 'escuelaPasillo', tx: 8.5, ty: 7.9, dir: 'N', label: 'Entrar en la escuela', shop: 'school' },
  ],
  interact: [
    { id: 'classWin', x: 17.5, y: 4.3, r: 1.2, label: 'Ventanas del aula' },
    { id: 'schoolBoard', x: 19.5, y: 5.6, r: 1.0, label: 'Tablón del colegio' },
    { id: 'bikes', x: 33.5, y: 5.6, r: 1.0, label: 'Aparcabicis' },
    { id: 'cafeDoor', x: 43.5, y: 4.3, r: 0.8, label: 'Cafetería' },
    { id: 'bus', x: 8, y: 9.6, r: 1.6, label: 'Autobús escolar' },
    { id: 'busStop', x: 12.5, y: 10.6, r: 0.9, label: 'Parada del autobús' },
    { id: 'schoolFlag', x: 21.5, y: 12.6, r: 0.9, label: 'Bandera' },
    { id: 'schoolSign', x: 31.5, y: 12.8, r: 1.1, label: 'Letrero' },
    { id: 'arcos', x: 53.5, y: 4.4, r: 3.2, label: 'Los arcos', pri: 0.4 },
    { id: 'backstop', x: 52.5, y: 14.4, r: 1.2, label: 'Backstop' },
    { id: 'bleachers', x: 49.5, y: 15.6, r: 1.4, label: 'Gradas' },
  ],
  music: { day: 'streetDay', night: 'streetNight' },
};
