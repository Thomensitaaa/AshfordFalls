// ===== Colina del Canal 9 · la falda =====
// Se llega desde la valla trasera de Fairhaven (oeste) por la carretera que sube al Canal 9. Al fondo, de oeste a
// este: el bosque, la casa del Sr. Whitaker (con su camioneta y el buzón), la vista de la colina con la emisora
// y la antena de luz roja arriba, y más bosque. La carretera sigue hacia el este, a la explanada de la emisora.
import { rng } from '../../util.js';
const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

add('car', 3, 5, { color: '#6a7a5a', model: 'pickup', id: 'camioneta' });          // la camioneta de Whitaker
add('rmail', 15, 7, { num: '1', color: '#5a5a4a', id: 'buzonWhit' });
add('cartelCanal9', 30, 7, { id: 'cartel9' });
add('posteCables', 22, 7); add('posteCables', 44, 7);
// quitamiedos del lado de la ladera (abajo), con captafaros cada 4 tramos
for (let x = 0; x < 56; x++) add('guardarrail', x, 13, { reflect: x % 4 === 1, block: true });
// bordes: abetos arriba y abajo de la carretera en los laterales
for (const y of [4, 5, 6, 7]) { add('hedge', 0, y); add('hedge', 55, y); }
[[1, 4, 701], [53, 5, 702], [41, 5, 703]].forEach(([x, y, seed]) => add('fir', x, y, { seed, h: 80, fade: true }));
const rr = rng(97);
for (let x = -8; x < 64; x += 2 + Math.floor(rr() * 3)) for (const y of [20, 23]) if (rr() > 0.5) add('fir', x + Math.floor(rr() * 2), y + Math.floor(rr() * 2), { seed: x * 7 + y, h: 34 + Math.floor(rr() * 20), deco: true, dark: true });

export const COLINA = {
  id: 'colina', name: 'Colina del Canal 9', w: 56, h: 16, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 66, y1: 26 },
  cam: { top: -220, margen: 8 },
  groundAt(x, y) {
    if (y >= 13 || y < 4) return 'grass';
    if (y >= 8 && y < 12) return 'road';
    if (y >= 7.4 && y < 8 || y >= 12) return 'arcen';
    if (x >= 9 && x < 10 && y >= 4) return 'dirt';                        // caminito hasta el porche
    if (x >= 2 && x < 5 && y >= 4) return 'arcen';                        // entrada de la camioneta
    return 'grass';
  },
  groundDeco: {
    lanes: 10, roadY: [8, 12],
    ao: (fx, fy) => (fy >= 3.9 && fy < 4.4 ? (4.4 - fy) * 0.9 : 0),
    decals: [{ k: 'stain', x: 18, y: 10.6, r: 0.5 }, { k: 'stain', x: 37, y: 9.2, r: 0.4 }],
  },
  buildings: [
    { id: 'clBosque', gap: 'feriaBosque', x0: 0, x1: 6, D: 4, H: 150, seed: 711 },
    { id: 'casaWhitaker', house: true, x0: 6, x1: 15, D: 4, seed: 721, roofType: 'gable', siding: '#9a9282', trim: '#d8d0bc', roof: '#4a4440',
      gableWin: 'round', antenna: 'R', chimney: 'L', brick: '#7a4a3a', door: 9.5, doorColor: '#3a4a5a', porch: [7.2, 12.2], porchLight: true,
      downWins: [13.4], upWins: 1, num: '1', shutters: '#3a3a34', curtains: ['#c8b890', '#8a9aa0'], litChance: 0.5, tvWin: 0 },
    { id: 'clVista', gap: 'colinaVista', x0: 15, x1: 42, D: 4, H: 230, seed: 731 },
    { id: 'clBosque2', gap: 'feriaBosque', x0: 42, x1: 56, D: 4, H: 150, seed: 741 },
  ],
  props,
  bounds: { x0: 1, y0: 4, x1: 55, y1: 12.6 },
  sideExits: { left: { to: 'fairhaven', tx: 68.2, ty: 10.3, dir: 'W' }, right: { to: 'emisora', tx: 1.6, ty: 10, dir: 'E' } },
  points: { fromFairhaven: [1.6, 10], start: [1.6, 10] },
  patrol: [[3, 10], [15, 9], [28, 11], [40, 9], [52, 10], [30, 6], [10, 6], [3, 10]],
  lights: [],
  interact: [
    { id: 'whitDoor', x: 9.5, y: 4.3, r: 0.8, label: 'Llamar a la puerta' },
    { id: 'whitVentana', x: 13.4, y: 4.3, r: 0.8, label: 'Ventana' },
    { id: 'buzonWhit', x: 15.5, y: 7.6, r: 0.9, label: 'Buzón' },
    { id: 'camioneta', x: 4.5, y: 6.0, r: 1.4, label: 'Camioneta' },
    { id: 'antenaCanal9', x: 30.0, y: 4.3, r: 3.0, label: 'La antena', pri: 0.3 },
    { id: 'cartel9', x: 30.5, y: 7.6, r: 0.9, label: 'Cartel de carretera' },
    { id: 'posteCables', x: 22.5, y: 7.6, r: 0.8, label: 'Poste' },
    { id: 'seccionador', x: 44.5, y: 7.6, r: 0.9, label: 'Seccionador' },   // el último poste de la curva (Día 2, tramo 4)
    { id: 'vistaPueblo', x: 24.0, y: 12.4, r: 3.0, label: 'Mirar abajo', pri: 0.4 },
  ],
  music: { day: 'streetNight', night: 'streetNight' },
};
