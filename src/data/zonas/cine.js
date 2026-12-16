// ===== Interior del Cine Rialto =====
// Vestíbulo de 1931 reformado en los 70 (x 0..10) y la pequeña Sala 2, recortada como una casa de muñecas (x 12..17).
import { libroVisible } from '../secundarias.js';
import { paintCineBack, paintLeftPlain } from '../../art/interiores.js';

const cp = [];
const c = (kind, x, y, p = {}) => cp.push({ kind, x, y, ...p });
// mostrador de chucherías y máquina de palomitas
c('candy', 0, 3, { v: 'end' }); c('candy', 1, 3, { v: 'soda', seed: 3, light: 'power' }); c('candy', 2, 3, { seed: 4, light: 'power' });
c('candy', 3, 3, { v: 'register', seed: 5, light: 'power' }); c('palomitera', 4, 3, { light: 'power' });
// cola de la Sala 1 (puerta pintada en la pared del fondo, x ≈ 7.4..9.5)
c('catenaria', 6, 3, { end: 'L' }); c('catenaria', 7, 3, { end: 'R' }); c('atril', 10, 3, { light: 'power' });
// zona de espera: bancos naranjas, cartelera, cenicero y la figura de Cosmic Cop
c('banqueta', 1, 7, { end: 'L' }); c('banqueta', 2, 7, { end: 'R' }); c('libroBib', 2, 7, { alto: 11, a: 0.35, block: false, deco: true, color: '#6a2a2a', visibleIf: libroVisible('libroBib3') }); // libro de la biblioteca (misión) c('cenicero', 3, 7);
c('cartelera', 8, 7, { title: 'FARO', color: '#2a6ab0', seed: 5, light: 'power' }); c('standee', 9, 7, { block: false });
c('plant', 0, 9); c('plant', 10, 9);
// Sala 2: pantalla, butacas y murete recortado con entrada en x = 12
// (sin tabique en x = 11: en vista lateral se veía como un poste; la sala se distingue por la moqueta y el murete)
c('pantalla', 13, 0, { part: 'L', block: false, light: 'flicker', id: 'screenL' }); c('pantalla', 15, 0, { part: 'R', block: false, light: 'flicker', id: 'screenR' });
for (const y of [3, 4, 5]) for (let x = 13; x <= 17; x++) c('butacas', x, y, { num: x === 13 });
[13, 14, 15, 16, 17].forEach(x => c('murobajo', x, 7, { sign: x === 17 ? 'SALA 2' : null, light: x === 17 ? 'power' : null }));

export const CINEMA = {
  id: 'cinema', name: 'Cine Rialto', w: 18, h: 10, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 18, y1: 10 },
  groundAt(x, y) { if (x >= 12 && y <= 6) return 'moquetaSala'; return 'moqueta'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0),
    decals: [{ k: 'rug', x: 5.5, y: 9.5, w: 0.9, h: 0.45 }],
  },
  room: { W: 18, D: 10, H: 70, paintBack: paintCineBack, paintLeft: paintLeftPlain('#4a1420') },
  // las puertas de cristal dan al vestíbulo; la Sala 2 queda en penumbra (y casi a oscuras de noche: solo la pantalla)
  ambiente: { escaparate: { x0: 0, x1: 11 }, zonas: [{ x0: 11.5, y0: 0, x1: 18, y1: 7.7, dia: [0.6, 0.54, 0.62], noche: [0.34, 0.28, 0.38] }] },
  props: cp,
  bounds: { x0: 0, y0: 0, x1: 18, y1: 10 },
  exit: { x0: 4.7, x1: 6.3, y: 9.62, to: 'street', tx: 49.5, ty: 5.0, dir: 'S', label: 'Salir a la calle' },
  edges: ['door'],
  points: {
    door: [5.5, 9.4], entry: [5.5, 8.9], margeIn: [2.2, 4.3],
    walt1: [2.6, 1.9], walt2: [7.2, 4.6], walt3: [12.5, 5.6], walt4: [6.0, 6.0], walt5: [12.5, 1.6],
  },
  lights: [
    // lámparas de araña del vestíbulo
    { kind: 'ceiling', x: 2.5, y: 4.5, z: 68, color: 0xffe2b0, r: 150, k: 0.45 }, { kind: 'ceiling', x: 7.5, y: 4.5, z: 68, color: 0xffe2b0, r: 150, k: 0.45 },
    { kind: 'ceiling', x: 5.0, y: 8.5, z: 68, color: 0xffe2b0, r: 140, k: 0.4 }, { kind: 'ceiling', x: 14.5, y: 8.6, z: 60, color: 0xffd8a0, r: 110, k: 0.3 },
    // vitrina y palomitas
    { kind: 'power', x: 2.5, y: 3.9, z: 20, color: 0xffd890, r: 60, glow: 0.4 },
    { kind: 'power', x: 4.5, y: 3.9, z: 34, color: 0xffc060, r: 60, glow: 0.6, id: 'popcornGlow' },
    // neón del logo y bombillas de los carteles
    { kind: 'always', x: 3.6, y: 0.4, z: 52, color: 0xff9a40, r: 70, glow: 0.6, id: 'rialtoNeon' },
    { kind: 'always', x: 8.3, y: 0.4, z: 62, color: 0xffd870, r: 50, glow: 0.4 },
    { kind: 'always', x: 8.5, y: 7.7, z: 30, color: 0xffe0a0, r: 40, glow: 0.4 },
    // Sala 2: la pantalla parpadea y tiñe la sala de rojo
    { kind: 'flicker', x: 14.5, y: 1.0, z: 40, color: 0xff6a50, r: 150, glow: 1, k: 0.8, flicker: 0.4, id: 'screenLight' },
    { kind: 'always', x: 11.9, y: 0.8, z: 46, color: 0xffc080, r: 30, glow: 0.5 }, { kind: 'always', x: 17.5, y: 0.8, z: 46, color: 0xffc080, r: 30, glow: 0.5 },
    { kind: 'always', x: 16.8, y: 0.4, z: 66, color: 0x40ff80, r: 28, glow: 0.4 },
    { kind: 'always', x: 17.0, y: 7.7, z: 10, color: 0xffd060, r: 30, glow: 0.3 },
    { kind: 'always', x: 5.5, y: 9.9, z: 10, color: 0xff3030, r: 34, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'libroBib3', x: 2.5, y: 7.5, r: 1.1, label: 'Libro olvidado', pri: -0.4, when: libroVisible('libroBib3') },
    { id: 'cinePalomitas', x: 4.5, y: 3.9, r: 1.0, label: 'Máquina de palomitas' },
    { id: 'cineChuches', x: 2.0, y: 3.9, r: 1.0, label: 'Vitrina de chucherías' },
    { id: 'cineCaja', x: 3.5, y: 3.9, r: 0.8, label: 'Caja registradora' },
    { id: 'cineCartelRoja', x: 1.3, y: 0.4, r: 1.3, label: 'Cartel de NOCHE ROJA' },
    { id: 'cineCartelCop', x: 5.9, y: 0.4, r: 1.0, label: 'Cartel de COSMIC COP' },
    { id: 'cineSala1', x: 8.4, y: 0.6, r: 1.3, label: 'Puertas de la Sala 1' },
    { id: 'cineCabina', x: 10.3, y: 0.4, r: 0.9, label: 'Puerta de la cabina' },
    { id: 'cineAtril', x: 10.5, y: 3.9, r: 0.9, label: 'Atril del acomodador' },
    { id: 'cineCartelera', x: 8.5, y: 7.6, r: 0.9, label: 'Cartel de PRONTO' },
    { id: 'cineCenicero', x: 3.5, y: 7.6, r: 0.8, label: 'Cenicero' },
    { id: 'cineBanco', x: 1.8, y: 7.6, r: 0.9, label: 'Banco' },
    { id: 'cineStandee', x: 9.5, y: 7.6, r: 0.8, label: 'Figura de Cosmic Cop' },
    { id: 'cinePantalla', x: 14.5, y: 2.2, r: 1.8, label: 'Mirar la pantalla' },
    { id: 'cineButaca', x: 12.6, y: 4.4, r: 0.9, label: 'Butacas' },
    { id: 'cineMoqueta', x: 7.5, y: 6.0, r: 0.6, label: 'Moqueta' },
  ],
  music: { day: 'cinema', night: 'cinema' },
};
