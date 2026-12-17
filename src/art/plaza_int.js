// ===== Interiores de la Plaza del Condado: Biblioteca municipal y Oficina del Sheriff =====
// Pintores de objetos (se mezclan en PAINTERS de art/props.js), paredes del fondo y suelos propios.
// Geometría de los objetos: P(a, b, z) con a = 0..1 a lo ancho del tile, b = profundidad, z = altura en px nativos.
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW, mixHex } from '../util.js';
import { box } from './props.js';

const box3 = (x, P, a0, b0, a1, b1, z0, z1, c) => box(x, P, a0, b0, a1, b1, z0, z1, shade(c, 0.12), c, shade(c, -0.25));
// Cara frontal plana (plano y = b) de a0 a a1, de z0 a z1
function face(o, a0, a1, b, z0, z1, draw) {
  const w = Math.round((a1 - a0) * 16), h = Math.round(z1 - z0);
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  draw(fx, fex, w, h);
  const [X, Y] = o.P(a0, b, z1);
  o.x.drawImage(f, Math.round(X), Math.round(Y)); o.ex.drawImage(fe, Math.round(X), Math.round(Y));
}
const top = (o, a0, a1, b0, b1, z, col) => poly(o.x, [o.P(a0, b0, z), o.P(a1, b0, z), o.P(a1, b1, z), o.P(a0, b1, z)], col);
const centerText = (f, t, w, y, c) => pixelText(f, t, Math.max(0, Math.round((w - pixelTextW(t)) / 2)), y, c);
const GOLD = '#d8b048', GOLD_DK = '#8a6a20', GOLD_HI = '#f8e090';
const OAK = '#6a4428', OAK_DK = '#3a2414', OAK_HI = '#8a6040';
const SPINES = ['#7a2a2a', '#2a4a7a', '#2a5a3a', '#8a6a2a', '#5a2a5a', '#3a3a3a', '#9a4a2a', '#2a5a6a', '#6a5a3a', '#a89a70'];

// Lámpara de banquero (pantalla verde) en (a, b) sobre una superficie a altura z
function lampBanquero(o, a, b, z, on = true) {
  const { x, ex, P } = o; const [lx, ly] = P(a, b, z);
  rect(x, lx - 3, ly - 1, 7, 1, GOLD_DK); rect(x, lx, ly - 7, 1, 6, GOLD); rect(x, lx - 4, ly - 10, 9, 3, '#1f6a3a');
  rect(x, lx - 4, ly - 10, 9, 1, '#3a9a5a'); rect(x, lx - 5, ly - 8, 11, 1, '#14502a');
  if (on) { rect(ex, lx - 4, ly - 10, 9, 3, '#4ac87a'); rect(ex, lx - 3, ly - 7, 7, 1, '#fff2b0'); }
}
// Libros en un estante: de i0 a i1 (px de la cara), base en y, altura máx. h
function libros(f, i0, i1, y, h, r, dark = 0) {
  let i = i0;
  while (i < i1) {
    const w = 1 + (r() > 0.6 ? 1 : 0), hh = h - Math.floor(r() * 3);
    if (r() > 0.93 && i + 3 < i1) { rect(f, i, y - 2, 4, 2, shade(SPINES[Math.floor(r() * SPINES.length)], dark)); i += 4; continue; } // libro tumbado
    const c = shade(SPINES[Math.floor(r() * SPINES.length)], dark);
    rect(f, i, y - hh, w, hh, c); if (hh > 4 && r() > 0.5) rect(f, i, y - hh + 2, w, 1, shade(c, 0.35));
    i += w + (r() > 0.88 ? 1 : 0);
  }
}

// ================================================================ BIBLIOTECA
const BIB = {
  // Libro de la biblioteca olvidado (misión «Libros sin devolver»): tapa verde, cantos de papel y el tejuelo blanco.
  // p.alto: altura (px nativos) de la mesa o el asiento donde está; p.a: posición dentro de la casilla
  libroBib(o, p) {
    // de pie y un poco ladeado, con la tapa hacia el jugador: tapa de color, título dorado y tejuelo blanco con el sello
    const { x, P } = o, z = p.alto || 0, a = p.a ?? 0.25, c = p.color || '#2a6a3a';
    box(x, P, a, 0.55, a + 0.5, 0.68, z, z + 10, '#f4ecd4', shade(c, -0.2), shade(c, -0.35));
    face(o, a, a + 0.5, 0.68, z, z + 10, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, c); rect(f, 0, 0, 1, h, shade(c, -0.35)); rect(f, w - 1, 0, 1, h, shade(c, 0.25));
      rect(f, 2, 2, w - 3, 1, '#e8c860'); rect(f, 2, 4, w - 4, 1, '#e8c860');
      rect(f, 2, h - 4, w - 4, 3, '#f4f0e4'); rect(f, 3, h - 3, w - 6, 1, '#8a2a2a');
    });
  },
  // Latas de película en el suelo (secundaria «El rollo perdido», callejón): dos latas planas apiladas, la de arriba
  // con la tapa movida y una cinta roja con el número del rollo
  lataRollo(o, p) {
    const { x, P } = o, a = p.a ?? 0.2, M = '#8a9098';
    box(x, P, a, 0.35, a + 0.62, 0.85, 0, 3, shade(M, 0.15), M, shade(M, -0.3));
    box(x, P, a + 0.06, 0.3, a + 0.66, 0.8, 3, 6, shade(M, 0.25), shade(M, 0.05), shade(M, -0.25));
    top(o, a + 0.1, a + 0.7, 0.26, 0.74, 6.5, shade(M, 0.35));
    face(o, a + 0.06, a + 0.66, 0.8, 3, 6, (f, fe, w, h) => { rect(f, 3, 1, 5, 1, '#c8283c'); rect(f, w - 4, 1, 1, 1, '#f4ecd4'); });
    face(o, a, a + 0.62, 0.85, 0, 3, (f, fe, w, h) => { rect(f, 0, h - 1, w, 1, shade(M, -0.45)); });
  },
  // Mostrador de recepción de roble: v = end | lamp | radio | stamp | plain
  bibMostrador(o, p) {
    const { x, ex, P } = o;
    box(x, P, 0, 0.25, 1, 0.9, 0, 18, shade(OAK, 0.2), OAK, shade(OAK, -0.3));
    face(o, 0, 1, 0.9, 0, 18, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, OAK); rect(f, 0, 0, w, 2, OAK_HI); rect(f, 0, h - 2, w, 2, OAK_DK);
      rect(f, 2, 4, w - 4, h - 8, shade(OAK, 0.08)); rect(f, 2, 4, w - 4, 1, shade(OAK, 0.3)); rect(f, w - 3, 4, 1, h - 8, shade(OAK, -0.35));
      if (p.v === 'stamp') { rect(f, 4, 7, w - 8, 3, '#1a1010'); pixelText(f, 'IN', Math.round(w / 2) - 3, 11, GOLD); }
    });
    top(o, -0.03, 1.03, 0.22, 0.92, 18, '#4a5a3a');                         // tapete verde
    face(o, -0.03, 1.03, 0.92, 16, 18, (f, fe, w, h) => { rect(f, 0, 0, w, h, OAK_DK); rect(f, 0, 0, w, 1, OAK_HI); });
    if (p.v === 'lamp') {
      lampBanquero(o, 0.35, 0.5, 18, true);
      const [bx, by] = P(0.6, 0.6, 18); rect(x, bx, by - 3, 6, 3, '#e8e0c8'); rect(x, bx + 1, by - 4, 5, 1, '#d8d0b8'); rect(x, bx, by - 2, 6, 1, '#c8283c'); // libros devueltos
    }
    if (p.v === 'radio') {
      // radio de válvulas de baquelita (la de las 3:33)
      box(x, P, 0.15, 0.35, 0.85, 0.7, 18, 30, '#6a3a1a', '#5a2e14', '#3a1c0a');
      face(o, 0.15, 0.85, 0.7, 18, 30, (f, fe, w, h) => {
        rect(f, 0, 0, w, h, '#5a2e14'); rect(f, 0, 0, w, 1, '#8a5a30');
        for (let i = 1; i < 5; i++) rect(f, i, 2, 1, h - 4, (i & 1) ? '#3a1c0a' : '#c8a060');
        rect(f, 6, 3, 4, 4, '#2a2010'); rect(fe, 6, 3, 4, 4, '#ffb050'); rect(f, 7, 4, 1, 2, '#c82020');
        rect(f, 6, 8, 2, 2, '#c8a060'); rect(f, 9, 8, 2, 2, '#c8a060');
      });
      const [ax, ay] = P(0.8, 0.45, 30); for (let k = 0; k < 6; k++) rect(x, ax + Math.round(k * 0.6), ay - k, 1, 1, '#9aa0a8');
    }
    if (p.v === 'stamp') {
      // sellador de fechas y fichero de préstamos
      const [sx, sy] = P(0.25, 0.55, 18); rect(x, sx, sy - 4, 3, 4, '#2a2a30'); rect(x, sx - 1, sy - 5, 5, 1, '#c8283c'); rect(x, sx - 1, sy, 5, 1, '#1a1a1a');
      box(x, P, 0.5, 0.4, 0.9, 0.75, 18, 23, '#8a6a40', '#7a5a30', '#5a4020');
      for (let k = 0; k < 4; k++) { const [cx, cy] = P(0.55 + k * 0.08, 0.5, 26); rect(x, cx, cy, 1, 3, '#f4efe0'); }
    }
  },
  // Fichero de tarjetas: muchos cajoncitos con tirador de latón
  fichero(o, p) {
    const { x, P } = o;
    box(x, P, 0.08, 0.25, 0.92, 0.8, 0, 34, shade(OAK, 0.2), OAK, shade(OAK, -0.3));
    face(o, 0.08, 0.92, 0.8, 0, 34, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, OAK_DK);
      const r = rng(p.seed || 4);
      for (let j = 2; j < h - 6; j += 4) for (let i = 1; i + 3 < w; i += 4) {
        rect(f, i, j, 3, 3, shade(OAK, 0.05 + (r() - 0.5) * 0.08)); rect(f, i, j, 3, 1, shade(OAK, 0.25));
        rect(f, i + 1, j + 1, 1, 1, GOLD); if (r() > 0.92) rect(f, i, j - 1, 3, 1, '#f4efe0');   // cajón entreabierto
      }
      rect(f, 0, h - 5, w, 5, OAK); rect(f, 0, h - 5, w, 1, OAK_HI);
    });
    if (p.open) { box(x, P, 0.3, 0.8, 0.55, 1.1, 20, 23, '#8a6040', '#7a5232', '#5a3a22'); for (let k = 0; k < 4; k++) { const [a, b] = P(0.33 + k * 0.05, 0.95, 26); rect(x, a, b, 1, 3, '#f4efe0'); } }
  },
  // Estantería exenta de libros (alta), con cartel de sección
  estanteria(o, p) {
    const { x, P } = o; const z1 = p.h || 58;
    box(x, P, 0, 0.2, 1, 0.75, 0, z1, shade(OAK, 0.15), OAK, shade(OAK, -0.3));
    face(o, 0, 1, 0.75, 0, z1, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, OAK_DK); rect(f, 0, 0, w, 2, OAK_HI); rect(f, 0, 0, 1, h, OAK); rect(f, w - 1, 0, 1, h, shade(OAK, -0.2));
      const r = rng(p.seed || 7);
      for (let y = 12; y < h; y += 11) {
        libros(f, 1, w - 1, y, 9, r, p.dark || 0);
        rect(f, 0, y, w, 2, OAK); rect(f, 0, y, w, 1, OAK_HI);
      }
      if (p.label) { rect(f, 2, 3, w - 4, 6, '#f0e8d0'); centerText(f, p.label.slice(0, 3), w, 4, '#3a2414'); }
    });
    if (p.ladder) { const [lx, ly] = P(0.85, 0.95, 0); for (let k = 0; k < 2; k++) rect(o.x, lx + k * 4, ly - z1 + 2, 1, z1 - 2, '#8a6040'); for (let j = 6; j < z1; j += 7) rect(o.x, lx, ly - j, 5, 1, '#9a7050'); }
  },
  // Tramo de mesa larga de lectura (end: L | R), con lámpara verde, libros o periódicos
  mesaLectura(o, p) {
    const { x, P } = o; const c = '#7a5030';
    for (const a of (p.end === 'L' ? [0.1] : p.end === 'R' ? [0.9] : [])) for (const b of [0.25, 0.8]) { const [lx, ly] = P(a, b, 0); rect(x, lx - 1, ly - 18, 2, 18, shade(c, -0.35)); }
    poly(x, [P(p.end === 'L' ? 0.02 : -0.02, 0.15, 20), P(p.end === 'R' ? 0.98 : 1.02, 0.15, 20), P(p.end === 'R' ? 0.98 : 1.02, 0.9, 20), P(p.end === 'L' ? 0.02 : -0.02, 0.9, 20)], shade(c, 0.12));
    face(o, p.end === 'L' ? 0.02 : 0, p.end === 'R' ? 0.98 : 1, 0.9, 17, 20, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 1, shade(c, 0.3)); rect(f, 0, h - 1, w, 1, shade(c, -0.35)); });
    face(o, 0.05, 0.95, 0.85, 12, 17, (f, fe, w, h) => rect(f, 0, 0, w, h, shade(c, -0.45)));
    if (p.lamp) lampBanquero(o, 0.5, 0.45, 20, true);
    const r = rng(p.seed || 3);
    if (p.libros) for (let k = 0; k < 2; k++) { const [bx, by] = P(0.15 + k * 0.45 + r() * 0.1, 0.65, 20); const col = SPINES[Math.floor(r() * SPINES.length)]; rect(x, bx, by - 2, 6, 2, col); rect(x, bx, by - 3, 6, 1, '#f4efe0'); if (r() > 0.5) rect(x, bx + 1, by - 4, 5, 1, shade(col, 0.3)); }
    if (p.periodico) { const [nx, ny] = P(0.1, 0.65, 20); rect(x, nx, ny - 1, 10, 2, '#e8e2d0'); rect(x, nx + 1, ny - 1, 4, 1, '#3a3a3a'); rect(x, nx + 6, ny, 3, 1, '#8a8a8a'); }
  },
  // Silla de madera (dir N: la vemos por detrás; S: de frente)
  sillaBib(o, p) {
    const { x, P } = o; const c = '#7a4a2a';
    for (const [a, b] of [[0.3, 0.4], [0.7, 0.4], [0.3, 0.75], [0.7, 0.75]]) { const [lx, ly] = P(a, b, 0); rect(x, lx, ly - 11, 1, 11, shade(c, -0.3)); }
    top(o, 0.25, 0.75, 0.35, 0.8, 11, shade(c, 0.15));
    face(o, 0.25, 0.75, 0.8, 9, 11, (f, fe, w, h) => rect(f, 0, 0, w, h, c));
    const bb = p.dir === 'S' ? 0.35 : 0.8;
    face(o, 0.25, 0.75, bb, 11, 26, (f, fe, w, h) => { rect(f, 0, 0, 1, h, shade(c, -0.2)); rect(f, w - 1, 0, 1, h, shade(c, -0.2)); rect(f, 0, 0, w, 3, c); rect(f, 0, 0, w, 1, shade(c, 0.3)); rect(f, 2, 6, w - 4, 1, c); rect(f, 2, 9, w - 4, 1, c); });
  },
  // Lector de microfichas sobre mesita: pantalla que brilla
  microlector(o, p) {
    const { x, ex, P } = o; const c = '#c8bca0';
    for (const a of [0.12, 0.88]) for (const b of [0.3, 0.85]) { const [lx, ly] = P(a, b, 0); rect(x, lx, ly - 18, 1, 18, '#5a5a62'); }
    top(o, 0.05, 0.95, 0.2, 0.9, 18, '#8a8a7a'); face(o, 0.05, 0.95, 0.9, 16, 18, (f, fe, w, h) => rect(f, 0, 0, w, h, '#5a5a52'));
    box(x, P, 0.15, 0.35, 0.85, 0.75, 18, 26, shade(c, 0.12), c, shade(c, -0.3));    // base
    box(x, P, 0.2, 0.3, 0.8, 0.55, 26, 46, shade(c, 0.12), c, shade(c, -0.3));       // cabeza
    face(o, 0.25, 0.75, 0.56, 29, 44, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#2a2a28');
      if (p.on !== false) {
        rect(fe, 1, 1, w - 2, h - 2, '#d8e8d0');
        for (let j = 3; j < h - 2; j += 2) for (let i = 2; i < w - 2; i++) if (hash2(i, j, p.seed || 5) > 0.4) rect(fe, i, j, 1, 1, '#6a7a6a');
        rect(fe, 2, 2, w - 4, 1, '#3a4a3a');                                            // titular
        if (p.hueco) { rect(fe, 1, 1, w - 2, h - 2, '#0a0a0a'); rect(fe, 3, Math.floor(h / 2), w - 6, 1, '#2a2a2a'); } // fotograma que falta
      } else rect(f, 1, 1, w - 2, h - 2, '#3a4040');
    });
    const [kx, ky] = P(0.82, 0.6, 22); rect(x, kx, ky, 2, 2, '#3a3a3a'); rect(x, kx + 2, ky, 1, 1, '#c8283c');
  },
  // Archivador metálico de microfichas por años
  cajonMicro(o, p) {
    const { x, P } = o; const c = '#8a9098';
    box(x, P, 0.1, 0.25, 0.9, 0.8, 0, 40, shade(c, 0.15), c, shade(c, -0.3));
    face(o, 0.1, 0.9, 0.8, 0, 40, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(c, -0.15));
      const years = p.years || ['11', '30', '50', '70'];
      for (let k = 0; k < 4; k++) {
        const y = 1 + k * 10; rect(f, 1, y, w - 2, 9, c); rect(f, 1, y, w - 2, 1, shade(c, 0.3));
        rect(f, 2, y + 2, w - 4, 4, '#f0ead8'); centerText(f, years[k], w, y + 2, '#2a2a2a');
        rect(f, Math.floor(w / 2) - 2, y + 7, 4, 1, '#3a3a40');
      }
    });
  },
  // Revistero de periódicos colgados de palos
  periodiquero(o) {
    const { x, P } = o; const c = '#6a4428';
    for (const a of [0.1, 0.9]) { const [lx, ly] = P(a, 0.55, 0); rect(x, lx - 1, ly - 40, 2, 40, shade(c, -0.25)); }
    const [bx, by] = P(0.5, 0.6, 0); rect(x, bx - 8, by - 2, 16, 2, OAK_DK);
    const r = rng(17);
    for (let k = 0; k < 3; k++) {
      face(o, 0.1, 0.9, 0.5 + k * 0.08, 18 - k * 0, 38 - k * 5, (f, fe, w, h) => {
        rect(f, 0, 0, w, 1, '#3a2414');
        rect(f, 1, 1, w - 2, h - 1, k === 1 ? '#ece4cc' : '#e0d8c0'); rect(f, w - 2, 1, 1, h - 1, '#b8b098');
        if (k === 0) { rect(f, 2, 2, w - 4, 3, '#1a1a1a'); rect(f, 2, 6, w - 4, 1, '#1a1a1a'); } // cabecera del periódico (no cabe el nombre)
        for (let j = 9; j < h - 1; j += 2) for (let i = 2; i < w - 3; i += 1) if (r() > 0.35) rect(f, i, j, 1, 1, '#8a8678');
        if (k === 2) { rect(f, 3, 3, 6, 5, '#5a5a5a'); }
      });
    }
  },
  // Globo terráqueo en pie
  globo(o) {
    const { x, P } = o; const [cx, cy] = P(0.5, 0.55, 0);
    rect(x, cx - 4, cy - 1, 8, 1, OAK_DK); rect(x, cx - 3, cy - 2, 6, 1, OAK);
    rect(x, cx, cy - 20, 1, 18, OAK); rect(x, cx - 1, cy - 9, 3, 1, OAK_HI);
    for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = i * i + j * j; if (d <= 36) { const land = hash2(i + 9, j + 9, 31) > 0.55; rect(x, cx + i, cy - 27 + j, 1, 1, d > 28 ? '#2a4a6a' : land ? (i < 0 ? '#c8b070' : '#a89050') : (i < 0 ? '#5a8ab8' : '#3a6a98')); } }
    for (let j = -7; j <= 7; j++) { const a = Math.round(Math.sqrt(Math.max(0, 49 - j * j)) * 0.15); rect(x, cx + 6 + a, cy - 27 + j, 1, 1, GOLD_DK); }
  },
  // Carrito de libros devueltos
  carroLibros(o) {
    const { x, P } = o; const c = '#6a4428';
    for (const a of [0.15, 0.85]) { const [wx, wy] = P(a, 0.8, 0); rect(x, wx - 1, wy - 2, 3, 2, '#1a1a1a'); }
    for (const a of [0.12, 0.88]) { const [lx, ly] = P(a, 0.7, 2); rect(x, lx, ly - 26, 1, 26, shade(c, -0.3)); }
    const r = rng(23);
    for (const z of [4, 15, 26]) {
      top(o, 0.08, 0.92, 0.35, 0.75, z, shade(c, 0.15));
      face(o, 0.08, 0.92, 0.75, z - 2, z, (f, fe, w, h) => rect(f, 0, 0, w, h, c));
      if (z < 26) face(o, 0.1, 0.9, 0.6, z, z + 9, (f, fe, w, h) => libros(f, 0, w, h, 9, r));
    }
  },
};

// Pared del fondo de la biblioteca (W en px = 16 × tiles, H en px)
export function paintBibBack(x, ex, W, H) {
  // yeso crema arriba, friso de roble abajo
  rect(x, 0, 0, W, H, '#d8ccac');
  for (let j = 0; j < H; j += 2) for (let i = (j % 4 ? 2 : 0); i < W; i += 4) if (hash2(i, j, 3) > 0.6) rect(x, i, j, 1, 1, '#d0c4a2');
  rect(x, 0, 0, W, 5, '#efe6cc'); rect(x, 0, 5, W, 1, '#b8ac88'); for (let i = 0; i < W; i += 6) rect(x, i, 2, 3, 2, '#d8ccac'); // cornisa con dentículos
  const zb = H - 24;
  rect(x, 0, zb, W, 24, OAK); rect(x, 0, zb - 1, W, 2, OAK_DK); rect(x, 0, zb, W, 1, OAK_HI);
  for (let i = 0; i < W; i += 16) { rect(x, i + 2, zb + 4, 12, 15, shade(OAK, 0.08)); rect(x, i + 2, zb + 4, 12, 1, OAK_HI); rect(x, i + 13, zb + 4, 1, 15, OAK_DK); }
  rect(x, 0, H - 3, W, 3, '#2a1a10');
  // estanterías empotradas a lo largo del fondo (x 0..6 y 8..11): libros hasta casi el techo
  const shelves = (x0, x1, seed) => {
    rect(x, x0 - 2, 8, x1 - x0 + 4, zb - 8, OAK_DK); rect(x, x0 - 2, 8, x1 - x0 + 4, 2, OAK_HI);
    const r = rng(seed);
    for (let y = 20; y < zb; y += 11) { libros(x, x0, x1, y, 9, r, -0.08); rect(x, x0 - 2, y, x1 - x0 + 4, 2, OAK); rect(x, x0 - 2, y, x1 - x0 + 4, 1, OAK_HI); }
    for (let k = x0 - 2; k <= x1 + 1; k += Math.round((x1 - x0) / 3)) rect(x, k, 8, 2, zb - 8, OAK);
  };
  shelves(4, 92, 11); shelves(132, 172, 12);
  // ventanal arqueado (x 6..8): ver ventanas en la escena
  const win = (u, w) => {
    const v0 = 10, h = 40;
    rect(x, u - 3, v0 - 3, w + 6, h + 8, '#efe6cc'); rect(x, u - 2, v0 + h + 3, w + 4, 2, '#b8ac88');
    for (let j = 0; j < h; j++) { const t = j < w / 2 ? Math.sqrt(Math.max(0, (w / 2) ** 2 - (w / 2 - j) ** 2)) : w / 2; rect(x, u + w / 2 - t, v0 + j, t * 2, 1, '#3a4a5a'); }
    rect(x, u + w / 2, v0, 1, h, '#efe6cc'); rect(x, u, v0 + 18, w, 1, '#efe6cc'); rect(x, u, v0 + 30, w, 1, '#efe6cc');
  };
  win(100, 24);
  // puerta del archivo (x 11..12.5) con letrero: escalera que baja
  const dx = 180;
  rect(x, dx - 2, zb - 38, 22, 40, OAK_DK); rect(x, dx, zb - 36, 18, 38, '#4a2e1a');
  rect(x, dx + 2, zb - 34, 14, 14, '#5a3a22'); rect(x, dx + 2, zb - 18, 14, 16, '#5a3a22'); rect(x, dx + 14, zb - 14, 2, 2, GOLD);
  rect(x, dx - 7, zb - 47, 32, 8, '#1a1a1a'); pixelText(x, 'ARCHIVO', dx - 5, zb - 46, GOLD_HI); pixelText(ex, 'ARCHIVO', dx - 5, zb - 46, '#a89048');
  rect(x, dx - 6, zb - 31, 30, 7, '#f0e8d0'); rect(x, dx - 6, zb - 31, 30, 1, '#c8b898'); pixelText(x, 'PRIVADO', dx - 4, zb - 30, '#8a1a1a');
  // retrato de Elias Dalton con una mancha de humedad justo en la cara
  const px0 = 206, py0 = 12;
  rect(x, px0 - 2, py0 - 2, 22, 28, GOLD_DK); rect(x, px0 - 1, py0 - 1, 20, 26, GOLD); rect(x, px0, py0, 18, 24, '#3a3428');
  rect(x, px0 + 4, py0 + 14, 10, 10, '#1a1a20'); rect(x, px0 + 8, py0 + 14, 2, 4, '#e8e0d0'); // traje y camisa
  rect(x, px0 + 6, py0 + 2, 6, 3, '#2a221a'); rect(x, px0 + 6, py0 + 5, 6, 8, '#c8a888'); rect(x, px0 + 5, py0 + 7, 1, 3, '#b89878'); rect(x, px0 + 12, py0 + 7, 1, 3, '#b89878'); // pelo, cara y orejas…
  // …tapada por una mancha de humedad: borde oscuro con cerco claro y un goterón que baja por el traje
  for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) {
    const d = (i - 5.5) ** 2 / 30 + (j - 5.5) ** 2 / 34 + (hash2(i, j, 9) - 0.5) * 0.25;
    if (d < 0.62) rect(x, px0 + 3 + i, py0 + 1 + j, 1, 1, d > 0.42 ? '#5a5040' : mixHex('#7a7258', '#8a8264', hash2(i, j, 4)));
    else if (d < 0.8) rect(x, px0 + 3 + i, py0 + 1 + j, 1, 1, '#b8ac88');
  }
  rect(x, px0 + 9, py0 + 13, 1, 6, '#5a5040'); rect(x, px0 + 9, py0 + 19, 1, 1, '#7a7258');
  rect(x, px0 - 5, py0 + 27, 28, 7, '#1a1a1a'); pixelText(x, 'DALTON', px0 - 3, py0 + 28, GOLD_HI);
  // reloj de pared y cartel de SILENCIO
  for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = i * i + j * j; if (d <= 25) rect(x, 240 + i, 20 + j, 1, 1, d > 17 ? OAK_DK : '#f4efe0'); }
  rect(x, 240, 16, 1, 4, '#222'); rect(x, 240, 20, 3, 1, '#222');
  rect(x, 228, 32, 32, 8, '#f0e8d0'); rect(x, 228, 32, 32, 1, '#8a1a1a'); pixelText(x, 'SILENCE', 229, 34, '#8a1a1a');
  // hemeroteca (x 16..20): letrero, primera plana enmarcada y mapa del pueblo viejo
  rect(x, 266, 8, 52, 8, '#1a1a1a'); pixelText(x, 'HEMEROTECA', 270, 9, GOLD_HI); pixelText(ex, 'HEMEROTECA', 270, 9, '#a89048');
  const fp = (X, Y) => {
    rect(x, X - 1, Y - 1, 32, 30, '#1a1a1a'); rect(x, X, Y, 30, 28, '#ece4cc');
    pixelText(x, 'COURIER', X + 1, Y + 1, '#1a1a1a'); rect(x, X + 1, Y + 7, 28, 1, '#1a1a1a');
    rect(x, X + 2, Y + 9, 26, 3, '#3a3a3a'); rect(x, X + 2, Y + 14, 9, 8, '#7a7a70');               // titular y foto (la presa)
    rect(x, X + 3, Y + 18, 7, 1, '#4a4a48'); for (let k = 0; k < 3; k++) rect(x, X + 4 + k * 2, Y + 19, 1, 3, '#4a4a48');
    for (let j = Y + 14; j < Y + 26; j += 2) rect(x, X + 13, j, 15, 1, '#9a968a');
  };
  fp(271, 18);
  // mapa grande del pueblo viejo (el que se hundió)
  const mx = 303, my = 18, mw = 15, mh = 26;
  rect(x, mx - 1, my - 1, mw + 2, mh + 2, OAK_DK); rect(x, mx, my, mw, mh, '#d8c898');
  for (let j = 0; j < mh; j++) { const rv = Math.round(10 + Math.sin(j / 4) * 4); rect(x, mx + rv, my + j, 2, 1, '#5a8ab8'); }
  const r = rng(51); for (let k = 0; k < 14; k++) rect(x, mx + 2 + Math.floor(r() * (mw - 4)), my + 3 + Math.floor(r() * (mh - 8)), 2, 2, '#8a5a3a');
  rect(x, mx + 6, my + 8, 1, 3, '#3a2414'); rect(x, mx + 5, my + 9, 3, 1, '#3a2414');   // la iglesia
  rect(x, mx, my + mh - 5, mw, 5, '#c8b888'); pixelText(x, '1890', mx, my + mh - 5, '#5a3a22');
}

// ================================================================ OFICINA DEL SHERIFF
const COM = {
  // Mostrador alto de recepción con mampara: v = win | solid | end | gate
  comMostrador(o, p) {
    const { x, ex, P } = o; const c = '#5a5a4a';
    if (p.v === 'gate') {
      // portezuela batiente de media altura (cerrada)
      for (const a of [0.05, 0.95]) { const [lx, ly] = P(a, 0.6, 0); rect(x, lx - 1, ly - 20, 2, 20, OAK_DK); }
      face(o, 0.08, 0.92, 0.6, 4, 18, (f, fe, w, h) => { rect(f, 0, 0, w, h, OAK); rect(f, 0, 0, w, 2, OAK_HI); for (let i = 2; i < w - 1; i += 3) rect(f, i, 3, 1, h - 5, OAK_DK); rect(f, w - 3, 7, 2, 2, GOLD); });
      return;
    }
    box(x, P, 0, 0.3, 1, 0.9, 0, 22, shade(c, 0.15), c, shade(c, -0.3));
    face(o, 0, 1, 0.9, 0, 22, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#6a5a48'); for (let i = 0; i < w; i += 4) rect(f, i, 2, 1, h - 4, '#5a4a3a'); // panelado de formica imitación madera
      rect(f, 0, 0, w, 2, '#8a7a60'); rect(f, 0, h - 2, w, 2, '#2a2420');
    });
    top(o, -0.03, 1.03, 0.25, 0.95, 22, '#b8b0a0');
    face(o, -0.03, 1.03, 0.95, 20, 22, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#8a8478'); rect(f, 0, 0, w, 1, '#d8d0c0'); });
    if (p.v === 'end') return;
    // mampara de cristal con marco de aluminio
    face(o, 0, 1, 0.45, 22, 52, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#a8acb0'); rect(f, 0, 0, w, 1, '#e0e4e8');
      if (p.v === 'win') {
        f.clearRect(1, 1, w - 2, h - 1);                                   // cristal limpio: se ve a quien atiende
        rect(f, 0, 0, 1, h, '#a8acb0'); rect(f, w - 1, 0, 1, h, '#8a8e94');
        rect(f, 2, 3, 1, 5, '#e8f0f4'); rect(f, 3, 9, 1, 3, '#e8f0f4');    // brillos
        rect(f, 1, h - 4, w - 2, 1, '#a8acb0'); rect(f, 3, h - 3, w - 6, 3, '#4a4a50');   // pasaplatos
      } else {
        rect(f, 1, 2, w - 2, h - 2, '#b4c4cc'); for (let j = 3; j < h; j += 2) for (let i = 1 + (j % 4 ? 1 : 0); i < w - 1; i += 3) rect(f, i, j, 1, 1, '#c8d6dc');
        rect(f, 2, 3, 1, h - 6, '#e0eaee');
      }
      if (p.label) { rect(f, 1, 5, w - 2, 7, '#1a2a4a'); centerText(f, p.label, w, 6, '#f0e8c8'); }
    });
    if (p.bell) { const [bx, by] = P(0.5, 0.7, 22); rect(x, bx - 2, by - 2, 5, 2, '#c8ccd4'); rect(x, bx, by - 3, 1, 1, '#f4f4f4'); }
    if (p.libro) { const [bx, by] = P(0.25, 0.7, 22); rect(x, bx, by - 1, 9, 2, '#2a3a5a'); rect(x, bx + 1, by - 2, 7, 1, '#f4efe0'); const [qx, qy] = P(0.8, 0.7, 22); rect(x, qx, qy - 1, 1, 1, '#1a1a1a'); rect(x, qx - 2, qy - 4, 3, 1, '#1a1a1a'); }
  },
  // Barandilla de madera de media altura (separa el vestíbulo de las mesas)
  barandilla(o, p) {
    const { x, P } = o;
    const posts = p.end === 'L' ? [0.06] : p.end === 'R' ? [0.94] : [];
    for (const a of posts) { const [lx, ly] = P(a, 0.6, 0); rect(x, lx - 1, ly - 22, 3, 22, OAK_DK); rect(x, lx - 1, ly - 24, 3, 2, OAK_HI); }
    face(o, 0, 1, 0.6, 2, 4, (f, fe, w, h) => rect(f, 0, 0, w, h, OAK_DK));
    face(o, 0, 1, 0.6, 4, 18, (f, fe, w, h) => { for (let i = 1; i < w; i += 3) { rect(f, i, 0, 1, h, OAK); rect(f, i + 1, 0, 1, h, OAK_DK); } });
    top(o, -0.02, 1.02, 0.5, 0.7, 20, OAK_HI); face(o, -0.02, 1.02, 0.7, 17, 20, (f, fe, w, h) => { rect(f, 0, 0, w, h, OAK); rect(f, 0, 0, w, 1, OAK_HI); });
  },
  // Escritorio metálico de policía: v = type | phone | papers; name = placa
  escritorioPoli(o, p) {
    const { x, ex, P } = o; const c = '#7a8070';
    box(x, P, 0.02, 0.2, 0.98, 0.85, 0, 18, shade(c, 0.12), c, shade(c, -0.3));
    face(o, 0.02, 0.98, 0.85, 0, 18, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 1, shade(c, 0.3));
      rect(f, 1, 2, 6, h - 3, shade(c, 0.06)); for (let k = 0; k < 3; k++) { rect(f, 1, 2 + k * 5, 6, 1, shade(c, -0.25)); rect(f, 3, 4 + k * 5, 2, 1, '#2a2a2a'); }
      rect(f, 8, 2, w - 9, 3, shade(c, 0.06)); rect(f, 8, h - 1, w - 9, 1, '#2a2a2a');
    });
    top(o, -0.02, 1.02, 0.15, 0.9, 18, '#4a5a4a');                // tapa de linóleo verde
    const r = rng(p.seed || 3);
    if (p.v === 'type') {
      box(x, P, 0.25, 0.35, 0.75, 0.7, 18, 23, '#3a3a40', '#2a2a30', '#1a1a20');
      const [tx, ty] = P(0.32, 0.5, 23); rect(x, tx, ty - 4, 8, 4, '#f4f0e6'); rect(x, tx + 1, ty - 3, 6, 1, '#8a8a8a');   // folio en el rodillo
      for (let k = 0; k < 4; k++) { const [kx, ky] = P(0.3 + k * 0.12, 0.68, 22); rect(x, kx, ky, 1, 1, '#c8ccd4'); }
    }
    if (p.v === 'phone') {
      const [px2, py2] = P(0.25, 0.55, 18); rect(x, px2, py2 - 3, 6, 3, '#1a1a1a'); rect(x, px2 - 1, py2 - 5, 8, 2, '#2a2a2a'); rect(x, px2 + 2, py2 - 2, 2, 1, '#9a9a9a');
    }
    // papeles, taza de café y carpetas
    const [qx, qy] = P(0.6 + r() * 0.15, 0.6, 18); rect(x, qx, qy - 2, 7, 2, '#e8e2d0'); rect(x, qx + 1, qy - 3, 6, 1, '#f4efe0'); rect(x, qx + 2, qy - 4, 5, 1, '#d8c8a0');
    const [mx, my] = P(0.88, 0.75, 18); rect(x, mx, my - 3, 2, 3, '#f4f4f4'); rect(x, mx + 2, my - 2, 1, 1, '#f4f4f4'); rect(x, mx, my - 3, 2, 1, '#3a2010');
    if (p.donut) { const [dx, dy] = P(0.12, 0.75, 18); rect(x, dx, dy - 1, 4, 1, '#c87a3a'); rect(x, dx, dy - 2, 4, 1, '#e86a9a'); rect(x, dx + 1, dy - 2, 2, 1, '#2a1a10'); }
    if (p.name) {
      face(o, 0.3, 0.8, 0.88, 18, 22, (f, fe, w, h) => { rect(f, 0, 0, w, h, OAK); rect(f, 0, 0, w, 1, OAK_HI); rect(f, 1, 1, w - 2, h - 1, GOLD_DK); });
    }
  },
  // Silla de oficina giratoria
  sillaOfi(o, p) {
    const { x, P } = o; const c = '#3a3a3a';
    const [cx, cy] = P(0.5, 0.55, 0); for (let k = -1; k <= 1; k++) rect(x, cx - 4 + k * 3, cy - 1 + Math.abs(k), 2, 1, '#1a1a1a');
    rect(x, cx, cy - 10, 1, 9, '#6a6a6a');
    top(o, 0.25, 0.75, 0.35, 0.8, 12, '#5a3a2a'); face(o, 0.25, 0.75, 0.8, 9, 12, (f, fe, w, h) => rect(f, 0, 0, w, h, '#4a2e20'));
    const bb = p.dir === 'S' ? 0.35 : 0.8;
    face(o, 0.28, 0.72, bb, 12, 26, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#4a2e20'); rect(f, 0, 0, w, 1, '#6a4a3a'); rect(f, 1, 2, w - 2, h - 5, '#5a3a2a'); rect(f, Math.floor(w / 2), h - 3, 1, 3, c); });
  },
  // Archivador metálico de cuatro cajones
  archivador(o, p) {
    const { x, P } = o; const c = p.color || '#7a8a7a';
    box(x, P, 0.15, 0.25, 0.85, 0.8, 0, 42, shade(c, 0.15), c, shade(c, -0.3));
    face(o, 0.15, 0.85, 0.8, 0, 42, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(c, -0.15));
      for (let k = 0; k < 4; k++) { const y = 1 + k * 10; rect(f, 1, y, w - 2, 9, c); rect(f, 1, y, w - 2, 1, shade(c, 0.3)); rect(f, 3, y + 2, 5, 2, '#f0ead8'); rect(f, Math.floor(w / 2) - 2, y + 6, 4, 1, '#2a2a2a'); }
      if (p.open) { rect(f, 1, 11, w - 2, 9, '#2a2a2a'); for (let i = 2; i < w - 2; i += 2) rect(f, i, 12, 1, 4, '#d8c890'); }
    });
    if (p.plant) { const [px2, py2] = P(0.5, 0.5, 42); rect(x, px2 - 2, py2 - 4, 5, 4, '#a85a3a'); for (let k = 0; k < 5; k++) rect(x, px2 - 3 + k * 2, py2 - 8 + (k % 2) * 2, 1, 4, '#4a8a3a'); }
    if (p.tele) { box(x, P, 0.2, 0.3, 0.8, 0.75, 42, 54, '#3a3a40', '#2a2a30', '#1a1a20'); face(o, 0.27, 0.73, 0.76, 44, 52, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#2a3a3a'); rect(fe, 0, 0, w, h, '#7a9ab0'); for (let j = 1; j < h; j += 2) rect(fe, 0, j, w, 1, '#4a6a80'); }); }
  },
  // Cafetera de filtro sobre mesita
  cafetera(o) {
    const { x, ex, P } = o;
    for (const a of [0.15, 0.85]) { const [lx, ly] = P(a, 0.75, 0); rect(x, lx, ly - 20, 1, 20, '#5a5a5a'); }
    top(o, 0.08, 0.92, 0.25, 0.85, 20, '#a8a090'); face(o, 0.08, 0.92, 0.85, 18, 20, (f, fe, w, h) => rect(f, 0, 0, w, h, '#6a6458'));
    box(x, P, 0.3, 0.35, 0.7, 0.65, 20, 38, '#3a3a3a', '#2a2a2a', '#1a1a1a');
    face(o, 0.33, 0.67, 0.66, 21, 28, (f, fe, w, h) => { rect(f, 0, 0, w, h, 'rgba(120,80,40,0.5)'); rect(f, 1, 3, w - 2, h - 3, '#3a1a08'); rect(f, 0, 0, 1, h, '#c8ccd4'); });
    const [lx, ly] = P(0.62, 0.66, 32); rect(x, lx, ly, 1, 1, '#c82020'); rect(ex, lx, ly, 1, 1, '#ff4040');
    for (let k = 0; k < 3; k++) { const [mx, my] = P(0.12 + k * 0.08, 0.7, 20); rect(x, mx, my - 3, 2, 3, ['#f4f4f4', '#c8283c', '#2a4a8a'][k]); }
    const [sx, sy] = P(0.8, 0.5, 20); rect(x, sx, sy - 4, 3, 4, '#d8c8a0'); pixelText(x, 'S', sx, sy - 9, '#3a3a3a');
  },
  // Consola de radio de la centralita, con micro de pie
  centralita(o, p) {
    const { x, ex, P } = o; const c = '#6a6a62';
    box(x, P, 0.02, 0.2, 0.98, 0.85, 0, 18, shade(c, 0.12), c, shade(c, -0.3));
    face(o, 0.02, 0.98, 0.85, 0, 18, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 1, shade(c, 0.3)); rect(f, 2, 3, w - 4, h - 6, shade(c, -0.12)); });
    top(o, -0.02, 1.02, 0.15, 0.9, 18, '#4a4a44');
    box(x, P, 0.08, 0.2, 0.92, 0.5, 18, 36, '#4a4a48', '#3a3a38', '#2a2a28');
    face(o, 0.08, 0.92, 0.5, 18, 36, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#3a3a38'); rect(f, 0, 0, w, 1, '#6a6a62');
      rect(f, 1, 2, w - 2, 5, '#1a1a18'); rect(fe, 1, 2, w - 2, 5, '#7ad07a');               // dial verde
      for (let i = 2; i < w - 2; i += 2) rect(fe, i, 3, 1, 2, '#2a6a2a'); rect(fe, 5 + ((p.seed || 0) % 4), 2, 1, 5, '#e84030');
      for (let k = 0; k < 4; k++) { rect(f, 2 + k * 3, 9, 2, 2, '#c8ccd4'); rect(f, 2 + k * 3, 12, 2, 1, '#1a1a18'); }
      rect(f, 1, 14, 2, 2, '#c82020'); rect(fe, 1, 14, 2, 2, '#ff3030'); rect(f, 4, 14, 2, 2, '#e8c020'); rect(fe, 4, 14, 2, 2, '#ffe040');
      pixelText(f, 'CH9', w - 12, 12, '#c8ccd4');
    });
    const [mx, my] = P(0.35, 0.7, 18); rect(x, mx - 2, my - 1, 5, 1, '#1a1a1a'); rect(x, mx, my - 9, 1, 8, '#9aa0a8'); rect(x, mx - 1, my - 13, 3, 4, '#2a2a2a'); rect(x, mx - 1, my - 13, 3, 1, '#5a5a5a');
  },
  // Banco de espera: fila de sillas de plástico naranja (end L/R)
  bancoEspera(o, p) {
    const { x, P } = o; const c = '#d8782a';
    for (const a of [0.15, 0.85]) { const [lx, ly] = P(a, 0.7, 0); rect(x, lx, ly - 10, 1, 10, '#8a8e98'); }
    const [bx, by] = P(0, 0.6, 9); rect(x, bx, by, 16, 1, '#6a6e78');
    for (const a0 of [0.04, 0.52]) {
      top(o, a0, a0 + 0.44, 0.35, 0.8, 11, shade(c, 0.15)); face(o, a0, a0 + 0.44, 0.8, 9, 11, (f, fe, w, h) => rect(f, 0, 0, w, h, shade(c, -0.1)));
      face(o, a0, a0 + 0.44, 0.35, 11, 22, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 1, shade(c, 0.3)); rect(f, 0, h - 1, w, 1, shade(c, -0.3)); });
    }
    if (p.revista) { const [rx, ry] = P(0.6, 0.6, 11); rect(x, rx, ry - 1, 5, 1, '#e8d040'); rect(x, rx + 1, ry - 1, 2, 1, '#c8283c'); }
  },
  // Fuente de agua con garrafa
  bebedero(o) {
    const { x, P } = o;
    box(x, P, 0.3, 0.35, 0.7, 0.7, 0, 26, '#e0e0dc', '#c8c8c0', '#9a9a92');
    face(o, 0.3, 0.7, 0.71, 14, 20, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#5a5a5a'); rect(f, 1, 1, 2, 2, '#3a6ab0'); rect(f, w - 3, 1, 2, 2, '#c82020'); });
    const [gx, gy] = P(0.5, 0.52, 26);
    for (let j = 0; j < 16; j++) { const ww = j < 3 ? 2 : j < 5 ? 4 : 7; rect(x, gx - Math.floor(ww / 2), gy - j - 1, ww, 1, j > 10 ? 'rgba(150,200,230,0.6)' : 'rgba(110,170,220,0.85)'); }
    rect(x, gx - 2, gy - 12, 1, 8, 'rgba(255,255,255,0.6)');
    const [cx, cy] = P(0.75, 0.5, 18); rect(x, cx, cy - 6, 2, 6, '#f4f4f4'); rect(x, cx, cy - 7, 2, 1, '#d8d8d8');
  },
  // Máquina de chocolatinas con frontal iluminado
  maquinaChoc(o) {
    const { x, ex, P } = o; const c = '#8a1a1a';
    box(x, P, 0.08, 0.2, 0.92, 0.8, 0, 60, shade(c, 0.15), c, shade(c, -0.35));
    face(o, 0.08, 0.92, 0.8, 0, 60, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 6, '#1a1a1a'); centerText(f, 'YUM', w, 1, '#ffd040'); centerText(fe, 'YUM', w, 1, '#ffe060');
      rect(f, 1, 8, w - 5, 36, '#1a1a20'); rect(fe, 1, 8, w - 5, 36, 'rgba(255,240,200,0.18)');
      const cols = ['#e8c020', '#c82020', '#3a6ab0', '#e86a20', '#8a4a2a', '#2a8a4a'];
      for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) { rect(f, 2 + i * 3, 10 + j * 7, 2, 4, cols[(i + j * 2) % cols.length]); rect(f, 2 + i * 3, 14 + j * 7, 2, 1, '#9aa0a8'); }
      rect(f, w - 3, 10, 2, 14, '#3a3a3a'); for (let k = 0; k < 4; k++) rect(f, w - 3, 11 + k * 3, 1, 1, '#c8ccd4');
      rect(f, 1, 47, w - 2, 7, '#0a0a0a'); rect(f, 2, 50, w - 4, 1, '#3a3a3a');
    });
  },
  // Corcho con carteles (objeto exento sobre caballete)
  pizarraCasos(o) {
    const { x, P } = o;
    for (const a of [0.12, 0.88]) { const [lx, ly] = P(a, 0.6, 0); rect(x, lx, ly - 44, 1, 44, '#5a5a5a'); }
    face(o, 0.02, 0.98, 0.55, 18, 46, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#8a8a8a'); rect(f, 1, 1, w - 2, h - 2, '#f0f0ea');
      rect(f, 2, 2, 5, 6, '#c8b8a0'); rect(f, 9, 3, 5, 5, '#c8b8a0');           // fotos
      rect(f, 3, 10, 9, 1, '#c82020'); rect(f, 5, 12, 6, 1, '#2a2a6a');
      for (let k = 0; k < 6; k++) rect(f, 2 + k * 2, 16 + (k % 3), 1, 1, '#2a2a2a');
      for (let k = 0; k < 8; k++) rect(f, 3 + k, 22 - Math.round(Math.sin(k) * 2), 1, 1, '#c82020');  // flecha
    });
  },
};

// Pared del fondo de la Oficina del Sheriff
export function paintComBack(x, ex, W, H) {
  // pintura institucional azul grisácea y friso verde oscuro
  rect(x, 0, 0, W, H, '#a8b4b8');
  for (let j = 0; j < H; j += 3) for (let i = (j % 6 ? 3 : 0); i < W; i += 6) if (hash2(i, j, 7) > 0.5) rect(x, i, j, 1, 1, '#a0acb0');
  rect(x, 0, 0, W, 3, '#d8dcdc'); rect(x, 0, 3, W, 1, '#8a9498');
  const zb = H - 22;
  rect(x, 0, zb, W, 22, '#3a5048'); rect(x, 0, zb - 1, W, 2, '#26342e'); rect(x, 0, zb, W, 1, '#5a7068');
  rect(x, 0, H - 3, W, 3, '#1a1a1a');
  // emblema del sheriff (estrella) y letrero
  const sx = 40, sy = 18;
  for (let k = 0; k < 5; k++) { const ang = -Math.PI / 2 + k * Math.PI * 2 / 5; for (let s = 0; s < 8; s++) rect(x, sx + Math.round(Math.cos(ang) * s), sy + Math.round(Math.sin(ang) * s), 2, 2, GOLD); }
  for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j <= 16) rect(x, sx + i, sy + j, 1, 1, GOLD);
  rect(x, sx - 1, sy - 1, 3, 3, GOLD_DK);
  rect(x, 12, 30, 58, 8, '#1a2a4a'); pixelText(x, 'SHERIFF', 26, 31, GOLD_HI); pixelText(ex, 'SHERIFF', 26, 31, '#806a30');
  // tablón de SE BUSCA (x 0..1.5)
  rect(x, 4, 42, 22, 18, '#b8885a'); rect(x, 4, 42, 22, 1, '#5a3a22');
  for (const [X, Y] of [[6, 44], [15, 45]]) { rect(x, X, Y, 8, 12, '#f4ecd8'); rect(x, X + 1, Y + 1, 6, 2, '#1a1a1a'); rect(x, X + 3, Y + 4, 2, 2, '#3a3030'); rect(x, X + 2, Y + 6, 4, 3, '#3a3030'); }
  // mapa del condado con chinchetas alrededor del embalse
  const mx = 90, my = 8, mw = 52, mh = 36;
  rect(x, mx - 2, my - 2, mw + 4, mh + 4, '#3a3a3a'); rect(x, mx, my, mw, mh, '#e0dcc0');
  for (let j = 0; j < mh; j++) { const t = j / mh; rect(x, mx + 30 + Math.round(Math.sin(t * 5) * 3), my + j, 1, 1, '#5a8ab8'); }
  for (let j = 0; j < 12; j++) for (let i = 0; i < 18; i++) if ((i - 9) ** 2 / 81 + (j - 6) ** 2 / 36 < 1) rect(x, mx + 6 + i, my + 4 + j, 1, 1, '#7aa8d0'); // embalse
  rect(x, mx + 12, my + 18, 32, 1, '#8a6a4a'); rect(x, mx + 20, my + 10, 1, 24, '#8a6a4a');
  for (let i = 0; i < 9; i++) rect(x, mx + 8 + i * 4, my + 30, 3, 3, '#c8a888');  // el pueblo
  const pins = [[10, 6], [14, 9], [18, 7], [22, 11], [12, 12], [20, 5], [16, 14], [24, 8], [9, 10], [17, 10], [21, 13]];
  for (const [i, j] of pins) rect(x, mx + 4 + i, my + 2 + j, 2, 2, '#e02020');
  rect(x, mx + 4, my + mh - 6, 30, 5, '#f4efe0'); pixelText(x, 'LUCES', mx + 5, my + mh - 6, '#c82020');
  // puertas del fondo: despacho del sheriff, calabozos y sala de pruebas
  const door = (u, label, glass, bars, lab2) => {
    const dw = 28;
    rect(x, u - 2, zb - 44, dw + 4, 46, '#26342e'); rect(x, u, zb - 42, dw, 44, glass ? '#6a5a48' : '#5a6a6a'); rect(x, u, zb - 42, dw, 1, glass ? '#8a7a60' : '#7a8a8a');
    if (glass) { rect(x, u + 3, zb - 39, dw - 6, 18, '#c8d4d8'); for (let j = 0; j < 18; j += 2) rect(x, u + 3, zb - 39 + j, dw - 6, 1, '#b8c4c8'); centerTextAt(x, label, u, dw, zb - 33, '#8a6a20'); }
    else { rect(x, u, zb - 50, dw, 7, '#1a1a1a'); centerTextAt(x, label, u, dw, zb - 49, '#f0e8c8'); }
    if (bars) { rect(x, u + 8, zb - 38, 12, 10, '#1a1a1a'); for (let i = 9; i < 20; i += 2) rect(x, u + i, zb - 38, 1, 10, '#8a8e98'); }
    if (lab2) { rect(x, u + 6, zb - 26, 16, 7, '#c82020'); centerTextAt(x, lab2, u + 6, 16, zb - 25, '#f4f4f4'); }
    rect(x, u + dw - 4, zb - 18, 2, 2, '#c8ccd4');
  };
  door(146, 'SHERIFF', true);
  door(212, 'CELDAS', false, true);
  door(252, 'PRUEBAS', false, false, 'PRIV');
  // reloj y cartel de NO FUMAR
  for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = i * i + j * j; if (d <= 25) rect(x, 192 + i, 14 + j, 1, 1, d > 17 ? '#2a2a2a' : '#f4f4f4'); }
  rect(x, 192, 10, 1, 4, '#222'); rect(x, 192, 14, 3, 1, '#222');
  rect(x, 180, 26, 26, 8, '#f4f4f4'); rect(x, 180, 26, 26, 1, '#c82020'); pixelText(x, 'NO FUMAR', 181, 28, '#c82020');
}
const centerTextAt = (x, t, X, w, Y, c) => pixelText(x, t, X + Math.max(0, Math.round((w - pixelTextW(t)) / 2)), Y, c);

export const paintLeftLisa = col => (x, ex, W, H) => rect(x, 0, 0, W, H, col);

// ================================================================ SUELOS
export function sueloPlazaInt(t, fx, fy, px, py, n) {
  switch (t) {
    case 'parquet': { // espiga de roble (biblioteca)
      const u = ((px % 16) + 16) % 16, v = ((py % 8) + 8) % 8;
      const k = ((Math.floor(px / 8) + Math.floor(py / 4)) & 1);
      let c = k ? [140, 96, 58] : [122, 82, 48];
      if ((k ? u % 8 : v % 4) === 0) c = c.map(q => q * 0.75);
      if (hash2(px >> 3, py >> 2, 13) > 0.85) c = c.map(q => q + 8);
      return c.map(q => q + n * 8);
    }
    case 'baldosaPoli': { // baldosa de vinilo gris y crema de oficina
      const ck = ((Math.floor(px / 8) + Math.floor(py / 3)) & 1);
      let c = ck ? [168, 166, 152] : [140, 140, 132];
      if (((px % 8) + 8) % 8 === 0 || ((py % 3) + 3) % 3 === 0) c = c.map(q => q * 0.86);
      if (hash2(px >> 1, py, 41) > 0.96) c = c.map(q => q - 20);
      return c.map(q => q + n * 8);
    }
  }
  return null;
}

export const PLAZA_INT_PAINTERS = { ...BIB, ...COM };
