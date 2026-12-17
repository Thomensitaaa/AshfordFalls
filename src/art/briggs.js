// ===== Casa de los Briggs (Elm baja nº 45): el cuarto de Tommy =====
// Cama pequeña con Tommy dormido boca arriba, mesilla con la radio, alargador hasta el enchufe de la pared del fondo,
// cómoda con cromos de béisbol, y la pared con papel de cohetes. Pintores de objetos (se mezclan en PAINTERS).
// Geometría: P(a, b, z) con a = 0..1 a lo ancho del tile, b = profundidad, z = altura en px nativos.
import { rect, shade, hash2, rng, pixelText, mixHex } from '../util.js';
import { box } from './props.js';

const box3 = (x, P, a0, b0, a1, b1, z0, z1, c) => box(x, P, a0, b0, a1, b1, z0, z1, shade(c, 0.12), c, shade(c, -0.25));

export const BRIGGS_PAINTERS = {
  // Corona de flores blancas en la puerta de los Briggs (Día 3, si Tommy murió): aro verde, flores y cinta morada
  corona(o, p) {
    const { x, P } = o; const [cx, cy] = P(p.a ?? 0.5, 0.05, p.z ?? 22);
    const q = rng(91);
    for (let k = 0; k < 22; k++) { const t = k / 22 * Math.PI * 2; rect(x, Math.round(cx + Math.cos(t) * 5) - 1, Math.round(cy + Math.sin(t) * 5) - 1, 3, 3, k % 2 ? '#2a5a32' : '#3a7a42'); }
    for (let k = 0; k < 9; k++) { const t = q() * Math.PI * 2; rect(x, Math.round(cx + Math.cos(t) * 5), Math.round(cy + Math.sin(t) * 5), 2, 2, '#f4f0e6'); }
    rect(x, cx - 1, cy + 4, 3, 2, '#5a2a6a'); rect(x, cx - 2, cy + 6, 2, 5, '#5a2a6a'); rect(x, cx + 1, cy + 6, 2, 4, '#4a1a5a');
  },
  // Cartel de DESAPARECIDO grapado a un poste o farola (Día 3, si Tommy desapareció): folio, foto en gris y letras rojas
  cartelDesap(o, p) {
    const { x, P } = o; const [cx, cy] = P(p.a ?? 0.5, p.b ?? 0.5, p.z ?? 22);
    rect(x, cx - 5, cy - 7, 10, 13, '#f4f0e4'); rect(x, cx - 5, cy + 6, 10, 1, '#c8c0b0');
    rect(x, cx - 4, cy - 6, 8, 2, '#c8283c');
    rect(x, cx - 3, cy - 3, 6, 5, '#8a8a8a'); rect(x, cx - 2, cy - 2, 4, 2, '#d0c8b8'); rect(x, cx - 2, cy - 3, 4, 1, '#c8283c');
    rect(x, cx - 4, cy + 3, 8, 1, '#3a3a3a'); rect(x, cx - 3, cy + 5, 6, 1, '#6a6a6a');
  },
  // Cama de Tommy (ocupa 2×2 desde x, y): edredón de béisbol, Tommy dormido con la cara girada al techo
  tbCama(o) {
    const { x, P } = o;
    box(x, P, 0.08, 0.15, 1.92, 1.85, 0, 6, '#8a6a48', '#7a5a3a', '#4a3424');
    box(x, P, 0.12, 0.12, 1.88, 1.88, 6, 11, '#3a6aa8', '#2e5a92', '#1e3e6a');
    const q = rng(71);
    for (let k = 0; k < 14; k++) { const [sx, sy] = P(0.7 + q() * 1.1, 0.25 + q() * 1.5, 11); rect(x, sx, sy, 2, 2, '#f4f0e6'); rect(x, sx, sy, 1, 1, '#c8283c'); }
    // Tommy bajo el edredón: el bulto del cuerpo y la cabeza en la almohada
    box(x, P, 0.75, 0.6, 1.7, 1.4, 11, 14, '#4a7ab8', '#3a6aa8', '#2a4a7a');
    box(x, P, 0.18, 0.35, 0.7, 1.65, 11, 14, '#f4f0e6', '#e0dccc', '#b8b4a4');
    const [hx, hy] = P(0.38, 1.0, 14);
    rect(x, hx - 3, hy - 5, 7, 6, '#e8b890'); rect(x, hx - 3, hy - 6, 7, 2, '#c8803a'); rect(x, hx - 4, hy - 5, 1, 3, '#c8803a');
    rect(x, hx - 2, hy - 3, 2, 1, '#5a3a2a'); rect(x, hx + 1, hy - 3, 2, 1, '#5a3a2a');   // ojos medio abiertos
    rect(x, hx - 1, hy - 1, 2, 1, '#a86a5a');
    // sábana húmeda: manchas más oscuras y barro verde a los pies
    for (let k = 0; k < 6; k++) { const [mx, my] = P(1.6 + q() * 0.25, 0.4 + q() * 1.2, 11); rect(x, mx, my, 2, 1, '#4a6a3a'); }
    // cabecero y pie
    box(x, P, 0.02, 0.1, 0.14, 1.9, 0, 22, '#a87a4a', '#8a5a34', '#5a3a20');
    box(x, P, 1.86, 0.1, 1.98, 1.9, 0, 14, '#a87a4a', '#8a5a34', '#5a3a20');
  },
  // Mesilla con la radio (la de la Estática) y un vaso de agua lleno hasta el borde
  tbRadio(o) {
    const { x, ex, P } = o, c = '#c8b088';
    box(x, P, 0.18, 0.25, 0.82, 0.8, 0, 13, shade(c, 0.12), c, shade(c, -0.3));
    const [rx, ry] = P(0.15, 0.6, 13);
    rect(x, rx, ry - 8, 12, 8, '#6a3a2a'); rect(x, rx, ry - 8, 12, 1, '#8a5a3a');
    for (let j = 0; j < 3; j++) rect(x, rx + 1, ry - 6 + j * 2, 5, 1, '#3a2018');              // rejilla del altavoz
    rect(x, rx + 7, ry - 6, 4, 2, '#d8c890'); rect(ex, rx + 7, ry - 6, 4, 2, '#7affa0');     // dial
    rect(x, rx + 8, ry - 3, 2, 2, '#c8c8c8'); rect(x, rx + 11, ry - 12, 1, 4, '#a8acb4');     // rueda y antena
    const [gx, gy] = P(0.78, 0.7, 13); rect(x, gx, gy - 4, 2, 4, '#b8d8e8'); rect(x, gx, gy - 4, 2, 1, '#e8f8ff');
  },
  // Enchufe de la pared del fondo con el alargador naranja que llega hasta la radio
  tbEnchufe(o) {
    const { x, P } = o;
    const [ax, ay] = P(0.5, 1, 10); rect(x, ax - 2, ay - 3, 5, 6, '#f4f0e6'); rect(x, ax - 2, ay - 3, 5, 1, '#ffffff'); rect(x, ax - 1, ay - 1, 1, 2, '#3a3a3a'); rect(x, ax + 1, ay - 1, 1, 2, '#3a3a3a');
    rect(x, ax - 1, ay + 1, 3, 3, '#e8792b');
  },
  tbCable(o, p) {
    const { x, P } = o;
    for (let k = 0; k <= 16; k++) { const [cx, cy] = P(k / 16, 0.95, 0); rect(x, cx, cy - 1, 1, 1, '#e8792b'); }
    if (p.fin) { const [cx, cy] = P(0.5, 0.95, 0); rect(x, cx, cy - 10, 1, 9, '#e8792b'); }
  },
  // Cómoda con cromos, una pelota de béisbol firmada y un guante
  tbComoda(o) {
    const { x, P } = o, c = '#d8c8a8';
    box3(x, P, 0.08, 0.3, 0.92, 0.9, 0, 18, c);
    const [fx, fy] = P(0.08, 0.3, 18);
    for (let j = 0; j < 3; j++) { rect(x, fx + 1, fy + 3 + j * 5, 12, 1, shade(c, -0.3)); rect(x, fx + 6, fy + 5 + j * 5, 2, 1, '#8a6a3a'); }
    const [bx, by] = P(0.3, 0.6, 18); rect(x, bx, by - 3, 3, 3, '#f4f0e6'); rect(x, bx + 1, by - 2, 1, 1, '#c8283c');
    const [gx, gy] = P(0.65, 0.6, 18); rect(x, gx, gy - 3, 5, 3, '#a8682a'); rect(x, gx + 1, gy - 4, 3, 1, '#8a5020');
    for (let k = 0; k < 4; k++) { const [cx, cy] = P(0.15 + k * 0.18, 0.85, 18); rect(x, cx, cy - 1, 2, 1, ['#3a6ab0', '#c8283c', '#3a8a3a', '#e8c040'][k]); }
  },
};

// Pared del fondo: papel de cohetes y estrellas, friso, banderín de los Mariners y un dibujo de Tommy
export function paintTommyBack(x, ex, W, H) {
  rect(x, 0, 0, W, H, '#c8d8e8');
  for (let j = 6; j < H - 14; j += 12) for (let i = (j / 12) % 2 ? 6 : 0; i < W; i += 12) {
    rect(x, i + 2, j, 1, 4, '#e86a3a'); rect(x, i + 1, j + 3, 3, 1, '#8aa0c0'); rect(x, i + 2, j - 1, 1, 1, '#f4f0e6');
    rect(x, i + 8, j + 5, 1, 1, '#f0d040');
  }
  rect(x, 0, H - 14, W, 14, '#e8e2d0'); for (let i = 0; i < W; i += 6) rect(x, i, H - 12, 1, 9, '#d0c8b4'); rect(x, 0, H - 15, W, 2, '#a89880'); rect(x, 0, H - 3, W, 3, '#8a7a64');
  rect(x, 0, 0, W, 3, '#e8e2d0'); rect(x, 0, 3, W, 1, '#9aaac0');
  // banderín
  for (let j = 0; j < 8; j++) rect(x, 40, 10 + j, 18 - j * 2, 1, '#1a3a6a'); pixelText(x, 'M', 42, 12, '#2aa8a0'); rect(x, 39, 9, 1, 10, '#d8d0b8');
  // dibujo de Tommy a ceras: una casa, un lago y una campana que sale del agua
  const dx = 100, dy = 8;
  rect(x, dx - 1, dy - 1, 26, 20, '#c8c0a8'); rect(x, dx, dy, 24, 18, '#f8f4e8');
  rect(x, dx + 2, dy + 6, 6, 5, '#c8283c'); for (let s = 0; s < 3; s++) rect(x, dx + 2 + s, dy + 5 - s, 6 - s * 2, 1, '#5a3a2a');
  for (let i = 0; i < 24; i++) rect(x, dx + i, dy + 12 + Math.round(Math.sin(i * 0.8)), 1, 5, i % 3 ? '#3a7ab8' : '#2a5a98');
  rect(x, dx + 15, dy + 8, 4, 4, '#d8a838'); rect(x, dx + 16, dy + 7, 2, 1, '#d8a838'); rect(x, dx + 16, dy + 12, 2, 1, '#8a6a20');
  pixelText(x, '333', dx + 2, dy + 1, '#3a3a3a');
  for (let k = 0; k < 6; k++) rect(x, 10 + hash2(k, 3, 9) * (W - 20), 4 + hash2(k, 4, 9) * 30, 1, 1, mixHex('#ffffff', '#c8d8e8', 0.3));
}
