// ===== Interior del Galaxy Arcade =====
// Pared del fondo: neón GALAXY con planeta, tabla de récords (R.V. arriba de todo… y PIP al final), póster de COMET RUN.
// Objetos: recreativas de frente (pantalla y marquesina emisivas), pinball, air hockey, mostrador de premios y cambio.
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW } from '../util.js';
import { box } from './props.js';

const box3 = (x, P, a0, b0, a1, b1, z0, z1, c) => box(x, P, a0, b0, a1, b1, z0, z1, shade(c, 0.12), c, shade(c, -0.25));
function face(o, a0, a1, b, z0, z1, draw) {
  const w = Math.round((a1 - a0) * 16), h = Math.round(z1 - z0);
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  draw(fx, fex, w, h);
  const [X, Y] = o.P(a0, b, z1);
  o.x.drawImage(f, Math.round(X), Math.round(Y)); o.ex.drawImage(fe, Math.round(X), Math.round(Y));
}
const top = (o, a0, a1, b0, b1, z, col) => poly(o.x, [o.P(a0, b0, z), o.P(a1, b0, z), o.P(a1, b1, z), o.P(a0, b1, z)], col);
const ctext = (f, t, X, w, Y, c) => pixelText(f, t, X + Math.max(0, Math.round((w - pixelTextW(t)) / 2)), Y, c);
const PINK = '#ff3cac', CYAN = '#28e0ff', YEL = '#ffe23c';

// ---------------------------------------------------------------- pared del fondo
export function paintArcadeBack(x, ex, W, H) {
  rect(x, 0, 0, W, H, '#140c2a');
  const r = rng(31);
  for (let k = 0; k < 90; k++) { const X = Math.floor(r() * W), Y = Math.floor(r() * (H - 30)); rect(x, X, Y, 1, 1, r() > 0.8 ? '#8a7ab0' : '#3a2a5a'); }
  rect(x, 0, 0, W, 2, '#0a0614'); rect(x, 0, 2, W, 1, PINK); rect(ex, 0, 2, W, 1, PINK);
  // zócalo de moqueta de pared con la franja de neón
  rect(x, 0, H - 30, W, 30, '#2a1a4a');
  for (let j = H - 28; j < H; j += 4) for (let i = (j >> 2) & 1 ? 2 : 0; i < W; i += 6) rect(x, i, j, 2, 1, (i + j) % 3 ? '#3a2a6a' : '#1e1238');
  rect(x, 0, H - 31, W, 1, CYAN); rect(ex, 0, H - 31, W, 1, CYAN); rect(x, 0, H - 3, W, 3, '#0a0614');
  // neón GALAXY ARCADE con planeta de anillos
  const cx = Math.round(W / 2), cy = 13;
  for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (i * i + j * j <= 25) { rect(x, cx - 46 + i, cy + j, 1, 1, '#3a1a5a'); if (i * i + j * j > 18) rect(ex, cx - 46 + i, cy + j, 1, 1, PINK); }
  for (let i = -9; i <= 9; i++) { const Y = cy + Math.round(i * 0.25); rect(x, cx - 46 + i, Y, 1, 1, CYAN); rect(ex, cx - 46 + i, Y, 1, 1, CYAN); }
  const t1 = 'GALAXY', t2 = 'ARCADE';
  pixelText(x, t1, cx - 34, cy - 7, '#a02070', 2); pixelText(ex, t1, cx - 34, cy - 7, PINK, 2);
  pixelText(x, t2, cx + 18, cy - 2, '#1a8aa0'); pixelText(ex, t2, cx + 18, cy - 2, CYAN);
  // tabla de récords de COMET RUN (a la izquierda)
  const bx = 6, by = 4, bw = 52, bh = 40;
  rect(x, bx - 1, by - 1, bw + 2, bh + 2, '#5a4a7a'); rect(x, bx, by, bw, bh, '#05030c');
  ctext(x, 'HI-SCORES', bx, bw, by + 2, YEL); rect(ex, bx + 4, by + 2, bw - 8, 5, 'rgba(255,226,60,0.35)');
  const rows = [['RV.', '98650', '#ffffff'], ['KEV', '71200', CYAN], ['ACE', '52300', CYAN], ['DAN', '40100', CYAN], ['PIP', '00333', '#c8283c']];
  rows.forEach(([n, s, c], k) => { const Y = by + 10 + k * 6; pixelText(x, (k + 1) + '', bx + 3, Y, '#8a7ab0'); pixelText(x, n, bx + 9, Y, c); pixelText(x, s, bx + bw - 23, Y, c); pixelText(ex, n, bx + 9, Y, k === 4 ? '#ff4040' : c); pixelText(ex, s, bx + bw - 23, Y, k === 4 ? '#ff4040' : c); });
  // póster de COMET RUN (a la derecha) y reloj
  const px = W - 44, py = 5, pw = 30, ph = 32;
  rect(x, px - 1, py - 1, pw + 2, ph + 2, '#f4efe0'); rect(x, px, py, pw, ph, '#0a1440');
  for (let k = 0; k < 14; k++) rect(x, px + Math.floor(hash2(k, 1, 7) * pw), py + Math.floor(hash2(k, 2, 7) * 20), 1, 1, '#ffffff');
  for (let k = 0; k < 12; k++) rect(x, px + 6 + k, py + 6 + Math.round(k * 0.5), 2, 1, k < 3 ? '#eaf6ff' : '#7ab0ff');
  rect(x, px + 4, py + 5, 3, 3, '#ffffff');
  rect(x, px, py + ph - 11, pw, 11, PINK); ctext(x, 'COMET', px, pw, py + ph - 10, YEL); ctext(x, 'RUN', px, pw, py + ph - 5, '#ffffff');
  const kx = W - 8, ky = 9;
  for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j <= 16) rect(x, kx + i, ky + j, 1, 1, i * i + j * j > 11 ? '#c8c0d8' : '#f4efe0');
  rect(x, kx, ky - 3, 1, 3, '#1a1a24'); rect(x, kx, ky, 2, 1, '#1a1a24');
  // puerta del sótano (esquina derecha, bajo el póster): metal pintado, cartel STAFF ONLY y candado
  const dx = W - 36, dw = 26, dy = H - 37;
  rect(x, dx - 2, dy - 2, dw + 4, H - 3 - dy + 2, '#0a0614'); rect(x, dx, dy, dw, H - 3 - dy, '#3a3450');
  rect(x, dx, dy, dw, 1, '#5a5478'); rect(x, dx, dy, 1, H - 3 - dy, '#4a4468'); rect(x, dx + dw - 1, dy, 1, H - 3 - dy, '#24203a');
  rect(x, dx + 2, dy + 4, dw - 4, 13, '#f4efe0'); ctext(x, 'STAFF', dx + 2, dw - 4, dy + 5, '#c8283c'); ctext(x, 'ONLY', dx + 2, dw - 4, dy + 11, '#c8283c');
  rect(x, dx + dw - 5, dy + 20, 3, 2, '#c8c0a8'); rect(x, dx + dw - 5, dy + 23, 3, 4, '#d8b048'); rect(x, dx + dw - 4, dy + 24, 1, 1, '#3a2a10');
  for (let j = dy + 20; j < H - 4; j += 6) rect(x, dx + 2, j, dw - 4, 1, '#34304a');
}

// ---------------------------------------------------------------- sótano del arcade (pared del fondo)
// Bloques de hormigón sudados, tuberías, el cuadro eléctrico de Lou, una rejilla de ventilación a la calle
// y un calendario parado en agosto de 1979 (el 14 marcado: El Túnel de Fairhaven).
export function paintArcadeSotanoBack(x, ex, W, H) {
  for (let j = 0; j < H; j += 8) for (let i = ((j / 8) & 1) * 10 - 10; i < W; i += 20) {
    const c = shade('#5a5862', (hash2(i, j, 43) - 0.5) * 0.16);
    rect(x, Math.max(0, i), j, 19, 7, c); rect(x, Math.max(0, i), j + 7, 20, 1, '#34323a'); rect(x, i + 19, j, 1, 8, '#34323a');
  }
  // humedad y salitre desde el suelo
  for (let i = 0; i < W; i++) { const hh = 8 + Math.round(5 * Math.sin(i / 9) + 4 * hash2(i, 0, 11)); for (let j = H - hh; j < H; j++) if (hash2(i, j, 13) > 0.35) rect(x, i, j, 1, 1, hash2(i, j, 3) > 0.8 ? '#8a8a80' : '#3e4440'); }
  // tuberías bajo el techo y bajante
  rect(x, 0, 5, W, 4, '#6a6058'); rect(x, 0, 5, W, 1, '#8a8078'); for (let i = 30; i < W; i += 46) rect(x, i, 4, 3, 6, '#3a342e');
  rect(x, 50, 11, W - 50, 2, '#8a5a3a'); rect(x, 50, 11, W - 50, 1, '#aa7a52');
  rect(x, 196, 9, 4, H - 12, '#5a5450'); rect(x, 196, 9, 1, H - 12, '#7a746e'); rect(x, 194, H - 6, 8, 3, '#3a3430');
  // rejilla de ventilación a la acera (de noche se cuela la luz de la calle)
  const vx = 112, vy = 3; rect(x, vx - 1, vy - 1, 26, 10, '#2a2a30'); for (let i = 0; i < 24; i += 3) { rect(x, vx + i, vy, 2, 8, '#14141a'); rect(ex, vx + i, vy, 2, 8, 'rgba(255,200,120,0.18)'); }
  // cuadro eléctrico con la nota de Lou
  const fx = 66, fy = 20; rect(x, fx, fy, 16, 22, '#4a4e56'); rect(x, fx + 1, fy + 1, 14, 20, '#6a6e76'); rect(x, fx + 7, fy + 1, 1, 20, '#3a3e46');
  rect(x, fx + 12, fy + 9, 2, 4, '#2a2a2e'); rect(x, fx + 3, fy + 6, 8, 10, '#f4efe0'); for (let k = 0; k < 4; k++) rect(x, fx + 4, fy + 8 + k * 2, 5 + (k % 2), 1, '#3a3a6a');
  rect(x, fx + 6, fy - 12, 2, 12, '#2a2a2e'); rect(x, fx + 10, fy + 22, 2, H - fy - 24, '#2a2a2e');
  // calendario de 1979, parado en agosto, con el 14 en rojo
  const cx = 168, cy = 20; rect(x, cx, cy, 14, 18, '#d8d0b8'); rect(x, cx, cy, 14, 5, '#3a5a8a'); pixelText(x, '79', cx + 3, cy + 6, '#2a2a3a');
  for (let k = 0; k < 12; k++) rect(x, cx + 1 + (k % 4) * 3, cy + 12 + Math.floor(k / 4) * 2, 2, 1, k === 6 ? '#c8283c' : '#8a8478');
  // marcas de tiza: alguien contó algo (palotes) junto a la escalera
  for (let k = 0; k < 7; k++) rect(x, 40 + k * 2 + (k === 4 ? 1 : 0), 34, 1, 6, '#c8c8c0'); rect(x, 39, 37, 11, 1, '#c8c8c0');
}

// ---------------------------------------------------------------- objetos
// pantallas de los juegos (en el canal emisivo)
function pantalla(f, fe, X, Y, w, h, game, seed) {
  rect(f, X, Y, w, h, '#05050c'); rect(fe, X, Y, w, h, '#0a0a20');
  const r = rng(seed || 3), E = (a, b, c, d, col) => { rect(f, X + a, Y + b, c, d, col); rect(fe, X + a, Y + b, c, d, col); };
  if (game === 'comet') { for (let k = 0; k < 6; k++) E(Math.floor(r() * w), Math.floor(r() * h), 1, 1, '#ffffff'); for (let k = 0; k < 5; k++) E(1 + k, 2 + k, 1, 1, k < 2 ? '#ffffff' : '#7ab0ff'); E(w - 4, h - 4, 2, 2, YEL); E(w - 5, h - 3, 1, 1, PINK); }
  else if (game === 'maze') { E(0, 0, w, 1, '#3a5aff'); E(0, h - 1, w, 1, '#3a5aff'); E(3, 3, w - 6, 1, '#3a5aff'); E(3, h - 4, w - 6, 1, '#3a5aff'); for (let i = 1; i < w - 1; i += 2) E(i, 1 + (h >> 1), 1, 1, '#f4efe0'); E(2, (h >> 1), 2, 2, YEL); }
  else if (game === 'race') { for (let j = 0; j < h; j++) { const hw = Math.round(1 + j * 0.45); E((w >> 1) - hw, j, hw * 2, 1, j % 3 ? '#4a4a52' : '#5a5a62'); } E((w >> 1), h - 4, 1, 2, '#f4efe0'); E((w >> 1) - 1, h - 3, 3, 2, '#e02020'); E(0, 0, w, 2, '#2a6ac8'); }
  else if (game === 'bichos') { for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) E(1 + i * 3, 1 + j * 3, 2, 1, ['#40e060', '#e070d0', CYAN][j]); E((w >> 1) - 1, h - 2, 3, 1, '#f4efe0'); E((w >> 1), h - 5, 1, 2, YEL); }
  else if (game === 'boxeo') { E(2, 3, 3, 6, '#e02020'); E(w - 5, 3, 3, 6, '#2a6ac8'); E(2, 2, 3, 1, '#f0c8a0'); E(w - 5, 2, 3, 1, '#f0c8a0'); E(0, h - 2, w, 2, '#8a5a3a'); }
  else if (game === 'nieve') { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (hash2(i + seed, j, 5) > 0.55) rect(fe, X + i, Y + j, 1, 1, hash2(i, j, 7) > 0.5 ? '#e0e0e8' : '#8a8a96'); }
}
export const ARCADE_PAINTERS = {
  // Recreativa vieja del sótano, sin enchufar (el cable cuelga)… y con la pantalla encendida. Medio tapada con una sábana.
  recreativaVieja(o, p) {
    const { x, P } = o, c = '#3a3a44';
    box(x, P, 0.08, 0.12, 0.92, 0.7, 0, 52, shade(c, 0.1), c, shade(c, -0.35));
    top(o, 0.12, 0.88, 0.7, 0.92, 22, shade(c, 0.1));
    face(o, 0.08, 0.92, 0.7, 0, 52, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(c, -0.1)); rect(f, 1, 1, w - 2, 7, '#4a3a2a'); pixelText(f, 'C-RUN', 1, 2, '#8a7a5a');
      rect(f, 1, 10, w - 2, 16, '#14141a'); rect(f, 2, 11, w - 4, 14, '#04080a'); rect(fe, 2, 11, w - 4, 14, '#06201a');
      const E = (a, b, cc) => { pixelText(f, a, 2, b, cc); pixelText(fe, a, 2, b, cc); };
      E('RV.', 15, '#80ffd0');
      // la sábana que alguien retiró a medias, colgando del lado izquierdo
      for (let j = 0; j < h - 4; j++) { const ww = 4 + Math.round(2 * Math.sin(j * 0.3)); for (let i = 0; i < ww; i++) rect(f, i, j + 2, 1, 1, (i + j) % 5 ? '#c8c4b8' : '#a8a498'); }
      rect(f, 3, 34, w - 6, 10, shade(c, -0.3)); pixelText(f, '25', (w >> 1) - 4, 40, '#7a7480');
      rect(f, 0, h - 3, w, 3, '#0a0a0e');
    });
    // cable desenchufado en el suelo
    const [kx, ky] = P(0.8, 0.85, 0); for (let i = 0; i < 9; i++) rect(x, kx + i, ky - 1 + Math.round(Math.sin(i * 0.8)), 1, 1, '#1a1a1e'); rect(x, kx + 9, ky - 2, 2, 2, '#8a8a90');
  },
  // Tapa de registro de hierro en el suelo (baja al colector de la Calle Mayor)
  tapaRegistro(o) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    for (let j = -3; j <= 3; j++) for (let i = -9; i <= 9; i++) { const d = (i * i) / 81 + (j * j) / 9; if (d <= 1) rect(x, cx + i, cy + j, 1, 1, d > 0.7 ? '#2a2620' : (i + j * 3) % 4 ? '#4a443a' : '#5a5446'); }
    rect(x, cx - 4, cy, 8, 1, '#6a3a20'); rect(x, cx - 2, cy - 1, 4, 1, '#7a4a28'); rect(x, cx + 5, cy - 2, 2, 1, '#8a8478');
  },
  // Recreativa de frente. p: c (mueble), m (color de la marquesina), game, seed, broken
  recreativa(o, p) {
    const { x, P } = o, c = p.c || '#3a2a5a', m = p.m || PINK;
    box(x, P, 0.08, 0.12, 0.92, 0.7, 0, 52, shade(c, 0.15), c, shade(c, -0.35));
    top(o, 0.12, 0.88, 0.7, 0.92, 22, shade(c, 0.2));                                       // panel de mandos
    face(o, 0.12, 0.88, 0.92, 18, 22, (f, fe, w, h) => { rect(f, 0, 0, w, h, shade(c, -0.15)); });
    { const [jx, jy] = P(0.32, 0.8, 22); rect(x, jx, jy - 3, 1, 3, '#222'); rect(x, jx - 1, jy - 4, 3, 2, '#e02020'); const [bx, by] = P(0.6, 0.8, 22); rect(x, bx, by - 1, 2, 1, YEL); rect(x, bx + 3, by - 1, 2, 1, CYAN); }
    face(o, 0.08, 0.92, 0.7, 0, 52, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(c, -0.1)); rect(f, 0, 0, 1, h, shade(c, 0.2)); rect(f, w - 1, 0, 1, h, shade(c, -0.3));
      rect(f, 1, 1, w - 2, 7, shade(m, -0.4)); rect(fe, 1, 1, w - 2, 7, m);                  // marquesina
      for (let i = 2; i < w - 2; i += 3) rect(fe, i, 3, 2, 2, i % 2 ? '#ffffff' : YEL);
      rect(f, 1, 10, w - 2, 16, '#1a1a24');                                                // marco de la pantalla
      if (p.broken) { pantalla(f, fe, 2, 11, w - 4, 14, 'nieve', p.seed || 5); rect(f, 1, 19, w - 2, 5, '#f4efe0'); pixelText(f, 'OUT', 2, 19, '#c8283c'); rect(fe, 0, 0, 0, 0, '#000'); }
      else pantalla(f, fe, 2, 11, w - 4, 14, p.game || 'comet', p.seed || 5);
      rect(f, 3, 34, w - 6, 10, shade(c, -0.3)); rect(f, 4, 36, 2, 3, '#ff8a20'); rect(fe, 4, 36, 2, 3, '#ff8a20'); rect(f, w - 6, 36, 2, 3, '#ff8a20'); rect(fe, w - 6, 36, 2, 3, '#ff8a20');
      pixelText(f, '25', (w >> 1) - 4, 40, '#c8c0d8');
      rect(f, 0, h - 3, w, 3, '#0a0614');
    });
  },
  // Pinball de 2 casillas: mesa inclinada con luces y caja trasera iluminada
  pinball(o, p) {
    const { x, ex, P } = o, c = p.c || '#2a4a8a';
    for (const [a, b] of [[0.15, 0.85], [1.85, 0.85], [0.15, 0.25], [1.85, 0.25]]) { const [lx, ly] = P(a, b, 0); rect(x, lx, ly - 18, 2, 18, '#b8b8c4'); }
    box(x, P, 0.1, 0.2, 1.9, 0.9, 16, 22, shade(c, 0.1), c, shade(c, -0.3));
    const pf = [P(0.2, 0.25, 23), P(1.8, 0.25, 25), P(1.8, 0.85, 25), P(0.2, 0.85, 23)];
    poly(x, pf, '#1a2a5a'); poly(ex, pf, 'rgba(60,90,200,0.35)');
    for (let k = 0; k < 10; k++) { const [lx, ly] = P(0.3 + hash2(k, 1, 9) * 1.4, 0.3 + hash2(k, 2, 9) * 0.5, 25); rect(x, lx, ly, 2, 1, [PINK, CYAN, YEL][k % 3]); rect(ex, lx, ly, 2, 1, [PINK, CYAN, YEL][k % 3]); }
    box(x, P, 1.3, 0.2, 1.9, 0.9, 22, 46, shade(c, 0.1), c, shade(c, -0.3));
    face(o, 1.3, 1.9, 0.9, 25, 46, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#0a0614'); rect(fe, 1, 2, w - 2, h - 4, PINK); for (let j = 3; j < h - 3; j += 3) rect(fe, 2, j, w - 4, 1, YEL); });
    face(o, 0.1, 1.3, 0.9, 16, 22, (f, fe, w, h) => { rect(f, 0, 0, w, h, shade(c, -0.2)); ctext(f, p.t || 'STAR', 0, w, 1, YEL); rect(fe, 2, 1, w - 4, 5, 'rgba(255,226,60,0.3)'); });
  },
  // Mesa de air hockey de 2 casillas
  airHockey(o) {
    const { x, ex, P } = o;
    box(x, P, 0.1, 0.15, 1.9, 0.9, 0, 18, '#d8d8e0', '#c8283c', '#8a1a24');
    const t = [P(0.2, 0.22, 19), P(1.8, 0.22, 19), P(1.8, 0.84, 19), P(0.2, 0.84, 19)];
    poly(x, t, '#e8f0f8');
    for (let k = 0; k < 40; k++) { const [a, b] = P(0.25 + hash2(k, 1, 4) * 1.5, 0.26 + hash2(k, 2, 4) * 0.55, 19); rect(x, a, b, 1, 1, '#c0c8d8'); }
    { const [a0, b0] = P(1, 0.22, 19), [, b1] = P(1, 0.84, 19); rect(x, a0, b0, 1, b1 - b0, '#c8283c'); }
    for (const a of [0.25, 1.75]) { const [gx, gy] = P(a, 0.53, 19); rect(x, gx - 1, gy - 2, 2, 5, '#1a1a24'); }
    { const [px, py] = P(0.8, 0.5, 19); rect(x, px, py, 3, 2, '#1a1a24'); const [m1, n1] = P(0.45, 0.6, 21); rect(x, m1, n1, 4, 2, '#2a6ac8'); const [m2, n2] = P(1.5, 0.45, 21); rect(x, m2, n2, 4, 2, '#e02020'); }
    face(o, 0.1, 1.9, 0.9, 0, 18, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#a8202c'); rect(f, 0, 0, w, 2, '#e8e8f0'); ctext(f, 'HOCKEY', 0, w, 6, '#f4efe0'); rect(f, 0, h - 3, w, 3, '#2a1a24'); });
  },
  // Mostrador de premios: vitrina con peluches y juguetes; p.end: remate, p.sign: cartel PRIZES
  mostradorPremios(o, p) {
    const { x, ex, P } = o;
    box(x, P, 0, 0.3, 1, 0.9, 0, 28, '#5a3a7a', '#3a2a5a', '#2a1a4a');
    face(o, 0, 1, 0.9, 0, 28, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#2a1a4a'); rect(f, 1, 2, w - 2, 16, '#1a2030'); rect(fe, 1, 2, w - 2, 16, 'rgba(180,220,255,0.12)');
      const r = rng(p.seed || 4);
      for (let k = 0; k < 4; k++) { const X = 2 + k * 3 + Math.floor(r() * 2), col = ['#e070d0', YEL, CYAN, '#40c060', '#e02020'][Math.floor(r() * 5)]; rect(f, X, 12, 3, 5, col); rect(f, X, 10, 3, 2, shade(col, 0.2)); rect(f, X + 1, 11, 1, 1, '#1a1a24'); }
      for (let k = 0; k < 3; k++) rect(f, 2 + k * 4, 5, 2, 3, ['#ff8a20', '#f4efe0', PINK][k]);
      rect(f, 0, 19, w, 1, CYAN); rect(fe, 0, 19, w, 1, CYAN); rect(f, 0, h - 3, w, 3, '#0a0614');
    });
    top(o, 0, 1, 0.3, 0.9, 28, '#c8c0d8');
    if (p.jar) { const [jx, jy] = P(0.5, 0.6, 28); rect(x, jx - 3, jy - 9, 6, 9, 'rgba(200,230,255,0.6)'); for (let k = 0; k < 6; k++) rect(x, jx - 2 + (k % 3) * 2, jy - 3 - Math.floor(k / 3) * 2, 1, 1, '#d8b048'); }
    if (p.sign) { const [sx, sy] = P(0, 0.3, 54); rect(x, sx + 1, sy, 46, 9, '#0a0614'); pixelText(x, 'PRIZES', sx + 12, sy + 2, '#a02070'); pixelText(ex, 'PRIZES', sx + 12, sy + 2, PINK); }
  },
  // Máquina de cambio de monedas
  cambio(o) {
    const { x, P } = o;
    box(x, P, 0.2, 0.2, 0.8, 0.6, 0, 40, '#b8b8c4', '#9a9aa8', '#6a6a78');
    face(o, 0.2, 0.8, 0.6, 0, 40, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#a8a8b4'); rect(f, 1, 2, w - 2, 8, '#1a1a24'); pixelText(f, '$', (w >> 1) - 1, 3, '#40e060'); rect(fe, 1, 2, w - 2, 8, 'rgba(64,224,96,0.4)');
      rect(f, 2, 14, w - 4, 4, '#2a2a30'); rect(f, 2, 22, w - 4, 6, '#5a5a66'); rect(f, 3, 30, w - 6, 5, '#1a1a24');
      pixelText(f, '25', 1, 19, '#1a1a24');
    });
  },
};
