// ===== Museo de Ashford Falls y explanada de la Feria del Cometa =====
// Fachada del museo (columnas, frontón y cúpula con telescopio), fondo de pinos con la noria de Fairhaven a lo lejos,
// puestos de la feria a medio montar, escenario, telescopios y la figura del cometa. Suelos: césped y grava.
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW } from '../util.js';
import { box, onPlaneY } from './props.js';

const b3 = (x, P, a0, b0, a1, b1, z0, z1, c) => box(x, P, a0, b0, a1, b1, z0, z1, shade(c, 0.12), c, shade(c, -0.25));
function face(o, a0, a1, b, z0, z1, draw) {
  const w = Math.round((a1 - a0) * 16), h = Math.round(z1 - z0);
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  draw(fx, fex, w, h);
  const [X, Y] = o.P(a0, b, z1);
  o.x.drawImage(f, Math.round(X), Math.round(Y)); o.ex.drawImage(fe, Math.round(X), Math.round(Y));
}
const ctext = (f, t, X, w, Y, c, s = 1) => pixelText(f, t, X + Math.max(0, Math.round((w - pixelTextW(t, s)) / 2)), Y, c, s);
const STONE = '#ddd4c0', STONE_LT = '#f2ecdc', STONE_DK = '#aaa08a';
const NAVY = '#1a2450', COMET = '#ffe15a';

// ---------------------------------------------------------------- fachada del museo
export const FERIA_FACADES = {
  museo(B) {
    const L = B.x1 - B.x0, W = 16 * L, H = B.H;
    const [c, x] = mkCanvas(W, H), [e, ex] = mkCanvas(W, H);
    // sillares
    rect(x, 0, 0, W, H, STONE);
    for (let j = 10; j < H; j += 6) { rect(x, 0, j, W, 1, STONE_DK); for (let i = (j / 6 % 2) * 9; i < W; i += 18) rect(x, i, j, 1, 6, STONE_DK); }
    rect(x, 0, 0, W, 10, STONE_LT); rect(x, 0, 10, W, 2, STONE_DK); for (let i = 3; i < W; i += 7) rect(x, i, 4, 4, 4, '#cfc6b0');
    rect(x, 0, H - 10, W, 10, STONE_DK); rect(x, 0, H - 10, W, 1, STONE_LT);
    // letrero en el friso
    const t = 'ASHFORD FALLS MUSEUM', tw = pixelTextW(t);
    rect(x, W / 2 - tw / 2 - 5, 14, tw + 10, 9, STONE_LT); pixelText(x, t, Math.round(W / 2 - tw / 2), 16, '#4a3e2a');
    // ventanas altas a los lados (dos pisos), con luz por la tarde
    const d = (B.door - B.x0) * 16, cx = d + 8, pw = 120, px0 = cx - pw / 2;
    const r = rng(B.seed);
    const win = (X, Y, w, h, lit) => {
      rect(x, X - 2, Y - 2, w + 4, h + 4, STONE_LT); rect(x, X, Y, w, h, '#2a3248'); rect(x, X + w / 2, Y, 1, h, STONE_LT); rect(x, X, Y + h / 2, w, 1, STONE_LT);
      if (lit) { rect(ex, X, Y, w, h, '#ffdc9a'); rect(ex, X + w / 2, Y, 1, h, '#000'); rect(ex, X, Y + h / 2, w, 1, '#000'); }
      rect(x, X - 3, Y + h + 2, w + 6, 2, STONE_DK);
    };
    for (let k = 0; k < 8; k++) {
      const wx = k < 4 ? 12 + k * 34 : W - 12 - (8 - k) * 34 + 20;
      if (wx > px0 - 30 && wx < px0 + pw + 10) continue;
      win(wx, 30, 14, 20, r() < 0.5); win(wx, 62, 14, 22, r() < 0.7);
    }
    // pórtico con seis columnas y la pancarta de la Feria
    rect(x, px0, 26, pw, H - 36, '#b8ae96');
    for (let k = 0; k < 6; k++) {
      const X = px0 + 4 + k * 22;
      rect(x, X - 1, 26, 10, 3, STONE_LT); rect(x, X, 29, 8, H - 42, STONE_LT); rect(x, X + 6, 29, 2, H - 42, '#cfc6b0'); for (let i = 2; i < 6; i += 2) rect(x, X + i, 29, 1, H - 42, '#e4ddc8');
      rect(x, X - 1, H - 13, 10, 3, STONE_DK);
    }
    // puerta de bronce con montante de cristal
    rect(x, cx - 12, H - 44, 24, 34, '#3a2a1a'); rect(x, cx - 10, H - 42, 20, 32, '#6a4a28'); rect(x, cx, H - 42, 1, 32, '#3a2a1a');
    rect(x, cx - 10, H - 52, 20, 8, '#2a3248'); rect(ex, cx - 9, H - 51, 18, 6, '#ffe0a0');
    rect(x, cx - 4, H - 26, 2, 3, '#e0c060'); rect(x, cx + 3, H - 26, 2, 3, '#e0c060');
    pixelText(x, '1910', cx - 8, H - 60, '#4a3e2a');
    // pancarta colgada entre columnas
    const bx = px0 + 10, bw = pw - 20, by = 34;
    rect(x, bx, by, bw, 14, NAVY); rect(x, bx, by, bw, 1, COMET); rect(x, bx, by + 13, bw, 1, COMET);
    ctext(x, 'FERIA DEL COMETA  SAB 5', bx, bw, by + 2, COMET); ctext(ex, 'FERIA DEL COMETA  SAB 5', bx, bw, by + 2, '#806a20');
    for (let k = 0; k < 10; k++) rect(x, bx + 4 + k * 2, by + 9 + (k % 2), 2, 1, k < 4 ? '#ffffff' : '#7ab0ff');
    rect(x, bx + 2, by + 8, 3, 3, '#ffffff');
    // carteles de horario junto a la puerta
    rect(x, cx + 16, H - 40, 12, 16, '#f4efe0'); rect(x, cx + 16, H - 40, 12, 2, NAVY); for (let k = 0; k < 4; k++) rect(x, cx + 18, H - 36 + k * 3, 8, 1, '#5a5a5a');
    // escalinata
    for (let s = 0; s < 3; s++) rect(x, px0 - 4 - s * 3, H - 10 + s * 3, pw + 8 + s * 6, 3, s & 1 ? STONE : STONE_LT);
    return { c, e };
  },
};

// cúpula del observatorio con la ranura abierta y el telescopio asomando; frontón sobre el pórtico
export const FERIA_ROOF = {
  museo(x, ex, P, B) {
    const { x0, x1, D, H } = B, mid = (x0 + x1) / 2;
    // frontón
    const c0 = (B.door + 0.5) - 3.75 - 0.2, c1 = (B.door + 0.5) + 3.75 + 0.2, [ax, ay] = P(c0, D, H), [bx] = P(c1, D, H), apex = 20;
    poly(x, [[ax, ay], [(ax + bx) / 2, ay - apex], [bx, ay]], STONE_LT);
    poly(x, [[ax + 6, ay - 2], [(ax + bx) / 2, ay - apex + 5], [bx - 6, ay - 2]], '#cfc6b0');
    rect(x, ax, ay - 1, bx - ax, 2, STONE_DK);
    // el cometa en el tímpano
    const sx = Math.round((ax + bx) / 2);
    for (let k = 0; k < 9; k++) rect(x, sx - 8 + k * 2, ay - 6 - Math.round(k * 0.6), 2, 1, k > 6 ? '#c8a040' : '#a89060');
    rect(x, sx + 9, ay - 12, 3, 3, '#c8a040');
    // tambor y cúpula (retranqueada)
    const dw = 5.2, da = mid - dw / 2, db = 2.0, drum = 18;
    const TW = Math.round(16 * dw);
    const [tf, tfx] = mkCanvas(TW, drum + 40), [te, tex] = mkCanvas(TW, drum + 40);
    const hh = drum + 40;
    // tambor
    rect(tfx, 0, 40, TW, drum, STONE); rect(tfx, 0, 40, TW, 2, STONE_LT); rect(tfx, 0, hh - 2, TW, 2, STONE_DK);
    for (let i = 6; i < TW - 4; i += 12) { rect(tfx, i, 45, 5, 9, '#2a3248'); rect(tex, i, 45, 5, 9, 'rgba(255,220,150,0.5)'); }
    // cúpula de cobre verdoso
    for (let j = 0; j < 40; j++) {
      const t = (40 - j) / 40, hw = Math.round(Math.sqrt(Math.max(0, 1 - t * t)) * TW / 2);
      for (let i = TW / 2 - hw; i < TW / 2 + hw; i++) { const u = (i - (TW / 2 - hw)) / Math.max(1, 2 * hw); rect(tfx, i, j, 1, 1, u < 0.25 ? '#8ac0aa' : u > 0.75 ? '#3a6a5a' : (i % 8 === 0 ? '#4a7a6a' : '#6aa08a')); }
    }
    // ranura del observatorio, abierta, con el tubo del telescopio
    rect(tfx, TW / 2 - 4, 2, 8, 38, '#141a24');
    for (let k = 0; k < 14; k++) rect(tfx, TW / 2 - 2 + k, 18 - k, 4, 3, '#c8ccd4');
    rect(tfx, TW / 2 + 12, 3, 5, 5, '#e8ecf4');
    rect(tex, TW / 2 - 3, 20, 6, 18, 'rgba(255,210,140,0.35)');
    poly(x, [P(da + dw, db, H), P(da + dw, 0.6, H), P(da + dw, 0.6, H + drum), P(da + dw, db, H + drum)], shade(STONE, -0.3));
    onPlaneY(x, tf, ...P(da, db, H + hh)); onPlaneY(ex, te, ...P(da, db, H + hh));
    const [px, py] = P(mid, db, H + hh); rect(x, px, py - 6, 1, 6, '#3a3030'); rect(x, px - 1, py - 7, 3, 1, '#c8a040');
  },
};

// ---------------------------------------------------------------- fondos a los lados: pinos y, a lo lejos, la noria
export const FERIA_GAPS = {
  feriaBosque(B, W, H, x, ex) {
    const r = rng(B.seed || 7), hz = H - 6;
    // bosque lejano: relleno oscuro que enlaza con el fondo del motor (los pinos de delante lo recortan)
    rect(x, 0, hz - 70, W, 42, '#172628');
    for (let i = -8; i < W + 8; i += 3 + Math.floor(r() * 3)) {
      const h = 50 + r() * 60;
      for (let j = 0; j < h; j++) { const hw = Math.round((j / h) * 9) + 1; rect(x, i - hw, hz - 28 - h + j, hw * 2, 1, j % 7 ? '#172628' : '#132022'); }
    }
    if (B.noria) {
      // noria de Fairhaven, parada, recortada contra el cielo
      const cx = Math.round(W * 0.6), cy = hz - 74, R = 30;
      for (let a = 0; a < 360; a += 2) { const t = a * Math.PI / 180; rect(x, cx + Math.round(Math.cos(t) * R), cy + Math.round(Math.sin(t) * R), 1, 1, '#8a8a9a'); }
      for (let k = 0; k < 12; k++) { const t = k * Math.PI / 6; for (let s = 0; s < R; s += 2) rect(x, cx + Math.round(Math.cos(t) * s), cy + Math.round(Math.sin(t) * s), 1, 1, '#76768a'); const gx = cx + Math.round(Math.cos(t) * R), gy = cy + Math.round(Math.sin(t) * R); rect(x, gx - 2, gy, 4, 3, k === 9 ? '#9a3a3a' : '#5a5a6a'); }
      for (const d of [-1, 1]) for (let s = 0; s < 40; s++) rect(x, cx + Math.round(d * s * 0.5), cy + s, 1, 1, '#6a6a7a');
      rect(ex, cx - 3, cy + Math.round(R * 0.5) + 1, 2, 2, '#ff5040');   // una bombilla que sigue encendida
    }
    for (const [hb, hh, c1, c2] of [[hz - 24, 34, '#3a5a4a', '#324e40'], [hz - 10, 44, '#2c4a3a', '#24402f'], [hz, 52, '#22382c', '#1a3024']]) {
      for (let i = -6; i < W + 6; i += 6 + Math.floor(r() * 5)) {
        if (B.noria && hb < hz - 20 && i > W * 0.45 && i < W * 0.75 && r() < 0.5) continue;    // que se vea algo más de la noria
        const h = hh * (0.6 + r() * 0.5);
        for (let j = 0; j < h; j++) { const hw = Math.round((j / h) * 7) + 1; rect(x, i - hw, hb - h + j, hw * 2, 1, j % 5 ? c1 : c2); }
        rect(x, i - 1, hb - 2, 2, 3, '#3a2a1a');
      }
    }
  },
};

// ---------------------------------------------------------------- objetos de la explanada
export const FERIA_PAINTERS = {
  // Puesto de feria: armazón de madera, toldo a rayas y mostrador; done: false = a medio montar
  caseta(o, p) {
    const { x, ex, P } = o; const c1 = p.c1 || '#c8283c', c2 = '#f4efe0', wood = '#a8804a', L = p.w || 2;
    for (const a of [0.06, L - 0.06]) for (const b of [0.25, 0.85]) { const [lx, ly] = P(a, b, 0); rect(x, lx - 1, ly - 40, 2, 40, shade(wood, b > 0.5 ? 0 : -0.25)); }
    if (p.done !== false) {
      // trasera de lona y mostrador con faldón a rayas
      face(o, 0.06, L - 0.06, 0.3, 14, 38, (f, fe, w, h) => { rect(f, 0, 0, w, h, shade(c1, -0.45)); for (let i = 0; i < w; i += 4) rect(f, i, 0, 1, h, shade(c1, -0.55)); });
      b3(x, P, 0.02, 0.55, L - 0.02, 0.9, 0, 16, wood);
      face(o, 0.02, L - 0.02, 0.9, 2, 16, (f, fe, w, h) => {
        for (let i = 0; i < w; i++) rect(f, i, 0, 1, h, (i >> 2) & 1 ? c1 : c2); rect(f, 0, 0, w, 2, shade(wood, 0.2));
        if (p.label) { const lw = pixelTextW(p.label) + 4; rect(f, Math.round(w / 2 - lw / 2), 4, lw, 7, NAVY); ctext(f, p.label, 0, w, 5, COMET); ctext(fe, p.label, 0, w, 5, '#806a20'); }
      });
      // toldo a rayas con faldón de picos
      face(o, -0.06, L + 0.06, 0.95, 38, 46, (f, fe, w, h) => {
        for (let i = 0; i < w; i++) rect(f, i, 0, 1, h - 2, (i >> 2) & 1 ? c1 : c2);
        for (let i = 0; i < w; i += 4) rect(f, i + 1, h - 2, 2, 2, ((i >> 2) & 1) ? c1 : c2);
        rect(f, 0, 0, w, 1, shade(c1, 0.25));
      });
      // bombillas del toldo (de noche)
      for (let k = 0; k < L * 4; k++) { const [lx, ly] = P(0.15 + k * 0.25, 0.95, 37); rect(x, lx, ly, 1, 1, '#f4e0a0'); rect(ex, lx, ly, 1, 1, '#ffe890'); }
      const n = L * 3;
      if (p.goods === 'peluches') for (let k = 0; k < n; k++) { const [gx, gy] = P(0.2 + k * (L - 0.4) / n, 0.45, 34); rect(x, gx, gy, 4, 5, ['#e86aa8', '#6ab0e8', '#ffe15a', '#7ad07a'][k % 4]); rect(x, gx + 1, gy + 1, 1, 1, '#1a1a1a'); rect(x, gx + 2, gy + 1, 1, 1, '#1a1a1a'); rect(x, gx + 1, gy - 2, 1, 2, '#6a6a6a'); }
      if (p.goods === 'algodon') { for (let k = 0; k < n; k++) { const [gx, gy] = P(0.25 + k * (L - 0.5) / n, 0.6, 22); rect(x, gx, gy - 6, 4, 5, k % 2 ? '#f8b8d8' : '#b8d8f8'); rect(x, gx + 1, gy - 1, 1, 5, '#f4efe0'); } }
      if (p.goods === 'cometas') for (let k = 0; k < n - 1; k++) { const [gx, gy] = P(0.3 + k * (L - 0.6) / (n - 1), 0.45, 34); poly(x, [[gx + 2, gy], [gx + 4, gy + 3], [gx + 2, gy + 6], [gx, gy + 3]], ['#c8283c', COMET, '#3a6ab0'][k % 3]); for (let s = 1; s < 5; s++) rect(x, gx + 2 + (s & 1), gy + 6 + s, 1, 1, '#ffffff'); }
      if (p.goods === 'tartas') for (let k = 0; k < 3; k++) { const [gx, gy] = P(0.35 + k * (L - 0.7) / 2, 0.62, 16); rect(x, gx - 5, gy - 2, 10, 2, '#e8e8f0'); rect(x, gx - 4, gy - 5, 8, 3, ['#d8a050', '#c86a3a', '#e8c070'][k]); rect(x, gx - 3, gy - 6, 6, 1, ['#e8c070', '#8a2a3a', '#f4e0a0'][k]); rect(x, gx - 1, gy - 7, 2, 1, '#c83030'); const [nx, ny] = P(0.35 + k * (L - 0.7) / 2, 0.9, 12); rect(x, nx - 2, ny, 5, 5, '#f4f0e4'); pixelText(x, String(k + 1), nx - 1, ny, '#1a1a2a'); }
      if (p.goods === 'anillas') { for (let k = 0; k < 9; k++) { const [gx, gy] = P(0.25 + (k % 5) * (L - 0.5) / 4, 0.45 + (k > 4 ? 0.12 : 0), k > 4 ? 18 : 22); rect(x, gx, gy - 8, 3, 7, ['#3a8a4a', '#6a3a2a', '#3a6ab0'][k % 3]); rect(x, gx + 1, gy - 10, 1, 2, '#c8c8c0'); } for (let k = 0; k < 3; k++) { const [rx, ry] = P(0.3 + k * 0.5, 0.8, 30); rect(x, rx, ry, 5, 1, '#e8c040'); rect(x, rx, ry + 3, 5, 1, '#e8c040'); rect(x, rx - 1, ry + 1, 1, 2, '#e8c040'); rect(x, rx + 5, ry + 1, 1, 2, '#e8c040'); } }
      if (p.goods === 'tombola') { const [gx, gy] = P(L / 2, 0.55, 16); rect(x, gx - 7, gy - 12, 14, 10, '#c8a040'); rect(x, gx - 6, gy - 11, 12, 8, '#e8d8a0'); for (let k = 0; k < 5; k++) rect(x, gx - 5 + k * 2, gy - 10 + (k % 3) * 2, 1, 1, ['#c8283c', '#3a6ab0', '#3a8a4a'][k % 3]); rect(x, gx + 7, gy - 8, 3, 1, '#6a6a70'); rect(x, gx + 9, gy - 8, 1, 3, '#6a6a70'); rect(x, gx - 1, gy - 2, 2, 2, '#6a6a70'); for (let k = 0; k < 4; k++) { const [tx, ty] = P(0.15 + k * 0.5, 0.4, 32); rect(x, tx, ty, 4, 5, ['#f4e0a0', '#f8b8d8', '#b8d8f8', '#c8e8b0'][k]); rect(x, tx + 1, ty + 1, 2, 1, '#3a3a3a'); } }
      if (p.goods === 'hotdog') { const [gx, gy] = P(L / 2, 0.6, 16); rect(x, gx - 6, gy - 5, 12, 5, '#c8c8d0'); rect(x, gx - 5, gy - 4, 10, 3, '#3a3a3a'); rect(x, gx - 4, gy - 4, 3, 1, '#c86a3a'); rect(x, gx + 1, gy - 4, 3, 1, '#c86a3a'); }
    } else {
      // a medio montar: travesaño, tablones en el suelo y el toldo enrollado
      { const [ax, ay] = P(0.06, 0.25, 40), [bx2] = P(L - 0.06, 0.25, 40); rect(x, ax, ay, bx2 - ax, 2, shade(wood, -0.1)); }
      const [tx, ty] = P(0.1, 0.75, 0); rect(x, tx, ty - 2, 20, 2, wood); rect(x, tx + 3, ty - 4, 16, 2, shade(wood, -0.15));
      const [rx, ry] = P(0.2, 0.55, 0); for (let i = 0; i < 22; i++) rect(x, rx + i, ry - 4, 1, 4, (i >> 1) & 1 ? c1 : c2);
      const [hx, hy] = P(L - 0.4, 0.8, 0); rect(x, hx, hy - 3, 5, 3, '#c83a2a'); rect(x, hx + 1, hy - 4, 3, 1, '#7a7a7a');   // caja de herramientas
    }
  },
  // Escenario de tablas con faldón y la pancarta del cometa (3 tiles de ancho)
  escenario(o) {
    const { x, ex, P } = o; const wood = '#8a6040';
    b3(x, P, 0, 0.1, 3, 0.95, 0, 14, wood);
    face(o, 0, 3, 0.95, 0, 14, (f, fe, w, h) => { for (let i = 0; i < w; i++) rect(f, i, 0, 1, h, (Math.floor(i / 3) & 1) ? NAVY : '#2a3a7a'); for (let i = 0; i < w; i += 6) rect(f, i, h - 3, 3, 3, COMET); rect(f, 0, 0, w, 2, shade(wood, 0.2)); });
    for (let s = 0; s < 2; s++) b3(x, P, 1.2, 0.95 + s * 0.15, 1.8, 1.1 + s * 0.15, 0, 10 - s * 5, wood);
    for (const a of [0.05, 2.95]) { const [lx, ly] = P(a, 0.15, 14); rect(x, lx - 1, ly - 50, 2, 50, '#3a3a40'); }
    const [bx, by] = P(0.05, 0.15, 64);
    const bw = 46; rect(x, bx, by, bw, 13, NAVY); rect(x, bx, by, bw, 1, COMET); ctext(x, 'HALLEY 86', bx, bw, by + 4, COMET); ctext(ex, 'HALLEY 86', bx, bw, by + 4, '#806a20');
    // focos del escenario
    for (const a of [0.4, 2.6]) { const [fx, fy] = P(a, 0.2, 62); rect(x, fx - 2, fy, 4, 3, '#2a2a2a'); rect(ex, fx - 1, fy + 2, 2, 1, '#fff0c0'); }
    // micrófono de pie y altavoz
    const [mx, my] = P(1.5, 0.5, 14); rect(x, mx, my - 16, 1, 16, '#9aa0a8'); rect(x, mx - 1, my - 19, 3, 3, '#2a2a2a');
    b3(x, P, 2.3, 0.3, 2.85, 0.7, 14, 30, '#2a2a2a'); const [sx, sy] = P(2.57, 0.7, 26); rect(x, sx - 2, sy, 5, 5, '#4a4a4a'); rect(x, sx - 1, sy + 1, 3, 3, '#1a1a1a');
  },
  // Telescopio de aficionado en trípode (apunta al cielo)
  telescopio(o, p) {
    const { x, P } = o; const [cx, cy] = P(0.5, 0.55, 0);
    for (const d of [-5, 0, 5]) for (let s = 0; s < 22; s++) rect(x, cx + Math.round(d * s / 22), cy - 22 + s, 1, 1, '#3a3a40');
    const dir = p.flip ? -1 : 1;
    for (let k = 0; k < 16; k++) rect(x, cx - 6 * dir + Math.round(k * 0.9) * dir, cy - 20 - Math.round(k * 0.55), 3, 3, k < 2 ? '#1a1a1a' : '#e8ecf4');
    rect(x, cx + 9 * dir, cy - 30, 2, 2, '#c8ccd4');
    if (p.cartel) { rect(x, cx - 6, cy - 6, 12, 5, '#f4efe0'); pixelText(x, '25C', cx - 5, cy - 6, NAVY); }
  },
  // Figura de contrachapado del cometa con agujero para la cara
  cometaFigura(o) {
    const { x, ex, P } = o; const [cx, cy] = P(0.5, 0.6, 0);
    rect(x, cx - 6, cy - 2, 2, 2, '#5a4a3a'); rect(x, cx + 5, cy - 2, 2, 2, '#5a4a3a');
    // cola
    for (let k = 0; k < 26; k++) { const w = Math.max(1, 12 - Math.round(k * 0.4)); rect(x, cx - 22 + k, cy - 34 + Math.round(k * 0.5) - w / 2 + 10, 1, w, k % 3 ? '#7ab0ff' : '#ffffff'); }
    // cabeza con cara sonriente y agujero
    for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const d = i * i + j * j; if (d <= 81) rect(x, cx + 6 + i, cy - 30 + j, 1, 1, d > 64 ? '#c8a020' : COMET); }
    for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 9) rect(x, cx + 6 + i, cy - 30 + j, 1, 1, '#1a1a24');
    rect(x, cx - 2, cy - 18, 16, 6, '#f4efe0'); pixelText(x, 'HOLA!', cx - 2, cy - 18, '#c8283c');
    rect(x, cx, cy - 12, 1, 12, '#8a6040'); rect(x, cx + 10, cy - 12, 1, 12, '#8a6040');
  },
  // Taquilla de la feria (caseta de tickets)
  taquillaFeria(o) {
    const { x, ex, P } = o; const c = '#2a3a7a';
    b3(x, P, 0.1, 0.25, 0.9, 0.85, 0, 40, c);
    face(o, 0.1, 0.9, 0.85, 0, 40, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, c); for (let i = 0; i < w; i += 3) rect(f, i, 0, 1, h, shade(c, 0.12));
      rect(f, 1, 8, w - 2, 12, '#141a2a'); rect(fe, 2, 9, w - 4, 10, 'rgba(255,230,160,0.35)'); rect(f, 1, 20, w - 2, 2, COMET);
      rect(f, 0, 2, w, 5, COMET); ctext(f, 'TIX', 0, w, 2, NAVY);
    });
    const [rx, ry] = P(0.5, 0.25, 40); poly(x, [[rx - 9, ry], [rx, ry - 8], [rx + 9, ry]], '#c8283c'); rect(x, rx, ry - 10, 1, 2, COMET);
  },
  // Mástil con guirnalda de banderines hacia la derecha (encadenar varios)
  guirnalda(o, p) {
    const { x, ex, P } = o; const [px, py] = P(0.5, 0.5, 0);
    rect(x, px, py - 48, 1, 48, '#6a6a72'); rect(x, px - 2, py - 1, 5, 1, '#3a3a40');
    if (p.end) return;
    const cols = ['#c8283c', COMET, '#3a6ab0', '#f4efe0', '#3a9a5a'];
    for (let k = 0; k < 16; k++) {
      const t = k / 16, sag = Math.round(Math.sin(t * Math.PI) * 6);
      rect(x, px + k, py - 48 + sag, 1, 1, '#2a2a2a');
      if (k % 3 === 1) { const cc = cols[(k / 3 | 0) % cols.length]; for (let j = 0; j < 4; j++) rect(x, px + k - 1 + Math.floor(j / 2), py - 47 + sag + j, 3 - Math.floor(j / 1.5), 1, cc); }
      if (k % 4 === 2) { rect(ex, px + k, py - 47 + sag, 1, 1, '#ffe890'); }
    }
  },
  // Cartel en caballete de la feria
  cartelFeria(o, p) {
    const { x, P } = o; const [cx, cy] = P(0.5, 0.6, 0);
    rect(x, cx - 7, cy - 22, 1, 22, '#8a6040'); rect(x, cx + 6, cy - 22, 1, 22, '#8a6040');
    rect(x, cx - 9, cy - 34, 18, 16, NAVY); rect(x, cx - 9, cy - 34, 18, 1, COMET);
    ctext(x, p.t1 || 'SAB 5', cx - 9, 18, cy - 32, COMET); ctext(x, p.t2 || '6 PM', cx - 9, 18, cy - 25, '#f4efe0');
  },
};

// ---------------------------------------------------------------- suelos
export function sueloFeria(t, fx, fy, px, py, n) {
  if (t === 'explanada') {   // césped pisoteado con calvas
    const v = hash2(px >> 1, py, 71);
    let c = [86, 128, 62].map(k => k + n * 16);
    if (v > 0.92) c = c.map(k => k + 18); else if (v < 0.05) c = c.map(k => k - 18);
    const bare = Math.sin(fx * 0.7) * Math.sin(fy * 1.3) > 0.72; if (bare) c = [132, 116, 84].map(k => k + n * 10);
    return c;
  }
  if (t === 'grava') {       // camino de grava
    const v = hash2(px, py, 73);
    let c = [168, 156, 136].map(k => k + n * 12);
    if (v > 0.85) c = [196, 186, 166]; else if (v < 0.12) c = [130, 120, 104];
    return c;
  }
  return null;
}
