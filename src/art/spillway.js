// ===== Interior de The Spillway (Calle Mayor este) =====
// Bar de madera oscura con nombre de la presa. Pared del fondo: estantes de botellas detrás de la barra, letreros
// de neón de cervezas inventadas, la pizarra de la «porra del campanario» (cuánto asoma el campanario del pueblo
// hundido con la sequía), fotos de la presa en 1934, una trucha disecada y una diana. Objetos: la barra con grifos,
// la tele del soporte (siempre encendida: partido, y de vez en cuando nieve), la mesa de billar.
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW } from '../util.js';
import { box } from './props.js';
import { pantallaTV } from './tvshop.js';

function face(o, a0, a1, b, z0, z1, draw) {
  const w = Math.round((a1 - a0) * 16), h = Math.round(z1 - z0);
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  draw(fx, fex, w, h);
  const [X, Y] = o.P(a0, b, z1);
  o.x.drawImage(f, Math.round(X), Math.round(Y)); o.ex.drawImage(fe, Math.round(X), Math.round(Y));
}
const top = (o, a0, a1, b0, b1, z, col) => poly(o.x, [o.P(a0, b0, z), o.P(a1, b0, z), o.P(a1, b1, z), o.P(a0, b1, z)], col);
const ctext = (f, t, X, w, Y, c) => pixelText(f, t, X + Math.max(0, Math.round((w - pixelTextW(t)) / 2)), Y, c);
const WOOD = '#4a2e1c', WOOD_DK = '#26160c', BRASS = '#c8a050';

function neon(x, ex, t, X, Y, c) { // letrero de neón: texto con halo en la capa emisiva
  pixelText(x, t, X, Y, c); pixelText(ex, t, X, Y, c);
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) pixelText(ex, t, X + dx, Y + dy, 'rgba(255,255,255,0.18)');
}

// ---------------------------------------------------------------- pared del fondo
export function paintSpillwayBack(x, ex, W, H) {
  // ladrillo oscuro arriba, madera abajo
  rect(x, 0, 0, W, H, '#4a2a22');
  for (let j = 0; j < H - 22; j += 4) for (let i = ((j / 4) % 2) * 4; i < W; i += 8) { rect(x, i, j, 7, 3, hash2(i, j, 3) > 0.5 ? '#5a3428' : '#52302a'); }
  rect(x, 0, H - 22, W, 22, WOOD); for (let i = 0; i < W; i += 6) rect(x, i, H - 20, 1, 18, shade(WOOD, -0.2)); rect(x, 0, H - 23, W, 2, WOOD_DK); rect(x, 0, H - 3, W, 3, WOOD_DK);
  // estantes de botellas detrás de la barra (izquierda) con espejo
  rect(x, 2, 18, 74, 34, '#2a3a40'); rect(x, 2, 18, 74, 1, '#6a8a90');
  for (let k = 0; k < 6; k++) rect(x, 6 + k * 13, 19, 2, 32, 'rgba(255,255,255,0.08)');
  const r = rng(77);
  [30, 42].forEach(sy => { rect(x, 1, sy, 76, 2, WOOD_DK); for (let X = 4; X < 74; X += 4 + Math.floor(r() * 2)) { const c = ['#3a6a2a', '#8a4a1a', '#c8c8b0', '#5a1a1a', '#c8a040', '#2a2a3a'][Math.floor(r() * 6)], hgt = 6 + Math.floor(r() * 4); rect(x, X, sy - hgt, 3, hgt, c); rect(x, X + 1, sy - hgt - 2, 1, 2, c); rect(x, X, sy - hgt + 2, 1, 2, 'rgba(255,255,255,0.3)'); } });
  // neones
  rect(x, 2, 4, 44, 10, '#140c0a'); neon(x, ex, 'RIVER BOCK', 4, 6, '#ff5a3a');
  rect(x, 50, 4, 28, 10, '#140c0a'); neon(x, ex, 'ON TAP', 52, 6, '#40e0ff');
  // pizarra de la porra del campanario
  const px = 88, py = 6; rect(x, px - 2, py - 2, 56, 40, '#6a4a2a'); rect(x, px, py, 52, 36, '#20282a');
  ctext(x, 'PORRA', px, 52, py + 2, '#e8e8e0'); ctext(x, 'CAMPANARIO', px, 52, py + 8, '#e8e8e0');
  for (let k = 0; k < 4; k++) { rect(x, px + 3, py + 16 + k * 5, 12, 1, '#b8b8b0'); rect(x, px + 20, py + 16 + k * 5, 6 + (k * 7) % 9, 1, '#b8b8b0'); }
  rect(x, px + 30, py + 15, 10, 4, '#c8283c'); // una apuesta tachada en rojo
  // campanario dibujado con tiza saliendo del agua
  rect(x, px + 34, py + 26, 3, 5, '#e8e8e0'); poly(x, [[px + 33, py + 26], [px + 35, py + 22], [px + 38, py + 26]], '#e8e8e0'); for (let i = 0; i < 12; i += 2) rect(x, px + 29 + i, py + 31, 1, 1, '#8ab0c8');
  // fotos de la presa
  [[148, 10], [168, 14]].forEach(([X, Y], k) => { rect(x, X - 1, Y - 1, 18, 16, '#1a1008'); rect(x, X, Y, 16, 14, '#c8b898'); rect(x, X + 1, Y + 1, 14, 9, '#5a5248'); rect(x, X + 2, Y + 5, 12, 3, '#8a8070'); if (!k) for (let i = 0; i < 5; i++) rect(x, X + 2 + i * 3, Y + 3, 1, 2, '#3a3228'); else { rect(x, X + 4, Y + 3, 2, 5, '#2a2218'); rect(x, X + 9, Y + 3, 2, 5, '#2a2218'); rect(x, X + 6, Y + 6, 3, 1, '#c8283c'); } rect(x, X + 3, Y + 11, 10, 1, '#5a4a3a'); });
  // trucha disecada
  { const X = 146, Y = 34; rect(x, X, Y, 34, 10, '#3a2010'); poly(x, [[X + 4, Y + 5], [X + 10, Y + 2], [X + 24, Y + 3], [X + 28, Y + 5], [X + 24, Y + 7], [X + 10, Y + 8]], '#8a9a6a'); poly(x, [[X + 27, Y + 5], [X + 31, Y + 2], [X + 31, Y + 8]], '#7a8a5a'); for (let i = 0; i < 5; i++) rect(x, X + 12 + i * 3, Y + 4, 1, 1, '#c8584a'); rect(x, X + 7, Y + 4, 1, 1, '#1a1a1a'); }
  // diana con dardos
  { const X = 202, Y = 22; for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const d = Math.hypot(i, j); if (d <= 8) rect(x, X + i, Y + j, 1, 1, d > 7 ? '#1a1a1a' : d > 5 ? ((Math.atan2(j, i) * 3 | 0) % 2 ? '#c8283c' : '#2a6a3a') : d > 2 ? '#e8dcb8' : '#c8283c'); }
    [[-3, -2], [4, 3], [1, -6]].forEach(([i, j]) => { rect(x, X + i, Y + j, 1, 1, '#1a1a1a'); rect(x, X + i + 1, Y + j - 1, 2, 1, '#e8c040'); }); }
  // cartel de menores
  rect(x, 184, 34, 38, 12, '#f4ecd4'); ctext(x, 'MENORES', 184, 38, 35, '#8a1a1a'); ctext(x, 'HASTA 21', 184, 38, 41, '#3a2a1a');
}

// ---------------------------------------------------------------- objetos
export const SPILLWAY_PAINTERS = {
  // Barra del bar (por casillas): madera oscura con reposapiés de latón. p.v: grifos, caja, cacahuetes, ceniceros, vasos
  barraBar(o, p) {
    const { x, ex, P } = o, v = p.v;
    box(x, P, 0, 0.25, 1, 0.8, 0, 20, shade(WOOD, 0.15), WOOD, shade(WOOD, -0.3));
    face(o, 0, 1, 0.8, 0, 20, (f, fe, w, h) => { rect(f, 0, 0, w, h, WOOD); for (let i = 1; i < w; i += 5) rect(f, i, 3, 3, h - 7, shade(WOOD, -0.12)); rect(f, 0, 0, w, 2, shade(WOOD, 0.3)); rect(f, 0, h - 5, w, 1, BRASS); rect(f, 0, h - 2, w, 2, WOOD_DK); });
    box(x, P, -0.03, 0.2, 1.03, 0.84, 20, 22, '#6a4028', '#5a3420', '#3a2010');
    if (p.end === 'L') box(x, P, -0.05, 0.22, 0.05, 0.82, 0, 22, WOOD_DK, WOOD_DK, WOOD_DK);
    if (p.end === 'R') box(x, P, 0.95, 0.22, 1.05, 0.82, 0, 22, WOOD_DK, WOOD_DK, WOOD_DK);
    if (v === 'grifos') { for (let k = 0; k < 3; k++) { const [a, b] = P(0.2 + k * 0.28, 0.35, 22); rect(x, a, b - 9, 2, 9, BRASS); rect(x, a - 1, b - 12, 4, 3, ['#c8283c', '#e8c040', '#2a2a2a'][k]); rect(x, a + 1, b - 3, 2, 1, '#8a6a30'); } }
    if (v === 'caja') { box(x, P, 0.2, 0.3, 0.8, 0.65, 22, 30, '#6a6a74', '#4a4a54', '#2a2a34'); const [a, b] = P(0.3, 0.45, 31); rect(x, a, b, 6, 2, '#1a1a1a'); rect(x, a + 1, b, 4, 1, '#ff8a30'); rect(ex, a + 1, b, 4, 1, '#ff8a30'); }
    if (v === 'cacahuetes') { const [a, b] = P(0.3, 0.55, 22); rect(x, a, b - 4, 9, 4, '#c8c8d0'); rect(x, a + 1, b - 4, 7, 1, '#c89a5a'); rect(x, a + 2, b - 5, 5, 1, '#d8aa6a'); }
    if (v === 'ceniceros') { const [a, b] = P(0.25, 0.55, 22); rect(x, a, b - 2, 6, 2, '#3a3a44'); rect(x, a + 2, b - 4, 3, 1, '#e8e0d0'); rect(x, a + 5, b - 5, 1, 1, '#ff6020'); rect(ex, a + 5, b - 5, 1, 1, '#ff6020'); const [c, d] = P(0.65, 0.5, 22); rect(x, c, d - 6, 3, 6, 'rgba(220,180,80,0.8)'); rect(x, c, d - 7, 3, 1, '#f4f0e4'); }
    if (v === 'vasos') { for (let k = 0; k < 4; k++) { const [a, b] = P(0.15 + k * 0.2, 0.5, 22); rect(x, a, b - 5, 2, 5, 'rgba(200,230,240,0.5)'); rect(x, a, b - 5, 1, 5, 'rgba(255,255,255,0.6)'); } }
  },
  // La tele del soporte, en alto (no bloquea). p.frame: 0-1 partido de béisbol, 2 nieve
  teleBar(o, p) {
    const { x, P } = o, fr = p.frame ?? 0;
    const [sx, sy] = P(0.5, 0.2, 60); rect(x, sx - 1, sy, 3, 3, '#2a2a30');
    box(x, P, 0.1, 0.1, 0.9, 0.6, 40, 58, '#3a3a40', '#2a2a30', '#1a1a20');
    face(o, 0.1, 0.9, 0.6, 40, 58, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#2a2a30');
      if (fr === 2) { pantallaTV(f, fe, 1, 2, w - 2, h - 5, 3, 7); return; }
      rect(f, 1, 2, w - 2, h - 5, '#3a8a3a'); rect(fe, 1, 2, w - 2, h - 5, '#3a8a3a');
      rect(f, 1, 2, w - 2, 4, '#4a6aa0'); rect(fe, 1, 2, w - 2, 4, '#4a6aa0');
      const c = '#c89a5a'; poly(f, [[w / 2, 7], [w / 2 + 4, 10], [w / 2, 13], [w / 2 - 4, 10]], c); poly(fe, [[w / 2, 7], [w / 2 + 4, 10], [w / 2, 13], [w / 2 - 4, 10]], c);
      rect(f, 3 + fr * 2, 9, 1, 2, '#e8e8e8'); rect(fe, 3 + fr * 2, 9, 1, 2, '#e8e8e8'); rect(f, w - 5, 10, 1, 2, '#e8e8e8'); rect(fe, w - 5, 10, 1, 2, '#e8e8e8');
      rect(f, 1, h - 5, w - 2, 2, '#101010'); rect(fe, 2, h - 5, 6, 2, '#e8c040');
    });
  },
  // Mesa de billar (2 casillas): tapete verde, troneras, bolas y un taco
  mesaBillar(o) {
    const { x, ex, P } = o;
    for (const a of [0.15, 1.85]) for (const b of [0.3, 0.8]) box(x, P, a - 0.06, b - 0.04, a + 0.06, b + 0.04, 0, 12, WOOD_DK, WOOD_DK, WOOD_DK);
    box(x, P, 0.05, 0.2, 1.95, 0.9, 12, 18, '#6a3a1c', '#5a2e14', '#3a1c0a');
    top(o, 0.05, 1.95, 0.2, 0.9, 18, '#5a2e14'); top(o, 0.15, 1.85, 0.28, 0.82, 18, '#2a7a4a');
    for (const a of [0.15, 1.0, 1.85]) for (const b of [0.28, 0.82]) { const [c, d] = P(a, b, 18); rect(x, c - 1, d - 1, 2, 2, '#0a0a0a'); }
    const bolas = [['#e8e0d0', 0.5, 0.55], ['#e8c040', 1.3, 0.45], ['#c8283c', 1.4, 0.6], ['#1a1a1a', 1.5, 0.5], ['#2a4aa0', 1.25, 0.62], ['#7a2a8a', 1.55, 0.4]];
    bolas.forEach(([c, a, b]) => { const [X, Y] = P(a, b, 18); rect(x, X, Y - 1, 2, 2, c); });
    const [t1, t2] = P(0.3, 0.75, 19), [t3, t4] = P(1.1, 0.45, 19);
    for (let k = 0; k <= 16; k++) rect(x, Math.round(t1 + (t3 - t1) * k / 16), Math.round(t2 + (t4 - t2) * k / 16), 1, 1, k < 4 ? '#3a2010' : '#c8a070');
    // lámpara de billar colgando
    const [lx, ly] = P(1.0, 0.55, 64); rect(x, lx, ly - 8, 1, 8, '#1a1a1a'); rect(x, lx - 8, ly, 17, 3, '#2a5a3a'); rect(x, lx - 6, ly + 3, 13, 1, '#ffe0a0'); rect(ex, lx - 6, ly + 3, 13, 1, '#ffe0a0');
  },
};
