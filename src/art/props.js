// ===== Pintores procedurales: suelo, edificios, interiores, objetos y FX =====
// Todo se pinta en canvas a resolución nativa (1 píxel = 1 píxel de mundo)
// y luego se escala x2..x5 con filtrado "nearest" para un pixel art nítido.
import { mkCanvas, poly, rect, crisp, outline, shade, hash2, rng, hex2rgb, rgb2hex, pixelText, pixelTextW, mixHex, clamp } from '../util.js';
import { fromN, TXN, TYN } from '../iso.js';
import { paintCar, paintGap, shopInteriorExtra, paintMarquee } from './mayor.js';
import { OESTE_PAINTERS } from './oeste.js';
import { paintHouse, CASAS_PAINTERS } from './casas.js';
import { INTERIOR_PAINTERS, sueloInterior } from './interiores.js';
import { PLAZA_INT_PAINTERS, sueloPlazaInt } from './plaza_int.js';
import { JUZGADO_PAINTERS, sueloJuzgado } from './juzgado.js';
import { ESCUELA_INT_PAINTERS, sueloEscInt } from './escuela_int.js';
import { MUSEO_PAINTERS, sueloMuseo } from './museo.js';
import { ARCO_GAPS, ARCO_PAINTERS } from './arco.js';
import { FAIRHAVEN_GAPS, FAIRHAVEN_FACADES, FAIRHAVEN_PAINTERS, sueloFairhaven } from './fairhaven.js';
import { COLINA_GAPS, COLINA_FACADES, COLINA_PAINTERS, sueloColina } from './colina.js';
import { ARCADE_PAINTERS } from './arcade.js';
import { DINER_PAINTERS } from './diner.js';
import { FERR_PAINTERS } from './ferreteria.js';
import { COLECTOR_PAINTERS, sueloColector } from './colector.js';
import { sueloTunel } from './tunel.js';
import { TV_PAINTERS } from './tvshop.js';
import { PAWN_PAINTERS } from './pawn.js';
import { SPILLWAY_PAINTERS } from './spillway.js';
import { ELMB_PAINTERS } from './elm_baja.js';
import { BRIGGS_PAINTERS } from './briggs.js';
import { EMBALSE_GAPS, EMBALSE_PAINTERS, EMBALSE_SIZES, sueloEmbalse } from './embalse.js';
import { FERIA_FACADES, FERIA_ROOF, FERIA_GAPS, FERIA_PAINTERS, sueloFeria } from './feria.js';
import { CASA_PAINTERS, sueloCasa } from './casa_jason.js';
import { PLAZA_PAINTERS, PLAZA_FACADES, ROOF_EXTRAS, sueloPlaza } from './plaza.js';
import { ESCUELA_PAINTERS, ESCUELA_FACADES, ESCUELA_ROOF, ESCUELA_GAPS, sueloEscuela } from './escuela.js';
import { TRASERAS_PAINTERS, TRASERAS_FACADES, TRASERAS_GAPS, sueloTraseras } from './traseras.js';
const FACADES = { ...PLAZA_FACADES, ...ESCUELA_FACADES, ...TRASERAS_FACADES, ...FERIA_FACADES, ...FAIRHAVEN_FACADES, ...COLINA_FACADES }, GAPS = { ...ESCUELA_GAPS, ...TRASERAS_GAPS, ...FERIA_GAPS, ...ARCO_GAPS, ...FAIRHAVEN_GAPS, ...COLINA_GAPS, ...EMBALSE_GAPS }, ROOFS = { ...ROOF_EXTRAS, ...ESCUELA_ROOF, ...FERIA_ROOF }; // fachadas y tejados a medida

const OUT = '#1a1220';
export const P0 = (ox, oy) => (a, b, z = 0) => [ox + TXN * a, oy + TYN * b - z];
export function box(x, P, a0, b0, a1, b1, z0, z1, top, left, right) {
  poly(x, [P(a0, b1, z0), P(a1, b1, z0), P(a1, b1, z1), P(a0, b1, z1)], left);
  poly(x, [P(a1, b0, z0), P(a1, b1, z0), P(a1, b1, z1), P(a1, b0, z1)], right);
  poly(x, [P(a0, b0, z1), P(a1, b0, z1), P(a1, b1, z1), P(a0, b1, z1)], top);
}
const box3 = (x, P, a0, b0, a1, b1, z0, z1, c) => box(x, P, a0, b0, a1, b1, z0, z1, shade(c, 0.12), c, shade(c, -0.25));
// Dibuja un lienzo plano sobre un plano vertical (fachadas, paredes)
// Vista lateral: los planos de fachada (y constante) se ven de frente; los de x constante, de canto (no se ven).
export function onPlaneY(x, flat, X0, Y0) { x.drawImage(flat, Math.round(X0), Math.round(Y0)); }
export function onPlaneX() {}

// ---------------------------------------------------------------- ruido
function vnoise(x, y, s, wrap = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const W = (a, b) => wrap ? hash2(((a % wrap) + wrap) % wrap, ((b % wrap) + wrap) % wrap, s) : hash2(a, b, s);
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = W(xi, yi), b = W(xi + 1, yi), c = W(xi, yi + 1), d = W(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, y, s, wrap = 0) => vnoise(x, y, s, wrap) * 0.6 + vnoise(x * 2, y * 2, s + 1, wrap * 2) * 0.3 + vnoise(x * 4, y * 4, s + 2, wrap * 4) * 0.1;

// ---------------------------------------------------------------- suelo
const CONF = [[64, 224, 208], [255, 92, 170], [250, 214, 70], [120, 160, 255]];
function groundColor(t, fx, fy, px, py, deco) {
  const ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, v = fy - iy;
  const n = hash2(px, py, 7) - 0.5;
  let c;
  switch (t) {
    case 'road': {
      c = [62, 64, 76].map(k => k + n * 12);
      const p = vnoise(fx * 1.4, fy * 1.4, 3); if (p > 0.66) c = c.map(k => k - 7); if (p < 0.2) c = c.map(k => k + 5);
      if (deco.lanes && Math.abs(fy - deco.lanes) < 0.065 && ((fx % 2) + 2) % 2 < 1.1) c = [222, 186, 72].map(k => k + n * 10);
      if (deco.roadY && (fy < deco.roadY[0] + 0.14 || fy > deco.roadY[1] - 0.14)) c = c.map(k => k - 13);
      if (hash2(Math.floor(fx * 9), Math.floor(fy * 9), 5) > 0.985) c = c.map(k => k - 18);
      break;
    }
    case 'sidewalk': {
      const tv = (hash2(ix, iy, 9) - 0.5) * 10;
      c = [186, 179, 166].map(k => k + n * 9 + tv);
      if (u < 0.045 || v < 0.045) c = c.map(k => k - 26);
      if (deco.curbs) for (const cy of deco.curbs) {
        if (fy > cy - 0.16 && fy < cy) c = [212, 206, 194].map(k => k + n * 6);
        if (fy >= cy - 0.04 && fy < cy) c = [140, 134, 124];
      }
      if (deco.curbsTop) for (const cy of deco.curbsTop) {
        if (fy >= cy && fy < cy + 0.16) c = [212, 206, 194].map(k => k + n * 6);
        if (fy >= cy && fy < cy + 0.04) c = [150, 144, 134];
      }
      if (hash2(Math.floor(fx * 7), Math.floor(fy * 7), 13) > 0.993) c = [60, 58, 60];
      break;
    }
    case 'grass': {
      const h = hash2(px, py, 21);
      const big = vnoise(fx * 0.9, fy * 0.9, 4);
      c = [74 + big * 18, 132 + big * 22, 56].map(k => k + n * 20);
      if (h > 0.93) c = c.map(k => k + 24); else if (h < 0.06) c = c.map(k => k - 22);
      if (h > 0.9975) c = hash2(px, py, 2) > 0.5 ? [250, 246, 220] : [246, 206, 80];
      break;
    }
    case 'dirt': c = [150, 122, 88].map(k => k + n * 16); break;
    case 'carpet': {
      c = [44, 34, 82].map(k => k + n * 8);
      const cx = Math.floor(fx * 5), cy = Math.floor(fy * 5), q = hash2(cx, cy, 11);
      if (q > 0.8) { const lu = fx * 5 - cx, lv = fy * 5 - cy; if ((q > 0.9 && lu > 0.3 && lu < 0.6 && lv > 0.2 && lv < 0.8) || (q <= 0.9 && Math.abs(lu - lv) < 0.18)) c = CONF[Math.floor(q * 97) % 4]; }
      break;
    }
    case 'checker': c = ((Math.floor(fx * 2) + Math.floor(fy * 2)) & 1 ? [226, 220, 204] : [58, 56, 72]).map(k => k + n * 6); break;
    case 'concrete': c = [128, 124, 120].map(k => k + n * 14); if (u < 0.03 || v < 0.03) c = c.map(k => k - 15); break;
    default: c = sueloInterior(t, fx, fy, px, py, n) || sueloPlazaInt(t, fx, fy, px, py, n) || sueloJuzgado(t, fx, fy, px, py, n) || sueloEscInt(t, fx, fy, px, py, n) || sueloFeria(t, fx, fy, px, py, n) || sueloMuseo(t, fx, fy, px, py, n) || sueloFairhaven(t, fx, fy, px, py, n) || sueloColina(t, fx, fy, px, py, n) || sueloEmbalse(t, fx, fy, px, py, n) || sueloCasa(t, fx, fy, px, py, n) || sueloPlaza(t, fx, fy, px, py, n) || sueloEscuela(t, fx, fy, px, py, n) || sueloTraseras(t, fx, fy, px, py, n) || sueloColector(t, fx, fy, px, py, n) || sueloTunel(t, fx, fy, px, py, n) || [40, 40, 50];
  }
  if (deco.ao) { const a = deco.ao(fx, fy); if (a) c = c.map(k => k * (1 - a)); }
  if (deco.decals) for (const d of deco.decals) {
    const dx = fx - d.x, dy = fy - d.y, r2 = dx * dx + dy * dy;
    if (d.k === 'manhole' && r2 < 0.09) c = r2 > 0.065 ? [40, 40, 46] : ((Math.floor(px / 2) + Math.floor(py / 2)) & 1 ? [76, 76, 82] : [58, 58, 66]);
    if (d.k === 'stain' && r2 < d.r * d.r && hash2(px, py, 3) > 0.25) c = c.map(k => k * 0.82);
    if (d.k === 'drain' && Math.abs(dx) < 0.3 && dy > -0.12 && dy < 0.02) c = (px & 1) ? [30, 30, 34] : [70, 70, 76];
    if (d.k === 'rug' && Math.abs(dx) < d.w && Math.abs(dy) < d.h) c = (Math.abs(dx) > d.w - 0.12 || Math.abs(dy) > d.h - 0.12) ? [200, 160, 60] : [150, 40, 60].map(k => k + n * 8);
  }
  return c;
}

export function paintGround(sc) {
  const e = sc.ext;
  const minX = TXN * e.x0, maxX = TXN * e.x1, minY = TYN * e.y0, maxY = TYN * e.y1;
  const W = maxX - minX, H = maxY - minY;
  const [c, x] = mkCanvas(W, H), [w, wx] = mkCanvas(W, H);
  const img = x.createImageData(W, H), wim = wx.createImageData(W, H), a = img.data, b = wim.data;
  const deco = sc.groundDeco || {};
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const [fx, fy] = fromN(px + minX + 0.5, py + minY + 0.5);
    if (fx < e.x0 || fy < e.y0 || fx >= e.x1 || fy >= e.y1) continue;
    const t = sc.groundAt(Math.floor(fx), Math.floor(fy));
    if (!t) continue;
    const col = groundColor(t, fx, fy, px, py, deco);
    const k = (py * W + px) * 4;
    a[k] = col[0]; a[k + 1] = col[1]; a[k + 2] = col[2]; a[k + 3] = 255;
    // versión mojada: más oscura, azulada, con charcos que reflejan
    if (t === 'road' || t === 'sidewalk' || t === 'concrete' || t === 'grass' || t === 'dirt' || t === 'alley' || t === 'plaza' || t === 'asphalt') {
      const pud = fbm(fx * 0.55, fy * 0.9, 31), n = hash2(px, py, 7) - 0.5;
      const grass = t === 'grass';
      let wc = col.map((v, i) => v * (grass ? 0.8 : 0.6) + [0, 4, 18][i]);
      if (!grass && pud > 0.6) { const edge = pud < 0.625; wc = edge ? [70, 78, 104] : [26 + n * 6, 32 + n * 6, 52 + n * 8]; if (!edge && hash2(px, py >> 1, 8) > 0.97) wc = [90, 104, 140]; }
      b[k] = wc[0]; b[k + 1] = wc[1]; b[k + 2] = wc[2]; b[k + 3] = 255;
    }
  }
  x.putImageData(img, 0, 0); wx.putImageData(wim, 0, 0);
  return { canvas: c, wet: w, x: minX, y: minY };
}

// ---------------------------------------------------------------- fachadas
function wallTexture(x, W, H, kind, col, seed) {
  if (kind === 'brick') {
    const mortar = shade(col, 0.28);
    rect(x, 0, 0, W, H, mortar);
    for (let r = 0; r * 4 < H; r++) {
      const off = r & 1 ? 4 : 0;
      for (let b = -1; b * 8 < W; b++) {
        const v = (hash2(b, r, seed) - 0.5) * 0.16;
        rect(x, b * 8 + off, r * 4, 7, 3, shade(col, v));
      }
    }
  } else if (kind === 'siding') {
    for (let r = 0; r * 3 < H; r++) { rect(x, 0, r * 3, W, 2, col); rect(x, 0, r * 3 + 2, W, 1, shade(col, -0.18)); }
  } else if (kind === 'tile') {
    for (let j = 0; j < H; j += 4) for (let i = 0; i < W; i += 4) rect(x, i, j, 4, 4, ((i + j) / 4) & 1 ? col : shade(col, -0.08));
  } else {
    rect(x, 0, 0, W, H, col);
    for (let k = 0; k < W * H * 0.08; k++) { const i = (hash2(k, seed, 1) * W) | 0, j = (hash2(seed, k, 2) * H) | 0; rect(x, i, j, 1, 1, shade(col, (hash2(k, k, seed) - 0.5) * 0.14)); }
  }
}
function shopInterior(x, ex, X, Y, W, H, kind, seed) {
  const r = rng(seed);
  if (shopInteriorExtra(x, ex, X, Y, W, H, kind, seed, moviePoster)) { for (let k = 0; k < Math.min(W, H); k++) if (k + 3 < W) rect(x, X + k + 3, Y + k, 1, 1, 'rgba(255,255,255,0.14)'); return; }
  const back = { video: '#2a2050', diner: '#5a2a2a', arcade: '#120a24', hardware: '#3a3a30', none: '#222' }[kind] || '#222';
  rect(x, X, Y, W, H, back); rect(ex, X, Y, W, H, shade(back, 0.35));
  if (kind === 'video') {
    for (let s = 0; s < 3; s++) for (let i = X + 1; i < X + W - 1; i += 3) { const cc = rgb2hex([r() * 200 + 40, r() * 160 + 40, r() * 200 + 40]); rect(x, i, Y + 2 + s * 6, 2, 4, cc); rect(ex, i, Y + 2 + s * 6, 2, 4, shade(cc, 0.3)); }
    rect(x, X + 2, Y + H - 6, W - 4, 6, '#7a4a3a');
  } else if (kind === 'diner') {
    for (let i = X + 2; i < X + W - 4; i += 7) { rect(x, i, Y + H - 9, 5, 9, '#c8283c'); rect(ex, i, Y + H - 9, 5, 9, '#ff6070'); rect(x, i + 1, Y + H - 12, 3, 2, '#e0e0e0'); }
    rect(x, X, Y + 3, W, 2, '#d8d0c0'); rect(ex, X, Y + 3, W, 2, '#fff6d0');
  } else if (kind === 'arcade') {
    for (let i = X + 2; i < X + W - 3; i += 6) { const cc = ['#ff3cac', '#28e0ff', '#ffe23c', '#7cff6b'][Math.floor(r() * 4)]; rect(x, i, Y + 4, 4, H - 4, '#0a0614'); rect(x, i + 1, Y + 6, 2, 3, cc); rect(ex, i + 1, Y + 6, 2, 3, cc); rect(ex, i, Y + 4, 4, 1, shade(cc, -0.3)); }
  } else if (kind === 'hardware') {
    for (let i = X + 2; i < X + W - 3; i += 5) { rect(x, i, Y + H - 6, 3, 6, ['#c84', '#48c', '#c44', '#8c4'][Math.floor(r() * 4)]); rect(x, i, Y + 3, 1, 6, '#999'); }
  }
  // reflejo diagonal en el cristal
  for (let k = 0; k < Math.min(W, H); k++) { if (k + 3 < W) rect(x, X + k + 3, Y + k, 1, 1, 'rgba(255,255,255,0.18)'); }
}

export function paintFacade(B) {
  if (B.facade && FACADES[B.facade]) return FACADES[B.facade](B); // fachadas a medida (plaza)
  const L = B.x1 - B.x0, W = 16 * L, H = B.H;
  const [c, x] = mkCanvas(W, H), [e, ex] = mkCanvas(W, H);
  const seed = B.seed || 7;
  wallTexture(x, W, H, B.wall, B.color, seed);
  // cornisa
  rect(x, 0, 0, W, 5, B.trim); rect(x, 0, 5, W, 1, shade(B.trim, -0.35));
  for (let i = 1; i < W; i += 4) rect(x, i, 3, 2, 2, shade(B.trim, 0.2));
  // planta superior: ventanas
  const nW = Math.max(1, Math.floor(L / 2));
  const r = rng(seed * 13);
  for (let k = 0; k < nW; k++) {
    const wx = Math.round((k + 0.5) * W / nW) - 5, wy = 12;
    rect(x, wx - 1, wy - 1, 12, 17, shade(B.trim, 0.1));
    rect(x, wx, wy, 10, 15, '#253048');
    rect(x, wx + 1, wy + 1, 2, 5, 'rgba(255,255,255,0.25)');
    rect(x, wx, wy + 7, 10, 1, shade(B.trim, 0.1)); rect(x, wx + 4, wy, 1, 15, shade(B.trim, 0.1));
    const curt = ['#c86464', '#6aa0c8', '#d8c070', '#9a78c0'][Math.floor(r() * 4)];
    rect(x, wx, wy, 2, 15, curt); rect(x, wx + 8, wy, 2, 15, curt);
    rect(x, wx - 2, wy + 15, 14, 2, shade(B.trim, -0.2));
    if (r() < (B.litChance ?? 0.6)) { rect(ex, wx, wy, 10, 15, '#ffcf7a'); rect(ex, wx, wy, 2, 15, shade(curt, 0.4)); rect(ex, wx + 8, wy, 2, 15, shade(curt, 0.4)); rect(ex, wx, wy + 7, 10, 1, '#000'); rect(ex, wx + 4, wy, 1, 15, '#000'); }
  }
  // franja del letrero
  const sY = H - 40;
  if (B.sign) {
    const s = B.sign, tw = pixelTextW(s.text, s.scale || 1), th = 5 * (s.scale || 1);
    const bw = Math.min(W - 6, tw + 10), bx = Math.round((W - bw) / 2);
    rect(x, bx, sY, bw, th + 6, s.bg); rect(x, bx, sY + th + 6, bw, 1, shade(s.bg, -0.4));
    rect(x, bx + 1, sY + 1, bw - 2, 1, shade(s.bg, 0.2));
    const tx = Math.round((W - tw) / 2);
    if (s.neon) { pixelText(x, s.text, tx, sY + 3, shade(s.fg, -0.1), s.scale || 1); pixelText(ex, s.text, tx, sY + 3, s.fg, s.scale || 1); }
    else pixelText(x, s.text, tx, sY + 3, s.fg, s.scale || 1);
  }
  // planta baja: escaparates y puerta
  const gY = H - 30;
  rect(x, 0, gY - 1, W, 1, shade(B.trim, -0.3));
  const d = (B.door - B.x0) * 16 + 3;
  const segs = [[2, d - 3], [d + 13, W - 2]];
  for (const [a, b] of segs) {
    if (b - a < 6) continue;
    rect(x, a - 1, gY + 1, b - a + 2, 23, shade(B.trim, -0.15));
    shopInterior(x, ex, a, gY + 2, b - a, 20, B.shop, seed + a);
    for (let m = a + 12; m < b - 4; m += 14) rect(x, m, gY + 2, 1, 20, shade(B.trim, -0.15));
  }
  if (B.windowText) { pixelText(x, B.windowText, 6, gY + 6, '#f4e9c8'); pixelText(ex, B.windowText, 6, gY + 6, '#fff3cc'); }
  // puerta
  rect(x, d - 1, gY, 12, 30, shade(B.trim, -0.3));
  rect(x, d, gY + 1, 10, 29, B.doorColor || '#5a3a2a');
  rect(x, d + 2, gY + 4, 6, 12, '#2a3550'); rect(ex, d + 2, gY + 4, 6, 12, '#ffd890');
  rect(x, d + 7, gY + 18, 2, 1, '#e0c060');
  // zócalo
  rect(x, 0, H - 3, W, 3, shade(B.color, -0.4));
  return { c, e };
}

export function paintBuilding(B) {
  if (B.house) return paintHouse(B);
  const { x0, x1, D, H } = B;
  const minX = TXN * x0 - 6, maxX = TXN * x1 + 6, minY = -H - (B.extraTop || 50), maxY = TYN * (D + 1.2) + 6;
  const [c, x] = mkCanvas(maxX - minX, maxY - minY), [e, ex] = mkCanvas(maxX - minX, maxY - minY);
  const P = (a, b, z = 0) => [TXN * a - minX, TYN * b - z - minY];
  if (B.gap) {
    const W = 16 * (x1 - x0), [g, gx] = mkCanvas(W, H), [ge, gex] = mkCanvas(W, H);
    (GAPS[B.gap] || paintGap)(B, W, H, gx, gex);
    onPlaneY(x, g, ...P(x0, D, H)); onPlaneY(ex, ge, ...P(x0, D, H));
    crisp(c); crisp(e);
    return { canvas: c, emissive: e, x: minX, y: minY };
  }
  const { c: flat, e: flatE } = paintFacade(B);
  // cara lateral derecha (plano x = x1)
  const [side, sx] = mkCanvas(16 * D, H);
  wallTexture(sx, 16 * D, H, B.wall, shade(B.color, -0.28), B.seed + 3);
  rect(sx, 0, 0, 16 * D, 5, shade(B.trim, -0.3));
  rect(sx, 0, H - 3, 16 * D, 3, shade(B.color, -0.5));
  onPlaneX(x, side, ...P(x1, D, H));
  // fachada (plano y = D)
  onPlaneY(x, flat, ...P(x0, D, H)); onPlaneY(ex, flatE, ...P(x0, D, H));
  // tejado
  poly(x, [P(x0, 0, H), P(x1, 0, H), P(x1, D, H), P(x0, D, H)], B.roof || '#5a5560');
  const rr = rng(B.seed * 7);
  for (let k = 0; k < 220; k++) { const a = x0 + rr() * (x1 - x0), b = rr() * D; const [px, py] = P(a, b, H); rect(x, px, py, 1, 1, shade(B.roof || '#5a5560', (rr() - 0.5) * 0.3)); }
  // pretil
  box(x, P, x0, D - 0.12, x1, D, H, H + 4, shade(B.trim, 0.1), B.trim, shade(B.trim, -0.3));
  box(x, P, x1 - 0.12, 0, x1, D, H, H + 4, shade(B.trim, 0.1), B.trim, shade(B.trim, -0.3));
  // detalles del tejado
  const acA = x0 + 1 + rr() * (x1 - x0 - 3);
  box(x, P, acA, 0.8, acA + 1.1, 1.8, H, H + 9, '#b8bcc4', '#9095a0', '#6e737e');
  box(x, P, acA + 0.2, 0.9, acA + 0.9, 1.0, H + 9, H + 10, '#555', '#444', '#333');
  if (B.tank) { const ta = x1 - 2; box(x, P, ta, 0.6, ta + 1.2, 1.8, H, H + 16, '#8a6a48', '#7a5a3a', '#5a4028'); box(x, P, ta + 0.1, 0.7, ta + 1.1, 1.7, H + 16, H + 19, '#6a5a50', '#5a4a40', '#3a3028'); }
  // letrero sobre el tejado (neón)
  if (B.roofSign) {
    const s = B.roofSign, sc = s.scale || 2, tw = pixelTextW(s.text, sc), w = tw + 8, h = 5 * sc + 6;
    const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
    rect(fx, 0, 0, w, h, s.bg); rect(fx, 0, h - 1, w, 1, shade(s.bg, -0.4));
    pixelText(fx, s.text, 4, 3, shade(s.fg, -0.2), sc); pixelText(fex, s.text, 4, 3, s.fg, sc);
    const a0 = x0 + (x1 - x0) / 2 - w / 32;
    const legs = [a0 + 0.3, a0 + w / 16 - 0.3];
    for (const la of legs) { const [lx, ly] = P(la, 1, H); rect(x, lx, ly - 10, 1, 10, '#333'); }
    onPlaneY(x, f, ...P(a0, 1, H + 10 + h)); onPlaneY(ex, fe, ...P(a0, 1, H + 10 + h));
  }
  // toldo
  if (B.awning) {
    const A = B.awning, zt = H - 44, zb = zt - 9, out = 0.85;
    const n = Math.round((A.a1 - A.a0) * 2);
    for (let i = 0; i < n; i++) {
      const a = A.a0 + i * 0.5, b = a + 0.5, col = i & 1 ? A.c2 : A.c1;
      poly(x, [P(a, D, zt), P(b, D, zt), P(b, D + out, zb), P(a, D + out, zb)], col);
      poly(x, [P(a, D + out, zb), P(b, D + out, zb), P(b, D + out, zb - 4), P(a, D + out, zb - 4)], shade(col, -0.2));
      for (let k = 0; k < 2; k++) { const [px, py] = P(a + 0.12 + k * 0.25, D + out, zb - 4); rect(x, px, py, 3, 1, shade(col, -0.2)); }
    }
    poly(x, [P(A.a1, D, zt), P(A.a1, D + out, zb), P(A.a1, D + out, zb - 4), P(A.a1, D, zt - 2)], shade(A.c1, -0.35));
  }
  if (B.marquee) paintMarquee(x, ex, P, B);
  if (B.roofExtra && ROOFS[B.roofExtra]) ROOFS[B.roofExtra](x, ex, P, B); // torre del reloj, frontón…
  if (B.flag) { const [fx, fy] = P(B.flag, D + 0.3, 0); rect(x, fx, fy - H - 6, 1, H + 6, '#c8ccd4'); for (let j = 0; j < 9; j++) rect(x, fx + 1, fy - H - 6 + j, 14, 1, j < 5 ? (j % 2 ? '#f4efe0' : '#c8283c') : (j % 2 ? '#f4efe0' : '#c8283c')); rect(x, fx + 1, fy - H - 6, 6, 5, '#2a4a8a'); }
  crisp(c); outline(c, OUT, false); crisp(e);
  return { canvas: c, emissive: e, x: minX, y: minY };
}

// ---------------------------------------------------------------- interior (paredes)
// Sala completa: además de la pared del fondo, se rellena lo que rodea la sala para que llene la pantalla
// (techo con vigas y lámparas, paredes laterales en perspectiva, el suelo que sigue por los lados y, por delante,
// la base de la pared de la entrada con el hueco de la puerta). Lo de dentro (fondo y suelo) no se toca.
export const ROOM_MARGEN = { lado: 150, techo: 64, frente: 56 };
export function paintRoom(R, def = {}) {
  const { W, D, H } = R, M = ROOM_MARGEN;
  const minX = -M.lado, maxX = TXN * W + M.lado, minY = -H - M.techo, maxY = TYN * D + M.frente;
  const CW = maxX - minX, CH = maxY - minY;
  const [c, x] = mkCanvas(CW, CH), [e, ex] = mkCanvas(CW, CH);
  const P = (a, b, z = 0) => [TXN * a - minX, TYN * b - z - minY];
  // pared del fondo (plano y = 0), de a=0 a a=W
  const [bw, bx] = mkCanvas(16 * W, H), [bwe, bxe] = mkCanvas(16 * W, H);
  R.paintBack(bx, bxe, 16 * W, H);
  // colores de la sala sacados de su propia pared: pared, zócalo y suelo
  const muestra = (cx, cy) => { const d = bx.getImageData(Math.min(16 * W - 1, cx), Math.min(H - 1, cy), 1, 1).data; return d[3] ? [d[0], d[1], d[2]] : [90, 80, 70]; };
  const media = (cy) => { const m = [0, 0, 0]; const pts = [6, 16 * W - 7, 3, 16 * W - 4]; pts.forEach(px => { const v = muestra(px, cy); m[0] += v[0]; m[1] += v[1]; m[2] += v[2]; }); return m.map(v => v / pts.length); };
  const paredC = media(Math.round(H * 0.45)), zocC = media(H - 8), altoC = media(4);
  const techoC = altoC.map((v, i) => v * 0.42 + [22, 18, 16][i] * 0.58), vigaC = techoC.map(v => v * 0.6);
  const s = Math.min(0.5, (H / 2) / (8 * W)) + 0.06; // pendiente de las líneas de fuga del techo
  const sf = (TYN * D) / 60; // la base de las paredes laterales llega al frente de la sala a 60 px del borde
  const img = x.createImageData(CW, CH), a = img.data;
  const lamps = (def.lights || []).filter(l => l.kind === 'ceiling' || l.kind === 'bulb');
  const ex0 = def.exit ? TXN * def.exit.x0 : -1, ex1 = def.exit ? TXN * def.exit.x1 : -1;
  const suelo = (X, Y) => {
    if (!def.groundAt) return [60, 50, 44];
    const tx = clamp(Math.floor(X / TXN), 0, W - 1), ty = clamp(Math.floor(Y / TYN), 0, D - 1), t = def.groundAt(tx, ty);
    return t ? groundColor(t, X / TXN, Y / TYN, X, Y, {}) : [60, 50, 44];
  };
  for (let py = 0; py < CH; py++) for (let px = 0; px < CW; px++) {
    const X = px + minX, Y = py + minY;
    if (X >= 0 && X < 16 * W && Y >= -H && Y < TYN * D) continue; // dentro de la sala
    const dx = X < 0 ? -X : X >= 16 * W ? X - 16 * W + 1 : 0;
    const ceilY = -H - s * dx, floorY = sf * dx, n = hash2(px, py, 5) - 0.5;
    let col, oscuro = Math.min(0.6, dx / 200);
    if (Y >= TYN * D) { // por delante: un poco de suelo y la base de la pared de la entrada
      const fy = Y - TYN * D;
      if (fy < 3 || (X >= ex0 && X < ex1)) { col = suelo(X, Y); oscuro = Math.max(oscuro, 0.15 + fy * 0.012); if (X >= ex0 + 2 && X < ex1 - 2 && fy > 5 && fy < 16) col = [120, 52, 40]; }
      else { col = paredC.map(v => v * 0.38); if (fy < 5) col = paredC.map(v => v * 0.62); oscuro = Math.max(oscuro, 0.1); }
    } else if (Y < ceilY) { // techo con vigas que se abren hacia delante
      const t = (ceilY - Y) / s + dx, k = Math.sqrt(Math.max(0, (-H - Y)) / s) * 1.15;
      col = (k % 2.2 < 0.28) ? vigaC : techoC.map(v => v + n * 3);
      oscuro = Math.max(0, oscuro * 0.6);
      void t;
    } else if (Y < floorY) { // paredes laterales
      const alt = floorY - Y, altura = floorY - ceilY, rel = alt / altura;
      col = rel < 22 / H ? zocC : paredC.map(v => v + n * 4);
      if (rel > 0.985) col = altoC.map(v => v * 0.8);
      oscuro = Math.max(0.12, oscuro);
    } else { col = suelo(X, Y); oscuro = Math.max(0.2, oscuro + 0.1); } // el suelo sigue por los lados
    const k = (py * CW + px) * 4, f = 1 - oscuro;
    a[k] = col[0] * f; a[k + 1] = col[1] * f; a[k + 2] = col[2] * f; a[k + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  // líneas de las esquinas (fondo con laterales, techo y suelo)
  const [ox, oy] = [-minX, -minY];
  const linea = (x0, y0, x1, y1, col) => { const nn = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let k = 0; k <= nn; k++) rect(x, Math.round(x0 + (x1 - x0) * k / nn), Math.round(y0 + (y1 - y0) * k / nn), 1, 1, col); };
  const esquina = 'rgba(10,8,14,0.55)';
  linea(ox - 1, oy - H, ox - 1, oy, esquina); linea(ox + 16 * W, oy - H, ox + 16 * W, oy, esquina);
  linea(ox - 1, oy - H, ox - 1 - M.lado, oy - H - s * M.lado, esquina); linea(ox + 16 * W, oy - H, ox + 16 * W + M.lado, oy - H - s * M.lado, esquina);
  linea(ox - 1, oy, ox - 61, oy + TYN * D, esquina); linea(ox + 16 * W, oy, ox + 16 * W + 60, oy + TYN * D, esquina);
  // lámparas del techo (en perspectiva) con su brillo
  const tD = M.techo / s;
  for (const l of lamps) {
    const t = (l.y / D) * tD * 0.8, XL = ox - t, XR = ox + 16 * W + t, X = XL + (l.x / W) * (XR - XL), Y = oy - H - t * s;
    if (Y < 2) continue;
    rect(x, X, Y - 3, 1, 3, '#1a1a1a'); rect(x, X - 5, Y, 11, 2, '#3a3a40'); rect(x, X - 4, Y + 2, 9, 1, '#fff0c8'); rect(ex, X - 4, Y + 2, 9, 1, '#fff0c8');
  }
  onPlaneY(x, bw, ...P(0, 0, H)); onPlaneY(ex, bwe, ...P(0, 0, H));
  // canto superior del fondo
  poly(x, [P(0, 0, H + 3), P(W, 0, H + 3), P(W, 0, H), P(0, 0, H)], '#16101e');
  crisp(c); crisp(e);
  return { canvas: c, emissive: e, x: minX, y: minY };
}

// Cartel de película inventada (para paredes y escaparates)
export function moviePoster(x, ex, X, Y, w, h, title, col, seed, lit = false) {
  const r = rng(seed);
  rect(x, X - 1, Y - 1, w + 2, h + 2, '#111');
  rect(x, X, Y, w, h, shade(col, -0.45));
  for (let j = 0; j < h - 7; j++) rect(x, X, Y + j, w, 1, mixHex(shade(col, -0.5), col, j / (h - 7)));
  // silueta / motivo
  const cx = X + w / 2;
  if (seed % 3 === 0) { rect(x, cx - 2, Y + 5, 4, 4, '#f2d0a8'); rect(x, cx - 3, Y + 9, 6, 8, '#222'); rect(x, cx - 5, Y + 4, 10, 2, '#ffe15a'); }
  else if (seed % 3 === 1) { for (let k = 0; k < 6; k++) rect(x, X + 2 + r() * (w - 4), Y + 3 + r() * 8, 1, 1, '#fff'); rect(x, cx - 4, Y + 10, 8, 6, '#3a1010'); rect(x, cx - 1, Y + 7, 2, 3, '#c22'); }
  else { rect(x, X + 2, Y + h - 12, w - 4, 4, '#1a3a1a'); rect(x, cx - 1, Y + 6, 2, 8, '#ddd'); rect(x, cx - 3, Y + 8, 6, 1, '#ddd'); }
  rect(x, X, Y + h - 7, w, 7, '#0d0d12');
  const t = title.slice(0, Math.floor((w - 1) / 4));
  pixelText(x, t, X + Math.max(1, Math.round((w - pixelTextW(t)) / 2)), Y + h - 6, '#f4e9c8');
  if (lit && ex) rect(ex, X, Y, w, h, 'rgba(255,240,200,0.35)');
}

// ---------------------------------------------------------------- objetos
// Cada pintor devuelve { canvas, emissive, ox, oy } donde (ox,oy) es el vértice superior
// del tile origen de su huella dentro del lienzo.
function mk(w = 64, h = 104, ox = 32, oy = 78) {
  const [c, x] = mkCanvas(w, h), [e, ex] = mkCanvas(w, h);
  return { c, x, e, ex, ox, oy, P: P0(ox, oy) };
}
function done(o, opts = {}) {
  crisp(o.c); if (opts.outline !== false) outline(o.c, OUT, false); crisp(o.e);
  return { canvas: o.c, emissive: o.e, ox: o.ox, oy: o.oy };
}
function circlePix(x, cx, cy, r, colFn) {
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = (i * i + j * j) / (r * r); if (d <= 1) { const col = colFn(i, j, d); if (col) rect(x, cx + i, cy + j, 1, 1, col); } }
}

const PAINTERS = {
  ...INTERIOR_PAINTERS, // cine, cómics y correos (art/interiores.js)
  lamp(o, p) {
    const { x, ex, P } = o;
    box3(x, P, 0.38, 0.38, 0.62, 0.62, 0, 6, '#2d3a36');
    const [bx, by] = P(0.5, 0.5, 6);
    rect(x, bx - 1, by - 52, 2, 52, '#2d3a36'); rect(x, bx - 1, by - 52, 1, 52, '#46605a');
    const hb = p.flip ? 0.0 : 1.0;
    const [tx, ty] = P(0.5, 0.5, 58), [hx, hy] = P(0.5, hb, 58);
    const steps = 10; for (let k = 0; k <= steps; k++) rect(x, Math.round(tx + (hx - tx) * k / steps), Math.round(ty + (hy - ty) * k / steps) - 1, 2, 2, '#2d3a36');
    rect(x, hx - 5, hy - 2, 10, 3, '#25302d'); rect(x, hx - 4, hy + 1, 8, 2, '#f3dfa0');
    rect(ex, hx - 4, hy + 1, 8, 2, '#fff2c0'); rect(ex, hx - 3, hy + 3, 6, 1, '#ffe6a0');
    if (p.poster) { rect(x, bx - 3, by - 30, 6, 8, '#e8e2d0'); rect(x, bx - 2, by - 29, 4, 2, '#333'); rect(x, bx - 2, by - 26, 4, 1, '#777'); rect(x, bx - 2, by - 24, 3, 1, '#777'); }
  },
  tree(o, p) {
    const { x, P } = o;
    const [bx, by] = P(0.5, 0.5, 0);
    rect(x, bx - 2, by - 26, 4, 26, '#6a4428'); rect(x, bx - 2, by - 26, 1, 26, '#8a5a36'); rect(x, bx + 1, by - 26, 1, 26, '#4a2e1a');
    const r = rng(p.seed || 3);
    const blossom = p.blossom;
    const base = blossom ? '#d88aa8' : '#3f8f3a', lt = blossom ? '#f6c2d4' : '#72c24c', dk = blossom ? '#a85678' : '#25602c';
    const blobs = [[0, 34, 13], [-9, 44, 11], [9, 44, 11], [0, 52, 12], [-5, 62, 8], [6, 61, 8]];
    for (const [dx, z, rr] of blobs) {
      const cx = bx + dx + Math.round((r() - 0.5) * 3), cy = by - z;
      circlePix(x, cx, cy, rr, (i, j, d) => { const s = (i + j) / rr; const h = hash2(cx + i, cy + j, 4); if (s < -0.55 || (s < -0.2 && h > 0.6)) return lt; if (s > 0.55 || (s > 0.2 && h > 0.7)) return dk; return h > 0.92 ? lt : base; });
    }
    if (!blossom) for (let k = 0; k < 10; k++) rect(x, bx - 12 + r() * 24, by - 30 - r() * 36, 1, 1, '#f2b8cc');
  },
  bench(o) {
    const { x, P } = o;
    for (const a of [0.08, 0.86]) { box3(x, P, a, 0.35, a + 0.06, 0.4, 0, 9, '#2b2b30'); box3(x, P, a, 0.7, a + 0.06, 0.75, 0, 9, '#2b2b30'); }
    box3(x, P, 0, 0.25, 1, 0.33, 9, 21, '#2b2b30');
    for (const z of [12, 16]) box3(x, P, -0.04, 0.27, 1.04, 0.32, z, z + 3, '#b0703c');
    for (const b of [0.38, 0.52, 0.66]) box3(x, P, -0.04, b, 1.04, b + 0.11, 9, 11, '#b0703c');
  },
  phone(o) {
    const { x, ex, P } = o;
    box(x, P, 0.12, 0.12, 0.88, 0.88, 0, 52, '#c43a3a', '#b02a30', '#8a1e24');
    // cristales en las dos caras visibles
    const gl = '#9ed0e6';
    poly(x, [P(0.2, 0.88, 6), P(0.8, 0.88, 6), P(0.8, 0.88, 42), P(0.2, 0.88, 42)], gl);
    poly(x, [P(0.88, 0.2, 6), P(0.88, 0.8, 6), P(0.88, 0.8, 42), P(0.88, 0.2, 42)], shade(gl, -0.2));
    poly(x, [P(0.5, 0.88, 6), P(0.52, 0.88, 6), P(0.52, 0.88, 42), P(0.5, 0.88, 42)], '#8a1e24');
    const [tx, ty] = P(0.3, 0.88, 30); rect(x, tx + 2, ty - 1, 4, 6, '#222'); rect(x, tx + 3, ty + 1, 2, 2, '#888');
    poly(x, [P(0.12, 0.88, 44), P(0.88, 0.88, 44), P(0.88, 0.88, 50), P(0.12, 0.88, 50)], '#f2d24a');
    const [sx, sy] = P(0.2, 0.88, 49); pixelText(x, 'TEL', sx + 2, sy + 1, '#222');
    poly(ex, [P(0.12, 0.88, 44), P(0.88, 0.88, 44), P(0.88, 0.88, 50), P(0.12, 0.88, 50)], '#fff1a0');
    poly(ex, [P(0.2, 0.88, 6), P(0.8, 0.88, 6), P(0.8, 0.88, 42), P(0.2, 0.88, 42)], 'rgba(255,240,190,0.5)');
  },
  mailbox(o) { const { x, P } = o; box3(x, P, 0.3, 0.3, 0.7, 0.7, 0, 4, '#1f3f80'); box(x, P, 0.25, 0.25, 0.75, 0.75, 4, 20, '#4a7ad8', '#2a5bb8', '#1f458c'); const [a, b] = P(0.35, 0.75, 16); rect(x, a + 1, b, 6, 1, '#122'); },
  newsbox(o) { const { x, P } = o; box(x, P, 0.25, 0.3, 0.75, 0.7, 0, 16, '#f0c43a', '#e0b029', '#b88a18'); const [a, b] = P(0.3, 0.7, 13); rect(x, a + 1, b + 1, 6, 4, '#dfe6ee'); rect(x, a + 2, b + 2, 4, 1, '#555'); },
  trash(o) { const { x, P } = o; box(x, P, 0.3, 0.3, 0.7, 0.7, 0, 14, '#9aa0a8', '#7c8088', '#5c6068'); for (let k = 0; k < 3; k++) { const [a, b] = P(0.35 + k * 0.12, 0.7, 12); rect(x, a, b, 1, 10, '#6a6e76'); } const [a, b] = P(0.5, 0.5, 14); rect(x, a - 4, b - 1, 8, 2, '#3a3c42'); },
  hydrant(o) { const { x, P } = o; box3(x, P, 0.4, 0.4, 0.6, 0.6, 0, 10, '#c8302a'); box3(x, P, 0.43, 0.43, 0.57, 0.57, 10, 13, '#e0e0e0'); const [a, b] = P(0.5, 0.6, 7); rect(x, a - 4, b, 3, 2, '#c8302a'); },
  barrier(o) {
    const { x, ex, P } = o;
    for (const a of [0.15, 0.8]) box3(x, P, a, 0.4, a + 0.06, 0.6, 0, 14, '#ddd');
    const [f, fx] = mkCanvas(18, 6); for (let i = 0; i < 18; i++) for (let j = 0; j < 6; j++) rect(fx, i, j, 1, 1, ((i + j) >> 2) & 1 ? '#f4f0e6' : '#ee6a1e');
    onPlaneY(x, f, ...P(0.0, 0.6, 18));
    const [lx, ly] = P(0.5, 0.6, 20); rect(x, lx - 1, ly - 3, 3, 3, '#f8a020'); rect(ex, lx - 1, ly - 3, 3, 3, '#ffc040');
  },
  hedge(o) {
    const { x, P } = o;
    box(x, P, 0, 0, 1, 1, 0, 16, '#4c8a3c', '#3a7030', '#2a5426');
    const r = rng(o.ox + o.oy);
    for (let k = 0; k < 60; k++) { const [a, b] = P(r(), r(), 16); rect(x, a, b, 1, 1, r() > 0.5 ? '#6aa84c' : '#2f5f2a'); }
  },
  table(o) {
    const { x, P } = o;
    for (const a of [0.05, 0.75]) { box3(x, P, a, 0.4, a + 0.2, 0.6, 0, 8, '#8a8a92'); box3(x, P, a, 0.4, a + 0.04, 0.6, 8, 15, '#8a8a92'); }
    box3(x, P, 0.47, 0.47, 0.53, 0.53, 0, 11, '#555');
    const [cx, cy] = P(0.5, 0.5, 12);
    for (let j = -4; j <= 4; j++) for (let i = -8; i <= 8; i++) if ((i * i) / 64 + (j * j) / 16 <= 1) rect(x, cx + i, cy + j, 1, 1, ((i + 8) >> 1) + ((j + 4) >> 1) & 1 ? '#e8e2d8' : '#c8283c');
    rect(x, cx - 8, cy + 4, 17, 2, '#a8203a');
    rect(x, cx - 1, cy - 3, 2, 3, '#f0f0f0'); rect(x, cx + 3, cy - 2, 2, 2, '#d03030');
  },
  planter(o) { const { x, P } = o; box3(x, P, 0.1, 0.25, 0.9, 0.75, 0, 8, '#a85a3a'); const r = rng(o.ox * 3 + o.oy); for (let k = 0; k < 26; k++) { const [a, b] = P(0.15 + r() * 0.7, 0.3 + r() * 0.4, 8 + r() * 5); rect(x, a, b, 1, 1, ['#3f8f3a', '#5fae44', '#f2d24a', '#e86a8a'][Math.floor(r() * 4)]); } },
  board(o) {
    const { x, ex, P } = o;
    for (const a of [0.15, 0.85]) { const [lx, ly] = P(a, 0.5, 0); rect(x, lx, ly - 12, 2, 12, '#5a3a22'); }
    const [f, fx] = mkCanvas(26, 22);
    rect(fx, 0, 0, 26, 22, '#141432');
    for (let k = 0; k < 14; k++) rect(fx, (hash2(k, 1, 9) * 26) | 0, (hash2(k, 2, 9) * 12) | 0, 1, 1, '#fff');
    rect(fx, 17, 3, 3, 3, '#e8f6ff'); for (let k = 0; k < 9; k++) rect(fx, 16 - k, 5 + (k >> 1), 2, 1, k < 4 ? '#bfe6ff' : '#5fa0d8');
    pixelText(fx, 'FERIA', 2, 10, '#ffe15a'); pixelText(fx, 'COMETA', 1, 16, '#ff6ab0');
    onPlaneY(x, f, ...P(0.05, 0.5, 36));
  },
  car(o, p) { paintCar(o, p); },
  ...OESTE_PAINTERS,
  // ---- interior ----
  shelf(o, p) {
    const { x, ex, P } = o;
    const wood = '#5a3c30';
    box(x, P, 0.08, 0.2, 0.92, 0.8, 0, 40, shade(wood, 0.15), wood, shade(wood, -0.3));
    const r = rng(p.seed || 1);
    const tapes = (w, h, darker) => { const [f, fx] = mkCanvas(w, h); rect(fx, 0, 0, w, h, shade(wood, -0.45)); for (let s = 0; s < 4; s++) { const y0 = 2 + s * 9; rect(fx, 0, y0 + 7, w, 2, shade(wood, darker ? -0.25 : 0)); for (let i = 1; i < w - 1; i += 2) { const cc = rgb2hex([40 + r() * 200, 40 + r() * 160, 50 + r() * 190]); rect(fx, i, y0, 2, 7, darker ? shade(cc, -0.25) : cc); if (r() > 0.4) rect(fx, i, y0 + 2, 2, 1, '#f4f0e0'); } } return f; };
    onPlaneY(x, tapes(Math.round(0.84 * 16), 38, false), ...P(0.08, 0.8, 39));
    onPlaneX(x, tapes(Math.round(0.6 * 16), 38, true), ...P(0.92, 0.8, 39));
    if (p.label) {
      const t = p.label, w = pixelTextW(t) + 4;
      const [f, fx] = mkCanvas(w, 9); rect(fx, 0, 0, w, 9, p.labelBg || '#ff4fb0'); rect(fx, 0, 8, w, 1, shade(p.labelBg || '#ff4fb0', -0.4)); pixelText(fx, t, 2, 2, '#fff');
      onPlaneY(x, f, ...P(0.5 - w / 32, 0.5, 50));
    }
  },
  counter(o, p) {
    const { x, ex, P } = o;
    box(x, P, 0, 0.1, 1, 0.9, 0, 18, '#c8a878', '#2a9a9a', '#1e7070');
    poly(x, [P(0, 0.9, 6), P(1, 0.9, 6), P(1, 0.9, 8), P(0, 0.9, 8)], '#ff4fb0');
    box(x, P, -0.05, 0.05, 1.05, 0.95, 18, 20, '#d8b888', '#a08060', '#806040');
    if (p.v === 'register') { box(x, P, 0.25, 0.3, 0.75, 0.7, 20, 27, '#9a9aa4', '#7a7a84', '#5a5a64'); box(x, P, 0.3, 0.32, 0.7, 0.5, 27, 31, '#2a2a30', '#202026', '#18181c'); const [a, b] = P(0.32, 0.5, 30); rect(ex, a + 1, b, 5, 1, '#5cff7a'); rect(x, a + 1, b, 5, 1, '#3a9a4a'); }
    if (p.v === 'tv') { box(x, P, 0.2, 0.25, 0.8, 0.8, 20, 32, '#3a3a42', '#2a2a32', '#1e1e24'); poly(x, [P(0.27, 0.8, 22), P(0.73, 0.8, 22), P(0.73, 0.8, 30), P(0.27, 0.8, 30)], '#3c5a7a'); poly(ex, [P(0.27, 0.8, 22), P(0.73, 0.8, 22), P(0.73, 0.8, 30), P(0.27, 0.8, 30)], '#8ac8ff'); }
    if (p.v === 'phone') { box3(x, P, 0.3, 0.35, 0.65, 0.65, 20, 23, '#d8c8a0'); box3(x, P, 0.32, 0.38, 0.62, 0.48, 23, 25, '#c8b890'); }
  },
  arcade(o) {
    const { x, ex, P } = o;
    box(x, P, 0.15, 0.15, 0.85, 0.85, 0, 46, '#3a2a5a', '#24183c', '#1a1030');
    poly(x, [P(0.85, 0.2, 10), P(0.85, 0.8, 10), P(0.85, 0.8, 30), P(0.85, 0.2, 30)], '#ff3cac');
    poly(x, [P(0.85, 0.3, 14), P(0.85, 0.7, 14), P(0.85, 0.7, 26), P(0.85, 0.3, 26)], '#28e0ff');
    box(x, P, 0.2, 0.85, 0.8, 1.0, 18, 22, '#5a4a7a', '#3a2a5a', '#2a1a4a');
    const [jx, jy] = P(0.4, 0.92, 22); rect(x, jx, jy - 3, 1, 3, '#222'); rect(x, jx - 1, jy - 4, 3, 2, '#e02020'); rect(x, jx + 5, jy - 1, 2, 1, '#ffe23c'); rect(x, jx + 8, jy, 2, 1, '#28e0ff');
    const sc = [P(0.25, 0.85, 26), P(0.75, 0.85, 26), P(0.75, 0.85, 38), P(0.25, 0.85, 38)];
    poly(x, sc, '#10102a'); poly(ex, sc, '#1a1040');
    const [sx, sy] = P(0.3, 0.85, 36);
    for (let k = 0; k < 6; k++) { rect(ex, sx + 1 + k, sy + 1 + k * 0.5 + 3, 1, 1, '#fff'); }
    rect(ex, sx + 4, sy + 5, 2, 2, '#ffe23c'); rect(ex, sx + 2, sy + 8, 3, 1, '#ff3cac');
    const mq = [P(0.15, 0.85, 40), P(0.85, 0.85, 40), P(0.85, 0.85, 46), P(0.15, 0.85, 46)];
    poly(x, mq, '#ffb020'); poly(ex, mq, '#ffd060');
  },
  returnbox(o) { const { x, P } = o; box(x, P, 0.2, 0.25, 0.8, 0.75, 0, 22, '#3a5a9a', '#2a4a8a', '#1a3060'); const [a, b] = P(0.25, 0.75, 18); rect(x, a + 1, b, 8, 2, '#111'); pixelText(x, 'VHS', a + 1, b + 4, '#f4e9c8'); },
  popcorn(o) { const { x, ex, P } = o; box3(x, P, 0.2, 0.2, 0.8, 0.8, 0, 14, '#c8283c'); box(x, P, 0.22, 0.22, 0.78, 0.78, 14, 30, '#f6e08a', '#f0d060', '#d8b040'); box(o.ex, P, 0.22, 0.22, 0.78, 0.78, 14, 30, '#fff0a0', '#ffe080', '#f8d070'); box3(x, P, 0.18, 0.18, 0.82, 0.82, 30, 33, '#c8283c'); const r = rng(5); for (let k = 0; k < 20; k++) { const [a, b] = P(0.25 + r() * 0.5, 0.78, 15 + r() * 6); rect(x, a, b, 1, 1, '#fffdf0'); } },
  standee(o) {
    const { x, P } = o;
    box3(x, P, 0.25, 0.45, 0.75, 0.6, 0, 3, '#8a7050');
    // figura de cartón de Cosmic Cop: borde blanco recortado, casco, visera, placa y pistola láser
    const [f, fx] = mkCanvas(18, 44);
    const fig = (c, d) => {
      rect(fx, 5 - d, 0 - d, 8 + 2 * d, 7 + 2 * d, c);                                    // casco
      rect(fx, 4 - d, 7 - d, 10 + 2 * d, 16 + 2 * d, c);                                  // torso
      rect(fx, 1 - d, 8 - d, 3 + 2 * d, 11 + 2 * d, c); rect(fx, 14 - d, 7 - d, 3 + 2 * d, 4 + 2 * d, c); rect(fx, 15 - d, 3 - d, 3 + 2 * d, 5 + 2 * d, c); // brazos y pistola en alto
      rect(fx, 5 - d, 23 - d, 3 + 2 * d, 14 + 2 * d, c); rect(fx, 10 - d, 23 - d, 3 + 2 * d, 14 + 2 * d, c); // piernas
    };
    fig('#e8e0cc', 1); fig('#1a1a24', 0);
    rect(fx, 6, 1, 6, 5, '#d8dce8'); rect(fx, 6, 1, 6, 1, '#ffffff'); rect(fx, 6, 3, 6, 2, '#28c0e0'); rect(fx, 7, 3, 2, 1, '#c8f4ff'); // casco y visera
    rect(fx, 5, 8, 8, 14, '#3a6ab0'); rect(fx, 5, 8, 8, 2, '#5a8ad0'); rect(fx, 8, 10, 2, 12, '#2a4a8a');          // traje
    rect(fx, 10, 11, 2, 2, '#ffd040'); rect(fx, 5, 19, 8, 2, '#c8283c'); rect(fx, 8, 19, 2, 2, '#ffd040');            // placa y cinturón
    rect(fx, 2, 9, 2, 9, '#3a6ab0'); rect(fx, 2, 17, 2, 2, '#d8dce8'); rect(fx, 14, 8, 2, 2, '#3a6ab0');               // brazos y guantes
    rect(fx, 15, 4, 2, 4, '#9aa0a8'); rect(fx, 15, 3, 2, 1, '#ff5060');                                              // pistola
    rect(fx, 6, 24, 1, 12, '#2a3a5a'); rect(fx, 11, 24, 1, 12, '#2a3a5a'); rect(fx, 5, 33, 3, 4, '#d8dce8'); rect(fx, 10, 33, 3, 4, '#d8dce8'); // botas
    rect(fx, 0, 37, 18, 7, '#ffe15a'); rect(fx, 0, 37, 18, 1, '#c8a020'); pixelText(fx, 'COP', 4, 38, '#c8283c');
    onPlaneY(x, f, ...P(0.22, 0.55, 46));
  },
  wallx(o, p) { const { x, P } = o; const c = p.color || '#2f6f78'; box(x, P, 0, 0.38, 1, 0.62, 0, 70, '#16101e', c, shade(c, -0.3)); poly(x, [P(0, 0.62, 0), P(1, 0.62, 0), P(1, 0.62, 6), P(0, 0.62, 6)], '#1a1a22'); },
  wally(o, p) { const { x, P } = o; const c = p.color || '#2f6f78'; box(x, P, 0.38, 0, 0.62, 1, 0, 70, '#16101e', shade(c, -0.15), shade(c, -0.35)); poly(x, [P(0.62, 0, 0), P(0.62, 1, 0), P(0.62, 1, 6), P(0.62, 0, 6)], '#1a1a22'); },
  curtain(o) { const { x, P } = o; const cols = ['#ff4fb0', '#28e0ff', '#ffe23c']; for (let k = 0; k < 7; k++) { const b = 0.1 + k * 0.13; for (let z = 4; z < 50; z += 3) { const [a, c] = P(0.5, b, z); rect(x, a, c, 1, 1, cols[(k + z) % 3]); } } const [a, b] = P(0.5, 0, 52); },
  sofa(o, p) {
    const { x, P } = o; const c = '#8a4a2a';
    box(x, P, 0, 0.2, 1, 0.9, 0, 10, shade(c, 0.15), c, shade(c, -0.3));
    box(x, P, 0, 0.15, 1, 0.35, 10, 22, shade(c, 0.1), shade(c, -0.05), shade(c, -0.35));
    if (p.end === 'L') box(x, P, -0.02, 0.2, 0.15, 0.9, 10, 16, shade(c, 0.2), c, shade(c, -0.3));
    if (p.end === 'R') box(x, P, 0.85, 0.2, 1.02, 0.9, 10, 16, shade(c, 0.2), c, shade(c, -0.3));
    box(x, P, 0.08, 0.35, 0.92, 0.85, 10, 12, shade(c, 0.25), shade(c, 0.05), shade(c, -0.2));
  },
  tvstand(o) {
    const { x, P } = o;
    box(x, P, 0.05, 0.2, 0.95, 0.85, 0, 14, '#5a4030', '#4a3020', '#3a2418');
    poly(x, [P(0.15, 0.85, 4), P(0.85, 0.85, 4), P(0.85, 0.85, 8), P(0.15, 0.85, 8)], '#1a1a20');
    const [vx, vy] = P(0.6, 0.85, 7); rect(x, vx, vy, 1, 1, '#a02020');
    box(x, P, 0.15, 0.25, 0.85, 0.8, 14, 32, '#3a3a42', '#2a2a32', '#1e1e24');
    const scr = [P(0.22, 0.8, 16), P(0.78, 0.8, 16), P(0.78, 0.8, 29), P(0.22, 0.8, 29)];
    poly(x, scr, '#2a3a4a'); poly(o.ex, scr, '#b8ccf0');
    for (let k = 0; k < 14; k++) { const [a, b] = P(0.24 + Math.random() * 0.5, 0.8, 17 + Math.random() * 11); rect(o.ex, a, b, 2, 1, Math.random() > 0.5 ? '#ffffff' : '#6a7aa0'); }
    const [ax, ay] = P(0.5, 0.5, 32); rect(x, ax - 4, ay - 6, 1, 6, '#888'); rect(x, ax + 3, ay - 7, 1, 7, '#888');
  },
  boxes(o) { const { x, P } = o; box(x, P, 0.1, 0.15, 0.9, 0.85, 0, 14, '#c89a5a', '#b88a4a', '#906a38'); box(x, P, 0.2, 0.25, 0.75, 0.75, 14, 26, '#d0a464', '#c0944e', '#987040'); const [a, b] = P(0.3, 0.75, 22); pixelText(x, 'VHS', a + 1, b, '#5a3a1a'); },
  plant(o) { const { x, P } = o; box3(x, P, 0.32, 0.32, 0.68, 0.68, 0, 9, '#c86a3a'); const [cx, cy] = P(0.5, 0.5, 9); const r = rng(9); for (let k = 0; k < 9; k++) { const ang = -Math.PI / 2 + (r() - 0.5) * 2.4, len = 7 + r() * 9; for (let s = 0; s < len; s++) rect(x, cx + Math.cos(ang) * s, cy + Math.sin(ang) * s * 0.9 + s * s * 0.03, 2, 1, s > len * 0.6 ? '#5fae44' : '#2f7a34'); } },
};

Object.assign(PAINTERS, CASAS_PAINTERS, ELMB_PAINTERS); // Elm baja: huellas, verja del sendero, cartel (art/elm_baja.js)
Object.assign(PAINTERS, CASA_PAINTERS); // interior de la casa de Jason (art/casa_jason.js)
Object.assign(PAINTERS, BRIGGS_PAINTERS, EMBALSE_PAINTERS); // cuarto de Tommy Briggs (art/briggs.js)
Object.assign(PAINTERS, PLAZA_PAINTERS); // Plaza del Condado (art/plaza.js)
Object.assign(PAINTERS, ESCUELA_PAINTERS); // Escuela (art/escuela.js)
Object.assign(PAINTERS, TRASERAS_PAINTERS); // callejón y patios (art/traseras.js)
Object.assign(PAINTERS, PLAZA_INT_PAINTERS); // biblioteca y comisaría (art/plaza_int.js)
Object.assign(PAINTERS, JUZGADO_PAINTERS); // juzgado (art/juzgado.js)
Object.assign(PAINTERS, ESCUELA_INT_PAINTERS); // pasillo, aula 4 y gimnasio (art/escuela_int.js)
Object.assign(PAINTERS, FERIA_PAINTERS, MUSEO_PAINTERS, ARCO_PAINTERS, FAIRHAVEN_PAINTERS, COLINA_PAINTERS, ARCADE_PAINTERS, DINER_PAINTERS, FERR_PAINTERS, COLECTOR_PAINTERS, TV_PAINTERS, PAWN_PAINTERS, SPILLWAY_PAINTERS); // explanada de la Feria (art/feria.js)
const SIZES = { socavon: [72, 48, 16, 30], fountain: [112, 112, 48, 82], statue: [64, 116, 32, 92], flagpole: [64, 116, 32, 92], notices: [64, 104, 32, 78], schoolbus: [80, 56, 6, 46], bleachers: [64, 80, 6, 62], floodlight: [64, 116, 32, 104], backstop: [64, 104, 32, 78], columna: [64, 120, 32, 100], canasta: [64, 120, 32, 100], escenario: [64, 104, 8, 84], caseta: [64, 104, 12, 84], maqueta: [64, 104, 8, 78], arcoFrente: [224, 200, 16, 186], carrusel: [64, 110, 8, 92], chocones: [64, 112, 8, 92], puestoViejo: [64, 104, 12, 84], posteCables: [64, 120, 32, 104], furgonetaTV: [72, 64, 8, 54], parabolica: [64, 80, 32, 66], pinball: [72, 90, 16, 74], airHockey: [72, 70, 16, 56], mostradorPremios: [64, 104, 16, 78], reservado: [88, 90, 16, 74], plancha: [72, 80, 16, 64], muroTeles: [88, 104, 16, 88], bancoTV: [88, 84, 16, 66], estanteRadios: [72, 96, 16, 80], estantePawn: [72, 100, 16, 84], mesaBillar: [72, 104, 16, 88] };
Object.assign(SIZES, EMBALSE_SIZES); // sendero y orilla del embalse (art/embalse.js)
const SIN_CONTORNO = new Set(['huellas', 'escalones']); // planos en el suelo: sin contorno oscuro
export function paintProp(kind, params = {}) {
  const size = SIZES[kind] ? SIZES[kind] : kind === 'car' ? [60, 40, 6, 30] : kind === 'tree' ? [64, 116, 32, 92] : [64, 104, 32, 78];
  const o = mk(...size);
  PAINTERS[kind](o, params);
  return done(o, { outline: !SIN_CONTORNO.has(kind) });
}

// ---------------------------------------------------------------- FX / cielo
export function lightTexture() {
  const S = 128, [c, x] = mkCanvas(S, S);
  const img = x.createImageData(S, S), a = img.data;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const d = Math.hypot(i - S / 2 + 0.5, j - S / 2 + 0.5) / (S / 2);
    let v = clamp(1 - d, 0, 1); v = v * v * (3 - 2 * v);
    v = Math.round(v * 7) / 7;            // bandas: luz "pixelada"
    const k = (j * S + i) * 4; a[k] = a[k + 1] = a[k + 2] = 255; a[k + 3] = v * 255;
  }
  x.putImageData(img, 0, 0); return c;
}
export function softTexture() {
  const S = 64, [c, x] = mkCanvas(S, S);
  const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, S, S); return c;
}
export function streakTexture() { const [c, x] = mkCanvas(1, 9); for (let j = 0; j < 9; j++) rect(x, 0, j, 1, 1, `rgba(200,215,255,${0.15 + j / 12})`); return c; }
export function splashTexture() { const [c, x] = mkCanvas(7, 4); x.fillStyle = 'rgba(210,225,255,0.85)'; [[0, 2], [6, 2], [1, 1], [5, 1], [3, 0], [2, 3], [4, 3]].forEach(([i, j]) => x.fillRect(i, j, 1, 1)); return c; }
export function reflectTexture() {
  const [c, x] = mkCanvas(12, 56);
  for (let j = 0; j < 56; j++) for (let i = 0; i < 12; i++) { const a = (1 - j / 56) * (1 - Math.abs(i - 5.5) / 6) * (0.6 + 0.4 * Math.sin(j * 1.3 + i)); if (a > 0.08) rect(x, i, j, 1, 1, `rgba(255,255,255,${Math.round(a * 5) / 5})`); }
  return c;
}
export function fogTexture() {
  const S = 256, [c, x] = mkCanvas(S, S);
  const img = x.createImageData(S, S), a = img.data;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const v = fbm(i / 64, j / 64, 41, 4);
    const k = (j * S + i) * 4; a[k] = 214; a[k + 1] = 222; a[k + 2] = 240; a[k + 3] = clamp((v - 0.35) * 2.2, 0, 1) * 200;
  }
  x.putImageData(img, 0, 0); return c;
}
export function backdropTexture() {
  const W = 640, H = 180, [c, x] = mkCanvas(W, H), [e, ex] = mkCanvas(W, H);
  const ridge = (base, amp, fq, seed, col) => { for (let i = 0; i < W; i++) { const h = base + amp * (fbm(i / fq, 0.5, seed, W / fq) - 0.5) * 2; rect(x, i, Math.round(H - h), 1, Math.round(h), col); } };
  ridge(112, 40, 120, 51, '#7a88a8');
  ridge(78, 26, 70, 52, '#4c5e74');
  // torre de antena del Canal 9 sobre una colina
  const ax = 452, ay = H - 82;
  for (let j = 0; j < 70; j++) { const w = Math.round(1 + j * 0.13); rect(x, ax - w, ay - 70 + j, 1, 1, '#2a2e3a'); rect(x, ax + w, ay - 70 + j, 1, 1, '#2a2e3a'); if (j % 6 === 0) rect(x, ax - w, ay - 70 + j, w * 2 + 1, 1, '#2a2e3a'); if (j % 6 === 3) for (let k = -w; k <= w; k++) if ((k + j) % 3 === 0) rect(x, ax + k, ay - 70 + j, 1, 1, '#2a2e3a'); }
  rect(x, ax, ay - 76, 1, 6, '#2a2e3a');
  rect(ex, ax - 1, ay - 78, 3, 3, '#ff2a2a');
  // línea de pinos cercana
  for (let i = 0; i < W; i += 1) {
    const h = 34 + 10 * vnoise(i / 9, 3, 53, W / 9) + ((i * 7) % 11 === 0 ? 8 : 0);
    rect(x, i, H - h, 1, h, '#22323a');
  }
  for (let t = 0; t < W; t += 9) { const h = 44 + hash2(t, 1, 5) * 18; for (let j = 0; j < h; j++) { const w = Math.round(j * 0.28); rect(x, t - w, H - h + j, w * 2 + 1, 1, '#1c2a30'); } }
  return { canvas: c, emissive: e, antenna: [ax, ay - 77] };
}
export function starsTexture() { const [c, x] = mkCanvas(512, 200); const r = rng(77); for (let k = 0; k < 160; k++) { const v = r(); rect(x, r() * 512, r() * 200, 1, 1, v > 0.9 ? '#ffffff' : v > 0.6 ? '#c8d0ff' : '#7880a8'); } return c; }
export function cometTexture() {
  const [c, x] = mkCanvas(96, 48);
  for (let k = 0; k < 80; k++) { const t = k / 80; const px = 84 - t * 80, py = 8 + t * 34 + Math.sin(t * 5) * 2; const w = 1 + t * 6; for (let j = -w; j <= w; j++) { const a = (1 - t) * (1 - Math.abs(j) / (w + 1)); if (hash2(k, j, 4) < a * 1.3) rect(x, px + j * 0.4, py + j, 1, 1, t < 0.25 ? '#eaf6ff' : t < 0.6 ? '#9fd0ff' : '#5a7ac8'); } }
  circlePix(x, 86, 7, 3, (i, j, d) => d < 0.4 ? '#ffffff' : '#cfeaff');
  return c;
}
export function gradientTexture() { const [c, x] = mkCanvas(1, 256); for (let j = 0; j < 256; j++) rect(x, 0, j, 1, 1, `rgba(255,255,255,${(j / 255).toFixed(3)})`); return c; }
