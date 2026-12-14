// ===== Calle Mayor: coches de los 80, huecos entre edificios (callejón, bocacalle, plaza) y extras de fachada =====
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW, mixHex } from '../util.js';

const GLASS = '#2b3c58', GLASS_HI = '#6f86a8', TIRE = '#16161a', CHROME = '#c8ccd4', CHROME_DK = '#7a7e88';

// ---------------------------------------------------------------- COCHES (vista lateral, 3 tiles)
// Perfil a 48×22 px (morro hacia +x). y = 22 es el suelo.
const MODELS = {
  sedan: {
    lower: [[1, 10], [46, 10], [47, 11], [47, 17], [1, 17], [0, 15], [0, 11]],
    cabin: [[12, 10], [16, 4], [17, 3], [31, 3], [33, 4], [38, 10]],
    glass: [[[15, 9], [18, 5], [23, 5], [23, 9]], [[26, 5], [31, 5], [35, 9], [26, 9]]],
    doors: [24, 34], wheels: [9, 38], roof: [17, 31, 19], hood: [38, 47, 12], trunk: [1, 12, 12],
  },
  wagon: {
    lower: [[1, 10], [46, 10], [47, 11], [47, 17], [1, 17], [0, 15], [0, 11]],
    cabin: [[2, 10], [2, 4], [3, 3], [31, 3], [33, 4], [38, 10]],
    glass: [[[3, 9], [3, 5], [12, 5], [12, 9]], [[14, 5], [23, 5], [23, 9], [14, 9]], [[26, 5], [31, 5], [35, 9], [26, 9]]],
    doors: [24, 34], wheels: [9, 38], roof: [3, 31, 19], hood: [38, 47, 12], trunk: null, rack: true,
  },
  pickup: {
    lower: [[1, 9], [21, 9], [21, 10], [46, 10], [47, 11], [47, 17], [1, 17], [0, 15], [0, 10]],
    cabin: [[21, 10], [22, 4], [23, 3], [31, 3], [33, 4], [38, 10]],
    glass: [[[24, 5], [31, 5], [35, 9], [24, 9]]],
    doors: [34], wheels: [9, 38], roof: [23, 31, 19], hood: [38, 47, 12], trunk: null, bed: [1, 21],
  },
  van: {
    lower: [[1, 3], [2, 2], [35, 2], [38, 4], [43, 8], [46, 9], [47, 11], [47, 17], [1, 17], [0, 15], [0, 4]],
    cabin: null,
    glass: [[[4, 4], [14, 4], [14, 8], [4, 8]], [[17, 4], [30, 4], [30, 8], [17, 8]], [[33, 4], [36, 4], [41, 8], [33, 8]]],
    doors: [16, 32], wheels: [9, 38], roof: [2, 35, 20], hood: [42, 47, 13], trunk: null, stripe: 12,
  },
  hatch: {
    lower: [[4, 10], [43, 10], [44, 11], [44, 17], [4, 17], [3, 15], [3, 11]],
    cabin: [[4, 10], [6, 4], [8, 3], [27, 3], [29, 4], [34, 10]],
    glass: [[[7, 9], [9, 5], [17, 5], [17, 9]], [[20, 5], [27, 5], [31, 9], [20, 9]]],
    doors: [19, 30], wheels: [11, 36], roof: [8, 27, 19], hood: [34, 44, 12], trunk: null,
  },
  muscle: {
    lower: [[1, 11], [44, 11], [47, 12], [47, 17], [1, 17], [0, 15], [0, 12]],
    cabin: [[14, 11], [19, 6], [20, 5], [29, 5], [31, 6], [36, 11]],
    glass: [[[18, 10], [21, 7], [25, 7], [25, 10]], [[27, 7], [29, 7], [33, 10], [27, 10]]],
    doors: [26, 35], wheels: [9, 39], roof: [20, 29, 17], hood: [36, 47, 11], trunk: [1, 14, 11], spoiler: true, stripeHood: true,
  },
};
MODELS.police = { ...MODELS.sedan, police: true };
MODELS.taxi = { ...MODELS.sedan, taxi: true };

function wheel(x, cx, cy, far) {
  for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) {
    const d = i * i + j * j; if (d > 12) continue;
    let c = TIRE;
    if (!far) { if (d <= 4) c = d <= 1 ? '#5a5e66' : '#9ca0aa'; else if (d <= 6) c = '#2c2c32'; if (d <= 4 && i < 0 && j < 0) c = CHROME; }
    rect(x, cx + i, cy + j, 1, 1, c);
  }
}

export function paintCar(o, p) {
  const { x, ex, P } = o;
  const M = MODELS[p.model] || (p.wagon ? MODELS.wagon : MODELS.sedan);
  let col = p.color || '#3a6ab0';
  if (M.police) col = '#1c1f2a';
  if (M.taxi) col = '#e8b820';
  const hi = shade(col, 0.22), dk = shade(col, -0.32), dk2 = shade(col, -0.5);
  const PW = 48, PH = 22;
  // superficies de arriba (se ven unos píxeles por la proyección)
  const top = (a0, a1, z, c) => poly(x, [P(a0 / 16, 0.55, z), P(a1 / 16, 0.55, z), P(a1 / 16, 0.9, z), P(a0 / 16, 0.9, z)], c);
  if (M.trunk) top(M.trunk[0], M.trunk[1], M.trunk[2], shade(col, 0.1));
  if (M.hood) top(M.hood[0], M.hood[1], M.hood[2], shade(col, 0.1));
  if (M.bed) { top(M.bed[0], M.bed[1], 13, dk); top(M.bed[0] + 1, M.bed[1] - 1, 13, '#3a3026'); }
  if (M.roof) top(M.roof[0], M.roof[1], M.roof[2], hi);
  // ruedas del otro lado
  const [fx0, fy0] = P(0, 0.2, 0);
  for (const w of M.wheels) wheel(x, fx0 + w, fy0 - 5, true);
  // perfil
  const [pc, px] = mkCanvas(PW, PH), [pe, pex] = mkCanvas(PW, PH);
  poly(px, M.lower, col);
  if (M.cabin) poly(px, M.cabin, col);
  // sombreado vertical: parte baja más oscura, filo de luz arriba
  const img = px.getImageData(0, 0, PW, PH), d = img.data;
  for (let y = 0; y < PH; y++) for (let i = 0; i < PW; i++) {
    const k = (y * PW + i) * 4; if (!d[k + 3]) continue;
    if (y >= 15) { d[k] *= 0.62; d[k + 1] *= 0.62; d[k + 2] *= 0.62; }
    else if (y >= 13) { d[k] *= 0.82; d[k + 1] *= 0.82; d[k + 2] *= 0.82; }
    const up = y === 0 || !d[k - PW * 4 + 3];
    if (up) { d[k] = d[k] + (255 - d[k]) * 0.35; d[k + 1] = d[k + 1] + (255 - d[k + 1]) * 0.35; d[k + 2] = d[k + 2] + (255 - d[k + 2]) * 0.35; }
  }
  px.putImageData(img, 0, 0);
  // policía: puertas blancas
  if (M.police) { rect(px, 14, 10, 24, 5, '#f0f0f0'); rect(px, 14, 15, 24, 1, '#c8c8c8'); rect(px, 27, 11, 3, 3, '#d8a020'); rect(px, 28, 10, 1, 5, '#d8a020'); rect(px, 26, 12, 5, 1, '#d8a020'); }
  if (M.taxi) { for (let i = 14; i < 38; i += 4) { rect(px, i, 12, 2, 1, '#111'); rect(px, i + 2, 13, 2, 1, '#111'); } }
  // cristales
  for (const g of M.glass) {
    poly(px, g, GLASS);
    const xs = g.map(q => q[0]), x0 = Math.min(...xs), x1 = Math.max(...xs);
    for (let k = 0; k < 3; k++) rect(px, x0 + 2 + k, 8 - k * 1.3, 1, 1, GLASS_HI);
    rect(px, x0 + 1, Math.min(...g.map(q => q[1])), x1 - x0 - 2, 1, '#3e5274');
  }
  // líneas de puerta y manillas
  for (const dx of M.doors) { rect(px, dx, M.cabin ? 10 : 9, 1, 6, dk2); rect(px, dx - 4, 11, 2, 1, CHROME); }
  // franja lateral / madera
  if (M.rack) {
    rect(px, 2, 11, 42, 4, '#7a4a26'); rect(px, 2, 11, 42, 1, '#d8b070'); rect(px, 2, 14, 42, 1, '#d8b070');
    for (let i = 6; i < 42; i += 9) rect(px, i, 12, 1, 2, '#5a3418');
    for (let i = 4; i < 30; i += 6) rect(px, i, 2, 3, 1, CHROME_DK);
  } else if (M.stripe) { rect(px, 1, M.stripe, 46, 1, '#f0e6d0'); rect(px, 1, M.stripe + 1, 46, 1, '#c8283c'); }
  else if (!M.police && !M.taxi) rect(px, 2, 13, 44, 1, shade(col, 0.35));
  if (M.stripeHood) { rect(px, 36, 11, 11, 1, '#f4e2a0'); rect(px, 1, 11, 13, 1, '#f4e2a0'); }
  // caja de la pickup
  if (M.bed) { rect(px, 2, 9, 18, 1, shade(col, 0.4)); rect(px, 4, 12, 13, 1, dk); }
  // spoiler
  if (M.spoiler) { rect(px, 0, 9, 6, 1, dk2); rect(px, 2, 10, 1, 1, dk2); }
  // paragolpes cromados, faros, pilotos
  const bx = M.lower[M.lower.length - 1][0] === 3 ? 3 : 0, fxE = Math.max(...M.lower.map(q => q[0]));
  rect(px, bx, 15, 3, 2, CHROME); rect(px, bx, 16, 3, 1, CHROME_DK);
  rect(px, fxE - 2, 15, 3, 2, CHROME); rect(px, fxE - 2, 16, 3, 1, CHROME_DK);
  const lightY = p.model === 'van' ? 11 : 11;
  rect(px, fxE - 1, lightY, 2, 2, '#f4f0c0'); rect(px, bx, lightY, 2, 2, '#c02020');
  if (p.lights !== false) { rect(pex, fxE - 1, lightY, 2, 2, '#fffbe0'); rect(pex, bx, lightY, 2, 2, '#ff3030'); }
  // pasos de rueda + ruedas
  for (const w of M.wheels) {
    for (let j = -5; j <= 0; j++) for (let i = -5; i <= 5; i++) if (i * i + j * j <= 20) rect(px, w + i, 18 + j, 1, 1, '#141218');
    wheel(px, w, 18, false);
  }
  // sombra bajo el chasis
  rect(px, 6, 17, 36, 1, 'rgba(10,8,14,0.6)');
  // barra de luces
  if (M.police) { rect(px, 21, 1, 8, 2, '#222'); rect(px, 22, 1, 3, 1, '#d02020'); rect(px, 25, 1, 3, 1, '#2050d0'); rect(pex, 22, 1, 3, 1, '#ff4040'); rect(pex, 25, 1, 3, 1, '#4080ff'); }
  if (M.taxi) { rect(px, 22, 0, 6, 3, '#f4e9c8'); rect(px, 23, 1, 4, 1, '#222'); rect(pex, 22, 0, 6, 3, '#fff3c0'); }
  // retrovisor
  if (M.cabin) rect(px, M.cabin[M.cabin.length - 1][0] - 3, 9, 2, 2, dk2);
  const [ax, ay] = P(0, 0.9, PH);
  x.drawImage(pc, ax, ay); ex.drawImage(pe, ax, ay);
}
export const CAR_MODELS = Object.keys(MODELS);

// ---------------------------------------------------------------- HUECOS ENTRE EDIFICIOS
// Se pintan sobre el plano de fachada (y = D) como una imagen con perspectiva falsa.
function bricks(x, X, Y, W, H, col, seed, sc = 1) {
  rect(x, X, Y, W, H, shade(col, 0.2));
  const bw = Math.max(3, Math.round(8 * sc)), bh = Math.max(2, Math.round(4 * sc));
  for (let r = 0; r * bh < H; r++) for (let b = -1; b * bw < W; b++) {
    const xx = X + b * bw + (r & 1 ? bw / 2 : 0), yy = Y + r * bh;
    const x0 = Math.max(X, xx), x1 = Math.min(X + W, xx + bw - 1);
    if (x1 > x0) rect(x, x0, yy, x1 - x0, Math.min(bh - 1, Y + H - yy), shade(col, (hash2(b, r, seed) - 0.5) * 0.2));
  }
}
function trap(x, pts, col) { poly(x, pts, col); }

export function paintGap(B, W, H, x, ex) {
  const r = rng(B.seed || 5);
  if (B.gap === 'alley') {
    const ins = Math.round(W * 0.3), top = Math.round(H * 0.18), bot = H - 10;
    // pared del fondo
    bricks(x, ins, top, W - ins * 2, bot - top, '#4a3040', 3, 0.55);
    rect(x, ins, top, W - ins * 2, 2, '#2a1c28');
    // paredes laterales en fuga
    trap(x, [[0, 0], [ins, top], [ins, bot], [0, H]], '#3a2634');
    trap(x, [[W, 0], [W - ins, top], [W - ins, bot], [W, H]], '#2e1e2a');
    for (let k = 0; k < 6; k++) { const t = k / 6, yy = t * top; rect(x, 0, Math.round(yy + (H - yy) * 0.25 * 0 + k * (H / 6)), Math.round(ins * (1 - t * 0.2)), 1, '#2a1a26'); }
    // suelo
    trap(x, [[0, H], [ins, bot], [W - ins, bot], [W, H]], '#3a3a44');
    // escalera de incendios
    for (let k = 0; k < 3; k++) { const yy = top + 8 + k * 16; rect(x, W - ins - 1, yy, 1, 12, '#1a1418'); rect(x, W - ins - 6, yy + 11, 7, 1, '#1a1418'); for (let s = 0; s < 4; s++) rect(x, W - ins - 5 + s, yy + 3 + s * 2, 1, 1, '#1a1418'); }
    // bombilla y charco de luz
    rect(x, Math.round(W / 2) - 1, top + 4, 3, 2, '#f4d890'); rect(ex, Math.round(W / 2) - 1, top + 4, 3, 2, '#ffe9a0');
    rect(ex, Math.round(W / 2) - 4, top + 6, 9, 1, 'rgba(255,220,150,0.35)');
    // puerta trasera y cubo
    rect(x, ins + 3, bot - 16, 7, 16, '#5a3a2a'); rect(x, ins + 4, bot - 15, 5, 1, '#7a5a3a');
    rect(x, W - ins - 12, bot - 8, 10, 8, '#2f5a3a'); rect(x, W - ins - 13, bot - 9, 12, 2, '#244a2e');
    // grafiti
    pixelText(x, 'MK', ins + 1, top + 30, '#8a4a8a');
    return;
  }
  if (B.gap === 'street') {
    const cx = W / 2, hz = Math.round(H * 0.45), bot = H;
    // cielo: transparente. Edificios lejanos y árboles
    for (let i = 0; i < W; i += 3) { const h = 8 + r() * 10; rect(x, i, hz - h, 3, h, mixHex('#6a7a8a', '#9aa8b4', r())); }
    // escuela al fondo
    const sw = Math.round(W * 0.6), sx = Math.round(cx - sw / 2);
    rect(x, sx, hz - 20, sw, 20, '#a85a48'); rect(x, sx, hz - 21, sw, 2, '#e8dcc0');
    for (let i = sx + 3; i < sx + sw - 3; i += 6) rect(x, i, hz - 16, 3, 4, '#2b3c58');
    rect(x, cx - 3, hz - 28, 6, 8, '#a85a48'); rect(x, cx - 4, hz - 29, 8, 2, '#e8dcc0'); rect(x, cx - 1, hz - 26, 2, 2, '#d8b040');
    for (const tx of [3, W - 6]) { for (let j = 0; j < 14; j++) rect(x, tx - 3 + Math.abs(j - 7) / 3, hz - 24 + j, 7 - Math.abs(j - 7) / 1.6, 1, j % 3 ? '#3f7a3a' : '#2c5e2c'); rect(x, tx, hz - 10, 1, 10, '#5a3a22'); }
    // acera y calzada en fuga
    trap(x, [[0, bot], [cx - 5, hz], [cx + 5, hz], [W, bot]], '#c8c0b0');
    trap(x, [[8, bot], [cx - 3, hz], [cx + 3, hz], [W - 8, bot]], '#4a4a54');
    for (let t = 0; t < 1; t += 0.14) { const yy = hz + (bot - hz) * t * t, hh = 1 + t * 3; rect(x, cx - 0.5, yy, 1, hh, '#e0c040'); }
    // farolas laterales
    rect(x, 2, hz - 6, 1, H - hz, '#2d3a36'); rect(x, W - 3, hz - 6, 1, H - hz, '#2d3a36');
    return;
  }
  if (B.gap === 'plaza') {
    const hz = H - 34;
    // ayuntamiento al fondo
    const cw = Math.round(W * 0.62), cx0 = Math.round((W - cw) / 2);
    rect(x, cx0, hz - 44, cw, 44, '#d8ccb0');
    for (let j = hz - 44; j < hz; j += 4) rect(x, cx0, j, cw, 1, '#c8bca0');
    poly(x, [[cx0 - 4, hz - 44], [W / 2, hz - 60], [cx0 + cw + 4, hz - 44]], '#c8bca0');
    poly(x, [[cx0 + 4, hz - 46], [W / 2, hz - 57], [cx0 + cw - 4, hz - 46]], '#b8aa8c');
    for (let i = cx0 + 6; i < cx0 + cw - 4; i += 9) { rect(x, i, hz - 40, 4, 34, '#efe6d0'); rect(x, i + 3, hz - 40, 1, 34, '#bfb294'); }
    rect(x, W / 2 - 5, hz - 18, 10, 18, '#5a3a2a');
    // torre del reloj
    rect(x, W / 2 - 8, hz - 92, 16, 34, '#d8ccb0'); rect(x, W / 2 - 9, hz - 93, 18, 2, '#efe6d0');
    poly(x, [[W / 2 - 9, hz - 93], [W / 2, hz - 104], [W / 2 + 9, hz - 93]], '#5a6a60');
    for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (i * i + j * j <= 25) rect(x, W / 2 + i, hz - 78 + j, 1, 1, i * i + j * j > 17 ? '#3a3030' : '#f4efe0');
    rect(x, W / 2, hz - 81, 1, 3, '#222'); rect(x, W / 2, hz - 78, 3, 1, '#222');
    for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j <= 16) rect(ex, W / 2 + i, hz - 78 + j, 1, 1, '#fff6d0');
    // árboles de la plaza
    for (const tx of [10, W - 11]) { for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) if (i * i + j * j <= 81) rect(x, tx + i, hz - 24 + j, 1, 1, (i + j) < -5 ? '#72c24c' : (i + j) > 6 ? '#25602c' : '#3f8f3a'); rect(x, tx - 1, hz - 15, 2, 15, '#5a3a22'); }
    // suelo de la plaza
    rect(x, 0, hz, W, H - hz, '#cdbf9e');
    for (let j = hz; j < H; j += 3) for (let i = (j / 3) % 2 ? 0 : 3; i < W; i += 6) rect(x, i, j, 5, 2, '#d8cbab');
    // fuente
    rect(x, W / 2 - 12, hz + 6, 24, 5, '#a8a090'); rect(x, W / 2 - 11, hz + 6, 22, 2, '#7fb0c0'); rect(x, W / 2 - 1, hz - 2, 2, 8, '#a8a090');
    // pilares y arco de hierro
    for (const px0 of [0, W - 8]) { rect(x, px0, H - 50, 8, 50, '#b8ab90'); rect(x, px0 - 1, H - 52, 10, 3, '#d8ccb0'); for (let j = H - 46; j < H; j += 5) rect(x, px0, j, 8, 1, '#a0947a'); rect(x, px0 + 2, H - 58, 4, 6, '#2d3a36'); rect(x, px0 + 2, H - 57, 4, 3, '#f3dfa0'); rect(ex, px0 + 2, H - 57, 4, 3, '#fff2c0'); }
    for (let i = 8; i < W - 8; i++) { const t = (i - 8) / (W - 16), yy = H - 48 - Math.sin(t * Math.PI) * 8; rect(x, i, yy, 1, 2, '#2a2a30'); }
    const t = 'PLAZA DEL CONDADO', tw = pixelTextW(t), tx = Math.round((W - tw) / 2);
    rect(x, tx - 3, H - 62, tw + 6, 9, '#2a2a30'); pixelText(x, t, tx, H - 60, '#e8d890');
    // muretes
    rect(x, 8, H - 8, 14, 8, '#b8ab90'); rect(x, W - 22, H - 8, 14, 8, '#b8ab90');
    return;
  }
}

// ---------------------------------------------------------------- escaparates nuevos
export function shopInteriorExtra(x, ex, X, Y, W, H, kind, seed, poster) {
  const r = rng(seed);
  if (kind === 'comics') {
    rect(x, X, Y, W, H, '#20283a'); rect(ex, X, Y, W, H, '#3a4a6a');
    for (let s = 0; s < 3; s++) for (let i = X + 1; i < X + W - 3; i += 4) {
      const cc = ['#e83a3a', '#3a8ae8', '#f0d020', '#40c060', '#e070d0', '#f08020'][Math.floor(r() * 6)];
      rect(x, i, Y + 1 + s * 6, 3, 5, cc); rect(x, i, Y + 1 + s * 6, 3, 1, '#f4efe0'); rect(ex, i, Y + 1 + s * 6, 3, 5, shade(cc, 0.3));
    }
    return true;
  }
  if (kind === 'post') {
    rect(x, X, Y, W, H, '#3a3830'); rect(ex, X, Y, W, H, '#6a6450');
    for (let j = Y + 2; j < Y + H - 7; j += 3) for (let i = X + 2; i < X + W - 2; i += 3) { rect(x, i, j, 2, 2, '#b8943a'); rect(x, i + 1, j + 1, 1, 1, '#5a4818'); }
    rect(x, X, Y + H - 6, W, 6, '#6a4a30');
    return true;
  }
  if (kind === 'cinema') {
    rect(x, X, Y, W, H, '#1a1014');
    const titles = ['', 'ZAP', '', 'LAG', ''];
    for (let i = X + 1; i + 13 <= X + W; i += 16) poster(x, ex, i, Y + 1, 13, 18, titles[Math.floor(r() * titles.length)], ['#c8283c', '#3a6ab0', '#2a8a5a', '#d89a10', '#7a3ad8'][Math.floor(r() * 5)], (seed + i) % 7, true);
    return true;
  }
  return false;
}

// marquesina de cine con bombillas
export function paintMarquee(x, ex, P, B, poly2) {
  const M = B.marquee, { D, H } = B, zt = H - 34, out = 1.0;
  const w = Math.round((M.a1 - M.a0) * 16), h = 19;
  // techo y lateral
  poly(x, [P(M.a0, D, zt), P(M.a1, D, zt), P(M.a1, D + out, zt), P(M.a0, D + out, zt)], '#a8202c');
  poly(x, [P(M.a1, D, zt), P(M.a1, D + out, zt), P(M.a1, D + out, zt - h), P(M.a1, D, zt - h)], '#701820');
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  rect(fx, 0, 0, w, h, '#c8283c'); rect(fx, 2, 3, w - 4, h - 6, '#f4efe0');
  for (let i = 1; i < w; i += 3) { rect(fx, i, 1, 1, 1, '#f4d890'); rect(fx, i, h - 2, 1, 1, '#f4d890'); rect(fex, i, 1, 1, 1, (i / 3) % 2 ? '#fff2a0' : '#ffb040'); rect(fex, i, h - 2, 1, 1, (i / 3) % 2 ? '#ffb040' : '#fff2a0'); }
  const l1 = M.l1 || '', l2 = M.l2 || '';
  pixelText(fx, l1, Math.round((w - pixelTextW(l1)) / 2), 4, '#1a1014');
  pixelText(fx, l2, Math.round((w - pixelTextW(l2)) / 2), 10, '#a8202c');
  rect(fex, 2, 3, w - 4, h - 6, 'rgba(255,240,200,0.12)');
  const [mx, my] = P(M.a0, D + out, zt);
  x.drawImage(f, mx, my); ex.drawImage(fe, mx, my);
  // letrero vertical
  const t = M.blade || 'RIALTO', bw = 11, bh = t.length * 7 + 6;
  const [g, gx] = mkCanvas(bw, bh), [ge, gex] = mkCanvas(bw, bh);
  rect(gx, 0, 0, bw, bh, '#1a1014'); rect(gx, 1, 1, bw - 2, bh - 2, '#c8283c');
  for (let k = 0; k < t.length; k++) { pixelText(gx, t[k], 4, 4 + k * 7, '#fff3c0'); pixelText(gex, t[k], 4, 4 + k * 7, '#fff8d0'); }
  for (let j = 1; j < bh; j += 3) { rect(gex, 0, j, 1, 1, '#ffd060'); rect(gex, bw - 1, j, 1, 1, '#ffd060'); }
  const [vx, vy] = P((M.a0 + M.a1) / 2 - bw / 32, D, zt + bh + 2);
  x.drawImage(g, vx, vy); ex.drawImage(ge, vx, vy);
}
