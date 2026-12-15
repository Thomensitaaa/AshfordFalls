// ===== Interior de Dot's Diner =====
// Pared del fondo: ventanilla de la cocina con la plancha encendida, neón DOT'S, pizarra del menú, reloj,
// el tablón de corcho (con el cartel de los observadores del cometa) y las fotos enmarcadas de la Feria de 1962.
// Objetos: barra con tapa de formica (caja, cafetera, tartas, batidora), taburetes cromados,
// reservados de vinilo rojo, la gramola, la plancha y la nevera.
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
const RED = '#c8283c', CREAM = '#efe6cc', MINT = '#9ad8c4', CHROME = '#d8dce4', CHROME_DK = '#8a909c', NEON = '#ff5a6a';

// ---------------------------------------------------------------- pared del fondo
export function paintDinerBack(x, ex, W, H) {
  // pared crema con franja roja y friso de azulejo blanco y negro
  rect(x, 0, 0, W, H, CREAM);
  for (let k = 0; k < 120; k++) rect(x, Math.floor(hash2(k, 1, 41) * W), Math.floor(hash2(k, 2, 41) * (H - 30)), 1, 1, '#e2d8bc');
  rect(x, 0, 0, W, 3, CHROME_DK); rect(x, 0, 3, W, 1, CHROME);
  rect(x, 0, H - 32, W, 4, RED); rect(x, 0, H - 32, W, 1, '#e85a6a'); rect(x, 0, H - 28, W, 1, CHROME);
  for (let j = H - 27; j < H - 3; j += 4) for (let i = 0; i < W; i += 4) rect(x, i, j, 4, 4, ((i + j) >> 2) & 1 ? '#f4f0e4' : '#2a2832');
  rect(x, 0, H - 3, W, 3, '#1a1820');

  // ventanilla de la cocina (izquierda): plancha encendida, lámparas de calor y la rueda de comandas
  const kx = 18, ky = 20, kw = 60, kh = 20;
  rect(x, kx - 2, ky - 2, kw + 4, kh + 4, CHROME_DK); rect(x, kx - 1, ky - 1, kw + 2, kh + 2, CHROME);
  rect(x, kx, ky, kw, kh, '#2a1e18');
  rect(x, kx, ky, kw, 4, '#3a2c22'); for (let i = kx + 2; i < kx + kw; i += 6) rect(x, i, ky + 4, 3, 1, '#4a3a2c');            // azulejos del fondo de la cocina
  for (const lx of [kx + 12, kx + 30, kx + 48]) { rect(x, lx, ky, 1, 5, '#1a1a1a'); rect(x, lx - 3, ky + 5, 7, 2, '#5a5a64'); rect(ex, lx - 2, ky + 7, 5, 2, '#ff8a3a'); rect(ex, lx - 1, ky + 9, 3, 3, 'rgba(255,120,40,0.35)'); }
  rect(x, kx, ky + kh - 5, kw, 5, '#5a5a64'); rect(ex, kx + 2, ky + kh - 6, kw - 4, 1, 'rgba(255,140,50,0.55)');                // plancha con brillo
  for (let k = 0; k < 4; k++) { const X = kx + 8 + k * 13; rect(x, X, ky + kh - 7, 5, 2, k & 1 ? '#7a4a2a' : '#e8c070'); }       // hamburguesas y tortitas
  for (let k = 0; k < 5; k++) rect(x, kx + 6 + k * 11, ky + 9 - (k & 1), 1, 3, '#7a6a60');                                     // vapor
  rect(x, kx - 3, ky + kh + 2, kw + 6, 3, CHROME); rect(x, kx - 3, ky + kh + 5, kw + 6, 1, CHROME_DK);                       // repisa
  for (let k = 0; k < 4; k++) { const X = kx + 3 + k * 15; rect(x, X, ky + kh, 9, 2, '#f4f4f0'); rect(x, X + 2, ky + kh - 1, 5, 1, k % 2 ? '#e8c070' : '#a04a2a'); }
  rect(x, kx + kw - 14, ky, 12, 2, CHROME_DK); for (let k = 0; k < 4; k++) rect(x, kx + kw - 13 + k * 3, ky + 2, 2, 4, '#f4f0e0');   // rueda de comandas

  // neón DOT'S encima de la ventanilla
  const nx = kx + 7, ny = 3;
  rect(x, nx - 3, ny - 2, 50, 16, '#3a1418'); rect(x, nx - 2, ny - 1, 48, 14, '#24100f');
  pixelText(x, "DOT'S", nx + 2, ny + 2, '#a02838', 2); pixelText(ex, "DOT'S", nx + 2, ny + 2, NEON, 2);
  for (let i = 0; i < 44; i += 3) { rect(ex, nx + i, ny - 1, 1, 1, '#ffb0b0'); rect(ex, nx + i, ny + 12, 1, 1, '#ffb0b0'); }

  // pizarra del menú
  const mx = 88, my = 6, mw = 58, mh = 34;
  rect(x, mx - 2, my - 2, mw + 4, mh + 4, '#6a4a2a'); rect(x, mx, my, mw, mh, '#1e2a24');
  ctext(x, 'MENU', mx, mw, my + 2, '#f4f0e0'); rect(x, mx + 18, my + 8, mw - 36, 1, '#5a6a60');
  [['BURGER', '1.95'], ['PANCAKES', '1.50'], ['PIE', '0.95'], ['COFFEE', '0.40']].forEach(([n, pr], k) => {
    const Y = my + 11 + k * 6; pixelText(x, n, mx + 3, Y, ['#f4f0e0', '#ffe08a', '#f4f0e0', '#9ad8ff'][k]); pixelText(x, pr, mx + mw - 18, Y, '#e8e0c8');
  });

  // reloj de pared con forma de taza
  const cx = 166, cy = 12;
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) if (i * i + j * j <= 36) rect(x, cx + i, cy + j, 1, 1, i * i + j * j > 28 ? RED : '#fbf7ea');
  rect(x, cx + 7, cy - 2, 2, 5, RED); rect(x, cx, cy - 4, 1, 4, '#1a1a24'); rect(x, cx, cy, 3, 1, '#1a1a24');

  // tablón de corcho: el cartel de los observadores del cometa y notas
  const bx = 150, by = 26, bw = 36, bh = 28;
  rect(x, bx - 1, by - 1, bw + 2, bh + 2, '#6a4a2a'); rect(x, bx, by, bw, bh, '#b8864e');
  for (let k = 0; k < 30; k++) rect(x, bx + Math.floor(hash2(k, 3, 9) * bw), by + Math.floor(hash2(k, 4, 9) * bh), 1, 1, '#9a6a3a');
  rect(x, bx + 2, by + 2, 20, 16, '#f4efe0'); rect(x, bx + 11, by + 1, 2, 2, RED);
  pixelText(x, 'COMET', bx + 2, by + 4, '#1a2a6a'); pixelText(x, 'WATCH', bx + 2, by + 10, '#1a2a6a');
  for (let k = 0; k < 6; k++) rect(x, bx + 15 + k, by + 15 - Math.round(k * 0.5), 1, 1, '#3a6ab0');
  rect(x, bx + 24, by + 3, 10, 8, '#ffe08a'); rect(x, bx + 28, by + 2, 2, 2, '#2a6ac8'); for (let k = 0; k < 3; k++) rect(x, bx + 25, by + 5 + k * 2, 8, 1, '#8a7a4a');
  rect(x, bx + 24, by + 14, 10, 11, '#f4f4f0'); rect(x, bx + 28, by + 13, 2, 2, '#2a8a4a'); rect(x, bx + 25, by + 16, 8, 5, '#8a8a8a'); rect(x, bx + 26, by + 22, 6, 1, '#5a5a5a');   // "¿HAS VISTO A MAX?"
  rect(x, bx + 3, by + 20, 18, 6, '#c8e0f0'); for (let k = 0; k < 2; k++) rect(x, bx + 4, by + 22 + k * 2, 15, 1, '#5a7a9a');

  // fotos enmarcadas de la Feria del Cometa de 1962 (sepia), a la derecha
  const fx = 192;
  [[fx, 10, 26, 18, 31], [fx + 4, 32, 18, 14, 37]].forEach(([X, Y, w, h, s]) => {
    rect(x, X - 2, Y - 2, w + 4, h + 4, '#2a2018'); rect(x, X - 1, Y - 1, w + 2, h + 2, '#c8a860'); rect(x, X, Y, w, h, '#c8b088');
    const r = rng(s); rect(x, X, Y + h - 5, w, 5, '#9a8058');
    for (let k = 0; k < (w > 20 ? 6 : 3); k++) { const px = X + 2 + k * 4 + Math.floor(r() * 2); rect(x, px, Y + h - 10, 2, 2, '#5a4430'); rect(x, px, Y + h - 8, 2, 4, '#6a5038'); }
    if (w > 20) { rect(x, X + 3, Y + 2, w - 6, 3, '#e8d8b0'); pixelText(x, '1962', X + 5, Y + 2, '#6a5038'); }
  });
}

// ---------------------------------------------------------------- objetos
export const DINER_PAINTERS = {
  // Tramo de barra: frontal rojo con molduras cromadas y tapa de formica menta. p.v: caja, cafe, tarta, batidora, servilletero
  barraDiner(o, p) {
    const { x, ex, P } = o;
    box(x, P, 0, 0.25, 1, 0.8, 0, 19, '#b02030', RED, '#7a1420');
    face(o, 0, 1, 0.8, 0, 19, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, RED); rect(f, 0, 1, w, 2, CHROME); rect(f, 0, 3, w, 1, CHROME_DK);
      for (let i = 3; i < w; i += 8) { rect(f, i, 6, 1, h - 10, '#e04a5a'); rect(f, i + 1, 6, 1, h - 10, '#8a1824'); }
      rect(f, 0, h - 5, w, 1, CHROME); rect(f, 0, h - 4, w, 4, '#3a3a44');
    });
    box(x, P, -0.04, 0.18, 1.04, 0.86, 19, 21, shade(MINT, 0.1), MINT, shade(MINT, -0.3));
    for (let k = 0; k < 6; k++) { const [a, b] = P(0.05 + hash2(k, p.seed || 1, 5) * 0.9, 0.25 + hash2(k, 2, 5) * 0.5, 21); rect(x, a, b, 1, 1, '#c8e8dc'); }
    if (p.end === 'L') box3(x, P, -0.06, 0.2, 0.06, 0.84, 0, 21, CHROME_DK);
    if (p.end === 'R') box3(x, P, 0.94, 0.2, 1.06, 0.84, 0, 21, CHROME_DK);
    const v = p.v;
    if (v === 'caja') { box(x, P, 0.25, 0.3, 0.75, 0.65, 21, 28, '#a8a8b0', '#8a8a94', '#6a6a74'); box(x, P, 0.3, 0.32, 0.7, 0.45, 28, 33, '#3a3a40', '#2a2a30', '#1e1e24'); const [a, b] = P(0.33, 0.45, 32); rect(x, a, b, 6, 1, '#3a9a4a'); rect(ex, a, b, 6, 1, '#6aff8a'); }
    if (v === 'cafe') {
      box3(x, P, 0.15, 0.25, 0.85, 0.5, 21, 40, '#3a3a40'); box3(x, P, 0.15, 0.25, 0.85, 0.55, 38, 41, CHROME_DK);
      for (const a of [0.3, 0.62]) { const [cx, cy] = P(a, 0.6, 21); rect(x, cx - 2, cy - 7, 5, 7, 'rgba(200,220,230,0.7)'); rect(x, cx - 1, cy - 4, 3, 3, '#3a1e10'); rect(x, cx - 2, cy - 8, 5, 1, '#1a1a1a'); }
      const [lx, ly] = P(0.4, 0.5, 36); rect(x, lx, ly, 2, 1, '#a02020'); rect(ex, lx, ly, 2, 1, '#ff4040'); rect(ex, lx + 4, ly, 2, 1, '#40ff60');
    }
    if (v === 'tarta') {
      for (const a of [0.28, 0.72]) { const [cx, cy] = P(a, 0.5, 21); rect(x, cx - 1, cy - 2, 2, 2, CHROME_DK); rect(x, cx - 5, cy - 3, 10, 1, CHROME); rect(x, cx - 4, cy - 6, 8, 3, a < 0.5 ? '#d8a050' : '#c84a6a'); rect(x, cx - 4, cy - 6, 8, 1, a < 0.5 ? '#f0c878' : '#f4e0e0');
        for (let j = 0; j < 8; j++) { const hw = Math.round(5 - Math.max(0, j - 4) * 1.1); rect(x, cx - hw, cy - 4 - j, 1, 1, 'rgba(220,240,255,0.7)'); rect(x, cx + hw - 1, cy - 4 - j, 1, 1, 'rgba(220,240,255,0.7)'); } rect(x, cx - 2, cy - 12, 4, 1, 'rgba(220,240,255,0.8)'); }
    }
    if (v === 'batidora') { box3(x, P, 0.3, 0.3, 0.6, 0.5, 21, 24, '#5ab898'); const [a, b] = P(0.38, 0.38, 24); rect(x, a, b - 14, 5, 14, '#5ab898'); rect(x, a + 1, b - 13, 3, 3, '#8ae0c4'); rect(x, a + 1, b - 6, 3, 6, CHROME); const [c2, d2] = P(0.75, 0.55, 21); rect(x, c2 - 2, d2 - 7, 4, 7, CHROME); rect(x, c2 - 2, d2 - 8, 4, 1, '#f4e0e8'); }
    if (v === 'servilletero') { const [a, b] = P(0.3, 0.55, 21); rect(x, a, b - 4, 6, 4, CHROME); rect(x, a + 1, b - 5, 4, 1, '#ffffff'); rect(x, a + 8, b - 6, 2, 6, RED); rect(x, a + 8, b - 7, 2, 1, '#f4f4f0'); rect(x, a + 11, b - 6, 2, 6, '#e8c020'); rect(x, a + 11, b - 7, 2, 1, '#f4f4f0'); }
    if (v === 'periodico') { const [a, b] = P(0.25, 0.5, 21); poly(x, [[a, b], [a + 12, b], [a + 13, b - 3], [a + 1, b - 3]], '#e8e4d8'); rect(x, a + 2, b - 3, 9, 1, '#5a5a5a'); }
  },
  // Taburete cromado con asiento de vinilo rojo
  taburete(o) {
    const { x, P } = o;
    const [bx, by] = P(0.5, 0.5, 0); rect(x, bx - 3, by - 1, 6, 1, CHROME_DK); rect(x, bx - 1, by - 12, 2, 12, CHROME); rect(x, bx - 1, by - 12, 1, 12, '#ffffff');
    rect(x, bx - 4, by - 5, 8, 1, CHROME_DK);
    rect(x, bx - 4, by - 16, 8, 4, RED); rect(x, bx - 4, by - 16, 8, 1, '#e85a6a'); rect(x, bx - 4, by - 13, 8, 1, '#7a1420'); rect(x, bx - 3, by - 12, 6, 1, CHROME);
  },
  // Reservado de 3 casillas: dos bancos de vinilo rojo de respaldo alto y la mesa en medio
  reservado(o, p) {
    const { x, P } = o, c = p.c || RED;
    const banco = (a0, a1, back) => {
      box(x, P, a0, 0.2, a1, 0.85, 0, 11, shade(c, 0.15), c, shade(c, -0.3));
      box(x, P, back, 0.2, back + 0.18, 0.85, 11, 30, shade(c, 0.1), shade(c, -0.05), shade(c, -0.35));
      face(o, a0, a1, 0.85, 0, 11, (f, fe, w, h) => { rect(f, 0, 0, w, h, shade(c, -0.1)); rect(f, 0, 0, w, 1, shade(c, 0.3)); rect(f, 0, h - 2, w, 2, CHROME_DK); });
      face(o, back, back + 0.18, 0.85, 11, 30, (f, fe, w, h) => { rect(f, 0, 0, w, h, shade(c, -0.05)); rect(f, 0, 0, w, 1, CHROME); for (let j = 4; j < h; j += 5) rect(f, 1, j, w - 2, 1, shade(c, -0.35)); });
    };
    banco(0.02, 0.62, 0.02); banco(2.38, 2.98, 2.8);
    const [px, py] = P(1.5, 0.55, 0); rect(x, px - 1, py - 15, 3, 15, CHROME_DK); rect(x, px - 4, py - 1, 9, 1, CHROME_DK);
    box(x, P, 0.75, 0.22, 2.25, 0.82, 15, 17, shade(MINT, 0.05), shade(MINT, -0.1), shade(MINT, -0.35));
    face(o, 0.75, 2.25, 0.82, 15, 17, (f, fe, w, h) => { rect(f, 0, 0, w, h, CHROME); rect(f, 0, h - 1, w, 1, CHROME_DK); });
    const [a, b] = P(1.1, 0.45, 17); rect(x, a, b - 4, 5, 4, CHROME); rect(x, a + 1, b - 5, 3, 1, '#ffffff'); rect(x, a + 7, b - 6, 2, 6, RED); rect(x, a + 10, b - 5, 2, 5, '#e8c020');
    if (p.cups) { const [m, n] = P(1.8, 0.6, 17); rect(x, m, n - 3, 4, 3, '#f4f4f0'); rect(x, m + 1, n - 3, 2, 1, '#3a1e10'); const [m2, n2] = P(0.95, 0.7, 17); rect(x, m2, n2 - 1, 7, 1, '#f4f4f0'); rect(x, m2 + 1, n2 - 2, 5, 1, '#e8c070'); }
    if (p.reserved) { const [m, n] = P(1.55, 0.5, 17); rect(x, m - 1, n - 7, 12, 7, '#f4efe0'); rect(x, m - 1, n - 1, 12, 1, '#c8c0a8'); pixelText(x, 'RSV', m, n - 6, RED); }
  },
  // Gramola: arco cromado, tubos de colores (emisivos) y la ventana con los discos
  gramola(o) {
    const { x, ex, P } = o;
    box(x, P, 0.15, 0.25, 0.85, 0.7, 0, 34, '#8a5a2a', '#6a4020', '#4a2a14');
    face(o, 0.15, 0.85, 0.7, 0, 40, (f, fe, w, h) => {
      for (let j = 0; j < h; j++) { const arc = j < 8 ? Math.round(Math.sqrt(Math.max(0, 64 - (8 - j) * (8 - j))) * (w / 16)) : w / 2; const l = Math.round(w / 2 - arc); rect(f, l, j, w - 2 * l, 1, '#6a4020'); }
      const cols = ['#ff4a5a', '#ffb020', '#ffe23c', '#40e060', '#28c0ff'];
      for (let j = 2; j < h - 4; j++) { const arc = j < 8 ? Math.round(Math.sqrt(Math.max(0, 64 - (8 - j) * (8 - j))) * (w / 16)) : w / 2; const l = Math.round(w / 2 - arc); if (j < 30) { rect(f, l, j, 2, 1, cols[(j >> 2) % 5]); rect(fe, l, j, 2, 1, cols[(j >> 2) % 5]); rect(f, w - l - 2, j, 2, 1, cols[(j >> 2) % 5]); rect(fe, w - l - 2, j, 2, 1, cols[(j >> 2) % 5]); } }
      rect(f, 3, 9, w - 6, 9, '#2a1a10'); rect(fe, 3, 9, w - 6, 9, 'rgba(255,200,120,0.35)');
      for (let k = 0; k < 4; k++) rect(f, 4 + k * 4, 12, 3, 5, '#141414');
      rect(f, 3, 20, w - 6, 5, CHROME); for (let i = 4; i < w - 4; i += 2) rect(f, i, 21, 1, 3, '#5a5a64');
      rect(f, 3, 27, w - 6, 8, '#3a2414'); for (let i = 4; i < w - 4; i += 2) rect(f, i, 28, 1, 6, '#5a3a20');
      rect(f, 0, h - 3, w, 3, '#2a1a0c');
    });
  },
  // Plancha y campana de la cocina, detrás de la barra (2 casillas)
  plancha(o) {
    const { x, ex, P } = o;
    box(x, P, 0.05, 0.1, 1.95, 0.7, 0, 22, '#c8ccd4', '#a8acb4', '#7a7e88');
    face(o, 0.05, 1.95, 0.7, 0, 22, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#a8acb4'); for (let i = 4; i < w; i += 7) { rect(f, i, 6, 3, 3, '#3a3a44'); rect(fe, i + 1, 7, 1, 1, '#ff6020'); } rect(f, 0, 12, w, 1, '#7a7e88'); rect(f, 2, 14, w - 4, 6, '#8a8e98'); rect(f, 0, h - 2, w, 2, '#3a3a44'); });
    top(o, 0.05, 1.95, 0.1, 0.7, 22, '#4a4a52');
    poly(ex, [P(0.15, 0.15, 22), P(1.85, 0.15, 22), P(1.85, 0.65, 22), P(0.15, 0.65, 22)], 'rgba(255,110,40,0.22)');
    for (let k = 0; k < 3; k++) { const [a, b] = P(0.4 + k * 0.5, 0.4, 22); rect(x, a, b - 1, 6, 2, k === 1 ? '#e8c070' : '#6a3a1e'); }
  },
  // Nevera alta de acero
  neveraDiner(o) {
    const { x, P } = o;
    box(x, P, 0.1, 0.1, 0.9, 0.7, 0, 50, '#d8dce4', '#b8bcc8', '#8a8e98');
    face(o, 0.1, 0.9, 0.7, 0, 50, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#c0c4ce'); rect(f, 0, 0, 1, h, '#e8ecf4'); rect(f, 0, 22, w, 1, '#7a7e88'); rect(f, w - 3, 8, 1, 10, '#6a6e78'); rect(f, w - 3, 28, 1, 14, '#6a6e78'); rect(f, 2, 4, 6, 4, '#ffe08a'); rect(f, 2, 26, 5, 5, '#f4f4f0'); rect(f, 0, h - 2, w, 2, '#3a3a44'); });
  },
  // Perchero con un chubasquero amarillo pequeño
  perchero(o) {
    const { x, P } = o;
    const [bx, by] = P(0.5, 0.5, 0); rect(x, bx - 4, by - 1, 9, 1, '#4a2a14'); rect(x, bx, by - 40, 1, 40, '#6a4020');
    rect(x, bx - 3, by - 40, 7, 1, '#6a4020'); rect(x, bx - 4, by - 38, 4, 12, '#3a4a6a'); rect(x, bx + 1, by - 37, 5, 10, '#e8c020'); rect(x, bx + 1, by - 37, 5, 1, '#fff07a'); rect(x, bx + 2, by - 39, 3, 2, '#e8c020');
  },
};
