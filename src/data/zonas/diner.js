// ===== Interior de Dot's Diner =====
// Barra roja con taburetes, la cocina detrás (plancha, nevera y la ventanilla), reservados a la derecha y la gramola.
// Dot atiende detrás de la barra; Earl cocina en la plancha y Vern, un camionero, se sienta en la barra
// (ver data/npcs.js y data/npcs_diner.js). Abierto hasta las 23 h.
const dp = [];
const d = (kind, x, y, p = {}) => dp.push({ kind, x, y, ...p });
// cocina detrás de la barra
d('neveraDiner', 0, 0, { light: 'power' }); d('plancha', 1, 0, { fw: 2 });
// barra (fila 2) y taburetes (fila 3, no bloquean)
['servilletero', 'caja', 'periodico', 'tarta', 'servilletero', 'cafe', 'batidora'].forEach((v, i) => d('barraDiner', 1 + i, 2, { v, seed: i + 1, end: i === 0 ? 'L' : i === 6 ? 'R' : null }));
for (let i = 1; i <= 7; i++) d('taburete', i, 3, { block: false });
// reservados a la derecha y gramola
d('reservado', 10, 1, { fw: 3, reserved: true }); d('reservado', 10, 4, { fw: 3, cups: true }); d('reservado', 1, 6, { fw: 3, c: '#b8283c' });
d('gramola', 13, 6, { light: 'power' });
d('perchero', 9, 7, { block: false, deco: true });
// libro de la biblioteca olvidado en el reservado (misión «Libros sin devolver»)
d('libroBib', 2, 6, { alto: 17, a: 0.15, block: false, deco: true, visibleIf: libroVisible('libroBib1') });

export const DINER = {
  id: 'diner', name: "Dot's Diner", w: 14, h: 8, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 14, y1: 8 },
  groundAt() { return 'checker'; },
  groundDeco: { ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0) },
  room: { W: 14, D: 8, H: 72, paintBack: (x, ex, W, H) => DINER_BACK(x, ex, W, H), paintLeft: (x, ex, W, H) => { x.fillStyle = '#d8ceb0'; x.fillRect(0, 0, W, H); } },
  props: dp,
  bounds: { x0: 0, y0: 0, x1: 14, y1: 8 },
  exit: { x0: 6.2, x1: 7.8, y: 7.62, to: 'street', tx: 23.5, ty: 5.0, dir: 'S', label: 'Salir a la calle' },
  edges: ['door'],
  points: { door: [7.0, 7.4], entry: [7.0, 6.9], earl1: [1.6, 1.0], earl2: [2.6, 1.0], earl3: [2.0, 1.1], dotBar1: [2.4, 3.9], dotBar2: [6.4, 3.9], dotBar3: [8.6, 2.6], dotBar4: [8.6, 4.3], vernSeat: [5.0, 3.35] },
  lights: [
    { kind: 'ceiling', x: 3.5, y: 3.0, z: 70, color: 0xffe0b0, r: 130, k: 0.3 }, { kind: 'ceiling', x: 10.5, y: 3.5, z: 70, color: 0xffe0b0, r: 130, k: 0.3 },
    { kind: 'always', x: 6.5, y: 0.3, z: 62, color: 0xff5a6a, r: 60, glow: 0.4 },
    { kind: 'power', x: 2.0, y: 0.6, z: 24, color: 0xff8a3a, r: 46, glow: 0.35 },
    { kind: 'power', x: 13.5, y: 6.5, z: 30, color: 0xffb060, r: 44, glow: 0.4 },
    { kind: 'always', x: 7.0, y: 7.9, z: 10, color: 0xff3030, r: 30, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'libroBib1', x: 2.35, y: 6.6, r: 1.1, label: 'Libro olvidado', pri: -0.4, when: libroVisible('libroBib1') },
    { id: 'dinMenu', x: 7.5, y: 1.5, r: 1.6, label: 'Pizarra del menú', pri: 0.2 },
    { id: 'dinCocina', x: 2.5, y: 2.2, r: 1.5, label: 'Ventanilla de la cocina', pri: 0.3 },
    { id: 'dinCaja', x: 2.5, y: 2.8, r: 0.8, label: 'Caja registradora' },
    { id: 'dinPeriodico', x: 3.5, y: 2.8, r: 0.8, label: 'Periódico' },
    { id: 'dinTartas', x: 4.5, y: 2.8, r: 0.8, label: 'Tartas' },
    { id: 'dinCafe', x: 6.5, y: 2.8, r: 0.8, label: 'Cafetera' },
    { id: 'dinBatidora', x: 7.5, y: 2.8, r: 0.8, label: 'Batidora' },
    { id: 'dinTablon', x: 10.5, y: 0.6, r: 1.4, label: 'Tablón de corcho' },
    { id: 'dinFotos', x: 12.8, y: 0.6, r: 1.3, label: 'Fotos enmarcadas' },
    { id: 'dinReservado', x: 11.5, y: 2.0, r: 1.2, label: 'Reservado' },
    { id: 'dinMesa', x: 11.5, y: 5.0, r: 1.2, label: 'Mesa' },
    { id: 'dinMesa2', x: 2.5, y: 7.0, r: 1.2, label: 'Mesa' },
    { id: 'dinGramola', x: 13.5, y: 7.2, r: 1.2, label: 'Gramola' },
    { id: 'dinPerchero', x: 9.5, y: 7.4, r: 0.9, label: 'Perchero' },
    { id: 'dinReloj', x: 10.0, y: 0.3, r: 1.0, label: 'Reloj', pri: 0.4 },
  ],
  music: { day: 'diner', night: 'diner' },
};
import { libroVisible } from '../secundarias.js';
import { paintDinerBack as DINER_BACK } from '../../art/diner.js';
