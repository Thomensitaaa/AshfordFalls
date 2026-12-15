// ===== Escuela del condado: gimnasio, edificio principal con campanario, autobús escolar,
// campo de béisbol (gradas, backstop, focos) y, al fondo, un tramo de los Trece Arcos («el puente») =====
// Fachadas → paintFacade (B.facade); campanario → paintBuilding (B.roofExtra); fondo del campo → paintGap (B.gap).
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW, mixHex } from '../util.js';
import { box, onPlaneY } from './props.js';

const b3 = (x, P, a0, b0, a1, b1, z0, z1, c) => box(x, P, a0, b0, a1, b1, z0, z1, shade(c, 0.12), c, shade(c, -0.25));
const STONE = '#d8ccb0', STONE_LT = '#efe6d0', STONE_DK = '#a89a7c';
const ARCH = '#9a9282', ARCH_LT = '#b8b0a0', ARCH_DK = '#6a6458';

function bricks(x, W, H, col, seed) {
  rect(x, 0, 0, W, H, shade(col, 0.3));
  for (let r = 0; r * 4 < H; r++) { const off = r & 1 ? 4 : 0; for (let b = -1; b * 8 < W; b++) rect(x, b * 8 + off, r * 4, 7, 3, shade(col, (hash2(b, r, seed) - 0.5) * 0.16)); }
}
// ventana de aula: cuadrícula de 3 × 2 con alféizar; drawing: dibujo de un alumno pegado en el cristal
function classWin(x, ex, X, Y, w, h, lit, drawing) {
  rect(x, X - 1, Y - 1, w + 2, h + 2, STONE_LT);
  rect(x, X, Y, w, h, '#2b3c58');
  rect(x, X + 1, Y + 1, 2, h - 2, 'rgba(255,255,255,0.22)');
  for (let i = 1; i < 3; i++) rect(x, X + Math.round(w * i / 3), Y, 1, h, STONE_LT);
  rect(x, X, Y + Math.round(h / 2), w, 1, STONE_LT);
  if (lit) { rect(ex, X, Y, w, h, '#ffe6a8'); for (let i = 1; i < 3; i++) rect(ex, X + Math.round(w * i / 3), Y, 1, h, '#000'); rect(ex, X, Y + Math.round(h / 2), w, 1, '#000'); }
  if (drawing) {                                         // papel blanco con olas azules (todos pintan agua)
    const dx = X + 2, dy = Y + Math.round(h / 2) + 2;
    rect(x, dx, dy, 6, 5, '#f4f0e6');
    for (let i = 0; i < 6; i++) rect(x, dx + i, dy + 2 + ((i >> 1) & 1), 1, 1, '#3a6ad8');
    rect(x, dx, dy + 4, 6, 1, '#6a9aff');
  }
  rect(x, X - 2, Y + h + 1, w + 4, 2, STONE_DK);
}

export const ESCUELA_FACADES = {
  // Edificio principal: ladrillo rojo, dos plantas de aulas, entrada central con escalinata
  school(B) {
    const L = B.x1 - B.x0, W = 16 * L, H = B.H;
    const [c, x] = mkCanvas(W, H), [e, ex] = mkCanvas(W, H);
    bricks(x, W, H, '#a85a48', B.seed);
    rect(x, 0, 0, W, 6, STONE_LT); rect(x, 0, 6, W, 1, STONE_DK);
    for (let i = 2; i < W; i += 5) rect(x, i, 3, 2, 3, STONE);
    rect(x, 0, 44, W, 3, STONE); rect(x, 0, H - 5, W, 5, STONE_DK);
    const d = (B.door - B.x0) * 16, cx = d + 8, pw = 56, px0 = cx - pw / 2;
    const r = rng(B.seed);
    for (let wx = 8; wx + 22 < W; wx += 30) {
      if (wx + 22 > px0 - 4 && wx < px0 + pw + 4) continue;
      classWin(x, ex, wx, 14, 22, 24, r() < 0.25, false);
      classWin(x, ex, wx, 54, 22, 26, r() < 0.35, r() < 0.55);
    }
    // cuerpo de la entrada, adelantado y en piedra
    rect(x, px0, 8, pw, H - 13, '#c8a890');
    for (let j = 12; j < H - 5; j += 5) rect(x, px0, j, pw, 1, '#b89880');
    rect(x, px0 - 3, 8, pw + 6, 4, STONE_LT);
    const t = 'ASHFORD FALLS SCHOOL', tw = pixelTextW(t);
    rect(x, Math.round(cx - tw / 2) - 3, 16, tw + 6, 9, STONE_LT); pixelText(x, t, Math.round(cx - tw / 2), 18, '#6a2a20');
    pixelText(x, '1928', cx - 8, 28, '#6a4a3a');
    classWin(x, ex, cx - 14, 36, 28, 14, true, false);
    // puertas dobles verdes con ojo de buey
    rect(x, cx - 14, H - 36, 28, 31, STONE);
    for (const dx0 of [cx - 12, cx + 1]) {
      rect(x, dx0, H - 34, 11, 29, '#2a5a3a'); rect(x, dx0 + 1, H - 34, 1, 29, '#3a7a4a');
      rect(x, dx0 + 3, H - 30, 5, 8, '#2b3c58'); rect(ex, dx0 + 3, H - 30, 5, 8, '#ffe6a8');
      rect(x, dx0 + (dx0 < cx ? 9 : 1), H - 19, 1, 3, '#d8d0c0');
    }
    for (let s = 0; s < 3; s++) rect(x, px0 + 6 - s * 3, H - 5 + s * 2 - 1, pw - 12 + s * 6, 2, s & 1 ? STONE : STONE_LT);
    return { c, e };
  },
  // Gimnasio: muro alto, ventanas corridas arriba, mural de la nutria
  gym(B) {
    const L = B.x1 - B.x0, W = 16 * L, H = B.H;
    const [c, x] = mkCanvas(W, H), [e, ex] = mkCanvas(W, H);
    bricks(x, W, H, '#b8865a', B.seed);
    rect(x, 0, 0, W, 5, '#6a4a30'); rect(x, 0, H - 5, W, 5, '#6a4a30');
    // ventanas corridas (focos dentro: de noche, alguna parpadea)
    rect(x, 6, 10, W - 12, 14, '#5a4a38');
    for (let i = 8; i < W - 8; i += 12) { rect(x, i, 12, 10, 10, '#2b3c58'); rect(x, i + 1, 13, 2, 8, 'rgba(255,255,255,0.2)'); if (hash2(i, 3, B.seed) > 0.55) rect(ex, i, 12, 10, 10, '#dff0ff'); }
    // mural: «HOME OF THE OTTERS» con una nutria
    const mx = 18, my = 26, mw = W - 36, mh = 26;
    rect(x, mx, my, mw, mh, '#1a3a6a'); rect(x, mx, my, mw, 2, '#f0c030'); rect(x, mx, my + mh - 2, mw, 2, '#f0c030');
    const t1 = 'HOME OF THE', t2 = 'OTTERS';
    pixelText(x, t1, mx + 34, my + 5, '#f4f0e6'); pixelText(x, t2, mx + 34, my + 11, '#f0c030', 2);
    const ox = mx + 10, oy = my + 6;                     // la nutria
    rect(x, ox + 4, oy, 10, 7, '#8a5a3a'); rect(x, ox + 5, oy + 1, 3, 2, '#f4f0e6'); rect(x, ox + 10, oy + 1, 3, 2, '#f4f0e6');
    rect(x, ox + 6, oy + 1, 1, 1, '#111'); rect(x, ox + 11, oy + 1, 1, 1, '#111'); rect(x, ox + 8, oy + 4, 2, 1, '#111');
    rect(x, ox + 3, oy + 7, 12, 10, '#8a5a3a'); rect(x, ox + 6, oy + 9, 6, 7, '#c8a078');
    rect(x, ox + 13, oy + 14, 7, 3, '#6a4028'); rect(x, ox, oy + 10, 4, 2, '#8a5a3a');
    for (let i = 0; i < mw - 4; i += 3) rect(x, mx + 2 + i, my + mh - 4 + ((i >> 1) & 1), 2, 1, '#6a9aff');
    // puertas del gimnasio
    const d = (B.door - B.x0) * 16;
    rect(x, d - 4, H - 30, 26, 25, '#6a4a30');
    for (const dx0 of [d - 2, d + 9]) { rect(x, dx0, H - 28, 10, 23, '#c8a040'); rect(x, dx0 + 2, H - 25, 6, 6, '#2b3c58'); rect(ex, dx0 + 2, H - 25, 6, 6, '#dff0ff'); rect(x, dx0 + 1, H - 15, 8, 1, '#8a7030'); }
    return { c, e };
  },
};

// Campanario del edificio principal
export const ESCUELA_ROOF = {
  school(x, ex, P, B) {
    const { H } = B, mid = B.door + 0.5;
    const tw = 1.6, ta = mid - tw / 2, tb = 2.2, th = 30;
    poly(x, [P(ta + tw, tb, H), P(ta + tw, 1, H), P(ta + tw, 1, H + th), P(ta + tw, tb, H + th)], shade('#efe6d0', -0.3));
    const TW = Math.round(16 * tw), [f, fx] = mkCanvas(TW, th);
    rect(fx, 0, 0, TW, th, '#efe6d0'); rect(fx, 0, th - 3, TW, 3, STONE_DK);
    rect(fx, 4, 6, TW - 8, 16, '#2a2420');
    for (let j = 0; j < 5; j++) { const hw = Math.round(Math.sqrt(25 - (5 - j) * (5 - j)) * (TW - 8) / 10); rect(fx, TW / 2 - hw, 6 + j - 5, hw * 2, 1, '#2a2420'); }
    rect(fx, TW / 2 - 4, 10, 8, 7, '#b8943a'); rect(fx, TW / 2 - 1, 17, 2, 2, '#8a6a2a'); rect(fx, TW / 2 - 3, 10, 2, 5, '#e0c060');
    onPlaneY(x, f, ...P(ta, tb, H + th));
    const [l0x, l0y] = P(ta - 0.1, tb, H + th), [l1x] = P(ta + tw + 0.1, tb, H + th);
    poly(x, [[l0x, l0y], [(l0x + l1x) / 2, l0y - 14], [l1x, l0y]], '#3a4a5a');
    poly(x, [[(l0x + l1x) / 2, l0y - 14], [l1x, l0y], [(l0x + l1x) / 2 + 3, l0y]], '#2a3440');
    rect(x, (l0x + l1x) / 2, l0y - 22, 1, 8, '#2a2a30'); rect(x, (l0x + l1x) / 2 - 3, l0y - 19, 7, 1, '#2a2a30');
  },
};

// Fondo del campo: valla del outfield, pinos y el tramo de los Trece Arcos
export const ESCUELA_GAPS = {
  arcos(B, W, H, x, ex) {
    const r = rng(B.seed || 5), hz = H - 26;
    // pinos lejanos
    for (let i = -4; i < W + 4; i += 5) { const h = 18 + r() * 22; for (let j = 0; j < h; j++) { const hw = Math.round((j / h) * 5) + 1; rect(x, i + 2 - hw, hz - h + j, hw * 2, 1, j % 4 ? '#2c4a3a' : '#22382e'); } }
    // el acueducto: arcos de medio punto sobre pilas, canal arriba, claves con sigilo
    const top = hz - 64, base = hz - 10, span = 40;
    rect(x, 0, top, W, 12, ARCH); rect(x, 0, top, W, 2, ARCH_LT); rect(x, 0, top + 12, W, 2, ARCH_DK);
    rect(x, 0, top - 4, W, 4, ARCH_DK);                                 // pretil del canal
    for (let i = 0; i < W; i += 6) rect(x, i, top - 6, 3, 2, ARCH_DK);
    for (let k = -1; k * span < W + span; k++) {
      const ax = k * span + 8, pw = 10, rr = (span - pw) / 2;
      rect(x, ax, top + 14, pw, base - top - 14, ARCH); rect(x, ax, top + 14, 2, base - top - 14, ARCH_LT); rect(x, ax + pw - 2, top + 14, 2, base - top - 14, ARCH_DK);
      for (let j = top + 18; j < base; j += 6) rect(x, ax, j, pw, 1, ARCH_DK);
      // enjuta y arco hasta la pila siguiente
      const a0 = ax + pw, cxA = a0 + rr, cyA = top + 14 + rr;
      for (let i = 0; i < span - pw; i++) { const dxA = i + 0.5 - rr, hA = Math.sqrt(Math.max(0, rr * rr - dxA * dxA)); rect(x, a0 + i, top + 14, 1, Math.round(cyA - hA - top - 14), ARCH); rect(x, a0 + i, Math.round(cyA - hA) - 1, 1, 1, ARCH_LT); }
      // clave con el sigilo tallado (de noche brilla, apenas)
      rect(x, cxA - 2, top + 13, 5, 6, ARCH_LT); rect(x, cxA - 1, top + 14, 1, 3, '#4a5a6a'); rect(x, cxA + 1, top + 15, 1, 2, '#4a5a6a'); rect(x, cxA, top + 17, 1, 1, '#4a5a6a');
      rect(ex, cxA - 1, top + 14, 1, 3, '#3a8aa8'); rect(ex, cxA + 1, top + 15, 1, 2, '#3a8aa8');
      // verdín y goteras del canal
      for (let n = 0; n < 6; n++) rect(x, ax + r() * pw, top + 16 + r() * 50, 1, 2, '#5a7a5a');
    }
    for (let i = 0; i < W; i += 7) if (r() > 0.5) rect(x, i, top + 12, 1, 4 + r() * 8, '#6a7a72');
    // valla del outfield con anuncios del pueblo
    rect(x, 0, hz - 10, W, 12, '#2a5a3a'); rect(x, 0, hz - 10, W, 1, '#f0c030');
    const ads = [['DOTS', '#c8283c'], ['GUS', '#e8a020'], ['RIALTO', '#7a1820'], ['GALAXY', '#3a2a8a']];
    let ax = 6; for (const [t, col] of ads) { const tw = pixelTextW(t); if (ax + tw + 6 > W) break; rect(x, ax, hz - 8, tw + 6, 8, col); pixelText(x, t, ax + 3, hz - 7, '#f4f0e6'); ax += tw + 14; }
    // césped del outfield
    rect(x, 0, hz + 2, W, H - hz - 2, '#4a8a3a');
    for (let j = hz + 2; j < H; j += 4) rect(x, 0, j, W, 2, '#559a44');
  },
};

// ---------------------------------------------------------------- suelo del campo de béisbol
export function sueloEscuela(t, fx, fy, px, py, n) {
  if (t !== 'field') return null;
  const dx = fx - 53.0, dy = (fy - 11.2) * 1.6, m = Math.abs(dx) + Math.abs(dy);
  const g = hash2(px, py, 21);
  let c = ((Math.floor(fx * 0.9) & 1) ? [86, 146, 62] : [78, 136, 56]).map(k => k + n * 16);
  if (g > 0.95) c = c.map(k => k + 18);
  if (m < 3.6 && m > 2.0) c = [168, 128, 88].map(k => k + n * 14);          // tierra del cuadro
  if (Math.abs(m - 2.9) < 0.05) c = [238, 234, 222];                       // líneas de cal
  if (Math.abs(dx) + Math.abs(dy) < 0.55) c = [168, 128, 88].map(k => k + n * 14); // montículo
  for (const [bxx, byy] of [[53 + 2.9, 11.2], [53 - 2.9, 11.2], [53, 11.2 - 2.9 / 1.6], [53, 11.2 + 2.9 / 1.6]])
    if (Math.abs(fx - bxx) < 0.2 && Math.abs(fy - byy) < 0.25) c = [246, 244, 236];
  return c;
}

// ---------------------------------------------------------------- objetos
export const ESCUELA_PAINTERS = {
  // Autobús escolar amarillo (4 casillas)
  schoolbus(o, p) {
    const { x, ex, P } = o;
    const [X0, Y0] = P(0, 0.75, 0), L = 64;
    const Y = '#f0b820', YD = '#c89010', BK = '#1a1a1e';
    rect(x, X0 + 2, Y0 - 34, L - 12, 28, Y);              // caja
    rect(x, X0 + L - 12, Y0 - 22, 12, 16, Y);             // morro
    rect(x, X0 + L - 13, Y0 - 34, 2, 12, YD);
    rect(x, X0 + 2, Y0 - 35, L - 13, 2, shade(Y, 0.15));
    for (const yy of [Y0 - 16, Y0 - 12]) rect(x, X0 + 2, yy, L - 2, 1, BK);
    // ventanillas
    for (let i = 0; i < 6; i++) { const wx = X0 + 5 + i * 8; rect(x, wx, Y0 - 31, 6, 8, '#2b3c58'); rect(x, wx + 1, Y0 - 30, 1, 6, 'rgba(255,255,255,0.3)'); }
    rect(x, X0 + L - 14, Y0 - 31, 3, 9, '#2b3c58');                       // parabrisas (canto)
    pixelText(x, 'SCHOOL BUS', X0 + 8, Y0 - 21, BK);
    pixelText(x, 'ASHFORD', X0 + 13, Y0 - 11, BK);
    // stop plegado, luces y parachoques
    rect(x, X0, Y0 - 26, 2, 6, '#c8283c'); rect(x, X0 - 2, Y0 - 25, 2, 4, '#c8283c');
    rect(x, X0 + L - 1, Y0 - 14, 2, 3, '#f4f0d8'); rect(ex, X0 + L - 1, Y0 - 14, 2, 3, '#fff6c0');
    rect(x, X0 + 2, Y0 - 34, 2, 2, '#d02020'); rect(x, X0 + L - 14, Y0 - 34, 2, 2, '#f08020');
    rect(x, X0 + 1, Y0 - 7, L, 2, '#3a3a40');
    // ruedas
    for (const wx of [X0 + 12, X0 + 50]) for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = i * i + j * j; if (d <= 25) rect(x, wx + i, Y0 - 6 + j, 1, 1, d <= 6 ? (d <= 1 ? '#5a5e66' : '#9ca0aa') : '#18181c'); }
  },
  // Señal de parada del autobús
  busstop(o) {
    const { x, P } = o;
    const [bx, by] = P(0.5, 0.5, 0);
    rect(x, bx, by - 40, 2, 40, '#8a8e98');
    rect(x, bx - 6, by - 50, 14, 11, '#f0b820'); rect(x, bx - 6, by - 50, 14, 1, '#fff0a0');
    pixelText(x, 'BUS', bx - 4, by - 48, '#1a1a1e');
    rect(x, bx - 5, by - 42, 12, 2, '#1a1a1e');
    rect(x, bx - 5, by - 36, 12, 7, '#f4f0e6'); for (let j = 0; j < 3; j++) rect(x, bx - 4, by - 35 + j * 2, 10, 1, '#555');
  },
  // Aparcabicis con una bici olvidada
  bikerack(o) {
    const { x, P } = o;
    for (let k = 0; k < 4; k++) { const [rx, ry] = P(0.1 + k * 0.22, 0.6, 0); rect(x, rx, ry - 10, 1, 10, '#c8ccd4'); rect(x, rx + 2, ry - 10, 1, 10, '#c8ccd4'); rect(x, rx, ry - 11, 3, 1, '#c8ccd4'); }
    const [bx, by] = P(0.2, 0.7, 0);
    for (const wx of [bx, bx + 12]) for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = i * i + j * j; if (d <= 16 && d >= 9) rect(x, wx + i, by - 4 + j, 1, 1, '#1a1a1e'); }
    rect(x, bx, by - 6, 12, 1, '#2a8ad8'); rect(x, bx + 5, by - 11, 1, 6, '#2a8ad8'); rect(x, bx + 4, by - 12, 4, 1, '#1a1a1e'); rect(x, bx + 11, by - 12, 1, 6, '#2a8ad8'); rect(x, bx + 10, by - 13, 3, 1, '#c8ccd4');
  },
  // Monolito con el nombre de la escuela y un letrero de letras
  schoolsign(o) {
    const { x, ex, P } = o;
    b3(x, P, -0.5, 0.35, 1.5, 0.65, 0, 4, STONE_DK);
    const [f, fx] = mkCanvas(30, 22), [fe, fex] = mkCanvas(30, 22);
    rect(fx, 0, 0, 30, 22, '#a85a48'); rect(fx, 1, 1, 28, 7, STONE_LT); pixelText(fx, 'OTTERS', 4, 2, '#6a2a20');
    rect(fx, 1, 9, 28, 12, '#f4f0e6'); rect(fex, 1, 9, 28, 12, '#fffbe8');
    pixelText(fx, 'FERIA', 2, 10, '#1a1a1e'); pixelText(fx, 'SAB 5', 2, 15, '#c8283c');
    onPlaneY(x, f, ...P(-0.45, 0.5, 26)); onPlaneY(ex, fe, ...P(-0.45, 0.5, 26));
  },
  // Gradas de aluminio (3 casillas)
  bleachers(o) {
    const { x, P } = o;
    for (let s = 0; s < 4; s++) {
      const z = 4 + s * 6, b = 0.9 - s * 0.22;
      b3(x, P, 0, b - 0.2, 3, b, z, z + 2, '#c8ccd4');
      const [lx, ly] = P(0, b, 0); for (let k = 0; k <= 3; k++) rect(x, lx + k * 16 - (k === 3 ? 1 : 0), ly - z, 1, z, '#7a7e88');
    }
    const [bx, by] = P(0, 0.1, 30); rect(x, bx, by, 48, 1, '#9aa0aa'); for (let k = 0; k <= 6; k++) rect(x, bx + k * 8, by, 1, 6, '#9aa0aa');
  },
  // Backstop: valla curva de malla detrás del home
  backstop(o) {
    const { x, P } = o;
    const [a, b] = P(-0.5, 0.5, 0);
    for (let i = 0; i <= 48; i++) { const h = 34 - Math.abs(i - 24) * 0.4; if (i % 8 === 0) rect(x, a + i, b - h, 1, h, '#7a7e88'); for (let j = 0; j < h; j += 3) if ((i + j) % 3 === 0) rect(x, a + i, b - h + j, 1, 1, '#aab0ba'); rect(x, a + i, b - h, 1, 1, '#7a7e88'); }
  },
  // Torre de focos del campo
  floodlight(o) {
    const { x, ex, P } = o;
    const [bx, by] = P(0.5, 0.5, 0);
    rect(x, bx - 1, by - 86, 3, 86, '#6a6e78'); rect(x, bx - 1, by - 86, 1, 86, '#8a8e98');
    rect(x, bx - 9, by - 96, 20, 10, '#3a3a40');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { rect(x, bx - 8 + i * 6, by - 95 + j * 4, 5, 3, '#e8e4d0'); rect(ex, bx - 8 + i * 6, by - 95 + j * 4, 5, 3, '#ffffff'); }
  },
};
