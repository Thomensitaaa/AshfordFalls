// ===== Parque Fairhaven =====
// Parque de atracciones cerrado desde el 14 de agosto de 1979. Se entra desde la explanada del museo por un
// hueco de la valla (oeste). Al fondo, de oeste a este: la entrada principal encadenada con el arco de bombillas,
// la noria parada, la fachada de El Túnel (atracción de barcas, con el cauce seco), el bosque y la casa del
// generador. En la avenida: la taquilla vieja, los coches de choque, el carrusel y puestos abandonados.
// Abajo, la valla donde los padres de los 7 siguen pegando carteles.
import { rng } from '../../util.js';
import { fhObras } from '../dia3_estado.js';
const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

add('taquillaVieja', 5, 6, { id: 'taquillaVieja' });
// Día 3: obras de derribo (excavadora aparcada, conos delante de El Túnel y el aviso del Condado)
add('excavadora', 27, 6, { id: 'excavadora', visibleIf: fhObras });
add('conos', 33, 4, { block: false, visibleIf: fhObras });
add('avisoDemol', 37, 4, { id: 'fhAviso', visibleIf: fhObras });
[[9, 6], [26, 6], [44, 6], [62, 6], [14, 14], [40, 14], [56, 14]].forEach(([x, y]) => add('farolaParque', x, y));
add('chocones', 15, 9, { id: 'chocones' });
add('carrusel', 45, 9, { id: 'carrusel' });
add('puestoViejo', 24, 11, { label: 'RINGS', c1: '#3a6ab0', id: 'puesto1' });
add('puestoViejo', 52, 11, { label: 'DARTS', c1: '#c8a040', id: 'puesto2' });
add('barca', 34, 5, { n: '3', c: '#e8e0d0', block: false }); add('barca', 35, 7, { n: '7', c: '#d8c8b8', id: 'barca' });
add('cartelCaido', 29, 13, { t: 'FUN!', block: false }); add('cartelCaido', 58, 9, { t: 'EXIT', block: false });
add('trash', 11, 9); add('trash', 38, 12); add('bench', 21, 15); add('bench', 47, 15);
// la valla de abajo, con los carteles de los 7 (índices 0..6) y flores en algunos
const POSTERS = { 5: 0, 12: 1, 19: 2, 27: 3, 33: 4, 42: 5, 54: 6 };
for (let x = 0; x < 70; x++) add('vallaCarteles', x, 17, x in POSTERS ? { poster: POSTERS[x], flores: x === 12 || x === 33 || x === 54 } : {});
// bordes: maleza a la izquierda (salvo el hueco de la valla, y 9–11) y la valla trasera a la derecha
[4, 5, 6, 7, 8, 12, 13, 14, 15, 16].forEach(y => add('hedge', 0, y));
for (let y = 4; y <= 16; y++) if (y < 9 || y > 11) add('hedge', 69, y);   // hueco de la valla trasera (y 9–11) → colina
[[3, 13, 801], [30, 16, 802], [64, 15, 803], [66, 9, 804]].forEach(([x, y, seed]) => add('tree', x, y, { seed, fade: true }));
const rr = rng(83);
for (let x = -8; x < 78; x += 2 + Math.floor(rr() * 3)) for (const y of [23, 26]) if (rr() > 0.4) add('tree', x + Math.floor(rr() * 2), y + Math.floor(rr() * 2), { seed: x * 3 + y, deco: true });

export const FAIRHAVEN = {
  id: 'fairhaven', name: 'Parque Fairhaven', w: 70, h: 18, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 80, y1: 28 },
  cam: { top: -260, margen: 8 },                       // la noria es muy alta
  groundAt(x, y) {
    if (y >= 17 || y < 4) return 'grass';
    if (x >= 33.5 && x < 36.5 && y < 9) return 'cauce';
    if ((x >= 33 && x < 33.5 || x >= 36.5 && x < 37) && y < 9) return 'cauceBorde';
    if (x < 2.5 || x > 66) return 'grass';
    return 'asfaltoViejo';
  },
  groundDeco: {
    ao: (fx, fy) => (fy >= 3.9 && fy < 4.4 ? (4.4 - fy) * 0.9 : 0),
    decals: [{ k: 'stain', x: 18, y: 13, r: 0.6 }, { k: 'stain', x: 40, y: 10, r: 0.5 }, { k: 'manhole', x: 35, y: 10.4 }],
  },
  buildings: [
    { id: 'fhEntrada', gap: 'fhEntrada', x0: 0, x1: 12, D: 4, H: 150, seed: 811 },
    { id: 'fhNoria', gap: 'fhNoria', x0: 12, x1: 28, D: 4, H: 240, seed: 821 },
    { id: 'tunel', facade: 'tunel', x0: 28, x1: 42, D: 4, H: 92, wall: 'stucco', color: '#1a2450', trim: '#c8283c', roof: '#2a2a34', seed: 831, door: 35, openFrom: 0, openUntil: 0 },
    { id: 'fhBosque', gap: 'feriaBosque', x0: 42, x1: 52, D: 4, H: 150, seed: 841 },
    { id: 'generador', facade: 'generador', x0: 52, x1: 58, D: 4, H: 64, wall: 'stucco', color: '#8a8a84', trim: '#6a6a64', roof: '#4a4a50', seed: 851, door: 55 },
    { id: 'fhBosque2', gap: 'feriaBosque', x0: 58, x1: 70, D: 4, H: 150, seed: 861 },
  ],
  props,
  bounds: { x0: 1, y0: 4, x1: 69, y1: 17 },
  sideExits: { left: { to: 'feria', tx: 58.2, ty: 10.3, dir: 'W' }, right: { to: 'colina', tx: 1.6, ty: 10, dir: 'E' } },
  points: { fromFeria: [1.6, 10.3], start: [1.6, 10.3], obr1: [29.0, 8.6], obr2: [31.5, 10.4], obr3: [40.0, 9.0], obr4: [22.5, 9.4] },
  patrol: [[3, 10.3], [12, 7], [22, 13.5], [30, 9.6], [40, 7], [50, 13.5], [60, 8], [64, 13], [40, 15], [20, 15.5], [3, 10.3]],
  // Día 3, tramo 4: con el generador en marcha se encienden las farolas del parque y, a las 3:33, la bombilla roja
  // de la noria. Tipo 'never': solo las enciende st.lightOverride (data/dia3d.js).
  lights: [
    ...[[9, 6], [26, 6], [44, 6], [62, 6], [14, 14], [40, 14], [56, 14]].map(([x, y], i) => ({ kind: 'never', x: x + 0.5, y: y + 0.5, z: 46, color: 0xffd890, r: 130, k: 0.7, glow: 0.7, flicker: 0.05, id: 'fhFarola' + i })),
    { kind: 'never', x: 6, y: 4.2, z: 60, color: 0xffc870, r: 110, k: 0.5, glow: 0.8, id: 'fhArco' },
    { kind: 'never', x: 20, y: 4.0, z: 112, color: 0xff2020, r: 120, k: 0.6, glow: 1.6, id: 'fhNoriaRoja' },
  ],
  interact: [
    { id: 'fhEntrada', x: 6.0, y: 4.3, r: 2.0, label: 'Entrada principal', pri: 0.3 },
    { id: 'taquillaVieja', x: 5.5, y: 7.1, r: 1.0, label: 'Taquilla vieja' },
    { id: 'fhNoria', x: 20.0, y: 4.3, r: 2.6, label: 'La noria', pri: 0.3 },
    { id: 'chocones', x: 16.5, y: 11.2, r: 1.6, label: 'Coches de choque' },
    { id: 'tunelDoor', x: 35.0, y: 4.3, r: 1.2, label: 'El Túnel' },
    { id: 'fhAviso', x: 37.5, y: 4.9, r: 1.0, label: 'Aviso del Condado', when: fhObras },
    { id: 'excavadora', x: 28.5, y: 7.4, r: 1.5, label: 'Excavadora', when: fhObras },
    { id: 'barca', x: 35.5, y: 8.6, r: 1.1, label: 'Barca' },
    { id: 'cauce', x: 35.0, y: 9.6, r: 1.0, label: 'Cauce seco', pri: 0.4 },
    { id: 'carrusel', x: 46.5, y: 11.0, r: 1.6, label: 'Carrusel' },
    { id: 'puesto1', x: 25.0, y: 12.1, r: 1.0, label: 'Puesto abandonado' },
    { id: 'puesto2', x: 53.0, y: 12.1, r: 1.0, label: 'Puesto abandonado' },
    { id: 'generador', x: 55.5, y: 4.3, r: 1.0, label: 'Casa del generador' },
    { id: 'carteles7', x: 19.5, y: 16.5, r: 2.2, label: 'Carteles de la valla' },
    { id: 'carteles7b', x: 42.5, y: 16.5, r: 2.2, label: 'Carteles de la valla' },
    { id: 'vallaTrasera', x: 68.5, y: 10, r: 1.4, label: 'Valla trasera' },
  ],
  music: { day: 'streetNight', night: 'streetNight' },
};
