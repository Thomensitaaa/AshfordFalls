// ===== Patios traseros de Elm Street =====
// Detrás de las casas de la acera norte de Elm (mismas x que en Elm). Al fondo, el canal de Elm corre
// hacia el embalse y, más allá, el bosque; a lo lejos, a la izquierda, los Trece Arcos camino de la escuela.
// Cada patio tiene su valla; a algunas les falta una tabla: el atajo de Kevin para cruzar sin pasar por la calle.
// Se entra por los pasillos entre las casas (huecos de Elm) y se vuelve por ellos.
const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

// pasillos entre casas (salida a Elm): x 12–13, 21–22, 32–33, 44–45, 53–54
const PASOS = [[12, 13], [21, 22], [32, 33], [44, 45], [53, 54]];
const enPaso = x => PASOS.some(([a, b]) => x >= a && x <= b);
// vallas entre patios (de canto), con la tabla que falta en una fila
const VALLAS = { 13: 11, 22: 9, 33: 12, 45: 10, 54: 13 };
for (const [vx, hole] of Object.entries(VALLAS)) for (let y = 7; y <= 15; y++) add('picketv', +vx, y, y === hole ? { hole: true, block: false, id: 'hole' + vx } : {});
// porches traseros de cada casa y valla del fondo
const PORCHES = { 6: '#d8b45a', 16: '#7e9a74', 26: '#5a80b8', 38: '#ddd0a8', 48: '#a84a3c', 56: '#8c9096' };
for (const [px, col] of Object.entries(PORCHES)) add('backporch', +px, 16, { color: col, fw: 2, lit: +px !== 56, id: 'porch' + px });
for (let x = 0; x < 60; x++) if (!enPaso(x) && !Object.keys(PORCHES).some(p => x === +p || x === +p + 1)) add('picket', x, 16, { color: '#e8e2d2' });
// orilla del canal: setos bajos con huecos
[2, 9, 15, 28, 35, 42, 50, 57].forEach((x, i) => add('shrub', x, 6, { w: 7 + (i % 3), h: 6 + (i % 2) * 2, deco: true })); // matas en la orilla
for (let y = 7; y < 16; y++) { add('hedge', 0, y); add('hedge', 59, y); }
// patio de los Miller (x 1–12): la caseta de Max
add('dog', 3, 9, { empty: true, id: 'max' });                       // la caseta vieja de Max (ahora duerme delante)
add('bbq', 9, 8); add('gnome', 10, 13, { block: false, deco: true }); add('bin', 11, 15, { color: '#7a8088' });
// patio de los Dempsey (x 14–21): caseta con candado y piscina hinchable
add('shed', 15, 8, { fw: 2, lock: true, id: 'shedDempsey' }); add('kiddiepool', 19, 12, { id: 'pool' }); add('shrub', 20, 8, { w: 8, h: 8, flower: '#e8609a' });
// patio de los Dalton (x 23–32): cajas de la mudanza y la colada de mamá
add('cajas', 24, 13, { label: 'JASON', id: 'cajasJason' }); add('cajas', 30, 9, { label: 'COCINA' });
add('clothesline', 26, 10, { fw: 2, seed: 21, cols: ['#f4f0e6', '#c8d8e8', '#f4f0e6', '#8a2a3a'], id: 'colada' });
// patio de los Abernathy (x 34–44): columpio que se mueve solo, tendedero de niño
add('swing', 36, 9, { fw: 2, frames: 6, fps: 2, id: 'swing' });
add('clothesline', 40, 12, { fw: 2, seed: 33, cols: ['#6a9ad8', '#f0d060', '#e8a0b8'], wet: true, id: 'ropaNinos' });
add('gnome', 43, 8, { block: false, deco: true });
// patio de los Becker (x 46–53)
add('bbq', 47, 9); add('shed', 50, 8, { fw: 2, color: '#6a7a5a' }); add('bin', 52, 15, { color: '#6a7078', trash: true });
// patio de la casa vacía (x 55–58): maleza
[[55, 9], [57, 11], [56, 13], [58, 8]].forEach(([x, y], i) => add('shrub', x, y, { w: 9 + i, h: 10 + i, flower: i === 2 ? '#c86ae0' : null }));
add('fir', 57, 14, { h: 70, seed: 611, fade: true });
// árboles de los patios
[[8, 12, 601], [29, 14, 602], [41, 15, 603], [18, 15, 604]].forEach(([x, y, seed]) => add('tree', x, y, { seed, fade: true, blossom: seed === 603 }));

export const PATIOS = {
  id: 'patios', name: 'Patios de Elm', w: 60, h: 18, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 70, y1: 28 },
  cam: { top: -110, margen: 10 },
  groundAt(x, y) {
    if (y < 4) return 'grass';
    if (y < 6) return 'canal';
    if (y < 7) return 'canaledge';
    if (y >= 17) return 'grass';
    if (enPaso(x) && y >= 15) return 'concrete';
    if ((x === 24 || x === 25) && y >= 13) return 'dirt';
    return 'grass';
  },
  groundDeco: { ao: (fx, fy) => (fy >= 6.9 && fy < 7.3 ? (7.3 - fy) * 0.8 : 0), decals: [{ k: 'stain', x: 19.5, y: 12.6, r: 1.1 }, { k: 'stain', x: 36.5, y: 10.4, r: 0.9 }] },
  buildings: [{ id: 'bosque', gap: 'bosque', x0: 0, x1: 60, D: 4, H: 130, seed: 621 }],
  props,
  bounds: { x0: 1, y0: 7, x1: 59, y1: 17 },
  exits: PASOS.map(([a, b]) => ({ y: 16.4, x0: a - 0.4, x1: b + 1.4, to: 'elm', tx: { 12: 12.5, 21: 22.5, 32: 33.5, 44: 45.5, 53: 54.5 }[a], ty: 4.7, dir: 'S', label: 'Volver a Elm Street' })),
  points: { start: [26.5, 15.6], edgeS: [26.5, 15.6] },
  wander: [[5, 11], [17, 10], [27, 12], [39, 11], [49, 12], [56, 10]],
  shelter: [[7, 15.4], [17, 15.4], [27, 15.4], [39, 15.4], [49, 15.4]],
  patrol: [[13, 15.4], [27, 12], [45, 15.4], [27, 12], [13, 15.4]],
  edges: [],
  lights: [
    ...Object.keys(PORCHES).filter(p => +p !== 56).map(px => ({ kind: 'night', x: +px + 1.2, y: 16.2, z: 34, color: 0xffe0a0, r: 60, glow: 0.7, flicker: +px === 38 ? 0.4 : 0 })),
    { kind: 'night', x: 26.5, y: 15.4, color: 0xffe0a0, r: 70 },
  ],
  interact: [
    { id: 'max', x: 3.8, y: 9.6, r: 1.2, label: 'Caseta vieja' },
    { id: 'shedDempsey', x: 16, y: 9.4, r: 1.2, label: 'Caseta con candado' },
    { id: 'pool', x: 19.5, y: 12.8, r: 1.2, label: 'Piscina hinchable' },
    { id: 'cajasJason', x: 24.6, y: 14, r: 1.0, label: 'Tus cajas' },
    { id: 'colada', x: 27, y: 11, r: 1.2, label: 'La colada de mamá' },
    { id: 'porch26', x: 27, y: 15.6, r: 1.0, label: 'Puerta de atrás de casa' },
    { id: 'swing', x: 37, y: 10, r: 1.2, label: 'Columpio' },
    { id: 'ropaNinos', x: 41, y: 13, r: 1.2, label: 'Ropa tendida' },
    ...[4, 10, 18, 25, 31, 39, 47, 52].map(x => ({ id: 'canal', x: x + 0.5, y: 7.1, r: 1.3, label: 'Mirar el canal' })),
    { id: 'vacia', x: 56.5, y: 12, r: 2.0, label: 'Patio de la casa vacía' },
    ...Object.entries(VALLAS).map(([vx, hole]) => ({ id: 'hole', x: +vx + 0.5, y: hole + 0.5, r: 0.8, label: 'Tabla suelta' })),
  ],
  music: { day: 'streetDay', night: 'streetNight' },
};
