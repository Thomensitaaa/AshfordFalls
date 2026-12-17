// ===== Elm Street baja: el tramo de abajo de Elm, donde viven Carla, Danny y los Briggs (Tommy) =====
// Se baja desde Elm Street (hueco del seto de enfrente, x 8–9) y se llega por el lado izquierdo. La calle muere al este
// en el bosque, y por delante arranca el sendero de la ladera que baja a la orilla del embalse (cerrado hasta la noche).
// Mismas filas que Elm: 0-3 casas · 4-6 jardines · 7-8 acera · 9-13 calzada · 14-15 acera · 16-17 ladera.
// Casas (provisional): nº 41 Carla · nº 43 Danny (con el garaje-taller, su base) · nº 45 los Briggs · nº 47 vecinos.
import { tommyMuerto, tommyDesaparecido } from '../dia3_estado.js';
import { rng } from '../../util.js';

const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

// ---------------------------------------------------------------- casas y huecos
const HOUSES = [
  { id: 'casaCarla', house: true, x0: 3, x1: 10, D: 4, seed: 141, roofType: 'gable', gableWin: 'round', siding: '#b8a0c8', trim: '#f4efe2', roof: '#4a3e4a',
    door: 6, doorColor: '#2a3a6a', porch: [4.4, 8.2], porchLight: true, porchExtra: 'plants', downWins: [8.9], upWins: 2, num: '41', antenna: 'R',
    shutters: '#4a3a5a', curtains: ['#f4f0e6', '#ff8ab0'], litChance: 0.6, tvWin: 0 },
  { id: 'casaDanny', house: true, x0: 12, x1: 21, D: 4, seed: 152, roofType: 'side', siding: '#7a98ac', trim: '#f2eee2', roof: '#3a3a44',
    body: [15.3, 20.8], garage: { a0: 12.2, a1: 15.3, color: '#e8e0cc', light: true }, chimney: 'R', brick: '#8a4a3a', antenna: 'L',
    door: 17.5, doorColor: '#8a5a2a', downWins: [19.6], num: '43', boxes: true, curtains: ['#e8d080', '#c8d8f0'], litChance: 0.7 },
  { id: 'casaBriggs', house: true, x0: 23, x1: 30, D: 4, seed: 163, roofType: 'side', dormers: 1, siding: '#ddd4b4', trim: '#f6f2e8', roof: '#5a4a44',
    door: 25.6, doorColor: '#3a5a3a', porch: [24.6, 29.6], porchLight: true, porchExtra: 'swing', downWins: [28.2], upWins: 2, num: '45',
    shutters: '#5a4030', curtains: ['#6a7a8a', '#e8e0c8'], litChance: 0.4 },
  { id: 'casa47', house: true, x0: 32, x1: 38, D: 4, seed: 174, roofType: 'gable', scales: true, siding: '#a87a5a', trim: '#f2eee2', roof: '#3e3c44',
    gableWin: 'rect', door: 34.6, doorColor: '#f2eee2', downWins: [36.6], num: '47', curtains: ['#f4f0e6'], litChance: 0.5 },
];
const GAPS = [
  { id: 'ebPaso0', house: 'gap', x0: 0, x1: 3, D: 4, seed: 131, firs: 2, fence: '#8a6e50' },
  { id: 'ebPaso1', house: 'gap', x0: 10, x1: 12, D: 4, seed: 132, firs: 1, fence: '#9a7a58' },
  { id: 'ebPaso2', house: 'gap', x0: 21, x1: 23, D: 4, seed: 133, firs: 2, clothes: true, fence: '#a08060' },
  { id: 'ebPaso3', house: 'gap', x0: 30, x1: 32, D: 4, seed: 134, firs: 1, fence: '#94765a' },
  { id: 'ebBosque', house: 'gap', woods: true, x0: 38, x1: 48, D: 4, seed: 135 },
];

// ---------------------------------------------------------------- jardines
const GATES = { 6: 1, 17: 1, 34: 1 };                       // caminos a las puertas (los Briggs no tienen valla)
const DRIVE = x => x >= 12 && x <= 14;                       // entrada del garaje de Danny
const PATH = x => !!GATES[x];
const MAILS = { 5: { color: '#4a3a6a', num: '41' }, 16: { color: '#2a4a5a', num: '43', flag: true }, 25: { color: '#3a5a3a', num: '45' }, 33: { color: '#6a4a30', num: '47' } };
const FENCE = x => x < 11 ? { k: 'picket', color: '#f2eee2' } : x < 22 ? { k: 'hedge' } : x < 31 ? null : x < 38 ? { k: 'picket', color: '#e0d6c0' } : null;
for (let x = 1; x < 38; x++) {
  if (PATH(x) || DRIVE(x)) continue;
  if (MAILS[x]) { add('rmail', x, 6, MAILS[x]); continue; }
  const F = FENCE(x); if (!F) continue;
  if (F.k === 'hedge') add('hedge', x, 6);
  else add('picket', x, 6, { color: F.color, end: PATH(x + 1) || DRIVE(x + 1) });
}
add('tree', 11, 5, { seed: 171, blossom: true }); add('tree', 22, 4, { seed: 172, blossom: false }); add('tree', 31, 5, { seed: 173, blossom: true });
add('shrub', 9, 4, { w: 7, h: 7, flower: '#ff8ab0' }); add('shrub', 20, 5, { w: 7, h: 6 }); add('shrub', 36, 4, { w: 7, h: 7, flower: '#f4f0f0' });
// objetos de los jardines
add('bike', 4, 5, { color: '#2a8ad8' });                                     // la bici de Carla
add('bin', 15, 5, { color: '#7a8088', trash: true });                         // junto al garaje de Danny
add('gnome', 23, 5, { block: false, deco: true });                            // el gnomo de los Briggs
// Día 3: corona en la puerta si Tommy murió; carteles de DESAPARECIDO en los postes si desapareció
add('corona', 25, 4, { a: 0.6, z: 24, block: false, deco: true, visibleIf: tommyMuerto });
[[9, 7], [20, 7], [27, 7], [18, 15], [37, 15]].forEach(([x, y]) => add('cartelDesap', x, y, { a: 0.62, b: 0.62, z: 24, block: false, deco: true, visibleIf: tommyDesaparecido }));
add('car', 34, 4, { color: '#8a3a2a', model: 'sedan' });

// ---------------------------------------------------------------- aceras, calzada y fin de la calle
const BACK_LAMPS = [9, 27], FRONT_LAMPS = [18, 37];
BACK_LAMPS.forEach(x => add('lamp', x, 7, { id: 'ebLamp' + x }));
FRONT_LAMPS.forEach(x => add('lamp', x, 15, { flip: true, id: 'ebLampF' + x }));
add('pole', 20, 7); add('hydrant', 31, 8); add('bin', 7, 8, { color: '#8a9098' }); add('bin', 24, 8);
add('car', 15, 13, { color: '#d8c8a0', model: 'hatch' });
for (let y = 9; y <= 13; y++) add('barrier', 41, y);
add('deadend', 40, 8);
const rr = rng(1414);
for (let x = 42; x < 56; x += 1 + Math.floor(rr() * 2)) for (let y = 4; y <= 17; y += 2 + Math.floor(rr() * 2)) if (!(x >= 44 && x <= 46 && y >= 14)) add('fir', x, y, { h: 70 + Math.floor(rr() * 50), seed: x * 17 + y, dark: rr() > 0.5, deco: true, fade: y >= 14 });

// ---------------------------------------------------------------- la ladera (primer plano) y el sendero
for (let x = 0; x < 44; x++) if (x !== 1 && x !== 2) add('hedge', x, 17);
[[5, 16], [14, 16], [27, 16], [35, 16]].forEach(([x, y], i) => add(i % 2 ? 'fir' : 'tree', x, y, { seed: 180 + i, h: 70, blossom: i === 0, fade: true }));
[[10, 16], [22, 16], [31, 16], [41, 16]].forEach(([x, y], i) => add('shrub', x, y, { w: 8, h: 7, flower: [null, '#e8609a', null, '#f4f0f0'][i] }));
add('cartelCalle', 3, 16, { t1: 'ELM ST', t2: 'ALTA', block: true });         // la subida a Elm Street (alta)
add('escalones', 1, 16, { block: false, deco: true }); add('escalones', 2, 16, { block: false, deco: true });
add('verjaSendero', 45, 16, { id: 'verja' });                                  // el sendero de la ladera, cerrado
add('cartelCalle', 43, 15, { t1: 'SENDERO', t2: 'LAGO', block: true });
const rd = rng(1515);
for (let x = -4; x < 56; x += 4 + Math.floor(rd() * 4)) if (rd() > 0.3) add(rd() > 0.5 ? 'fir' : 'tree', x, 21 + Math.floor(rd() * 2), { seed: x * 13 + 5, h: 80 + Math.floor(rd() * 30), deco: true, blossom: rd() > 0.8 });

// ---------------------------------------------------------------- huellas mojadas de Tommy (solo las ve Jason, el Día 2 por la mañana)
// Bajan del tejadillo del porche de los Briggs, cruzan la calle en diagonal y se meten por debajo de la verja del sendero.
export const huellasVisibles = g => g.clock.day === 2 && g.clock.hourAbs < 15 && (g.player.id || 'jason') === 'jason';
export const HUELLAS = [
  [29, 4, 0, 1], [29, 5, 0, 1], [29, 6, 1, 1], [30, 7, 1, 1], [31, 8, 1, 1], [32, 9, 1, 1], [33, 10, 1, 1], [34, 11, 1, 1], [35, 12, 1, 1], [36, 13, 1, 1], [37, 14, 1, 1],
  [38, 15, 1, 0], [39, 15, 1, 0], [40, 15, 1, 0], [41, 15, 1, 0], [42, 15, 1, 0], [43, 15, 1, 0], [44, 15, 1, 1], [45, 15, 0, 1],
];
HUELLAS.forEach(([x, y, dx, dy]) => add('huellas', x, y, { dx, dy, block: false, deco: true, visibleIf: huellasVisibles }));

// ---------------------------------------------------------------- escena
export const ELM_BAJA = {
  id: 'elmBaja', name: 'Elm Street (baja)', w: 48, h: 18, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 58, y1: 28 },
  cam: { top: -120 },
  groundAt(x, y) {
    if (x >= 44 && x <= 46 && y >= 14) return 'dirt';                        // arranque del sendero
    if (x > 41) return y >= 9 && y <= 13 ? 'dirt' : 'grass';
    if (y <= 6) return DRIVE(x) && y >= 3 ? 'concrete' : (y >= 4 && PATH(x)) ? 'concrete' : 'grass';
    if (y < 9) return 'sidewalk';
    if (y < 14) return 'road';
    if (y < 16) return 'sidewalk';
    if (x <= 2) return 'concrete';                                            // escalones hacia Elm alta
    return 'grass';
  },
  groundDeco: {
    lanes: 11.5, roadY: [9, 14], curbs: [9], curbsTop: [14],
    ao: (fx, fy) => (fy >= 2.9 && fy < 3.35 ? (3.35 - fy) * 0.9 : 0),
    decals: [{ k: 'manhole', x: 20.5, y: 11.6 }, { k: 'drain', x: 26.5, y: 8.98 }, { k: 'drain', x: 38.5, y: 8.98 }, { k: 'stain', x: 13.5, y: 4.6, r: 0.5 }, { k: 'stain', x: 30, y: 11, r: 0.4 }],
  },
  buildings: [...GAPS, ...HOUSES],
  props,
  bounds: { x0: 1, y0: 4, x1: 47, y1: 17 },
  points: {
    start: [1.8, 15.2], edgeL: [1.4, 8.0], edgeL2: [1.4, 15.0],
    carlaDoor: [6, 4.45], dannyDoor: [17.5, 4.45], briggsDoor: [25.6, 4.45], door47: [34.6, 4.45],
    briggsSpot: [26.4, 5.0],
  },
  wander: [[8, 7.8], [19, 8.0], [30, 7.7], [12, 14.6], [26, 14.8], [36, 14.5]],
  edges: ['edgeL', 'edgeL2'],
  sideExits: { left: { to: 'elm', tx: 8.9, ty: 16.0, dir: 'N' } },
  openAt: (ha, g) => ({ casaCarla: ha < 22.5, casaDanny: ha < 23.5, casaBriggs: !(g && (tommyMuerto(g) || tommyDesaparecido(g))), casa47: ha < 22 }),
  lights: [
    ...BACK_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 8.0, z: 58, color: 0xffd394, r: 110, glow: 1, refl: 1, id: 'ebLamp' + x })),
    ...FRONT_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 15.0, z: 58, color: 0xffd394, r: 100, glow: 1, refl: 1, flicker: x === 37 ? 0.4 : 0, id: 'ebLampF' + x })),
    { kind: 'night', x: 25.6, y: 4.0, z: 40, color: 0xffe0a0, r: 60, glow: 0.8 },
    { kind: 'night', x: 6, y: 4.0, z: 40, color: 0xffe0a0, r: 50, glow: 0.6 },
    { kind: 'night', x: 13.7, y: 3.5, z: 30, color: 0xffe0a0, r: 44, glow: 0.6 },
    { kind: 'shop', b: 'casaBriggs', x: 28.2, y: 3.7, color: 0x9ab8ff, r: 44 }, { kind: 'shop', b: 'casaCarla', x: 8.9, y: 3.7, color: 0xffd0a0, r: 40 },
    { kind: 'shop', b: 'casaDanny', x: 19.6, y: 3.7, color: 0xffd8a0, r: 42 },
  ],
  interact: [
    { id: 'ebCarla', x: 6, y: 4.3, r: 0.7, label: 'Casa de Carla (nº 41)' },
    { id: 'ebDanny', x: 17.5, y: 4.3, r: 0.7, label: 'Casa de Danny (nº 43)' },
    { id: 'ebGaraje', x: 13.7, y: 4.4, r: 1.1, label: 'Garaje de Danny' },
    { id: 'ebBriggs', x: 25.6, y: 4.3, r: 0.7, label: 'Casa de los Briggs (nº 45)' },
    { id: 'ebVentana', x: 28.6, y: 4.4, r: 0.9, label: 'Porche de los Briggs' },
    { id: 'eb47', x: 34.6, y: 4.3, r: 0.7, label: 'Llamar a la puerta' },
    { id: 'ebBici', x: 4.5, y: 5.4, r: 0.9, label: 'Bici azul' },
    { id: 'ebCartelTommy', x: 20.5, y: 7.6, r: 0.9, label: 'Cartel de DESAPARECIDO', pri: 0.2, when: tommyDesaparecido },
    { id: 'ebGnomo', x: 23.5, y: 5.6, r: 0.8, label: 'Gnomo de jardín' },
    { id: 'ebFin', x: 40.5, y: 8.4, r: 1.0, label: 'Fin de la calle' },
    { id: 'ebFin', x: 40.2, y: 11.5, r: 1.3, label: 'Fin de la calle' },
    { id: 'ebVerja', x: 45.5, y: 15.6, r: 1.1, label: 'Sendero de la ladera' },
    { id: 'ebSubir', x: 2.6, y: 15.2, r: 0.9, label: 'Escalones a Elm alta' },
    // huellas: solo cuando Jason las ve (primera, a mitad y la última, junto a la verja)
    { id: 'ebHuellas', x: 29.5, y: 4.9, r: 1.0, label: 'Huellas mojadas', pri: -0.5, when: huellasVisibles, tramo: 0 },
    { id: 'ebHuellas', x: 34.5, y: 11.5, r: 1.2, label: 'Huellas mojadas', when: huellasVisibles, tramo: 1 },
    { id: 'ebHuellas', x: 44.5, y: 15.4, r: 1.0, label: 'Huellas mojadas', pri: -0.5, when: huellasVisibles, tramo: 2 },
  ],
  music: { day: 'streetDay', night: 'streetNight' },
};
