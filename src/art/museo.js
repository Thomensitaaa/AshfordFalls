// ===== Interior del Museo de Ashford Falls =====
// Sala del pueblo (maqueta del pueblo viejo antes de 1934, herramientas de la presa, retrato de Elias Dalton),
// vestíbulo con la taquilla y el libro de visitas, y la sala del cometa (fotos de 1910, meteorito).
// En la pared del fondo, puertas cerradas: CÚPULA, DR. ASHBY y SÓTANO (privado).
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW } from '../util.js';
import { box } from './props.js';

function face(o, a0, a1, b, z0, z1, draw) {
  const w = Math.round((a1 - a0) * 16), h = Math.round(z1 - z0);
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  draw(fx, fex, w, h);
  const [X, Y] = o.P(a0, b, z1);
  o.x.drawImage(f, Math.round(X), Math.round(Y)); o.ex.drawImage(fe, Math.round(X), Math.round(Y));
}
const top = (o, a0, a1, b0, b1, z, col) => poly(o.x, [o.P(a0, b0, z), o.P(a1, b0, z), o.P(a1, b1, z), o.P(a0, b1, z)], col);
const ctext = (f, t, X, w, Y, c) => pixelText(f, t, X + Math.max(0, Math.round((w - pixelTextW(t)) / 2)), Y, c);
const GOLD = '#d8b048', GOLD_DK = '#8a6a20', GOLD_HI = '#f8e090';
const OAK = '#7a5232', OAK_DK = '#4a301a', OAK_HI = '#9a6a42';
const WALL = '#3a4a5a', WALL_DK = '#2a3644', WALL_HI = '#4e6072';    // azul pizarra de museo
const NAVY = '#1a2450', COMET = '#ffe15a';

const MUS = {
  // Maqueta del pueblo viejo (antes de 1934) en mesa con vitrina abierta: río, puente de 13 arcos, iglesia, casas (3 tiles)
  maqueta(o) {
    const { x, ex, P } = o;
    box(x, P, 0, 0.15, 3, 0.9, 0, 16, shade(OAK, 0.2), OAK, shade(OAK, -0.3));
    face(o, 0, 3, 0.9, 0, 16, (f, fe, w, h) => { rect(f, 0, 0, w, h, OAK); rect(f, 0, 0, w, 2, OAK_HI); for (let i = 4; i < w; i += 12) rect(f, i, 4, 8, h - 7, shade(OAK, 0.07)); rect(f, w / 2 - 12, 5, 24, 6, '#e8dcb8'); ctext(f, '1933', w / 2 - 12, 24, 5, '#4a3a20'); });
    // tablero inclinado (se ve el valle desde arriba): hierba, río, puente de trece arcos, iglesia, casas
    const r = rng(33);
    face(o, 0.1, 2.9, 0.55, 16, 36, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#5a7a3a');
      for (let k = 0; k < 60; k++) rect(f, Math.floor(r() * w), Math.floor(r() * h), 1, 1, r() < 0.5 ? '#6a8a4a' : '#4a6a32');
      // río serpenteando de izquierda a derecha
      const ry = i => Math.round(h * 0.55 + Math.sin(i * 0.12) * 3);
      for (let i = 0; i < w; i++) { rect(f, i, ry(i) - 1, 1, 3, '#3a6aa0'); if (i % 5 === 0) rect(f, i, ry(i), 1, 1, '#8ab8e0'); }
      // puente de trece arcos
      const bx = Math.round(w * 0.42); rect(f, bx, ry(bx) - 3, 2, 7, '#d8d0c0'); for (let k = 0; k < 4; k++) rect(f, bx - 1, ry(bx) - 2 + k * 2, 1, 1, '#a8a090');
      // calles y casitas (tejados rojos y grises) a las dos orillas
      rect(f, 2, 4, w - 4, 1, '#b8a888'); rect(f, 2, h - 4, w - 4, 1, '#b8a888');
      for (let i = 3; i < w - 3; i += 3 + Math.floor(r() * 2)) { if (Math.abs(i - bx) < 3) continue; const top = r() < 0.5; const y = top ? 1 + Math.floor(r() * 2) : h - 3 - Math.floor(r() * 2); rect(f, i, y, 2, 2, r() < 0.6 ? '#a83a2a' : '#6a6060'); rect(f, i, y + 1, 2, 1, '#e8dcc8'); }
      // iglesia (planta en cruz, más grande) junto al puente, con su cruz roja pintada a mano
      const cx = bx - 7, cy = 5; rect(f, cx, cy, 6, 3, '#f0e8d8'); rect(f, cx + 2, cy - 1, 2, 5, '#f0e8d8'); rect(f, cx + 4, cy, 2, 2, '#5a4a4a');
      rect(f, cx - 2, cy + 3, 1, 3, '#d82020'); rect(f, cx - 3, cy + 4, 3, 1, '#d82020');
      // aserradero y la presa al fondo (a la derecha)
      rect(f, w - 9, ry(w - 9) - 5, 4, 3, '#8a6a4a'); rect(f, w - 2, 0, 2, h, '#9a9488');
      // marco
      rect(f, 0, 0, w, 1, OAK_DK); rect(f, 0, h - 1, w, 1, OAK_DK); rect(f, 0, 0, 1, h, OAK_DK); rect(f, w - 1, 0, 1, h, OAK_DK);
    });
    // patas del atril del tablero
    for (const a of [0.3, 2.7]) { const [px, py] = P(a, 0.6, 16); rect(x, px, py - 2, 1, 2, OAK_DK); }
    // borde de cristal
    face(o, 0.1, 2.9, 0.85, 16, 20, (f, fe, w, h) => { rect(f, 0, 0, w, 1, '#c8d8e0'); rect(f, 6, 1, 1, 2, '#ffffff'); });
  },
  // Vitrina alta con las herramientas de la presa (pico, barrena, casco, plano enrollado)
  vitrinaPresa(o) {
    const { x, ex, P } = o;
    box(x, P, 0.08, 0.3, 0.92, 0.85, 0, 14, shade(OAK, 0.2), OAK, shade(OAK, -0.3));
    face(o, 0.08, 0.92, 0.85, 0, 14, (f, fe, w, h) => { rect(f, 0, 0, w, h, OAK); rect(f, 1, 2, w - 2, h - 4, shade(OAK, 0.08)); });
    top(o, 0.1, 0.9, 0.32, 0.83, 14, '#2a3a3a');
    // pico, barrena y casco de minero
    const [ax, ay] = P(0.2, 0.55, 14); for (let k = 0; k < 9; k++) rect(x, ax + k, ay - 1 - Math.round(k * 0.3), 1, 1, '#7a5a3a'); rect(x, ax + 7, ay - 5, 1, 5, '#8a8a90'); rect(x, ax + 6, ay - 5, 3, 1, '#8a8a90');
    const [hx, hy] = P(0.6, 0.6, 14); rect(x, hx, hy - 3, 5, 3, '#c8a020'); rect(x, hx - 1, hy - 1, 7, 1, '#a88010'); rect(x, hx + 2, hy - 4, 1, 1, '#f0f0d0');
    const [bx, by] = P(0.4, 0.7, 14); rect(x, bx, by - 1, 6, 1, '#6a6a70');
    // cristal y estante superior con el plano enrollado
    face(o, 0.08, 0.92, 0.85, 14, 44, (f, fe, w, h) => { rect(f, 0, 0, w, 1, OAK_DK); rect(f, 0, 0, 1, h, OAK_DK); rect(f, w - 1, 0, 1, h, OAK_DK); rect(f, 2, 3, 1, h - 6, '#ffffff'); rect(f, 1, 14, w - 2, 1, '#c8d8e0'); rect(f, 3, 9, 8, 3, '#e8dcb8'); rect(f, 3, 9, 1, 3, '#c8b890'); });
    box(x, P, 0.08, 0.3, 0.92, 0.85, 44, 47, shade(OAK, 0.2), OAK, shade(OAK, -0.3));
    rect(ex, ...P(0.15, 0.85, 40), 10, 1, 'rgba(255,240,200,0.5)');
  },
  // Meteorito sobre pedestal con cordón (sala del cometa)
  meteorito(o) {
    const { x, ex, P } = o;
    box(x, P, 0.2, 0.35, 0.8, 0.8, 0, 22, '#e8e0d0', '#c8c0b0', '#a8a090');
    face(o, 0.2, 0.8, 0.8, 0, 22, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#d8d0c0'); rect(f, 0, 0, w, 2, '#f0e8dc'); rect(f, 2, 8, w - 4, 4, '#2a2a2a'); rect(f, 3, 9, w - 6, 2, GOLD); });
    const [mx, my] = P(0.5, 0.58, 22);
    const r = rng(17);
    for (let j = -5; j <= 1; j++) for (let i = -6; i <= 6; i++) { const d = (i * i) / 36 + (j * j) / 25; if (d <= 1 + (r() - 0.5) * 0.2) rect(x, mx + i, my + j - 1, 1, 1, r() < 0.15 ? '#8a6a4a' : (i < -2 && j < -2 ? '#6a6a70' : '#3a3a40')); }
    rect(x, mx - 2, my - 4, 2, 1, '#a8a8b0'); rect(x, mx + 3, my - 2, 1, 1, '#c8a060');
    rect(ex, mx - 1, my - 3, 1, 1, '#ffb060');                                     // un brillo raro
  },
  // Atril con el libro de visitas abierto
  libroFirmas(o) {
    const { x, P } = o; const [cx, cy] = P(0.5, 0.6, 0);
    rect(x, cx - 1, cy - 20, 2, 20, OAK_DK); rect(x, cx - 4, cy - 1, 8, 1, OAK_DK);
    poly(x, [[cx - 8, cy - 22], [cx + 8, cy - 22], [cx + 7, cy - 18], [cx - 7, cy - 18]], OAK);
    rect(x, cx - 7, cy - 25, 7, 4, '#f4efe0'); rect(x, cx, cy - 25, 7, 4, '#ece4d0'); rect(x, cx, cy - 25, 1, 4, '#8a7a5a');
    for (let k = 0; k < 3; k++) { rect(x, cx - 6, cy - 24 + k, 4 + (k % 2), 1, '#6a6a80'); rect(x, cx + 2, cy - 24 + k, 3, 1, '#6a6a80'); }
    rect(x, cx + 6, cy - 27, 1, 4, '#2a2a2a');                                         // bolígrafo con cadenita
  },
  // Poste de latón con cordón rojo (une hacia la derecha si no es end)
  cordon(o, p) {
    const { x, P } = o; const [px, py] = P(0.5, 0.5, 0);
    rect(x, px - 2, py - 1, 4, 1, GOLD_DK); rect(x, px - 1, py - 18, 2, 17, GOLD); rect(x, px - 1, py - 20, 2, 2, GOLD_HI);
    if (p.end) return;
    for (let k = 0; k < 16; k++) rect(x, px + k, py - 16 + Math.round(Math.sin(k / 16 * Math.PI) * 4), 1, 1, '#a8203a');
  },
  // Maniquí con el traje de 1910 (sombrero y prismáticos), en peana
  maniqui(o) {
    const { x, P } = o; const [cx, cy] = P(0.5, 0.6, 0);
    rect(x, cx - 5, cy - 3, 10, 3, OAK_DK); rect(x, cx, cy - 10, 1, 7, '#2a2a2a');
    rect(x, cx - 4, cy - 30, 8, 20, '#3a3a4a'); rect(x, cx - 4, cy - 30, 8, 2, '#4a4a5a'); rect(x, cx - 1, cy - 30, 2, 10, '#f0e8d8'); rect(x, cx, cy - 28, 1, 6, '#8a2a2a');
    rect(x, cx - 6, cy - 28, 2, 14, '#3a3a4a'); rect(x, cx + 4, cy - 28, 2, 14, '#3a3a4a');
    rect(x, cx - 3, cy - 37, 6, 7, '#d8ccb8');
    rect(x, cx - 5, cy - 39, 10, 1, '#2a2a2a'); rect(x, cx - 3, cy - 43, 6, 4, '#2a2a2a'); rect(x, cx - 3, cy - 40, 6, 1, '#8a2a2a');
    rect(x, cx - 3, cy - 22, 3, 2, '#1a1a1a'); rect(x, cx + 1, cy - 22, 3, 2, '#1a1a1a');     // prismáticos al cuello
  },
};

// Pared del fondo (W = 24 tiles × 16 = 384 px)
export function paintMuseoBack(x, ex, W, H) {
  rect(x, 0, 0, W, H, WALL);
  for (let i = 0; i < W; i += 24) rect(x, i, 0, 1, H, WALL_DK);
  rect(x, 0, 0, W, 6, '#e8e0d0'); rect(x, 0, 6, W, 1, '#b8b0a0'); for (let i = 0; i < W; i += 6) rect(x, i + 1, 2, 3, 3, '#d8d0c0');
  const zb = H - 14; rect(x, 0, zb, W, 14, OAK_DK); rect(x, 0, zb, W, 1, OAK_HI); rect(x, 0, H - 3, W, 3, '#1a120a');
  const frame = (X, Y, w, h) => { rect(x, X - 2, Y - 2, w + 4, h + 4, GOLD_DK); rect(x, X - 1, Y - 1, w + 2, h + 2, GOLD); };
  const placa = (X, w, Y, t) => { rect(x, X, Y, w, 7, '#1a1a1a'); ctext(x, t, X, w, Y + 1, GOLD_HI); };
  const door = (dx, w, label, lw) => {
    rect(x, dx - 2, zb - 46, w + 4, 46, OAK_DK); rect(x, dx, zb - 44, w, 44, OAK); rect(x, dx + 2, zb - 42, w - 4, 18, shade(OAK, 0.08)); rect(x, dx + 2, zb - 22, w - 4, 18, shade(OAK, 0.08)); rect(x, dx + w - 4, zb - 22, 2, 2, GOLD);
    const L = lw || w + 8; rect(x, dx + w / 2 - L / 2, zb - 54, L, 7, '#1a1a1a'); ctext(x, label, dx + w / 2 - L / 2, L, zb - 53, GOLD_HI);
  };
  // ---- sala del pueblo (x 0..9)
  // retrato de Elias Dalton (grande, con placa)
  const ex0 = 18, ey0 = 22; frame(ex0, ey0, 22, 30); rect(x, ex0, ey0, 22, 30, '#2a2420');
  rect(x, ex0 + 5, ey0 + 18, 12, 12, '#1a1a1a'); rect(x, ex0 + 10, ey0 + 18, 2, 4, '#e8e0d0');
  rect(x, ex0 + 7, ey0 + 7, 8, 10, '#d0a888'); rect(x, ex0 + 6, ey0 + 5, 10, 3, '#4a3a2a'); rect(x, ex0 + 7, ey0 + 15, 8, 3, '#6a5a4a');
  rect(x, ex0 + 8, ey0 + 10, 2, 1, '#1a1a1a'); rect(x, ex0 + 12, ey0 + 10, 2, 1, '#1a1a1a');
  placa(ex0 - 6, 34, ey0 + 34, 'E. DALTON');
  // fotos de la construcción de la presa
  for (let k = 0; k < 3; k++) { const X = 64 + k * 22, Y = 24 + (k % 2) * 4; frame(X, Y, 16, 12); rect(x, X, Y, 16, 12, '#8a8070'); rect(x, X + 1, Y + 7, 14, 5, '#5a5448'); rect(x, X + 2 + k * 3, Y + 3, 6, 4, '#c8c0b0'); }
  placa(62, 66, 42, 'PRESA 1934');
  // plano del pueblo viejo enmarcado
  frame(118, 24, 22, 16); rect(x, 118, 24, 22, 16, '#e8dcb8'); for (let s = 0; s < 22; s++) rect(x, 118 + s, 32 + Math.round(Math.sin(s * 0.4) * 2), 1, 1, '#4a7ab0'); rect(x, 128, 28, 2, 2, '#c8283c');
  // ---- vestíbulo (x 9..16): puertas de la cúpula y del sótano, horarios
  door(172, 16, 'CUPULA', 30);
  rect(x, 175, zb - 40, 10, 12, '#141a24'); for (let k = 0; k < 5; k++) rect(x, 176 + k * 2, zb - 39 + k * 2, 3, 1, '#8a8a90');   // escalera de caracol tras el cristal
  rect(x, 197, 40, 20, 28, '#f4efe0'); rect(x, 197, 40, 20, 6, NAVY); ctext(x, 'HORA', 197, 20, 40, COMET);
  for (let k = 0; k < 4; k++) rect(x, 200, 49 + k * 4, 14, 1, '#6a6a6a');
  door(228, 16, 'SOTANO', 30);
  for (let k = 0; k < 6; k++) rect(x, 229 + k * 2, zb - 26 + (k % 2), 2, 1, '#8a8a90');
  rect(x, 234, zb - 24, 4, 4, '#6a6a70');
  rect(x, 220, zb - 64, 32, 7, '#7a1a1a'); ctext(x, 'PRIVADO', 220, 32, zb - 63, '#f4efe0');
  // ---- sala del cometa (x 16..24): despacho del director, pancarta, fotos de 1910 y la órbita
  door(284, 16, 'DR. ASHBY', 40);
  rect(x, 316, 22, 66, 12, NAVY); rect(x, 316, 22, 66, 1, COMET); rect(x, 316, 33, 66, 1, COMET); ctext(x, 'HALLEY VUELVE', 316, 66, 25, COMET); ctext(ex, 'HALLEY VUELVE', 316, 66, 25, '#806a20');
  for (let k = 0; k < 2; k++) {
    const X = 322 + k * 30, Y = 40;
    frame(X, Y, 18, 14); rect(x, X, Y, 18, 14, '#1a1a22');
    for (let s = 0; s < 8; s++) rect(x, X + 3 + s, Y + 9 - Math.round(s * 0.5), 1, 1, '#d8d0c0'); rect(x, X + 11, Y + 4, 2, 2, '#ffffff');
    rect(x, X, Y + 11, 18, 3, '#2a2a2a');
  }
  placa(326, 46, 58, 'MAYO 1910');
  // gráfico de la órbita (elipse con el Sol)
  frame(329, 68, 40, 10); rect(x, 329, 68, 40, 10, '#10142a');
  for (let a = 0; a < 360; a += 6) { const t = a * Math.PI / 180; rect(x, 349 + Math.round(Math.cos(t) * 18), 73 + Math.round(Math.sin(t) * 3), 1, 1, '#7a8ab0'); }
  rect(x, 333, 72, 2, 2, '#ffd040'); rect(x, 365, 71, 2, 2, '#ffffff');
}

// Suelo: tablones de roble encerado
export function sueloMuseo(t, fx, fy, px, py, n) {
  if (t !== 'roble') return null;
  const row = Math.floor(py / 6), off = (row * 37) % 48;
  const plank = Math.floor((px + off) / 48);
  let c = (hash2(plank, row, 81) > 0.5) ? [132, 92, 56] : [118, 80, 48];
  if (((px + off) % 48 + 48) % 48 === 0 || ((py % 6) + 6) % 6 === 0) c = c.map(q => q * 0.72);
  else if (hash2(px >> 2, py, 83) > 0.94) c = c.map(q => q + 14);
  return c.map(q => q + n * 8);
}

export const MUSEO_PAINTERS = MUS;
