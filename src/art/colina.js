// ===== Colina del Canal 9 · la falda =====
// Vista de la colina desde abajo: la ladera con abetos, la carretera en curvas que sube y, arriba del todo,
// la emisora abandonada desde 1962 y la antena con su luz roja (que vuelve a parpadear).
// Props: cartel verde de carretera, quitamiedos, poste de teléfono con cables.
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW } from '../util.js';
import { firTree } from './casas.js';

function face(o, a0, a1, b, z0, z1, draw) {
  const w = Math.round((a1 - a0) * 16), h = Math.round(z1 - z0);
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  draw(fx, fex, w, h);
  const [X, Y] = o.P(a0, b, z1);
  o.x.drawImage(f, Math.round(X), Math.round(Y)); o.ex.drawImage(fe, Math.round(X), Math.round(Y));
}
const ctext = (f, t, X, w, Y, c) => pixelText(f, t, X + Math.max(0, Math.round((w - pixelTextW(t)) / 2)), Y, c);

// ---------------------------------------------------------------- huecos del fondo
export const COLINA_GAPS = {
  // La base de la antena, de cerca: patas de celosía que se pierden hacia arriba, valla con candado y la escalerilla
  antenaBase(B, W, H, x, ex) {
    const r = rng(B.seed || 4), hz = H - 6, cx = Math.round(W / 2);
    rect(x, 0, hz - 70, W, 70, '#172628');
    for (let i = -8; i < W + 8; i += 3 + Math.floor(r() * 3)) { const h = 50 + r() * 60; for (let j = 0; j < h; j++) { const hw = Math.round((j / h) * 9) + 1; rect(x, i - hw, hz - 28 - h + j, hw * 2, 1, j % 7 ? '#172628' : '#132022'); } }
    // la torre: cuatro patas que se estrechan hacia arriba, con riostras en X y franjas rojas y blancas
    const top = 0, base = hz - 4;
    for (let Y = top; Y < base; Y++) {
      const t = (Y - top) / (base - top), hw = Math.round(18 + t * 52), iw = Math.round(hw * 0.55);
      const band = Math.floor((base - Y) / 40) % 2 ? '#c8283c' : '#d8d8e0';
      rect(x, cx - hw - 1, Y, 3, 1, band); rect(x, cx + hw - 1, Y, 3, 1, shade(band, -0.15));
      rect(x, cx - iw, Y, 2, 1, '#6a6a74'); rect(x, cx + iw - 1, Y, 2, 1, '#5a5a64');
      const seg = 24, k = (base - Y) % seg, d = k / seg;
      rect(x, Math.round(cx - hw + d * hw * 2), Y, 2, 1, '#8a8a94'); rect(x, Math.round(cx + hw - d * hw * 2) - 1, Y, 2, 1, '#7a7a84');
      if (k === 0) rect(x, cx - hw, Y, hw * 2, 2, '#9a9aa4');
    }
    // escalerilla por el centro
    for (let Y = top; Y < base - 6; Y += 4) rect(x, cx - 3, Y, 7, 1, '#b8b8c0'); rect(x, cx - 4, top, 1, base - top - 6, '#9a9aa4'); rect(x, cx + 4, top, 1, base - top - 6, '#9a9aa4');
    rect(x, cx - 6, base - 34, 13, 16, '#5a5e66'); rect(x, cx - 6, base - 34, 13, 1, '#7a7e86');                     // jaula de la escalera, con candado
    rect(x, cx - 1, base - 28, 3, 4, '#c8a040');
    // cajas de conexión y cables que salen por abajo hacia la emisora (a la izquierda)
    rect(x, cx + 20, base - 22, 14, 18, '#7a7e84'); rect(x, cx + 20, base - 22, 14, 2, '#9a9ea4'); rect(x, cx + 25, base - 16, 4, 3, '#2a2a30');
    rect(ex, cx + 26, base - 15, 2, 1, '#40ff60');                                                                         // un piloto verde encendido
    for (let i = 0; i < cx + 20; i++) rect(x, i, base - 3 + Math.round(Math.sin(i / 9)), 1, 1, '#1a1a1a');
    // valla de alambre alrededor de la base
    const f0 = 6, f1 = W - 6, fy = hz - 34;
    for (let i = f0; i < f1; i++) for (let j = fy; j < hz; j++) if (((i + j) % 6 === 0) || ((i - j + 600) % 6 === 0)) rect(x, i, j, 1, 1, '#8a8e94');
    for (let i = f0; i <= f1; i += 24) rect(x, i, fy - 4, 2, 38, '#6a6e74');
    for (let i = f0; i < f1; i += 3) rect(x, i, fy - 6 + (i % 2), 2, 1, '#9a9ea4');                                      // alambre de espino
    rect(x, cx - 22, fy + 6, 44, 11, '#f4efe0'); rect(x, cx - 22, fy + 6, 44, 2, '#c8283c'); ctext(x, 'DANGER', cx - 22, 44, fy + 9, '#c8283c');
    ctext(x, 'HIGH VOLTAGE', cx - 30, 60, fy + 19, '#e8e0c0');
  },
  // La colina: ladera que sube hacia la derecha, carretera en zigzag, la emisora arriba y la antena de celosía
  colinaVista(B, W, H, x, ex) {
    const r = rng(B.seed || 9), hz = H - 6;
    // bosque lejano (enlaza con el fondo del motor)
    rect(x, 0, hz - 70, W, 70, '#172628');
    for (let i = -8; i < W + 8; i += 3 + Math.floor(r() * 3)) { const h = 50 + r() * 50; for (let j = 0; j < h; j++) { const hw = Math.round((j / h) * 9) + 1; rect(x, i - hw, hz - 28 - h + j, hw * 2, 1, j % 7 ? '#172628' : '#132022'); } }
    // la ladera: perfil que sube de izquierda a derecha (lejos: todo pequeño)
    const ridge = i => Math.round(hz - 30 - (i / W) * 46 - Math.sin(i / 37) * 4);
    for (let i = 0; i < W; i++) { const t = ridge(i); rect(x, i, t, 1, hz - t, '#24402e'); if (hash2(i, 3, 5) > 0.7) rect(x, i, t, 1, 2, '#2e5038'); }
    // la carretera en curvas (tramos diagonales, de abajo a arriba, hasta la emisora)
    const sx = Math.round(W * 0.62), sy = ridge(sx) + 3;
    const road = [[0.04, hz - 6], [0.5, hz - 16], [0.2, hz - 28], [0.56, hz - 40], [sx / W, sy]];
    for (let k = 0; k < road.length - 1; k++) {
      const [a0, y0] = road[k], [a1, y1] = road[k + 1], X0 = a0 * W, X1 = a1 * W, n = Math.ceil(Math.abs(X1 - X0));
      for (let s = 0; s <= n; s++) { const X = Math.round(X0 + (X1 - X0) * s / n), Y = Math.round(y0 + (y1 - y0) * s / n); rect(x, X - 2, Y, 5, 2, '#5a5a5e'); rect(x, X - 2, Y + 2, 5, 1, '#3a3a3e'); }
    }
    // abetos de la ladera (tapan trozos de la carretera)
    for (let k = 0; k < 70; k++) { const i = Math.floor(r() * W), t = ridge(i), Y = t + 5 + Math.floor(r() * (hz - t - 4)), h = 7 + r() * 9; firTree(x, i, Y, h, 100 + k, ['#1e3a2a', '#2a4a34', '#142a1e']); }
    // tendido eléctrico que sube la colina
    const poles = [0.1, 0.24, 0.38, 0.5, sx / W - 0.04].map(a => { const X = Math.round(W * a); return [X, ridge(X) + Math.round((hz - ridge(X)) * 0.45)]; });
    poles.forEach(([X, Y], k) => { rect(x, X, Y - 10, 1, 10, '#3a2a20'); rect(x, X - 2, Y - 10, 5, 1, '#3a2a20'); if (k) { const [X0, Y0] = poles[k - 1]; for (let s = 0; s < X - X0; s++) rect(x, X0 + s, Math.round(Y0 - 10 + (Y - Y0) * s / (X - X0) + Math.sin(s / (X - X0) * Math.PI) * 2), 1, 1, '#2a2a2a'); } });
    // la emisora, arriba
    rect(x, sx - 16, sy - 12, 32, 12, '#8a8a84'); rect(x, sx - 16, sy - 12, 32, 1, '#a8a8a0'); rect(x, sx - 16, sy - 1, 32, 1, '#5a5a56');
    for (let k = 0; k < 4; k++) rect(x, sx - 13 + k * 7, sy - 8, 4, 3, '#2a2a30');
    rect(x, sx + 8, sy - 16, 7, 4, '#6a6a66'); rect(x, sx - 14, sy - 17, 20, 5, '#c8c0a8'); rect(x, sx - 12, sy - 15, 16, 1, '#6a2a2a');   // letrero (ilegible de lejos)
    // la antena de celosía
    const ax = Math.round(W * 0.8), ay = ridge(ax) + 3, AH = 36;
    for (let s = 0; s < AH; s++) {
      const hw = Math.round(5 - (s / AH) * 4), Y = ay - s;
      rect(x, ax - hw, Y, 1, 1, '#a8a8b0'); rect(x, ax + hw, Y, 1, 1, '#8a8a94');
      if (s % 6 === 0) rect(x, ax - hw, Y, hw * 2 + 1, 1, s % 12 ? '#9a9aa4' : '#c8283c');
      else rect(x, Math.round(ax - hw + ((s % 6) / 6) * hw * 2), Y, 1, 1, '#7a7a84');
    }
    rect(x, ax, ay - AH - 6, 1, 6, '#8a8a94'); rect(x, ax - 3, ay - 20, 2, 3, '#d8d8e0'); rect(x, ax + 2, ay - 26, 2, 3, '#d8d8e0');
    // la luz roja de lo alto
    rect(x, ax - 1, ay - AH - 8, 3, 2, '#ff3020'); rect(ex, ax - 3, ay - AH - 10, 7, 6, '#ff2010'); rect(ex, ax - 1, ay - AH - 8, 3, 2, '#ffa090');
    // abetos cercanos al pie
    for (let i = -6; i < W + 6; i += 5 + Math.floor(r() * 6)) firTree(x, i, hz, 14 + r() * 16, 200 + i, null);
  },
};

// ---------------------------------------------------------------- fachadas
export const COLINA_FACADES = {
  // La emisora del Canal 9: hormigón de los 50, letras de chapa (falta la E), cristales tapiados y la puerta encadenada
  emisora(B) {
    const L = B.x1 - B.x0, W = 16 * L, H = B.H;
    const [c, x] = mkCanvas(W, H), [e, ex] = mkCanvas(W, H);
    rect(x, 0, 0, W, H, '#a8a49a'); for (let j = 0; j < H; j += 12) rect(x, 0, j, W, 1, '#98948a');
    for (let k = 0; k < 140; k++) rect(x, Math.floor(hash2(k, 1, 9) * W), Math.floor(hash2(k, 2, 9) * H), 1, 2 + Math.floor(hash2(k, 3, 9) * 6), '#8a867c');   // churretes
    rect(x, 0, 0, W, 6, '#7a766c'); rect(x, 0, 6, W, 1, '#5a564c');
    // letras de chapa: CHANNEL 9 (la E se cayó: queda la sombra)
    const word = 'CHANNEL 9', sc = 2, tw = pixelTextW(word, sc), tx = Math.round((W - tw) / 2), ty = 14;
    const eX = tx + pixelTextW('CHANN', sc), nX = tx + pixelTextW('CHANNEL ', sc);
    pixelText(x, 'CHANN', tx, ty, '#3a5a8a', sc); pixelText(x, 'E', eX, ty, '#c4c0b6', sc); pixelText(x, 'L', eX + pixelTextW('E', sc), ty, '#3a5a8a', sc); pixelText(x, '9', nX, ty, '#c8283c', sc);
    // logo: un 9 dentro de una antena con rayos
    const lx = W - 34, ly = 12;
    rect(x, lx, ly, 22, 22, '#e8e4da'); rect(x, lx + 10, ly + 4, 2, 14, '#5a5a64'); for (const d of [-4, 4]) rect(x, lx + 11 + d, ly + 8, 1, 6, '#5a5a64');
    pixelText(x, '9', lx + 9, ly + 15, '#c8283c'); for (const [a, b] of [[2, 3], [18, 3], [1, 10], [19, 10]]) rect(x, lx + a, ly + b, 2, 1, '#c8a040');
    // ventanas altas tapiadas
    for (let k = 0; k < Math.floor(W / 40); k++) { const wx = 10 + k * 40; if (wx + 26 > W - 38) break; rect(x, wx, 34, 26, 14, '#2a2a30'); for (let j = 0; j < 3; j++) rect(x, wx - 1, 35 + j * 5, 28, 3, j % 2 ? '#8a6a4a' : '#7a5a3a'); }
    // puerta de cristal doble con cadena y el candado del logo
    const d = (B.door - B.x0) * 16 - 8;
    rect(x, d - 2, H - 40, 36, 40, '#5a5a56'); rect(x, d, H - 38, 15, 38, '#2a3038'); rect(x, d + 17, H - 38, 15, 38, '#2a3038');
    rect(x, d + 2, H - 36, 4, 10, 'rgba(200,220,240,0.25)'); rect(x, d + 19, H - 36, 4, 10, 'rgba(200,220,240,0.25)');
    rect(x, d + 12, H - 22, 8, 1, '#8a8a90'); for (let k = 0; k < 6; k++) rect(x, d + 9 + k * 2, H - 21 + (k % 2), 2, 1, '#aaaab0');
    rect(x, d + 14, H - 19, 4, 5, '#c8a040'); rect(x, d + 15, H - 18, 2, 2, '#c8283c');
    rect(x, d - 2, H - 48, 36, 7, '#e8e4da'); ctext(x, 'STUDIO', d - 2, 36, H - 47, '#3a3a40');
    rect(x, d + 36, H - 30, 20, 12, '#f4efe0'); ctext(x, 'NO', d + 36, 20, H - 29, '#c8283c'); ctext(x, 'ENTRY', d + 34, 24, H - 23, '#3a3a40');
    // a la izquierda, la ventanilla de recepción con persiana
    rect(x, 12, H - 32, 30, 20, '#4a4e56'); for (let j = H - 32; j < H - 12; j += 2) rect(x, 12, j, 30, 1, '#3a3e46');
    rect(x, 0, H - 3, W, 3, '#6a665c');
    return { c, e };
  },
};

// ---------------------------------------------------------------- props
export const COLINA_PAINTERS = {
  // Furgoneta de exteriores del Canal 9: blanca, con el 9, ruedas pinchadas y la parabólica del techo torcida
  furgonetaTV(o) {
    const { x, P } = o;
    const [a, ay] = P(0, 0.6, 0), [b] = P(3, 0.6, 0), L = b - a;
    rect(x, a + 2, ay - 36, L - 4, 32, '#e8e4da'); rect(x, a + 2, ay - 36, L - 4, 2, '#f8f4ea'); rect(x, a + 2, ay - 6, L - 4, 2, '#a8a49a');
    rect(x, a + L - 16, ay - 32, 12, 11, '#2a3440'); rect(x, a + L - 15, ay - 31, 3, 4, 'rgba(255,255,255,0.25)');   // parabrisas lateral
    rect(x, a + 4, ay - 20, L - 24, 3, '#3a5a8a'); rect(x, a + 4, ay - 16, L - 24, 1, '#c8283c');
    pixelText(x, '9', a + 8, ay - 30, '#c8283c'); pixelText(x, 'NEWS', a + 14, ay - 30, '#3a5a8a');
    for (const w of [8, L - 14]) { rect(x, a + w, ay - 6, 9, 5, '#1a1a1a'); rect(x, a + w + 2, ay - 5, 5, 3, '#5a5a5e'); rect(x, a + w, ay - 2, 9, 2, '#2a2a2a'); }
    rect(x, a + 20, ay - 42, 2, 6, '#8a8a94'); poly(x, [[a + 12, ay - 48], [a + 30, ay - 44], [a + 28, ay - 40], [a + 14, ay - 42]], '#d8d8e0');    // parabólica torcida
    for (let k = 0; k < 12; k++) rect(x, a + 2 + Math.floor(hash2(k, 4, 6) * (L - 6)), ay - 36 + Math.floor(hash2(k, 5, 6) * 30), 2, 1, '#8a5a3a');  // óxido
  },
  // Parabólica grande en el suelo, apuntando al pueblo (al oeste)
  parabolica(o) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    rect(x, cx - 2, cy - 22, 4, 22, '#6a6a74'); rect(x, cx - 8, cy - 4, 16, 4, '#5a5a64');
    for (let j = -20; j <= 20; j++) { const w = Math.round(Math.sqrt(400 - j * j) / 2.6); rect(x, cx - 6 - w, cy - 40 + j, w + 2, 1, j % 5 ? '#d8d8e0' : '#b8b8c4'); }
    rect(x, cx - 24, cy - 41, 14, 1, '#8a8a94'); rect(x, cx - 26, cy - 43, 4, 4, '#5a5a64');                                 // el receptor, hacia el pueblo
  },
  // La E de chapa caída del letrero
  letraCaida(o) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    poly(x, [[cx - 8, cy - 2], [cx + 8, cy - 5], [cx + 9, cy - 1], [cx - 7, cy + 2]], '#3a5a8a');
    rect(x, cx - 4, cy - 3, 2, 2, '#a8a49a'); rect(x, cx + 2, cy - 4, 2, 2, '#a8a49a'); rect(x, cx + 6, cy - 3, 3, 1, '#8a5a3a');
  },
  // Cartel verde de carretera: CHANNEL 9 / 2 MI con flecha
  cartelCanal9(o) {
    const { x, P } = o;
    for (const a of [0.15, 0.85]) { const [lx, ly] = P(a, 0.5, 0); rect(x, lx, ly - 34, 2, 34, '#6a6e76'); rect(x, lx, ly - 34, 1, 34, '#8a8e96'); }
    face(o, -0.75, 1.75, 0.5, 30, 50, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#f4f4ee'); rect(f, 1, 1, w - 2, h - 2, '#2a6a3a');
      ctext(f, 'CHANNEL 9', 0, w, 3, '#f4f4ee'); ctext(f, '2 MI', 0, w - 8, 11, '#f4f4ee');
      rect(f, w - 12, 13, 6, 1, '#f4f4ee'); rect(f, w - 8, 12, 1, 3, '#f4f4ee'); rect(f, w - 7, 13, 1, 1, '#f4f4ee');
      for (let k = 0; k < 7; k++) rect(f, Math.floor(hash2(k, 1, 4) * w), Math.floor(hash2(k, 2, 4) * h), 1, 1, '#5a4a3a');   // perdigones
      rect(f, 3, 12, 2, 2, '#1a1a1a'); rect(f, w - 4, 17, 2, 1, '#1a1a1a');
    });
  },
  // quitamiedos de chapa (un tramo por casilla); p.end: remate
  guardarrail(o, p) {
    const { x, P } = o;
    const [a, ay] = P(0, 0.5, 0), [b] = P(1, 0.5, 0);
    rect(x, a, ay - 12, b - a, 5, '#b8bcc0'); rect(x, a, ay - 12, b - a, 1, '#e0e4e8'); rect(x, a, ay - 9, b - a, 1, '#8a8e94'); rect(x, a, ay - 7, b - a, 1, '#7a7e84');
    rect(x, a + 6, ay - 10, 3, 10, '#6a5a4a'); rect(x, a + 6, ay - 10, 1, 10, '#8a7a6a');
    if (hash2(a, ay, 3) > 0.6) rect(x, a + 2 + Math.floor(hash2(a, 1, 3) * 10), ay - 11, 3, 2, '#8a5a3a');
    if (p.reflect) rect(x, a + 7, ay - 11, 1, 2, '#e8c040');
  },
  // poste de teléfono con travesaño y cables hacia la derecha
  posteCables(o) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    rect(x, cx - 2, cy - 96, 4, 96, '#5a4030'); rect(x, cx - 2, cy - 96, 1, 96, '#7a5a40');
    rect(x, cx - 12, cy - 88, 24, 3, '#4a3424'); for (const d of [-10, -4, 4, 10]) rect(x, cx + d, cy - 91, 2, 3, '#7ab0a0');
    rect(x, cx - 3, cy - 40, 6, 1, '#3a3a3a'); rect(x, cx - 1, cy - 60, 3, 8, '#e8e0c0'); pixelText(x, '9', cx - 1, cy - 59, '#2a2a2a');
  },
};

export function sueloColina(t, fx, fy, px, py, n) {
  if (t === 'arcen') {            // arcén de grava con agujas de pino
    let c = [128, 118, 100].map(k => k + n * 14);
    const h = hash2(px, py, 61);
    if (h > 0.9) c = [150, 140, 120]; else if (h < 0.08) c = [90, 84, 72];
    if (hash2(px >> 1, py >> 1, 63) > 0.95) c = [120, 80, 48];
    return c;
  }
  return null;
}
