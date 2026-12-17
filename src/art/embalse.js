// ===== Sendero de la ladera y orilla del embalse =====
// El sendero baja desde la verja de Elm baja entre abetos, con farolas viejas del condado que fallan.
// La orilla: el embalse está bajo y deja al aire el barro agrietado, las barcas varadas, el embarcadero viejo y,
// en el agua, el campanario del pueblo que se inundó (MAPA 10).
import { poly, rect, shade, hash2, rng, pixelText, pixelTextW } from '../util.js';
import { firTree } from './casas.js';

// ruido suave (valor interpolado) para manchas grandes del suelo
function vnoise(x, y, s) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, s), b = hash2(ix + 1, iy, s), c = hash2(ix, iy + 1, s), d = hash2(ix + 1, iy + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const ctext = (f, t, X, w, Y, c) => pixelText(f, t, X + Math.max(0, Math.round((w - pixelTextW(t)) / 2)), Y, c);
function bosqueLejano(x, W, hz, r, top = 70) {
  rect(x, 0, hz - top, W, top, '#152426');
  for (let i = -8; i < W + 8; i += 3 + Math.floor(r() * 3)) { const h = 50 + r() * 60; for (let j = 0; j < h; j++) { const hw = Math.round((j / h) * 9) + 1; rect(x, i - hw, hz - top + 42 - h + j, hw * 2, 1, j % 7 ? '#152426' : '#112022'); } }
}

// ---------------------------------------------------------------- huecos del fondo
export const EMBALSE_GAPS = {
  // La ladera: bosque cerrado que baja hacia la derecha; troncos altos delante y, al fondo a la derecha,
  // un hueco entre los árboles por donde brilla el embalse (y una torre pequeñita en el agua)
  laderaBosque(B, W, H, x, ex) {
    const r = rng(B.seed || 5), hz = H - 6, baja = B.baja ?? 1;
    const top = i => Math.round(hz - 150 + (i / W) * 60 * baja);                 // la copa del bosque baja hacia la derecha
    for (let i = 0; i < W; i++) rect(x, i, top(i), 1, hz - top(i), '#132224');
    if (B.claro) {                                                                 // el claro con el agua al fondo
      const c0 = Math.round(W * B.claro[0]), c1 = Math.round(W * B.claro[1]), wy = hz - 34;
      for (let i = c0; i < c1; i++) { const e = Math.min(i - c0, c1 - i); if (e < 3) continue; rect(x, i, wy - 18, 1, 18, '#1e2c3a'); rect(x, i, wy, 1, 5, i % 3 ? '#34495a' : '#40586a'); }
      const tx = Math.round((c0 + c1) / 2) + 6;                                     // la torre, diminuta
      rect(x, tx - 1, wy - 9, 3, 10, '#2a2e34'); rect(x, tx - 2, wy - 11, 5, 2, '#22262c'); rect(x, tx, wy - 13, 1, 2, '#22262c');
    }
    for (let k = 0; k < 90; k++) { const i = Math.floor(r() * W), t = top(i); firTree(x, i, t + 30 + Math.floor(r() * (hz - t - 40)), 16 + r() * 18, 300 + k, ['#1a3426', '#24402e', '#10241a']); }
    // troncos altos y rectos (pinos de Oregón) que se pierden hacia arriba
    for (let i = 4; i < W; i += 14 + Math.floor(r() * 18)) {
      const w = 3 + Math.floor(r() * 3), y0 = top(i) - 20;
      rect(x, i, y0, w, hz - y0, '#2a2018'); rect(x, i, y0, 1, hz - y0, '#3a2e22');
      for (let j = y0; j < hz; j += 9 + Math.floor(r() * 9)) rect(x, i + w, j, 3, 1, '#2a2018');   // muñones de ramas
    }
    for (let i = -6; i < W + 6; i += 5 + Math.floor(r() * 6)) firTree(x, i, hz, 18 + r() * 20, 400 + i, ['#1e3a2a', '#2a4a34', '#142a1e']);
  },
  // El embalse: la otra orilla con sus montes (y la marca clara de donde llegaba el agua), el agua quieta,
  // los tejados del pueblo viejo asomando y el campanario de piedra con la campana
  embalseVista(B, W, H, x, ex) {
    const r = rng(B.seed || 13), hz = H - 6, agua0 = hz - 44;
    // montes de la otra orilla
    const monte = i => Math.round(agua0 - 34 - Math.sin(i / 53) * 12 - Math.sin(i / 19 + 2) * 5);
    for (let i = 0; i < W; i++) { const t = monte(i); rect(x, i, t, 1, agua0 - t, '#172a26'); }
    for (let k = 0; k < 120; k++) { const i = Math.floor(r() * W), t = monte(i); firTree(x, i, t + 6 + Math.floor(r() * (agua0 - t - 8)), 6 + r() * 7, 500 + k, ['#18302a', '#203a30', '#10221c']); }
    for (let i = 0; i < W; i++) { rect(x, i, agua0 - 7, 1, 7, hash2(i, 2, 7) > 0.5 ? '#6a6458' : '#5e584e'); if (hash2(i, 3, 7) > 0.85) rect(x, i, agua0 - 8, 1, 2, '#7a7466'); }  // el «anillo» de barro
    // el agua
    for (let j = agua0; j < hz; j++) {
      const t = (j - agua0) / (hz - agua0);
      rect(x, 0, j, W, 1, shade('#22343c', t * 0.15));
      for (let i = 0; i < W; i += 1) if (hash2(i >> 2, j, 9) > 0.94) rect(x, i, j, 3, 1, '#34505a');           // reflejos de ondas
    }
    // luna sobre el agua: una franja de reflejos (de noche, brilla)
    const lx = Math.round(W * 0.3);
    for (let j = agua0 + 2; j < hz; j += 2) { const w = 2 + Math.floor(hash2(j, 5, 3) * 7); rect(x, lx - (w >> 1) + Math.round(Math.sin(j) * 2), j, w, 1, '#5a7480'); rect(ex, lx - (w >> 1) + Math.round(Math.sin(j) * 2), j, w, 1, '#3a5060'); }
    // tejados del pueblo viejo
    for (const [a, w] of [[0.48, 16], [0.53, 10], [0.74, 14]]) { const X = Math.round(W * a), Y = agua0 + 10; poly(x, [[X, Y], [X + w / 2, Y - 6], [X + w, Y]], '#3a302a'); rect(x, X + w / 2 - 1, Y - 6, 2, 1, '#4a3e34'); }
    // árboles muertos que salen del agua
    for (const a of [0.12, 0.2, 0.86, 0.93]) { const X = Math.round(W * a), Y = agua0 + 14 + Math.floor(hash2(a * 9, 1, 2) * 18); rect(x, X, Y - 18, 2, 18, '#4a4238'); rect(x, X - 4, Y - 14, 4, 1, '#4a4238'); rect(x, X + 2, Y - 10, 4, 1, '#4a4238'); }
    // el campanario: piedra, ventanas del campanario, la campana y el tejado roto
    const cx = Math.round(W * (B.torre ?? 0.62)), base = agua0 + 14, TH = 46, tw = 16;
    for (let j = 0; j < TH; j++) { const Y = base - j; rect(x, cx - tw / 2, Y, tw, 1, j % 6 ? '#6a6660' : '#5a5650'); if (j % 6 === 0) for (let i = 0; i < tw; i += 5) rect(x, cx - tw / 2 + i + (j % 12 ? 2 : 0), Y, 1, 6, '#5a5650'); }
    rect(x, cx - tw / 2, base - TH, 2, TH, '#7a766e'); rect(x, cx + tw / 2 - 2, base - TH, 2, TH, '#4a4640');
    for (let j = 0; j < TH; j += 3) if (hash2(cx, j, 4) > 0.6) rect(x, cx - tw / 2 + Math.floor(hash2(j, cx, 2) * tw), base - j, 2, 3, '#4e5a44'); // musgo y verdín
    rect(x, cx - tw / 2, base - 8, tw, 8, '#3e4a40');                                                     // la línea del agua, verde
    rect(x, cx - 3, base - 40, 6, 9, '#1a1a20'); poly(x, [[cx - 3, base - 40], [cx, base - 43], [cx + 3, base - 40]], '#1a1a20');   // ventana estrecha
    const by = base - TH + 2;
    rect(x, cx - tw / 2 - 1, by + 16, tw + 2, 2, '#8a867e');                                              // cornisa
    rect(x, cx - 6, by, 12, 16, '#121218'); rect(x, cx - 6, by, 12, 1, '#7a766e');                         // el hueco del campanario
    poly(x, [[cx - 4, by + 13], [cx - 3, by + 5], [cx, by + 3], [cx + 3, by + 5], [cx + 4, by + 13]], '#7a6a3a'); rect(x, cx - 4, by + 12, 9, 2, '#8a7a44'); rect(x, cx - 1, by + 4, 1, 6, '#a89058');
    rect(ex, cx - 3, by + 8, 7, 4, '#1a1408');                                                             // la campana, apenas
    poly(x, [[cx - tw / 2 - 2, by], [cx - 2, by - 22], [cx + 1, by - 16], [cx + 4, by - 20], [cx + tw / 2 + 2, by]], '#3a3a42'); // el tejado, roto
    rect(x, cx - 2, by - 26, 1, 6, '#5a5a62'); rect(x, cx - 4, by - 24, 5, 1, '#5a5a62');                 // la cruz, torcida
    // reflejo del campanario en el agua (roto por las ondas)
    for (let j = 0; j < 26; j++) if (j % 2 === 0) { const w = tw - Math.floor(hash2(j, 7, 1) * 6); rect(x, cx - w / 2 + Math.round(Math.sin(j * 1.3) * 2), base + 1 + j, w, 1, '#3a4448'); }
    // cerca: la orilla de barro con tocones y la línea de agua
    for (let i = 0; i < W; i++) { const Y = hz - 6 + Math.round(Math.sin(i / 23) * 2); rect(x, i, Y, 1, hz - Y + 6, '#4a4034'); if (hash2(i, 9, 2) > 0.8) rect(x, i, Y, 1, 1, '#5e5446'); }
    for (let k = 0; k < 9; k++) { const X = Math.floor(r() * W), Y = hz - 6; rect(x, X, Y - 4, 4, 5, '#3a3028'); rect(x, X, Y - 4, 4, 1, '#5a4a38'); }
  },
};

// ---------------------------------------------------------------- suelos
export function sueloEmbalse(t, fx, fy, px, py, n) {
  if (t === 'senda') {              // tierra pisada con agujas de pino y raíces
    let c = [112, 90, 66].map(k => k + n * 16);
    const h = hash2(px, py, 71);
    if (h > 0.93) c = [150, 120, 70]; else if (h < 0.05) c = [74, 58, 44];
    if (Math.abs(Math.sin(fx * 1.3 + Math.sin(fy * 3) * 2)) < 0.05 && hash2(Math.floor(fx), Math.floor(fy), 3) > 0.6) c = [82, 60, 40];   // raíces
    return c;
  }
  if (t === 'maleza') {             // suelo del bosque: musgo, helechos y agujas
    const v = vnoise(fx * 0.8, fy * 0.8, 6);
    let c = [44 + v * 16, 62 + v * 18, 40].map(k => k + n * 16);
    const h = hash2(px, py, 73);
    if (h > 0.9) c = [86, 70, 46]; else if (h < 0.06) c = [28, 40, 28];
    if (hash2(px >> 1, py >> 1, 75) > 0.96) c = [70, 104, 56];                 // helechos
    return c;
  }
  if (t === 'barro') {              // barro seco y agrietado del fondo del embalse
    const s = 0.55, cx = Math.floor(fx / s), cy = Math.floor(fy * 2 / s);
    let d1 = 9, d2 = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const qx = (cx + i + hash2(cx + i, cy + j, 41)) * s, qy = (cy + j + hash2(cx + i, cy + j, 43)) * s / 2;
      const d = Math.hypot((fx - qx), (fy - qy) * 2);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
    let c = [128, 112, 88].map(k => k + n * 12 + (hash2(cx, cy, 45) - 0.5) * 14);
    if (d2 - d1 < 0.035) c = [62, 52, 40];
    else if (d2 - d1 < 0.06) c = c.map(k => k - 22);
    return c;
  }
  if (t === 'fango') {              // barro húmedo junto al agua
    let c = [76, 66, 52].map(k => k + n * 12);
    if (hash2(px, py, 77) > 0.95) c = [104, 110, 112];
    return c;
  }
  if (t === 'agua') {               // el embalse: agua oscura y quieta, con ondas
    let c = [30, 46, 54].map(k => k + n * 6);
    const w = Math.sin(fx * 3.1 + Math.sin(fy * 5) * 1.5 + fy * 11);
    if (w > 0.93) c = [58, 82, 92]; else if (w < -0.95) c = [22, 34, 40];
    return c;
  }
  return null;
}

// ---------------------------------------------------------------- objetos
export const EMBALSE_SIZES = { farolaSendero: [64, 120, 32, 104], embarcadero: [250, 60, 8, 40], barcaVarada: [72, 50, 12, 36], cartelSendero: [64, 80, 32, 64], cartelEmbalse: [64, 80, 32, 64] };
export const EMBALSE_PAINTERS = {
  // Farola vieja del condado: poste de madera, brazo de hierro y tulipa abollada. p.rota: sin bombilla, el cable colgando
  farolaSendero(o, p) {
    const { x, ex, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    rect(x, cx - 2, cy - 72, 4, 72, '#4a3628'); rect(x, cx - 2, cy - 72, 1, 72, '#6a5038');
    for (let j = 12; j < 70; j += 11) rect(x, cx - 2, cy - j, 4, 1, '#3a2a1e');
    rect(x, cx - 3, cy - 30, 6, 7, '#5a5e62'); rect(x, cx - 2, cy - 29, 4, 1, '#8a8e92');             // cajetín
    pixelText(x, String(p.num || 7), cx - 1, cy - 44, '#d8d0b8');
    const s = p.flip ? -1 : 1, hx = cx + s * 12;
    for (let k = 0; k <= 12; k++) rect(x, cx + s * k, cy - 70 - Math.round(Math.sin(k / 12 * Math.PI) * 3), 1, 2, '#2a2a2e');
    rect(x, hx - 5, cy - 70, 10, 3, '#3a3a40'); rect(x, hx - 4, cy - 67, 8, 1, '#2a2a30');
    if (p.rota) { for (let k = 0; k < 10; k++) rect(x, hx + Math.round(Math.sin(k / 3) * 1.5), cy - 67 + k, 1, 1, '#1a1a1a'); rect(x, hx - 2, cy - 66, 4, 1, '#6a6a60'); return; }
    rect(x, hx - 3, cy - 66, 6, 3, '#e8d8a0'); rect(ex, hx - 3, cy - 66, 6, 3, '#fff0b0'); rect(ex, hx - 2, cy - 63, 4, 1, '#ffe090');
  },
  // Cartel de madera del condado: SENDERO DE LA LADERA / EMBALSE ½ MI
  cartelSendero(o) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    for (const d of [-10, 9]) { rect(x, cx + d, cy - 30, 2, 30, '#5a4230'); rect(x, cx + d, cy - 30, 1, 30, '#7a5a40'); }
    rect(x, cx - 15, cy - 40, 30, 17, '#6a4a30'); rect(x, cx - 14, cy - 39, 28, 15, '#7a5a3a');
    ctext(x, 'SENDERO', cx - 14, 28, cy - 38, '#e8dcb8'); ctext(x, 'LADERA', cx - 14, 28, cy - 32, '#e8dcb8');
    rect(x, cx - 10, cy - 26, 14, 1, '#e8dcb8'); rect(x, cx + 3, cy - 27, 1, 3, '#e8dcb8'); rect(x, cx + 4, cy - 26, 1, 1, '#e8dcb8');
    for (let k = 0; k < 6; k++) rect(x, cx - 14 + Math.floor(hash2(k, 3, 8) * 28), cy - 39 + Math.floor(hash2(k, 4, 8) * 15), 1, 1, '#3a2a1e');  // perdigones
  },
  // Cartel de chapa del embalse: ASHFORD RESERVOIR · NO SWIMMING (alguien rascó la S: «NO WIMMING»)
  cartelEmbalse(o) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    rect(x, cx - 1, cy - 36, 2, 36, '#6a6e76'); rect(x, cx - 1, cy - 36, 1, 36, '#8a8e96');
    rect(x, cx - 18, cy - 50, 36, 18, '#e8e4d8'); rect(x, cx - 17, cy - 49, 34, 5, '#2a4a7a');
    ctext(x, 'RESERVOIR', cx - 17, 34, cy - 49, '#e8e4d8');
    ctext(x, 'NO', cx - 18, 36, cy - 43, '#c8283c'); ctext(x, 'SWIMMING', cx - 18, 36, cy - 37, '#c8283c');
    rect(x, cx - 14, cy - 37, 4, 5, '#c8c2b4');                                                         // la S rascada
    for (let k = 0; k < 9; k++) rect(x, cx - 18 + Math.floor(hash2(k, 5, 2) * 36), cy - 50 + Math.floor(hash2(k, 6, 2) * 18), 1, 2, '#8a5a3a');
  },
  // Embarcadero viejo: tablones que se meten en el agua (dos casillas de fondo), algunos faltan; pilotes con verdín
  // y un cabo atado al final. Se puede caminar por él (las casillas de agua de alrededor están bloqueadas).
  embarcadero(o, p) {
    const { x, P } = o, L = p.len || 9, Z = 3;
    for (let k = 0; k < L * 4; k++) {
      const [a, ay] = P(k / 4, -0.95, Z), [, by] = P(k / 4, 0.95, Z);
      if (hash2(k, 2, 5) > 0.9 && k > 6) { rect(x, a, ay, 4, by - ay, 'rgba(10,20,24,0.55)'); continue; }   // tablones que faltan
      rect(x, a, ay, 4, by - ay, k % 3 ? '#8a7054' : '#7a6248'); rect(x, a + 3, ay, 1, by - ay, '#4a3a2a');
      if (hash2(k, 7, 5) > 0.7) rect(x, a + 1, ay + 3 + Math.floor(hash2(k, 8, 5) * 6), 2, 1, '#5a4a36');    // nudos
    }
    const [a0, f0] = P(0, 0.95, Z), [a1] = P(L, 0.95, Z);
    rect(x, a0, f0, a1 - a0, 2, '#4a3a2a');                                                                    // canto delantero
    for (let k = 0; k <= L; k += 1.5) { const [a, ay] = P(k, 0.95, Z); rect(x, a, ay + 2, 3, 6, '#3e3428'); rect(x, a, ay + 5, 3, 3, '#3a4a3a'); }
    for (let k = 1; k <= L; k += 3) { const [a, ay] = P(k, -0.95, Z); rect(x, a, ay - 6, 2, 6, '#4a3a2a'); }   // bolardos
    const [e0, ey0] = P(L - 0.3, 0.95, Z); for (let k = 0; k < 10; k++) rect(x, e0 + k, ey0 + 2 + Math.round(Math.sin(k / 3) * 2), 1, 1, '#c8b890');   // el cabo
  },
  // Bloqueo invisible (agua profunda alrededor del embarcadero)
  bloque() {},
  // Barca de remos varada en el barro, del revés o de lado; p.vuelta: boca abajo
  barcaVarada(o, p) {
    const { x, P } = o, [a, ay] = P(0, 0.6, 0), [b] = P(3, 0.6, 0), L = b - a, col = p.color || '#4a6a7a';
    if (p.vuelta) {
      for (let i = 0; i < L; i++) { const t = i / L, h = Math.round(Math.sin(t * Math.PI) * 9) + 2; rect(x, a + i, ay - h, 1, h, i % 6 ? col : shade(col, -0.15)); }
      rect(x, a + 2, ay - 1, L - 4, 1, shade(col, -0.35));
    } else {
      for (let i = 0; i < L; i++) { const t = i / L, h = Math.round(Math.sin(t * Math.PI) * 6) + 6, sk = Math.round((1 - Math.sin(t * Math.PI)) * 4); rect(x, a + i, ay - h - sk, 1, h, i % 5 ? col : shade(col, -0.15)); rect(x, a + i, ay - h - sk, 1, 1, '#c8c0a8'); }
      rect(x, a + 10, ay - 12, 2, 6, '#7a5a3a'); rect(x, a + L - 14, ay - 12, 2, 6, '#7a5a3a');           // bancos
      poly(x, [[a + 14, ay - 9], [a + 34, ay - 15], [a + 35, ay - 13], [a + 15, ay - 7]], '#8a6a44');   // un remo
    }
    for (let k = 0; k < 10; k++) rect(x, a + Math.floor(hash2(k, 9, p.seed || 1) * L), ay - 2 - Math.floor(hash2(k, 8, 3) * 8), 2, 1, '#6a4a2a');   // óxido y barro
  },
  // Tocón de un árbol talado antes de inundar el valle
  tocon(o, p) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0), w = p.w || 6, h = p.h || 8;
    rect(x, cx - w, cy - h, w * 2, h, '#4a3a2c'); rect(x, cx - w, cy - h, 2, h, '#5e4a38');
    rect(x, cx - w + 1, cy - h - 2, w * 2 - 2, 2, '#8a7458'); rect(x, cx - 2, cy - h - 2, 3, 1, '#6a5640');
    for (const d of [-w - 3, w]) rect(x, cx + d, cy - 2, 3, 2, '#4a3a2c');                              // raíces
  },
  // Poste de una cerca del pueblo viejo, asomando del barro, con un trozo de alambre
  posteViejo(o) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    rect(x, cx - 1, cy - 14, 3, 14, '#5a4a3a'); rect(x, cx - 1, cy - 14, 1, 14, '#6e5c48');
    for (let k = 0; k < 9; k++) rect(x, cx + 2 + k, cy - 10 + Math.round(Math.sin(k) * 1), 1, 1, '#7a7a74');
  },
  // Buzón del pueblo viejo, medio enterrado en el barro (el nombre, ya ilegible)
  buzonViejo(o) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    rect(x, cx - 1, cy - 8, 2, 8, '#4a3a2c');
    rect(x, cx - 7, cy - 15, 13, 7, '#5a6a5a'); rect(x, cx - 7, cy - 15, 13, 1, '#7a8a7a'); rect(x, cx + 5, cy - 14, 1, 5, '#3a4a3a');
    rect(x, cx - 6, cy - 12, 11, 3, '#8a5a3a'); rect(x, cx - 5, cy - 11, 1, 1, '#c8c0a8'); rect(x, cx - 3, cy - 11, 1, 1, '#c8c0a8'); rect(x, cx - 1, cy - 11, 1, 1, '#c8c0a8');
    rect(x, cx - 9, cy - 1, 18, 2, '#6a5a46');                                                          // el barro que lo traga
  },
  // Piedra grande del sendero
  roca(o, p) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0), w = p.w || 8, h = p.h || 6;
    for (let j = 0; j < h; j++) { const ww = Math.round(w * Math.sqrt(1 - (j / h) ** 2)); rect(x, cx - ww, cy - j - 1, ww * 2, 1, j > h * 0.6 ? '#7a7a74' : '#5e5e5a'); }
    rect(x, cx - w + 2, cy - 2, w, 1, '#4a4a46'); if (p.musgo !== false) rect(x, cx - 3, cy - h, 6, 1, '#4a6a3a');
  },
  // Tronco caído (bloquea; hay que rodearlo)
  troncoCaido(o, p) {
    const { x, P } = o, L = p.len || 3, [a, ay] = P(0, 0.5, 0), [b] = P(L, 0.5, 0);
    rect(x, a, ay - 8, b - a, 8, '#4a3a2a'); rect(x, a, ay - 8, b - a, 2, '#6a5440'); rect(x, a, ay - 1, b - a, 1, '#2a2018');
    rect(x, a, ay - 8, 4, 8, '#8a7050'); rect(x, a + 1, ay - 6, 2, 4, '#a88a60');                          // el corte
    for (let k = 0; k < 6; k++) rect(x, a + 6 + Math.floor(hash2(k, 2, 7) * (b - a - 8)), ay - 9, 3, 1, '#4a6a3a');
    rect(x, b - 4, ay - 12, 1, 4, '#4a3a2a'); rect(x, b - 8, ay - 11, 1, 3, '#4a3a2a');
  },
  // Barandilla de troncos del lado del barranco (un tramo por casilla)
  barandaTronco(o) {
    const { x, P } = o, [a, ay] = P(0, 0.5, 0), [b] = P(1, 0.5, 0);
    rect(x, a, ay - 12, b - a, 2, '#5a4430'); rect(x, a, ay - 12, b - a, 1, '#7a5e42'); rect(x, a, ay - 6, b - a, 2, '#4a3828');
    rect(x, a + 2, ay - 14, 3, 14, '#4a3828'); rect(x, a + 2, ay - 14, 1, 14, '#6a5038');
  },
};
