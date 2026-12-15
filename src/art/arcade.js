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
