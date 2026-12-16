// ===== Elm Street: la calle residencial donde vive Jason =====
// Casas de madera de dos plantas al fondo (pintor en art/casas.js), jardines con vallas, una calzada
// tranquila y, delante, el césped y los setos de las casas de enfrente. Al oeste la calle muere en el bosque;
// al este se sale andando a la Calle Mayor (oeste).
// Filas: 0-3 casas · 4-6 jardines (valla en la 6) · 7-8 acera · 9-13 calzada · 14-15 acera · 16-17 césped.
import { rng, pick } from '../../util.js';
import { toby, tobyTick, tobyBark, tobyDrain } from './toby.js';
import { TOBY_FRAMES } from '../../art/perro.js';

const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

// ---------------------------------------------------------------- casas y huecos (los huecos primero: sus abetos quedan detrás)
const HOUSES = [
  { id: 'casaMiller', house: true, x0: 4, x1: 12, D: 4, seed: 12, roofType: 'side', siding: '#d8b45a', trim: '#f4efe2', roof: '#5a4a44',
    dormers: 2, chimney: 'L', door: 6.5, doorColor: '#2e5a3a', porch: [4.6, 9.2], porchLight: false, porchExtra: 'swing', downWins: [10.4], num: '27',
    curtains: ['#e8e0c8', '#c86464', '#e8d080'], litChance: 0.55 },
  { id: 'casaDempsey', house: true, x0: 14, x1: 21, D: 4, seed: 23, roofType: 'gable', scales: true, siding: '#7e9a74', trim: '#f2eee2', roof: '#4a4048',
    gableWin: 'round', antenna: 'R', door: 15.6, doorColor: '#8a2a2a', downWins: [17.9, 19.7], boxes: true, num: '29', basement: true,
    shutters: '#3a4a3a', curtains: ['#f0e6d0', '#d8a868'], litChance: 0.6, tvWin: 0 },
  { id: 'casaJason', house: true, x0: 23, x1: 32, D: 4, seed: 33, roofType: 'side', siding: '#5a80b8', trim: '#f6f2e8', roof: '#3e3a46',
    dormers: 1, chimney: 'R', brick: '#8a4a3a', antenna: 'L', door: 26, doorColor: '#c8283c', porch: [23.5, 28.6], porchLight: true, porchExtra: 'plants',
    downWins: [29.6, 31.0], upWins: 3, num: '33', shutters: '#2a3a5a', curtains: ['#f4f0e6', '#e8d080', '#c8d8f0'], litChance: 0.7, deck: '#7a5a44' },
  { id: 'casaAbernathy', house: true, x0: 34, x1: 44, D: 4, seed: 41, roofType: 'gable', siding: '#ddd0a8', trim: '#6a4632', roof: '#5a4038',
    body: [37.3, 43.8], garage: { a0: 34.2, a1: 37.3, color: '#f0eadc', hoop: true, light: true }, gableWin: 'rect', atticLit: true,
    door: 39.4, doorColor: '#4a3020', porch: [38.4, 42.4], porchLight: true, porchExtra: 'plants', downWins: [42.9], num: '35',
    curtains: ['#e8a8b8', '#f4f0e6', '#c8b0e0'], litChance: 0.8, chimney: 'R', brick: '#a8583a' },
  { id: 'casaBecker', house: true, x0: 46, x1: 53, D: 4, seed: 52, roofType: 'side', rise: 26, siding: '#a84a3c', trim: '#f2eee2', roof: '#3e3c44',
    chimney: 'L', antenna: 'R', door: 49.5, doorColor: '#f2eee2', downWins: [47.4, 51.7], boxes: true, num: '37', shutters: '#2a4a32',
    curtains: ['#f4f0e6', '#8ab0e0'], litChance: 0.6, tvWin: 1 },
  { id: 'casaVacia', house: true, x0: 55, x1: 60, D: 4, seed: 61, roofType: 'gable', siding: '#8c9096', trim: '#c8c4b8', roof: '#3a3840',
    gableWin: 'round', door: 57.5, doorColor: '#4a4a4e', doorLit: false, downWins: [], upWins: 2, litChance: 0, silhouette: 1, basement: true,
    curtains: ['#6a6058', '#5a5a60'], num: '39' },
];
const GAPS = [
  { id: 'bosque', house: 'gap', woods: true, x0: 0, x1: 4, D: 4, seed: 3 },
  { id: 'patio1', house: 'gap', x0: 12, x1: 14, D: 4, seed: 13, firs: 2, fence: '#9a7a58' },
  { id: 'patio2', house: 'gap', x0: 21, x1: 23, D: 4, seed: 22, firs: 1, shed: true, fence: '#8a6e50' },
  { id: 'patio3', house: 'gap', x0: 32, x1: 34, D: 4, seed: 32, firs: 2, clothes: true, fence: '#a08060' },
  { id: 'patio4', house: 'gap', x0: 44, x1: 46, D: 4, seed: 44, firs: 1, swing: true, fence: '#94765a' },
  { id: 'patio5', house: 'gap', x0: 53, x1: 55, D: 4, seed: 54, firs: 2, fence: '#7a6650' },
];

// ---------------------------------------------------------------- jardines: vallas, caminos y entradas
const GATES = { 6: 1, 15: 1, 26: 1, 39: 1, 49: 1, 57: 1 };          // huecos de la valla ante cada puerta
const DRIVE = x => x >= 34 && x <= 36;                              // entrada de coches de los Abernathy
const PASILLOS = [12, 22, 33, 45, 54];                            // pasillos entre casas hacia los patios (sin valla ni matas)
const PATH = x => GATES[x] === 1 || PASILLOS.includes(x);
const MAILS = { 7: { color: '#3a5a3a', num: '27' }, 16: { color: '#7a2a2a', num: '29' }, 25: { color: '#2a3a6a', num: '33', flag: true, id: 'jasonMail' },
  37: { color: '#5a4030', num: '35' }, 50: { color: '#2a2a2e', num: '37' }, 58: { color: '#6a6a6e', num: '39', flag: false } };
const FENCE = x => x < 12 ? { k: 'picket', color: '#f2eee2' } : x < 21 ? { k: 'hedge' } : x < 33 ? { k: 'picket', color: '#f6f2e8' }
  : x < 46 ? null : x < 54 ? { k: 'picket', color: '#e0d6c0' } : { k: 'picket', color: '#a8a49a' };
for (let x = 4; x < 60; x++) {
  if (PATH(x) || DRIVE(x)) continue;
  if (MAILS[x]) { add('rmail', x, 6, MAILS[x]); continue; }
  const F = FENCE(x); if (!F) continue;
  if (F.k === 'hedge') add('hedge', x, 6);
  else add('picket', x, 6, { color: F.color, end: PATH(x + 1) || DRIVE(x + 1) });
}
// separaciones entre parcelas (filas 4-5)
// (la fila 4 de cada pasillo entre casas queda libre: por ahí se pasa a los patios de atrás)
[[13, 5], [21, 5], [46, 5]].forEach(([x, y], i) => add('shrub', x, y, { w: 8 + (i % 3), h: 8 + (i % 2) * 3, flower: i % 2 ? '#e8609a' : i % 3 ? '#f4f0f0' : null }));
[[13, 4], [32, 5], [55, 5]].forEach(([x, y], i) => add('tree', x, y, { seed: 70 + i, blossom: i !== 1 }));
add('tree', 21, 4, { seed: 75, blossom: false });
// el bosque cierra la calle por el oeste
for (let y = 4; y <= 6; y++) add('fir', y === 5 ? 2 : 1, y, { h: 90 + y * 6, seed: 300 + y, dark: y !== 5 });
add('fir', 3, 4, { h: 80, seed: 309 });
for (let y = 7; y <= 15; y++) add('barrier', 1, y);
add('deadend', 2, 7); add('fir', 2, 16, { h: 70, seed: 311, fade: true }); add('fir', 1, 16, { h: 100, seed: 312, dark: true, fade: true }); add('hedge', 1, 17);
const rr = rng(808);
for (let x = -9; x < 1; x += 1 + Math.floor(rr() * 2)) for (let y = 2; y <= 18; y += 2 + Math.floor(rr() * 2)) add('fir', x, y, { h: 70 + Math.floor(rr() * 60), seed: x * 31 + y, dark: rr() > 0.5, deco: true });

// ---------------------------------------------------------------- objetos de los jardines
add('dog', 9, 4, { empty: true, name: 'MAX', block: true });                     // la caseta vacía de los Miller
add('bike', 29, 4, { color: '#d8282c' });                                         // la bici de Jason
add('sprinkler', 18, 5, { block: false });                                        // el aspersor del señor Dempsey
add('flamingo', 40, 5); add('flamingo', 42, 5, { block: false }); add('flamingo', 43, 4);
add('car', 34, 4, { color: '#e2d6b8', model: 'wagon' });                          // ranchera en la entrada
add('dog', 51, 5, { name: 'TOBY', solo: true });                                  // la caseta de los Becker
add('toby', 51, 5, { id: 'toby', fur: '#d8c8a8', frames: TOBY_FRAMES, block: false, deco: true }); // Toby, animado (zonas/toby.js)
add('forsale', 58, 5);
add('shrub', 31, 4, { w: 7, h: 7, flower: '#c86ae0' }); add('shrub', 24, 4, { w: 6, h: 6, flower: '#ff8ab0' }); add('shrub', 47, 4, { w: 7, h: 7 });
add('shrub', 11, 5, { w: 7, h: 6, flower: '#ffe23c' }); add('shrub', 20, 4, { w: 7, h: 7 });

// ---------------------------------------------------------------- aceras y calzada
const BACK_LAMPS = [10, 30, 43, 56], FRONT_LAMPS = [20, 48];
BACK_LAMPS.forEach(x => add('lamp', x, 7, { id: 'elmLamp' + x }));
FRONT_LAMPS.forEach(x => add('lamp', x, 15, { flip: true, id: 'elmLampF' + x }));
add('pole', 16, 7, { flyer: true }); add('pole', 38, 7); add('pole', 52, 7);
add('bin', 8, 8, { color: '#7a8088' }); add('bin', 27, 8, { color: '#8a9098', trash: true }); add('bin', 36, 8, { color: '#6a7078' }); add('bin', 50, 8);
add('hydrant', 23, 8); add('hydrant', 45, 14);
add('car', 13, 9, { color: '#7a4a2a', model: 'sedan' }); add('car', 40, 13, { color: '#2f6a8a', model: 'pickup' }); add('car', 24, 13, { color: '#c8b890', model: 'hatch' });

// ---------------------------------------------------------------- césped de enfrente (primer plano)
for (let x = 0; x < 60; x++) if (x !== 8 && x !== 9) add('hedge', x, 17);
// bajada a Elm Street baja: hueco en el seto con escalones y cartel (zonas/elm_baja.js)
add('escalones', 8, 16, { block: false, deco: true }); add('escalones', 9, 16, { block: false, deco: true }); add('cartelCalle', 7, 16, { t1: 'ELM ST', t2: 'BAJA', block: true });
[6, 26, 41, 57].forEach((x, i) => add('tree', x, 16, { seed: 120 + i, blossom: i % 2 === 0, fade: true }));
[14, 34, 50].forEach((x, i) => add('fir', x, 16, { h: 66 + i * 6, seed: 140 + i, fade: true }));
[[4, 16], [17, 16], [30, 16], [50, 16], [56, 16]].forEach(([x, y], i) => add('shrub', x, y, { w: 8, h: 8, flower: ['#e8609a', null, '#f4f0f0', '#ff8ab0', null][i] }));
[[11, 15, '#c8a030', '30'], [28, 15, '#3a3a3a', '34'], [44, 15, '#2a5a8a', '38']].forEach(([x, y, color, num]) => add('rmail', x, y, { color, num, flag: x === 28 }));
// árboles decorativos fuera del área jugable (detrás del seto)
const rd = rng(909);
for (let x = -4; x < 66; x += 4 + Math.floor(rd() * 4)) if (rd() > 0.3) add(rd() > 0.6 ? 'fir' : 'tree', x, 21 + Math.floor(rd() * 2), { seed: x * 13, h: 80 + Math.floor(rd() * 30), deco: true, blossom: rd() > 0.7 });

// ---------------------------------------------------------------- vida del barrio: perro que ladra y niña que canta
const ELM_T = { bark: 0, rhyme: 0, ri: 0, night: 0 };
const RHYME = ['Uno, dos… el cometa ya llegó…', 'Tres, cuatro… cierra bien el cuarto…', 'Cinco, seis… no mires al agua, no la ves…', 'Siete, ocho… la tele se apaga a las tres y treinta y… ¡fallo! Otra vez.'];
function elmTick(g, dt) {
  ELM_T.bark -= dt; ELM_T.rhyme -= dt; ELM_T.night -= dt;
  const p = g.player; if (g.mode !== 'play') return;
  tobyTick(g, dt);
  const dd = Math.hypot(p.x - toby.x, p.y - toby.y);
  if (dd < 3.2 && ELM_T.bark <= 0 && toby.drainT <= 0) { ELM_T.bark = 4 + Math.random() * 3; tobyBark(g, pick(['¡GUAU!', '¡Guau, guau!', '¡GUAU GUAU GUAU!', 'Grrrr…', '¡Wuf!']), 1.8); }
  // de noche, el perro ladra a la alcantarilla aunque no haya nadie (y se planta delante, con el pelo erizado)
  if (g.env && g.env.night > 0.6 && dd < 14 && ELM_T.night <= 0) { ELM_T.night = 14 + Math.random() * 10; tobyDrain(g, pick(['(ladra mirando a la alcantarilla)', '¡Auuuuu…!', 'Grrr… (mira hacia la calle, al vacío)'])); }
  const b = g.npc('becky');
  if (b && b.state === 'out' && b.scene === g.sceneId && !b.talking && Math.hypot(p.x - b.x, p.y - b.y) < 4.5 && ELM_T.rhyme <= 0) {
    ELM_T.rhyme = 5.5; g.ui.bubble(b, RHYME[ELM_T.ri++ % RHYME.length], 3);
  }
}

// ---------------------------------------------------------------- escena
const PORCH = [6.5, 15.6, 26, 39.4, 49.5, 57.5];
export const ELM = {
  id: 'elm', name: 'Elm Street', w: 60, h: 18, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 70, y1: 28 },
  cam: { top: -120 },                                 // tejados altos: con Jason en la acera de atrás la cámara sube para verlos enteros
  groundAt(x, y) {
    if (x < 1) return y >= 9 && y <= 13 ? 'dirt' : 'grass';
    if (y <= 6) return DRIVE(x) && y >= 3 ? 'concrete' : (y >= 4 && PATH(x)) ? 'concrete' : 'grass';
    if (y < 9) return 'sidewalk';
    if (y < 14) return 'road';
    if (y < 16) return 'sidewalk';
    if (x >= 8 && x < 10) return 'concrete';                                // bajada a Elm baja
    return 'grass';
  },
  groundDeco: {
    lanes: 11.5, roadY: [9, 14], curbs: [9], curbsTop: [14],
    ao: (fx, fy) => (fy >= 2.9 && fy < 3.35 ? (3.35 - fy) * 0.9 : 0),
    decals: [
      { k: 'manhole', x: 18.5, y: 11.9 }, { k: 'manhole', x: 44.5, y: 10.6 }, { k: 'drain', x: 30.5, y: 8.98 }, { k: 'drain', x: 53.5, y: 8.98 }, { k: 'drain', x: 12.5, y: 8.98 },
      { k: 'stain', x: 35.5, y: 4.4, r: 0.4 }, { k: 'stain', x: 14, y: 10.3, r: 0.45 }, { k: 'stain', x: 41, y: 12.6, r: 0.4 }, { k: 'stain', x: 26, y: 11, r: 0.3 },
    ],
  },
  buildings: [...GAPS, ...HOUSES],
  props,
  bounds: { x0: 1, y0: 4, x1: 59, y1: 17 },
  points: {
    edgeR1: [58.6, 7.6], edgeR2: [58.6, 14.6], fromMayor: [57.6, 14.6], start: [26, 7.6],
    millerDoor: [6.5, 4.45], dempseyDoor: [15.6, 4.4], jasonDoor: [26, 4.45], aberDoor: [39.4, 4.45], beckerDoor: [49.5, 4.4], vaciaDoor: [57.5, 4.4],
    dempseySpot: [17.1, 4.9], aberSpot: [41.2, 4.5], becky1: [47.6, 7.7], becky2: [50.2, 7.9], becky3: [52.4, 7.6], becky4: [48.8, 8.4],
  },
  wander: [[10, 7.7], [20, 8.1], [32, 7.8], [44, 7.6], [54, 8.2], [12, 14.6], [28, 14.8], [42, 14.5], [55, 14.7]],
  edges: ['edgeR1', 'edgeR2'],
  pedDoors: [{ id: 'millerDoor', until: 23 }, { id: 'dempseyDoor', until: 22 }, { id: 'beckerDoor', until: 22 }],
  // poco tráfico y coches despacio (calle residencial)
  traffic: { lanes: [{ y: 10.45, dir: 1 }, { y: 12.55, dir: -1 }], x0: -9, x1: 68, speed: 0.55, every: 2.2 },
  // la puerta de casa de Jason (nº 33) siempre está abierta: lleva al salón (data/zonas/casa_salon.js)
  doors: [{ id: 'jasonDoor', x: 26, y: 4.3, r: 0.7, to: 'casaSalon', tx: 3.4, ty: 8.0, dir: 'N', label: 'Entrar en casa' },
    ...[[12.5, 12.5], [22.5, 21.5], [33.5, 32.5], [45.5, 44.5], [54.5, 53.5]].map(([x, tx]) => ({ id: 'patio' + Math.floor(x), x, y: 4.3, r: 0.8, to: 'patios', tx, ty: 15.6, dir: 'N', label: 'Pasar a los patios' }))], // pasillos entre casas → patios traseros
  sideExits: { right: { to: 'mayorOeste', tx: 72, ty: 5.4, dir: 'S' } },
  exits: [{ y: 16.4, x0: 7.6, x1: 10.4, to: 'elmBaja', tx: 1.9, ty: 15.2, dir: 'E', label: 'Bajar a Elm baja' }], // escalones del seto de enfrente
  // qué casas tienen la luz encendida (lienzo emisivo de las fachadas)
  openAt: ha => ({ casaMiller: ha < 23, casaDempsey: ha < 22.5, casaJason: true, casaAbernathy: ha < 24.5, casaBecker: ha < 22, casaVacia: true }),
  tick: elmTick,
  lights: [
    ...BACK_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 8.0, z: 58, color: 0xffd394, r: 110, glow: 1, refl: 1, flicker: x === 43 ? 0.3 : 0, id: 'elmLamp' + x })),
    ...FRONT_LAMPS.map(x => ({ kind: 'lamp', x: x + 0.5, y: 15.0, z: 58, color: 0xffd394, r: 100, glow: 1, refl: 1, id: 'elmLampF' + x })),
    // luz del porche de Jason (siempre encendida de noche) y otros porches
    { kind: 'night', x: 26, y: 4.0, z: 40, color: 0xffe0a0, r: 64, glow: 0.9, id: 'jasonPorch' },
    { kind: 'night', x: 39.4, y: 4.0, z: 40, color: 0xffd890, r: 50, glow: 0.6 },
    { kind: 'night', x: 35.6, y: 3.5, z: 30, color: 0xffe0a0, r: 40, glow: 0.5 },
    // ventanas encendidas que tiñen los jardines
    { kind: 'shop', b: 'casaJason', x: 29.6, y: 3.7, color: 0xffd8a0, r: 46 }, { kind: 'shop', b: 'casaMiller', x: 10.4, y: 3.7, color: 0xffd0a0, r: 44 },
    { kind: 'shop', b: 'casaDempsey', x: 18.8, y: 3.7, color: 0x9ab8ff, r: 44 }, { kind: 'shop', b: 'casaBecker', x: 51.7, y: 3.7, color: 0xa8c0ff, r: 40 },
    { kind: 'shop', b: 'casaAbernathy', x: 42.9, y: 3.7, color: 0xffc8a0, r: 40 },
    ...[8, 10, 12, 14].map(y => ({ kind: 'blink', x: 1.5, y: y + 0.6, z: 20, color: 0xff9020, r: 26, glow: 0.6 })),
  ],
  interact: [
    { id: 'jasonMail', x: 25.5, y: 6.6, r: 0.9, label: 'Buzón de casa' },
    { id: 'jasonBike', x: 29.8, y: 4.6, r: 1.0, label: 'Tu bici' },
    { id: 'jasonWindow', x: 30.9, y: 4.3, r: 0.7, label: 'Ventana del salón' },
    { id: 'elmDog', x: 52.2, y: 5.2, r: 1.2, label: 'Perro' },
    { id: 'maxHouse', x: 9.8, y: 4.6, r: 1.0, label: 'Caseta vacía' },
    { id: 'elmFlyer', x: 16.5, y: 7.6, r: 0.9, label: 'Cartel en el poste' },
    { id: 'elmSprinkler', x: 18.5, y: 5.2, r: 0.9, label: 'Aspersor' },
    { id: 'elmFlamingo', x: 40.5, y: 5.6, r: 0.9, label: 'Flamenco de plástico' },
    { id: 'elmForSale', x: 58.4, y: 5.6, r: 1.0, label: 'Cartel «FOR SALE»' },
    { id: 'vaciaDoor', x: 57.5, y: 4.3, r: 0.8, label: 'Casa vacía' },
    { id: 'elmDrain', x: 30.5, y: 8.4, r: 0.9, label: 'Alcantarilla' },
    { id: 'elmDeadEnd', x: 2.5, y: 8.4, r: 1.0, label: 'Fin de la calle' },
    { id: 'elmBarrier', x: 2.2, y: 11.5, r: 1.3, label: 'Fin de la calle' },
    { id: 'elmHoop', x: 35.6, y: 6.2, r: 1.0, label: 'Canasta' },
    ...PORCH.filter(x => x !== 26 && x !== 57.5).map((x, i) => ({ id: 'elmDoor', x, y: 4.3, r: 0.7, label: 'Llamar a la puerta', house: i })),
  ],
  music: { day: 'streetDay', night: 'streetNight' },
};
