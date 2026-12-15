// ===== Colector de la Calle Mayor (alcantarilla de los años 50) =====
// Pared del fondo: ladrillo sudado con arcos de refuerzo, la rejilla hacia la Plaza (oeste), el tubo por el que solo
// cabría Kevin, los pates que suben al registro del sótano del arcade, la placa de 1954, la grieta que deja ver la
// piedra del Conducto Bajo de 1934 y, al este, el techo hundido del socavón de las obras con la escalera de los obreros.
// Suelos: 'colector' (ladrillo) y 'reguera' (el canalillo central, con un hilo de agua en plena sequía).
// Objetos: escombros y, en la calle, el socavón tapado con tablones y el cuadro eléctrico (data/cuadro.js).
import { rect, shade, hash2, rng, pixelText, pixelTextW, mkCanvas } from '../util.js';
import { box } from './props.js';

const line = (x, ax, ay, bx, by, c, t = 1) => { const n = Math.max(1, Math.round(Math.max(Math.abs(bx - ax), Math.abs(by - ay)))); for (let k = 0; k <= n; k++) rect(x, ax + (bx - ax) * k / n, ay + (by - ay) * k / n, t, t, c); };

const ctext = (f, t, X, w, Y, c) => pixelText(f, t, X + Math.max(0, Math.round((w - pixelTextW(t)) / 2)), Y, c);

// posiciones (px nativos de la pared, 16 px por casilla) que usa también data/zonas/colector.js
export const COL = { rejilla: 6, tubo: 64, pates: 128, placa: 196, grieta: 280, socavon: 408 };

export function paintColectorBack(x, ex, W, H) {
  rect(x, 0, 0, W, H, '#2a2420');
  // ladrillo a soga, oscuro y húmedo
  for (let j = 0; j < H; j += 4) for (let i = ((j / 4) & 1) * 4 - 8; i < W; i += 8) {
    const c = shade('#5a3a2c', (hash2(i, j, 61) - 0.5) * 0.22 - (j < 10 ? 0.15 : 0));
    rect(x, Math.max(0, i), j, 7, 3, c); rect(x, Math.max(0, i), j + 3, 8, 1, '#2a1e18'); rect(x, i + 7, j, 1, 4, '#2a1e18');
  }
  // arcos de refuerzo cada 5 casillas (pilastra y medio arco que se pierde en el techo)
  for (let px = 40; px < W; px += 80) {
    rect(x, px, 8, 8, H - 8, '#4a3024'); rect(x, px, 8, 1, H - 8, '#6a4434'); rect(x, px + 7, 8, 1, H - 8, '#24180f');
    for (let k = 0; k < 14; k++) { const yy = 8 - Math.round(Math.sqrt(Math.max(0, 196 - k * k)) * 0.55); rect(x, px - k - 1, yy, 1, 3, '#4a3024'); rect(x, px + 8 + k, yy, 1, 3, '#4a3024'); }
  }
  // salitre y verdín que suben desde la reguera
  for (let i = 0; i < W; i++) { const hh = 10 + Math.round(5 * Math.sin(i / 13) + 4 * hash2(i, 1, 17)); for (let j = H - hh; j < H; j++) if (hash2(i, j, 19) > 0.55) rect(x, i, j, 1, 1, hash2(i, j, 23) > 0.9 ? '#5a6a52' : '#2e3a2c'); }
  // chorretones de agua que bajan de las juntas
  for (let k = 0; k < 14; k++) { const cx = Math.floor(hash2(k, 5, 29) * W), cy = 6 + Math.floor(hash2(k, 6, 29) * 20); for (let j = cy; j < H - 6; j++) if (hash2(k, j, 31) > 0.2) rect(x, cx, j, 1, 1, '#3a4a44'); }
  // tubería de servicio bajo el techo
  rect(x, 0, 3, W, 3, '#4a4440'); rect(x, 0, 3, W, 1, '#6a625a'); for (let i = 24; i < W; i += 52) rect(x, i, 2, 3, 5, '#2a2624');

  // --- oeste: rejilla hacia la Plaza (otro túnel, con candado nuevo)
  { const gx = COL.rejilla, gy = H - 40, gw = 22, gh = 34;
    rect(x, gx - 2, gy - 2, gw + 4, gh + 2, '#3a3a40'); rect(x, gx, gy, gw, gh, '#05060a');
    for (let i = 1; i < gw; i += 4) rect(x, gx + i, gy, 2, gh, '#6a6a72'); for (let j = 4; j < gh; j += 10) rect(x, gx, gy + j, gw, 2, '#5a5a62');
    rect(x, gx + gw - 6, gy + 16, 5, 6, '#c8a030'); rect(x, gx + gw - 5, gy + 13, 3, 3, '#8a8a90'); rect(x, gx + gw - 4, gy + 18, 1, 2, '#3a2a10'); }
  // --- tubo de desagüe (40 cm: solo cabría Kevin)
  { const cx = COL.tubo + 8, cy = H - 22;
    for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const d = i * i + j * j; if (d <= 64) rect(x, cx + i, cy + j, 1, 1, d > 44 ? '#7a7a74' : d > 36 ? '#4a4a46' : '#06070a'); }
    for (let j = cy + 6; j < H - 4; j++) rect(x, cx - 1 + Math.round(Math.sin(j) * 0.6), j, 2, 1, '#3a5a54'); }
  // --- pates de hierro que suben al registro del sótano del arcade (con la boca del pozo en el techo)
  { const px = COL.pates;
    rect(x, px - 2, 0, 20, 8, '#0a0806'); rect(x, px - 3, 8, 22, 2, '#3a2a20');
    for (let j = 10; j < H - 6; j += 6) { rect(x, px + 2, j, 12, 2, '#8a5a3a'); rect(x, px + 2, j, 12, 1, '#b07a4a'); rect(x, px + 2, j + 2, 1, 2, '#5a3a24'); rect(x, px + 13, j + 2, 1, 2, '#5a3a24'); }
    // palotes de tiza al lado: alguien ha contado algo (las mismas rayas que en el sótano)
    for (let k = 0; k < 7; k++) rect(x, px + 22 + k * 2 + (k === 4 ? 1 : 0), 30, 1, 6, '#c8c8c0'); rect(x, px + 21, 33, 11, 1, '#c8c8c0'); }
  // --- placa del colector (1954)
  { const px = COL.placa, py = 16; rect(x, px - 1, py - 1, 34, 14, '#2a2a24'); rect(x, px, py, 32, 12, '#8a7a4a'); rect(x, px, py, 32, 1, '#b0a070');
    ctext(x, 'STORM', px, 32, py + 1, '#2a2418'); ctext(x, '1954', px, 32, py + 7, '#2a2418'); for (const [a, b] of [[1, 1], [30, 1], [1, 10], [30, 10]]) rect(x, px + a, py + b, 1, 1, '#d0c090'); }
  // --- la grieta: detrás del ladrillo, piedra grande y vieja (1934) con algo tallado
  { const gx = COL.grieta, gy = 14, gw = 30, gh = 30;
    const r = rng(77);
    const inside = (i, j) => { const w = gw * 0.5 * (1 - Math.abs(j - gh / 2) / (gh * 0.62)) + Math.sin(j * 1.3) * 2.5; return Math.abs(i - gw / 2 + Math.sin(j * 0.4) * 3) < w; };
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) if (inside(i, j)) {
      const bx = Math.floor((i + (Math.floor(j / 10) & 1) * 7) / 14), by = Math.floor(j / 10);
      const edge = (i + (Math.floor(j / 10) & 1) * 7) % 14 === 0 || j % 10 === 0;
      rect(x, gx + i, gy + j, 1, 1, edge ? '#1e221e' : shade('#4e5650', (hash2(bx, by, 81) - 0.5) * 0.25 + (hash2(i, j, 83) > 0.85 ? -0.2 : 0)));
    }
    // marca tallada: un círculo partido por rayas
    const mx = gx + 15, my = gy + 15;
    for (let a = 0; a < 32; a++) { const t = a / 32 * Math.PI * 2; rect(x, mx + Math.round(Math.cos(t) * 5), my + Math.round(Math.sin(t) * 5), 1, 1, '#a8b0a0'); }
    for (let k = -1; k <= 1; k++) line(x, mx + k * 3, my - 7, mx + k * 3, my + 7, '#a8b0a0');
    // ladrillos caídos del borde
    for (let k = 0; k < 6; k++) rect(x, gx + 4 + Math.floor(r() * 22), gy + gh + Math.floor(r() * 4), 4, 2, '#5a3a2c'); }
  // --- este: el techo hundido del socavón (luz de arriba) y la escalera de los obreros
  { const sx = COL.socavon, sw = 52;
    for (let i = 0; i < sw; i++) { const d = Math.round(10 + 6 * Math.sin(i * 0.37) + 4 * hash2(i, 2, 91) - Math.abs(i - sw / 2) * 0.3); rect(x, sx + i, 0, 1, Math.max(2, d), '#7a6a52'); rect(x, sx + i, Math.max(2, d), 1, 2, '#4a3a2a'); }
    // tierra y raíces colgando
    for (let k = 0; k < 10; k++) { const rx = sx + 4 + Math.floor(hash2(k, 3, 93) * (sw - 8)); for (let j = 10; j < 18 + Math.floor(hash2(k, 4, 93) * 12); j++) rect(x, rx + Math.round(Math.sin(j * 0.7 + k)), j, 1, 1, '#5a4430'); }
    // haz de luz (canal emisivo: de día se nota, de noche lo dibuja la farola)
    for (let j = 0; j < H; j++) { const w = 22 + j * 0.35, a = 0.16 * (1 - j / H); ex.fillStyle = `rgba(255,240,210,${a.toFixed(3)})`; ex.fillRect(Math.round(sx + sw / 2 - w / 2), j, Math.round(w), 1); }
    // escalera de mano de madera, apoyada
    const lx = sx + 18;
    for (let j = 4; j < H - 2; j++) { const o = Math.round((H - j) * 0.08); rect(x, lx + o, j, 2, 1, '#9a7a4a'); rect(x, lx + 12 + o, j, 2, 1, '#8a6a3e'); }
    for (let j = 10; j < H - 4; j += 7) { const o = Math.round((H - j) * 0.08); rect(x, lx + o + 2, j, 10, 2, '#b08a54'); }
  }
}

// ---------------------------------------------------------------- suelos
export function sueloColector(t, fx, fy, px, py, n) {
  if (t === 'colector') {
    let c = [84, 62, 50].map(k => k + n * 12);
    const row = Math.floor(fy * 4), col = Math.floor(fx * 2 + (row & 1) * 0.5);
    if ((fy * 4) % 1 < 0.14 || (fx * 2 + (row & 1) * 0.5) % 1 < 0.06) c = [44, 34, 28];
    else c = c.map(k => k + (hash2(col, row, 97) - 0.5) * 18);
    if (hash2(Math.floor(fx * 6), Math.floor(fy * 6), 99) > 0.93) c = [64, 78, 64];      // verdín
    return c;
  }
  if (t === 'reguera') {
    const edge = fy % 1;
    if (edge < 0.12 || edge > 0.88) return [62, 52, 44].map(k => k + n * 8);               // bordillos del canalillo
    const v = Math.sin(fx * 5.1 + Math.sin(fy * 6) * 1.2) * 0.5 + 0.5;
    let c = [30 + v * 14, 44 + v * 18, 40 + v * 16].map(k => k + n * 5);
    if (hash2(Math.floor(fx * 5), Math.floor(fy * 7), 101) > 0.96) c = [110, 140, 130];   // brillos del hilo de agua
    return c;
  }
  return null;
}

// ---------------------------------------------------------------- objetos
function face(o, a0, a1, b, z0, z1, draw) {
  const w = Math.round((a1 - a0) * 16), h = Math.round(z1 - z0);
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  draw(fx, fex, w, h);
  const [X, Y] = o.P(a0, b, z1);
  o.x.drawImage(f, Math.round(X), Math.round(Y)); o.ex.drawImage(fe, Math.round(X), Math.round(Y));
}
export const COLECTOR_PAINTERS = {
  // Cuadro eléctrico de la calle: armario gris del ayuntamiento, puerta forzada entreabierta, cartel de peligro
  cuadroCalle(o) {
    const { x, P } = o, c = '#7a8088';
    box(x, P, 0.15, 0.3, 0.85, 0.75, 0, 34, shade(c, 0.12), c, shade(c, -0.35));
    face(o, 0.15, 0.85, 0.75, 0, 34, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(c, -0.05)); rect(f, 0, 0, w, 1, shade(c, 0.25)); rect(f, (w >> 1), 2, 1, h - 4, shade(c, -0.3));
      rect(f, 2, 4, w - 4, 6, '#e8c020'); for (let i = 2; i < w - 2; i += 3) rect(f, i, 9, 2, 1, '#1a1a1a');
      pixelText(f, '!', (w >> 1) - 1, 4, '#1a1a1a');
      rect(f, (w >> 1) + 2, 16, 2, 3, '#4a4a50'); rect(f, (w >> 1) + 2, 17, 1, 1, '#c8c8d0');                 // cerradura forzada
      rect(f, 3, 22, 4, 1, '#5a6068'); rect(f, 3, 24, 4, 1, '#5a6068');                                        // rejilla
      rect(f, 0, h - 2, w, 2, '#3a3e44');
    });
    // la puerta, entreabierta, con las palancas dentro
    const [dx, dy] = P(0.85, 0.75, 32); rect(x, dx, dy, 3, 30, '#5a6068'); rect(x, dx + 1, dy + 8, 1, 2, '#c8283c');
    const [sx, sy] = P(0.6, 0.3, 36); rect(x, sx, sy - 2, 6, 2, '#5a6068'); rect(x, sx + 1, sy - 3, 4, 1, '#8a9098');
  },
  // Escombros del socavón: tierra seca, cascotes de asfalto, ladrillos y un tablón
  escombros(o, p) {
    const { x, P } = o, r = rng(p.seed || 5);
    for (let k = 0; k < 26; k++) {
      const a = 0.1 + r() * 0.8, b = 0.25 + r() * 0.6, z = Math.floor(r() * (12 - Math.abs(a - 0.5) * 16));
      const [px, py] = P(a, b, Math.max(0, z));
      rect(x, px, py, 3 + Math.floor(r() * 4), 2 + Math.floor(r() * 2), ['#7a6a52', '#5a4a38', '#3a3a3e', '#6a3e2c', '#8a7a5a'][k % 5]);
    }
    const [tx, ty] = P(0.1, 0.7, 4); line(x, tx, ty, tx + 14, ty - 6, '#9a7a4a', 2);
  },
  // Socavón de las obras en la calzada: agujero con el borde de asfalto roto, tablones encima y la escalera asomando
  socavon(o) {
    const { x, P } = o, [cx, cy] = P(1.0, 0.5, 0);
    for (let j = -6; j <= 6; j++) for (let i = -20; i <= 20; i++) {
      const d = (i * i) / 400 + (j * j) / 36 + Math.sin(i * 0.9 + j) * 0.08;
      if (d <= 1) rect(x, cx + i, cy + j, 1, 1, d > 0.82 ? '#3a3632' : d > 0.6 ? '#14100c' : '#050404');
      else if (d <= 1.25 && hash2(i, j, 7) > 0.5) rect(x, cx + i, cy + j, 1, 1, '#2a2a2e');
    }
    // tablones (dos tapan, uno apartado)
    for (const [a, b, c] of [[-16, -3, '#b08a54'], [-6, -1, '#9a7a4a']]) { rect(x, cx + a, cy + b, 14, 3, c); rect(x, cx + a, cy + b, 14, 1, '#c8a46a'); rect(x, cx + a + 1, cy + b + 3, 13, 1, '#2a2018'); }
    rect(x, cx + 10, cy + 5, 13, 3, '#8a6a3e'); rect(x, cx + 10, cy + 5, 13, 1, '#b08a54');
    // escalera de mano asomando
    rect(x, cx + 3, cy - 14, 2, 14, '#9a7a4a'); rect(x, cx + 11, cy - 14, 2, 14, '#8a6a3e'); for (let j = -12; j < 0; j += 4) rect(x, cx + 5, cy + j, 6, 1, '#b08a54');
  },
};
