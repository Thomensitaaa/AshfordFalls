// ===== Definición de escenarios (datos) =====
// Un escenario = suelo por tiles + edificios modulares + objetos independientes
// + puntos de navegación para NPC + luces + puntos de interacción + puertas.
import { pixelText, rect, shade, mkCanvas, hash2, rng } from '../util.js';
import { moviePoster } from '../art/props.js';

// ------------------------------------------------------------------ CALLE PRINCIPAL
const streetProps = [];
const add = (kind, x, y, p = {}) => streetProps.push({ kind, x, y, ...p });
const BACK_LAMPS = [3, 11, 19, 27, 35, 44, 52, 61, 75], FRONT_LAMPS = [7, 23, 31, 40, 48, 56, 64, 72];
BACK_LAMPS.forEach(x => add('lamp', x, 6, { poster: x === 11, id: 'lamp' + x }));
FRONT_LAMPS.forEach(x => add('lamp', x, 13, { flip: true, id: 'lampF' + x }));
[7, 15, 31].forEach((x, i) => add('tree', x, 6, { seed: 10 + i, blossom: i === 1 }));
add('mailbox', 13, 6); add('newsbox', 9, 6); add('trash', 22, 6); add('trash', 34, 6); add('bench', 17, 6);
add('table', 21, 5); add('table', 25, 5); add('planter', 2, 4); add('planter', 38, 4);
add('phone', 14, 12, { id: 'phone' }); add('hydrant', 27, 12); add('trash', 19, 12);
add('board', 20, 14);
// Día 3 (sábado, Feria del Cometa): guirnalda de banderines sobre el parquecillo y un cartel de DESAPARECIDO si Tommy no volvió
for (let x = 21; x <= 25; x++) add('guirnalda', x, 13, { end: x === 25, block: false, deco: true, visibleIf: g => g.clock.day >= 3 });
add('cartelDesap', 14, 12, { a: 0.75, b: 0.4, z: 20, block: false, deco: true, visibleIf: g => g.clock.day >= 3 && ['perdido', 'perdidoInfo'].includes(g.st.flags.d2Final) });
[10, 16, 26].forEach(x => add('bench', x, 14));
[4, 13, 22, 30, 36, 44, 52, 60, 68, 75].forEach((x, i) => add('tree', x, 15, { seed: 20 + i, blossom: i % 2 === 0, fade: true }));
[42, 57].forEach((x, i) => add('tree', x, 6, { seed: 40 + i, blossom: i === 1 }));
add('mailbox', 70, 6); add('newsbox', 47, 6); add('bench', 55, 6); add('trash', 50, 6); add('trash', 63, 6); add('planter', 66, 5); add('planter', 72, 5);
add('phone', 50, 12, { id: 'phone2' }); add('hydrant', 61, 12); add('trash', 46, 12); [43, 59, 70].forEach(x => add('bench', x, 14)); add('planter', 66, 15);
add('planter', 18, 15);
for (let x = 0; x < 80; x++) add('hedge', x, 17);
// cuadro eléctrico de la calle, en la boca del callejón entre el arcade y el cine (data/cuadro.js)
add('cuadroCalle', 40, 4);
// socavón de las obras en la calzada, frente al arcade: tablones y vallas (baja al colector)
add('socavon', 37, 9, { fw: 2 }); add('barrier', 36, 8); add('barrier', 39, 8); add('barrier', 36, 10, { block: false }); add('barrier', 39, 10, { block: false });
for (let y = 7; y <= 11; y++) add('barrier', 79, y);   // el lado oeste enlaza con la Calle Mayor oeste
[12, 13, 14, 15, 16].forEach(y => add('hedge', 79, y));   // la acera norte (y 4–6) sigue hacia la Calle Mayor este (el Arco)
add('car', 3, 7, { color: '#3a6ab0', model: 'sedan' }); add('car', 16, 7, { color: '#e2d6b8', model: 'wagon', id: 'raycar' });
add('car', 29, 7, { color: '#b83a3a', model: 'hatch' }); add('car', 8, 11, { color: '#2f8a6a', model: 'pickup' }); add('car', 33, 11, { color: '#d8d0c0', model: 'sedan' });
add('car', 45, 7, { color: '#1c1f2a', model: 'police', id: 'copcar' }); add('car', 53, 7, { color: '#7a3a2a', model: 'muscle' }); add('car', 69, 7, { color: '#e8e0c8', model: 'van' });
add('car', 49, 11, { color: '#9aa0a8', model: 'sedan' }); add('car', 66, 11, { color: '#e8b820', model: 'taxi' }); add('car', 74, 11, { color: '#3a7a8a', model: 'hatch' });
// árboles decorativos fuera del área jugable
const rr = rng(99);
for (let x = -8; x < 88; x += 2 + Math.floor(rr() * 3)) for (const y of [19, 22, 25]) if (rr() > 0.3) add('tree', x + Math.floor(rr() * 2), y + Math.floor(rr() * 2), { seed: x * 7 + y, deco: true, blossom: rr() > 0.75 });

export const STREET = {
  id: 'street', name: 'Calle Mayor · centro', w: 80, h: 18, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 90, y1: 28 },
  groundAt(x, y) { if (y < 7) return 'sidewalk'; if (y < 12) return 'road'; if (y < 14) return 'sidewalk'; return 'grass'; },
  groundDeco: {
    lanes: 9.5, roadY: [7, 12], curbs: [7], curbsTop: [12],
    ao: (fx, fy) => (fy >= 3.9 && fy < 4.4 ? (4.4 - fy) * 0.9 : 0),
    decals: [
      { k: 'manhole', x: 12.5, y: 9.9 }, { k: 'manhole', x: 27.5, y: 8.6 },
      { k: 'drain', x: 6.5, y: 6.98 }, { k: 'drain', x: 24.5, y: 6.98 },
      { k: 'stain', x: 18, y: 8.3, r: 0.5 }, { k: 'manhole', x: 52.5, y: 9.9 }, { k: 'manhole', x: 71.5, y: 8.6 }, { k: 'drain', x: 46.5, y: 6.98 }, { k: 'drain', x: 64.5, y: 6.98 }, { k: 'stain', x: 58, y: 9.3, r: 0.45 }, { k: 'stain', x: 33, y: 10.4, r: 0.4 }, { k: 'stain', x: 6, y: 10, r: 0.35 },
    ],
  },
  buildings: [
    { id: 'hardware', x0: 0, x1: 10, D: 4, H: 76, wall: 'brick', color: '#9a4a3a', trim: '#e8dcc0', roof: '#4a4650', seed: 11, tank: true,
      sign: { text: 'GUS HARDWARE', fg: '#1a3a2a', bg: '#e8d890' }, door: 5, shop: 'hardware', doorColor: '#2e5a3a',
      awning: { a0: 1.5, a1: 8.5, c1: '#2e7d4f', c2: '#f0ead8' }, openUntil: 19, litChance: 0.4 },
    { id: 'video', x0: 10, x1: 19, D: 4, H: 84, wall: 'stucco', color: '#d6c39a', trim: '#5a2a5a', roof: '#544c5e', seed: 21,
      sign: { text: 'REWIND VIDEO', fg: '#ff5ab8', bg: '#1a1030', neon: true }, door: 14, shop: 'video', doorColor: '#3a1a3a',
      awning: { a0: 10.5, a1: 18.5, c1: '#c8283c', c2: '#f4efe6' }, roofSign: { text: 'VIDEO', fg: '#28e0ff', bg: '#120a24', scale: 2 }, openUntil: 22 },
    { id: 'diner', x0: 19, x1: 28, D: 4, H: 70, wall: 'tile', color: '#e8e0d0', trim: '#c8283c', roof: '#5a5058', seed: 31,
      sign: { text: "DOT'S DINER", fg: '#ff6060', bg: '#2a1418', neon: true }, door: 23, shop: 'diner', doorColor: '#c8283c',
      awning: { a0: 19.5, a1: 27.5, c1: '#2aa0a0', c2: '#f4efe6' }, openUntil: 23 },
    { id: 'arcade', x0: 28, x1: 40, D: 4, H: 80, wall: 'brick', color: '#3a3050', trim: '#ff3cac', roof: '#3a3444', seed: 41, litChance: 0.3,
      sign: { text: 'GALAXY ARCADE', fg: '#28e0ff', bg: '#0a0614', neon: true }, door: 32, shop: 'arcade', doorColor: '#1a1030',
      roofSign: { text: 'GALAXY', fg: '#ff3cac', bg: '#0a0614', scale: 2 }, openUntil: 22 },
    { id: 'alley', gap: 'alley', x0: 40, x1: 43, D: 4, H: 74, seed: 51 },
    { id: 'cinema', x0: 43, x1: 55, D: 4, H: 92, wall: 'tile', color: '#e6d2a8', trim: '#a8202c', roof: '#4a4048', seed: 61, litChance: 0.5,
      door: 49, shop: 'cinema', doorColor: '#7a1820', marquee: { a0: 44, a1: 54, l1: 'HOY: NOCHE ROJA', l2: 'Y COSMIC COP', blade: 'RIALTO' } },
    { id: 'comics', x0: 55, x1: 62, D: 4, H: 72, wall: 'brick', color: '#3e5a86', trim: '#ffe23c', roof: '#3a3a48', seed: 71,
      sign: { text: 'KAPOW COMICS', fg: '#ffe23c', bg: '#c8283c' }, door: 58, shop: 'comics', doorColor: '#2a3a6a',
      awning: { a0: 55.5, a1: 61.5, c1: '#ffd030', c2: '#3a6ab0' } },
    { id: 'schoolrd', gap: 'street', x0: 62, x1: 66, D: 4, H: 74, seed: 81 },
    { id: 'post', x0: 66, x1: 73, D: 4, H: 78, wall: 'brick', color: '#8a5444', trim: '#e8dcc0', roof: '#4a4650', seed: 91, flag: 72.4,
      sign: { text: 'POST OFFICE', fg: '#1a2a4a', bg: '#e8dcc0' }, door: 69, shop: 'post', doorColor: '#1a2a4a' },
    { id: 'plaza', gap: 'plaza', x0: 73, x1: 80, D: 4, H: 150, seed: 99 },
  ],
  props: streetProps,
  bounds: { x0: 1, y0: 4, x1: 79, y1: 17 },
  doors: [
    { id: 'socavon', x: 38.0, y: 9.6, r: 1.0, to: 'colector', tx: 27.1, ty: 1.5, dir: 'S', manual: true, label: 'Bajar por el socavón' },
    { id: 'videoDoor', x: 14.5, y: 4.3, r: 0.6, to: 'video', tx: 6.5, ty: 8.9, dir: 'N', label: 'Entrar en Rewind Video' },
    // interiores de cine, cómics y correos: shop = horario (env.open); si está cerrado, INTERACT[id] dice la frase
    { id: 'cinemaDoor', x: 49.5, y: 4.3, r: 0.7, to: 'cinema', tx: 5.5, ty: 8.9, dir: 'N', label: 'Entrar en el Cine Rialto', shop: 'cinema' },
    { id: 'comicsDoor', x: 58.5, y: 4.3, r: 0.6, to: 'comics', tx: 7.0, ty: 7.9, dir: 'N', label: 'Entrar en Kapow Comics', shop: 'comics' },
    { id: 'hwDoor', x: 5.5, y: 4.3, r: 0.6, to: 'ferreteria', tx: 7.0, ty: 6.9, dir: 'N', label: 'Entrar en la ferretería', shop: 'hardware' },
    { id: 'dinerDoor', x: 23.5, y: 4.3, r: 0.6, to: 'diner', tx: 7.0, ty: 6.9, dir: 'N', label: "Entrar en Dot's Diner", shop: 'diner' },
    { id: 'arcadeDoor', x: 32.5, y: 4.3, r: 0.6, to: 'arcade', tx: 8.0, ty: 7.9, dir: 'N', label: 'Entrar en el Galaxy Arcade', shop: 'arcade' },
    { id: 'postDoor', x: 69.5, y: 4.3, r: 0.6, to: 'post', tx: 7.5, ty: 7.9, dir: 'N', label: 'Entrar en Correos', shop: 'post' },
  ],
  points: {
    videoDoor: [14.5, 4.35], hwDoor: [5.5, 4.35], dinerDoor: [23.5, 4.35], arcadeDoor: [32.5, 4.35],
    edgeL1: [1.4, 5.3], edgeR1: [78.6, 5.3], edgeL2: [1.4, 12.7], edgeR2: [78.6, 12.7], cinemaDoor: [49.5, 4.35], comicsDoor: [58.5, 4.35], postDoor: [69.5, 4.35],
    cinemaBooth: [48.3, 4.95], comicsSpot: [57.2, 4.95], comicsSpot2: [60.2, 5.4], postSpot: [68.2, 4.95], arcadeBoss: [37.3, 4.95], benchS2: [55.5, 6.66],
    sweep1: [44.5, 12.7], sweep2: [52.5, 13.2], sweep3: [60.5, 12.8], sweep4: [47.5, 5.7], kids1: [62.6, 5.5], kids2: [65.4, 5.3], kids3: [64.5, 6.3],
    benchP1: [10.5, 14.66], benchP2: [16.5, 14.66], benchP3: [26.5, 14.66], benchS: [17.5, 6.66],
    tableA: [21.15, 5.62], tableB: [25.85, 5.62],
    gusSpot: [4.1, 4.85], dot1: [22.2, 4.6], dot2: [24.4, 4.6], dot3: [23.5, 6.3], dot4: [20.2, 6.2],
    arcade1: [31.3, 5.4], arcade2: [33.6, 5.1], arcade3: [30.4, 6.4], whit: [15.45, 12.55],
    start: [3.5, 5.4],
    videoEscaparate: [12.6, 4.95], videoEscaparate2: [16.4, 5.0], 
  },
  patrol: [[3, 5.5], [12, 5.7], [20, 6.4], [28, 5.6], [37, 5.5], [48, 5.6], [58, 5.5], [70, 5.6], [77, 5.5], [77, 12.6], [66, 12.8], [55, 13.2], [44, 12.7], [37.5, 12.6], [28, 12.7], [20, 13.4], [12, 12.8], [3, 12.6]],
  shelter: [[12, 4.4], [13, 4.4], [16.6, 4.4], [17.6, 4.4], [20.4, 4.4], [22.2, 4.4], [25, 4.4], [26.6, 4.4], [2.6, 4.4], [3.6, 4.4], [7.6, 4.4]],
  wander: [[46, 5.6], [53, 5.4], [60, 5.8], [67, 5.5], [74, 5.6], [48, 12.7], [57, 13.1], [68, 12.6], [6, 5.5], [10, 5.8], [18.6, 5.4], [26.5, 5.9], [30, 5.6], [12, 12.6], [22, 12.8], [30, 12.5], [18, 13.4], [24, 13.2]],
  edges: ['edgeL1', 'edgeR1', 'edgeL2', 'edgeR2'],
  pedMax: 7, // la Calle Mayor centro es la más concurrida
  traffic: { lanes: [{ y: 8.45, dir: 1 }, { y: 10.55, dir: -1 }], x0: -9, x1: 88 },
  // Luces: kind decide cuándo se encienden (ver World.updateLights)
  lights: [
    ...BACK_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 7.0, z: 58, color: 0xffd394, r: 120, glow: 1, refl: 1, flicker: x === 27 ? 0.25 : 0, id: 'lamp' + x })),
    ...FRONT_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 13.0, z: 58, color: 0xffd394, r: 110, glow: 1, refl: 1, id: 'lampF' + x })),
    { kind: 'shop', b: 'video', x: 12.2, y: 4.7, color: 0xff9ad8, r: 70 }, { kind: 'shop', b: 'video', x: 16.8, y: 4.7, color: 0xffc0e0, r: 70 },
    { kind: 'shop', b: 'diner', x: 21, y: 4.7, color: 0xffe0a0, r: 75 }, { kind: 'shop', b: 'diner', x: 26, y: 4.7, color: 0xffe0a0, r: 75 },
    { kind: 'shop', b: 'arcade', x: 30, y: 4.7, color: 0xd060ff, r: 75 }, { kind: 'shop', b: 'arcade', x: 36, y: 4.7, color: 0x40e0ff, r: 75 },
    { kind: 'shop', b: 'hardware', x: 3, y: 4.7, color: 0xffe6b0, r: 60 }, { kind: 'shop', b: 'hardware', x: 8, y: 4.7, color: 0xffe6b0, r: 60 },
    { kind: 'neon', b: 'video', x: 14.5, y: 4.4, z: 46, color: 0xff4fb0, r: 64, glow: 0.8, refl: 1 },
    { kind: 'neon', b: 'arcade', x: 34, y: 4.4, z: 42, color: 0x28e0ff, r: 70, glow: 0.8, refl: 1 },
    { kind: 'neon', b: 'diner', x: 23.5, y: 4.4, z: 36, color: 0xff6060, r: 56, glow: 0.7, refl: 1 },
    { kind: 'night', x: 14.5, y: 12.5, z: 46, color: 0xfff0c0, r: 44, glow: 0.5, id: 'phone' },
    { kind: 'shop', b: 'cinema', x: 46, y: 4.7, color: 0xffd0a0, r: 80 }, { kind: 'shop', b: 'cinema', x: 52, y: 4.7, color: 0xffd0a0, r: 80 },
    { kind: 'neon', b: 'cinema', x: 49, y: 4.9, z: 52, color: 0xffc060, r: 90, glow: 1, refl: 1 },
    { kind: 'shop', b: 'comics', x: 57, y: 4.7, color: 0xa0c0ff, r: 60 }, { kind: 'shop', b: 'post', x: 68, y: 4.7, color: 0xfff0c0, r: 55 },
    { kind: 'always', x: 41.5, y: 3.6, z: 50, color: 0xffd890, r: 34, glow: 0.4 },
    { kind: 'lamp', x: 73.6, y: 4.6, z: 56, color: 0xffe0a0, r: 50, glow: 0.8 }, { kind: 'lamp', x: 79.4, y: 4.6, z: 56, color: 0xffe0a0, r: 50, glow: 0.8 },
    ...[8, 10].map(y => ({ kind: 'blink', x: 79.5, y: y + 0.6, z: 20, color: 0xff9020, r: 26, glow: 0.6 })),
  ],
  interact: [
    { id: 'poster', x: 11.5, y: 6.5, r: 1.0, label: 'Examinar cartel' },
    { id: 'newsbox', x: 9.5, y: 6.5, r: 0.95, label: 'Leer el periódico' },
    { id: 'mailbox', x: 13.5, y: 6.5, r: 0.9, label: 'Buzón' },
    { id: 'phone', x: 14.5, y: 12.6, r: 1.0, label: 'Teléfono público' },
    { id: 'trashArcade', x: 34.5, y: 6.5, r: 0.9, label: 'Rebuscar en la papelera' },
    { id: 'trashDiner', x: 22.5, y: 6.5, r: 0.9, label: 'Rebuscar en la papelera' },
    { id: 'board', x: 20.5, y: 14.5, r: 1.0, label: 'Leer el cartel' },
    { id: 'benchPark3', x: 26.5, y: 14.5, r: 0.9, label: 'Mirar bajo el banco' },
    { id: 'rayCar', x: 17, y: 7.5, r: 1.1, label: 'Examinar la ranchera' },
    { id: 'hwDoor', x: 5.5, y: 4.3, r: 0.6, label: 'Ferretería' },
    { id: 'dinerDoor', x: 23.5, y: 4.3, r: 0.6, label: "Dot's Diner" },
    { id: 'arcadeDoor', x: 32.5, y: 4.3, r: 0.6, label: 'Galaxy Arcade' },
    { id: 'cuadroCalle', x: 40.5, y: 4.8, r: 1.0, label: 'Cuadro eléctrico' },
    { id: 'barrierR', x: 78.8, y: 9.5, r: 1.2, label: 'Calle cortada' },
    { id: 'cinemaDoor', x: 49.5, y: 4.3, r: 0.7, label: 'Cine Rialto' },
    { id: 'comicsDoor', x: 58.5, y: 4.3, r: 0.6, label: 'Kapow Comics' },
    { id: 'postDoor', x: 69.5, y: 4.3, r: 0.6, label: 'Correos' },
    { id: 'alley', x: 41.5, y: 4.3, r: 0.9, label: 'Callejón' },
    { id: 'schoolRd', x: 64, y: 4.3, r: 1.2, label: 'School Road' },
    { id: 'plazaGate', x: 76.5, y: 4.3, r: 1.6, label: 'Plaza del Condado' },
    { id: 'copCar', x: 46.5, y: 7.5, r: 1.1, label: 'Coche patrulla' },
    { id: 'phone2', x: 50.5, y: 12.6, r: 1.0, label: 'Teléfono público' },
    { id: 'hydrant', x: 27.5, y: 12.5, r: 0.8, label: 'Boca de incendios' },
  ],
  music: { day: 'streetDay', night: 'streetNight' },
};
STREET.sideExits = { left: { to: 'mayorOeste', tx: 78.4, ty: 5.6, dir: 'W' }, right: { to: 'mayorEste', tx: 1.6, ty: 5.4, dir: 'E' } };

// ------------------------------------------------------------------ VIDEOCLUB "REWIND VIDEO"
const vp = [];
const v = (kind, x, y, p = {}) => vp.push({ kind, x, y, ...p });
v('counter', 2, 5, { v: 'tv' }); v('counter', 2, 6, { v: 'register' }); v('counter', 2, 7, { v: 'phone' }); v('counter', 2, 8);
for (let x = 1; x <= 8; x++) v('shelf', x, 0, { seed: x, label: x === 4 ? 'ESTRENOS' : null, labelBg: '#7a3ad8', genre: 'estrenos' });
v('shelf', 4, 3, { seed: 11, label: 'TERROR', labelBg: '#c8283c', genre: 'terror' }); v('shelf', 5, 3, { seed: 12, genre: 'terror' });
v('shelf', 6, 3, { seed: 13, label: 'COMEDIA', labelBg: '#d89a10', genre: 'comedia' }); v('shelf', 7, 3, { seed: 14, genre: 'comedia' });
v('shelf', 5, 6, { seed: 15, label: 'ACCION', labelBg: '#2a6ab0', genre: 'accion' }); v('shelf', 6, 6, { seed: 16, genre: 'accion' });
v('shelf', 7, 6, { seed: 17, label: 'CI-FI', labelBg: '#20a080', genre: 'cifi' }); v('shelf', 8, 6, { seed: 18, genre: 'cifi' });
v('arcade', 9, 0); v('returnbox', 8, 8); v('popcorn', 12, 6, { fade: true, fadeTo: 0.2 }); v('standee', 11, 8, { block: false, fade: true, fadeTo: 0.2 }); // se transparentan si Jason queda detrás (trastienda) v('plant', 13, 9);
[0, 1, 3, 4].forEach(y => v('wally', 10, y, { color: '#6a4a3a' }));
v('curtain', 10, 2, { block: false, fade: true });
[10, 11, 12, 13].forEach(x => v('wallx', x, 5, { color: '#6a4a3a', fade: true, fadeTo: 0.06 })); // pared delantera de la trastienda: casi invisible con Jason dentro
v('boxes', 11, 0); v('tvstand', 12, 0, { id: 'tvstand' }); v('boxes', 13, 0); v('boxes', 13, 1);
v('sofa', 11, 3, { end: 'L' }); v('sofa', 12, 3); v('sofa', 13, 3, { end: 'R' });

function paintVideoBack(x, ex, W, H) {
  // papel pintado ochentero
  rect(x, 0, 0, W, H, '#2f6f78');
  for (let j = 0; j < H - 22; j += 6) for (let i = (j / 6) % 2 ? 3 : 0; i < W; i += 6) { rect(x, i, j, 2, 1, '#ff6ab0'); rect(x, i + 1, j + 3, 1, 1, '#ffe23c'); }
  rect(x, 0, H - 22, W, 22, '#1d2a44'); rect(x, 0, H - 22, W, 2, '#ff4fb0'); rect(x, 0, H - 4, W, 4, '#141020');
  // trastienda: ladrillo desnudo
  const tx = 10 * 16 + 8;
  for (let j = 0; j < H; j += 4) for (let i = tx + ((j / 4) & 1 ? 4 : 0) - 8; i < W; i += 8) { if (i + 7 < tx) continue; rect(x, Math.max(i, tx), j, 7, 3, shade('#7a4a3a', (hash2(i, j, 4) - 0.5) * 0.2)); rect(x, Math.max(i, tx), j + 3, 8, 1, '#4a2e24'); }
  rect(x, tx - 1, 0, 1, H, '#3a2a24');
  // carteles de cine (inventados)
  moviePoster(x, ex, 10, 6, 18, 26, 'COSMIC COP', '#3a6ab0', 3);
  moviePoster(x, ex, 34, 4, 18, 26, 'NOCHE ROJA', '#c8283c', 4);
  moviePoster(x, ex, 108, 6, 18, 26, 'LAGO', '#2a8a5a', 5);
  moviePoster(x, ex, 132, 4, 18, 26, 'ZAP!', '#d89a10', 6);
  // neón del logo
  const lx = 58;
  rect(x, lx - 2, 8, 46, 14, '#140a20');
  pixelText(x, 'REWIND', lx + 2, 10, '#c83a90', 1); pixelText(ex, 'REWIND', lx + 2, 10, '#ff6ac8', 1);
  pixelText(x, 'VIDEO', lx + 4, 16, '#20a0c0', 1); pixelText(ex, 'VIDEO', lx + 4, 16, '#40e8ff', 1);
  // reloj de pared
  rect(x, 92, 8, 9, 9, '#f4f0e6'); rect(x, 96, 9, 1, 4, '#222'); rect(x, 96, 12, 3, 1, '#222');
  // ventanuco alto en la trastienda
  rect(x, tx + 19, 7, 18, 12, '#5a5a60'); rect(x, tx + 20, 8, 16, 10, '#1a2238'); rect(x, tx + 27, 8, 1, 10, '#555'); rect(x, tx + 19, 18, 18, 1, '#8a8a90'); // cristal: room.ventanas
}
function paintVideoLeft(x, ex, W, H) {
  rect(x, 0, 0, W, H, shade('#2f6f78', -0.15));
  for (let j = 0; j < H - 22; j += 6) for (let i = (j / 6) % 2 ? 3 : 0; i < W; i += 6) { rect(x, i, j, 2, 1, shade('#ff6ab0', -0.2)); rect(x, i + 1, j + 3, 1, 1, shade('#ffe23c', -0.2)); }
  rect(x, 0, H - 22, W, 22, shade('#1d2a44', -0.1)); rect(x, 0, H - 22, W, 2, shade('#ff4fb0', -0.2)); rect(x, 0, H - 4, W, 4, '#141020');
  // interruptor (b = 8.6 -> u = (10-8.6)*16)
  const su = Math.round((10 - 8.6) * 16);
  rect(x, su - 2, H - 36, 5, 7, '#e8e2d0'); rect(x, su, H - 34, 1, 3, '#555');
  // calendario (b = 6)
  const cu = Math.round((10 - 6) * 16);
  rect(x, cu - 7, H - 52, 15, 18, '#f4f0e6'); rect(x, cu - 7, H - 52, 15, 6, '#14143a'); rect(x, cu - 2, H - 51, 4, 3, '#cfeaff');
  pixelText(x, 'ABR', cu - 5, H - 45, '#c8283c');
  for (let k = 0; k < 12; k++) rect(x, cu - 6 + (k % 4) * 3, H - 39 + Math.floor(k / 4) * 2, 2, 1, k === 2 ? '#c8283c' : '#888');
  // cartel "SE ALQUILA NINTENDO" (b=3.5)
  moviePoster(x, ex, Math.round((10 - 3.5) * 16) - 9, 8, 18, 26, 'MIEDO', '#6a2a8a', 7);
  // tablón de anuncios (b=1.6)
  const bu = Math.round((10 - 1.6) * 16);
  rect(x, bu - 10, H - 54, 22, 16, '#a87a4a'); rect(x, bu - 8, H - 52, 6, 7, '#fff'); rect(x, bu, H - 51, 7, 5, '#ffe15a'); rect(x, bu + 2, H - 45, 6, 6, '#b8d8ff');
}

export const VIDEO = {
  id: 'video', name: 'Rewind Video', w: 14, h: 10, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 14, y1: 10 },
  groundAt(x, y) { if (x >= 11 && y <= 4) return 'checker'; if (x === 10 && y === 2) return 'checker'; return 'carpet'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0),
    decals: [{ k: 'rug', x: 6.5, y: 9.5, w: 0.9, h: 0.45 }],
  },
  room: { W: 14, D: 10, H: 70, paintBack: paintVideoBack, paintLeft: paintVideoLeft, ventanas: [{ u: 10 * 16 + 8 + 20, v: 8, w: 16, h: 10, montantes: [7] }] },
  ambiente: { escaparate: { x0: 0, x1: 10 } },   // de noche: luz de la calle por el escaparate (la trastienda no tiene)
  props: vp,
  bounds: { x0: 0, y0: 0, x1: 14, y1: 10 },
  exit: { x0: 5.7, x1: 7.3, y: 9.62, to: 'street', tx: 14.5, ty: 4.75, dir: 'S', label: 'Salir a la calle' },
  edges: ['rayDoor'],
  points: { rayCounter: [1.15, 6.4], rayShelf1: [3.2, 4.4], rayShelf2: [6.5, 4.6], rayDoor: [6.5, 9.4], sofa: [12.5, 3.95], vcr: [12.5, 1.3], entry: [6.5, 8.9] },
  lights: [
    { kind: 'ceiling', x: 3.5, y: 3.5, z: 68, color: 0xfff1dc, r: 150, k: 0.4 }, { kind: 'ceiling', x: 7.5, y: 3.0, z: 68, color: 0xfff1dc, r: 150, k: 0.4 },
    { kind: 'ceiling', x: 4.5, y: 7.5, z: 68, color: 0xfff1dc, r: 150, k: 0.4 }, { kind: 'ceiling', x: 9.5, y: 7.8, z: 68, color: 0xfff1dc, r: 140, k: 0.4 },
    { kind: 'bulb', x: 12.2, y: 2.2, z: 60, color: 0xffc070, r: 90 },
    { kind: 'always', x: 6.0, y: 0.4, z: 50, color: 0xff4fb0, r: 70, glow: 0.6, id: 'logo' },
    { kind: 'always', x: 9.5, y: 1.1, z: 30, color: 0x6a50ff, r: 48, glow: 0.5, id: 'arcadeGlow' },
    { kind: 'always', x: 12.5, y: 6.7, z: 20, color: 0xffd060, r: 46, glow: 0.4 },
    { kind: 'always', x: 2.6, y: 5.9, z: 26, color: 0x8ac8ff, r: 36, glow: 0.3 },
    { kind: 'always', x: 6.5, y: 9.9, z: 10, color: 0xff3030, r: 34, glow: 0.3, id: 'exitSign' },
    { kind: 'tv', x: 12.5, y: 1.1, z: 24, color: 0xa8c8ff, r: 110, glow: 0.8, id: 'tvLight' },
  ],
  interact: [
    { id: 'returnbox', x: 8.5, y: 8.5, r: 1.0, label: 'Buzón de devoluciones' },
    ...vp.filter(p => p.kind === 'shelf').map(p => ({ id: 'shelf', genre: p.genre, x: p.x + 0.5, y: p.y + 0.5, r: 0.95, label: 'Estantería' })),
    { id: 'arcadeVideo', x: 9.5, y: 0.6, r: 1.0, label: 'Jugar a COMET RUN' },
    { id: 'tvCounter', x: 2.5, y: 5.5, r: 0.95, label: 'Mirar la tele' },
    { id: 'register', x: 2.5, y: 6.5, r: 0.95, label: 'Caja registradora' },
    { id: 'phoneCounter', x: 2.5, y: 7.5, r: 0.95, label: 'Teléfono' },
    { id: 'switch', x: 0.1, y: 8.6, r: 0.9, label: 'Interruptor de la luz' },
    { id: 'calendar', x: 0.1, y: 6.0, r: 0.9, label: 'Calendario' },
    { id: 'notice', x: 0.1, y: 1.6, r: 0.9, label: 'Tablón de anuncios' },
    { id: 'standee', x: 11.5, y: 8.5, r: 0.9, label: 'Figura de cartón' },
    { id: 'popcorn', x: 12.5, y: 6.5, r: 0.95, label: 'Máquina de palomitas' },
    { id: 'vcr', x: 12.5, y: 0.6, r: 1.0, label: 'Vídeo de la trastienda' },
    { id: 'sofa', x: 12.5, y: 3.2, r: 1.35, label: 'Sofá' },
    { id: 'boxSticker', x: 13.5, y: 1.5, r: 0.9, label: 'Cajas de cintas' },
    { id: 'rejillaVideo', x: 13.85, y: 2.5, r: 0.75, pri: 1, label: 'Rejilla de ventilación', when: g => !!g.st.flags.c2Encierro && !g.st.flags.c2Fin3 },
  ],
  music: { day: 'video', night: 'video' },
};

import { ZONAS } from './zonas/index.js';
export const SCENES = { street: STREET, video: VIDEO, ...ZONAS };
