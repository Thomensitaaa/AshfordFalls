// ===== Orilla del embalse =====
// Al final del sendero de la ladera (que llega por el oeste). El embalse está bajo: deja al aire el fondo de barro
// agrietado, con barcas varadas, tocones, postes de cerca y un buzón del pueblo viejo. Al este, el agua y el
// embarcadero viejo que se mete en ella. Al fondo, en el agua, el campanario de la iglesia del pueblo inundado.
// Los sonámbulos caminan hacia aquí (REGLAS): si llegan al agua antes de las 3:33, desaparecen.
const props = [];
const add = (kind, x, y, p = {}) => props.push({ kind, x, y, ...p });

export const ORILLA_AGUA = 43;       // a partir de aquí, el agua
export const MUELLE = { x0: 40, x1: 54, y0: 8, y1: 10 };   // el embarcadero (filas 8 y 9): se puede caminar por él

add('cartelEmbalse', 3, 5, { id: 'cartelEmbalse' });
add('farolaSendero', 37, 5, { id: 'orLamp', num: 18, light: 'lamp' });
add('embarcadero', 40, 9, { len: 14, fw: 14, block: false, key: 7, id: 'embarcadero' });
// agua profunda: bloqueada salvo el embarcadero
for (let x = 43; x < 56; x++) for (let y = 4; y < 13; y++) if (y < 8 || y > 9) add('bloque', x, y, { deco: false });
add('barcaVarada', 7, 7, { fw: 3, color: '#4a6a7a', seed: 1, id: 'barca' });
add('barcaVarada', 23, 11, { fw: 3, color: '#8a3a2a', vuelta: true, seed: 2 });
add('barcaVarada', 32, 6, { fw: 3, color: '#4a6a4a', seed: 3 });
add('tocon', 12, 5); add('tocon', 19, 7, { w: 5, h: 6 }); add('tocon', 29, 10, { w: 7, h: 7 }); add('tocon', 36, 11, { w: 4, h: 5 });
for (const x of [14, 15, 16, 17]) add('posteViejo', x, 10, { block: false });
add('buzonViejo', 27, 6, { id: 'buzonViejo' });
add('roca', 40, 12, { w: 8, h: 5, musgo: false });
[[1, 4, 901]].forEach(([x, y, seed]) => add('fir', x, y, { seed, h: 90, fade: true }));

export const ORILLA = {
  id: 'orilla', name: 'Orilla del embalse', w: 56, h: 15, outdoor: true,
  ext: { x0: -10, y0: -1, x1: 62, y1: 22 },
  cam: { top: -150, margen: 40 },
  groundAt(x, y) {
    if (x >= 43) return 'agua';
    if (y < 4 || x >= 41 || y >= 13) return 'fango';
    return 'barro';
  },
  groundDeco: { ao: (fx, fy) => (fy >= 3.9 && fy < 4.5 ? (4.5 - fy) * 0.6 : 0) },
  buildings: [
    { id: 'orVista', gap: 'embalseVista', x0: 0, x1: 56, D: 4, H: 170, seed: 911, torre: 0.83 },
  ],
  props,
  bounds: { x0: 1, y0: 4, x1: 55, y1: 13 },
  sideExits: { left: { to: 'sendero', tx: 62.2, ty: 8.6, dir: 'W' } },
  points: { fromSendero: [1.6, 9], finMuelle: [53.4, 9.0], embarcadero: [42.6, 9.0] },
  patrol: [[3, 9], [20, 8], [40, 10]],
  lights: [{ kind: 'lamp', x: 38.25, y: 6.4, z: 70, color: 0xffd08a, r: 96, glow: 1, flicker: 0.3, id: 'orLamp' }],
  interact: [
    { id: 'cartelEmbalse', x: 3.5, y: 5.6, r: 0.9, label: 'Cartel' },
    { id: 'barca', x: 8.5, y: 7.6, r: 1.4, label: 'Barca' },
    { id: 'buzonViejo', x: 27.5, y: 6.6, r: 0.9, label: 'Buzón' },
    { id: 'campanario', x: 47.0, y: 8.2, r: 2.2, label: 'El campanario', pri: 0.3 },
    { id: 'embarcadero', x: 42.0, y: 9.0, r: 1.2, label: 'Embarcadero' },
    { id: 'aguaEmbalse', x: 53.2, y: 9.0, r: 1.0, label: 'El agua' },
  ],
  music: { day: 'streetNight', night: 'streetNight' },
};
