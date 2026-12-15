// ===== Plaza del Condado: fachadas cívicas (biblioteca 1935, juzgado con torre del reloj, comisaría),
// fuente seca del acueducto, estatua de Elias Dalton y mobiliario de la plaza =====
// Las fachadas se enganchan a paintFacade (B.facade) y la torre / el frontón a paintBuilding (B.roofExtra).
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW, mixHex } from '../util.js';
import { box, onPlaneY } from './props.js';

const b3 = (x, P, a0, b0, a1, b1, z0, z1, c) => box(x, P, a0, b0, a1, b1, z0, z1, shade(c, 0.12), c, shade(c, -0.25));
const STONE = '#d8ccb0', STONE_LT = '#efe6d0', STONE_DK = '#a89a7c';

function bricks(x, W, H, col, seed, y0 = 0) {
  rect(x, 0, y0, W, H - y0, shade(col, 0.3));
  for (let r = 0; r * 4 < H - y0; r++) { const off = r & 1 ? 4 : 0; for (let b = -1; b * 8 < W; b++) rect(x, b * 8 + off, y0 + r * 4, 7, 3, shade(col, (hash2(b, r, seed) - 0.5) * 0.16)); }
}
function ashlar(x, W, H, col, seed) {
  rect(x, 0, 0, W, H, col);
  for (let r = 0; r * 6 < H; r++) { rect(x, 0, r * 6, W, 1, shade(col, -0.1)); const off = r & 1 ? 8 : 0; for (let b = 0; b * 16 < W + 16; b++) { rect(x, b * 16 + off, r * 6, 1, 6, shade(col, -0.1)); if (hash2(b, r, seed) > 0.7) rect(x, b * 16 + off + 2, r * 6 + 2, 3, 2, shade(col, -0.04)); } }
}
// Ventana alta con arco de medio punto (lit: luz cálida de noche)
function archWin(x, ex, X, Y, w, h, frame, lit, glow = '#ffd88a') {
  const r = w / 2;
  rect(x, X - 1, Y - 1 + r, w + 2, h - r + 2, frame);
  for (let j = 0; j <= r; j++) { const hw = Math.round(Math.sqrt(r * r - (r - j) * (r - j))); rect(x, X + r - hw - 1, Y + j - 1, hw * 2 + 2, 1, frame); rect(x, X + r - hw, Y + j, hw * 2, 1, '#253048'); }
  rect(x, X, Y + r, w, h - r, '#253048');
  rect(x, X + 1, Y + r, 1, h - r - 1, 'rgba(255,255,255,0.22)');
  for (let j = Y + r + 4; j < Y + h; j += 5) rect(x, X, j, w, 1, frame);
  rect(x, X + Math.floor(w / 2), Y + 1, 1, h - 1, frame);
  if (lit) {
    for (let j = 0; j <= r; j++) { const hw = Math.round(Math.sqrt(r * r - (r - j) * (r - j))); rect(ex, X + r - hw, Y + j, hw * 2, 1, glow); }
    rect(ex, X, Y + r, w, h - r, glow);
    for (let j = Y + r + 4; j < Y + h; j += 5) rect(ex, X, j, w, 1, '#000');
    rect(ex, X + Math.floor(w / 2), Y + 1, 1, h - 1, '#000');
  }
  rect(x, X - 2, Y + h, w + 4, 2, shade(frame, 0.15));
}
function column(x, X, top, bot, w = 6) {
  rect(x, X - 1, top, w + 2, 3, STONE_LT); rect(x, X - 1, bot - 3, w + 2, 3, STONE_DK);
  rect(x, X, top + 3, w, bot - top - 6, STONE_LT);
  rect(x, X + w - 2, top + 3, 2, bot - top - 6, '#c8bca0');
  for (let i = X + 1; i < X + w - 1; i += 2) rect(x, i, top + 4, 1, bot - top - 8, 'rgba(160,148,120,0.45)');
}
function door2(x, ex, X, Y, w, h, wood, lit) {
  rect(x, X - 2, Y - 2, w + 4, h + 2, STONE_DK);
  rect(x, X, Y, w, h, wood);
  rect(x, X + Math.floor(w / 2), Y, 1, h, shade(wood, -0.35));
  for (const a of [X + 2, X + Math.floor(w / 2) + 2]) { rect(x, a, Y + 4, Math.floor(w / 2) - 4, 8, '#2a3550'); if (lit) rect(ex, a, Y + 4, Math.floor(w / 2) - 4, 8, '#ffd890'); rect(x, a, Y + h - 10, Math.floor(w / 2) - 4, 6, shade(wood, -0.2)); }
  rect(x, X + Math.floor(w / 2) - 2, Y + 16, 1, 2, '#e0c060'); rect(x, X + Math.floor(w / 2) + 2, Y + 16, 1, 2, '#e0c060');
}

export const PLAZA_FACADES = {
  // Biblioteca municipal: ladrillo rojo de 1935, pórtico de piedra con frontón y ventanales con arco
  library(B) {
    const L = B.x1 - B.x0, W = 16 * L, H = B.H;
    const [c, x] = mkCanvas(W, H), [e, ex] = mkCanvas(W, H);
    bricks(x, W, H, '#9a4a38', B.seed);
    rect(x, 0, 0, W, 6, STONE); rect(x, 0, 6, W, 1, STONE_DK);
    for (let i = 2; i < W; i += 6) rect(x, i, 3, 3, 3, STONE_LT);
    rect(x, 0, 40, W, 3, STONE); rect(x, 0, 43, W, 1, STONE_DK);
    rect(x, 0, H - 8, W, 8, STONE_DK); rect(x, 0, H - 8, W, 1, STONE);
    const d = (B.door - B.x0) * 16, cx = d + 8, pw = 64, px0 = cx - pw / 2;
    const r = rng(B.seed);
    for (let k = 0; k < 6; k++) {
      const wx = k < 3 ? 10 + k * 26 : W - 10 - (6 - k) * 26 + 4;
      if (wx > px0 - 18 && wx < px0 + pw + 2) continue;
      archWin(x, ex, wx, 12, 14, 24, STONE, r() < 0.6);
      archWin(x, ex, wx, 50, 14, 30, STONE, r() < 0.8);
    }
    // pórtico
    rect(x, px0, 14, pw, H - 22, '#b0a284');
    rect(x, px0 - 4, 10, pw + 8, 6, STONE_LT); rect(x, px0 - 4, 16, pw + 8, 2, STONE_DK);
    const t = 'PUBLIC LIBRARY', tw = pixelTextW(t);
    rect(x, px0, 18, pw, 9, STONE); pixelText(x, t, Math.round(cx - tw / 2), 20, '#5a4a32');
    for (let k = 0; k < 4; k++) column(x, px0 + 3 + k * 18, 27, H - 8, 6);
    door2(x, ex, cx - 8, H - 36, 16, 28, '#4a2e1e', true);
    archWin(x, ex, cx - 6, 30, 12, 12, STONE, true, '#ffe0a0');
    pixelText(x, '1935', cx - 8, H - 44, '#5a4a32');
    // escalinata (en la fachada, a ras de suelo)
    for (let s = 0; s < 3; s++) rect(x, px0 - 4 - s * 3, H - 8 + s * 3 - 1, pw + 8 + s * 6, 3, s & 1 ? STONE : STONE_LT);
    // farolas de globo junto a la puerta
    for (const lx of [px0 - 8, px0 + pw + 4]) { rect(x, lx + 1, H - 34, 2, 26, '#2d3a36'); rect(x, lx - 1, H - 40, 6, 6, '#f3e6b8'); rect(ex, lx - 1, H - 40, 6, 6, '#fff2c0'); }
    return { c, e };
  },
  // Juzgado del condado: piedra clara, columnata entera y puerta de bronce
  courthouse(B) {
    const L = B.x1 - B.x0, W = 16 * L, H = B.H;
    const [c, x] = mkCanvas(W, H), [e, ex] = mkCanvas(W, H);
    ashlar(x, W, H, STONE, B.seed);
    rect(x, 0, 0, W, 8, STONE_LT); rect(x, 0, 8, W, 2, STONE_DK);
    for (let i = 3; i < W; i += 7) rect(x, i, 4, 4, 4, '#c8bca0');
    const t = 'COUNTY COURTHOUSE', tw = pixelTextW(t);
    rect(x, Math.round(W / 2 - tw / 2) - 4, 12, tw + 8, 9, STONE_LT); pixelText(x, t, Math.round(W / 2 - tw / 2), 14, '#5a4a32');
    // ventanas laterales (dos pisos)
    const r = rng(B.seed + 5);
    for (const wx of [8, 26, W - 40, W - 22]) { archWin(x, ex, wx, 26, 12, 26, STONE_DK, r() < 0.3, '#ffe8b0'); archWin(x, ex, wx, 62, 12, 30, STONE_DK, r() < 0.4, '#ffe8b0'); }
    // columnata
    const c0 = 48, c1 = W - 48;
    rect(x, c0 - 4, 24, c1 - c0 + 8, 4, STONE_LT); rect(x, c0 - 4, 28, c1 - c0 + 8, 1, STONE_DK);
    rect(x, c0, 29, c1 - c0, H - 39, '#a89a7c');
    for (let k = 0; k < 3; k++) for (let w = 0; w < 2; w++) { const wx = c0 + 14 + k * 72 + w * 36; if (wx > c1 - 20) continue; archWin(x, ex, wx, 40, 14, 40, '#8a7c60', r() < 0.4, '#ffe8b0'); }
    for (let k = 0; k <= 7; k++) column(x, Math.round(c0 + k * (c1 - c0 - 8) / 7), 29, H - 10, 8);
    const d = (B.door - B.x0) * 16, cx = d + 8;
    rect(x, cx - 12, H - 42, 24, 32, '#a89a7c');
    door2(x, ex, cx - 10, H - 38, 20, 28, '#7a5a2a', false);
    rect(x, cx - 10, H - 38, 20, 2, '#c89a4a');
    // escalinata ancha
    for (let s = 0; s < 4; s++) rect(x, c0 - 6 - s * 3, H - 10 + s * 3 - 2, c1 - c0 + 12 + s * 6, 3, s & 1 ? STONE : STONE_LT);
    return { c, e };
  },
  // Oficina del Sheriff: ladrillo arena, persianas, estrella, farolas azules y portón del garaje
  sheriff(B) {
    const L = B.x1 - B.x0, W = 16 * L, H = B.H;
    const [c, x] = mkCanvas(W, H), [e, ex] = mkCanvas(W, H);
    bricks(x, W, H, '#b89a70', B.seed);
    rect(x, 0, 0, W, 5, '#6a5a48'); rect(x, 0, 5, W, 1, '#3a3028');
    rect(x, 0, H - 4, W, 4, '#6a5a48');
    const r = rng(B.seed);
    const gw = 44, gx = W - gw - 6;                     // garaje a la derecha
    for (let k = 0; k * 22 + 8 < gx - 10; k++) {
      const wx = 8 + k * 22;
      if (Math.abs(wx + 6 - (B.door - B.x0) * 16 - 8) < 46) { // junto a la puerta y el letrero, solo la ventana de arriba
        rect(x, wx - 1, 11, 14, 17, '#6a5a48'); rect(x, wx, 12, 12, 16, '#253048'); for (let j = 13; j < 27; j += 2) rect(x, wx, j, 12, 1, '#c8c0a8'); rect(x, wx - 2, 28, 16, 2, '#8a7a60'); continue;
      }
      for (const wy of [12, 44]) {
        rect(x, wx - 1, wy - 1, 14, 18, '#6a5a48'); rect(x, wx, wy, 12, 16, '#253048');
        const lit = r() < 0.7;
        for (let j = wy + 1; j < wy + 15; j += 2) { rect(x, wx, j, 12, 1, '#c8c0a8'); if (lit) rect(ex, wx, j - 1, 12, 1, '#ffe6b0'); }
        rect(x, wx - 2, wy + 16, 16, 2, '#8a7a60');
      }
    }
    // letrero con estrella
    const d = (B.door - B.x0) * 16, cx = d + 8;
    const t = 'SHERIFF', tw = pixelTextW(t, 2);
    rect(x, cx - tw / 2 - 16, 36 - 1, tw + 22, 14, '#1c2a44'); pixelText(x, t, Math.round(cx - tw / 2 - 4), 37, '#e8d890', 2);
    const sx = Math.round(cx + tw / 2 - 1), sy = 41;
    for (const [i, j] of [[0, -4], [-1, -3], [0, -3], [1, -3], [-4, -1], [-3, -1], [-2, -1], [-1, -1], [0, -1], [1, -1], [2, -1], [3, -1], [4, -1], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [-2, 1], [-1, 1], [1, 1], [2, 1], [-3, 2], [-2, 2], [2, 2], [3, 2]]) rect(x, sx + i, sy + j, 1, 1, '#e8c040');
    // puerta con cristal y farolas azules
    rect(x, cx - 9, H - 34, 18, 30, '#3a3028'); rect(x, cx - 8, H - 33, 16, 29, '#2a3a5a');
    rect(x, cx - 6, H - 30, 12, 14, '#3a5070'); rect(ex, cx - 6, H - 30, 12, 14, '#c8e0ff');
    rect(x, cx - 1, H - 33, 1, 29, '#1a2030');
    pixelText(x, 'OPEN', cx - 7, H - 26, '#e8d890'); pixelText(ex, 'OPEN', cx - 7, H - 26, '#fff4c0');
    for (const lx of [cx - 17, cx + 13]) { rect(x, lx + 1, H - 22, 2, 8, '#2a2a30'); rect(x, lx - 1, H - 29, 6, 7, '#3a6ad8'); rect(x, lx, H - 28, 2, 2, '#c8dcff'); rect(ex, lx - 1, H - 29, 6, 7, '#6a9aff'); }
    // garaje
    rect(x, gx - 2, H - 40, gw + 4, 36, '#6a5a48');
    for (let j = H - 38; j < H - 4; j += 3) { rect(x, gx, j, gw, 2, '#9aa0a8'); rect(x, gx, j + 2, gw, 1, '#6a6e78'); }
    pixelText(x, 'NO PARKING', gx + Math.round((gw - pixelTextW('NO PARKING')) / 2), H - 30, '#c8283c');
    rect(x, gx - 2, H - 46, gw + 4, 5, '#1c2a44'); pixelText(x, 'GARAGE', gx + Math.round((gw - pixelTextW('GARAGE')) / 2), H - 46, '#e8d890');
    return { c, e };
  },
};

// Extras sobre el tejado (plano delantero y = D): frontón del juzgado y torre del reloj
export const ROOF_EXTRAS = {
  courthouse(x, ex, P, B) {
    const { x0, x1, D, H } = B, mid = (x0 + x1) / 2;
    // torre del reloj (retranqueada: de b 0.6 a 2.4)
    const tw = 2.2, ta = mid - tw / 2, tb = 2.4, th = 66;
    const [tf, tfx] = mkCanvas(Math.round(16 * tw), th), [te, tex] = mkCanvas(Math.round(16 * tw), th);
    const TW = Math.round(16 * tw);
    ashlar(tfx, TW, th, STONE, 9);
    rect(tfx, 0, 0, TW, 4, STONE_LT); rect(tfx, 0, 4, TW, 1, STONE_DK); rect(tfx, 0, th - 3, TW, 3, STONE_DK);
    // esfera del reloj: las agujas marcan las 3 y algo (el reloj va tres minutos tarde... y a veces se para)
    const cx = TW / 2, cy = 22, R = 10;
    for (let j = -R - 1; j <= R + 1; j++) for (let i = -R - 1; i <= R + 1; i++) { const d = i * i + j * j; if (d <= (R + 1) * (R + 1)) { rect(tfx, cx + i, cy + j, 1, 1, d > R * R ? '#3a3030' : '#f4efe0'); if (d <= R * R) rect(tex, cx + i, cy + j, 1, 1, '#fff2c8'); } }
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; rect(tfx, Math.round(cx + Math.sin(a) * (R - 2)), Math.round(cy - Math.cos(a) * (R - 2)), 1, 1, '#3a3030'); }
    for (let s = 0; s < 6; s++) rect(tfx, Math.round(cx + s), cy, 1, 1, '#1a1414');          // horas → 3
    for (let s = 0; s < 8; s++) rect(tfx, Math.round(cx + Math.sin(3.3) * s), Math.round(cy - Math.cos(3.3) * s), 1, 1, '#1a1414'); // minutos → ~33
    rect(tfx, cx, cy, 1, 1, '#c8283c');
    for (let s = 0; s < 6; s++) { rect(tex, Math.round(cx + s), cy, 1, 1, '#000'); }
    for (let s = 0; s < 8; s++) rect(tex, Math.round(cx + Math.sin(3.3) * s), Math.round(cy - Math.cos(3.3) * s), 1, 1, '#000');
    // campanario con arcos
    for (const ax of [4, TW - 12]) { rect(tfx, ax, 42, 8, 14, '#1a1620'); for (let j = 0; j < 4; j++) { const hw = Math.round(Math.sqrt(16 - (4 - j) * (4 - j))); rect(tfx, ax + 4 - hw, 42 + j - 4, hw * 2, 1, '#1a1620'); } }
    rect(tfx, TW / 2 - 3, 46, 6, 6, '#a8843a');
    // cuerpo lateral de la torre (sombra) y techo de cobre verdoso
    poly(x, [P(ta + tw, tb, H), P(ta + tw, 0.6, H), P(ta + tw, 0.6, H + th), P(ta + tw, tb, H + th)], shade(STONE, -0.3));
    onPlaneY(x, tf, ...P(ta, tb, H + th)); onPlaneY(ex, te, ...P(ta, tb, H + th));
    const [l0x, l0y] = P(ta - 0.15, tb, H + th), [l1x] = P(ta + tw + 0.15, tb, H + th);
    rect(x, l0x, l0y - 3, l1x - l0x, 3, STONE_LT);
    poly(x, [[l0x, l0y - 3], [(l0x + l1x) / 2, l0y - 30], [l1x, l0y - 3]], '#5a8a78');
    poly(x, [[(l0x + l1x) / 2, l0y - 30], [l1x, l0y - 3], [(l0x + l1x) / 2 + 4, l0y - 3]], '#3a6a5a');
    for (let k = 0; k < 9; k++) rect(x, l0x + 4 + k * 3, l0y - 6 - (k < 5 ? k : 8 - k) * 4, 1, 1, '#7ab0a0');
    rect(x, (l0x + l1x) / 2, l0y - 40, 1, 10, '#3a3030'); rect(x, (l0x + l1x) / 2 - 3, l0y - 36, 7, 1, '#3a3030');
    // frontón sobre la columnata
    const c0 = x0 + 3, c1 = x1 - 3, [ax, ay] = P(c0 - 0.2, D, H), [bx] = P(c1 + 0.2, D, H), apex = 22;
    poly(x, [[ax, ay], [(ax + bx) / 2, ay - apex], [bx, ay]], STONE_LT);
    poly(x, [[ax + 6, ay - 2], [(ax + bx) / 2, ay - apex + 5], [bx - 6, ay - 2]], '#c8bca0');
    rect(x, ax, ay - 1, bx - ax, 2, STONE_DK);
    // escudo del condado en el tímpano
    const sx = Math.round((ax + bx) / 2);
    rect(x, sx - 4, ay - 12, 9, 8, '#5a6a60'); rect(x, sx - 3, ay - 11, 7, 6, '#c8a040'); rect(x, sx - 1, ay - 10, 3, 4, '#3a6a8a');
  },
};

// ---------------------------------------------------------------- suelo de la plaza
export function sueloPlaza(t, fx, fy, px, py, n) {
  if (t === 'plaza') {
    // losas grandes de piedra en hileras alternas; corona circular alrededor de la fuente
    const dx = (fx - 29.5) / 1.0, dy = (fy - 11.0) * 2.6, rr = Math.sqrt(dx * dx + dy * dy);
    if (rr < 6.2) {
      const ring = Math.floor(rr * 1.6), ang = Math.atan2(dy, dx), seg = Math.floor((ang + Math.PI) / (Math.PI * 2) * (10 + ring * 4));
      let c = (ring + seg) & 1 ? [196, 180, 150] : [184, 168, 140];
      if ((rr * 1.6) % 1 < 0.1) c = [150, 136, 112];
      return c.map(k => k + n * 8);
    }
    const row = Math.floor(fy * 1.5), off = row & 1 ? 0.5 : 0, col = Math.floor(fx + off);
    const v = (hash2(col, row, 41) - 0.5) * 16;
    let c = [190 + v, 178 + v, 156 + v];
    if (((fx + off) % 1 + 1) % 1 < 0.05 || (fy * 1.5) % 1 < 0.08) c = [146, 136, 116];
    if (hash2(Math.floor(fx * 6), Math.floor(fy * 6), 43) > 0.992) c = [120, 112, 98];
    return c.map(k => k + n * 7);
  }
  if (t === 'asphalt') {
    let c = [70, 72, 80].map(k => k + n * 10);
    if (Math.abs((fx % 3) - 0.05) < 0.06 && fy > 4.2 && fy < 6.8) c = [220, 216, 200];
    return c;
  }
  return null;
}

// ---------------------------------------------------------------- objetos de la plaza
export const PLAZA_PAINTERS = {
  // Fuente seca del acueducto: pila ancha (5 × 3 casillas), con un arquito de piedra como caño
  fountain(o) {
    const { x, ex } = o, P = (a, b, z) => o.P(a, b - 1, z); // se dibuja una fila hacia atrás: la huella va de y-2 a y
    // pila octogonal aplanada: borde, interior seco con hojas y verdín
    const ring = (a0, b0, a1, b1, z, col) => { const cx = (a0 + a1) / 2, cy = (b0 + b1) / 2, ra = (a1 - a0) / 2, rb = (b1 - b0) / 2; const pts = []; for (let k = 0; k < 16; k++) { const t = k / 16 * Math.PI * 2; pts.push(P(cx + Math.cos(t) * ra, cy + Math.sin(t) * rb, z)); } poly(x, pts, col); };
    ring(-2, -0.9, 3, 1.9, 0, '#8a7c62');
    for (let z = 0; z < 10; z++) ring(-2, -0.9, 3, 1.9, z, z < 2 ? '#8a7c62' : z === 9 ? STONE_LT : STONE);
    ring(-1.7, -0.7, 2.7, 1.7, 10, '#6a5e4a');
    ring(-1.6, -0.6, 2.6, 1.6, 8, '#7a6c52');
    const r = rng(77);
    for (let k = 0; k < 60; k++) { const t = r() * Math.PI * 2, d = Math.sqrt(r()); const [lx, ly] = P(0.5 + Math.cos(t) * 2 * d, 0.5 + Math.sin(t) * 1.0 * d, 8); rect(x, lx, ly, 2, 1, ['#8a5a2a', '#a8742a', '#5a6a3a', '#6a5a3a', '#3a4a2a'][Math.floor(r() * 5)]); }
    // mancha de agua estancada (lo poco que queda): de noche brilla un poco
    for (let j = -2; j <= 2; j++) { const [wx, wy] = P(-0.2, 0.7 + j * 0.1, 8); rect(x, wx, wy, 14 - Math.abs(j) * 4, 1, '#3a4a4a'); rect(ex, wx + 2, wy, 6 - Math.abs(j) * 2, 1, 'rgba(120,160,170,0.5)'); }
    // pila central y tramo de acueducto en miniatura: dos arcos, canal seco arriba y caño que no gotea
    b3(x, P, -0.6, 0.3, 1.6, 0.7, 8, 12, STONE_DK);
    const [ax, ay] = P(-0.5, 0.5, 12), AW = 32, AH = 24;
    rect(x, ax, ay - AH, AW, AH, STONE);
    for (let r2 = 0; r2 * 4 < AH; r2++) for (let b = 0; b * 8 < AW; b++) rect(x, ax + b * 8 + (r2 & 1 ? 4 : 0), ay - AH + r2 * 4, 1, 4, '#c8bca0');
    for (const ox of [4, 18]) {
      rect(x, ax + ox, ay - 11, 10, 11, '#2a2420');
      for (let j = 0; j < 5; j++) { const hw = Math.round(Math.sqrt(25 - (5 - j) * (5 - j))); rect(x, ax + ox + 5 - hw, ay - 16 + j, hw * 2, 1, '#2a2420'); }
      rect(x, ax + ox - 1, ay - 17, 12, 1, STONE_LT);
    }
    rect(x, ax - 2, ay - AH - 3, AW + 4, 3, STONE_LT); rect(x, ax - 2, ay - AH, AW + 4, 1, STONE_DK);
    rect(x, ax + 2, ay - AH - 4, AW - 4, 1, '#5a5040');                 // canal (seco)
    rect(x, ax + AW, ay - AH - 2, 5, 2, '#7a7262'); rect(x, ax + AW + 4, ay - AH - 1, 1, 2, '#5a5040'); // caño
    const r3 = rng(91);
    for (let k = 0; k < 18; k++) rect(x, ax + r3() * AW, ay - 2 - r3() * (AH - 4), 1, 1, '#5a7a4a');      // verdín
    for (let j = 0; j < 9; j++) rect(x, ax + 15 + (j % 3 === 0 ? 1 : 0), ay - AH + j, 1, 1, '#4a4038');     // grieta
    // mancha de humedad bajo el caño: algo sigue goteando… hacia dentro
    for (let j = 0; j < 6; j++) rect(x, ax + AW + 1, ay - AH + 1 + j * 3, 1, 2, '#6a7a72');
    const [qx, qy] = P(0.3, 1.9, 7); rect(x, qx, qy, 12, 4, '#6a5a3a'); rect(x, qx + 1, qy + 1, 10, 2, '#a8843a');
  },
  // Estatua de Elias Dalton sobre pedestal; la cara, picada
  statue(o) {
    const { x, P } = o;
    b3(x, P, 0.05, 0.1, 0.95, 0.9, 0, 4, STONE_DK);
    b3(x, P, 0.15, 0.2, 0.85, 0.8, 4, 22, STONE);
    b3(x, P, 0.08, 0.15, 0.92, 0.85, 22, 25, STONE_LT);
    const [px, py] = P(0.15, 0.8, 14); rect(x, px + 1, py - 3, 9, 6, '#8a7040'); rect(x, px + 2, py - 2, 7, 1, '#c8a860'); rect(x, px + 2, py, 5, 1, '#c8a860');
    const [bx, by] = P(0.5, 0.5, 25);
    const BR = '#5a6a5c', BL = '#7a8e7c', BD = '#3e4c42';
    // botas, levita, brazo extendido con planos enrollados
    rect(x, bx - 4, by - 3, 3, 3, BD); rect(x, bx + 1, by - 3, 3, 3, BD);
    rect(x, bx - 4, by - 14, 3, 11, BR); rect(x, bx + 1, by - 14, 3, 11, BD);
    rect(x, bx - 6, by - 30, 12, 18, BR); rect(x, bx - 6, by - 30, 3, 18, BL); rect(x, bx + 3, by - 30, 3, 18, BD);
    rect(x, bx - 7, by - 16, 4, 6, BR); rect(x, bx + 3, by - 16, 4, 6, BD);   // faldones
    rect(x, bx + 5, by - 29, 8, 3, BR); rect(x, bx + 12, by - 31, 3, 6, BL);  // brazo → señala el embalse
    rect(x, bx - 9, by - 28, 3, 10, BR); rect(x, bx - 10, by - 19, 5, 3, '#c8c0a0'); // planos bajo el brazo
    rect(x, bx - 2, by - 32, 4, 2, BR);
    // cabeza: la cara, arrancada a cincel (se ve la piedra clara debajo)
    rect(x, bx - 3, by - 39, 7, 7, BR); rect(x, bx - 3, by - 41, 7, 2, BD);
    rect(x, bx - 1, by - 38, 4, 5, '#c8c0a8'); rect(x, bx, by - 37, 2, 1, '#9a927a'); rect(x, bx + 1, by - 35, 1, 2, '#a8a088');
    rect(x, bx - 2, by - 43, 5, 2, BD); rect(x, bx - 4, by - 41, 9, 1, BD);   // sombrero
    // cagadas de paloma, por supuesto
    rect(x, bx - 2, by - 44, 1, 1, '#f4f0e6'); rect(x, bx + 3, by - 30, 1, 2, '#f4f0e6'); rect(x, bx - 5, by - 29, 1, 1, '#f4f0e6');
  },
  // Pilar de piedra con farol (entrada desde la Calle Mayor)
  pillar(o) {
    const { x, ex, P } = o;
    b3(x, P, 0.15, 0.25, 0.85, 0.75, 0, 30, STONE);
    b3(x, P, 0.08, 0.2, 0.92, 0.8, 30, 34, STONE_LT);
    const [lx, ly] = P(0.5, 0.5, 34);
    rect(x, lx - 3, ly - 9, 6, 9, '#2d3a36'); rect(x, lx - 2, ly - 8, 4, 6, '#f3dfa0'); rect(ex, lx - 2, ly - 8, 4, 6, '#fff2c0');
    rect(x, lx - 4, ly - 10, 8, 2, '#25302d');
    for (let z = 4; z < 30; z += 5) { const [sx, sy] = P(0.15, 0.75, z); rect(x, sx, sy, 11, 1, STONE_DK); }
  },
  // Mástil con bandera
  flagpole(o) {
    const { x, P } = o;
    b3(x, P, 0.3, 0.3, 0.7, 0.7, 0, 4, STONE);
    const [bx, by] = P(0.5, 0.5, 4);
    rect(x, bx, by - 72, 1, 72, '#c8ccd4'); rect(x, bx - 1, by - 74, 3, 2, '#e0c060');
    for (let j = 0; j < 11; j++) rect(x, bx + 1, by - 71 + j, 18, 1, j < 6 ? (j % 2 ? '#f4efe0' : '#c8283c') : (j % 2 ? '#f4efe0' : '#c8283c'));
    rect(x, bx + 1, by - 71, 8, 6, '#2a4a8a');
  },
  // Palomas picoteando migas (deco, no bloquean)
  pigeons(o) {
    const { x, P } = o;
    const r = rng(19);
    for (let k = 0; k < 6; k++) {
      const [bx, by] = P(0.1 + r() * 0.8, 0.2 + r() * 0.6, 0), f = r() < 0.5 ? 1 : -1;
      rect(x, bx - 2, by - 4, 5, 3, '#8a8e98'); rect(x, bx - 1, by - 5, 3, 1, '#9aa0aa');
      rect(x, bx + 2 * f, by - 6, 2, 2, '#6a6e7a'); rect(x, bx + 3 * f, by - 5, 1, 1, '#d8a040');
      rect(x, bx - 1, by - 3, 2, 1, '#5a7a6a'); rect(x, bx - 3 * f, by - 3, 1, 1, '#5a5e68');
      rect(x, bx, by - 1, 1, 1, '#c86a5a');
    }
    for (let k = 0; k < 8; k++) { const [cx, cy] = P(r(), r(), 0); rect(x, cx, cy, 1, 1, '#e8d8a8'); }
  },
  // Tablón de anuncios del condado
  notices(o) {
    const { x, P } = o;
    for (const a of [0.12, 0.88]) { const [lx, ly] = P(a, 0.5, 0); rect(x, lx, ly - 30, 2, 30, '#4a2e1a'); }
    const [f, fx] = mkCanvas(30, 22);
    rect(fx, 0, 0, 30, 22, '#6a4a2a'); rect(fx, 1, 1, 28, 20, '#a87a4a');
    const notes = [[2, 2, 9, 8, '#f4f0e6'], [12, 3, 7, 9, '#ffe890'], [21, 2, 7, 7, '#f4f0e6'], [3, 12, 8, 8, '#c8e0ff'], [13, 13, 7, 7, '#f4f0e6'], [21, 11, 7, 9, '#ffc8d8']];
    for (const [a, b, w, h, col] of notes) { rect(fx, a, b, w, h, col); for (let j = b + 2; j < b + h - 1; j += 2) rect(fx, a + 1, j, w - 2, 1, 'rgba(60,60,60,0.45)'); rect(fx, a + Math.floor(w / 2), b, 1, 1, '#c8283c'); }
    pixelText(fx, 'LOST', 3, 3, '#3a3a3a');
    onPlaneY(x, f, ...P(0.05, 0.5, 42));
    rect(x, ...P(0.0, 0.5, 44), 34, 2, '#4a2e1a');
  },
};
