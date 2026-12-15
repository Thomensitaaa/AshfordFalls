// ===== Interior del Juzgado del Condado (Plaza del Condado) =====
// Vestíbulo de mármol con la escalinata, el Registro del Condado y la sala del tribunal (casa de muñecas, a la derecha).
// Pintores de objetos (se mezclan en PAINTERS de art/props.js), pared del fondo y suelo.
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW, mixHex } from '../util.js';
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
const WAL = '#5a3420', WAL_DK = '#341c10', WAL_HI = '#7a4a30';      // nogal
const MARB = '#e4ddd0', MARB_DK = '#b8b0a0', VEIN = '#c8c0b4';

const JUZ = {
  // Banco corrido de nogal (end L/R): en el vestíbulo y como bancada del público en la sala
  bancoNogal(o, p) {
    const { x, P } = o;
    for (const a of (p.end === 'L' ? [0.06] : p.end === 'R' ? [0.94] : [])) face(o, a - 0.06, a + 0.06, 0.85, 0, 26, (f, fe, w, h) => { rect(f, 0, 0, w, h, WAL_DK); rect(f, 0, 0, w, 2, WAL_HI); });
    top(o, 0, 1, 0.45, 0.85, 11, WAL_HI); face(o, 0, 1, 0.85, 8, 11, (f, fe, w, h) => { rect(f, 0, 0, w, h, WAL); rect(f, 0, h - 1, w, 1, WAL_DK); });
    face(o, 0, 1, 0.45, 11, 26, (f, fe, w, h) => { rect(f, 0, 0, w, h, WAL); rect(f, 0, 0, w, 2, WAL_HI); rect(f, 1, 4, w - 2, h - 7, shade(WAL, 0.06)); rect(f, 1, h - 3, w - 2, 1, WAL_DK); });
    face(o, 0, 1, 0.85, 0, 8, (f, fe, w, h) => rect(f, 0, 0, w, h, shade(WAL, -0.45)));
  },
  // Columna de mármol con basa y capitel (se transparenta si pasas por detrás)
  columna(o) {
    const { x, P } = o;
    box(x, P, 0.15, 0.25, 0.85, 0.85, 0, 6, '#efe8dc', MARB_DK, '#9a9284');
    face(o, 0.25, 0.75, 0.62, 6, 78, (f, fe, w, h) => {
      for (let i = 0; i < w; i++) rect(f, i, 0, 1, h, i < 2 ? '#f4eee4' : i > w - 3 ? MARB_DK : (i % 3 === 0 ? VEIN : MARB));
      for (let k = 0; k < 6; k++) { const yy = hash2(k, 3, 7) * h; rect(f, 2 + (k % 4), yy, 1, 4, '#bcb4a6'); }
    });
    box(x, P, 0.12, 0.25, 0.88, 0.85, 78, 84, '#f4eee4', MARB, MARB_DK);
  },
  // Mostrador del Registro del Condado con ventanilla (v = win | solid | end)
  mostradorRegistro(o, p) {
    const { x, P } = o;
    box(x, P, 0, 0.3, 1, 0.9, 0, 20, shade(WAL, 0.2), WAL, shade(WAL, -0.3));
    face(o, 0, 1, 0.9, 0, 20, (f, fe, w, h) => { rect(f, 0, 0, w, h, WAL); rect(f, 0, 0, w, 2, WAL_HI); rect(f, 2, 4, w - 4, h - 8, shade(WAL, 0.08)); rect(f, 2, 4, w - 4, 1, WAL_HI); rect(f, 0, h - 2, w, 2, WAL_DK); });
    top(o, -0.03, 1.03, 0.25, 0.95, 20, MARB); face(o, -0.03, 1.03, 0.95, 18, 20, (f, fe, w, h) => { rect(f, 0, 0, w, h, MARB_DK); rect(f, 0, 0, w, 1, '#f4eee4'); });
    if (p.v === 'end') return;
    face(o, 0, 1, 0.45, 20, 50, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, GOLD_DK); rect(f, 0, 0, w, 1, GOLD_HI);
      if (p.v === 'win') {
        f.clearRect(2, 3, w - 4, h - 3);
        rect(f, 2, 3, w - 4, 6, '#1a1a1a'); ctext(f, String(p.n || 1), 2, w - 4, 4, GOLD_HI);
        for (let i = 3; i < w - 2; i += 3) rect(f, i, 10, 1, 8, GOLD);
        rect(f, 2, 18, w - 4, 1, GOLD_DK);
      } else { rect(f, 2, 3, w - 4, h - 3, '#a8b8b0'); for (let j = 4; j < h; j += 2) for (let i = 2 + (j % 4 ? 1 : 0); i < w - 2; i += 3) rect(f, i, j, 1, 1, '#c0d0c8'); }
    });
    if (p.sello) { const [sx, sy] = P(0.3, 0.7, 20); rect(x, sx, sy - 4, 3, 4, '#2a2a30'); rect(x, sx - 1, sy, 5, 1, '#c8283c'); const [bx, by] = P(0.55, 0.7, 20); rect(x, bx, by - 1, 8, 2, '#f4efe0'); rect(x, bx + 1, by - 1, 5, 1, '#8a8a8a'); }
  },
  // Vitrina de la historia del condado: escrituras del pueblo viejo y la ley de 1932
  vitrinaHist(o) {
    const { x, ex, P } = o;
    box(x, P, 0.05, 0.3, 0.95, 0.85, 0, 18, shade(WAL, 0.2), WAL, shade(WAL, -0.3));
    face(o, 0.05, 0.95, 0.85, 0, 18, (f, fe, w, h) => { rect(f, 0, 0, w, h, WAL); rect(f, 1, 2, w - 2, h - 4, shade(WAL, 0.08)); rect(f, Math.floor(w / 2) - 1, 7, 2, 2, GOLD); });
    box(x, P, 0.05, 0.3, 0.95, 0.85, 18, 32, 'rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0)');
    top(o, 0.07, 0.93, 0.32, 0.83, 19, '#7a2a2a');                                   // terciopelo
    const docs = [[0.15, 0.55, '#e8dcb8'], [0.45, 0.5, '#f0e8cc'], [0.68, 0.62, '#e0d4b0']];
    for (const [a, b, c] of docs) { const [dx, dy] = P(a, b, 19); rect(x, dx, dy - 2, 5, 3, c); rect(x, dx + 1, dy - 2, 3, 1, '#8a7a5a'); }
    const [sx, sy] = P(0.82, 0.5, 19); rect(x, sx, sy - 1, 2, 2, '#c8283c');           // lacre
    face(o, 0.05, 0.95, 0.85, 18, 32, (f, fe, w, h) => { rect(f, 0, 0, w, 1, GOLD); rect(f, 0, 0, 1, h, GOLD_DK); rect(f, w - 1, 0, 1, h, GOLD_DK); rect(f, 2, 2, 1, h - 4, '#ffffff'); rect(f, 4, 2, 1, 4, '#ffffff'); });
    top(o, 0.05, 0.95, 0.3, 0.85, 32, 'rgba(220,235,240,0.0)');
    const [lx, ly] = P(0.05, 0.3, 32), [rx] = P(0.95, 0.3, 32); rect(x, lx, ly, rx - lx, 1, GOLD);
    rect(ex, lx + 2, ly + 6, rx - lx - 4, 1, 'rgba(255,240,200,0.4)');
  },
  // Directorio de letras blancas sobre fieltro negro, en atril
  directorio(o) {
    const { x, P } = o;
    const [bx, by] = P(0.5, 0.6, 0); rect(x, bx - 5, by - 2, 10, 2, '#2a2a2a'); rect(x, bx - 1, by - 22, 2, 20, '#3a3a3a');
    face(o, 0.0, 1.0, 0.55, 22, 52, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, GOLD_DK); rect(f, 1, 1, w - 2, h - 2, '#1a1a1a');
      for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) if (hash2(i, j, 5) > 0.35) rect(f, 2 + i, 3 + j * 4, 1, 1, '#e8e8e8');
      for (let j = 0; j < 6; j++) rect(f, w - 4, 3 + j * 4, 2, 1, '#e8e8e8');
    });
  },
  // Arco detector de metales (de 1986: grande, beige y con una lucecita)
  detector(o) {
    const { x, ex, P } = o; const c = '#c8bca0';
    for (const a of [0.05, 0.95]) face(o, a - 0.07, a + 0.07, 0.55, 0, 52, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); rect(f, 0, 0, 1, h, shade(c, 0.2)); rect(f, w - 1, 0, 1, h, shade(c, -0.3)); });
    face(o, -0.02, 1.02, 0.55, 52, 58, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 1, shade(c, 0.25)); rect(f, w / 2 - 1, 2, 2, 2, '#2a8a2a'); rect(fe, w / 2 - 1, 2, 2, 2, '#60ff60'); });
  },
  // Estrado del juez: frente de nogal con el sello, alto
  estrado(o, p) {
    const { x, P } = o;
    box(x, P, 0, 0.2, 1, 0.9, 0, 34, shade(WAL, 0.2), WAL, shade(WAL, -0.3));
    face(o, 0, 1, 0.9, 0, 34, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, WAL); rect(f, 0, 0, w, 3, WAL_HI); rect(f, 0, h - 3, w, 3, WAL_DK);
      rect(f, 2, 6, w - 4, h - 12, shade(WAL, 0.07)); rect(f, 2, 6, w - 4, 1, WAL_HI); rect(f, w - 3, 6, 1, h - 12, WAL_DK);
      if (p.sello) { for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = i * i + j * j; if (d <= 25) rect(f, w / 2 + i, 16 + j, 1, 1, d > 17 ? GOLD_DK : GOLD); } rect(f, w / 2 - 1, 14, 2, 4, GOLD_DK); }
    });
    top(o, -0.02, 1.02, 0.15, 0.95, 34, '#3a2a1a');
    if (p.mazo) { const [mx, my] = P(0.5, 0.5, 34); rect(x, mx - 3, my - 3, 5, 3, WAL_HI); rect(x, mx + 2, my - 2, 5, 1, WAL); rect(x, mx - 3, my, 7, 1, WAL_DK); }
    if (p.lampara) { const [lx, ly] = P(0.3, 0.5, 34); rect(x, lx, ly - 7, 1, 7, GOLD); rect(x, lx - 3, ly - 10, 7, 3, '#1f6a3a'); rect(o.ex, lx - 3, ly - 10, 7, 3, '#4ac87a'); }
  },
  // Sillón alto del juez (de cuero)
  sillonJuez(o) {
    const { x, P } = o; const c = '#4a1a14';
    box(x, P, 0.2, 0.3, 0.8, 0.75, 0, 40, shade(c, 0.2), c, shade(c, -0.3));
    face(o, 0.2, 0.8, 0.75, 0, 40, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); for (let j = 3; j < h - 6; j += 5) for (let i = 2; i < w - 1; i += 4) rect(f, i, j, 1, 1, GOLD_DK); rect(f, 0, 0, w, 2, shade(c, 0.25)); });
  },
  // Estrado de testigos: cajón con barandilla
  testigos(o) {
    const { x, P } = o;
    box(x, P, 0.05, 0.25, 0.95, 0.85, 0, 24, shade(WAL, 0.2), WAL, shade(WAL, -0.3));
    face(o, 0.05, 0.95, 0.85, 0, 24, (f, fe, w, h) => { rect(f, 0, 0, w, h, WAL); rect(f, 0, 0, w, 2, WAL_HI); for (let i = 2; i < w - 1; i += 3) rect(f, i, 4, 1, h - 7, WAL_DK); });
    const [mx, my] = P(0.5, 0.4, 24); rect(x, mx, my - 8, 1, 8, '#9aa0a8'); rect(x, mx - 1, my - 11, 3, 3, '#2a2a2a');
  },
};

// Pared del fondo: mármol, escalinata a la izquierda, Registro, retratos, puerta de la torre y la sala del tribunal
export function paintJuzBack(x, ex, W, H) {
  // mármol con vetas y zócalo oscuro
  rect(x, 0, 0, W, H, MARB);
  const r = rng(91);
  for (let k = 0; k < 70; k++) { let vx = r() * W, vy = r() * H; for (let s = 0; s < 18; s++) { rect(x, vx, vy, 1, 1, VEIN); vx += r() * 2 - 0.6; vy += r() * 1.6; } }
  for (let i = 0; i < W; i += 32) rect(x, i, 0, 1, H, '#d4ccbe');
  rect(x, 0, 0, W, 6, '#f4eee4'); rect(x, 0, 6, W, 1, MARB_DK); for (let i = 0; i < W; i += 8) rect(x, i + 2, 2, 4, 3, '#e4ddd0');
  const zb = H - 14; rect(x, 0, zb, W, 14, '#4a4440'); rect(x, 0, zb, W, 1, '#7a7470'); rect(x, 0, H - 3, W, 3, '#2a2420');
  // escalinata que sube a la izquierda (x 0..4): peldaños, barandilla de latón y cartel
  for (let s = 0; s < 12; s++) { const y = zb - s * 5, x0 = 4 + s * 4; rect(x, x0, y - 5, 64 - s * 4, 5, s % 2 ? '#d8d0c2' : '#cec6b8'); rect(x, x0, y - 5, 64 - s * 4, 1, '#f4eee4'); }
  for (let s = 0; s < 12; s++) rect(x, 6 + s * 4, zb - s * 5 - 16, 1, 12, GOLD_DK);
  for (let k = 0; k < 50; k++) rect(x, 6 + k, zb - 16 - Math.round(k * 1.25), 2, 1, GOLD);
  rect(x, 18, 22, 44, 8, '#1a1a1a'); ctext(x, 'PLANTA 2', 18, 44, 23, GOLD_HI);
  rect(x, 66, zb - 70, 4, 70, '#cec6b8'); // canto del rellano
  // Registro del Condado (x 5..8): letrero y estantes de libros de registro tras el mostrador
  rect(x, 82, 10, 62, 9, '#1a1a1a'); rect(x, 82, 10, 62, 1, GOLD); ctext(x, 'REGISTRO', 82, 62, 12, GOLD_HI); ctext(ex, 'REGISTRO', 82, 62, 12, '#806a30');
  rect(x, 84, 22, 58, zb - 24, WAL_DK);
  for (let y = 32; y < zb; y += 11) {
    for (let i = 86; i < 140; i += 4) { const c = ['#5a2a1a', '#2a3a2a', '#3a2a1a', '#6a4a2a'][Math.floor(hash2(i, y, 3) * 4)]; rect(x, i, y - 9, 3, 9, c); rect(x, i, y - 7, 3, 1, GOLD_DK); }
    rect(x, 84, y, 58, 2, WAL); rect(x, 84, y, 58, 1, WAL_HI);
  }
  // sello del condado entre dos retratos de jueces
  const portrait = (X, Y, seed) => {
    rect(x, X - 2, Y - 2, 20, 26, GOLD_DK); rect(x, X - 1, Y - 1, 18, 24, GOLD); rect(x, X, Y, 16, 22, '#2a2420');
    rect(x, X + 4, Y + 13, 8, 9, '#141414'); rect(x, X + 7, Y + 13, 2, 3, '#e8e0d0');
    const sk = seed % 2 ? '#d8b090' : '#c89878'; rect(x, X + 5, Y + 5, 6, 7, sk); rect(x, X + 5, Y + 4, 6, 2, seed % 2 ? '#c8c8c8' : '#3a2a1a'); rect(x, X + 6, Y + 8, 1, 1, '#2a2a2a'); rect(x, X + 9, Y + 8, 1, 1, '#2a2a2a');
  };
  portrait(146, 14, 1); portrait(186, 14, 2);
  for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const d = i * i + j * j; if (d <= 81) rect(x, 174 + i, 25 + j, 1, 1, d > 64 ? GOLD_DK : d > 49 ? GOLD : '#2a4a6a'); }
  for (let k = 0; k < 5; k++) rect(x, 170 + k * 2, 28 - (k % 2) * 2, 1, 5, '#7aa8d0');   // agua en el sello
  rect(x, 169, 21, 10, 2, '#e8e0d0');                                                      // la presa
  rect(x, 152, 44, 44, 8, '#1a1a1a'); ctext(x, 'CONDADO', 152, 44, 45, GOLD_HI);
  // puerta de la torre del reloj (x 13..13.9)
  const dx = 211;
  rect(x, dx - 2, zb - 46, 18, 46, WAL_DK); rect(x, dx, zb - 44, 14, 44, WAL); rect(x, dx + 2, zb - 42, 10, 18, shade(WAL, 0.08)); rect(x, dx + 2, zb - 22, 10, 18, shade(WAL, 0.08)); rect(x, dx + 11, zb - 22, 2, 2, GOLD);
  rect(x, dx - 4, zb - 54, 22, 7, '#1a1a1a'); ctext(x, 'TORRE', dx - 4, 22, zb - 53, GOLD_HI);
  // ---- sala del tribunal (x 15..22): friso de nogal, sello grande, banderas pintadas y el reloj parado
  const sx0 = 240;
  rect(x, sx0, 6, W - sx0, zb - 6, '#d8ccb4');
  for (let i = sx0; i < W; i += 14) rect(x, i, 6, 1, zb - 6, '#ccc0a8');
  rect(x, sx0, zb - 30, W - sx0, 30, WAL); rect(x, sx0, zb - 31, W - sx0, 2, WAL_DK); for (let i = sx0 + 2; i < W; i += 16) { rect(x, i, zb - 26, 12, 22, shade(WAL, 0.08)); rect(x, i, zb - 26, 12, 1, WAL_HI); }
  const cx = 296;
  for (let j = -11; j <= 11; j++) for (let i = -11; i <= 11; i++) { const d = i * i + j * j; if (d <= 121) rect(x, cx + i, 26 + j, 1, 1, d > 100 ? GOLD_DK : d > 81 ? GOLD : '#2a4a6a'); }
  for (let k = 0; k < 7; k++) rect(x, cx - 6 + k * 2, 28 - (k % 2) * 2, 1, 6, '#7aa8d0');
  rect(x, cx - 6, 21, 13, 3, '#e8e0d0');
  rect(x, cx - 26, 40, 52, 8, '#1a1a1a'); ctext(x, 'JUSTICIA', cx - 26, 52, 41, GOLD_HI); ctext(ex, 'JUSTICIA', cx - 26, 52, 41, '#806a30');
  // reloj de la sala: parado a las 3:33
  const kx = 336, ky = 18;
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = i * i + j * j; if (d <= 36) rect(x, kx + i, ky + j, 1, 1, d > 26 ? WAL_DK : '#f4efe0'); }
  rect(x, kx + 1, ky - 1, 1, 1, '#222'); rect(x, kx + 2, ky - 1, 1, 1, '#222'); rect(x, kx + 3, ky, 1, 1, '#222');  // horas: las 3
  rect(x, kx, ky, 1, 1, '#222'); rect(x, kx + 1, ky + 1, 1, 1, '#222'); rect(x, kx + 1, ky + 2, 1, 1, '#222'); rect(x, kx + 2, ky + 3, 1, 1, '#222'); rect(x, kx + 2, ky + 4, 1, 1, '#222'); // minutos: 33
}

// Suelo: damero de mármol blanco y verde oscuro
export function sueloJuzgado(t, fx, fy, px, py, n) {
  if (t !== 'marmol') return null;
  const ck = ((Math.floor(px / 16) + Math.floor(py / 6)) & 1);
  let c = ck ? [214, 206, 192] : [60, 84, 72];
  const v = hash2(px >> 1, py, ck ? 61 : 63); if (v > 0.93) c = c.map(q => q + (ck ? -26 : 22));
  if (((px % 16) + 16) % 16 === 0 || ((py % 6) + 6) % 6 === 0) c = [176, 168, 154];
  return c.map(q => q + n * 6);
}

export const JUZGADO_PAINTERS = JUZ;
