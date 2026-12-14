// ===== Elm Street: casas de madera de dos plantas (Oregón, años 80), huecos entre casas y objetos de barrio =====
// paintHouse(B) pinta una casa (o un hueco entre casas si B.house === 'gap') como cualquier edificio:
// devuelve { canvas, emissive, x, y } en coordenadas nativas. La fachada se pinta «plana» (alzado)
// y el porche, los escalones y la marquesina se proyectan delante con P(a, b, z).
import { mkCanvas, poly, rect, crisp, outline, shade, hash2, rng, pixelText, pixelTextW, mixHex } from '../util.js';
import { TXN, TYN } from '../iso.js';
import { PERRO_PAINTERS } from './perro.js';

const OUT = '#1a1220';
const GLASS = '#26324c', GLASS_HI = '#5a6e94';
// Alturas (píxeles nativos) de una casa de dos plantas
const FOUND = 4, F1 = 34, F2 = 30, WALL = FOUND + F1 + F2;

// ---------------------------------------------------------------- texturas
// Tablas de madera solapadas (siding): 3 px por tabla, luz arriba y sombra abajo, juntas y desgaste
function siding(x, u0, v0, w, h, col, seed, dark = 0) {
  const base = dark ? shade(col, -dark) : col;
  for (let j = 0; j < h; j++) {
    const row = Math.floor((v0 + j) / 3), k = (v0 + j) % 3;
    const bc = shade(base, (hash2(row, 7, seed) - 0.5) * 0.07);
    rect(x, u0, v0 + j, w, 1, k === 2 ? shade(bc, -0.24) : k === 0 ? shade(bc, 0.07) : bc);
    if (k !== 2) for (let i = 0; i < w; i += 1) { const hh = hash2(u0 + i, v0 + j, seed); if (hh > 0.985) rect(x, u0 + i, v0 + j, 1, 1, shade(bc, -0.12)); else if (hh < 0.01) rect(x, u0 + i, v0 + j, 1, 1, shade(bc, 0.14)); }
    // juntas a tope entre tablas
    if (k === 1) for (let i = Math.floor(hash2(row, 3, seed) * 37); i < w; i += 37 + Math.floor(hash2(row, i, seed) * 20)) rect(x, u0 + i, v0 + j - 1, 1, 2, shade(bc, -0.2));
  }
}
// Tejas asfálticas: hileras de 3 px con pestañas desfasadas
function shingles(x, u0, v0, w, h, col, seed) {
  for (let j = 0; j < h; j++) {
    const row = Math.floor(j / 3), k = j % 3, off = (row & 1) * 3;
    for (let i = 0; i < w; i++) {
      const tab = Math.floor((i + off) / 6), tk = (i + off) % 6;
      let c = shade(col, (hash2(tab, row, seed) - 0.5) * 0.16);
      if (k === 2) c = shade(c, -0.3); else if (k === 0) c = shade(c, 0.08);
      if (tk === 0 && k !== 2) c = shade(c, -0.22);
      if (hash2(u0 + i, v0 + j, seed + 9) > 0.992) c = shade(c, 0.25);
      rect(x, u0 + i, v0 + j, 1, 1, c);
    }
  }
}
// Escamas de madera para el triángulo del hastial
function scales(x, u0, v0, w, h, col, seed) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const row = Math.floor(j / 4), off = (row & 1) * 2, cu = (i + off) % 4, cv = j % 4;
    let c = shade(col, (hash2(Math.floor((i + off) / 4), row, seed) - 0.5) * 0.1);
    if (cv === 3 && (cu === 0 || cu === 3)) c = shade(c, -0.25); else if (cv === 3) c = shade(c, -0.12); else if (cv === 0) c = shade(c, 0.08);
    rect(x, u0 + i, v0 + j, 1, 1, c);
  }
}
function bricks(x, u0, v0, w, h, col, seed) {
  rect(x, u0, v0, w, h, shade(col, -0.35));
  for (let j = 0; j < h; j += 3) for (let i = ((j / 3) & 1) * 2 - 2; i < w; i += 4) {
    const a = Math.max(0, i), b = Math.min(w, i + 3); if (b > a) rect(x, u0 + a, v0 + j, b - a, 2, shade(col, (hash2(i, j, seed) - 0.5) * 0.2));
  }
}
// Polígono relleno con una textura (por máscara: textura en un lienzo aparte recortada por el polígono)
function texPoly(x, pts, W, H, paint) {
  const [t, tx] = mkCanvas(W, H); paint(tx);
  tx.globalCompositeOperation = 'destination-in'; poly(tx, pts, '#000'); tx.globalCompositeOperation = 'source-over';
  x.drawImage(t, 0, 0);
}

// ---------------------------------------------------------------- ventanas
// Ventana de guillotina con marco, alféizar, cortinas y (de noche) luz en el lienzo emisivo
function houseWindow(x, ex, u, v, w, h, o) {
  const T = o.trim, r = o.r;
  // contraventanas
  if (o.shutter) for (const su of [u - 6, u + w + 2]) { rect(x, su, v, 4, h, o.shutter); rect(x, su, v, 4, 1, shade(o.shutter, 0.2)); for (let j = v + 2; j < v + h - 1; j += 2) rect(x, su + 1, j, 2, 1, shade(o.shutter, -0.3)); rect(x, su + 3, v, 1, h, shade(o.shutter, -0.35)); }
  // dintel y marco
  rect(x, u - 3, v - 4, w + 6, 2, shade(T, 0.05)); rect(x, u - 2, v - 2, w + 4, 1, shade(T, -0.25));
  rect(x, u - 2, v - 1, w + 4, h + 2, T);
  rect(x, u, v, w, h, GLASS);
  // reflejos
  for (let k = 0; k < Math.min(w, h) - 2; k += 1) if (k < 5) rect(x, u + 1 + k, v + 1 + k, 1, 1, GLASS_HI);
  rect(x, u + w - 3, v + h - 4, 1, 2, '#3a4a6a');
  // cortinas (recogidas) o persiana bajada
  const cur = o.curtain;
  const blind = r() < 0.25 ? Math.round(h * (0.3 + r() * 0.3)) : 0;
  if (blind) { rect(x, u, v, w, blind, '#e8dcc0'); for (let j = v + 1; j < v + blind; j += 2) rect(x, u, j, w, 1, '#c8b898'); rect(x, u + w / 2 - 1, v + blind, 2, 2, '#8a7a5a'); }
  for (let j = 0; j < h; j++) {
    const cw = j < h * 0.55 ? 3 : Math.max(1, 3 - Math.round((j - h * 0.55) / 2));
    rect(x, u, v + j, cw, 1, j % 3 ? cur : shade(cur, -0.15)); rect(x, u + w - cw, v + j, cw, 1, j % 3 ? cur : shade(cur, -0.15));
  }
  rect(x, u, v, w, 1, shade(cur, -0.25));
  // travesaño de la guillotina
  const mid = v + Math.floor(h / 2);
  rect(x, u, mid, w, 2, T); rect(x, u, mid + 2, w, 1, shade(T, -0.3));
  if (o.muntins) { rect(x, u + Math.floor(w / 2), v, 1, h, T); }
  // alféizar
  rect(x, u - 3, v + h + 1, w + 6, 2, shade(T, 0.08)); rect(x, u - 2, v + h + 3, w + 4, 1, shade(T, -0.35));
  // jardinera con flores
  if (o.box) { rect(x, u - 2, v + h + 4, w + 4, 4, '#7a4a2a'); rect(x, u - 2, v + h + 4, w + 4, 1, '#9a6a3a'); for (let i = 0; i < w + 4; i++) if (hash2(i, v, 5) > 0.3) rect(x, u - 2 + i, v + h + 2 - (hash2(i, v, 6) > 0.6 ? 1 : 0), 1, 2, hash2(i, v, 7) > 0.6 ? ['#ff6a8a', '#ffe23c', '#f4f0f0', '#c86ae0'][Math.floor(hash2(i, 1, v) * 4)] : '#3f8f3a'); }
  // luz por la noche
  if (o.lit) {
    const lc = o.tv ? '#8ab0ff' : o.lit === 2 ? '#ffb070' : '#ffcf7a';
    rect(ex, u, v, w, h, lc);
    if (blind) rect(ex, u, v, w, blind, shade(lc, -0.35));
    for (let j = 0; j < h; j++) { const cw = j < h * 0.55 ? 3 : Math.max(1, 3 - Math.round((j - h * 0.55) / 2)); rect(ex, u, v + j, cw, 1, shade(mixHex(lc, cur, 0.5), -0.25)); rect(ex, u + w - cw, v + j, cw, 1, shade(mixHex(lc, cur, 0.5), -0.25)); }
    rect(ex, u, mid, w, 3, '#000'); if (o.muntins) rect(ex, u + Math.floor(w / 2), v, 1, h, '#000');
    if (o.silhouette) { const cx = u + Math.floor(w / 2); rect(ex, cx - 2, v + h - 10, 5, 10, '#000'); rect(ex, cx - 1, v + h - 13, 3, 3, '#000'); rect(x, cx - 2, v + h - 10, 5, 10, '#10101a'); rect(x, cx - 1, v + h - 13, 3, 3, '#10101a'); }
    if (o.tv) for (let k = 0; k < 4; k++) rect(ex, u + 3 + k * 2, v + h - 3, 1, 1, '#d8e8ff');
  }
}
// Puerta de entrada de panel con ventanitas
function frontDoor(x, ex, u, v, col, trim, lit) {
  rect(x, u - 3, v - 3, 16, 3, shade(trim, 0.05)); rect(x, u - 2, v, 14, 26, trim);
  rect(x, u, v + 1, 10, 25, col);
  rect(x, u + 1, v + 2, 8, 1, shade(col, 0.2));
  for (let k = 0; k < 3; k++) { rect(x, u + 1 + k * 3, v + 3, 2, 4, GLASS); if (lit) rect(ex, u + 1 + k * 3, v + 3, 2, 4, '#ffd890'); }
  rect(x, u + 1, v + 9, 3, 6, shade(col, -0.2)); rect(x, u + 6, v + 9, 3, 6, shade(col, -0.2));
  rect(x, u + 1, v + 17, 3, 7, shade(col, -0.2)); rect(x, u + 6, v + 17, 3, 7, shade(col, -0.2));
  rect(x, u + 8, v + 14, 1, 2, '#e0c060');
}

// ---------------------------------------------------------------- abeto de Douglas (para huecos y bosque)
export function firTree(x, cx, by, h, seed, cols) {
  const r = rng(seed);
  const [base, lt, dk] = cols || ['#2c5a3a', '#4a7e4a', '#1a3a28'];
  rect(x, cx - 1, by - Math.round(h * 0.25), 3, Math.round(h * 0.25), '#4a3020'); rect(x, cx - 1, by - Math.round(h * 0.25), 1, Math.round(h * 0.25), '#6a4a30');
  const tiers = Math.max(4, Math.round(h / 9));
  for (let t = 0; t < tiers; t++) {
    const tt = t / (tiers - 1), top = by - h + Math.round(tt * h * 0.72), hh = Math.round(h * 0.26), half = Math.round(2 + tt * h * 0.24);
    for (let j = 0; j < hh; j++) {
      const w = Math.round(half * (j / hh) * (0.85 + r() * 0.3));
      for (let i = -w; i <= w; i++) {
        const hsh = hash2(cx + i, top + j, seed);
        let c = base;
        if (i < -w * 0.35 && hsh > 0.35) c = lt; else if (i > w * 0.4 || j > hh - 2) c = dk;
        if (hsh > 0.95) c = lt;
        if (j === hh - 1 && hash2(i, t, seed) > 0.5) continue;
        rect(x, cx + i, top + j, 1, 1, c);
      }
    }
  }
}

// ---------------------------------------------------------------- casa
export function paintHouse(B) {
  const { x0, x1, D } = B;
  const fy = B.front ?? D - 1;
  const PAD = B.house === 'gap' ? 30 : 12;
  const HT = 150;
  const minX = TXN * x0 - PAD, maxX = TXN * x1 + PAD, minY = TYN * fy - HT - 8, maxY = TYN * (D + 1.2) + 6;
  const [c, x] = mkCanvas(maxX - minX, maxY - minY), [e, ex] = mkCanvas(maxX - minX, maxY - minY);
  const P = (a, b, z = 0) => [TXN * a - minX, TYN * b - z - minY];
  if (B.house === 'gap') { paintGapYard(B, x, ex, P, fy); crisp(c); outline(c, OUT, false); crisp(e); return { canvas: c, emissive: e, x: minX, y: minY }; }

  const FW = maxX - minX, G = HT; // lienzo plano: v = G es el suelo en el plano de la fachada
  const [f, fx] = mkCanvas(FW, HT), [fe, fex] = mkCanvas(FW, HT);
  const U = a => Math.round(TXN * (a - x0) + PAD); // tile -> u en el lienzo plano
  const r = rng((B.seed || 7) * 31);
  const T = B.trim || '#f2eee2', S = B.siding, R = B.roof || '#4a4450';
  const [b0, b1] = (B.body || [x0 + 0.2, x1 - 0.2]).map(U);
  const curtains = B.curtains || ['#e8e0c8', '#d88a8a', '#a8c8e0', '#e8d080'];
  const lit = () => (r() < (B.litChance ?? 0.6) ? (r() < 0.25 ? 2 : 1) : 0);

  // ---- garaje (ala de una planta) detrás del cuerpo principal en el dibujo
  if (B.garage) {
    const g = B.garage, ga = U(g.a0), gb = U(g.a1), gH = FOUND + 36, gw = gb - ga;
    siding(fx, ga, G - gH, gw, gH, shade(S, -0.04), B.seed + 5);
    rect(fx, ga, G - FOUND, gw, FOUND, '#8a8a88'); rect(fx, ga, G - FOUND, gw, 1, '#a8a8a4');
    // tejado del garaje (faldón visto de frente)
    const rh = 14;
    texPoly(fx, [[ga - 4, G - gH], [gb + 4, G - gH], [gb - 2, G - gH - rh], [ga + 2, G - gH - rh]], FW, HT, t => shingles(t, 0, 0, FW, HT, shade(R, 0.04), B.seed + 6));
    rect(fx, ga - 4, G - gH, gw + 8, 2, T); rect(fx, ga - 3, G - gH + 2, gw + 6, 1, shade(S, -0.45));
    // puerta basculante
    const dw = Math.min(gw - 10, 40), du = ga + Math.round((gw - dw) / 2), dh = 27, dv = G - FOUND - dh + 3;
    rect(fx, du - 3, dv - 3, dw + 6, dh + 3, T);
    const gc = g.color || '#e8e2d2';
    rect(fx, du, dv, dw, dh, gc);
    for (let i = du + 2; i < du + dw - 1; i += 3) rect(fx, i, dv + 1, 1, dh - 2, shade(gc, -0.16));
    rect(fx, du, dv + 6, dw, 1, shade(gc, -0.3)); rect(fx, du, dv, dw, 1, shade(gc, 0.2));
    for (let k = 0; k < 4; k++) { const wu = du + 4 + k * Math.floor((dw - 8) / 4); rect(fx, wu, dv + 2, Math.floor((dw - 8) / 4) - 2, 3, GLASS); }
    rect(fx, du + Math.floor(dw / 2) - 2, dv + dh - 6, 4, 1, '#6a6a6a');
    // canasta de baloncesto
    if (g.hoop) {
      const hu = du + Math.floor(dw / 2);
      rect(fx, hu - 9, G - gH - 18, 18, 12, '#f4f4f0'); rect(fx, hu - 9, G - gH - 18, 18, 1, '#c8c8c8'); rect(fx, hu - 4, G - gH - 13, 8, 6, '#c83a2a'); rect(fx, hu - 3, G - gH - 12, 6, 4, '#f4f4f0');
      rect(fx, hu - 5, G - gH - 6, 10, 1, '#e86a1a'); for (let k = 0; k < 4; k++) rect(fx, hu - 4 + k * 2 + (k > 1 ? 1 : 0), G - gH - 5 + (k & 1), 1, 4, '#e8e8e8');
    }
    // farol del garaje
    rect(fx, du - 7, dv + 4, 3, 4, '#2a2a2a'); rect(fx, du - 6, dv + 5, 1, 2, '#f4d890'); if (g.light) rect(fex, du - 7, dv + 4, 3, 4, '#ffe0a0');
  }

  // ---- tejado y hastial (antes que las paredes para que el alero quede por delante)
  const wTop = G - WALL, bw = b1 - b0, mid = Math.round((b0 + b1) / 2);
  const ov = 5; // vuelo del alero
  let ridgeV;
  if (B.roofType === 'gable') {
    const rise = Math.round(bw * 0.33);
    ridgeV = wTop - rise;
    // triángulo del hastial con escamas o tablas
    const tri = [[b0, wTop], [mid, ridgeV + 3], [b1, wTop]];
    texPoly(fx, tri, FW, HT, t => B.scales ? scales(t, 0, 0, FW, HT, shade(S, 0.08), B.seed + 2) : siding(t, 0, 0, FW, HT, S, B.seed + 2));
    // faldones (bandas de teja inclinadas) y tablas de remate
    const th = 5;
    for (const sgn of [-1, 1]) {
      const ex0 = sgn < 0 ? b0 - ov : b1 + ov, ev = wTop + Math.round(ov * rise / (bw / 2));
      const band = [[ex0, ev], [mid, ridgeV], [mid, ridgeV - th], [ex0, ev - th]];
      texPoly(fx, band, FW, HT, t => shingles(t, 0, 0, FW, HT, R, B.seed + 3 + sgn));
      for (let i = 0; i <= Math.abs(mid - ex0); i++) { const uu = ex0 + sgn * -i, vv = Math.round(ev + (ridgeV - ev) * (i / Math.abs(mid - ex0))); rect(fx, uu, vv, 1, 2, T); rect(fx, uu, vv + 2, 1, 1, shade(S, -0.45)); }
    }
    rect(fx, mid - 1, ridgeV - th - 1, 3, 2, shade(R, -0.2));
    // ventana del desván
    const gv = wTop - Math.round(rise * 0.55);
    if (B.gableWin === 'round') {
      for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = i * i + j * j; if (d <= 25) rect(fx, mid + i, gv + j, 1, 1, d > 16 ? T : (i === 0 || j === 0) ? T : GLASS); }
      if (B.atticLit) for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j <= 16 && i && j) rect(fex, mid + i, gv + j, 1, 1, '#ffb060');
    } else {
      houseWindow(fx, fex, mid - 5, gv - 6, 10, 10, { trim: T, curtain: curtains[0], r, lit: B.atticLit ? 1 : 0, muntins: true });
    }
  } else {
    // tejado a dos aguas con la cumbrera paralela a la calle: se ve el faldón delantero
    const rise = B.rise || 25;
    ridgeV = wTop - rise;
    const band = [[b0 - ov, wTop + 1], [b1 + ov, wTop + 1], [b1 - 6, ridgeV], [b0 + 6, ridgeV]];
    texPoly(fx, band, FW, HT, t => shingles(t, 0, 0, FW, HT, R, B.seed + 3));
    // hastiales laterales vistos en escorzo (línea de remate)
    for (let j = 0; j <= rise; j++) { const t = j / rise; rect(fx, Math.round(b0 - ov + (11) * t), wTop + 1 - j, 2, 1, T); rect(fx, Math.round(b1 + ov - 11 * t) - 1, wTop + 1 - j, 2, 1, T); }
    rect(fx, b0 + 6, ridgeV - 2, bw - 12, 2, shade(R, -0.25)); rect(fx, b0 + 6, ridgeV - 2, bw - 12, 1, shade(R, 0.1));
    // buhardillas
    const nd = B.dormers || 0;
    for (let k = 0; k < nd; k++) {
      const du = Math.round(b0 + (k + 0.5) * bw / nd), dw = 18, dv = wTop - rise + 6, dh = rise - 4;
      siding(fx, du - dw / 2, dv, dw, dh, S, B.seed + 11 + k);
      const pk = dv - 8;
      texPoly(fx, [[du - dw / 2 - 3, dv + 1], [du, pk - 2], [du + dw / 2 + 3, dv + 1], [du + dw / 2 + 3, dv + 4], [du, pk + 2], [du - dw / 2 - 3, dv + 4]], FW, HT, t => shingles(t, 0, 0, FW, HT, R, B.seed + 12));
      for (let i = 0; i <= dw / 2 + 2; i++) { rect(fx, du - i, pk + 2 + Math.round(i * 10 / (dw / 2 + 3)), 1, 1, T); rect(fx, du + i, pk + 2 + Math.round(i * 10 / (dw / 2 + 3)), 1, 1, T); }
      houseWindow(fx, fex, du - 5, dv + 5, 10, 11, { trim: T, curtain: curtains[(k + 2) % curtains.length], r, lit: lit(), muntins: true });
      ridgeV = Math.min(ridgeV, pk - 2);
    }
    rect(fx, b0 - ov, wTop, bw + ov * 2, 2, T);
  }

  // ---- paredes
  siding(fx, b0, wTop, bw, WALL - FOUND, S, B.seed || 7);
  // sombra del alero
  rect(fx, b0, wTop + (B.roofType === 'gable' ? 0 : 2), bw, 2, shade(S, -0.4));
  // esquineros, imposta entre plantas y friso
  rect(fx, b0, wTop, 3, WALL - FOUND, T); rect(fx, b1 - 3, wTop, 3, WALL - FOUND, T); rect(fx, b1 - 1, wTop, 1, WALL - FOUND, shade(T, -0.25));
  const belt = G - FOUND - F1;
  rect(fx, b0, belt - 1, bw, 3, T); rect(fx, b0, belt + 2, bw, 1, shade(S, -0.35));
  // bajante del canalón
  rect(fx, b1 - 5, wTop + 2, 1, WALL - FOUND - 2, '#c8c8c0'); rect(fx, b1 - 6, G - FOUND - 3, 3, 2, '#c8c8c0');
  // zócalo de hormigón
  rect(fx, b0 - 1, G - FOUND, bw + 2, FOUND, '#8e8a84'); rect(fx, b0 - 1, G - FOUND, bw + 2, 1, '#aaa69e');
  for (let i = b0 + 3; i < b1; i += 9) rect(fx, i, G - FOUND + 1, 1, FOUND - 1, '#76726c');
  // ventanuco del sótano
  if (B.basement) { const bu = b1 - 22; rect(fx, bu, G - FOUND + 1, 8, 3, '#1a1a22'); }

  // ---- chimenea
  if (B.chimney) {
    const cu = B.chimney === 'L' ? b0 + 10 : b1 - 18, cw = 9, top = Math.min(ridgeV, wTop - 20) - 10;
    bricks(fx, cu, top, cw, wTop - top + 2, B.brick || '#9a4a3a', B.seed + 4);
    rect(fx, cu - 1, top - 2, cw + 2, 3, '#6a6a6a'); rect(fx, cu - 1, top - 2, cw + 2, 1, '#8a8a8a');
    rect(fx, cu + 2, top - 4, 2, 2, '#3a3a3a'); rect(fx, cu + 5, top - 4, 2, 2, '#3a3a3a');
  }
  // ---- antena de televisión
  if (B.antenna) {
    const au = B.antenna === 'L' ? b0 + 22 : b1 - 30, top = ridgeV - 30;
    rect(fx, au, top, 1, ridgeV - top + 2, '#8a8e96');
    for (let k = 0; k < 4; k++) { const w = 12 - k * 2, vv = top + 2 + k * 4; rect(fx, au - w / 2, vv, w + 1, 1, '#8a8e96'); rect(fx, au - w / 2, vv + 1, 1, 1, '#5a5e66'); rect(fx, au + w / 2, vv + 1, 1, 1, '#5a5e66'); }
    rect(fx, au - 1, ridgeV - 2, 3, 3, '#5a5e66');
  }

  // ---- ventanas planta alta
  const nUp = B.upWins || Math.max(2, Math.round(bw / 38));
  for (let k = 0; k < nUp; k++) {
    const wu = Math.round(b0 + (k + 0.5) * bw / nUp) - 6;
    houseWindow(fx, fex, wu, belt - 25, 12, 17, { trim: T, curtain: curtains[(k + B.seed) % curtains.length], shutter: B.shutters, r, lit: B.silhouette === k ? 2 : lit(), box: false, silhouette: B.silhouette === k });
  }
  // ---- puerta y ventanas planta baja
  const du = U(B.door) - 5, dv = G - FOUND - 26;
  frontDoor(fx, fex, du, dv, B.doorColor || '#7a2a2a', T, B.doorLit !== false);
  if (B.num) { rect(fx, du + 14, dv + 4, pixelTextW(B.num) + 2, 7, '#2a2a2a'); pixelText(fx, B.num, du + 15, dv + 5, '#e8d890'); }
  const downs = B.downWins || [];
  for (const [k, a] of downs.entries()) {
    const wu = U(a) - 7;
    houseWindow(fx, fex, wu, G - FOUND - 28, 14, 18, { trim: T, curtain: curtains[(k + 1 + B.seed) % curtains.length], shutter: B.shutters, r, lit: B.tvWin === k ? 1 : lit(), tv: B.tvWin === k, box: B.boxes && !B.porch, muntins: true });
  }
  // farol junto a la puerta
  if (B.porchLight) {
    const lu = du + 13, lv = dv + 12;
    rect(fx, lu, lv, 4, 6, '#2a2a2a'); rect(fx, lu + 1, lv + 1, 2, 4, '#f4e4a0'); rect(fx, lu + 1, lv - 1, 2, 1, '#2a2a2a');
    rect(fex, lu, lv, 4, 6, '#ffe8a8'); rect(fex, lu - 1, lv + 1, 6, 4, '#ffd890');
  }

  // ---- sombra del porche sobre la pared
  if (B.porch) {
    const pa = U(B.porch[0]), pb = U(B.porch[1]);
    const img = fx.getImageData(pa, G - 42, pb - pa, 37), d = img.data;
    for (let i = 0; i < d.length; i += 4) { d[i] *= 0.72; d[i + 1] *= 0.72; d[i + 2] *= 0.78; }
    fx.putImageData(img, pa, G - 42);
  }

  // fachada plana sobre el plano y = fy
  const [ox, oy] = P(x0, fy, HT); x.drawImage(f, Math.round(ox - PAD), Math.round(oy)); ex.drawImage(fe, Math.round(ox - PAD), Math.round(oy));

  // ---- porche proyectado
  if (B.porch) paintPorch(x, ex, P, B, fy, T, R);
  else {
    // escalón de hormigón ante la puerta
    const a = B.door;
    for (let k = 0; k < 2; k++) { const bb = fy + k * 0.18; poly(x, [P(a - 0.5, bb, 5 - k * 2.5), P(a + 0.5, bb, 5 - k * 2.5), P(a + 0.5, bb + 0.18, 5 - k * 2.5), P(a - 0.5, bb + 0.18, 5 - k * 2.5)], '#b8b4ac'); poly(x, [P(a - 0.5, bb + 0.18, 0), P(a + 0.5, bb + 0.18, 0), P(a + 0.5, bb + 0.18, 5 - k * 2.5), P(a - 0.5, bb + 0.18, 5 - k * 2.5)], '#8e8a84'); }
    // marquesina sobre la puerta
    poly(x, [P(a - 0.55, fy, 36), P(a + 0.55, fy, 36), P(a + 0.55, fy + 0.5, 33), P(a - 0.55, fy + 0.5, 33)], shade(R, 0.05));
    poly(x, [P(a - 0.55, fy + 0.5, 31), P(a + 0.55, fy + 0.5, 31), P(a + 0.55, fy + 0.5, 33), P(a - 0.55, fy + 0.5, 33)], T);
    for (const s of [-0.5, 0.45]) { const [bx, by] = P(a + s, fy + 0.02, 31); rect(x, bx, by, 1, 5, T); }
  }
  crisp(c); outline(c, OUT, false); crisp(e);
  return { canvas: c, emissive: e, x: minX, y: minY };
}

// Porche delantero: tarima con celosía, columnas, barandilla, tejadillo y escalones
function paintPorch(x, ex, P, B, fy, T, R) {
  const [a0, a1] = B.porch, b1 = fy + 0.95, deck = 6, zR = 42, zF = 36;
  const wood = B.deck || '#8a6a50';
  // tarima
  poly(x, [P(a0, fy, deck), P(a1, fy, deck), P(a1, b1, deck), P(a0, b1, deck)], wood);
  for (let a = a0 + 0.1; a < a1; a += 0.19) { const [px, py] = P(a, fy, deck); rect(x, px, py, 1, 6, shade(wood, -0.18)); }
  // faldón de celosía
  const [lx, ly] = P(a0, b1, deck), [rx] = P(a1, b1, deck);
  rect(x, lx, ly, rx - lx, deck, T); rect(x, lx, ly, rx - lx, 1, shade(T, 0.1));
  for (let i = lx + 1; i < rx - 1; i++) for (let j = ly + 2; j < ly + deck; j++) if (((i + j) % 4 === 0) || ((i - j + 400) % 4 === 0)) {} else if ((i + j) % 2) rect(x, i, j, 1, 1, '#2a2420');
  // columnas
  const ncol = Math.max(2, Math.round((a1 - a0) / 1.6) + 1), cols = [];
  for (let k = 0; k < ncol; k++) cols.push(a0 + 0.12 + k * (a1 - a0 - 0.3) / (ncol - 1));
  // barandilla (no delante de la escalera)
  const sA = B.door - 0.55, sB = B.door + 0.55;
  const rail = (za, zb) => { for (let a = a0 + 0.1; a < a1 - 0.1; a += 1 / 16) { if (a > sA && a < sB) continue; const [px, py] = P(a, b1 - 0.06, za); rect(x, px, py - (zb - za), 1, zb - za, T); } };
  for (let a = a0 + 0.12; a < a1 - 0.1; a += 3 / 16) { if (a > sA && a < sB) continue; const [px, py] = P(a, b1 - 0.06, deck + 13); rect(x, px, py, 1, 13, shade(T, -0.08)); }
  rail(deck + 13, deck + 15); rail(deck + 2, deck + 3);
  // tejadillo (faldón inclinado hacia la calle) y su frente
  const ra = a0 - 0.15, rb = a1 + 0.15, rbF = fy + 1.0;
  const [q0x, q0y] = P(ra, fy, zR), [q1x] = P(rb, fy, zR), [, q2y] = P(rb, rbF, zF);
  const sh = (i, j) => { const row = Math.floor(j / 3), off = (row & 1) * 3, tab = Math.floor((i + off) / 6); let cc = shade(R, (hash2(tab, row, B.seed) - 0.5) * 0.16); if (j % 3 === 2) cc = shade(cc, -0.3); return cc; };
  for (let j = 0; j <= q2y - q0y; j++) for (let i = q0x; i < q1x; i++) rect(x, i, q0y + j, 1, 1, sh(i, j));
  const [fx0, fy0] = P(ra, rbF, zF);
  rect(x, fx0, fy0, q1x - q0x, 4, T); rect(x, fx0, fy0 + 3, q1x - q0x, 1, shade(T, -0.3));
  for (const a of cols) {
    const [cx, cy] = P(a, b1 - 0.1, deck);
    const top = P(a, rbF - 0.05, zF)[1] + 4;
    rect(x, cx - 1, top, 4, cy - top, T); rect(x, cx - 1, top, 1, cy - top, shade(T, 0.2)); rect(x, cx + 2, top, 1, cy - top, shade(T, -0.28));
    rect(x, cx - 2, cy - 3, 6, 3, shade(T, -0.05)); rect(x, cx - 2, top, 6, 2, shade(T, -0.05));
  }
  // luz del porche (bombilla bajo el tejadillo)
  if (B.porchLight) { const [bx, by] = P(B.door, fy + 0.6, zF - 1); rect(x, bx - 1, by, 3, 2, '#f4e4a0'); rect(ex, bx - 1, by, 3, 2, '#fff0b0'); rect(ex, bx - 2, by + 2, 5, 1, '#ffd890'); }
  // escalones
  const a = B.door;
  for (let k = 0; k < 3; k++) {
    const bb = b1 + k * 0.14, zt = deck - k * 2;
    poly(x, [P(a - 0.48, bb, zt), P(a + 0.48, bb, zt), P(a + 0.48, bb + 0.14, zt), P(a - 0.48, bb + 0.14, zt)], shade(wood, 0.12));
    poly(x, [P(a - 0.48, bb + 0.14, 0), P(a + 0.48, bb + 0.14, 0), P(a + 0.48, bb + 0.14, zt), P(a - 0.48, bb + 0.14, zt)], shade(wood, -0.15));
  }
  // mecedora / maceta en el porche
  if (B.porchExtra === 'swing') { const sx = a1 - 1.1; const [p0x, p0y] = P(sx, fy + 0.4, deck); rect(x, p0x, p0y - 8, 16, 2, '#c8a070'); rect(x, p0x, p0y - 14, 16, 1, '#a88050'); for (let i = 0; i < 16; i += 3) rect(x, p0x + i, p0y - 14, 1, 6, '#a88050'); rect(x, p0x + 1, p0y - 30, 1, 22, '#5a5a5a'); rect(x, p0x + 14, p0y - 30, 1, 22, '#5a5a5a'); }
  if (B.porchExtra === 'plants') for (const pa of [a0 + 0.35, a1 - 0.35]) { const [px, py] = P(pa, fy + 0.5, deck); rect(x, px - 3, py - 6, 6, 6, '#b8603a'); for (let k = 0; k < 14; k++) rect(x, px - 4 + hash2(k, 1, 3) * 8, py - 12 + hash2(k, 2, 3) * 6, 1, 1, k % 4 ? '#3f8f3a' : '#ff6a8a'); }
}

// ---------------------------------------------------------------- huecos entre casas: patios traseros y bosque
function paintGapYard(B, x, ex, P, fy) {
  const r = rng(B.seed * 17 + 3);
  const { x0, x1 } = B;
  if (B.woods) {
    // fin de la calle: bosque de abetos cerrado
    for (let k = 0; k < 14; k++) { const a = x0 - 1 + r() * (x1 - x0 + 2), b = 0.3 + r() * 2.8; const [cx, cy] = P(a, b, 0); firTree(x, cx, cy, 70 + r() * 60, B.seed + k, k % 3 ? null : ['#24503a', '#3e7046', '#163222']); }
    return;
  }
  // árboles de fondo (abetos que asoman por detrás)
  const nf = B.firs ?? 2;
  for (let k = 0; k < nf; k++) { const a = x0 + (k + 0.5) * (x1 - x0) / nf + (r() - 0.5) * 0.6, [cx, cy] = P(a, 0.6 + r(), 0); firTree(x, cx, cy, 90 + r() * 45, B.seed * 5 + k); }
  // valla de madera del patio trasero
  if (B.fence !== false) {
    const fc = B.fence || '#9a7a58', [fx0, fy0] = P(x0 - 0.3, 2.2, 0), [fx1] = P(x1 + 0.3, 2.2, 0), h = 22;
    for (let i = fx0; i < fx1; i++) { const slat = Math.floor((i - fx0) / 4); const cc = shade(fc, (hash2(slat, 1, B.seed) - 0.5) * 0.18); rect(x, i, fy0 - h + ((i - fx0) % 4 === 0 ? 0 : 1), 1, h, (i - fx0) % 4 === 3 ? shade(cc, -0.25) : cc); }
    rect(x, fx0, fy0 - h + 5, fx1 - fx0, 1, shade(fc, -0.35)); rect(x, fx0, fy0 - 6, fx1 - fx0, 1, shade(fc, -0.35));
  }
  // cosas del patio
  if (B.shed) { const [sx, sy] = P(x0 + 0.2, 2.9, 0); rect(x, sx, sy - 24, 26, 24, '#a85a3a'); for (let i = 0; i < 26; i += 3) rect(x, sx + i, sy - 24, 1, 24, '#8a4a2e'); poly(x, [[sx - 2, sy - 24], [sx + 13, sy - 33], [sx + 28, sy - 24]], '#4a4450'); rect(x, sx + 9, sy - 16, 8, 16, '#6a3a22'); rect(x, sx + 9, sy - 16, 8, 1, '#f4efe4'); }
  if (B.clothes) { const [cx0, cy0] = P(x0 + 0.1, 3.0, 26), [cx1] = P(x1 - 0.1, 3.0, 26); rect(x, cx0, cy0, 1, 26, '#6a6a6a'); rect(x, cx1, cy0, 1, 26, '#6a6a6a'); rect(x, cx0, cy0 + 1, cx1 - cx0, 1, '#d8d8d8'); const cl = ['#f4f0e6', '#c8283c', '#3a6ab0', '#ffe23c', '#f4f0e6']; let i = cx0 + 3; for (const col of cl) { const w = 4 + Math.floor(r() * 4), h = 5 + Math.floor(r() * 6); rect(x, i, cy0 + 2, w, h, col); rect(x, i, cy0 + 2, w, 1, shade(col, -0.2)); i += w + 2; if (i > cx1 - 6) break; } }
  if (B.swing) { const [sx, sy] = P(x0 + 0.3, 2.9, 0); for (const d of [0, 22]) { rect(x, sx + d, sy - 28, 1, 28, '#c83a2a'); rect(x, sx + d + 3, sy - 28, 1, 28, '#c83a2a'); } rect(x, sx, sy - 29, 26, 2, '#c83a2a'); for (const d of [7, 15]) { rect(x, sx + d, sy - 27, 1, 18, '#9a9a9a'); rect(x, sx + d + 3, sy - 27, 1, 18, '#9a9a9a'); rect(x, sx + d - 1, sy - 9, 6, 2, '#2a2a2a'); } }
}

// ---------------------------------------------------------------- objetos del barrio (se mezclan en PAINTERS)
// Cada pintor recibe o = { x, ex, P, ... } igual que los de props.js. grow() agranda el lienzo si hace falta.
function grow(o, w, h, ox, oy) {
  const [c, x] = mkCanvas(w, h), [e, ex] = mkCanvas(w, h);
  Object.assign(o, { c, x, e, ex, ox, oy, P: (a, b, z = 0) => [ox + TXN * a, oy + TYN * b - z] });
}
export const CASAS_PAINTERS = {
  ...PERRO_PAINTERS, // Toby, animado (art/perro.js)
  // valla de estacas (un tile); p.color, p.post (poste al principio), p.end (poste al final)
  picket(o, p) {
    const { x, P } = o, col = p.color || '#f2eee2', dk = shade(col, -0.25);
    const [l, ly] = P(0, 0.5, 0);
    for (let i = 0; i < 16; i += 3) { const h = 12; rect(x, l + i, ly - h, 2, h, col); rect(x, l + i + 1, ly - h, 1, h, shade(col, -0.1)); rect(x, l + i, ly - h - 1, 1, 1, col); rect(x, l + i + 1, ly - h - 1, 1, 1, dk); }
    for (const z of [3, 9]) rect(x, l, ly - z - 1, 16, 1, dk);
    if (p.post !== false) { rect(x, l - 1, ly - 15, 3, 15, col); rect(x, l - 2, ly - 16, 5, 2, shade(col, 0.1)); }
    if (p.end) { rect(x, l + 15, ly - 15, 3, 15, col); rect(x, l + 14, ly - 16, 5, 2, shade(col, 0.1)); }
  },
  // buzón rural sobre poste: p.color, p.num, p.flag (banderita levantada)
  rmail(o, p) {
    const { x, P } = o, col = p.color || '#4a4a52';
    const [bx, by] = P(0.5, 0.5, 0);
    rect(x, bx - 1, by - 18, 3, 18, p.post || '#6a4a30'); rect(x, bx - 1, by - 18, 1, 18, '#8a6a48');
    rect(x, bx - 7, by - 20, 14, 2, p.post || '#6a4a30');
    rect(x, bx - 6, by - 26, 12, 6, col); rect(x, bx - 5, by - 27, 10, 1, col); rect(x, bx - 5, by - 26, 10, 1, shade(col, 0.25)); rect(x, bx - 6, by - 21, 12, 1, shade(col, -0.3));
    rect(x, bx + 5, by - 26, 1, 6, shade(col, -0.35));
    if (p.num) pixelText(x, p.num, bx - 4, by - 25, p.numColor || '#f4f0e6');
    if (p.flag) { rect(x, bx - 7, by - 33, 1, 9, '#c8283c'); rect(x, bx - 7, by - 33, 4, 3, '#e83a3a'); } else rect(x, bx - 7, by - 24, 5, 1, '#c8283c');
  },
  // bici BMX roja tirada en el césped (o de pie con la pata de cabra)
  bike(o, p) {
    const { x, P } = o, col = p.color || '#d8282c';
    const [bx, by] = P(0.1, 0.6, 0);
    const wheel = (cx, cy) => { for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = i * i + j * j; if (d <= 25 && d >= 15) rect(x, cx + i, cy + j, 1, 1, '#1a1a1e'); else if (d <= 2) rect(x, cx + i, cy + j, 1, 1, '#c8ccd4'); else if (d < 15 && (i === 0 || j === 0 || i === j || i === -j)) rect(x, cx + i, cy + j, 1, 1, '#9aa0a8'); } };
    const w1 = [bx + 4, by - 6], w2 = [bx + 22, by - 6];
    wheel(...w1); wheel(...w2);
    const line = (ax, ay, cx, cy, cc) => { const n = Math.max(Math.abs(cx - ax), Math.abs(cy - ay)); for (let k = 0; k <= n; k++) rect(x, Math.round(ax + (cx - ax) * k / n), Math.round(ay + (cy - ay) * k / n), 1, 2, cc); };
    const pedal = [bx + 12, by - 6], seat = [bx + 10, by - 15], head = [bx + 20, by - 15];
    line(...w1, ...pedal, col); line(...pedal, ...seat, col); line(...seat, ...head, col); line(...pedal, ...head, col); line(...head, ...w2, '#a8acb4'); line(...w1, ...seat, col);
    rect(x, seat[0] - 3, seat[1] - 2, 6, 2, '#1a1a1e'); line(head[0], head[1], head[0] + 1, head[1] - 4, '#a8acb4'); rect(x, head[0] - 2, head[1] - 5, 5, 1, '#1a1a1e');
    rect(x, pedal[0] - 2, pedal[1] + 1, 4, 1, '#3a3a3a'); line(pedal[0], pedal[1], pedal[0] - 3, pedal[1] + 6, '#6a6a6a');
    rect(x, bx + 13, by - 11, 4, 2, '#ffe23c');
  },
  // perro + caseta; p.name
  dog(o, p) {
    const { x, P } = o;
    const [hx, hy] = P(0.05, 0.4, 0);
    // caseta
    rect(x, hx, hy - 16, 18, 16, '#b84a32'); for (let i = 0; i < 18; i += 3) rect(x, hx + i, hy - 16, 1, 16, '#943a26');
    poly(x, [[hx - 2, hy - 16], [hx + 9, hy - 24], [hx + 20, hy - 16]], '#4a3a3a'); rect(x, hx - 2, hy - 16, 22, 1, '#2a2020');
    rect(x, hx + 5, hy - 11, 8, 11, '#1a1410'); rect(x, hx + 5, hy - 11, 8, 1, '#2a2018');
    if (p.name) { rect(x, hx + 3, hy - 21, pixelTextW(p.name) + 2, 6, '#f4e8c8'); pixelText(x, p.name, hx + 4, hy - 20, '#5a2a1a'); }
    // caseta vacía: cadena suelta y cuenco volcado
    if (p.empty) { const [dx, dy] = P(0.95, 0.7, 0); for (let k = 0; k < 10; k++) rect(x, hx + 12 + k, hy - 2 + ((k & 1) ? 1 : 0), 1, 1, '#9a9a9a'); rect(x, dx - 2, dy - 2, 6, 2, '#3a6ab0'); rect(x, dx - 1, dy - 3, 3, 1, '#8ab0e0'); return; }
    // p.solo: solo caseta y cuenco (el perro va aparte, animado: prop 'toby')
    if (p.solo) { const [dx, dy] = P(0.95, 0.7, 0); rect(x, dx - 14, dy - 2, 6, 2, '#3a6ab0'); rect(x, dx - 13, dy - 3, 4, 1, '#8ab0e0'); return; }
    // perro sentado, de perfil (mira a la derecha)
    const [dx, dy] = P(0.95, 0.7, 0), fur = p.fur || '#c8a070', dk = shade(fur, -0.35);
    rect(x, dx - 4, dy - 9, 8, 8, fur); rect(x, dx - 5, dy - 3, 10, 3, fur); rect(x, dx - 4, dy - 9, 1, 8, dk);
    rect(x, dx + 1, dy - 14, 6, 6, fur); rect(x, dx + 6, dy - 11, 3, 3, fur); rect(x, dx + 8, dy - 11, 1, 1, '#1a1a1a');
    rect(x, dx + 1, dy - 15, 2, 4, dk); rect(x, dx + 4, dy - 12, 1, 1, '#1a1a1a');
    rect(x, dx + 1, dy - 8, 5, 1, '#c8283c'); rect(x, dx + 3, dy - 7, 1, 1, '#ffe23c');
    rect(x, dx + 2, dy - 3, 2, 3, fur); rect(x, dx + 5, dy - 3, 2, 3, fur);
    rect(x, dx - 7, dy - 7, 3, 1, fur); rect(x, dx - 8, dy - 9, 1, 2, fur);
    rect(x, dx + 7, dy - 9, 2, 1, '#e86a7a');
    // cuenco
    rect(x, dx - 14, dy - 2, 6, 2, '#3a6ab0'); rect(x, dx - 13, dy - 3, 4, 1, '#8ab0e0');
  },
  // abeto de Douglas; p.h altura, p.dark
  fir(o, p) {
    const h = p.h || 90; grow(o, 70, h + 30, 35, h + 8);
    const [cx, cy] = o.P(0.5, 0.5, 0);
    firTree(o.x, cx, cy, h, p.seed || 5, p.dark ? ['#24503a', '#3e7046', '#163222'] : null);
  },
  // rododendro / arbusto redondo con flores
  shrub(o, p) {
    const { x, P } = o, fl = p.flower;
    const [cx, cy] = P(0.5, 0.5, 0), w = p.w || 9, h = p.h || 8;
    for (let j = -h; j <= 0; j++) for (let i = -w; i <= w; i++) {
      const d = (i * i) / (w * w) + ((j + h * 0.5) * (j + h * 0.5)) / (h * h * 0.3); if (d > 1.05 || hash2(i, j, 4) > 0.97) continue;
      const hh = hash2(cx + i, cy + j, 8);
      let c = (i + j) < -w * 0.4 ? '#5fa04a' : (i - j) > w * 0.7 ? '#24502a' : '#3a7a38';
      if (fl && hh > 0.78) c = hh > 0.92 ? shade(fl, 0.3) : fl;
      rect(x, cx + i, cy + j - 1, 1, 1, c);
    }
  },
  // flamenco rosa de plástico
  flamingo(o) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0), pk = '#ff7ab0', dk = '#d84a88';
    rect(x, cx, cy - 6, 1, 6, '#2a2a2a'); rect(x, cx + 2, cy - 6, 1, 6, '#2a2a2a');
    rect(x, cx - 2, cy - 9, 6, 3, pk); rect(x, cx - 3, cy - 9, 2, 2, dk); rect(x, cx - 1, cy - 7, 4, 1, dk);
    rect(x, cx + 3, cy - 14, 1, 5, pk); rect(x, cx + 3, cy - 15, 3, 2, pk); rect(x, cx + 5, cy - 14, 1, 2, '#1a1a1a'); rect(x, cx + 4, cy - 15, 1, 1, '#1a1a1a');
  },
  // aspersor girando con chorros de agua
  sprinkler(o) {
    const { x, ex, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    rect(x, cx - 2, cy - 3, 5, 3, '#5a6a5a'); rect(x, cx, cy - 6, 1, 3, '#8a9a8a');
    for (const s of [-1, 1]) for (let k = 0; k < 16; k++) { const t = k / 16, px = cx + s * (2 + t * 18), py = cy - 6 - Math.sin(t * Math.PI) * 13 + t * 5; if (k % 2 === 0) rect(x, px, py, 1, 1, '#bfe6ff'); if (k % 4 === 1) rect(x, px, py + 1, 1, 1, '#8ac8f0'); }
    // manguera enrollada
    for (let k = 0; k < 18; k++) rect(x, cx - 22 + k, cy - 1 + Math.round(Math.sin(k * 0.8)), 1, 1, '#2f8a4a');
  },
  // señal de fin de calle
  deadend(o) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0), R = 11, sy = cy - 44;
    rect(x, cx - 1, cy - 34, 2, 34, '#8a8e96'); rect(x, cx - 1, cy - 34, 1, 34, '#b8bcc4');
    for (let j = -R; j <= R; j++) { const w = R - Math.abs(j); rect(x, cx - w, sy + j, w * 2 + 1, 1, '#1a1a1a'); if (w > 1) rect(x, cx - w + 1, sy + j, w * 2 - 1, 1, j < -R / 2 ? '#f8d838' : '#f0c418'); }
    pixelText(x, 'DEAD', cx - 7, sy - 5, '#1a1a1a'); pixelText(x, 'END', cx - 5, sy + 1, '#1a1a1a');
  },
  // cartel de «se vende» clavado en el césped
  forsale(o, p) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    rect(x, cx - 9, cy - 26, 2, 26, '#f4f0e6'); rect(x, cx - 9, cy - 26, 20, 2, '#f4f0e6');
    rect(x, cx - 6, cy - 23, 17, 11, '#f4f0e6'); rect(x, cx - 5, cy - 22, 15, 9, '#c8283c');
    pixelText(x, 'FOR', cx - 3, cy - 22, '#f4f0e6'); pixelText(x, 'SALE', cx - 5, cy - 17, '#f4f0e6');
    rect(x, cx - 6, cy - 11, 17, 3, '#1a3a6a'); for (let i = 0; i < 6; i++) rect(x, cx - 5 + i * 3, cy - 10, 2, 1, '#e8e0c8');
    rect(x, cx + 8, cy - 23, 1, 2, '#8a8a8a');
  },
  // cubo de basura metálico con tapa
  bin(o, p) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0), c = p.color || '#8a9098';
    rect(x, cx - 5, cy - 14, 10, 14, c); for (let i = -4; i < 5; i += 2) rect(x, cx + i, cy - 13, 1, 12, shade(c, -0.18)); rect(x, cx - 5, cy - 8, 10, 1, shade(c, -0.3));
    rect(x, cx - 6, cy - 16, 12, 2, shade(c, 0.15)); rect(x, cx - 1, cy - 18, 3, 2, shade(c, -0.2));
    if (p.trash) { rect(x, cx + 5, cy - 3, 4, 3, '#e8e0c8'); rect(x, cx + 7, cy - 2, 3, 2, '#5a8a3a'); }
  },
  // poste de teléfono de madera con cables
  pole(o, p) {
    grow(o, 64, 140, 32, 120);
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    rect(x, cx - 2, cy - 108, 4, 108, '#5a4030'); rect(x, cx - 2, cy - 108, 1, 108, '#7a5a40');
    for (let j = cy - 100; j < cy; j += 7) rect(x, cx - 1, j, 2, 1, '#4a3020');
    rect(x, cx - 14, cy - 100, 28, 3, '#5a4030'); rect(x, cx - 10, cy - 90, 20, 2, '#5a4030');
    for (const i of [-12, -6, 6, 12]) rect(x, cx + i, cy - 102, 2, 2, '#4a8ab0');
    rect(x, cx + 3, cy - 82, 6, 8, '#6a6e76');
    if (p.flyer) { rect(x, cx - 3, cy - 46, 7, 9, '#f4f0e6'); pixelText(x, '?', cx - 1, cy - 44, '#c8283c'); }
  },
};
