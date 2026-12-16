// ===== Interior de Pawn & Loan (Calle Mayor este) =====
// Pared del fondo: papel pintado ocre, guitarras colgadas, un muro de relojes (cada uno a su hora), la licencia de
// prestamista y el cartel «WE BUY GOLD», y una cortina a la trastienda. Objetos: la vitrina-mostrador (relojes,
// anillos, caja, libro de empeños, medallas), estanterías de trastos, el pedestal de la cajita de música de 1962
// (la del escaparate, vista desde dentro) y un baúl.
import { poly, rect, shade, hash2, rng, pixelText, pixelTextW } from '../util.js';
import { box } from './props.js';
import { mkCanvas } from '../util.js';

function face(o, a0, a1, b, z0, z1, draw) {
  const w = Math.round((a1 - a0) * 16), h = Math.round(z1 - z0);
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  draw(fx, fex, w, h);
  const [X, Y] = o.P(a0, b, z1);
  o.x.drawImage(f, Math.round(X), Math.round(Y)); o.ex.drawImage(fe, Math.round(X), Math.round(Y));
}
const top = (o, a0, a1, b0, b1, z, col) => poly(o.x, [o.P(a0, b0, z), o.P(a1, b0, z), o.P(a1, b1, z), o.P(a0, b1, z)], col);
const ctext = (f, t, X, w, Y, c) => pixelText(f, t, X + Math.max(0, Math.round((w - pixelTextW(t)) / 2)), Y, c);
const WOOD = '#5a3a22', WOOD_DK = '#32200f', GOLD = '#e8c040', GLASS = '#a8c8d0';

function guitarra(x, X, Y, c) { // guitarra colgada (mástil arriba)
  rect(x, X + 3, Y, 2, 2, '#2a1a10'); rect(x, X + 3, Y + 2, 2, 12, '#4a2e18');
  for (let j = 0; j < 14; j++) { const r = j < 5 ? 4 - Math.abs(j - 2) * 0.5 : j < 8 ? 3 : 5 - Math.abs(j - 10) * 0.6; rect(x, X + 4 - r, Y + 14 + j, r * 2, 1, j === 13 ? shade(c, -0.4) : c); }
  for (let j = 18; j < 22; j++) rect(x, X + 3, Y + j, 2, 1, '#1a1008'); rect(x, X + 2, Y + 24, 4, 1, '#1a1008');
}
function reloj(x, X, Y, r, c, h, m) { // reloj de pared redondo con agujas
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = i * i + j * j; if (d <= r * r) rect(x, X + i, Y + j, 1, 1, d > (r - 1.2) * (r - 1.2) ? c : '#f0e8d4'); }
  const a1 = (h / 12) * Math.PI * 2, a2 = (m / 60) * Math.PI * 2;
  for (let k = 0; k <= r - 2; k++) rect(x, X + Math.round(Math.sin(a2) * k), Y - Math.round(Math.cos(a2) * k), 1, 1, '#1a1a24');
  for (let k = 0; k <= r - 3; k++) rect(x, X + Math.round(Math.sin(a1) * k), Y - Math.round(Math.cos(a1) * k), 1, 1, '#1a1a24');
}

// ---------------------------------------------------------------- pared del fondo
export function paintPawnBack(x, ex, W, H) {
  rect(x, 0, 0, W, H, '#b8a070');
  for (let j = 4; j < H - 22; j += 10) for (let i = (j / 10 % 2) * 6; i < W; i += 12) { rect(x, i, j, 2, 2, '#a89060'); rect(x, i + 1, j - 1, 1, 1, '#c8b080'); }
  for (let k = 0; k < 60; k++) rect(x, Math.floor(hash2(k, 1, 9) * W), Math.floor(hash2(k, 2, 9) * (H - 24)), 1, 1, '#9a8458');
  // zócalo oscuro
  rect(x, 0, H - 22, W, 22, WOOD); for (let i = 0; i < W; i += 4) rect(x, i, H - 20, 1, 18, shade(WOOD, -0.15)); rect(x, 0, H - 23, W, 2, WOOD_DK); rect(x, 0, H - 3, W, 3, WOOD_DK);
  // guitarras colgadas en un listón
  rect(x, 66, 12, 56, 2, WOOD_DK);
  [['#c8502a', 68], ['#1a1a1a', 80], ['#d8a050', 92], ['#3a6ab0', 104], ['#8a2a2a', 114]].forEach(([c, X]) => guitarra(x, X, 13, c));
  // muro de relojes: cada uno con su hora
  const rs = [[132, 12, 5, '#5a3a22', 10, 10], [146, 10, 4, '#c8a040', 2, 40], [158, 14, 6, '#3a3a44', 7, 25], [138, 28, 4, '#8a2a2a', 12, 0], [151, 30, 5, '#5a3a22', 5, 50], [164, 30, 3, '#c8a040', 9, 15]];
  rs.forEach(([X, Y, r, c, h, m]) => reloj(x, X, Y, r, c, h, m));
  // reloj de cuco
  rect(x, 170, 8, 12, 14, '#4a2e18'); poly(x, [[168, 9], [176, 2], [184, 9]], '#32200f'); reloj(x, 176, 15, 4, '#4a2e18', 4, 20); rect(x, 175, 22, 1, 8, '#2a2a30'); rect(x, 174, 30, 3, 3, '#c8a040');
  // cartel WE BUY GOLD y licencia
  rect(x, 4, 4, 48, 12, '#1a1a1a'); rect(x, 5, 5, 46, 10, GOLD); ctext(x, 'WE BUY GOLD', 5, 46, 7, '#1a1a1a');
  rect(x, 10, 22, 30, 20, '#5a3a22'); rect(x, 12, 24, 26, 16, '#f4ecd4'); ctext(x, 'LICENSE', 12, 26, 25, '#3a2a1a');
  for (let k = 0; k < 3; k++) rect(x, 15, 32 + k * 2, 20, 1, '#8a7a6a'); rect(x, 30, 36, 5, 3, '#c8283c');
  // cortina de la trastienda (derecha)
  const cx = W - 36; rect(x, cx - 1, 4, 34, H - 25, WOOD_DK);
  for (let i = 0; i < 32; i++) rect(x, cx + i, 5, 1, H - 27, i % 4 < 2 ? '#7a2a2a' : '#5a1e1e');
  rect(x, cx + 1, 20, 30, 7, '#f4ecd4'); ctext(x, 'PRIVADO', cx + 1, 30, 21, '#8a1a1a');
}

// ---------------------------------------------------------------- objetos
export const PAWN_PAINTERS = {
  // Vitrina-mostrador (por casillas): madera abajo, cristal arriba con lo que haya dentro (p.v)
  vitrinaPawn(o, p) {
    const { x, ex, P } = o, v = p.v;
    box(x, P, 0, 0.25, 1, 0.8, 0, 12, shade(WOOD, 0.1), WOOD, shade(WOOD, -0.3));
    face(o, 0, 1, 0.8, 0, 12, (f, fe, w, h) => { rect(f, 0, 0, w, h, WOOD); rect(f, 0, 0, w, 1, shade(WOOD, 0.25)); rect(f, 2, 3, w - 4, h - 6, shade(WOOD, -0.15)); rect(f, 0, h - 2, w, 2, WOOD_DK); });
    // la urna de cristal
    top(o, 0, 1, 0.25, 0.8, 12, '#3a2a22'); // fondo de terciopelo
    const [fx, fy] = P(0, 0.8, 24);
    if (v === 'relojes') for (let k = 0; k < 4; k++) { const [a, b] = P(0.15 + k * 0.2, 0.5, 12); rect(x, a, b - 2, 3, 3, k % 2 ? '#c8c8d0' : GOLD); rect(x, a + 1, b - 1, 1, 1, '#1a1a24'); rect(x, a + 1, b + 1, 1, 2, '#4a2e18'); }
    if (v === 'anillos') for (let k = 0; k < 6; k++) { const [a, b] = P(0.15 + (k % 3) * 0.28, 0.4 + Math.floor(k / 3) * 0.25, 12); rect(x, a, b - 1, 2, 2, k === 4 ? '#c8c8d0' : GOLD); if (k % 2) { rect(x, a, b - 2, 1, 1, '#e8f0ff'); rect(ex, a, b - 2, 1, 1, '#a0c0ff'); } }
    if (v === 'medallas') for (let k = 0; k < 3; k++) { const [a, b] = P(0.2 + k * 0.28, 0.5, 12); rect(x, a, b - 4, 2, 3, ['#c8283c', '#3a6ab0', '#e8e0c8'][k]); rect(x, a - 1, b - 1, 4, 3, k === 1 ? '#c8c8d0' : GOLD); }
    if (v !== 'caja' && v !== 'libro') {
      box(x, P, 0.02, 0.27, 0.98, 0.78, 12, 24, 'rgba(200,230,240,0.12)', 'rgba(168,200,208,0.18)', 'rgba(120,150,160,0.25)');
      rect(x, fx + 1, fy + 1, 1, 9, 'rgba(255,255,255,0.45)'); rect(x, fx + 3, fy + 2, 1, 5, 'rgba(255,255,255,0.3)');
      const [ta, tb] = P(0, 0.25, 24), [tc] = P(1, 0.25, 24); rect(x, ta, tb, tc - ta, 1, shade(GLASS, 0.3));
      const [ba, bb] = P(0, 0.8, 24), [bc] = P(1, 0.8, 24); rect(x, ba, bb, bc - ba, 1, shade(GLASS, 0.2));
    } else {
      top(o, 0, 1, 0.25, 0.8, 13, shade(WOOD, 0.2));
      if (v === 'caja') { box(x, P, 0.2, 0.3, 0.8, 0.65, 13, 21, '#8a8a94', '#6a6a74', '#4a4a54'); box(x, P, 0.25, 0.32, 0.75, 0.45, 21, 25, '#2a2a30', '#202026', '#18181c'); const [a, b] = P(0.3, 0.45, 24); rect(x, a, b, 6, 1, '#3a9a4a'); rect(ex, a, b, 6, 1, '#6aff8a'); }
      if (v === 'libro') { const [a, b] = P(0.15, 0.6, 13); poly(x, [[a, b], [a + 13, b], [a + 14, b - 4], [a + 1, b - 4]], '#f4f0e4'); rect(x, a + 7, b - 4, 1, 4, '#a8a090'); for (let k = 0; k < 3; k++) { rect(x, a + 2, b - 3 + k, 4, 1, '#5a5a6a'); rect(x, a + 9, b - 3 + k, 3, 1, '#5a5a6a'); } const [c, d] = P(0.75, 0.4, 13); rect(x, c, d - 4, 3, 4, '#c8a040'); rect(x, c + 1, d - 6, 1, 2, '#2a2a30'); }
    }
    if (p.end === 'L') box(x, P, -0.05, 0.22, 0.05, 0.82, 0, 24, WOOD_DK, WOOD_DK, WOOD_DK);
    if (p.end === 'R') box(x, P, 0.95, 0.22, 1.05, 0.82, 0, 24, WOOD_DK, WOOD_DK, WOOD_DK);
  },
  // Estantería de trastos (2 casillas): p.v = 'casa' (tele, máquina de escribir, tostadora, lámpara) o 'ocio' (trofeos, cámaras, discos)
  estantePawn(o, p) {
    const { x, P } = o, c = '#6a5a4a';
    box(x, P, 0.05, 0.2, 1.95, 0.8, 0, 56, shade(c, 0.1), c, shade(c, -0.35));
    face(o, 0.05, 1.95, 0.8, 0, 56, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#2a221c');
      for (let s = 0; s < 3; s++) rect(f, 0, 17 + s * 18, w, 2, '#4a3a2a');
      const r = rng(p.seed || 3);
      if (p.v === 'casa') {
        rect(f, 2, 5, 11, 12, '#4a4a50'); rect(f, 3, 6, 7, 8, '#1a2028'); rect(f, 11, 7, 1, 1, '#c8c0a8');          // tele pequeña
        rect(f, 15, 9, 10, 8, '#2a3a2a'); rect(f, 16, 7, 8, 3, '#1a1a1a'); for (let i = 0; i < 4; i++) rect(f, 16 + i * 2, 13, 1, 1, '#c8c8c8'); // máquina de escribir
        rect(f, 2, 26, 9, 9, '#c8c8d0'); rect(f, 3, 25, 3, 1, '#2a2a2a'); rect(f, 7, 25, 3, 1, '#2a2a2a');      // tostadora
        rect(f, 17, 22, 6, 4, '#d8b060'); rect(f, 19, 26, 2, 7, '#8a6a3a'); rect(f, 17, 33, 6, 2, '#8a6a3a');    // lámpara
        rect(f, 3, 42, 22, 11, '#7a5a3a'); rect(f, 5, 44, 8, 7, '#3a2a1a'); for (let j = 44; j < 51; j += 2) rect(f, 15, j, 8, 1, '#3a2a1a'); // radio-tocadiscos
      } else {
        for (let k = 0; k < 3; k++) { const X = 2 + k * 9; rect(f, X + 1, 13, 5, 4, '#3a2a1a'); rect(f, X + 2, 7, 3, 6, GOLD); rect(f, X + 1, 5, 5, 3, GOLD); } // trofeos
        rect(f, 2, 27, 9, 7, '#2a2a2a'); rect(f, 4, 28, 4, 4, '#5a6a8a'); rect(f, 3, 26, 3, 1, '#2a2a2a');                       // cámara
        rect(f, 14, 24, 10, 10, '#1a1a1a'); rect(f, 18, 28, 2, 2, '#c8283c');                                                    // Super 8
        rect(f, 19, 22, 4, 2, '#2a2a2a');
        for (let k = 0; k < 9; k++) rect(f, 2 + k * 3, 39, 2, 14, ['#c8283c', '#2a4a8a', '#e8c040', '#1a1a1a', '#3a8a4a'][Math.floor(r() * 5)]); // discos
      }
    });
  },
  // Pedestal con la cajita de música de 1962 bajo una campana de cristal (de espaldas al escaparate)
  pedestalCajita(o) {
    const { x, ex, P } = o;
    box(x, P, 0.1, 0.3, 0.9, 0.75, 0, 16, '#e8dcc8', '#c8b8a0', '#a89880');
    face(o, 0.1, 0.9, 0.75, 0, 16, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#c8b8a0'); rect(f, 0, 0, w, 2, '#e8dcc8'); rect(f, 0, 5, w, 7, '#f4ecd4'); ctext(f, '62', 0, w, 6, '#8a1a1a'); });
    // cajita abierta: caja rosa, tapa levantada con espejo, bailarina
    box(x, P, 0.33, 0.4, 0.67, 0.65, 16, 21, '#e8a8b8', '#c88898', '#a86878');
    { const [a, b] = P(0.33, 0.4, 21); rect(x, a, b - 6, 6, 6, '#c88898'); rect(x, a + 1, b - 5, 4, 4, '#c8d8e8'); rect(ex, a + 1, b - 5, 4, 4, 'rgba(200,220,255,0.25)'); }
    { const [a, b] = P(0.55, 0.52, 21); rect(x, a, b - 5, 1, 2, '#f4ecd4'); rect(x, a - 1, b - 3, 3, 1, '#f4c8d8'); rect(x, a, b - 6, 1, 1, '#2a1a10'); rect(x, a, b - 2, 1, 2, '#f4ecd4'); }
    // campana de cristal
    const [ca, cb] = P(0.3, 0.55, 30), [cc] = P(0.7, 0.55, 30);
    rect(x, ca, cb, cc - ca, 1, 'rgba(220,240,255,0.5)'); for (let k = 0; k < 9; k++) { rect(x, ca, cb + k, 1, 1, 'rgba(220,240,255,0.35)'); rect(x, cc - 1, cb + k, 1, 1, 'rgba(220,240,255,0.35)'); }
    rect(x, ca + 1, cb + 1, 1, 4, 'rgba(255,255,255,0.6)');
  },
  // Baúl de viaje con etiquetas
  baulPawn(o) {
    const { x, P } = o, c = '#4a5a3a';
    box(x, P, 0.1, 0.3, 0.9, 0.8, 0, 14, shade(c, 0.15), c, shade(c, -0.35));
    face(o, 0.1, 0.9, 0.8, 0, 14, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); rect(f, 0, 4, w, 1, '#2a2a20'); rect(f, 2, 0, 1, h, '#8a7040'); rect(f, w - 3, 0, 1, h, '#8a7040'); rect(f, Math.round(w / 2) - 1, 3, 3, 3, GOLD); rect(f, 4, 7, 4, 3, '#e8dcc8'); rect(f, 8, 8, 3, 3, '#c8a8a0'); });
    top(o, 0.1, 0.9, 0.3, 0.8, 14, shade(c, 0.1));
  },
};
