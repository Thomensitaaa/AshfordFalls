// ===== Callejón de detrás de la Calle Mayor y patios traseros de Elm =====
// Fachadas traseras (paintFacade, B.facade = 'trasera' con B.t de opciones), fondo del bosque con el canal
// (paintGap, B.gap = 'bosque'), suelos 'alley' y 'canal' y objetos de callejón y de jardín.
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW } from '../util.js';
import { box, onPlaneY } from './props.js';

const b3 = (x, P, a0, b0, a1, b1, z0, z1, c) => box(x, P, a0, b0, a1, b1, z0, z1, shade(c, 0.12), c, shade(c, -0.25));

function wall(x, W, H, kind, col, seed) {
  if (kind === 'block') {                                         // bloques de hormigón
    rect(x, 0, 0, W, H, shade(col, -0.12));
    for (let r = 0; r * 6 < H; r++) for (let b = -1; b * 12 < W; b++) rect(x, b * 12 + (r & 1 ? 6 : 0), r * 6, 11, 5, shade(col, (hash2(b, r, seed) - 0.5) * 0.1));
    return;
  }
  rect(x, 0, 0, W, H, shade(col, 0.28));
  for (let r = 0; r * 4 < H; r++) { const off = r & 1 ? 4 : 0; for (let b = -1; b * 8 < W; b++) rect(x, b * 8 + off, r * 4, 7, 3, shade(col, (hash2(b, r, seed) - 0.5) * 0.18)); }
}

export const TRASERAS_FACADES = {
  // Parte trasera de un edificio: persianas de carga, puertas de servicio con bombilla, escalera de incendios…
  trasera(B) {
    const L = B.x1 - B.x0, W = 16 * L, H = B.H, T = B.t || {};
    const [c, x] = mkCanvas(W, H), [e, ex] = mkCanvas(W, H);
    const r = rng(B.seed);
    wall(x, W, H, B.wall, B.color, B.seed);
    rect(x, 0, 0, W, 4, shade(B.color, -0.45)); rect(x, 0, H - 3, W, 3, shade(B.color, -0.5));
    // manchas de humedad que bajan desde la cornisa
    for (let k = 0; k < L; k++) { const i = Math.floor(r() * W), h = 10 + r() * 30; for (let j = 4; j < h; j++) if (hash2(i, j, 3) > 0.3) rect(x, i + (j % 5 === 0 ? 1 : 0), j, 2, 1, 'rgba(30,30,40,0.18)'); }
    // ventanas de los pisos (enrejadas, tapiadas o normales)
    const gY = H - 30, rows = H > 70 ? [10, 34] : [10];
    for (const wy of rows) if (wy + 16 < gY - 2) for (let wx = 6; wx + 12 < W - 4; wx += 24) {
      if (T.fire != null && Math.abs(wx + 6 - (T.fire * 16 + 8)) < 14) continue;
      rect(x, wx - 1, wy - 1, 14, 18, shade(B.color, -0.35));
      if (T.win === 'boarded') { rect(x, wx, wy, 12, 16, '#2a2020'); for (const yy of [wy + 2, wy + 7, wy + 12]) { rect(x, wx - 1, yy, 14, 3, '#8a6a48'); rect(x, wx - 1, yy, 14, 1, '#a88a60'); } continue; }
      rect(x, wx, wy, 12, 16, '#232c40');
      const lit = r() < (T.lit ?? 0.3);
      if (lit) rect(ex, wx, wy, 12, 16, '#ffd890');
      if (T.win === 'barred') for (let i = wx + 1; i < wx + 12; i += 3) rect(x, i, wy, 1, 16, '#5a5e66');
      else { rect(x, wx + 6, wy, 1, 16, shade(B.color, -0.35)); rect(x, wx + 1, wy + 1, 1, 6, 'rgba(255,255,255,0.2)'); }
    }
    // tuberías y bajantes
    for (const px of T.pipes || []) { const X = px * 16 + 4; rect(x, X, 4, 3, H - 7, '#6a6e76'); rect(x, X, 4, 1, H - 7, '#8a8e98'); for (let j = 12; j < H; j += 18) rect(x, X - 1, j, 5, 2, '#4a4e56'); }
    // persianas de carga
    for (const rx of T.rollup || []) {
      const X = rx * 16 + 2, w = 28;
      rect(x, X - 2, gY - 4, w + 4, 34, shade(B.color, -0.4));
      for (let j = gY - 2; j < H - 3; j += 3) { rect(x, X, j, w, 2, '#8a9098'); rect(x, X, j + 2, w, 1, '#5a5e66'); }
      if (T.open === rx) { rect(x, X, H - 11, w, 8, '#14101a'); for (let i = 0; i < w; i += 4) rect(ex, X + i, H - 5, 2, 1, '#ffb060'); }
    }
    // puertas de servicio con bombilla encima
    for (const d of T.door || []) {
      const X = d * 16 + 3;
      rect(x, X - 1, gY - 1, 12, 28, shade(B.color, -0.45));
      rect(x, X, gY, 10, 27, T.doorColor || '#4a5a4a'); rect(x, X + 1, gY + 1, 8, 1, shade(T.doorColor || '#4a5a4a', 0.2));
      rect(x, X + 7, gY + 13, 2, 2, '#c8ccd4'); rect(x, X + 2, gY + 4, 6, 2, '#2a2a30');
      rect(x, X + 3, gY - 6, 4, 2, '#3a3a40'); rect(x, X + 4, gY - 4, 2, 2, '#f4e8b0'); rect(ex, X + 3, gY - 5, 4, 4, '#fff2c0');
    }
    // escalera de incendios
    if (T.fire != null) {
      const X = T.fire * 16 - 6, w = 28;
      for (const fy of rows.map(y => y + 18)) { rect(x, X, fy, w, 2, '#2a2a30'); for (let i = 0; i < w; i += 3) rect(x, X + i, fy - 8, 1, 8, '#3a3a40'); rect(x, X, fy - 8, w, 1, '#3a3a40'); }
      for (let j = rows[0] + 18; j < gY - 6; j++) rect(x, X + 4 + Math.round((j - rows[0] - 18) * 0.6) % 20, j, 2, 1, '#3a3a40');
      for (let j = rows[rows.length - 1] + 20; j < gY + 4; j += 3) { rect(x, X + w - 6, j, 5, 1, '#3a3a40'); } rect(x, X + w - 6, rows[rows.length - 1] + 20, 1, gY + 4 - rows[rows.length - 1] - 20, '#3a3a40'); rect(x, X + w - 2, rows[rows.length - 1] + 20, 1, gY + 4 - rows[rows.length - 1] - 20, '#3a3a40');
    }
    // aire acondicionado
    for (const a of T.ac || []) { const X = a * 16 + 3; rect(x, X, gY - 14, 12, 8, '#b8bcc4'); for (let i = 1; i < 12; i += 2) rect(x, X + i, gY - 13, 1, 6, '#8a8e98'); rect(x, X + 4, gY - 6, 1, 6, 'rgba(60,80,100,0.5)'); }
    // letrero y pintadas
    if (T.sign) { const s = T.sign, tw = pixelTextW(s.text), bx = Math.round(((s.at ?? L / 2) * 16) - tw / 2); rect(x, bx - 3, gY - 13, tw + 6, 9, s.bg); pixelText(x, s.text, bx, gY - 11, s.fg); }
    for (const [t, at, yy, col, sc] of T.graffiti || []) pixelText(x, t, Math.round(at * 16), yy, col, sc || 1);
    return { c, e };
  },
};

// Fondo de los patios: el bosque, y por encima de los pinos, lejos, los Trece Arcos camino de la escuela
export const TRASERAS_GAPS = {
  bosque(B, W, H, x, ex) {
    const r = rng(B.seed || 9), hz = H - 6;
    // arcos lejanos (a la izquierda: allí está la escuela)
    const top = hz - 70, base = hz - 30;
    for (let i = 0; i < W * 0.45; i++) { const k = i % 22; if (k < 4) rect(x, i, top + 6, 1, base - top - 6, '#8a8a90'); else { const d = k - 13, a = Math.sqrt(Math.max(0, 81 - d * d)); rect(x, i, top + 6, 1, Math.max(0, 12 - a), '#8a8a90'); } }
    rect(x, 0, top, Math.round(W * 0.45), 6, '#9a9aa0'); rect(x, 0, top, Math.round(W * 0.45), 1, '#b0b0b8');
    for (let k = 1; k * 22 < W * 0.45; k++) rect(ex, k * 22 - 9, top + 7, 1, 2, '#3a8aa8');
    // pinos en tres planos
    for (const [hb, hh, c1, c2] of [[hz - 26, 34, '#3a5a4a', '#324e40'], [hz - 12, 44, '#2c4a3a', '#24402f'], [hz, 52, '#22382c', '#1a3024']]) {
      for (let i = -6; i < W + 6; i += 6 + Math.floor(r() * 5)) {
        const h = hh * (0.6 + r() * 0.5);
        for (let j = 0; j < h; j++) { const hw = Math.round((j / h) * 7) + 1; rect(x, i - hw, hb - h + j, hw * 2, 1, j % 5 ? c1 : c2); }
        rect(x, i - 1, hb - 2, 2, 3, '#3a2a1a');
      }
    }
  },
};

// ---------------------------------------------------------------- suelos
export function sueloTraseras(t, fx, fy, px, py, n) {
  if (t === 'alley') {
    let c = [70, 68, 74].map(k => k + n * 14);
    const p = hash2(Math.floor(fx * 3), Math.floor(fy * 5), 51);
    if (p > 0.86) c = c.map(k => k - 10);
    if (Math.abs(fy - 7.5) < 0.12) c = [50, 50, 56].map(k => k + n * 6);                   // reguera central
    const crack = Math.abs(((fx * 0.7 + Math.sin(fy * 3.1) * 0.6) % 3) - 1.5) < 0.03; if (crack) c = [40, 38, 44];
    if (hash2(Math.floor(fx * 8), Math.floor(fy * 8), 53) > 0.985) c = [96, 92, 80];       // colillas, chapas
    return c;
  }
  if (t === 'canal') {
    const v = Math.sin(fx * 3.2 + Math.sin(fy * 4) * 1.5) * 0.5 + 0.5;
    let c = [44 + v * 20, 74 + v * 26, 84 + v * 28].map(k => k + n * 6);
    if (fy % 1 < 0.08 && Math.floor(fy) === 4) c = [140, 136, 126];                       // borde de piedra del fondo
    if (hash2(Math.floor(fx * 4), Math.floor(fy * 6), 55) > 0.97) c = [150, 190, 196];      // brillos del agua
    return c;
  }
  if (t === 'canaledge') { let c = [156, 150, 138].map(k => k + n * 10); if (fy % 1 < 0.1) c = [120, 114, 104]; if ((fx % 1) < 0.04) c = c.map(k => k - 20); return c; }
  return null;
}

// ---------------------------------------------------------------- objetos
export const TRASERAS_PAINTERS = {
  // Contenedor verde de dos casillas
  dumpster(o, p) {
    const { x, P } = o, col = p.color || '#2f6a4a';
    b3(x, P, 0.05, 0.25, 1.95, 0.85, 3, 22, col);
    box(x, P, 0.02, 0.2, 1.98, 0.88, 22, 24, shade(col, -0.2), shade(col, -0.1), shade(col, -0.35));
    if (p.open) { poly(x, [P(0.05, 0.2, 24), P(1.95, 0.2, 24), P(1.95, -0.2, 34), P(0.05, -0.2, 34)], shade(col, -0.15)); for (let k = 0; k < 8; k++) { const [a, b] = P(0.2 + k * 0.2, 0.5, 24 + (k % 3)); rect(x, a, b, 4, 2, ['#e8e0c8', '#3a3a40', '#8a6a48', '#c8c0b0'][k % 4]); } }
    for (const a of [0.15, 1.75]) { const [wx, wy] = P(a, 0.85, 0); rect(x, wx, wy - 3, 3, 3, '#1a1a1e'); }
    const [tx, ty] = P(0.25, 0.85, 16); pixelText(x, p.label || 'ASHFORD', tx, ty, '#f4f0e6');
    for (let k = 0; k < 4; k++) { const [rx, ry] = P(0.4 + k * 0.35, 0.85, 8 + k); rect(x, rx, ry, 3, 1, '#8a5a2a'); }
  },
  // Pila de cajas de madera
  crates(o, p) {
    const { x, P } = o, n = p.n || 3;
    const spots = [[0.0, 0.3, 0], [0.62, 0.3, 0], [0.3, 0.3, 13]].slice(0, n);
    for (const [a, b, z] of spots) { b3(x, P, a, b, a + 0.6, b + 0.42, z, z + 13, '#a8804a'); const [cx, cy] = P(a + 0.1, b + 0.42, z + 11); for (let j = 0; j < 3; j++) rect(x, cx, cy + j * 4, 7, 1, '#7a5a30'); rect(x, cx + 3, cy, 1, 11, '#7a5a30'); }
    if (p.label) { const [lx, ly] = P(0.12, 0.72, 8); pixelText(x, p.label, lx, ly, '#3a2a10'); }
  },
  // Bolsas de basura
  trashbags(o) {
    const { x, P } = o, r = rng(o.ox + o.oy);
    for (let k = 0; k < 4; k++) { const [bx, by] = P(0.15 + r() * 0.6, 0.4 + r() * 0.4, 0); for (let j = -5; j <= 5; j++) for (let i = -6; i <= 6; i++) if (i * i / 36 + j * j / 25 <= 1) rect(x, bx + i, by - 5 + j, 1, 1, i + j < -4 ? '#4a4a56' : '#26262e'); rect(x, bx - 1, by - 11, 3, 2, '#26262e'); }
  },
  // Muro bajo de ladrillo (fondo de los patios de la Calle Mayor); p.tag = pintada
  lowwall(o, p) {
    const { x, P } = o;
    b3(x, P, 0, 0.35, 1, 0.65, 0, 16, p.color || '#8a5444');
    const [a, b] = P(0, 0.65, 15); for (let j = 0; j < 4; j++) rect(x, a, b + j * 4, 16, 1, shade(p.color || '#8a5444', -0.25));
    if (p.tag) pixelText(x, p.tag, a + 2, b + 5, p.tagColor || '#8a4a8a');
  },
  // Rejilla del colector, con vapor
  grate(o, p) {
    const { x, ex, P } = o;
    const [a, b] = P(0.1, 0.5, 0); rect(x, a, b - 3, 26, 5, '#2a2a30'); for (let i = 1; i < 26; i += 3) rect(x, a + i, b - 3, 1, 5, '#5a5e66');
    rect(ex, a + 4, b - 2, 18, 2, 'rgba(120,180,200,0.25)');
    const f = p.frame || 0;
    for (let k = 0; k < 7; k++) { const yy = b - 6 - ((k * 6 + f * 3) % 34), xx = a + 6 + Math.round(Math.sin((k + f) * 1.3) * 4) + k * 2; const al = 0.35 - ((k * 6 + f * 3) % 34) / 120; if (al > 0) for (let i = 0; i < 4; i++) rect(x, xx + i, yy, 1, 2, `rgba(220,226,232,${al.toFixed(2)})`); }
  },
  // Gato negro sentado (deco)
  cat(o, p) {
    const { x, ex, P } = o;
    const [cx, cy] = P(0.5, 0.6, p.z || 0);
    rect(x, cx - 3, cy - 7, 6, 7, '#18161c'); rect(x, cx - 2, cy - 11, 5, 4, '#18161c'); rect(x, cx - 2, cy - 12, 1, 1, '#18161c'); rect(x, cx + 2, cy - 12, 1, 1, '#18161c');
    rect(x, cx + 3, cy - 2, 4, 1, '#18161c'); rect(x, cx + 6, cy - 4, 1, 2, '#18161c');
    rect(x, cx - 1, cy - 10, 1, 1, '#c8e040'); rect(x, cx + 1, cy - 10, 1, 1, '#c8e040'); rect(ex, cx - 1, cy - 10, 1, 1, '#e8ff60'); rect(ex, cx + 1, cy - 10, 1, 1, '#e8ff60');
  },
  // Poste de la luz del callejón con bombilla desnuda
  alleylamp(o) {
    const { x, ex, P } = o;
    const [bx, by] = P(0.5, 0.5, 0);
    rect(x, bx - 1, by - 50, 3, 50, '#5a4030'); rect(x, bx - 1, by - 50, 1, 50, '#7a5a40');
    rect(x, bx + 2, by - 48, 8, 1, '#3a3a40'); rect(x, bx + 6, by - 47, 5, 3, '#3a3a40'); rect(x, bx + 7, by - 44, 3, 2, '#f4e8b0'); rect(ex, bx + 6, by - 45, 5, 4, '#fff2c0');
  },
  // ---- patios ----
  // Valla de estacas vista de canto (corre de delante a atrás). p.hole: le falta una tabla (atajo de Kevin)
  picketv(o, p) {
    const { x, P } = o, col = p.color || '#e8e2d2';
    if (p.hole) { const [a, b] = P(0.5, 0.9, 0); rect(x, a, b - 13, 2, 13, col); rect(x, a, b - 14, 1, 1, shade(col, -0.2)); return; }
    for (let k = 0; k < 3; k++) { const [a, b] = P(0.5, 0.15 + k * 0.33, 0); rect(x, a, b - 13, 2, 13, k === 2 ? col : shade(col, -0.12)); rect(x, a, b - 14, 1, 1, shade(col, -0.2)); }
    const [a0, b0] = P(0.5, 0, 9), [, b1] = P(0.5, 1, 9); rect(x, a0 - 1, b0, 1, b1 - b0, shade(col, -0.3));
  },
  // Tendedero con ropa (2 casillas)
  clothesline(o, p) {
    const { x, P } = o, r = rng(p.seed || 7);
    for (const a of [0.05, 1.95]) { const [lx, ly] = P(a, 0.5, 0); rect(x, lx, ly - 30, 2, 30, '#8a8e98'); rect(x, lx - 3, ly - 30, 8, 1, '#8a8e98'); }
    const [l0, ly0] = P(0.05, 0.5, 29), [l1] = P(1.95, 0.5, 29);
    for (let i = l0; i < l1; i++) rect(x, i, ly0 + Math.round(Math.sin((i - l0) / (l1 - l0) * Math.PI) * 3), 1, 1, '#c8ccd4');
    const cols = p.cols || ['#f4f0e6', '#6a9ad8', '#e8a0b8', '#f0d060', '#f4f0e6'];
    for (let k = 0, i = l0 + 3; i < l1 - 8; k++, i += 7 + Math.floor(r() * 3)) {
      const yy = ly0 + Math.round(Math.sin((i - l0) / (l1 - l0) * Math.PI) * 3) + 1, c = cols[k % cols.length], h = 8 + Math.floor(r() * 7);
      rect(x, i, yy, 6, h, c); rect(x, i, yy, 6, 1, shade(c, -0.2)); rect(x, i + 5, yy + 1, 1, h - 1, shade(c, -0.15));
      if (p.wet && k % 2 === 0) rect(x, i + 2, yy + h, 1, 2, '#6a9ad8');
    }
  },
  // Caseta de herramientas (2 casillas)
  shed(o, p) {
    const { x, P } = o, col = p.color || '#8a6a48';
    b3(x, P, 0.1, 0.1, 1.9, 0.9, 0, 26, col);
    poly(x, [P(0.0, 0.9, 26), P(1.0, 0.9, 36), P(2.0, 0.9, 26)], shade(col, -0.35));
    const [dx, dy] = P(0.6, 0.9, 0); rect(x, dx, dy - 20, 12, 20, shade(col, -0.25)); rect(x, dx + 1, dy - 19, 10, 19, shade(col, -0.1)); rect(x, dx + 9, dy - 10, 1, 2, '#c8ccd4');
    for (let i = 0; i < 28; i += 4) { const [sx, sy] = P(0.1, 0.9, 0); rect(x, sx + i, sy - 26, 1, 26, shade(col, -0.18)); }
    if (p.lock) { rect(x, dx + 8, dy - 12, 3, 3, '#d8b040'); }
  },
  // Columpio (2 casillas)
  swing(o, p) {
    const { x, P } = o;
    for (const a of [0.05, 1.9]) { const [lx, ly] = P(a, 0.5, 0); rect(x, lx - 3, ly - 30, 1, 30, '#c83a3a'); rect(x, lx + 3, ly - 30, 1, 30, '#c83a3a'); }
    const [l0, ly0] = P(0.05, 0.5, 30), [l1] = P(1.9, 0.5, 30); rect(x, l0 - 3, ly0, l1 - l0 + 7, 2, '#a82a2a');
    const sway = p.frame ? Math.round(Math.sin(p.frame / 6 * Math.PI * 2) * 3) : 0;
    for (const s of [0.45, 1.3]) { const [sx] = P(s, 0.5, 0); rect(x, sx, ly0 + 2, 1, 20, '#9aa0aa'); rect(x, sx + 6 + (s > 1 ? sway : 0), ly0 + 2, 1, 20, '#9aa0aa'); rect(x, sx + (s > 1 ? sway : 0), ly0 + 22, 7, 2, '#3a3a40'); }
  },
  // Piscina hinchable con agua quieta
  kiddiepool(o) {
    const { x, ex, P } = o;
    const ring = (rx, ry, z, col) => { const pts = []; for (let k = 0; k < 14; k++) { const t = k / 14 * Math.PI * 2; pts.push(P(0.5 + Math.cos(t) * rx, 0.5 + Math.sin(t) * ry, z)); } poly(x, pts, col); };
    ring(0.9, 0.55, 0, '#2a7ab8'); for (let z = 0; z < 5; z++) ring(0.9, 0.55, z, z === 4 ? '#8ad0ff' : '#3a9ad8'); ring(0.75, 0.42, 5, '#4a7a6a');
    const [cx, cy] = P(0.5, 0.5, 5); rect(x, cx - 6, cy, 4, 1, '#8ac0b0'); rect(ex, cx - 4, cy - 1, 6, 1, 'rgba(120,200,200,0.4)');
    rect(x, cx + 2, cy - 1, 3, 2, '#f0d020');                                                   // patito de goma
  },
  // Barbacoa de bola
  bbq(o) {
    const { x, P } = o; const [bx, by] = P(0.5, 0.5, 0);
    for (const dx of [-4, 4]) rect(x, bx + dx, by - 12, 1, 12, '#3a3a40');
    for (let j = -4; j <= 4; j++) { const hw = Math.round(Math.sqrt(25 - j * j * 1.2)); if (hw > 0) rect(x, bx - hw, by - 16 + j, hw * 2, 1, j < 0 ? '#2a2a30' : '#1a1a1e'); }
    rect(x, bx - 1, by - 22, 2, 2, '#8a8e98');
  },
  // Enanito de jardín
  gnome(o) {
    const { x, P } = o; const [bx, by] = P(0.5, 0.6, 0);
    rect(x, bx - 2, by - 6, 5, 6, '#3a6ab0'); rect(x, bx - 2, by - 9, 5, 3, '#f0c8a0'); rect(x, bx - 2, by - 8, 5, 2, '#f4f0e6');
    rect(x, bx - 2, by - 11, 5, 2, '#c8283c'); rect(x, bx - 1, by - 13, 3, 2, '#c8283c'); rect(x, bx, by - 14, 1, 1, '#c8283c');
  },
  // Trasera baja de la casa (2 casillas): trozo de pared con tablas, ventana de la cocina, puerta mosquitera y escalones
  backporch(o, p) {
    const { x, ex, P } = o, col = p.color || '#d8d0c0', dk = shade(col, -0.25);
    const [wx, wy] = P(0, 0.55, 0), W = 32, H = 26;
    rect(x, wx, wy - H, W, H, col);
    for (let j = 2; j < H; j += 3) rect(x, wx, wy - H + j, W, 1, dk);
    rect(x, wx, wy - H - 2, W, 2, shade(col, -0.45));
    // ventana de la cocina
    rect(x, wx + 3, wy - H + 5, 10, 9, '#f4f0e6'); rect(x, wx + 4, wy - H + 6, 8, 7, '#2b3c58'); rect(x, wx + 8, wy - H + 6, 1, 7, '#f4f0e6');
    if (p.lit !== false) { rect(ex, wx + 4, wy - H + 6, 8, 7, '#ffd890'); rect(ex, wx + 8, wy - H + 6, 1, 7, '#000'); }
    // puerta mosquitera
    rect(x, wx + 18, wy - 21, 11, 21, '#f4f0e6'); rect(x, wx + 19, wy - 20, 9, 20, '#3a3a42');
    for (let j = wy - 19; j < wy; j += 2) rect(x, wx + 20, j, 7, 1, '#4a4a54');
    rect(x, wx + 19, wy - 11, 9, 1, '#f4f0e6'); rect(x, wx + 26, wy - 10, 1, 2, '#c8ccd4');
    rect(x, wx + 21, wy - 25, 4, 2, '#3a3a40'); rect(x, wx + 22, wy - 23, 2, 2, '#f4e8b0'); if (p.lit !== false) rect(ex, wx + 21, wy - 24, 4, 4, '#fff2c0');
    // escalones de madera
    b3(x, P, 1.05, 0.55, 1.9, 0.95, 0, 3, '#8a7a68'); b3(x, P, 1.1, 0.55, 1.85, 0.75, 3, 6, '#9a8a78');
  },
  // Cajas de la mudanza
  cajas(o, p) {
    const { x, P } = o;
    for (const [a, b, z, w, h] of [[0.0, 0.35, 0, 0.72, 12], [0.76, 0.4, 0, 0.62, 10], [0.12, 0.4, 12, 0.56, 9]]) {
      b3(x, P, a, b, a + w, b + 0.4, z, z + h, '#c89a5a');
      const [tx, ty] = P(a + 0.05, b + 0.4, z + h - 3); rect(x, tx, ty, 6, 1, '#d8c060');
    }
    const [lx, ly] = P(0.15, 0.75, 6); pixelText(x, p.label || 'COCINA', lx, ly, '#5a3a1a');
  },
};
