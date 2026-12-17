// ===== Parque Fairhaven (cerrado desde 1979) =====
// Entrada principal con el arco de bombillas (encadenada), la noria parada de cerca, la fachada de El Túnel
// (atracción de barcas, con el cauce seco), carrusel, coches de choque, la taquilla vieja y la valla con los
// carteles de los 7. Suelos: asfalto viejo con hierbas y el cauce seco del Túnel.
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW } from '../util.js';
import { box } from './props.js';

const b3 = (x, P, a0, b0, a1, b1, z0, z1, c) => box(x, P, a0, b0, a1, b1, z0, z1, shade(c, 0.12), c, shade(c, -0.25));
function face(o, a0, a1, b, z0, z1, draw) {
  const w = Math.round((a1 - a0) * 16), h = Math.round(z1 - z0);
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  draw(fx, fex, w, h);
  const [X, Y] = o.P(a0, b, z1);
  o.x.drawImage(f, Math.round(X), Math.round(Y)); o.ex.drawImage(fe, Math.round(X), Math.round(Y));
}
const ctext = (f, t, X, w, Y, c) => pixelText(f, t, X + Math.max(0, Math.round((w - pixelTextW(t)) / 2)), Y, c);
const RUST = '#8a4a2a', RUST_DK = '#5a2e1a', PAINT = ['#b84a4a', '#c8a040', '#4a7ab0', '#6a9a5a', '#a86ab0'];
const faded = c => shade(c, -0.18);

// bombilla apagada (y, si on, encendida en el canal emisivo)
const bulb = (x, ex, X, Y, on) => { rect(x, X, Y, 2, 2, on ? '#ff6050' : '#d8d0b8'); rect(x, X, Y, 1, 1, '#f4f0e0'); if (on) rect(ex, X - 1, Y - 1, 4, 4, '#ff5040'); };

// ---------------------------------------------------------------- huecos del fondo
export const FAIRHAVEN_GAPS = {
  // Entrada principal: dos pilares, arco de letras con bombillas y las verjas encadenadas; detrás, la carretera
  fhEntrada(B, W, H, x, ex) {
    const r = rng(B.seed || 3), hz = H - 6, PH = 52;
    rect(x, 0, hz - 70, W, 70, '#172628');
    for (let i = -8; i < W + 8; i += 3 + Math.floor(r() * 3)) { const h = 50 + r() * 60; for (let j = 0; j < h; j++) { const hw = Math.round((j / h) * 9) + 1; rect(x, i - hw, hz - 28 - h + j, hw * 2, 1, j % 7 ? '#172628' : '#132022'); } }
    for (let i = -6; i < W + 6; i += 5 + Math.floor(r() * 4)) { const h = 30 + r() * 40; for (let j = 0; j < h; j++) { const hw = Math.round((j / h) * 7) + 1; rect(x, i - hw, hz - h + j, hw * 2, 1, j % 6 ? '#1e3428' : '#182c22'); } }
    rect(x, 0, hz - 8, W, 8, '#4a4a50');                                           // la carretera de detrás
    const cx = W / 2, p0 = cx - 60, p1 = cx + 52;
    for (const px of [p0, p1]) { rect(x, px, hz - PH, 8, PH, '#e8dcc0'); for (let j = hz - PH; j < hz; j += 8) rect(x, px, j, 8, 1, '#b8ac90'); rect(x, px - 2, hz - PH - 4, 12, 4, '#c8283c'); rect(x, px + 2, hz - PH - 10, 4, 6, '#e8dcc0'); }
    // arco de chapa con letras en círculos
    for (let a = 0; a <= 180; a += 2) { const t = a * Math.PI / 180; const X = cx + Math.cos(t) * 60, Y = hz - PH - Math.sin(t) * 30; rect(x, Math.round(X), Math.round(Y), 2, 6, '#c8283c'); }
    const word = 'FAIRHAVEN';
    for (let k = 0; k < word.length; k++) {
      const t = Math.PI - (k + 0.5) / word.length * Math.PI, X = Math.round(cx + Math.cos(t) * 50) - 5, Y = Math.round(hz - PH - Math.sin(t) * 24) - 2;
      rect(x, X, Y, 10, 10, '#f4efe0'); rect(x, X, Y, 10, 1, '#c8a040'); pixelText(x, word[k], X + 3, Y + 2, k % 2 ? '#c8283c' : '#3a6ab0');
    }
    for (let a = 4; a <= 176; a += 8) { const t = a * Math.PI / 180; bulb(x, ex, Math.round(cx + Math.cos(t) * 63), Math.round(hz - PH - 2 - Math.sin(t) * 33), false); }
    // verjas cerradas con cadena y candado
    for (let i = p0 + 8; i < p1; i += 4) rect(x, i, hz - 44, 1, 44, "#3a3a40");
    rect(x, p0 + 8, hz - 44, p1 - p0 - 8, 2, '#3a3a40'); rect(x, p0 + 8, hz - 26, p1 - p0 - 8, 1, '#3a3a40'); rect(x, cx - 1, hz - 44, 2, 44, "#2a2a30");
    for (let k = 0; k < 8; k++) rect(x, cx - 8 + k * 2, hz - 30 + (k % 2), 2, 1, '#8a8a90'); rect(x, cx - 2, hz - 28, 4, 4, '#6a6a70');
    rect(x, cx - 18, hz - 40, 36, 10, '#f4efe0'); ctext(x, 'CLOSED', cx - 18, 36, hz - 38, "#c8283c");
    // hiedra y óxido
    for (let k = 0; k < 40; k++) rect(x, p0 + Math.floor(r() * 10) - 1, hz - Math.floor(r() * 50), 2, 2, '#3a5a2a');
    for (let k = 0; k < 30; k++) rect(x, p1 + Math.floor(r() * 10) - 1, hz - Math.floor(r() * 50), 2, 2, '#3a5a2a');
  },
  // La noria de cerca: parada, con las góndolas descoloridas y una sola bombilla encendida
  fhNoria(B, W, H, x, ex) {
    const r = rng(B.seed || 5), hz = H - 6, cx = Math.round(W / 2), cy = hz - 112, R = 94;
    rect(x, 0, hz - 70, W, 70, '#172628');
    for (let i = -8; i < W + 8; i += 3 + Math.floor(r() * 3)) { const h = 50 + r() * 60; for (let j = 0; j < h; j++) { const hw = Math.round((j / h) * 9) + 1; rect(x, i - hw, hz - 28 - h + j, hw * 2, 1, j % 7 ? '#172628' : '#132022'); } }
    for (let i = -6; i < W + 6; i += 6 + Math.floor(r() * 5)) { const h = 30 + r() * 30; for (let j = 0; j < h; j++) { const hw = Math.round((j / h) * 7) + 1; rect(x, i - hw, hz - h + j, hw * 2, 1, j % 6 ? '#1e3428' : '#182c22'); } }
    // patas en A
    for (const d of [-1, 1]) for (let s = 0; s < 112; s++) { const X = cx + Math.round(d * s * 0.42); rect(x, X - 1, cy + s, 3, 1, s % 10 ? '#8a8a96' : '#6a6a76'); }
    for (const d of [-1, 1]) for (let s = 0; s < 112; s += 14) rect(x, cx + Math.round(d * s * 0.42) - (d < 0 ? 0 : 2), cy + s, 2, 1, RUST);
    // aros y radios
    for (let a = 0; a < 360; a += 1) { const t = a * Math.PI / 180; rect(x, cx + Math.round(Math.cos(t) * R), cy + Math.round(Math.sin(t) * R), 2, 2, '#a8a8b4'); rect(x, cx + Math.round(Math.cos(t) * (R - 8)), cy + Math.round(Math.sin(t) * (R - 8)), 1, 1, '#7a7a86'); }
    for (let k = 0; k < 16; k++) { const t = k * Math.PI / 8; for (let s = 6; s < R; s += 1) rect(x, cx + Math.round(Math.cos(t) * s), cy + Math.round(Math.sin(t) * s), 1, 1, s % 9 ? '#8a8a96' : RUST); }
    for (let j = -7; j <= 7; j++) for (let i = -7; i <= 7; i++) if (i * i + j * j <= 49) rect(x, cx + i, cy + j, 1, 1, i * i + j * j > 30 ? '#5a5a66' : '#c8283c');
    // bombillas del aro (apagadas) y la que sigue encendida
    for (let k = 0; k < 48; k++) { const t = k * Math.PI / 24; bulb(x, ex, cx + Math.round(Math.cos(t) * (R + 3)), cy + Math.round(Math.sin(t) * (R + 3)), k === 31); }
    // góndolas colgando
    for (let k = 0; k < 16; k++) {
      const t = k * Math.PI / 8, gx = cx + Math.round(Math.cos(t) * R), gy = cy + Math.round(Math.sin(t) * R), c = faded(PAINT[k % PAINT.length]);
      rect(x, gx, gy, 1, 5, '#5a5a66');
      rect(x, gx - 7, gy + 5, 14, 3, shade(c, 0.15)); rect(x, gx - 6, gy + 8, 12, 9, c); rect(x, gx - 5, gy + 10, 10, 3, '#2a2a30'); rect(x, gx - 6, gy + 16, 12, 1, shade(c, -0.3));
      if (k === 4) { rect(x, gx - 3, gy + 10, 2, 3, '#e8d0b0'); }                // ¿alguien sentado?
      if (hash2(k, 1, 7) > 0.6) rect(x, gx - 6 + Math.floor(hash2(k, 2, 7) * 10), gy + 13, 2, 2, RUST);
    }
    // caseta de mandos y plataforma
    rect(x, cx - 40, hz - 6, 80, 6, '#6a5a4a'); rect(x, cx - 40, hz - 6, 80, 1, '#8a7a6a');
    rect(x, cx + 22, hz - 26, 18, 20, '#3a6ab0'); rect(x, cx + 24, hz - 22, 14, 7, '#1a1a24'); rect(x, cx + 22, hz - 28, 18, 3, '#c8283c');
    rect(x, cx - 38, hz - 24, 26, 9, '#f4efe0'); ctext(x, 'SKY WHEEL', cx - 38, 26, hz - 22, '#c8283c');
  },
};

// ---------------------------------------------------------------- fachadas
export const FAIRHAVEN_FACADES = {
  // El Túnel: fachada de tablas pintadas de noche (luna, estrellas, nubes) con la boca redonda tapiada
  tunel(B) {
    const L = B.x1 - B.x0, W = 16 * L, H = B.H;
    const [c, x] = mkCanvas(W, H), [e, ex] = mkCanvas(W, H);
    const r = rng(B.seed);
    rect(x, 0, 0, W, H, '#1a2450');
    for (let i = 0; i < W; i += 8) rect(x, i, 0, 1, H, '#141c40');
    for (let k = 0; k < 70; k++) { const X = Math.floor(r() * W), Y = Math.floor(r() * (H - 30)); rect(x, X, Y, 1, 1, r() < 0.3 ? '#ffe15a' : '#c8d0f0'); }
    // luna con cara dormida
    const mx = 30, my = 22;
    for (let j = -12; j <= 12; j++) for (let i = -12; i <= 12; i++) { const d = i * i + j * j; if (d <= 144 && (i + 6) * (i + 6) + j * j > 100) rect(x, mx + i, my + j, 1, 1, d > 120 ? '#c8a020' : '#f4e080'); }
    rect(x, mx - 8, my - 1, 3, 1, '#5a4a10'); rect(x, mx - 9, my + 5, 4, 1, '#a04040');
    // nubes
    for (const [nx, ny] of [[W - 60, 16], [W - 34, 28], [70, 40]]) { rect(x, nx, ny, 22, 6, '#c8d0e0'); rect(x, nx + 4, ny - 4, 12, 4, '#c8d0e0'); rect(x, nx, ny + 5, 22, 1, '#8a96b0'); }
    // letrero
    const t = 'THE TUNNEL', tw = pixelTextW(t, 2);
    rect(x, W / 2 - tw / 2 - 6, 6, tw + 12, 18, '#c8283c'); rect(x, W / 2 - tw / 2 - 6, 6, tw + 12, 1, '#ffe15a'); rect(x, W / 2 - tw / 2 - 6, 23, tw + 12, 1, '#5a1010');
    pixelText(x, t, Math.round(W / 2 - tw / 2), 9, '#ffe15a', 2);
    for (let i = W / 2 - tw / 2 - 4; i < W / 2 + tw / 2 + 6; i += 6) bulb(x, ex, Math.round(i), 3, false);
    const t2 = 'A BOAT RIDE TO DREAMLAND'; rect(x, W / 2 - pixelTextW(t2) / 2 - 3, 27, pixelTextW(t2) + 6, 8, '#f4efe0'); ctext(x, t2, 0, W, 28, '#1a2450');
    // boca redonda tapiada con tablones y una cadena
    const d = (B.door - B.x0) * 16 + 8, R = 26, base = H - 4;
    for (let j = base - 2 * R; j < base; j++) for (let i = d - R - 4; i < d + R + 4; i++) { const dx = i - d, dy = j - (base - R); if (dy < 0 && dx * dx + dy * dy > (R + 4) * (R + 4)) continue; if (Math.abs(dx) > R + 4) continue; rect(x, i, j, 1, 1, '#c8a040'); }
    for (let j = base - 2 * R + 4; j < base; j++) for (let i = d - R; i < d + R; i++) { const dx = i - d, dy = j - (base - R); if (dy < 0 && dx * dx + dy * dy > R * R) continue; rect(x, i, j, 1, 1, '#08080c'); }
    for (let k = 0; k < 5; k++) { const Y = base - 46 + k * 9; rect(x, d - R + 2, Y, 2 * R - 4, 5, k % 2 ? '#7a5a3a' : '#8a6a4a'); rect(x, d - R + 4, Y + 2, 1, 1, '#3a3a3a'); rect(x, d + R - 6, Y + 2, 1, 1, '#3a3a3a'); }
    rect(x, d - 14, base - 30, 28, 8, '#f4efe0'); ctext(x, 'KEEP OUT', d - 14, 28, base - 28, '#c8283c');
    // carteles de los niños pegados en la fachada
    for (const [px, py] of [[d - 50, H - 40], [d + 38, H - 44], [d + 52, H - 36]]) { rect(x, px, py, 10, 13, '#f4efe0'); rect(x, px + 2, py + 2, 6, 5, '#8a8070'); rect(x, px + 1, py + 9, 8, 1, '#3a3a3a'); rect(x, px + 1, py + 11, 6, 1, '#3a3a3a'); }
    // pintura desconchada abajo
    for (let k = 0; k < 60; k++) rect(x, Math.floor(r() * W), H - 1 - Math.floor(r() * 20), 2, 1, '#6a6050');
    return { c, e };
  },
  // Casa del generador: bloque de hormigón con persiana y rayos pintados
  generador(B) {
    const L = B.x1 - B.x0, W = 16 * L, H = B.H;
    const [c, x] = mkCanvas(W, H), [e] = mkCanvas(W, H);
    rect(x, 0, 0, W, H, '#8a8a84'); for (let j = 0; j < H; j += 8) rect(x, 0, j, W, 1, '#7a7a74'); for (let i = 0; i < W; i += 16) rect(x, i, 0, 1, H, '#7a7a74');
    rect(x, 0, 0, W, 5, '#6a6a64');
    const d = (B.door - B.x0) * 16;
    rect(x, d - 8, H - 40, 32, 40, '#5a5e66'); for (let j = H - 40; j < H; j += 3) rect(x, d - 8, j, 32, 1, '#4a4e56'); rect(x, d + 4, H - 6, 8, 2, '#2a2a30');
    rect(x, d - 6, H - 52, 28, 9, '#e8c040'); ctext(x, 'DANGER', d - 6, 28, H - 50, '#1a1a1a');
    for (const X of [d - 30, d + 40]) { if (X < 2 || X > W - 12) continue; rect(x, X, H - 36, 10, 10, '#e8c040'); poly(x, [[X + 6, H - 35], [X + 2, H - 30], [X + 5, H - 30], [X + 3, H - 27], [X + 8, H - 32], [X + 5, H - 32]], '#1a1a1a'); }
    rect(x, 6, 14, W - 12, 9, '#f4efe0'); ctext(x, 'STAFF ONLY', 6, W - 12, 16, '#3a3a3a');
    return { c, e };
  },
};

// ---------------------------------------------------------------- objetos
export const FAIRHAVEN_PAINTERS = {
  // Taquilla vieja (la futura sala segura): caseta de madera con ventanilla, tejadillo a rayas descolorido
  taquillaVieja(o) {
    const { x, ex, P } = o; const c = '#c8b890';
    b3(x, P, 0.08, 0.2, 0.92, 0.85, 0, 34, c);
    face(o, 0.08, 0.92, 0.85, 0, 34, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, c); for (let i = 0; i < w; i += 3) rect(f, i, 0, 1, h, shade(c, -0.1));
      rect(f, 2, 8, w - 4, 10, '#1a1a20'); rect(f, 2, 13, w - 4, 1, '#3a3a40'); rect(f, 3, 9, 2, 2, '#e8e8f0');
      rect(f, 1, 20, w - 2, 2, '#8a6a4a'); rect(f, 0, 1, w, 6, '#c8283c'); ctext(f, 'TIX', 0, w, 1, '#f4efe0');
      rect(f, w / 2 - 2, 24, 4, 4, '#6a6a70');
    });
    for (let i = 0; i < 16; i++) { const [tx, ty] = P(-0.04 + i * 0.07, 0.25, 40), [bx, by] = P(-0.04 + i * 0.07, 0.95, 34); for (let s = 0; s <= 4; s++) rect(x, tx + (bx - tx) * s / 4, ty + (by - ty) * s / 4, 2, 2, (i & 1) ? faded('#c8283c') : '#d8d0b8'); }
  },
  // Carrusel (3 tiles): plataforma redonda, caballos en barras y techo a rayas con banderín
  carrusel(o) {
    const { x, ex, P } = o; const cx = 1.5;
    const [px, py] = P(cx, 0.55, 0);
    for (let j = -6; j <= 6; j++) for (let i = -24; i <= 24; i++) if ((i * i) / 576 + (j * j) / 36 <= 1) rect(x, px + i, py + j - 4, 1, 1, j > 2 ? '#6a4a2a' : '#8a6a4a');
    rect(x, px - 24, py - 4, 48, 4, '#c8a040');
    // poste central
    rect(x, px - 3, py - 50, 6, 46, '#d8c8a0'); for (let k = 0; k < 6; k++) rect(x, px - 3, py - 46 + k * 8, 6, 2, '#c8283c');
    // caballos (los de delante)
    const cols = ['#f4efe0', '#c8a080', '#f4efe0', '#8a6a5a', '#f4efe0'];
    for (let k = 0; k < 5; k++) {
      const hx = px - 20 + k * 10, hy = py - 14 - (k % 2) * 4;
      rect(x, hx + 3, py - 46, 1, 46 - 4, '#c8a040');
      rect(x, hx, hy, 8, 5, cols[k]); rect(x, hx + 6, hy - 4, 3, 5, cols[k]); rect(x, hx + 7, hy - 5, 2, 2, cols[k]); rect(x, hx + 1, hy + 5, 1, 3, cols[k]); rect(x, hx + 6, hy + 5, 1, 3, cols[k]);
      rect(x, hx + 2, hy - 1, 3, 2, ['#c8283c', '#3a6ab0', '#c8a040'][k % 3]); rect(x, hx + 8, hy - 3, 1, 1, '#1a1a1a');
      if (k === 2) { rect(x, hx + 1, hy + 1, 5, 1, RUST); }
    }
    // techo a rayas
    for (let i = -28; i <= 28; i++) { const top = Math.round(py - 62 + Math.abs(i) * 0.35); rect(x, px + i, top, 1, 10, ((i + 28) >> 2) & 1 ? faded('#c8283c') : '#e8dcc0'); }
    for (let i = -28; i <= 28; i += 4) rect(x, px + i, py - 52 + Math.round(Math.abs(i) * 0.35), 3, 3, ((i + 28) >> 2) & 1 ? faded('#c8283c') : '#e8dcc0');
    rect(x, px - 1, py - 72, 2, 10, '#5a5a60'); rect(x, px + 1, py - 72, 6, 4, '#3a6ab0');
    for (let i = -26; i <= 26; i += 6) bulb(x, ex, px + i, py - 48 + Math.round(Math.abs(i) * 0.35), false);
  },
  // Pista de coches de choque (3 tiles): suelo metálico, valla, rejilla del techo y tres coches parados
  chocones(o) {
    const { x, ex, P } = o;
    b3(x, P, 0, 0.1, 3, 0.95, 0, 4, '#5a5e66');
    top(o, 0.05, 2.95, 0.15, 0.9, 4, '#6a6e76');
    for (const a of [0.05, 2.95]) for (const b of [0.15, 0.9]) { const [lx, ly] = P(a, b, 4); rect(x, lx - 1, ly - 44, 2, 44, b > 0.5 ? '#8a8a96' : '#6a6a76'); }
    for (let a = 0.05; a <= 2.95; a += 0.18) { const [gx, gy] = P(a, 0.15, 48), [hx, hy] = P(a, 0.9, 48); rect(x, gx, gy, 1, hy - gy + 1, '#4a4a54'); }
    { const [gx, gy] = P(0.05, 0.9, 48), [hx] = P(2.95, 0.9, 48); rect(x, gx, gy, hx - gx, 2, '#c8283c'); ctext(x, 'BUMPER CARS', gx, hx - gx, gy - 8, '#c8a040'); }
    const car = (a, b, c, flip) => { const [cx, cy] = P(a, b, 4); rect(x, cx - 6, cy - 6, 13, 6, c); rect(x, cx - 7, cy - 2, 15, 2, '#2a2a2a'); rect(x, cx + (flip ? -4 : 2), cy - 9, 3, 3, '#3a3a40'); rect(x, cx, cy - 22, 1, 16, '#6a6a76'); };
    car(0.6, 0.6, faded('#c8283c')); car(1.5, 0.75, faded('#3a6ab0'), true); car(2.3, 0.45, faded('#c8a040'));
    face(o, 0, 3, 0.95, 0, 10, (f, fe, w, h) => { for (let i = 0; i < w; i += 6) rect(f, i, 0, 1, h, '#8a8a96'); rect(f, 0, 0, w, 2, '#c8a040'); rect(f, 0, h - 2, w, 2, '#4a4a54'); });
  },
  // Barca de El Túnel varada en el cauce seco (cisne de fibra)
  barca(o, p) {
    const { x, P } = o; const [bx, by] = P(0.5, 0.6, 0), c = p.c || '#e8e0d0';
    rect(x, bx - 12, by - 6, 24, 6, c); rect(x, bx - 12, by - 1, 24, 1, shade(c, -0.4)); rect(x, bx - 10, by - 5, 20, 2, '#3a2a2a');
    rect(x, bx + 10, by - 16, 3, 11, c); rect(x, bx + 11, by - 18, 5, 3, c); rect(x, bx + 15, by - 17, 2, 1, '#e89020'); rect(x, bx + 12, by - 17, 1, 1, '#1a1a1a');
    rect(x, bx - 8, by - 3, 3, 1, RUST); pixelText(x, p.n || '7', bx - 3, by - 5, '#c8283c');
  },
  // Valla metálica con carteles de «DESAPARECIDO» (poster: índice del niño de los 7, o nada)
  vallaCarteles(o, p) {
    const { x, P } = o;
    const [lx, ly] = P(0, 0.5, 0);
    for (let i = 0; i <= 16; i += 2) for (let j = 0; j < 28; j += 2) rect(x, lx + i + (j % 4 ? 1 : 0), ly - 28 + j, 1, 1, '#7a7a86');
    rect(x, lx, ly - 29, 16, 1, '#6a6a76'); rect(x, lx, ly - 29, 1, 29, '#5a5a66');
    if (p.poster != null) {
      const k = p.poster, r = rng(91 + k);
      const X = lx + 2 + Math.floor(r() * 3), Y = ly - 26 + Math.floor(r() * 4);
      rect(x, X, Y, 11, 15, k % 3 ? '#f4efe0' : '#e8e0c8'); rect(x, X, Y, 11, 3, '#c8283c'); rect(x, X + 3, Y + 4, 5, 5, '#8a8070'); rect(x, X + 4, Y + 5, 3, 2, '#c8a888');
      rect(x, X + 1, Y + 10, 9, 1, '#3a3a3a'); rect(x, X + 2, Y + 12, 7, 1, '#3a3a3a');
      if (p.flores) { rect(x, X + 2, ly - 4, 2, 4, '#3a6a2a'); rect(x, X + 1, ly - 6, 2, 2, '#e8609a'); rect(x, X + 4, ly - 5, 2, 2, '#f0e060'); }
    }
  },
  // Farola del parque, muerta (bombilla rota)
  farolaParque(o) {
    const { x, P } = o; const [lx, ly] = P(0.5, 0.5, 0);
    rect(x, lx - 2, ly - 3, 5, 3, '#3a3a40'); rect(x, lx, ly - 50, 1, 47, '#4a4a54');
    rect(x, lx - 4, ly - 54, 9, 4, '#3a3a40'); rect(x, lx - 2, ly - 50, 5, 3, '#a8a8a0'); rect(x, lx, ly - 49, 2, 1, '#5a5a5a');
    rect(x, lx - 6, ly - 44, 13, 1, '#4a4a54'); bulb(x, null, lx - 7, ly - 43, false); bulb(x, null, lx + 6, ly - 43, false);
  },
  // Puesto de feria abandonado (lona rota)
  puestoViejo(o, p) {
    const { x, P } = o; const c = faded(p.c1 || '#c8283c'), wood = '#7a6040';
    for (const a of [0.06, 1.94]) for (const b of [0.25, 0.85]) { const [lx, ly] = P(a, b, 0); rect(x, lx - 1, ly - 40, 2, 40, shade(wood, b > 0.5 ? 0 : -0.25)); }
    b3(x, P, 0.02, 0.55, 1.98, 0.9, 0, 16, wood);
    face(o, 0.02, 1.98, 0.9, 2, 16, (f, fe, w, h) => { for (let i = 0; i < w; i++) rect(f, i, 0, 1, h, (i >> 2) & 1 ? c : '#c8c0a8'); rect(f, 0, 0, w, 2, shade(wood, 0.2)); if (p.label) { rect(f, 2, 4, w - 4, 7, '#2a2a30'); ctext(f, p.label, 0, w, 5, '#c8a040'); } for (let k = 0; k < 6; k++) rect(f, (k * 7) % w, 2 + (k % 3), 1, 6, '#4a3a2a'); });
    face(o, -0.06, 2.06, 0.95, 38, 46, (f, fe, w, h) => { for (let i = 0; i < w; i++) { if (i > w * 0.55 && i < w * 0.75) continue; rect(f, i, 0, 1, h - 2 - (i > w * 0.75 ? 3 : 0), (i >> 2) & 1 ? c : '#c8c0a8'); } });
    const [hx, hy] = P(1.2, 0.85, 40); for (let k = 0; k < 8; k++) rect(x, hx + k, hy + k, 1, 2, (k >> 1) & 1 ? c : '#c8c0a8');   // lona colgando
    if (p.label === 'RINGS') for (let k = 0; k < 5; k++) { const [bx, by] = P(0.3 + k * 0.32, 0.5, 30); rect(x, bx, by, 1, 4, '#c8a040'); rect(x, bx - 1, by, 3, 1, '#c8a040'); }
  },
  // Cartel caído en el suelo
  // Excavadora amarilla aparcada (Día 3: obras de derribo). Ocupa ~3 tiles: orugas, cabina y el brazo apoyado en el suelo
  excavadora(o) {
    const { x, P } = o; const Y = '#d8a820', YD = '#a87a10';
    b3(x, P, 0.1, 0.3, 2.3, 0.9, 0, 7, '#3a3a40');
    for (let a = 0.2; a < 2.3; a += 0.2) { const [tx, ty] = P(a, 0.9, 3); rect(x, tx, ty, 2, 2, '#5a5a60'); }
    b3(x, P, 0.4, 0.35, 2.0, 0.85, 7, 20, Y);
    b3(x, P, 0.5, 0.4, 1.2, 0.8, 20, 34, YD);
    { const [wx, wy] = P(0.55, 0.8, 32); rect(x, wx, wy, 9, 9, '#8ab0c8'); rect(x, wx + 1, wy + 1, 3, 3, '#c8e0f0'); }
    { const [sx, sy] = P(1.6, 0.85, 18); pixelText(x, 'CAT', sx - 6, sy, '#1a1a1a'); }
    // brazo y cazo
    const [a0x, a0y] = P(1.9, 0.6, 24), [a1x, a1y] = P(2.9, 0.6, 40), [a2x, a2y] = P(3.3, 0.6, 6);
    poly(x, [[a0x, a0y], [a1x, a1y - 3], [a1x + 3, a1y], [a0x + 2, a0y + 4]], Y);
    poly(x, [[a1x, a1y], [a2x, a2y], [a2x + 3, a2y + 1], [a1x + 3, a1y + 2]], YD);
    poly(x, [[a2x - 4, a2y], [a2x + 5, a2y - 2], [a2x + 6, a2y + 6], [a2x - 3, a2y + 6]], '#5a5a60');
  },
  // Aviso de demolición en un poste (Día 3)
  avisoDemol(o) {
    const { x, P } = o; const [cx, cy] = P(0.5, 0.6, 0);
    rect(x, cx - 1, cy - 30, 2, 30, '#8a6a4a');
    rect(x, cx - 11, cy - 38, 22, 14, '#f4f0e4'); rect(x, cx - 11, cy - 38, 22, 3, '#c8283c'); rect(x, cx - 11, cy - 25, 22, 1, '#b8b0a0');
    for (let k = 0; k < 3; k++) rect(x, cx - 8, cy - 33 + k * 3, 16 - k * 3, 1, '#3a3a3a');
  },
  // Cinta y conos delante de El Túnel (Día 3)
  conos(o) {
    const { x, P } = o;
    for (const a of [0.1, 1.0, 1.9]) { const [cx, cy] = P(a, 0.6, 0); rect(x, cx - 2, cy - 7, 5, 7, '#e86a20'); rect(x, cx - 1, cy - 5, 3, 1, '#f4f0e4'); rect(x, cx - 3, cy - 1, 7, 1, '#3a3a3a'); }
    const [ax, ay] = P(0.1, 0.6, 6), [bx] = P(1.9, 0.6, 6); for (let i = 0; i < bx - ax; i++) rect(x, ax + i, ay, 1, 1, (i >> 2) & 1 ? '#1a1a1a' : '#e8c820');
  },
  cartelCaido(o, p) {
    const { x, P } = o; const [cx, cy] = P(0.1, 0.7, 0);
    poly(x, [[cx, cy - 3], [cx + 26, cy - 6], [cx + 28, cy - 1], [cx + 2, cy + 2]], '#f4efe0');
    pixelText(x, p.t || 'FUN!', cx + 6, cy - 4, '#c8283c');
    for (let k = 0; k < 4; k++) rect(x, cx + 4 + k * 6, cy - 6 + k % 2, 2, 2, '#3a5a2a');
  },
};
function top(o, a0, a1, b0, b1, z, col) { poly(o.x, [o.P(a0, b0, z), o.P(a1, b0, z), o.P(a1, b1, z), o.P(a0, b1, z)], col); }

// ---------------------------------------------------------------- suelos
export function sueloFairhaven(t, fx, fy, px, py, n) {
  if (t === 'asfaltoViejo') {     // asfalto agrietado con hierbas y charcos secos
    const v = hash2(px >> 1, py, 91);
    let c = [92, 90, 94].map(k => k + n * 10);
    if (v > 0.93) c = [110, 108, 110]; else if (v < 0.06) c = [70, 70, 74];
    const crack = Math.abs(((fx * 0.9 + Math.sin(fy * 2.3) * 0.7) % 4) - 2) < 0.04 || Math.abs(((fy * 1.7 + Math.sin(fx * 1.1)) % 5) - 2.5) < 0.05;
    if (crack) c = hash2(px, py, 93) > 0.5 ? [70, 96, 54] : [54, 54, 58];
    if (hash2(Math.floor(fx * 3), Math.floor(fy * 3), 95) > 0.96) c = [84, 112, 60];
    return c;
  }
  if (t === 'cauce') {            // cauce seco de El Túnel: hormigón con barro agrietado
    const edge = (fx % 1 + 1) % 1;
    let c = [118, 106, 84].map(k => k + n * 8);
    if (Math.abs(((fx * 2.3 + Math.sin(fy * 5) * 0.4) % 1.3) - 0.65) < 0.03) c = [86, 76, 58];
    if (hash2(px >> 1, py, 97) > 0.9) c = [138, 126, 102];
    return c;
  }
  if (t === 'cauceBorde') { let c = [150, 146, 136].map(k => k + n * 10); if ((fx % 1) < 0.05) c = c.map(k => k - 24); return c; }
  return null;
}
