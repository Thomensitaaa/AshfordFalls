// ===== Calle Mayor · este: El Arco =====
// Uno de los Trece Arcos del acueducto cruza la calle por encima. Se pinta dos veces: el arco del fondo
// (hueco entre edificios, con la vista hacia el norte y la escalera de mantenimiento enjaulada) y su pareja
// en primer plano (prop grande que se transparenta al pasar por debajo). Además, el escaparate de teles.
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW } from '../util.js';
import { box } from './props.js';

const STONE = '#b4a68a', STONE_LT = '#cfc2a4', STONE_DK = '#8a7e66', MOSS = '#5a6a3a', JOINT = '#7a6e58';
const ctext = (f, t, X, w, Y, c) => pixelText(f, t, X + Math.max(0, Math.round((w - pixelTextW(t)) / 2)), Y, c);

// Arco de sillería: pilas a los lados, medio punto, enjutas, canal y pretil. (x0, y0) = esquina superior izquierda.
// front: true = la cara que mira a la cámara está en sombra (el arco delantero) y se ve el intradós.
function drawArch(x, ex, X0, Y0, W, H, front, seed) {
  const r = rng(seed);
  const pier = 28, R = (W - 2 * pier) / 2, cx = X0 + W / 2, spring = Y0 + H - 60;   // arranque del arco a 60 px del suelo
  const inside = (i, j) => { const dx = i - cx, dy = j - spring; return j >= spring ? Math.abs(dx) < R : dx * dx + dy * dy < R * R; };
  const base = front ? shade(STONE, -0.32) : STONE;
  for (let j = Y0; j < Y0 + H; j++) for (let i = X0; i < X0 + W; i++) {
    if (inside(i, j)) continue;
    const row = Math.floor((j - Y0) / 6), off = (row & 1) * 9;
    let c = base;
    if ((j - Y0) % 6 === 0 || ((i - X0 + off) % 18) === 0) c = front ? shade(JOINT, -0.3) : JOINT;
    else { const v = hash2((i - X0 + off) / 18 | 0, row, seed); if (v > 0.8) c = shade(base, 0.08); else if (v < 0.15) c = shade(base, -0.08); }
    rect(x, i, j, 1, 1, c);
  }
  // dovelas alrededor del arco y la clave con el sigilo
  for (let a = 0; a <= 180; a += 9) {
    const t = a * Math.PI / 180, ix = cx - Math.cos(t) * (R + 5), iy = spring - Math.sin(t) * (R + 5);
    rect(x, Math.round(ix) - 1, Math.round(iy) - 1, 2, 2, front ? shade(JOINT, -0.35) : JOINT);
  }
  const kx = Math.round(cx) - 6, ky = Math.round(spring - R - 12);
  rect(x, kx, ky, 12, 13, front ? shade(STONE_LT, -0.3) : STONE_LT); rect(x, kx, ky, 12, 1, JOINT);
  // el sigilo picado en la clave: un círculo con una cola (como un cometa)
  const sc = front ? '#4a4438' : '#5a5040';
  for (let k = 0; k < 360; k += 30) { const t = k * Math.PI / 180; rect(x, kx + 6 + Math.round(Math.cos(t) * 3), ky + 6 + Math.round(Math.sin(t) * 3), 1, 1, sc); }
  for (let k = 0; k < 4; k++) rect(x, kx + 2 - k, ky + 9 + k, 1, 1, sc);
  // intradós (bóveda vista desde abajo) en el arco delantero
  if (front) for (let a = 0; a <= 180; a += 1) { const t = a * Math.PI / 180; for (let d = 0; d < 7; d++) rect(x, Math.round(cx - Math.cos(t) * (R - d)), Math.round(spring - Math.sin(t) * (R - d)), 1, 1, d < 2 ? '#3a3428' : '#4e4636'); }
  if (front) for (const sx of [X0 + pier, X0 + W - pier - 7]) rect(x, sx, spring, 7, Y0 + H - spring, '#4e4636');
  // cornisa, canal y pretil
  const cy = Y0 + 22;
  rect(x, X0 - 2, cy, W + 4, 4, front ? shade(STONE_LT, -0.3) : STONE_LT); rect(x, X0 - 2, cy + 4, W + 4, 1, JOINT);
  rect(x, X0, Y0, W, 3, front ? shade(STONE_LT, -0.25) : STONE_LT);
  for (let i = X0 + 4; i < X0 + W - 4; i += 12) rect(x, i, Y0 + 3, 1, cy - Y0 - 3, JOINT);
  // musgo, manchas de agua y hierbas en las juntas
  for (let k = 0; k < 40; k++) { const i = X0 + Math.floor(r() * W), j = Y0 + 26 + Math.floor(r() * (H - 30)); if (inside(i, j)) continue; rect(x, i, j, 1 + Math.floor(r() * 2), 1, front ? '#3a4628' : MOSS); }
  for (let k = 0; k < 6; k++) { const i = X0 + 6 + Math.floor(r() * (W - 12)); if (inside(i, cy + 8)) continue; for (let j = 0; j < 10 + r() * 20; j++) rect(x, i, cy + 6 + j, 1, 1, front ? '#3a3428' : shade(STONE, -0.18)); }
  for (let k = 0; k < 8; k++) { const i = X0 + Math.floor(r() * W); rect(x, i, Y0 - 2, 1, 2, '#6a8a4a'); rect(x, i + 1, Y0 - 3, 1, 3, '#7a9a5a'); }
  // zócalo de las pilas
  for (const px of [X0, X0 + W - pier]) { rect(x, px - 2, Y0 + H - 10, pier + 4, 10, front ? shade(STONE_DK, -0.3) : STONE_DK); rect(x, px - 2, Y0 + H - 10, pier + 4, 1, front ? shade(STONE_LT, -0.3) : STONE_LT); }
  return { pier, R, cx, spring };
}

export const ARCO_GAPS = {
  // El Arco del fondo: por el hueco se ve la calle que sigue hacia el norte, el acueducto alejándose y los pinos
  arcoMayor(B, W, H, x, ex) {
    const r = rng(B.seed || 13), hz = H - 6;
    // vista a través del arco (lo pintado detrás queda recortado por las pilas)
    for (let i = 0; i < W; i++) for (let j = hz - 44; j < hz - 30; j++) rect(x, i, j, 1, 1, j % 3 ? '#2c4a3a' : '#22382e');
    for (let i = 0; i < W; i += 6) { const h = 12 + r() * 16; for (let j = 0; j < h; j++) { const hw = Math.round((j / h) * 4) + 1; rect(x, i + 3 - hw, hz - 44 - h + j, hw * 2, 1, '#2c4a3a'); } }
    // el acueducto que se aleja, pequeñito, de izquierda a derecha
    for (let k = 0; k < 9; k++) { const ax = 30 + k * 16, ay = hz - 48 - k; rect(x, ax, ay - 10, 16, 3, '#9a9078'); rect(x, ax + 1, ay - 7, 3, 9, '#9a9078'); rect(x, ax + 13, ay - 7, 3, 9, '#9a9078'); }
    // calle del norte con casas bajas
    rect(x, 0, hz - 30, W, 30, '#5a5a60'); rect(x, W / 2 - 1, hz - 28, 2, 26, '#c8c0a0');
    for (const [hx, c] of [[40, '#c8b8a0'], [60, '#8a9ab0'], [130, '#b8a888'], [150, '#a8b898']]) { rect(x, hx, hz - 44, 14, 14, c); poly(x, [[hx - 2, hz - 44], [hx + 7, hz - 52], [hx + 16, hz - 44]], '#5a4a4a'); rect(x, hx + 5, hz - 38, 4, 4, '#2a3248'); rect(ex, hx + 5, hz - 38, 4, 4, 'rgba(255,220,150,0.6)'); }
    const a = drawArch(x, ex, 0, H - 170, W, 170, false, B.seed || 13);
    // escalera de mantenimiento en la pila izquierda: peldaños de hierro, jaula y portezuela con candado
    const lx = 9, top = H - 170 + 22, bot = H - 4;
    for (let j = bot - 4; j > top; j -= 4) rect(x, lx, j, 10, 1, '#3a3a40');
    rect(x, lx - 1, top, 1, bot - top, '#2a2a30'); rect(x, lx + 10, top, 1, bot - top, '#2a2a30');
    for (let j = top + 10; j < bot - 34; j += 8) { rect(x, lx - 3, j, 16, 1, '#2a2a30'); rect(x, lx - 3, j, 1, 8, '#2a2a30'); rect(x, lx + 12, j, 1, 8, '#2a2a30'); }
    for (let i = lx - 3; i <= lx + 12; i += 3) rect(x, i, bot - 34, 1, 30, '#2a2a30');
    rect(x, lx - 3, bot - 34, 16, 1, '#2a2a30'); rect(x, lx - 3, bot - 19, 16, 1, '#2a2a30');
    rect(x, lx + 4, bot - 20, 4, 4, '#8a8a90'); rect(x, lx + 5, bot - 22, 2, 2, '#8a8a90');
    rect(x, lx - 2, bot - 46, 14, 8, '#c8a020'); ctext(x, '!', lx - 2, 14, bot - 45, '#1a1a1a');
    // placa del arco
    rect(x, a.cx - 30, H - 170 + 30, 60, 9, STONE_LT); rect(x, a.cx - 30, H - 170 + 38, 60, 1, JOINT); ctext(x, 'ARCO VII 1934', a.cx - 30, 60, H - 170 + 32, '#4a3e2a');
  },
};

export const ARCO_PAINTERS = {
  // Pareja delantera del Arco (12 tiles de ancho): pilas en el canal y la bóveda por encima de la calle
  arcoFrente(o) {
    const { x, ex, P } = o;
    const [X0, Yb] = P(0, 0.6, 0);
    drawArch(x, ex, Math.round(X0), Math.round(Yb) - 170, 192, 170, true, 77);
  },
  // Escaparate de la tienda de teles: tres televisores apilados con nieve (de noche brillan)
  tvEscaparate(o, p) {
    const { x, ex, P } = o;
    box(x, P, 0.05, 0.3, 0.95, 0.8, 0, 8, '#6a4a2a', '#5a3a20', '#3a2414');
    const tv = (a, z, w, h) => {
      const [tx, ty] = P(a, 0.75, z + h);
      rect(x, tx, ty, w, h, '#3a3030'); rect(x, tx + 1, ty + 1, w - 5, h - 2, '#1a1a1e');
      for (let j = 0; j < h - 4; j++) for (let i = 0; i < w - 7; i++) if (hash2(i + tx, j, a * 31 + z) > 0.45) { rect(x, tx + 2 + i, ty + 2 + j, 1, 1, '#5a5e66'); rect(ex, tx + 2 + i, ty + 2 + j, 1, 1, hash2(i, j, 9) > 0.5 ? '#c8d0e0' : '#7a8090'); }
      rect(x, tx + w - 3, ty + 2, 2, 1, '#c8a040'); rect(x, tx + w - 3, ty + 4, 2, 1, '#c8a040');
    };
    tv(0.08, 8, 15, 11); tv(0.5, 8, 13, 10); tv(0.25, 19, 14, 10);
    if (p.cartel) { const [cx, cy] = P(0.1, 0.8, 8); rect(x, cx, cy - 1, 12, 5, '#f4efe0'); pixelText(x, 'TV', cx + 3, cy - 1, '#c8283c'); }
  },
};
