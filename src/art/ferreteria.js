// ===== Interior de la Ferretería de Gus =====
// Pared del fondo: tablero perforado con herramientas, rótulo GUS HARDWARE, tablero de llaves (con un gancho vacío),
// calendario y reloj. Objetos: estanterías (pilas, linternas, velas, pintura, tornillos, cuerda), el mostrador
// (caja, timbre, máquina de copiar llaves, radio, libro de pedidos), barriles de clavos, escalera, cortacésped y botas.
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
const WOOD = '#7a5434', WOOD_DK = '#4a3020', GREEN = '#2e5a3a', CREAM = '#e8d890', STEEL = '#a8acb4';

// herramientas colgadas (siluetas)
function herramienta(x, X, Y, k) {
  const t = k % 6;
  if (t === 0) { rect(x, X + 2, Y, 1, 10, '#8a5a2a'); rect(x, X, Y, 5, 2, '#5a5a64'); }                      // martillo
  if (t === 1) { rect(x, X + 1, Y, 2, 3, '#c8283c'); rect(x, X + 1, Y + 3, 2, 7, STEEL); }                   // destornillador
  if (t === 2) { rect(x, X, Y, 3, 3, STEEL); rect(x, X + 1, Y + 3, 1, 8, STEEL); rect(x, X, Y + 10, 3, 2, STEEL); } // llave inglesa
  if (t === 3) { rect(x, X, Y, 6, 3, '#8a5a2a'); poly(x, [[X + 1, Y + 3], [X + 6, Y + 3], [X + 6, Y + 11], [X + 1, Y + 5]], '#c8ccd4'); } // serrucho
  if (t === 4) { rect(x, X, Y, 1, 6, '#e8c020'); rect(x, X + 2, Y, 1, 6, '#e8c020'); rect(x, X, Y + 6, 3, 4, '#5a5a64'); } // alicates
  if (t === 5) { rect(x, X, Y + 2, 6, 5, '#e8c020'); rect(x, X + 1, Y + 3, 4, 3, '#2a2a30'); rect(x, X + 2, Y, 2, 2, '#5a5a64'); } // metro
}

// ---------------------------------------------------------------- pared del fondo
export function paintFerrBack(x, ex, W, H) {
  rect(x, 0, 0, W, H, '#b8a888');
  for (let j = 0; j < H; j += 6) for (let i = (j / 6) & 1 ? 0 : 10; i < W; i += 20) rect(x, i, j, 1, 6, '#a89878');   // tablas de madera
  for (let j = 5; j < H; j += 6) rect(x, 0, j, W, 1, '#a08e6e');
  rect(x, 0, 0, W, 3, WOOD_DK); rect(x, 0, H - 26, W, 2, WOOD_DK); rect(x, 0, H - 24, W, 24, '#7a6448'); rect(x, 0, H - 3, W, 3, '#3a2a1a');

  // rótulo GUS HARDWARE
  const sx = 8, sy = 5, sw = 74;
  rect(x, sx - 1, sy - 1, sw + 2, 13, WOOD_DK); rect(x, sx, sy, sw, 11, CREAM);
  ctext(x, 'GUS HARDWARE', sx, sw, sy + 3, GREEN); rect(x, sx, sy + 10, sw, 1, '#c8b870');
  pixelText(x, 'SINCE 1958', sx + 18, sy + 15, '#5a4a30');

  // tablero perforado con herramientas (izquierda)
  const px = 86, py = 33, pw = 60, ph = 16;
  rect(x, px - 1, py - 1, pw + 2, ph + 2, WOOD_DK); rect(x, px, py, pw, ph, '#c8a878');
  for (let j = py + 2; j < py + ph; j += 3) for (let i = px + 2; i < px + pw; i += 3) rect(x, i, j, 1, 1, '#8a6a48');
  for (let k = 0; k < 8; k++) herramienta(x, px + 3 + k * 7, py + 2 + (k & 1), k);

  // calendario de abril de 1986 (el sábado 5 tiene un cometa dibujado)
  const cx = 92, cy = 4;
  rect(x, cx, cy, 22, 26, '#f4f0e4'); rect(x, cx, cy, 22, 7, '#c8283c'); pixelText(x, 'APR', cx + 5, cy + 1, '#f4f0e4');
  for (let k = 0; k < 30; k++) { const c = (k + 2) % 7, r = Math.floor((k + 2) / 7); rect(x, cx + 1 + c * 3, cy + 9 + r * 3, 2, 2, k === 4 ? '#2a6ac8' : '#a8a090'); }
  { const X = cx + 19, Y = cy + 9; rect(x, X, Y, 2, 2, '#2a6ac8'); rect(x, X - 2, Y - 2, 1, 1, '#7ab0ff'); rect(x, X - 1, Y - 1, 1, 1, '#7ab0ff'); } // cometa a boli en el sábado 5

  // reloj
  const kx = 130, ky = 14;
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) if (i * i + j * j <= 36) rect(x, kx + i, ky + j, 1, 1, i * i + j * j > 28 ? WOOD_DK : '#f4f0e4');
  rect(x, kx, ky - 4, 1, 4, '#1a1a24'); rect(x, kx, ky, 3, 1, '#1a1a24');

  // tablero de llaves detrás del mostrador (derecha): KEYS CUT, ganchos con llaves y uno vacío con etiqueta
  const bx = 150, by = 6, bw = 56, bh = 34;
  rect(x, bx - 1, by - 1, bw + 2, bh + 2, WOOD_DK); rect(x, bx, by, bw, bh, '#2e4a3a');
  rect(x, bx, by, bw, 8, CREAM); ctext(x, 'KEYS CUT', bx, bw, by + 2, GREEN);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) {
    const X = bx + 3 + c * 6, Y = by + 11 + r * 6;
    rect(x, X + 1, Y, 1, 1, STEEL);
    if (r === 3 && c === 6) { rect(x, X - 1, Y + 2, 5, 3, '#f4f0e4'); pixelText(x, '9', X, Y + 2, '#c8283c'); continue; } // gancho vacío "C9"
    const col = hash2(r, c, 3) > 0.7 ? '#c8a040' : STEEL; rect(x, X, Y + 1, 3, 2, col); rect(x, X + 1, Y + 3, 1, 2, col);
  }
}

// ---------------------------------------------------------------- objetos
const productos = {
  pilas: (f, X, Y, w, r) => { for (let i = 0; i < w - 1; i += 3) { rect(f, X + i, Y + 2, 2, 5, r() > 0.5 ? '#c8a020' : '#2a2a30'); rect(f, X + i, Y + 1, 2, 1, '#c8c8d0'); } },
  linternas: (f, X, Y, w, r, left) => { for (let i = 0; i < w - 4; i += 6) { if (i / 6 >= left) continue; rect(f, X + i, Y + 3, 5, 3, r() > 0.5 ? '#c8283c' : '#2a4a8a'); rect(f, X + i + 4, Y + 2, 2, 5, '#c8c8d0'); } },
  velas: (f, X, Y, w, r) => { for (let i = 0; i < w - 1; i += 2) { const h = 3 + Math.floor(r() * 3); rect(f, X + i, Y + 7 - h, 1, h, '#f4f0e0'); rect(f, X + i, Y + 6 - h, 1, 1, '#5a4a3a'); } },
  pintura: (f, X, Y, w, r) => { for (let i = 0; i < w - 4; i += 5) { const c = ['#c8283c', '#2a6ac8', '#e8c020', '#f4f0e4', '#2e7a4a'][Math.floor(r() * 5)]; rect(f, X + i, Y + 1, 4, 6, '#a8acb4'); rect(f, X + i, Y + 3, 4, 2, c); } },
  tornillos: (f, X, Y, w, r) => { for (let i = 0; i < w - 4; i += 5) { rect(f, X + i, Y + 2, 4, 5, '#c8b878'); rect(f, X + i + 1, Y + 3, 2, 1, '#6a6a74'); } },
  cuerda: (f, X, Y, w, r) => { for (let i = 0; i < w - 5; i += 7) { rect(f, X + i, Y + 1, 6, 6, '#c8a868'); rect(f, X + i + 2, Y + 3, 2, 2, '#7a5a34'); } },
};
export const FERR_PAINTERS = {
  // Estantería de madera con 4 baldas. p.v: lista de productos por balda (de arriba abajo); p.left: linternas que quedan; p.tag: cartelito
  estanteFerr(o, p) {
    const { x, P } = o, r = rng(p.seed || 3);
    box(x, P, 0.05, 0.15, 0.95, 0.75, 0, 44, shade(WOOD, 0.15), WOOD, shade(WOOD, -0.3));
    const v = p.v || ['pilas', 'pintura', 'tornillos', 'cuerda'];
    face(o, 0.05, 0.95, 0.75, 0, 44, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, WOOD_DK); rect(f, 0, 0, 1, h, shade(WOOD, 0.1)); rect(f, w - 1, 0, 1, h, shade(WOOD, 0.1));
      for (let s = 0; s < 4; s++) { const Y = 2 + s * 10; productos[v[s]] && productos[v[s]](f, 1, Y, w - 2, r, p.left == null ? 9 : p.left); rect(f, 0, Y + 8, w, 2, WOOD); }
      rect(f, 0, h - 2, w, 2, '#2a1a10');
    });
    if (p.tag) { const t = p.tag, w = pixelTextW(t) + 3; const [X, Y] = P(0.5, 0.75, 46); rect(x, X - (w >> 1), Y - 7, w, 7, '#f4f0e4'); rect(x, X - (w >> 1), Y - 1, w, 1, '#c8c0a8'); pixelText(x, t, X - (w >> 1) + 2, Y - 6, p.tagC || '#c8283c'); }
  },
  // Góndola baja de dos caras (para el pasillo central)
  gondola(o, p) {
    const { x, P } = o, r = rng(p.seed || 5);
    box(x, P, 0.05, 0.2, 0.95, 0.8, 0, 26, shade(GREEN, 0.15), GREEN, shade(GREEN, -0.3));
    face(o, 0.05, 0.95, 0.8, 0, 26, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(GREEN, -0.35));
      for (let s = 0; s < 2; s++) { const Y = 2 + s * 11; productos[(p.v || ['tornillos', 'pilas'])[s]](f, 1, Y, w - 2, r, 9); rect(f, 0, Y + 8, w, 2, GREEN); }
      rect(f, 0, h - 2, w, 2, '#1a2a1e');
    });
    top(o, 0.05, 0.95, 0.2, 0.8, 26, shade(GREEN, 0.25));
    if (p.v2 === 'bombillas') for (let k = 0; k < 4; k++) { const [a, b] = P(0.2 + k * 0.2, 0.5, 26); rect(x, a, b - 4, 3, 3, '#f4f0d0'); rect(x, a + 1, b - 1, 1, 1, '#a8acb4'); }
  },
  // Mostrador de madera con tapa verde. p.v: caja, timbre, llaves (máquina de copiar), radio, libro
  mostradorFerr(o, p) {
    const { x, ex, P } = o;
    box(x, P, 0, 0.25, 1, 0.8, 0, 20, shade(WOOD, 0.1), WOOD, shade(WOOD, -0.3));
    face(o, 0, 1, 0.8, 0, 20, (f, fe, w, h) => { rect(f, 0, 0, w, h, WOOD); for (let i = 0; i < w; i += 4) rect(f, i, 2, 1, h - 4, shade(WOOD, -0.2)); rect(f, 0, 0, w, 2, shade(WOOD, 0.2)); rect(f, 0, h - 3, w, 3, WOOD_DK); });
    box(x, P, -0.03, 0.2, 1.03, 0.84, 20, 22, shade(GREEN, 0.2), GREEN, shade(GREEN, -0.3));
    if (p.end === 'L') box3(x, P, -0.05, 0.22, 0.05, 0.82, 0, 22, WOOD_DK);
    if (p.end === 'R') box3(x, P, 0.95, 0.22, 1.05, 0.82, 0, 22, WOOD_DK);
    const v = p.v;
    if (v === 'caja') { box(x, P, 0.2, 0.3, 0.8, 0.65, 22, 30, '#8a8a94', '#6a6a74', '#4a4a54'); box(x, P, 0.25, 0.32, 0.75, 0.45, 30, 34, '#2a2a30', '#202026', '#18181c'); const [a, b] = P(0.3, 0.45, 33); rect(x, a, b, 6, 1, '#3a9a4a'); rect(ex, a, b, 6, 1, '#6aff8a'); }
    if (v === 'timbre') { const [a, b] = P(0.35, 0.55, 22); rect(x, a, b - 1, 6, 1, '#5a4a30'); rect(x, a + 1, b - 4, 4, 3, '#c8a040'); rect(x, a + 2, b - 5, 2, 1, '#f4e08a'); const [c, d] = P(0.7, 0.5, 22); rect(x, c, d - 5, 5, 5, '#f4f0e4'); pixelText(x, '!', c + 1, d - 5, '#c8283c'); }
    if (v === 'llaves') { box3(x, P, 0.15, 0.3, 0.85, 0.65, 22, 28, '#5a6a7a'); const [a, b] = P(0.3, 0.65, 28); rect(x, a, b - 5, 3, 5, STEEL); rect(x, a + 6, b - 5, 3, 5, STEEL); rect(x, a + 2, b - 6, 6, 1, '#2a2a30'); rect(x, a + 3, b - 3, 2, 1, '#c8a040'); }
    if (v === 'radio') { box3(x, P, 0.2, 0.35, 0.8, 0.6, 22, 30, '#6a3a20'); const [a, b] = P(0.25, 0.6, 29); rect(x, a, b, 5, 5, '#3a2a1a'); for (let j = 0; j < 5; j += 2) rect(x, a, b + j, 5, 1, '#8a6a48'); rect(x, a + 6, b + 1, 3, 2, '#e8d890'); rect(ex, a + 6, b + 1, 3, 2, '#ffe8a0'); rect(x, a + 7, b - 4, 1, 4, STEEL); }
    if (v === 'libro') { const [a, b] = P(0.2, 0.55, 22); poly(x, [[a, b], [a + 12, b], [a + 13, b - 3], [a + 1, b - 3]], '#f4f0e4'); rect(x, a + 6, b - 3, 1, 3, '#a8a090'); for (let k = 0; k < 3; k++) rect(x, a + 2, b - 2 + k, 3, 1, '#5a5a6a'); rect(x, a + 9, b - 4, 1, 4, '#2a4a8a'); }
  },
  // Barril de clavos
  barril(o, p) {
    const { x, P } = o;
    box(x, P, 0.25, 0.3, 0.75, 0.75, 0, 16, '#9a6a3a', '#7a4a24', '#5a3418');
    face(o, 0.25, 0.75, 0.75, 0, 16, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#7a4a24'); for (let i = 1; i < w; i += 3) rect(f, i, 0, 1, h, '#6a3e1e'); rect(f, 0, 3, w, 1, '#3a3a44'); rect(f, 0, h - 4, w, 1, '#3a3a44'); if (p.t) { rect(f, 1, 6, w - 2, 5, CREAM); pixelText(f, p.t, 1, 6, '#3a2a1a'); } });
    top(o, 0.25, 0.75, 0.3, 0.75, 16, '#6a6a74');
    for (let k = 0; k < 8; k++) { const [a, b] = P(0.3 + hash2(k, 1, 6) * 0.4, 0.35 + hash2(k, 2, 6) * 0.35, 16); rect(x, a, b, 1, 1, '#c8ccd4'); }
  },
  // Escalera de mano apoyada (decorado)
  escaleraMano(o) {
    const { x, P } = o;
    const [a, b] = P(0.3, 0.3, 0), [c, d] = P(0.55, 0.3, 58);
    for (let k = 0; k < 2; k++) for (let t = 0; t <= 1; t += 0.02) rect(x, Math.round(a + (c - a) * t) + k * 6, Math.round(b + (d - b) * t), 1, 1, '#c8a060');
    for (let t = 0.08; t < 1; t += 0.12) rect(x, Math.round(a + (c - a) * t), Math.round(b + (d - b) * t), 7, 1, '#a88040');
  },
  // Cortacésped rojo
  cortacesped(o) {
    const { x, P } = o;
    box(x, P, 0.2, 0.4, 0.8, 0.85, 3, 9, '#e04a3a', '#c8283c', '#8a1a24');
    box3(x, P, 0.35, 0.5, 0.65, 0.75, 9, 13, '#3a3a44');
    for (const [a2, b2] of [[0.25, 0.85], [0.75, 0.85]]) { const [m, n] = P(a2, b2, 0); rect(x, m - 2, n - 4, 4, 4, '#1a1a20'); rect(x, m - 1, n - 3, 2, 2, '#8a8a94'); }
    const [h1, h2] = P(0.5, 0.42, 9), [h3, h4] = P(0.5, 0.15, 30); for (let t = 0; t <= 1; t += 0.05) rect(x, Math.round(h1 + (h3 - h1) * t) - 3, Math.round(h2 + (h4 - h2) * t), 1, 1, '#5a5a64'); rect(x, h3 - 4, h4, 8, 1, '#2a2a30');
  },
  // Botas de agua en su caja, con el cartel
  botas(o) {
    const { x, P } = o;
    box3(x, P, 0.15, 0.35, 0.85, 0.8, 0, 6, '#8a6a48');
    for (const a of [0.25, 0.55]) { const [m, n] = P(a, 0.6, 6); rect(x, m, n - 12, 4, 12, '#e8c020'); rect(x, m, n - 2, 6, 2, '#e8c020'); rect(x, m, n - 12, 4, 1, '#fff07a'); rect(x, m + 1, n - 10, 1, 7, '#c8a010'); }
    const [m, n] = P(0.5, 0.8, 26); rect(x, m - 9, n, 19, 7, '#f4f0e4'); pixelText(x, 'LAST', m - 7, n + 1, '#c8283c');
  },
};
