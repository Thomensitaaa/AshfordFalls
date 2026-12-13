// ===== Proyección lateral 2.5D (vista de lado, estilo beat 'em up) =====
// El mundo sigue en tiles: x = a lo largo de la calle, y = profundidad (0 = fondo, crece hacia la cámara).
// Coordenadas «nativas» (las de los pintores de decorado): 16 px por tile en x y 6 px por tile en y.
// El decorado se dibuja a escala WS (x2) para que encaje con los personajes del modelo 2 (≈24×46 px).
export const WS = 2;
export const TXN = 16, TYN = 6;
export const TW = TXN * WS, TH = TYN * WS;
// tile -> píxel nativo de decorado
export const toN = (x, y, z = 0) => [x * TXN, y * TYN - z];
export const fromN = (sx, sy) => [sx / TXN, sy / TYN];
// tile -> píxel de mundo (el que usan cámara, personajes y luces). z en píxeles nativos.
export const toS = (x, y, z = 0) => [x * TW, (y * TYN - z) * WS];
export const fromS = (sx, sy) => [sx / TW, sy / TH];

// Entrada de pantalla -> vector en tiles. En profundidad se anda algo más rápido en tiles
// para que en pantalla no parezca a cámara lenta.
export function tileDirFromInput(ix, iy) {
  const l = Math.hypot(ix, iy);
  return l > 0 ? [ix / l, iy / l * 1.25] : [0, 0];
}
export const DIRS = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'];
// Vector en tiles -> dirección. De lado manda casi siempre el perfil; de frente/espaldas solo
// cuando el movimiento es claramente en profundidad.
export function dirFromTile(vx, vy) {
  const sx = vx * TW, sy = vy * TH * 1.6;
  if (Math.abs(sx) >= Math.abs(sy)) return sx >= 0 ? 'E' : 'W';
  return sy >= 0 ? 'S' : 'N';
}
export const DIR_VEC = {
  E: [1, 0], SE: [0.7071, 0.7071], S: [0, 1], SW: [-0.7071, 0.7071], W: [-1, 0], NW: [-0.7071, -0.7071], N: [0, -1], NE: [0.7071, -0.7071],
};
// Vistas pintadas por el generador antiguo: S, SE, E, NE, N. De lado solo hay perfil (E reflejado para W).
export const VIEW = { E: ['E', 1], SE: ['E', 1], S: ['S', 1], SW: ['E', -1], W: ['E', -1], NW: ['E', -1], N: ['N', 1], NE: ['E', 1] };
// Hojas del modelo 2: filas S, N, E, W (W ya viene pintada).
export const VIEW4 = { E: 'E', SE: 'E', NE: 'E', W: 'W', SW: 'W', NW: 'W', S: 'S', N: 'N' };
