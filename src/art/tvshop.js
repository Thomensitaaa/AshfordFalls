// ===== Interior de ACE TV & Radio (Calle Mayor este) =====
// Pared del fondo: papel pintado verde agua con friso de madera, rótulo ACE TV & RADIO con su rayo, póster de una
// tele en color, el tablón de encargos (tickets de reparación) y el reloj. Objetos: el muro de teles con nieve
// (que de vez en cuando, todas a la vez, forman una cara: lo decide la escena), la mesa de trabajo de Ace con una
// tele destripada, la estantería de radios, la tele de consola con la carta de ajuste del Canal 9 y cajas de válvulas.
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
const WOOD = '#6a4a30', WOOD_DK = '#3e2a1a', YEL = '#ffe15a';

// pantalla de tele: nieve (frame), la cara (frame === 'cara'), carta de ajuste ('carta') o apagada ('off')
export function pantallaTV(f, fe, X, Y, w, h, modo, seed) {
  rect(f, X, Y, w, h, '#0a0c10');
  if (modo === 'off') { rect(f, X + 1, Y + 1, 2, 1, '#3a4048'); return; }
  if (modo === 'carta') {
    const cols = ['#e8e8e8', '#e8e020', '#20e0e0', '#20e020', '#e020e0', '#e02020', '#2020e0'], bw = Math.max(1, Math.floor(w / 7));
    for (let k = 0; k < 7; k++) { rect(f, X + k * bw, Y, bw, h - 3, cols[k]); rect(fe, X + k * bw, Y, bw, h - 3, cols[k]); }
    rect(f, X, Y + h - 3, w, 3, '#101010'); rect(fe, X, Y + h - 3, w, 3, '#202020');
    const t = '9'; pixelText(f, t, X + (w >> 1) - 1, Y + 1, '#101010'); pixelText(fe, t, X + (w >> 1) - 1, Y + 1, '#101010');
    return;
  }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let v = hash2(i + seed * 7, j + seed * 3, typeof modo === 'number' ? modo * 13 + 1 : 99);
    if (modo === 'cara') { // la misma cara en todas: dos ojos oscuros y una boca, sobre nieve muy blanca
      const u = i / w, q = j / h;
      const ojo = (Math.hypot(u - 0.32, q - 0.38) < 0.11) || (Math.hypot(u - 0.68, q - 0.38) < 0.11), boca = Math.abs(q - 0.72) < 0.07 && Math.abs(u - 0.5) < 0.24;
      v = ojo || boca ? 0.05 : 0.55 + v * 0.45;
    }
    const c = v > 0.72 ? '#e8ecf4' : v > 0.45 ? '#9aa0b0' : v > 0.2 ? '#4a5060' : '#14161c';
    rect(f, X + i, Y + j, 1, 1, c); rect(fe, X + i, Y + j, 1, 1, c);
  }
}

// ---------------------------------------------------------------- pared del fondo
export function paintTvBack(x, ex, W, H) {
  rect(x, 0, 0, W, H, '#8aa89a');
  for (let i = 0; i < W; i += 6) { rect(x, i, 0, 2, H - 22, '#94b2a4'); rect(x, i + 3, 0, 1, H - 22, '#7c9a8c'); }
  for (let k = 0; k < 40; k++) rect(x, Math.floor(hash2(k, 1, 5) * W), Math.floor(hash2(k, 2, 5) * (H - 24)), 1, 1, '#a8c4b6');
  // friso de madera y zócalo
  rect(x, 0, H - 22, W, 22, WOOD); for (let i = 0; i < W; i += 28) { rect(x, i + 2, H - 19, 24, 15, shade(WOOD, 0.08)); rect(x, i + 2, H - 19, 24, 1, shade(WOOD, 0.25)); }
  rect(x, 0, H - 23, W, 2, WOOD_DK); rect(x, 0, H - 3, W, 3, WOOD_DK);
  // rótulo pintado con rayo
  const sx = 62, sy = 3; rect(x, sx - 1, sy - 1, 74, 13, '#1a1a2a'); rect(x, sx, sy, 72, 11, '#2a2a40');
  pixelText(x, 'ACE TV & RADIO', sx + 4, sy + 3, YEL); pixelText(ex, 'ACE TV & RADIO', sx + 4, sy + 3, 'rgba(255,225,90,0.35)');
  poly(x, [[sx + 66, sy + 1], [sx + 62, sy + 6], [sx + 65, sy + 6], [sx + 63, sy + 10], [sx + 69, sy + 4], [sx + 66, sy + 4], [sx + 68, sy + 1]], YEL);
  // póster: tele en color
  const px = 98, py = 18; rect(x, px - 1, py - 1, 24, 30, '#f4efe0'); rect(x, px, py, 22, 28, '#c8283c');
  rect(x, px + 3, py + 4, 16, 12, '#3a2a1a'); rect(x, px + 5, py + 6, 12, 8, '#2a6ab0'); rect(x, px + 5, py + 6, 4, 8, '#e8c020'); rect(x, px + 13, py + 6, 4, 8, '#40c060');
  ctext(x, 'COLOR', px, 22, py + 18, '#f4efe0'); ctext(x, 'TV!', px, 22, py + 23, YEL);
  // tablón de encargos: tickets de reparación clavados
  const tx = 124, ty = 16; rect(x, tx - 1, ty - 1, 38, 28, '#5a3a20'); rect(x, tx, ty, 36, 26, '#b08850');
  ctext(x, 'REPAIRS', tx, 36, ty + 1, '#3a2410');
  const r = rng(52);
  for (let k = 0; k < 6; k++) { const X = tx + 2 + (k % 3) * 11, Y = ty + 8 + Math.floor(k / 3) * 9; rect(x, X, Y, 10, 8, k === 1 ? '#f0c8c8' : '#f4efe0'); rect(x, X + 4, Y, 2, 1, '#c8283c'); for (let j = 0; j < 3; j++) rect(x, X + 1, Y + 2 + j * 2, 4 + Math.floor(r() * 5), 1, '#5a5a6a'); }
  // reloj
  const kx = W - 14, ky = 10;
  for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (i * i + j * j <= 25) rect(x, kx + i, ky + j, 1, 1, i * i + j * j > 18 ? '#3a3a44' : '#f4efe0');
  rect(x, kx, ky - 4, 1, 4, '#1a1a24'); rect(x, kx, ky, 3, 1, '#1a1a24');
  // enchufes y cables a lo largo del friso
  for (let i = 20; i < W; i += 50) { rect(x, i, H - 30, 4, 5, '#e8e0c8'); rect(x, i + 1, H - 28, 2, 1, '#3a3a3a'); }
}

// ---------------------------------------------------------------- objetos
export const TV_PAINTERS = {
  // Muro de teles (3 casillas): estantería con 3 × 3 teles. p.frame: 0..5 nieve, 6 la cara
  muroTeles(o, p) {
    const { x, P } = o, fr = p.frame ?? 0, modo = fr === 6 ? 'cara' : fr;
    box(x, P, 0.05, 0.15, 2.95, 0.85, 0, 64, shade(WOOD, 0.1), WOOD, shade(WOOD, -0.35));
    face(o, 0.05, 2.95, 0.85, 0, 64, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, WOOD_DK);
      const cw = Math.floor(w / 3);
      for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) {
        const X = col * cw + 1, Y = 3 + row * 20, tw = cw - 2, th = 16, cc = ['#3a3a40', '#6a5a4a', '#2a2a30', '#8a7a6a'][(row * 3 + col) % 4];
        rect(f, X, Y, tw, th, cc); rect(f, X, Y, tw, 1, shade(cc, 0.3));
        pantallaTV(f, fe, X + 1, Y + 2, tw - 2, th - 6, modo, row * 3 + col + 1);
        rect(f, X + 2, Y + th - 3, 2, 2, '#c8c0a8'); rect(f, X + 5, Y + th - 3, 2, 2, '#c8c0a8'); rect(f, X + tw - 5, Y + th - 3, 4, 1, '#1a1a1a');
        rect(f, X, Y + th, tw, 1, '#1a1210');
      }
      rect(f, 0, h - 2, w, 2, '#1a1210');
    });
  },
  // Mesa de trabajo de Ace (3 casillas): tele destripada con las válvulas a la vista, soldador, lupa con flexo, piezas
  bancoTV(o) {
    const { x, ex, P } = o;
    box(x, P, 0.05, 0.2, 2.95, 0.9, 0, 18, shade(WOOD, 0.15), WOOD, shade(WOOD, -0.35));
    top(o, 0.05, 2.95, 0.2, 0.9, 18, '#8a6a48');
    face(o, 0.05, 2.95, 0.9, 0, 18, (f, fe, w, h) => { rect(f, 0, 0, w, h, shade(WOOD, -0.05)); rect(f, 0, 0, w, 2, shade(WOOD, 0.2)); for (let i = 4; i < w; i += 15) rect(f, i, 5, 10, 8, shade(WOOD, -0.18)); rect(f, 0, h - 2, w, 2, WOOD_DK); });
    // tele sin carcasa: chasis con válvulas que brillan naranja
    box(x, P, 0.3, 0.3, 1.3, 0.8, 18, 32, '#5a5a62', '#4a4a52', '#2a2a30');
    for (let k = 0; k < 5; k++) { const [vx, vy] = P(0.4 + k * 0.18, 0.55, 32); rect(x, vx, vy - 5, 2, 5, '#c8d0d8'); rect(x, vx, vy - 2, 2, 1, '#ff8a30'); rect(ex, vx, vy - 2, 2, 1, '#ff8a30'); }
    { const [cx, cy] = P(0.3, 0.8, 31); rect(x, cx + 1, cy, 10, 8, '#14161c'); rect(x, cx + 2, cy + 1, 8, 6, '#2a3040'); }
    // soldador en su soporte y estaño
    { const [sx, sy] = P(1.6, 0.6, 18); rect(x, sx, sy - 2, 8, 2, '#3a3a40'); rect(x, sx + 8, sy - 2, 4, 1, '#c8c8d0'); rect(x, sx + 12, sy - 2, 1, 1, '#ff6020'); rect(ex, sx + 12, sy - 2, 1, 1, '#ff6020'); rect(x, sx + 2, sy + 1, 3, 2, '#a8acb4'); }
    // lupa con flexo
    { const [lx, ly] = P(2.4, 0.35, 18); rect(x, lx, ly - 16, 1, 16, '#2a2a30'); rect(x, lx - 6, ly - 20, 8, 1, '#2a2a30');
      for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 9) rect(x, lx - 8 + i, ly - 17 + j, 1, 1, i * i + j * j > 5 ? '#3a3a40' : '#b8d8e8'); }
    // piezas sueltas
    const r = rng(8); for (let k = 0; k < 7; k++) { const [a, b] = P(1.5 + r() * 1.3, 0.4 + r() * 0.4, 18); rect(x, a, b, 2, 1, ['#c8283c', '#e8c020', '#3a6ab0', '#c8c8d0'][k % 4]); }
  },
  // Estantería de radios (2 casillas)
  estanteRadios(o) {
    const { x, ex, P } = o;
    box(x, P, 0.05, 0.2, 1.95, 0.8, 0, 52, shade(WOOD, 0.1), WOOD, shade(WOOD, -0.35));
    face(o, 0.05, 1.95, 0.8, 0, 52, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, WOOD_DK);
      const radios = [['#8a5a2a', 14, 10], ['#c8c0a8', 9, 8], ['#3a3a44', 11, 9], ['#a83a2a', 8, 8], ['#e8d8b0', 12, 10], ['#2a4a3a', 10, 9]];
      let X = 2; [0, 1].forEach(row => { X = 2; radios.slice(row * 3, row * 3 + 3).forEach(([c, rw, rh], k) => {
        const Y = 4 + row * 24 + (18 - rh); rect(f, X, Y, rw, rh, c); rect(f, X + 1, Y + 1, Math.floor(rw / 2) - 1, rh - 2, shade(c, -0.3));
        for (let j = Y + 2; j < Y + rh - 1; j += 2) rect(f, X + 1, j, Math.floor(rw / 2) - 1, 1, shade(c, -0.45));
        rect(f, X + Math.floor(rw / 2) + 1, Y + 2, rw - Math.floor(rw / 2) - 2, 2, '#e8e0c8'); rect(fe, X + Math.floor(rw / 2) + 1, Y + 2, rw - Math.floor(rw / 2) - 2, 2, 'rgba(255,200,120,0.5)');
        rect(f, X + rw - 3, Y + rh - 3, 2, 2, '#c8c0a8'); X += rw + 3; }); rect(f, 0, 22 + row * 24, w, 2, '#1a1210'); });
    });
  },
  // Tele de consola de madera con antena de cuernos, sintonizada en el 9: carta de ajuste
  teleConsola(o) {
    const { x, P } = o, c = '#7a5434';
    box(x, P, 0.05, 0.25, 0.95, 0.85, 0, 30, shade(c, 0.12), c, shade(c, -0.35));
    face(o, 0.05, 0.95, 0.85, 0, 30, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(c, -0.05)); rect(f, 1, 2, w - 2, 15, '#2a2018'); pantallaTV(f, fe, 2, 3, w - 6, 13, 'carta', 1);
      rect(f, w - 3, 4, 2, 2, '#c8c0a8'); rect(f, w - 3, 8, 2, 2, '#c8c0a8'); for (let j = 19; j < h - 4; j += 2) rect(f, 2, j, w - 4, 1, shade(c, -0.3));
      rect(f, 1, h - 3, 2, 3, '#2a1a10'); rect(f, w - 3, h - 3, 2, 3, '#2a1a10');
    });
    const [ax, ay] = P(0.5, 0.5, 30); for (let k = 0; k < 12; k++) { rect(x, ax - 2 - Math.round(k * 0.6), ay - 2 - k, 1, 1, '#c8c8d0'); rect(x, ax + 2 + Math.round(k * 0.6), ay - 2 - k, 1, 1, '#c8c8d0'); } rect(x, ax - 2, ay - 2, 5, 2, '#3a3a40');
  },
};
