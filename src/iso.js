// ===== Proyección isométrica 2:1 =====
// Tile de 32x16 px. x crece hacia abajo-derecha, y hacia abajo-izquierda en pantalla.
export const TW = 32, TH = 16;
export const toS = (x, y, z = 0) => [(x - y) * 16, (x + y) * 8 - z];
export const fromS = (sx, sy) => [(sx / 16 + sy / 8) / 2, (sy / 8 - sx / 16) / 2];

// Dirección de entrada en pantalla -> vector unitario en coordenadas de tile
export function tileDirFromInput(ix, iy) {
  const dx = ix / 32 + iy / 16, dy = -ix / 32 + iy / 16;
  const l = Math.hypot(dx, dy);
  return l > 0 ? [dx / l, dy / l] : [0, 0];
}
export const DIRS = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'];
// Vector en tiles -> una de las 8 direcciones (en espacio de mundo, no de pantalla)
export function dirFromTile(vx, vy) {
  const sx = (vx - vy) * 16, sy = (vx + vy) * 16;
  const i = ((Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) % 8) + 8) % 8;
  return DIRS[i];
}
export const DIR_VEC = {
  E: [0.7071, -0.7071], SE: [1, 0], S: [0.7071, 0.7071], SW: [0, 1], W: [-0.7071, 0.7071], NW: [-1, 0], N: [-0.7071, -0.7071], NE: [0, -1],
};
// Las vistas pintadas son 5; las otras 3 se reflejan en horizontal
export const VIEW = { E: ['E', 1], SE: ['SE', 1], S: ['S', 1], SW: ['SE', -1], W: ['E', -1], NW: ['NE', -1], N: ['N', 1], NE: ['NE', 1] };
