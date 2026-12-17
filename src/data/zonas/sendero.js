// ===== Sendero de la ladera =====
// Baja desde la verja del final de Elm baja (oeste) hasta la orilla del embalse (este), entre abetos y pinos altos.
// Farolas viejas del condado, de poste de madera: fallan, parpadean y a veces se apagan todas a la vez (apagones,
// engine/sendero.js). Una está rota. De noche hay un Rezagado: solo avanza a oscuras y cuando no lo miras.
import { rng } from '../../util.js';
const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

// el camino serpentea un poco: centro de la senda en cada columna
export const centroSenda = x => 8.2 + Math.sin(x / 7) * 1.1;

export const FAROLAS_SENDERO = [5, 15, 26, 37, 48, 58];        // la de 37 está rota
FAROLAS_SENDERO.forEach((x, i) => add('farolaSendero', x, 5, { id: 'sdLamp' + i, num: 12 + i, rota: x === 37, light: x === 37 ? null : 'lamp' }));
add('cartelSendero', 2, 5, { id: 'cartelSendero' });
add('troncoCaido', 20, 11, { len: 3, fw: 3, id: 'tronco' });
add('roca', 31, 5, { w: 9, h: 7 }); add('roca', 44, 11, { w: 6, h: 5 }); add('roca', 53, 5, { w: 7, h: 6, musgo: false });
add('tocon', 11, 11, { w: 5, h: 6 }); add('tocon', 40, 5);
// barandilla de troncos del lado del barranco (abajo)
for (let x = 0; x < 64; x++) add('barandaTronco', x, 12, { block: true });
// abetos del borde de arriba (se transparentan al pasar por detrás)
[[8, 4, 801], [22, 4, 802], [34, 4, 803], [51, 4, 804], [62, 4, 805]].forEach(([x, y, seed]) => add('fir', x, y, { seed, h: 86, fade: true }));
// bosque por debajo del barranco (decorado)
const rr = rng(131);
for (let x = -8; x < 72; x += 2 + Math.floor(rr() * 3)) for (const y of [15, 18, 21]) if (rr() > 0.4) add('fir', x + Math.floor(rr() * 2), y + Math.floor(rr() * 2), { seed: x * 11 + y, h: 40 + Math.floor(rr() * 26), deco: true, dark: true });

export const SENDERO = {
  id: 'sendero', name: 'Sendero de la ladera', w: 64, h: 14, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 74, y1: 24 },
  cam: { top: -90, margen: 46 },
  groundAt(x, y) {
    if (y < 4 || y >= 12) return 'maleza';
    return Math.abs(y + 0.5 - centroSenda(x + 0.5)) < 1.6 ? 'senda' : 'maleza';
  },
  groundDeco: { ao: (fx, fy) => (fy >= 3.9 && fy < 4.6 ? (4.6 - fy) * 0.8 : 0) },
  buildings: [
    { id: 'sdBosque1', gap: 'laderaBosque', x0: 0, x1: 40, D: 4, H: 220, seed: 811, baja: 0.6 },
    { id: 'sdBosque2', gap: 'laderaBosque', x0: 40, x1: 64, D: 4, H: 200, seed: 821, baja: 0.8, claro: [0.35, 0.85] },
  ],
  props,
  bounds: { x0: 1, y0: 4, x1: 63, y1: 12 },
  sideExits: { left: { to: 'elmBaja', tx: 44.6, ty: 14.4, dir: 'W' }, right: { to: 'orilla', tx: 1.6, ty: 9, dir: 'E' } },
  points: { fromElm: [1.8, 8.4], fromOrilla: [62.2, 8.6], nido: [33.5, 5.6] },
  patrol: [[2, 8], [20, 9], [40, 8], [60, 9]],
  lights: FAROLAS_SENDERO.map((x, i) => x === 37 ? null : { kind: 'lamp', x: x + 1.25, y: 6.4, z: 70, color: 0xffd08a, r: 104, glow: 1, flicker: [0, 0.25, 0, 0.35, 0.15, 0.2][i], id: 'sdLamp' + i }).filter(Boolean),
  interact: [
    { id: 'cartelSendero', x: 2.5, y: 5.6, r: 0.9, label: 'Cartel' },
    { id: 'farolaRota', x: 37.5, y: 5.6, r: 0.9, label: 'Farola' },
    { id: 'tronco', x: 21.5, y: 10.2, r: 1.4, label: 'Tronco caído' },
  ],
  music: { day: 'streetNight', night: 'streetNight' },
};
