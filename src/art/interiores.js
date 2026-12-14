// ===== Interiores de la Calle Mayor centro: Cine Rialto, Kapow Comics y la oficina de correos =====
// Pintores de objetos (se mezclan en PAINTERS de art/props.js), paredes del fondo y suelos propios.
// Geometría de los objetos: P(a, b, z) con a = 0..1 a lo ancho del tile, b = profundidad, z = altura en px nativos.
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW, mixHex } from '../util.js';
import { box, moviePoster } from './props.js';

const box3 = (x, P, a0, b0, a1, b1, z0, z1, c) => box(x, P, a0, b0, a1, b1, z0, z1, shade(c, 0.12), c, shade(c, -0.25));
// Cara frontal plana (plano y = b) de a0 a a1, de z0 a z1: se pinta en un lienzo aparte y se coloca.
function face(o, a0, a1, b, z0, z1, draw) {
  const w = Math.round((a1 - a0) * 16), h = Math.round(z1 - z0);
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  draw(fx, fex, w, h);
  const [X, Y] = o.P(a0, b, z1);
  o.x.drawImage(f, Math.round(X), Math.round(Y)); o.ex.drawImage(fe, Math.round(X), Math.round(Y));
}
const top = (o, a0, a1, b0, b1, z, col) => poly(o.x, [o.P(a0, b0, z), o.P(a1, b0, z), o.P(a1, b1, z), o.P(a0, b1, z)], col);
const GOLD = '#d8b048', GOLD_DK = '#8a6a20', GOLD_HI = '#f8e090';
const COVERS = ['#e83a3a', '#3a8ae8', '#f0d020', '#40c060', '#e070d0', '#f08020', '#8a4ae0', '#20b0b0'];
// Portada de cómic diminuta (w×h) con banda de título, figura y fondo
function comicCover(x, X, Y, w, h, r, dark = 0) {
  const c = shade(COVERS[Math.floor(r() * COVERS.length)], dark);
  rect(x, X, Y, w, h, c);
  rect(x, X, Y, w, 1, shade('#f4efe0', dark)); rect(x, X, Y + 1, w, 1, shade(r() > 0.5 ? '#c8283c' : '#1a1a24', dark));
  const fx = X + 1 + Math.floor(r() * Math.max(1, w - 3));
  rect(x, fx, Y + 3, 2, Math.max(1, h - 4), shade(r() > 0.5 ? '#1a1a24' : '#f4efe0', dark));
  if (r() > 0.5) rect(x, X + w - 1, Y + h - 2, 1, 1, shade('#ffe23c', dark));
}

// ================================================================ CINE RIALTO
// Imagen de la pantalla de la sala: fotograma de "NOCHE ROJA" (un lago rojo con un campanario asomando)
const SCREEN_W = 80, SCREEN_H = 34;
let screenCache = null;
function screenImage() {
  if (screenCache) return screenCache;
  const [c, x] = mkCanvas(SCREEN_W, SCREEN_H), [e, ex] = mkCanvas(SCREEN_W, SCREEN_H);
  for (let j = 0; j < SCREEN_H; j++) {
    const t = j / SCREEN_H;
    const sky = mixHex('#2a0810', '#e8503a', Math.min(1, t * 1.6));
    rect(x, 0, j, SCREEN_W, 1, shade(sky, -0.35)); rect(ex, 0, j, SCREEN_W, 1, sky);
  }
  // luna roja y su reflejo
  for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j <= 16) { rect(x, 58 + i, 9 + j, 1, 1, '#c86a4a'); rect(ex, 58 + i, 9 + j, 1, 1, '#ffd0a0'); }
  // colinas y lago
  for (let i = 0; i < SCREEN_W; i++) { const hh = 4 + Math.round(3 * Math.sin(i / 9) + 2 * Math.sin(i / 4.3)); rect(x, i, 21 - hh, 1, hh, '#140408'); rect(ex, i, 21 - hh, 1, hh, '#2a0a10'); }
  rect(x, 0, 21, SCREEN_W, SCREEN_H - 21, '#1a0608'); rect(ex, 0, 21, SCREEN_W, SCREEN_H - 21, '#3a0c14');
  for (let j = 22; j < SCREEN_H; j += 2) for (let i = (j * 7) % 5; i < SCREEN_W; i += 6) { rect(x, i, j, 3, 1, '#5a1a1a'); rect(ex, i, j, 3, 1, '#a83a2a'); }
  for (let j = 22; j < 31; j++) if (j % 2) { rect(x, 56 + (j % 3), j, 4, 1, '#8a3a2a'); rect(ex, 56 + (j % 3), j, 4, 1, '#ffb080'); }
  // el campanario del pueblo viejo asomando del agua
  const bx = 24;
  rect(x, bx, 12, 5, 10, '#0a0204'); rect(ex, bx, 12, 5, 10, '#1a0406'); rect(x, bx + 1, 9, 3, 3, '#0a0204'); rect(ex, bx + 1, 9, 3, 3, '#1a0406');
  rect(x, bx + 2, 7, 1, 2, '#0a0204'); rect(x, bx + 1, 14, 3, 3, '#2a0a0a'); rect(ex, bx + 2, 15, 1, 2, '#ffe0a0');
  for (let j = 22; j < 28; j++) if (j % 2 === 0) { rect(x, bx - 1, j, 7, 1, '#0a0204'); rect(ex, bx - 1, j, 7, 1, '#200608'); }
  // rayas de película y polvo
  const r = rng(77);
  for (let k = 0; k < 3; k++) { const sx = Math.floor(r() * SCREEN_W); for (let j = 0; j < SCREEN_H; j++) if (r() > 0.25) rect(ex, sx, j, 1, 1, 'rgba(255,240,220,0.35)'); }
  for (let k = 0; k < 18; k++) rect(ex, r() * SCREEN_W, r() * SCREEN_H, 1, 1, 'rgba(255,255,240,0.6)');
  screenCache = { c, e }; return screenCache;
}

const CINE = {
  // Máquina de palomitas sobre carrito, con vitrina iluminada y marquesina
  palomitera(o) {
    const { x, P } = o;
    box3(x, P, 0.08, 0.3, 0.92, 0.85, 0, 16, '#b8202c');
    face(o, 0.08, 0.92, 0.85, 2, 16, (f, fe, w, h) => {
      for (let i = 0; i < w; i++) rect(f, i, 0, 1, h, (i >> 1) & 1 ? '#f4efe6' : '#c8283c');
      rect(f, 0, 0, w, 1, GOLD); rect(f, 0, h - 1, w, 1, GOLD_DK);
      const sx = Math.floor(w / 2); rect(f, sx - 3, 3, 7, 7, GOLD_DK); rect(f, sx - 2, 4, 5, 5, GOLD); rect(f, sx, 2, 1, 9, GOLD_HI); rect(f, sx - 4, 6, 9, 1, GOLD_HI);
    });
    for (const a of [0.2, 0.8]) { const [wx, wy] = P(a, 0.85, 0); rect(x, wx - 2, wy - 3, 4, 3, '#222'); rect(x, wx - 1, wy - 2, 1, 1, '#888'); }
    // vitrina
    box(x, P, 0.12, 0.35, 0.88, 0.8, 16, 44, '#c8283c', '#3a2a1a', '#2a1a10');
    face(o, 0.12, 0.88, 0.8, 16, 44, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#3a2416'); rect(fe, 1, 1, w - 2, h - 2, 'rgba(255,200,110,0.35)');
      const r = rng(41);
      for (let i = 1; i < w - 1; i++) { const ph = 9 + Math.round(r() * 3 + Math.sin(i * 0.8) * 1.5); for (let j = h - ph; j < h - 1; j++) { const c = r() > 0.75 ? '#fffdf0' : r() > 0.4 ? '#f6e08a' : '#e8c860'; rect(f, i, j, 1, 1, c); if (r() > 0.6) rect(fe, i, j, 1, 1, '#fff0b0'); } }
      // olla colgada
      rect(f, w / 2 - 3, 4, 6, 4, '#9aa0a8'); rect(f, w / 2 - 3, 4, 6, 1, '#c8ccd4'); rect(f, w / 2 - 1, 1, 2, 3, '#555'); rect(f, w / 2 + 3, 6, 2, 1, '#555');
      for (let k = 0; k < 5; k++) rect(f, w / 2 - 2 + k, 9 + (k % 3), 1, 1, '#fffdf0');
      rect(f, 0, 0, 1, h, '#c8283c'); rect(f, w - 1, 0, 1, h, '#c8283c'); rect(f, 2, 1, 1, h - 3, 'rgba(255,255,255,0.35)');
    });
    box3(x, P, 0.06, 0.3, 0.94, 0.85, 44, 47, '#c8283c');
    face(o, 0.04, 0.96, 0.85, 47, 56, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#a8202c'); rect(f, 1, 1, w - 2, h - 2, '#ffe15a');
      pixelText(f, 'POP', Math.round((w - 11) / 2), 2, '#c8283c'); pixelText(fe, 'POP', Math.round((w - 11) / 2), 2, '#ff6040');
      for (let i = 0; i < w; i += 2) { rect(fe, i, 0, 1, 1, i % 4 ? '#ffd060' : '#fff6c0'); rect(fe, i, h - 1, 1, 1, i % 4 ? '#fff6c0' : '#ffd060'); }
    });
    const [tx, ty] = P(0.5, 0.55, 56); rect(x, tx - 1, ty - 3, 2, 3, GOLD); rect(x, tx - 1, ty - 4, 2, 1, GOLD_HI);
  },
  // Vitrina de chucherías (tramos del mostrador): v = register | soda | end
  candy(o, p) {
    const { x, ex, P } = o;
    box(x, P, 0, 0.25, 1, 0.9, 0, 9, '#9a2a30', '#7a1820', '#5a1018');
    face(o, 0, 1, 0.9, 0, 9, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#7a1820'); rect(f, 0, h - 2, w, 2, '#1a1014'); rect(f, 0, 0, w, 1, GOLD);
      for (let i = 2; i < w; i += 5) { rect(f, i, 2, 1, h - 5, GOLD_DK); rect(f, i + 1, 2, 1, h - 5, shade('#7a1820', 0.15)); }
      // abanico art déco
      const cx = w / 2; for (let k = -3; k <= 3; k++) for (let s = 1; s < 5; s++) rect(f, Math.round(cx + k * s * 0.45), h - 2 - s * 0.8, 1, 1, s === 4 ? GOLD_HI : GOLD);
    });
    if (p.v === 'end') return;
    // vitrina de cristal con cajas de caramelos
    box(x, P, 0.02, 0.3, 0.98, 0.88, 9, 19, '#bcd8e0', '#2a1a20', '#1a1014');
    face(o, 0.02, 0.98, 0.88, 9, 19, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#2a1a20'); rect(fe, 0, 0, w, h, 'rgba(255,230,190,0.18)');
      const r = rng(p.seed || 3);
      for (const sy of [1, 5]) { for (let i = 1; i < w - 1; i += 3) { const c = ['#e83a3a', '#f0d020', '#3a8ae8', '#40c060', '#f4efe0', '#8a4a20', '#e070d0'][Math.floor(r() * 7)]; rect(f, i, sy, 2, 4, c); rect(f, i, sy, 2, 1, shade(c, 0.4)); rect(fe, i, sy, 2, 4, shade(c, 0.25)); } rect(f, 0, sy + 4, w, 1, '#c8d8e0'); }
      rect(f, 0, 0, w, 1, '#d8e8f0'); rect(f, 2, 1, 1, h - 2, 'rgba(255,255,255,0.3)');
    });
    top(o, 0.02, 0.98, 0.3, 0.88, 19, '#a8c8d4');
    const [lx, ly] = P(0, 0.88, 19); rect(x, lx, ly, 16, 1, '#e8f4f8');
    if (p.v === 'register') {
      box(x, P, 0.2, 0.35, 0.8, 0.7, 19, 26, '#c8a050', '#a8803a', '#7a5a20');
      box(x, P, 0.25, 0.4, 0.75, 0.55, 26, 31, '#a8803a', '#8a6a2a', '#6a4a18');
      const [a, b] = P(0.3, 0.7, 24); for (let k = 0; k < 4; k++) rect(x, a + 1 + k * 2, b, 1, 1, '#f4efe0');
      const [ra, rb] = P(0.3, 0.55, 30); rect(x, ra + 1, rb, 6, 2, '#1a1a1a'); rect(x, ra + 2, rb, 4, 1, '#3a9a4a'); rect(ex, ra + 2, rb, 4, 1, '#7aff8a');
      const [ta, tb] = P(0.7, 0.4, 31); rect(x, ta, tb - 3, 3, 3, '#f4efe0'); pixelText(x, '1', ta, tb - 3, '#c8283c');
    }
    if (p.v === 'soda') {
      box(x, P, 0.15, 0.35, 0.85, 0.75, 19, 37, '#c8283c', '#b02030', '#801820');
      face(o, 0.15, 0.85, 0.75, 27, 37, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#f4efe0'); pixelText(f, 'SODA', Math.max(0, Math.round((w - 15) / 2)), 3, '#c8283c'); rect(fe, 0, 0, w, h, 'rgba(255,250,220,0.5)'); pixelText(fe, 'SODA', Math.max(0, Math.round((w - 15) / 2)), 3, '#ff5050'); });
      for (let k = 0; k < 3; k++) { const [a, b] = P(0.28 + k * 0.2, 0.75, 26); rect(x, a, b, 2, 3, '#c8ccd4'); rect(x, a, b + 3, 1, 1, '#555'); }
      const [ca, cb] = P(0.88, 0.6, 19); for (let k = 0; k < 4; k++) rect(x, ca - 1, cb - 3 - k * 2, 4, 2, k % 2 ? '#e8e0d0' : '#f4efe6');
    }
  },
  // Poste con cordón de terciopelo
  catenaria(o, p) {
    const { x, P } = o;
    const posts = p.end === 'L' ? [0.15] : p.end === 'R' ? [0.85] : [0.15, 0.85];
    // cordón: une los postes y sigue hasta el borde del tile hacia el vecino
    const a0 = p.end === 'R' ? 0 : 0.15, a1 = p.end === 'L' ? 1 : 0.85;
    const [sx] = P(a0, 0.6, 0), [ex2] = P(a1, 0.6, 0);
    for (let i = sx; i <= ex2; i++) { const t = (i - sx) / Math.max(1, ex2 - sx); const [, y0] = P(0, 0.6, 19 - Math.sin(Math.PI * t) * 5); rect(x, i, y0, 1, 2, '#a01828'); rect(x, i, y0, 1, 1, '#d03040'); }
    for (const a of posts) {
      const [bx, by] = P(a, 0.6, 0);
      rect(x, bx - 3, by - 2, 6, 2, GOLD_DK); rect(x, bx - 2, by - 3, 4, 1, GOLD);
      rect(x, bx - 1, by - 21, 2, 19, GOLD); rect(x, bx - 1, by - 21, 1, 19, GOLD_HI);
      rect(x, bx - 2, by - 24, 4, 3, GOLD); rect(x, bx - 1, by - 24, 1, 1, GOLD_HI);
    }
  },
  // Cenicero de pie, cromado, con arena
  cenicero(o) {
    const { x, P } = o;
    box(x, P, 0.36, 0.4, 0.64, 0.65, 0, 2, '#555', '#444', '#333');
    box(x, P, 0.42, 0.46, 0.58, 0.6, 2, 18, '#c8ccd4', '#a8acb4', '#7a7e88');
    box(x, P, 0.33, 0.38, 0.67, 0.68, 18, 21, '#c8ccd4', '#b8bcc4', '#8a8e98');
    top(o, 0.36, 0.64, 0.41, 0.65, 21, '#d8c8a0');
    const [a, b] = P(0.45, 0.5, 21); rect(x, a, b - 1, 3, 1, '#f4f0e6'); rect(x, a + 3, b - 1, 1, 1, '#c86a3a');
  },
  // Fila de butacas vistas desde detrás (dos por tile)
  butacas(o, p) {
    const { x, P } = o;
    for (const s of [0, 0.5]) {
      box(x, P, s + 0.05, 0.3, s + 0.45, 0.6, 0, 9, '#5a1018', '#2a0a10', '#1a060a');
      box(x, P, s + 0.04, 0.55, s + 0.46, 0.7, 6, 22, '#b02a38', '#8a1a28', '#5a1018');
      face(o, s + 0.04, s + 0.46, 0.7, 6, 22, (f, fe, w, h) => {
        rect(f, 0, 0, w, h, '#8a1a28'); rect(f, 0, 0, w, 2, '#b8323e'); rect(f, 1, 0, w - 2, 1, '#d04450');
        rect(f, Math.floor(w / 2), 3, 1, h - 6, '#6a1020'); rect(f, 0, h - 3, w, 3, '#3a0a12');
        if (p.num) rect(f, Math.floor(w / 2) - 1, h - 6, 2, 2, GOLD);
      });
    }
    for (const a of [0, 0.5, 1]) box3(x, P, a - 0.03, 0.35, a + 0.03, 0.68, 10, 13, '#3a2418');
  },
  // Media pantalla de la sala (part L o R); el marco está pintado en la pared
  pantalla(o, p) {
    const { c, e } = screenImage();
    const a0 = p.part === 'R' ? -0.5 : -1, w = SCREEN_W / 2, sx = p.part === 'R' ? w : 0;
    const [X, Y] = o.P(a0, 0.02, 62);
    o.x.drawImage(c, sx, 0, w, SCREEN_H, Math.round(X), Math.round(Y), w, SCREEN_H);
    o.ex.drawImage(e, sx, 0, w, SCREEN_H, Math.round(X), Math.round(Y), w, SCREEN_H);
  },
  // Caballete con cartel de "PRONTO" y bombillas
  cartelera(o, p) {
    const { x, P } = o;
    for (const a of [0.0, 1.0]) { const [lx, ly] = P(a, 0.7, 0); for (let j = 0; j < 46; j++) rect(x, lx - 1 + Math.round(j * (a ? -0.04 : 0.04)), ly - j, 2, 1, '#3a2418'); }
    face(o, -0.25, 1.25, 0.6, 10, 50, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, GOLD_DK); rect(f, 1, 1, w - 2, h - 2, GOLD); rect(f, 2, 2, w - 4, h - 4, '#1a1014');
      rect(f, 2, 2, w - 4, 7, '#c8283c'); pixelText(f, 'PRONTO', Math.round((w - 23) / 2), 3, '#fff3c0'); pixelText(fe, 'PRONTO', Math.round((w - 23) / 2), 3, '#fff8d8');
      moviePoster(f, fe, 3, 10, w - 6, h - 13, p.title || 'FARO', p.color || '#2a6ab0', p.seed || 5, true);
      for (let j = 1; j < h; j += 4) { rect(fe, 0, j, 1, 1, '#ffd060'); rect(fe, w - 1, j, 1, 1, '#ffd060'); rect(f, 0, j, 1, 1, '#fff0b0'); rect(f, w - 1, j, 1, 1, '#fff0b0'); }
    });
  },
  // Atril del acomodador con rollo de entradas
  atril(o) {
    const { x, ex, P } = o;
    box(x, P, 0.25, 0.4, 0.75, 0.75, 0, 24, '#7a4a2a', '#5a3420', '#3a2014');
    face(o, 0.25, 0.75, 0.75, 2, 22, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#5a3420'); rect(f, 1, 2, w - 2, h - 6, '#6a3e24'); rect(f, 2, 4, w - 4, 3, GOLD); rect(f, 0, h - 2, w, 2, '#2a160c'); for (let k = 0; k < 3; k++) rect(f, 2 + k * 2, 9, 1, 5, '#4a2a18'); });
    box(x, P, 0.2, 0.35, 0.8, 0.8, 24, 26, '#8a5a34', '#6a4024', '#4a2a18');
    const [a, b] = P(0.32, 0.6, 26); rect(x, a, b - 3, 4, 3, '#c8283c'); rect(x, a + 1, b - 4, 2, 1, '#e8a0a0'); rect(x, a + 5, b - 1, 3, 1, '#f4e9c8'); rect(x, a + 6, b - 2, 2, 1, '#f4e9c8');
    const [la, lb] = P(0.7, 0.5, 26); rect(x, la, lb - 6, 1, 6, '#333'); rect(x, la - 2, lb - 7, 4, 2, '#2a4a2a'); rect(ex, la - 2, lb - 5, 4, 1, '#ffe8a0');
  },
  // Banco modular de vinilo naranja (reforma de los 70)
  banqueta(o, p) {
    const { x, P } = o; const c = '#d8702a';
    for (const a of [0.1, 0.9]) { const [lx, ly] = P(a, 0.8, 0); rect(x, lx - 1, ly - 6, 2, 6, '#c8ccd4'); rect(x, lx - 1, ly - 6, 1, 6, '#f0f0f4'); }
    box(x, P, 0, 0.35, 1, 0.85, 6, 11, shade(c, 0.15), c, shade(c, -0.3));
    box(x, P, 0, 0.25, 1, 0.42, 11, 23, shade(c, 0.1), shade(c, -0.05), shade(c, -0.35));
    face(o, 0, 1, 0.42, 12, 23, (f, fe, w, h) => { rect(f, 0, 0, w, h, shade(c, -0.05)); rect(f, 0, 0, w, 1, shade(c, 0.25)); for (let i = 3; i < w; i += 5) for (let j = 3; j < h - 1; j += 4) { rect(f, i, j, 1, 1, shade(c, -0.4)); rect(f, i - 1, j - 1, 1, 1, shade(c, 0.15)); } });
    face(o, 0, 1, 0.85, 6, 11, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 1, shade(c, 0.3)); rect(f, 0, h - 1, w, 1, shade(c, -0.35)); });
    if (p.end === 'L') box3(x, P, -0.02, 0.3, 0.1, 0.85, 6, 16, '#c8ccd4');
    if (p.end === 'R') box3(x, P, 0.9, 0.3, 1.02, 0.85, 6, 16, '#c8ccd4');
  },
  // Murete de corte (fachada de la sala recortada, estilo casa de muñecas). sign: texto iluminado
  murobajo(o, p) {
    const { x, P } = o; const c = p.color || '#5a1a24';
    box(x, P, 0, 0.38, 1, 0.62, 0, 16, '#16101e', c, shade(c, -0.3));
    face(o, 0, 1, 0.62, 0, 16, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 2, GOLD); rect(f, 0, 2, w, 1, GOLD_DK); rect(f, 0, h - 3, w, 3, '#1a0a10');
      for (let i = 2; i < w; i += 8) { rect(f, i, 5, 5, 6, shade(c, 0.12)); rect(f, i, 10, 5, 1, shade(c, -0.25)); rect(f, i + 4, 5, 1, 6, shade(c, -0.25)); }
    });
    if (p.sign) face(o, -1, 1, 0.62, 4, 13, (f, fe, w, h) => { const tw = pixelTextW(p.sign); rect(f, 0, 0, w, h, GOLD); rect(f, 1, 1, w - 2, h - 2, '#1a1014'); pixelText(f, p.sign, Math.round((w - tw) / 2), 2, '#c8a040'); pixelText(fe, p.sign, Math.round((w - tw) / 2), 2, '#ffd870'); for (let i = 2; i < w; i += 3) rect(fe, i, 0, 1, 1, '#ffd060'); });
  },
};

// Pared del fondo del Rialto: vestíbulo (papel art déco y zócalo de los 70) y la Sala 2 (cortinajes)
export function paintCineBack(x, ex, W, H) {
  const SALA = 11 * 16 + 8;
  // vestíbulo: papel burdeos con abanicos dorados
  rect(x, 0, 0, SALA, H, '#5a1a24');
  for (let j = 6; j < H - 26; j += 8) for (let i = ((j / 8) & 1) * 8; i < SALA; i += 16) {
    for (let k = -3; k <= 3; k++) for (let s = 1; s <= 4; s++) rect(x, Math.round(i + k * s * 0.5), j + 4 - s, 1, 1, s === 4 ? '#a87a3a' : '#7a3a2c');
    rect(x, i, j + 4, 1, 1, '#c8a050');
  }
  // cornisa dorada con dentículos
  rect(x, 0, 0, SALA, 4, GOLD_DK); rect(x, 0, 0, SALA, 1, GOLD_HI); for (let i = 0; i < SALA; i += 3) rect(x, i, 2, 2, 2, GOLD);
  // reforma setentera: franja de tres colores y zócalo de madera
  rect(x, 0, H - 28, SALA, 2, '#8a4a20'); rect(x, 0, H - 26, SALA, 2, '#d8a830'); rect(x, 0, H - 24, SALA, 2, '#d8702a');
  for (let i = 0; i < SALA; i += 6) { rect(x, i, H - 22, 6, 22, shade('#6a4a2a', (hash2(i, 3, 5) - 0.5) * 0.18)); rect(x, i, H - 22, 1, 22, '#4a3018'); }
  rect(x, 0, H - 3, SALA, 3, '#2a1a10');
  // carteles enmarcados con bombillas
  const frame = (X, Y, w, h, title, col, seed) => {
    rect(x, X - 3, Y - 3, w + 6, h + 6, GOLD_DK); rect(x, X - 2, Y - 2, w + 4, h + 4, GOLD);
    for (let i = X - 2; i < X + w + 2; i += 3) { rect(ex, i, Y - 3, 1, 1, '#ffe080'); rect(ex, i, Y + h + 2, 1, 1, '#ffe080'); rect(x, i, Y - 3, 1, 1, '#fff6c0'); rect(x, i, Y + h + 2, 1, 1, '#fff6c0'); }
    moviePoster(x, ex, X, Y, w, h, title, col, seed, true);
  };
  frame(10, 10, 21, 28, 'ROJA', '#c8283c', 4);
  frame(84, 10, 21, 28, 'COP', '#3a6ab0', 3);
  // letrero RIALTO en neón art déco
  rect(x, 38, 8, 40, 16, '#140a10'); rect(x, 38, 8, 40, 1, GOLD); rect(x, 38, 23, 40, 1, GOLD);
  pixelText(x, 'RIALTO', 47, 12, '#b8603a', 1); pixelText(ex, 'RIALTO', 47, 12, '#ffb060', 1);
  pixelText(x, 'DESDE 1931', 39, 18, '#8a6a3a'); pixelText(ex, 'DESDE 1931', 39, 18, '#c8a060');
  for (let i = 40; i < 77; i += 3) { rect(ex, i, 9, 1, 1, '#ff9a40'); rect(ex, i, 22, 1, 1, '#ff9a40'); }
  // reloj de pared
  rect(x, 64, 28, 9, 9, GOLD); rect(x, 65, 29, 7, 7, '#f4efe0'); rect(x, 68, 30, 1, 3, '#222'); rect(x, 68, 32, 2, 1, '#222');
  // puertas a la Sala 1 con cortinas
  const dX = 118, dW = 34, dY = H - 46;
  rect(x, dX - 3, dY - 10, dW + 6, 56, GOLD_DK); rect(x, dX - 2, dY - 9, dW + 4, 55, GOLD);
  rect(x, dX, dY - 8, dW, 8, '#1a1014'); pixelText(x, 'SALA 1', dX + 6, dY - 6, '#c8a040'); pixelText(ex, 'SALA 1', dX + 6, dY - 6, '#ffd870');
  rect(x, dX, dY, dW, 46, '#1a0a0e');
  for (let i = 0; i < dW; i++) {
    const side = i < dW / 2 ? i : dW - 1 - i;
    for (let j = 0; j < 46; j++) {
      if (j > 18 && side > 6 + (j - 18) * 0.15 && side > 10) continue;
      const fold = (i % 4 === 0) ? '#6a1020' : (i % 4 === 1 ? '#c8283c' : '#9a1a2a');
      rect(x, dX + i, dY + j, 1, 1, j < 4 ? '#7a1424' : fold);
    }
  }
  rect(x, dX, dY, dW, 3, '#b02030'); for (let i = 0; i < dW; i += 4) rect(x, dX + i, dY + 3, 2, 1, GOLD);
  rect(x, dX + 6, dY + 22, 3, 2, GOLD); rect(x, dX + dW - 9, dY + 22, 3, 2, GOLD);
  // puerta pequeña de la cabina de proyección
  const cX = 158;
  rect(x, cX - 1, H - 38, 14, 38, '#2a1a10'); rect(x, cX, H - 37, 12, 37, '#4a2e1c'); rect(x, cX + 2, H - 33, 8, 10, '#3a2214'); rect(x, cX + 9, H - 18, 2, 1, GOLD);
  rect(x, cX - 2, H - 46, 17, 7, '#e8dcc0'); pixelText(x, 'PRIV', cX, H - 45, '#a8202c');
  // ---- Sala 2: cortinajes de terciopelo y embocadura dorada alrededor de la pantalla
  for (let i = SALA; i < W; i++) { const k = (i - SALA) % 6; const col = k < 2 ? '#4a0e16' : k < 4 ? '#6a1420' : '#3a0a12'; rect(x, i, 0, 1, H, col); }
  rect(x, SALA, H - 6, W - SALA, 6, '#1a0608');
  const sx0 = 192, sx1 = 272, sy0 = 8, sy1 = 42;
  rect(x, sx0 - 5, sy0 - 5, sx1 - sx0 + 10, sy1 - sy0 + 10, GOLD_DK); rect(x, sx0 - 4, sy0 - 4, sx1 - sx0 + 8, sy1 - sy0 + 8, GOLD);
  for (let i = sx0 - 4; i < sx1 + 4; i += 4) rect(x, i, sy0 - 4, 2, 1, GOLD_HI);
  rect(x, sx0 - 1, sy0 - 1, sx1 - sx0 + 2, sy1 - sy0 + 2, '#0a0406');
  // bambalina superior y cortinas recogidas
  for (let i = sx0 - 4; i < sx1 + 4; i++) { const d = 3 + Math.round(2 * Math.abs(Math.sin((i - sx0) / 8 * Math.PI))); for (let j = 0; j < d; j++) rect(x, i, sy0 - 4 + j, 1, 1, j === d - 1 ? GOLD : '#8a1a28'); }
  for (const [c0, dir] of [[sx0 - 4, 1], [sx1 + 3, -1]]) for (let j = sy0 - 2; j < H - 6; j++) { const wv = 4 + Math.round(Math.abs(j - 26) * 0.12); for (let k = 0; k < wv; k++) rect(x, c0 + dir * k, j, 1, 1, k % 3 === 0 ? '#6a1020' : '#a8202c'); }
  // apliques laterales
  for (const ax of [SALA + 6, W - 8]) { rect(x, ax - 1, 22, 3, 6, GOLD); rect(x, ax - 2, 20, 5, 2, '#f4e0b0'); rect(ex, ax - 2, 20, 5, 2, '#ffd890'); rect(ex, ax - 3, 18, 7, 2, 'rgba(255,200,120,0.4)'); }
  // cartel de SALIDA verde
  rect(x, W - 22, 2, 15, 5, '#0a1a10'); pixelText(x, 'EXIT', W - 21, 2, '#2a8a4a'); pixelText(ex, 'EXIT', W - 21, 2, '#60ff90');
  rect(x, SALA - 1, 0, 1, H, '#1a0a10');
}

// ================================================================ KAPOW COMICS
const COMICS = {
  // Estantería de pared con cómics de cara, etiqueta opcional
  estanteCom(o, p) {
    const { x, P } = o; const wood = '#6a4a30';
    box(x, P, 0.04, 0.1, 0.96, 0.7, 0, 54, shade(wood, 0.15), wood, shade(wood, -0.3));
    face(o, 0.04, 0.96, 0.7, 0, 54, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(wood, -0.45)); rect(f, 0, 0, 1, h, wood); rect(f, w - 1, 0, 1, h, shade(wood, -0.2));
      const r = rng(p.seed || 7);
      for (let s = 0; s < 4; s++) {
        const y0 = 3 + s * 10;
        for (let i = 1; i + 4 <= w - 1; i += 5) comicCover(f, i, y0 + (r() > 0.8 ? 1 : 0), 4, 7, r);
        rect(f, 0, y0 + 7, w, 2, wood); rect(f, 0, y0 + 7, w, 1, shade(wood, 0.25));
      }
      rect(f, 0, h - 11, w, 11, wood); rect(f, 1, h - 10, w / 2 - 1.5, 9, shade(wood, 0.08)); rect(f, w / 2 + 0.5, h - 10, w / 2 - 1.5, 9, shade(wood, 0.08)); rect(f, w / 2 - 2, h - 6, 1, 2, GOLD); rect(f, w / 2 + 1, h - 6, 1, 2, GOLD);
    });
    if (p.label) {
      const t = p.label, w = pixelTextW(t) + 4;
      face(o, 0.5 - w / 32, 0.5 + w / 32, 0.7, 54, 63, (f, fe, ww, hh) => { rect(f, 0, 0, ww, hh, p.labelBg || '#c8283c'); rect(f, 0, hh - 1, ww, 1, shade(p.labelBg || '#c8283c', -0.4)); pixelText(f, t, 2, 2, '#fff'); });
    }
  },
  // Expositor giratorio de alambre
  giratorio(o, p) {
    const { x, P } = o;
    const [bx, by] = P(0.5, 0.55, 0);
    rect(x, bx - 6, by - 1, 12, 1, '#3a3a42'); rect(x, bx - 4, by - 2, 8, 1, '#50505a');
    rect(x, bx - 1, by - 58, 2, 57, '#8a8e98'); rect(x, bx - 1, by - 58, 1, 57, '#c8ccd4');
    const r = rng(p.seed || 11);
    for (let t = 0; t < 4; t++) {
      const z = 10 + t * 11;
      face(o, 0.08, 0.92, 0.58, z, z + 10, (f, fe, w, h) => {
        rect(f, 0, h - 1, w, 1, '#9aa0a8');
        comicCover(f, 0, 1, 2, 8, r, -0.35); comicCover(f, w - 2, 1, 2, 8, r, -0.35);
        comicCover(f, 3, 0, 4, 8, r); comicCover(f, 7, 1, 4, 8, r);
        rect(f, 2, 7, 1, 2, '#9aa0a8'); rect(f, w - 3, 7, 1, 2, '#9aa0a8');
      });
    }
    face(o, 0.12, 0.88, 0.58, 56, 64, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#ffe23c'); rect(f, 0, 0, w, 1, '#c8283c'); rect(f, 0, h - 1, w, 1, '#c8283c'); pixelText(f, 'POW', Math.round((w - 11) / 2), 2, '#c8283c'); });
  },
  // Mesa con cajas largas de cómics (back issues)
  cajasCom(o, p) {
    const { x, P } = o;
    for (const a of [0.08, 0.86]) box3(x, P, a, 0.3, a + 0.06, 0.82, 0, 12, '#4a3a2a');
    box(x, P, -0.02, 0.22, 1.02, 0.9, 12, 14, '#8a6a4a', '#6a4a30', '#4a3020');
    box(x, P, 0.05, 0.28, 0.95, 0.82, 14, 25, '#f0ece0', '#e4dece', '#b8b0a0');
    face(o, 0.05, 0.95, 0.82, 14, 25, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#e4dece'); rect(f, 0, 0, w, 1, '#f8f6ee'); rect(f, 0, h - 1, w, 1, '#a8a090');
      rect(f, 2, 3, w - 4, 5, '#f8f6ee'); if (p.label) pixelText(f, p.label, Math.max(2, Math.round((w - pixelTextW(p.label)) / 2)), 3, '#2a2a3a');
      rect(f, 1, h - 3, 2, 1, '#c8283c');
    });
    const r = rng(p.seed || 5);
    for (let i = 0; i < 12; i++) { const a = 0.1 + i * 0.07, up = r() > 0.75 ? 2 : 0; const [cx, cy] = P(a, 0.55, 25 + up); rect(x, cx, cy, 1, 2 + up, COVERS[Math.floor(r() * COVERS.length)]); }
    top(o, 0.07, 0.93, 0.3, 0.36, 25, '#d8d2c2'); top(o, 0.07, 0.93, 0.76, 0.82, 25, '#d8d2c2');
  },
  // Vitrina iluminada con muñecos en blíster
  vitrinaFig(o, p) {
    const { x, P } = o;
    box(x, P, 0.04, 0.2, 0.96, 0.8, 0, 12, '#3a2a22', '#2a1a14', '#1a100c');
    box(x, P, 0.06, 0.25, 0.94, 0.75, 12, 50, '#c8e0e8', '#1a2030', '#101420');
    face(o, 0.06, 0.94, 0.75, 12, 50, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#2a3448'); rect(fe, 1, 1, w - 2, h - 2, 'rgba(200,230,255,0.3)'); rect(fe, 1, 1, w - 2, 1, '#f0f8ff');
      const r = rng(p.seed || 13);
      for (let s = 0; s < 3; s++) {
        const y0 = 1 + s * 12;
        rect(f, 0, y0 + 12, w, 1, '#a8c8d8');
        for (let i = 1; i + 5 <= w; i += 6) {
          if (r() > 0.5) { // blíster: cartón de color y burbuja
            const cc = COVERS[Math.floor(r() * COVERS.length)];
            rect(f, i, y0 + 1, 5, 11, cc); rect(f, i, y0 + 1, 5, 2, '#f4efe0'); rect(f, i + 1, y0 + 4, 3, 7, 'rgba(230,240,255,0.55)');
            rect(f, i + 2, y0 + 5, 1, 1, '#f2c6a0'); rect(f, i + 2, y0 + 6, 1, 3, shade(cc, -0.4)); rect(fe, i, y0 + 1, 5, 11, shade(cc, -0.2));
          } else { // muñeco suelto
            const body = COVERS[Math.floor(r() * COVERS.length)];
            rect(f, i + 2, y0 + 4, 2, 2, '#f2c6a0'); rect(f, i + 1, y0 + 6, 4, 3, body); rect(f, i + 1, y0 + 9, 1, 3, '#2a2a3a'); rect(f, i + 3, y0 + 9, 1, 3, '#2a2a3a');
            if (r() > 0.5) rect(f, i, y0 + 6, 1, 4, '#c8283c'); else rect(f, i + 5, y0 + 5, 1, 2, '#c8ccd4');
            rect(fe, i + 1, y0 + 4, 4, 8, shade(body, -0.3));
          }
        }
      }
      rect(f, 0, 0, 1, h, '#8a9aa8'); rect(f, w - 1, 0, 1, h, '#8a9aa8'); rect(f, 2, 1, 1, h - 2, 'rgba(255,255,255,0.25)');
    });
    box3(x, P, 0.02, 0.2, 0.98, 0.8, 50, 53, '#3a2a22');
  },
  // Mostrador de la tienda: v = register | cards | end
  mostradorK(o, p) {
    const { x, ex, P } = o;
    box(x, P, 0, 0.2, 1, 0.9, 0, 14, '#e8d040', '#d8b820', '#a88a10');
    face(o, 0, 1, 0.9, 0, 14, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#f0d020');
      for (let j = 1; j < h - 3; j += 2) for (let i = (j >> 1) & 1; i < w; i += 2) rect(f, i, j, 1, 1, '#e88a20');
      rect(f, 0, 0, w, 1, '#1a1a24'); rect(f, 0, h - 3, w, 3, '#1a1a24');
      if (p.v === 'burst') { const cx = w / 2, cy = 5; for (let k = 0; k < 16; k++) { const ang = k / 16 * Math.PI * 2, rr = k % 2 ? 3 : 6; for (let s = 0; s < rr; s++) rect(f, Math.round(cx + Math.cos(ang) * s), Math.round(cy + Math.sin(ang) * s * 0.8), 1, 1, '#c8283c'); } rect(f, cx - 5, cy - 2, 11, 5, '#c8283c'); pixelText(f, 'POW', cx - 5, cy - 2, '#ffe23c'); }
    });
    box(x, P, -0.04, 0.15, 1.04, 0.95, 14, 16, '#3a3a48', '#2a2a36', '#1a1a24');
    if (p.v === 'register') {
      box(x, P, 0.18, 0.3, 0.82, 0.72, 16, 24, '#9aa0a8', '#7a7e88', '#5a5e68');
      box(x, P, 0.25, 0.35, 0.75, 0.55, 24, 30, '#7a7e88', '#5a5e68', '#3a3e48');
      const [a, b] = P(0.22, 0.72, 23); for (let k = 0; k < 5; k++) rect(x, a + k * 2, b, 1, 1, k === 2 ? '#c8283c' : '#f4efe0');
      const [ta, tb] = P(0.32, 0.35, 30); rect(x, ta, tb - 4, 8, 4, '#f4efe0'); pixelText(x, '125', ta, tb - 4, '#1a1a24'); rect(ex, ta, tb - 4, 8, 4, 'rgba(255,250,220,0.3)');
      const [ca, cb] = P(0.85, 0.6, 16); rect(x, ca - 1, cb - 5, 3, 5, '#f4efe0'); rect(x, ca - 1, cb - 5, 3, 1, '#c8283c');
    }
    if (p.v === 'cards') {
      face(o, 0.06, 0.94, 0.9, 8, 14, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#1a2030'); const r = rng(19); for (let i = 1; i < w - 2; i += 3) { const c = COVERS[Math.floor(r() * 8)]; rect(f, i, 1, 2, 4, c); rect(fe, i, 1, 2, 4, shade(c, 0.2)); } rect(f, 0, 0, w, 1, '#c8e0e8'); });
      const [ja, jb] = P(0.6, 0.5, 16); rect(x, ja, jb - 6, 4, 6, '#c8e0f0'); rect(x, ja + 1, jb - 7, 2, 1, '#c8283c'); for (let k = 0; k < 4; k++) rect(x, ja + 1, jb - 5 + k, 2, 1, ['#e83a3a', '#f0d020', '#3a8ae8', '#40c060'][k]);
    }
  },
  // Mesa de rol (dos tiles: part L con pantalla del máster, R con mapa, dados y figuras)
  mesaRol(o, p) {
    const { x, P } = o;
    const L = p.part !== 'R';
    box3(x, P, L ? 0.08 : 0.86, 0.3, L ? 0.14 : 0.92, 0.85, 0, 13, '#4a2e1c');
    box(x, P, L ? -0.02 : 0, 0.15, L ? 1 : 1.02, 0.95, 13, 16, '#8a5a34', '#6a4024', '#4a2a18');
    top(o, L ? 0.02 : 0, L ? 1 : 0.98, 0.2, 0.9, 16, '#2a6a4a');
    // mapa cuadriculado
    const [m0x, m0y] = P(L ? 0.55 : 0, 0.3, 16); const mw = L ? 7 : 12;
    rect(x, m0x, m0y, mw, 3, '#e8e0c8'); for (let i = 0; i < mw; i += 2) rect(x, m0x + i, m0y, 1, 3, '#b8b098'); rect(x, m0x + 3, m0y + 1, 3, 1, '#4a8ac0');
    if (L) {
      // pantalla del máster con un dragón
      face(o, 0.06, 0.5, 0.75, 16, 28, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#3a2a5a'); rect(f, 0, 0, w, 1, GOLD); for (let k = 0; k < 4; k++) rect(f, 1 + k, 6 - k % 2, 1, 1, '#c8283c'); rect(f, 2, 4, 3, 3, '#40a060'); rect(f, 1, 8, 5, 1, '#e86a2a'); rect(f, Math.floor(w / 2), 0, 1, h, '#1a1030'); });
      const [sa, sb] = P(0.62, 0.7, 16); rect(x, sa, sb - 1, 5, 1, '#f4f0e6'); rect(x, sa + 1, sb - 2, 4, 1, '#e8e4d8');
    } else {
      const dice = [['#c8283c', 0.2], ['#3a6ab0', 0.4], ['#40a060', 0.55], ['#f0d020', 0.75]];
      for (const [c, a] of dice) { const [dx, dy] = P(a, 0.75, 16); rect(x, dx, dy - 2, 2, 2, c); rect(x, dx, dy - 2, 1, 1, shade(c, 0.5)); }
      for (let k = 0; k < 4; k++) { const [fx, fy] = P(0.15 + k * 0.12, 0.45, 16); rect(x, fx, fy - 3, 1, 3, ['#c8ccd4', '#c8283c', '#3a6ab0', '#f0d020'][k]); rect(x, fx, fy - 4, 1, 1, '#f2c6a0'); }
      const [ba, bb] = P(0.62, 0.4, 16); rect(x, ba, bb - 4, 5, 4, '#e8c040'); rect(x, ba + 1, bb - 3, 3, 1, '#c8283c'); rect(x, ba, bb - 5, 5, 1, '#c8a020');
      const [ha, hb] = P(0.8, 0.6, 16); rect(x, ha, hb - 1, 4, 1, '#f4f0e6'); rect(x, ha, hb - 2, 4, 1, '#f8f6ee');
    }
  },
  // Silla de madera (back: se ve el respaldo desde detrás)
  silla(o, p) {
    const { x, P } = o; const c = p.color || '#7a4a2a';
    for (const a of [0.25, 0.7]) box3(x, P, a, 0.4, a + 0.06, 0.75, 0, 10, shade(c, -0.2));
    box(x, P, 0.2, 0.35, 0.8, 0.8, 10, 12, shade(c, 0.2), c, shade(c, -0.3));
    const bb = p.back ? 0.78 : 0.38;
    box3(x, P, 0.2, bb - 0.05, 0.8, bb, 12, 26, c);
    face(o, 0.2, 0.8, bb, 14, 26, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 2, shade(c, 0.25)); for (let i = 2; i < w - 1; i += 3) rect(f, i, 3, 1, h - 3, shade(c, -0.35)); });
  },
  // Pizarra en caballete con el anuncio de la partida de rol
  pizarra(o) {
    const { x, P } = o;
    for (const a of [0.05, 0.95]) { const [lx, ly] = P(a, 0.7, 0); for (let j = 0; j < 44; j++) rect(x, lx - 1 + Math.round(j * (a > 0.5 ? -0.05 : 0.05)), ly - j, 2, 1, '#5a3a22'); }
    face(o, -0.15, 1.15, 0.6, 12, 44, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#7a4a2a'); rect(f, 1, 1, w - 2, h - 2, '#1e3a2a');
      pixelText(f, 'ROL', 3, 3, '#f4f0e6'); pixelText(f, 'JUEV', 3, 10, '#e8e4d8'); pixelText(f, '7PM', 3, 16, '#ffe15a');
      for (let k = 0; k < 6; k++) rect(f, 3 + k * 2, 24 + (k % 2), 2, 1, '#c8e0c8');
      rect(f, 13, 4, 4, 3, '#f4f0e6'); rect(f, 12, 5, 1, 1, '#f4f0e6'); rect(f, 17, 3, 1, 1, '#f4f0e6'); rect(f, 15, 7, 1, 2, '#f4f0e6');
      rect(f, 1, h - 3, w - 2, 2, '#5a3a22'); rect(f, 5, h - 4, 3, 1, '#f4f0e6');
    });
  },
  // Cajas de cartón con texto
  cajasK(o, p) {
    const { x, P } = o;
    box(x, P, 0.08, 0.2, 0.92, 0.85, 0, 14, '#c89a5a', '#b88a4a', '#906a38');
    box(x, P, 0.18, 0.3, 0.78, 0.75, 14, 25, '#d0a464', '#c0944e', '#987040');
    const [a, b] = P(0.12, 0.85, 10); pixelText(x, p.text || 'NEW', a + 1, b, '#5a3a1a');
    const [c, d] = P(0.2, 0.75, 22); rect(x, c, d, 9, 1, '#c8b88a'); rect(x, c + 4, d - 2, 1, 6, '#a8884a');
  },
};

// Pared del fondo de Kapow Comics: amarillo con tramado, logo KAPOW y póster de Cosmic Cop
export function paintComicsBack(x, ex, W, H) {
  rect(x, 0, 0, W, H, '#f0c830');
  for (let j = 2; j < H - 24; j += 3) for (let i = (j / 3) & 1 ? 1 : 0; i < W; i += 3) rect(x, i, j, 1, 1, '#e0a020');
  rect(x, 0, 0, W, 3, '#1a1a24'); rect(x, 0, 3, W, 1, '#c8283c');
  rect(x, 0, H - 24, W, 24, '#2a3a6a'); rect(x, 0, H - 24, W, 2, '#1a1a24'); for (let i = 0; i < W; i += 8) rect(x, i, H - 22, 1, 19, '#22305a');
  rect(x, 0, H - 3, W, 3, '#141420');
  // logo KAPOW!: estallido rojo con letras
  const cx = 112, cy = 12;
  for (let k = 0; k < 24; k++) { const ang = k / 24 * Math.PI * 2, rr = k % 2 ? 17 : 21; for (let s = 12; s < rr; s++) rect(x, Math.round(cx + Math.cos(ang) * s), Math.round(cy + Math.sin(ang) * s * 0.5), 1, 1, s > rr - 2 ? '#1a1a24' : '#c8283c'); }
  for (let j = -7; j <= 7; j++) for (let i = -15; i <= 15; i++) { const e = (i * i) / 225 + (j * j) / 49; if (e <= 1) rect(x, cx + i, cy + j, 1, 1, e > 0.8 ? '#1a1a24' : '#e8283c'); }
  { const kw = pixelTextW('KAPOW!'); pixelText(x, 'KAPOW!', cx - (kw >> 1) + 1, cy - 4, '#1a1a24', 1); pixelText(x, 'KAPOW!', cx - (kw >> 1), cy - 5, '#ffe23c', 1); }
  pixelText(x, 'COMICS', cx - (pixelTextW('COMICS') >> 1), cy + 2, '#f4efe0');
  // póster grande de Cosmic Cop
  const px = 3, py = 6, pw = 26, ph = 38;
  rect(x, px - 2, py - 2, pw + 4, ph + 4, '#1a1a24'); rect(x, px - 1, py - 1, pw + 2, ph + 2, '#f4efe0');
  for (let j = 0; j < ph; j++) rect(x, px, py + j, pw, 1, mixHex('#0a1440', '#3a2a8a', j / ph));
  const r = rng(5); for (let k = 0; k < 22; k++) rect(x, px + r() * pw, py + r() * (ph - 10), 1, 1, '#ffffff');
  for (let k = 0; k < 10; k++) rect(x, px + pw - 4 - k, py + 4 + k * 0.6, 2, 1, k < 3 ? '#eaf6ff' : '#7ab0ff');
  // el héroe: casco, visera, traje azul, capa roja, placa dorada
  const hx = px + 10, hy = py + 9;
  rect(x, hx + 1, hy, 6, 5, '#d8dce4'); rect(x, hx + 2, hy + 2, 4, 2, '#28e0ff'); rect(x, hx + 3, hy - 2, 2, 2, '#c8283c');
  rect(x, hx - 2, hy + 5, 4, 13, '#a8202c'); rect(x, hx, hy + 5, 8, 10, '#2a5ab8'); rect(x, hx + 3, hy + 7, 2, 2, '#ffd030');
  rect(x, hx + 8, hy + 3, 2, 7, '#2a5ab8'); rect(x, hx + 8, hy + 2, 2, 2, '#f2c6a0');
  rect(x, hx + 1, hy + 15, 2, 6, '#1a2a6a'); rect(x, hx + 5, hy + 15, 2, 6, '#1a2a6a'); rect(x, hx + 1, hy + 20, 3, 1, '#c8283c'); rect(x, hx + 5, hy + 20, 3, 1, '#c8283c');
  rect(x, px, py + ph - 9, pw, 9, '#ffe23c'); pixelText(x, 'COSMIC', px + 2, py + ph - 8, '#c8283c'); pixelText(x, 'COP', px + 8, py + ph - 3, '#1a1a24');
  rect(ex, px, py, pw, ph, 'rgba(255,250,230,0.12)');
  // tira de pósters pequeños y cartel de normas
  const small = [[195, 'LAGO', '#2a8a5a', 5], [210, 'ZAP!', '#d89a10', 6]];
  for (const [sx, t, c, s] of small) moviePoster(x, ex, sx, 6, 13, 20, t, c, s);
  // cartel de normas de Spike
  rect(x, 195, 29, 28, 13, '#f4efe0'); rect(x, 195, 29, 28, 2, '#c8283c'); pixelText(x, 'NO SE', 199, 32, '#1a1a24'); pixelText(x, 'FIA!', 201, 37, '#c8283c');
  // bocadillo de cómic junto a las vitrinas
  rect(x, 66, 30, 12, 9, '#f4efe0'); rect(x, 66, 30, 12, 1, '#1a1a24'); rect(x, 66, 38, 12, 1, '#1a1a24'); rect(x, 66, 30, 1, 9, '#1a1a24'); rect(x, 77, 30, 1, 9, '#1a1a24'); rect(x, 68, 39, 2, 2, '#1a1a24'); pixelText(x, 'ZAP', 67, 32, '#c8283c');
}

// ================================================================ OFICINA DE CORREOS
const POST = {
  // Tramo del mostrador con ventanilla y rejilla de latón: v = win | solid | scale | stamps | end
  ventanilla(o, p) {
    const { x, ex, P } = o; const oak = '#5a3a22';
    box(x, P, 0, 0.2, 1, 0.9, 0, 14, shade(oak, 0.2), oak, shade(oak, -0.3));
    face(o, 0, 1, 0.9, 0, 14, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, oak); rect(f, 0, h - 3, w, 3, GOLD_DK); rect(f, 0, h - 3, w, 1, GOLD);
      rect(f, 2, 2, w - 4, h - 6, shade(oak, 0.1)); rect(f, 2, 2, w - 4, 1, shade(oak, 0.3)); rect(f, 2, h - 5, w - 4, 1, shade(oak, -0.35)); rect(f, w - 3, 2, 1, h - 6, shade(oak, -0.35));
      rect(f, 4, 4, w - 8, h - 10, shade(oak, -0.1));
    });
    box(x, P, -0.04, 0.12, 1.04, 0.98, 14, 17, '#e0d8c8', '#c8c0b0', '#9a9080');
    for (let k = 0; k < 6; k++) { const [mx, my] = P(hash2(k, p.seed || 1, 3), 0.98, 15); rect(x, mx, my, 2, 1, '#b0a898'); }
    if (p.v === 'end') return;
    const z0 = 17, z1 = 48;
    if (p.v === 'win') {
      // rejilla de latón con hueco arqueado: entre barrotes se ve lo de detrás
      face(o, 0, 1, 0.5, z0, z1, (f, fe, w, h) => {
        rect(f, 0, 0, 2, h, GOLD_DK); rect(f, w - 2, 0, 2, h, GOLD_DK); rect(f, 0, 0, w, 3, GOLD_DK); rect(f, 0, 0, w, 1, GOLD_HI);
        rect(f, 2, 3, w - 4, 7, '#1a2a2a'); pixelText(f, String(p.n || 1), Math.round(w / 2) - 1, 4, GOLD_HI); pixelText(fe, String(p.n || 1), Math.round(w / 2) - 1, 4, '#ffe8a0');
        // rejilla arriba; abajo, el hueco de la ventanilla (por donde se ve a quien atiende)
        for (let i = 2; i < w - 2; i += 3) { rect(f, i, 10, 1, 9, GOLD); rect(f, i, 10, 1, 1, GOLD_HI); }
        rect(f, 2, 18, w - 4, 2, GOLD_DK); rect(f, 2, 18, w - 4, 1, GOLD);
        rect(f, 3, h - 3, w - 6, 3, '#2a1a10'); rect(f, 4, h - 2, w - 8, 1, '#1a1010');
      });
    } else {
      // panel de cristal esmerilado con marco de latón
      face(o, 0, 1, 0.5, z0, z1, (f, fe, w, h) => {
        rect(f, 0, 0, w, h, GOLD_DK); rect(f, 0, 0, w, 1, GOLD_HI);
        rect(f, 2, 3, w - 4, h - 3, '#a8bcb4'); for (let j = 4; j < h; j += 2) for (let i = 2 + (j % 4 ? 1 : 0); i < w - 2; i += 3) rect(f, i, j, 1, 1, '#c0d0c8');
        rect(f, 3, 4, 1, h - 6, 'rgba(255,255,255,0.4)');
        if (p.label) { rect(f, 2, 10, w - 4, 7, '#1a2a2a'); pixelText(f, p.label, Math.max(2, Math.round((w - pixelTextW(p.label)) / 2)), 11, GOLD_HI); }
      });
    }
    if (p.v === 'scale') {
      box(x, P, 0.2, 0.3, 0.8, 0.75, 17, 20, '#c8ccd4', '#a8acb4', '#7a7e88');
      box(x, P, 0.42, 0.45, 0.58, 0.6, 20, 25, '#a8acb4', '#8a8e98', '#6a6e78');
      face(o, 0.25, 0.75, 0.62, 25, 33, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#2a2a30'); rect(f, 1, 1, w - 2, h - 2, '#f4efe0'); rect(f, Math.floor(w / 2), 2, 1, h - 4, '#c8283c'); for (let i = 1; i < w - 1; i += 2) rect(f, i, 1, 1, 1, '#555'); });
      top(o, 0.18, 0.82, 0.3, 0.75, 20, '#d8dce4');
      const [la, lb] = P(0.3, 0.6, 20); rect(x, la, lb - 1, 6, 1, '#f4f0e6');
    }
    if (p.v === 'stamps') {
      face(o, 0.05, 0.95, 0.85, 17, 24, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#2a2018'); rect(f, 1, 1, w - 2, h - 2, '#c8d8e0'); const r = rng(23); for (let i = 2; i < w - 2; i += 3) for (let j = 2; j < h - 2; j += 3) { const c = ['#c8283c', '#3a6ab0', '#2a8a5a', '#d89a10'][Math.floor(r() * 4)]; rect(f, i, j, 2, 2, c); } rect(fe, 1, 1, w - 2, h - 2, 'rgba(255,250,230,0.2)'); });
    }
  },
  // Casillero de clasificación (detrás del mostrador)
  casilleros(o, p) {
    const { x, P } = o; const wood = '#7a5232';
    box(x, P, 0.04, 0.1, 0.96, 0.6, 0, 52, shade(wood, 0.15), wood, shade(wood, -0.3));
    face(o, 0.04, 0.96, 0.6, 0, 52, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, wood); const r = rng(p.seed || 3);
      for (let j = 2; j < 36; j += 5) for (let i = 1; i < w - 2; i += 4) {
        rect(f, i, j, 3, 4, '#2a1a10');
        if (r() > 0.35) { const n = 1 + Math.floor(r() * 3); for (let k = 0; k < n; k++) rect(f, i, j + 3 - k, 3, 1, ['#f4f0e6', '#e8e0c8', '#d8e4f0', '#f0d8d8'][Math.floor(r() * 4)]); }
        rect(f, i, j + 4, 3, 1, '#c8a860');
      }
      rect(f, 0, 38, w, 1, shade(wood, -0.4));
      for (let k = 0; k < 2; k++) { rect(f, 1, 40 + k * 6, w - 2, 5, shade(wood, 0.08)); rect(f, w / 2 - 1, 42 + k * 6, 3, 1, GOLD); }
    });
  },
  // Báscula de plataforma con esfera
  bascula(o, p) {
    const { x, P } = o;
    box(x, P, 0.08, 0.3, 0.92, 0.85, 0, 4, '#3a3a40', '#2a2a30', '#1a1a20');
    top(o, 0.1, 0.9, 0.32, 0.83, 4, '#5a5a62');
    for (let i = 0; i < 6; i++) { const [a, b] = P(0.15 + i * 0.13, 0.55, 4); rect(x, a, b, 1, 1, '#7a7a84'); }
    box3(x, P, 0.42, 0.28, 0.58, 0.36, 4, 38, '#4a5a6a');
    face(o, 0.18, 0.82, 0.38, 36, 50, (f, fe, w, h) => {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = ((i - w / 2 + 0.5) ** 2) / ((w / 2) ** 2) + ((j - h / 2 + 0.5) ** 2) / ((h / 2) ** 2); if (d <= 1) rect(f, i, j, 1, 1, d > 0.7 ? '#4a5a6a' : '#f4efe0'); }
      for (let k = 0; k < 10; k++) { const ang = Math.PI * (0.8 + k * 0.14); rect(f, Math.round(w / 2 + Math.cos(ang) * (w / 2 - 3)), Math.round(h / 2 + Math.sin(ang) * (h / 2 - 3)), 1, 1, '#333'); }
      for (let s = 0; s < 4; s++) rect(f, Math.round(w / 2 + s * 0.8), Math.round(h / 2 - s * 0.7), 1, 1, '#c8283c');
    });
    if (p.parcel) { box(x, P, 0.25, 0.4, 0.75, 0.75, 4, 13, '#c8a070', '#b08a58', '#8a6a40'); const [a, b] = P(0.25, 0.75, 9); rect(x, a, b, 8, 1, '#e8dcc0'); const [c, d] = P(0.5, 0.75, 13); rect(x, c, d, 1, 9, '#e8dcc0'); }
  },
  // Montón de sacas de correo
  sacas(o, p) {
    const { x, P } = o; const r = rng(p.seed || 9);
    const bag = (a, b, w, hgt, lean) => {
      const [bx, by] = P(a, b, 0); const cv = '#b8a882';
      for (let j = 0; j < hgt; j++) { const t = j / hgt, ww = Math.round(w * (0.75 + Math.sin(t * Math.PI) * 0.35) * (t > 0.85 ? 0.5 : 1)); const ox = Math.round(lean * t * 3); for (let i = 0; i < ww; i++) { const u = i / ww; rect(x, bx - ww / 2 + i + ox, by - j, 1, 1, u < 0.2 ? shade(cv, 0.15) : u > 0.75 ? shade(cv, -0.25) : (i + j) % 7 === 0 ? shade(cv, -0.12) : cv); } }
      rect(x, bx - 2 + Math.round(lean * 3), by - hgt - 1, 4, 2, '#6a5a3a'); rect(x, bx - 1 + Math.round(lean * 3), by - hgt - 3, 2, 2, '#8a7a5a');
      return [bx, by];
    };
    bag(0.28, 0.5, 9, 16, -0.6);
    const [bx, by] = bag(0.68, 0.7, 10, 18, 0.5);
    pixelText(x, 'MAIL', bx - 7, by - 10, '#2a3a6a');
    for (let k = 0; k < 3; k++) { const [lx, ly] = P(0.3 + r() * 0.4, 0.9, 1); rect(x, lx, ly - 2, 4, 2, ['#f4f0e6', '#e8e0c8', '#d8e4f0'][k]); }
  },
  // Carro de correo con lona y paquetes
  carroCorreo(o) {
    const { x, P } = o;
    for (const a of [0.15, 0.85]) { const [wx, wy] = P(a, 0.8, 0); rect(x, wx - 2, wy - 3, 4, 3, '#1a1a20'); rect(x, wx - 1, wy - 2, 1, 1, '#7a7a84'); }
    box(x, P, 0.05, 0.25, 0.95, 0.85, 3, 6, '#7a7e88', '#5a5e68', '#3a3e48');
    box(x, P, 0.08, 0.28, 0.92, 0.82, 6, 26, '#8a7a5a', '#7a6a4a', '#5a4a30');
    face(o, 0.08, 0.92, 0.82, 6, 26, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#7a6a4a'); rect(f, 0, 0, w, 2, '#9a8a6a'); for (let i = 2; i < w; i += 4) rect(f, i, 3, 1, h - 4, '#6a5a3a'); pixelText(f, 'MAIL', 0, 9, '#e8dcc0'); });
    box(x, P, 0.15, 0.35, 0.5, 0.7, 26, 32, '#c8a070', '#b08a58', '#8a6a40');
    const [a, b] = P(0.55, 0.6, 26); rect(x, a, b - 3, 5, 3, '#f4f0e6'); rect(x, a + 1, b - 4, 4, 1, '#e8e0c8'); rect(x, a + 2, b - 2, 2, 1, '#c8283c');
  },
  // Pupitre para rellenar impresos
  pupitre(o) {
    const { x, P } = o; const oak = '#6a4428';
    box(x, P, 0.3, 0.35, 0.7, 0.7, 0, 24, shade(oak, 0.1), oak, shade(oak, -0.3));
    face(o, 0.3, 0.7, 0.7, 2, 22, (f, fe, w, h) => { rect(f, 0, 0, w, h, oak); rect(f, 1, 2, w - 2, h - 5, shade(oak, 0.12)); rect(f, 0, h - 2, w, 2, GOLD_DK); });
    poly(x, [P(-0.1, 0.15, 30), P(1.1, 0.15, 30), P(1.1, 0.95, 25), P(-0.1, 0.95, 25)], '#7a5032');
    face(o, -0.1, 1.1, 0.95, 23, 25, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#4a2e1a'); rect(f, 0, 0, w, 1, '#8a6040'); });
    const forms = [['#f4f0e6', 0.0], ['#f0c8d0', 0.3], ['#c8dcf0', 0.6]];
    for (const [c, a] of forms) { const [fx, fy] = P(a, 0.5, 29); rect(x, fx, fy, 4, 2, c); rect(x, fx + 1, fy, 2, 1, shade(c, -0.2)); }
    const [px, py] = P(0.85, 0.5, 28); rect(x, px, py - 1, 3, 1, '#1a1a24'); for (let k = 0; k < 4; k++) rect(x, px + 2 + (k & 1), py + k, 1, 1, '#a8acb4');
    const [ix, iy] = P(0.5, 0.3, 30); rect(x, ix, iy - 2, 2, 2, '#1a2a4a');
  },
  // Bandera en mástil de interior
  bandera(o) {
    const { x, P } = o;
    const [bx, by] = P(0.5, 0.55, 0);
    rect(x, bx - 4, by - 2, 8, 2, '#3a2a1a'); rect(x, bx - 3, by - 3, 6, 1, GOLD_DK);
    rect(x, bx, by - 68, 1, 66, '#8a6a40'); rect(x, bx + 1, by - 68, 1, 66, '#5a4028');
    rect(x, bx - 1, by - 71, 3, 3, GOLD); rect(x, bx, by - 72, 1, 1, GOLD_HI);
    const fw = 13, fh = 26, fx = bx + 2, fy = by - 66;
    for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) {
      const t = i / fw, sag = Math.round(Math.sin(t * Math.PI * 0.5) * j * 0.12);
      const fold = Math.sin(i * 1.3 + j * 0.15);
      let c = ((j >> 1) & 1) ? '#f4efe0' : '#b8283c';
      if (i < 6 && j < 12) c = (i + j) % 3 === 0 && i % 2 === 0 ? '#f4efe0' : '#2a3a7a';
      c = shade(c, fold > 0.5 ? 0.08 : fold < -0.5 ? -0.25 : 0);
      if (j + sag < fh + 2) rect(x, fx + i, fy + j + sag, 1, 1, c);
    }
    rect(x, bx - 1, by - 66, 2, 2, GOLD);
  },
};

// Pared del fondo de correos: verde institucional, zócalo de roble, apartados de latón y tablón
export function paintPostBack(x, ex, W, H) {
  rect(x, 0, 0, W, H, '#9ab89a');
  for (let j = 0; j < H - 26; j += 2) for (let i = (j % 4 ? 2 : 0); i < W; i += 4) rect(x, i, j, 1, 1, '#90ae90');
  rect(x, 0, 0, W, 4, '#e8dcc0'); rect(x, 0, 4, W, 1, '#b8ac90');
  rect(x, 0, H - 26, W, 26, '#5a3a22'); rect(x, 0, H - 27, W, 2, '#3a2414'); rect(x, 0, H - 26, W, 1, '#7a5232');
  for (let i = 0; i < W; i += 16) { rect(x, i + 2, H - 22, 12, 16, '#6a4428'); rect(x, i + 2, H - 22, 12, 1, '#8a6040'); rect(x, i + 13, H - 22, 1, 16, '#3a2414'); }
  rect(x, 0, H - 3, W, 3, '#2a1a10');
  // rótulo dorado sobre cristal negro
  rect(x, 10, 7, 104, 10, '#141418'); rect(x, 10, 7, 104, 1, GOLD); rect(x, 10, 16, 104, 1, GOLD_DK);
  pixelText(x, 'ASHFORD FALLS POST OFFICE', 12, 9, GOLD_HI);
  // reloj grande
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = i * i + j * j; if (d <= 36) rect(x, 128 + i, 14 + j, 1, 1, d > 26 ? GOLD_DK : '#f4efe0'); }
  rect(x, 128, 9, 1, 5, '#222'); rect(x, 128, 14, 3, 1, '#222'); rect(x, 127, 13, 2, 2, '#c8283c');
  // cartel de sellos del cometa
  rect(x, 96, 20, 20, 16, '#1a1a3a'); rect(x, 96, 20, 20, 1, '#c8283c'); for (let k = 0; k < 7; k++) rect(x, 112 - k * 2, 23 + k, 2, 1, k < 3 ? '#eaf6ff' : '#7ab0ff'); rect(x, 113, 22, 2, 2, '#ffffff');
  pixelText(x, '20C', 98, 30, '#ffe15a');
  // apartados postales de latón (x 9..12)
  const ax0 = 146, ax1 = 206, ay0 = 8, ay1 = 58;
  rect(x, ax0 - 3, ay0 - 3, ax1 - ax0 + 6, ay1 - ay0 + 6, '#3a2414'); rect(x, ax0 - 2, ay0 - 2, ax1 - ax0 + 4, ay1 - ay0 + 4, '#6a4428');
  let n = 301;
  for (let j = ay0; j + 7 <= ay1; j += 8) for (let i = ax0; i + 9 <= ax1; i += 10, n++) {
    rect(x, i, j, 9, 7, '#8a6a28'); rect(x, i, j, 9, 1, '#e8c860'); rect(x, i, j + 6, 9, 1, '#5a4018'); rect(x, i + 8, j, 1, 7, '#6a5020');
    rect(x, i + 1, j + 1, 4, 3, '#2a2a30'); rect(x, i + 1, j + 1, 1, 1, '#5a6a7a');
    rect(x, i + 6, j + 2, 2, 2, '#c8a040'); rect(x, i + 6, j + 2, 1, 1, '#f8e090');
    if (n === 333) { rect(x, i + 1, j + 1, 4, 3, '#f4f0e6'); rect(x, i + 2, j + 2, 2, 1, '#c8283c'); }
  }
  // tablón de corcho con carteles de SE BUSCA (x 13..14.8)
  const tx = 212, ty = 8, tw = 26, th = 34;
  rect(x, tx - 2, ty - 2, tw + 4, th + 4, '#5a3a22'); rect(x, tx, ty, tw, th, '#b8885a');
  for (let k = 0; k < 40; k++) rect(x, tx + hash2(k, 1, 7) * tw, ty + hash2(k, 2, 7) * th, 1, 1, '#9a6a40');
  const wanted = (X, Y, w, h, c) => { rect(x, X, Y, w, h, '#f4ecd8'); rect(x, X + 1, Y + 1, w - 2, 2, '#1a1a1a'); rect(x, X + 2, Y + 4, w - 4, h - 8, '#c8b8a0'); rect(x, X + w / 2 - 1, Y + 5, 3, 3, '#3a3030'); rect(x, X + w / 2 - 2, Y + 8, 5, 3, '#3a3030'); rect(x, X + 1, Y + h - 3, w - 2, 1, '#888'); rect(x, X + w / 2, Y, 1, 1, c); };
  wanted(tx + 2, ty + 2, 10, 15, '#c8283c'); wanted(tx + 14, ty + 3, 10, 14, '#3a6ab0');
  // el de Fairhaven 1979: siete caritas
  rect(x, tx + 2, ty + 19, 22, 13, '#f0e6c8'); rect(x, tx + 2, ty + 19, 22, 2, '#1a1a1a');
  for (let k = 0; k < 7; k++) { const fx = tx + 3 + (k % 4) * 5, fy = ty + 22 + Math.floor(k / 4) * 4; rect(x, fx, fy, 3, 3, '#a89880'); rect(x, fx + 1, fy + 1, 1, 1, '#4a3a30'); }
  rect(x, tx + 20, ty + 26, 3, 1, '#c8283c');
  for (const [cx, cy] of [[tx + 6, ty + 2], [tx + 19, ty + 3], [tx + 12, ty + 19]]) rect(x, cx, cy, 1, 1, '#e02020');
  // buzón de pared para cartas
  rect(x, 222, 48, 14, 8, '#5a3a22'); rect(x, 223, 49, 12, 6, '#8a6a28'); rect(x, 225, 51, 8, 1, '#1a1010'); pixelText(x, 'MAIL', 222, 43, GOLD_DK);
}

// Paredes izquierdas (en vista lateral no se ven, pero la habitación las pide)
export const paintLeftPlain = col => (x, ex, W, H) => rect(x, 0, 0, W, H, col);

// ================================================================ SUELOS
// Devuelve [r,g,b] para los tipos de suelo propios (o null si no es nuestro)
export function sueloInterior(t, fx, fy, px, py, n) {
  switch (t) {
    case 'moqueta': { // roja con rombos dorados y punto turquesa (vestíbulo del Rialto)
      const i = ((px % 12) + 12) % 12, j = ((py % 6) + 6) % 6;
      const d = Math.abs(i - 6) / 6 + Math.abs(j - 3) / 3;
      let c = [128, 26, 40];
      if (Math.abs(d - 1) < 0.17) c = [196, 150, 70]; else if (d < 0.3) c = [40, 130, 130]; else if (d < 0.55) c = [100, 18, 32];
      return c.map(k => k + n * 10);
    }
    case 'moquetaSala': { // granate oscuro con pasillo de luces
      const c = [70, 16, 26].map(k => k + n * 8);
      if (((px >> 1) + (py >> 1)) % 9 === 0) return c.map(k => k + 12);
      return c;
    }
    case 'linoleo': { // damero crema y azul gastado
      const ck = ((Math.floor(px / 8) + Math.floor(py / 4)) & 1);
      const c = ck ? [214, 204, 178] : [70, 92, 140];
      if (hash2(px >> 2, py >> 1, 17) > 0.94) return c.map(k => k - 18);
      return c.map(k => k + n * 8);
    }
    case 'terrazo': { // terrazo moteado con juntas de latón cada dos tiles
      let c = [176, 170, 156].map(k => k + n * 10);
      const h = hash2(px, py, 29); if (h > 0.9) c = [120, 110, 100]; else if (h > 0.84) c = [210, 200, 180]; else if (h < 0.04) c = [140, 100, 80];
      if (((px % 32) + 32) % 32 === 0 || ((py % 12) + 12) % 12 === 0) c = [190, 150, 70];
      return c;
    }
    case 'tarima': { // tablas de madera a lo largo
      const row = Math.floor(py / 3), off = (row * 11) % 24, joint = ((px + off) % 24) === 0;
      let c = [130, 88, 52].map(k => k + (hash2(row, Math.floor((px + off) / 24), 5) - 0.5) * 22 + n * 8);
      if (py % 3 === 2 || joint) c = c.map(k => k * 0.72);
      return c;
    }
  }
  return null;
}

export const INTERIOR_PAINTERS = { ...CINE, ...COMICS, ...POST };
