// ===== Interior de la casa de Jason (Elm Street nº 33) =====
// Salón + cocina, pasillo de arriba, habitación de Jason, habitación de mamá y sótano.
// Pintores de objetos (se mezclan en PAINTERS de art/props.js), paredes del fondo y suelos propios.
// Geometría: P(a, b, z) con a = 0..1 a lo ancho del tile, b = profundidad, z = altura en px nativos.
// Objetos «de pared» (ventanas, escaleras, teléfono): se colocan en y = -1 y se pintan en el plano b = 1 (la pared del fondo).
// Capa emisiva de los objetos: es la imagen «encendida» (sustituye a la base y no le afecta la luz ambiente).
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW, mixHex } from '../util.js';
import { box } from './props.js';

const box3 = (x, P, a0, b0, a1, b1, z0, z1, c) => box(x, P, a0, b0, a1, b1, z0, z1, shade(c, 0.12), c, shade(c, -0.25));
function face(o, a0, a1, b, z0, z1, draw) {
  const w = Math.round((a1 - a0) * 16), h = Math.round(z1 - z0);
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  draw(fx, fex, w, h);
  const [X, Y] = o.P(a0, b, z1);
  o.x.drawImage(f, Math.round(X), Math.round(Y)); o.ex.drawImage(fe, Math.round(X), Math.round(Y));
}
const top = (o, a0, a1, b0, b1, z, col) => poly(o.x, [o.P(a0, b0, z), o.P(a1, b0, z), o.P(a1, b1, z), o.P(a0, b1, z)], col);
const line = (x, ax, ay, bx, by, c, t = 1) => { const n = Math.max(1, Math.round(Math.max(Math.abs(bx - ax), Math.abs(by - ay)))); for (let k = 0; k <= n; k++) rect(x, ax + (bx - ax) * k / n, ay + (by - ay) * k / n, t, t, c); };
// Veta de madera sobre un rectángulo
function veta(f, X, Y, w, h, c, seed = 1, horiz = false) {
  rect(f, X, Y, w, h, c);
  const r = rng(seed);
  if (horiz) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (r() > 0.82) rect(f, X + i, Y + j, 2, 1, shade(c, r() > 0.5 ? -0.1 : 0.06)); }
  else for (let i = 0; i < w; i++) { if (r() > 0.6) for (let j = 0; j < h; j++) if (r() > 0.35) rect(f, X + i, Y + j, 1, 1, shade(c, -0.09)); }
}
// Ruido de color (moqueta, tela)
function tela(f, X, Y, w, h, c, amt = 0.08, seed = 3) { rect(f, X, Y, w, h, c); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = hash2(X + i, Y + j, seed); if (v > 0.7) rect(f, X + i, Y + j, 1, 1, shade(c, (v - 0.85) * amt * 6)); } }
const knob = (f, X, Y, c = '#d8b048') => { rect(f, X, Y, 1, 1, c); };
const DARK = '#1a1220';

// ================================================================ VISTAS DE LAS VENTANAS
// Base = noche; emisivo = día (la regla de luz 'day' lo enciende)
function vista(f, fe, X, Y, w, h, view, seed) {
  const r = rng(seed);
  for (let j = 0; j < h; j++) { rect(f, X, Y + j, w, 1, mixHex('#0a1028', '#1e2c56', j / h)); rect(fe, X, Y + j, w, 1, mixHex('#7ab4e4', '#d4ecf6', j / h)); }
  for (let k = 0; k < Math.max(3, w * h / 40); k++) rect(f, X + r() * w, Y + r() * h * 0.5, 1, 1, r() > 0.7 ? '#ffffff' : '#8a96c8');
  // nubes de día
  for (let k = 0; k < 2; k++) { const cx = X + r() * (w - 6), cy = Y + 1 + r() * h * 0.25; rect(fe, cx, cy, 6, 1, '#ffffff'); rect(fe, cx + 1, cy - 1, 3, 1, '#ffffff'); rect(fe, cx, cy + 1, 6, 1, '#e6f2fa'); }
  const B = Y + h;
  if (view === 'calle') {
    // casas de enfrente, farola y el cometa
    let i = 0, hcol = ['#e0cca0', '#a8c0d8', '#d8a8a0', '#c8d0a8'];
    while (i < w) {
      const hw = 9 + Math.floor(r() * 5), hh = Math.round(h * 0.32 + r() * 3), c = hcol[Math.floor(r() * 4)];
      rect(f, X + i, B - hh, hw, hh, '#0c1022'); rect(fe, X + i, B - hh, hw, hh, c);
      for (let s = 0; s < 4; s++) { rect(f, X + i + s, B - hh - 4 + s, hw - 2 * s, 1, '#080a18'); rect(fe, X + i + s, B - hh - 4 + s, hw - 2 * s, 1, '#5a4a4c'); }
      const lit = r() > 0.45; rect(f, X + i + 3, B - hh + 2, 2, 2, lit ? '#f0c860' : '#141a30'); rect(fe, X + i + 3, B - hh + 2, 2, 2, '#4a6a8a');
      rect(fe, X + i + hw - 4, B - hh + 2, 2, 2, '#4a6a8a');
      i += hw + 1;
    }
    for (let k = 0; k < 3; k++) { const tx = X + 2 + r() * (w - 4); for (let s = 0; s < 5; s++) { rect(f, tx - 2 + s * 0.4, B - 9 - s, 4 - s * 0.8, 1, '#08100c'); rect(fe, tx - 2 + s * 0.4, B - 9 - s, 4 - s * 0.8, 1, s % 2 ? '#4a8a3a' : '#3a7a32'); } }
    const lx = X + Math.floor(w * 0.7);
    rect(f, lx, B - h * 0.55, 1, h * 0.55, '#141420'); rect(fe, lx, B - h * 0.55, 1, h * 0.55, '#6a6a74');
    rect(f, lx - 1, B - h * 0.55 - 1, 3, 2, '#ffd890'); rect(f, lx - 2, B - h * 0.55 + 1, 5, 1, '#5a4a3a'); rect(fe, lx - 1, B - h * 0.55 - 1, 3, 2, '#8a8a90');
    // el Halley: solo de noche (de día queda tapado por el cielo)
    const cx = X + w - 5, cy = Y + 3;
    for (let k = 0; k < 6; k++) rect(f, cx - k, cy + k * 0.5, 1, 1, k < 2 ? '#e8f4ff' : '#5a78b0');
    rect(f, cx, cy - 1, 2, 2, '#ffffff');
  } else if (view === 'jardin' || view === 'cocina') {
    for (let k = 0; k < 4; k++) {
      const tx = X + 2 + k * (w / 4) + r() * 3, th = h * (0.45 + r() * 0.3);
      for (let s = 0; s < th; s++) { const ww = Math.max(1, (s / th) * 7); rect(f, tx - ww / 2, B - th + s, ww, 1, '#060c10'); rect(fe, tx - ww / 2, B - th + s, ww, 1, s % 3 ? '#3a6a3a' : '#2e5a30'); }
    }
    rect(f, X, B - 4, w, 4, '#0a1018'); rect(fe, X, B - 4, w, 4, '#6aa04a');
    for (let i = 0; i < w; i += 3) { rect(f, X + i, B - 6, 1, 3, '#12161e'); rect(fe, X + i, B - 6, 1, 3, '#d8c8a0'); }
    rect(f, X, B - 5, w, 1, '#12161e'); rect(fe, X, B - 5, w, 1, '#c8b890');
    if (view === 'cocina') {
      // tendedero con sábanas y la caseta del jardín
      rect(f, X, Y + h * 0.4, w, 1, '#2a2e3a'); rect(fe, X, Y + h * 0.4, w, 1, '#8a8a8a');
      const cl = ['#f4f0e6', '#e86a6a', '#7ab0e8'];
      for (let k = 0; k < 3; k++) { const sx = X + 2 + k * (w / 3.2); rect(f, sx, Y + h * 0.4 + 1, 4, 5 - k, '#1e2436'); rect(fe, sx, Y + h * 0.4 + 1, 4, 5 - k, cl[k]); }
      rect(f, X + w - 8, B - 9, 7, 5, '#0c1018'); rect(fe, X + w - 8, B - 9, 7, 5, '#a8483a'); rect(fe, X + w - 9, B - 10, 9, 1, '#5a3a3a');
    } else {
      for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) rect(f, X + w - 5 + i, Y + 4 + j, 1, 1, '#e8e4c8');
    }
  } else if (view === 'sotano') {
    // a ras de suelo: hierba y la valla
    for (let i = 0; i < w; i++) { const gh = 2 + Math.floor(r() * 4); rect(f, X + i, B - gh, 1, gh, '#08120a'); rect(fe, X + i, B - gh, 1, gh, i % 2 ? '#4a8a3a' : '#5a9a44'); }
    for (let i = 1; i < w; i += 4) { rect(f, X + i, Y + 1, 1, h - 4, '#10141c'); rect(fe, X + i, Y + 1, 1, h - 4, '#c8b890'); }
  }
  // reflejo en el cristal
  for (let k = 0; k < Math.min(w, h); k += 1) if (k % 7 < 2) { rect(f, X + w - 3 - k, Y + k, 1, 1, '#3a4a70'); rect(fe, X + w - 3 - k, Y + k, 1, 1, '#f4faff'); }
}

// ================================================================ OBJETOS
const CASA = {
  // Bloque invisible (colisiones de objetos grandes)
  cjBloque() {},

  // Ventana de pared: p.w (tiles), p.a0, p.z0, p.h, p.view, p.estilo ('cortina' | 'visillo' | 'persiana' | 'none'), p.color
  cjVentana(o, p) {
    const W = Math.round((p.w || 1.5) * 16), H = p.h || 26, a0 = p.a0 ?? 0, z0 = p.z0 ?? 24;
    const trim = p.trim || '#f2ecdc';
    face(o, a0, a0 + W / 16, 1, z0, z0 + H, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(trim, -0.35)); rect(f, 1, 1, w - 2, h - 2, trim); rect(f, 1, 1, w - 2, 1, shade(trim, 0.3));
      const gx = 3, gy = 3, gw = w - 6, gh = h - 7;
      vista(f, fe, gx, gy, gw, gh, p.view || 'jardin', p.seed || 3);
      // parteluces
      rect(f, gx + (gw >> 1), gy, 1, gh, trim); rect(f, gx, gy + (gh >> 1), gw, 1, trim);
      rect(f, gx, gy, gw, 1, shade(trim, -0.3)); rect(f, gx, gy, 1, gh, shade(trim, -0.3));
      // alféizar
      rect(f, 0, h - 4, w, 4, shade(trim, -0.08)); rect(f, 0, h - 4, w, 1, '#ffffff'); rect(f, 0, h - 1, w, 1, shade(trim, -0.45));
      const est = p.estilo || 'cortina', col = p.color || '#c8783a';
      if (est === 'cortina') {
        const cw = Math.max(4, Math.round(gw * 0.26));
        for (const side of [0, 1]) {
          const X0 = side ? w - cw - 1 : 1;
          for (let i = 0; i < cw; i++) {
            const fold = Math.sin((i + side) * 1.6);
            const c = shade(col, fold > 0.4 ? 0.14 : fold < -0.4 ? -0.22 : 0);
            const tie = Math.round(h * 0.58), pinch = side ? i / cw : 1 - i / cw;
            for (let j = 0; j < h - 3; j++) { const inset = j > tie - 3 && j < tie + 3 ? Math.round(pinch * 2) : 0; if (side ? i >= inset : i < cw - inset) rect(f, X0 + i, j, 1, 1, c); }
            fe.clearRect(X0 + i, 0, 1, h);
          }
          rect(f, X0, Math.round(h * 0.58), cw, 1, shade(col, -0.4));
          // dibujo de la tela
          for (let j = 2; j < h - 4; j += 4) for (let i = 1; i < cw - 1; i += 3) rect(f, X0 + i, j + (i % 2), 1, 1, shade(col, 0.35));
        }
        // barra
        rect(f, -1, 0, w + 2, 2, '#8a6a3a'); rect(f, 0, 0, w, 1, '#d8b878'); fe.clearRect(0, 0, w, 2);
      } else if (est === 'visillo') {
        // visillo de encaje (media altura, de café)
        const vy = Math.round(gh * 0.5) + gy;
        for (let j = vy; j < gy + gh; j++) for (let i = gx; i < gx + gw; i++) { const lace = j === vy || ((i % 3 === 0) && ((j - vy) % 3 === 0)); if (lace) { rect(f, i, j, 1, 1, j === vy ? '#c8b890' : '#e4ddd0'); fe.clearRect(i, j, 1, 1); } }
        for (let i = gx; i < gx + gw; i++) if (i % 3 === 1) { rect(f, i, vy + 2, 1, 1, '#f4f0e4'); fe.clearRect(i, vy + 2, 1, 1); }
        for (let i = gx; i < gx + gw; i += 3) { rect(f, i, gy + gh, 2, 1, '#f4f0e4'); }
        // cenefa con volante
        for (let i = 0; i < w; i++) { const c = i % 4 < 2 ? col : shade(col, 0.3); rect(f, i, 0, 1, 4 + (i % 4 === 1 ? 1 : 0), c); fe.clearRect(i, 0, 1, 5); }
      } else if (est === 'persiana') {
        const ph = Math.round(gh * 0.35);
        for (let j = gy; j < gy + ph; j++) { rect(f, gx, j, gw, 1, j % 2 ? '#e8dcc0' : '#c8b898'); fe.clearRect(gx, j, gw, 1); }
        rect(f, gx + gw - 2, gy + ph, 1, 6, '#e8dcc0'); fe.clearRect(gx + gw - 2, gy + ph, 1, 6);
      }
      // macetita en el alféizar (cocina)
      if (p.maceta) { rect(f, w - 8, h - 9, 5, 4, '#c86a3a'); rect(f, w - 8, h - 9, 5, 1, '#e08a5a'); rect(f, w - 7, h - 13, 1, 4, '#3a8a3a'); rect(f, w - 6, h - 14, 1, 5, '#4a9a40'); rect(f, w - 5, h - 12, 1, 3, '#3a8a3a'); rect(f, w - 7, h - 14, 1, 1, '#f070a0'); fe.clearRect(w - 8, h - 14, 6, 9); }
    });
  },

  // Escalera junto a la pared del fondo: el pie a la derecha (a = foot), sube hacia la izquierda hasta el techo.
  // p.style: 'casa' (moqueta, barandilla de barrotes y armario debajo) | 'sotano' (tablas sin pintar)
  cjEscalera(o, p) {
    const { x, P } = o, N = 10, aF = p.foot ?? 1.25, aT = -2, H = 68, run = (aF - aT) / N, rise = H / N;
    const casa = p.style !== 'sotano', b0 = 1, b1 = 1.9;
    const zk = k => Math.round((k + 1) * rise);
    if (casa) {
      // costado cerrado y empanelado bajo los peldaños
      face(o, aT, aF, b1, 0, H, (f, fe, w, h) => {
        for (let i = 0; i < w; i++) {
          const k = Math.min(N - 1, Math.floor((w - 1 - i) / (run * 16))), zt = zk(k);
          rect(f, i, h - zt, 1, zt, i % 8 === 0 ? '#6a4428' : '#8a5a34');
          rect(f, i, h - zt, 1, 2, '#4a2e1c'); rect(f, i, h - zt + 2, 1, 1, '#a87a4a');
        }
        for (let j = h - 6; j < h; j++) rect(f, 0, j, w, 1, j === h - 6 ? '#a87a4a' : '#4a2e1c');
        // armario de debajo de la escalera (puertecita con picaporte)
        const dx = Math.round((-0.55 - aT) * 16), dw = 12, dh = 24;
        rect(f, dx - 1, h - dh - 1, dw + 2, dh + 1, '#3a2414'); veta(f, dx, h - dh, dw, dh, '#9a6a3e', 7);
        rect(f, dx + 2, h - dh + 3, dw - 4, 8, '#8a5a32'); rect(f, dx + 2, h - dh + 13, dw - 4, 8, '#8a5a32');
        rect(f, dx + 2, h - dh + 3, dw - 4, 1, '#b88a5a'); rect(f, dx + 2, h - dh + 13, dw - 4, 1, '#b88a5a');
        rect(f, dx + dw - 3, h - 13, 2, 2, '#d8b048'); rect(f, dx + dw - 3, h - 13, 1, 1, '#f8e090');
      });
    }
    for (let k = 0; k < N; k++) {
      const aR = aF - k * run, aL = aR - run, z = zk(k);
      if (casa) {
        poly(x, [P(aL, b0, z), P(aR, b0, z), P(aR, b1, z), P(aL, b1, z)], '#a87a4a');
        poly(x, [P(aL, b0 + 0.15, z), P(aR, b0 + 0.15, z), P(aR, b1 - 0.2, z), P(aL, b1 - 0.2, z)], '#8a2a3a');
        const [nx, ny] = P(aL, b1, z); rect(x, nx, ny, run * 16, 1, '#c89a6a');
        const [mx, my] = P(aL, b0 + 0.5, z); rect(x, mx + 1, my, run * 16 - 2, 1, '#a83a4a');
      } else {
        poly(x, [P(aL, b0, z), P(aR, b0, z), P(aR, b1, z), P(aL, b1, z)], '#b89468');
        face(o, aL, aR, b1, z - 2, z, (f) => { rect(f, 0, 0, 16, 2, '#8a6a44'); rect(f, 0, 0, 16, 1, '#c8a478'); });
      }
    }
    if (!casa) {
      // zancas inclinadas y algún poste
      const [ax, ay] = P(aF, b1, 0), [bx, by] = P(aT, b1, H);
      for (let t = 0; t < 3; t++) line(x, ax, ay - 2 + t, bx, by - 2 + t + 4, t === 0 ? '#5a4028' : '#7a5a3a');
      for (const k of [1, 4, 7]) { const aR = aF - k * run, z = zk(k); const [px, py] = P(aR - run / 2, b1, z); rect(x, px, py - 18, 2, 18, '#7a5a3a'); }
      const [r0x, r0y] = P(aF - run * 1.5, b1, zk(1) + 18), [r1x, r1y] = P(aF - run * 7.5, b1, zk(7) + 18);
      line(x, r0x, r0y, r1x, r1y, '#8a6a44', 2);
      return;
    }
    // barandilla: pasamanos, barrotes blancos y poste de arranque
    const pts = [];
    for (let k = 0; k < N; k++) { const aR = aF - k * run, aM = aR - run / 2, z = zk(k); const [sx, sy] = P(aM, b1 - 0.05, z); const rz = Math.min(z + 17, 72); const [rx, ry] = P(aM, b1 - 0.05, rz); rect(x, sx, ry, 1, sy - ry, '#f0ead8'); rect(x, sx + 1, ry, 1, sy - ry, '#c8c0aa'); pts.push([rx, ry]); }
    const [nx, ny] = P(aF - 0.06, b1 - 0.05, 0);
    rect(x, nx - 1, ny - 26, 4, 26, '#6a4024'); rect(x, nx - 1, ny - 26, 1, 26, '#8a5a34'); rect(x, nx - 2, ny - 29, 6, 3, '#5a3420'); rect(x, nx - 1, ny - 31, 4, 2, '#7a4a2a');
    pts.unshift([nx + 1, ny - 26]);
    for (let k = 0; k < pts.length - 1; k++) { line(x, pts[k][0], pts[k][1] - 1, pts[k + 1][0], pts[k + 1][1] - 1, '#5a3420', 2); line(x, pts[k][0], pts[k][1] - 2, pts[k + 1][0], pts[k + 1][1] - 2, '#9a6a3e'); }
  },

  // Tele de mueble con el Canal 9 (animada con frames): programa, nieve y cuenta atrás
  cjTele(o, p) {
    const { x, ex, P } = o, fr = p.frame || 0;
    box(x, P, 0.02, 0.25, 0.98, 0.85, 0, 25, '#7a4a2a', '#6a4024', '#4a2a18');
    face(o, 0.02, 0.98, 0.85, 0, 25, (f, fe, w, h) => {
      veta(f, 0, 0, w, h, '#6a4024', 11);
      rect(f, 0, h - 3, w, 3, '#3a2214'); rect(f, 0, 0, w, 1, '#8a5a34');
      // pantalla (CRT con esquinas redondeadas)
      const sx = 1, sy = 3, sw = 10, sh = 13;
      rect(f, sx, sy, sw, sh, '#1a1a1e'); rect(f, sx + 1, sy + 1, sw - 2, sh - 2, '#2a3038');
      const S = (i, j, c) => { rect(f, sx + 2 + i, sy + 2 + j, 1, 1, shade(c, -0.55)); rect(fe, sx + 2 + i, sy + 2 + j, 1, 1, c); };
      const tw = sw - 4, th = sh - 4, kind = fr < 12 || (fr >= 15 && fr < 18) ? 'prog' : fr >= 19 && fr <= 21 ? 'cuenta' : fr === 22 ? 'negro' : 'nieve';
      const r = rng(fr * 13 + 5);
      for (let j = 0; j < th; j++) for (let i = 0; i < tw; i++) {
        let c;
        if (kind === 'nieve') { const v = r(); c = v > 0.66 ? '#e8ecf4' : v > 0.33 ? '#8a92a8' : '#3a3e4a'; }
        else if (kind === 'negro') c = '#06060a';
        else if (kind === 'cuenta') c = '#101018';
        else { c = j < th * 0.6 ? (j < 2 ? '#3a6ad8' : '#5a9aea') : j < th * 0.7 ? '#e8d050' : '#3aa04a'; }
        S(i, j, c);
      }
      if (kind === 'prog') {
        // sol, una nube y un muñeco que salta; el «9» en la esquina
        const ph = fr % 6;
        S(tw - 2, 1, '#ffe23c'); S(tw - 3, 1, '#ffe23c'); S(tw - 2, 2, '#ffe23c'); S(tw - 3, 2, '#ffd020');
        const mx = 1 + (ph % 4), my = th - 4 - (ph % 2);
        S(mx, my, '#f4c8a0'); S(mx, my + 1, '#e83a3a'); S(mx, my + 2, '#2a3a8a');
        S(0, 0, '#ffffff'); S(1, 0, '#ffffff'); S(0, 1, '#ffffff'); S(1, 1, '#ffffff'); S(1, 2, '#ffffff');
      } else if (kind === 'cuenta') {
        const d = String(3 - (fr - 19));
        const [c2, cx] = mkCanvas(3, 5); pixelText(cx, d, 0, 0, '#ffffff');
        const id = cx.getImageData(0, 0, 3, 5).data;
        for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (id[(j * 3 + i) * 4 + 3]) S(1 + i, 2 + j, '#f4f4ff');
        S(0, th - 1, '#ffffff'); // marquita del canal
      }
      rect(f, sx + 2, sy + 2, 1, 1, '#5a6070');
      // panel derecho: diales, número de canal y altavoz
      rect(f, 11, 3, 4, 13, '#3a2416');
      for (const ky of [4, 8]) { rect(f, 12, ky, 2, 2, '#c8c0a8'); rect(f, 12, ky, 1, 1, '#f4ecd8'); }
      rect(f, 12, 11, 2, 3, '#101010'); rect(fe, 12, 11, 2, 3, '#3a1010'); rect(fe, 12, 12, 1, 1, '#ff4a3a');
      for (let j = 17; j < h - 4; j++) for (let i = 1; i < w - 1; i++) rect(f, i, j, 1, 1, (i + j) % 2 ? '#4a3a2e' : '#5a4636');
    });
    // vídeo encima, con su reloj parpadeante
    box(x, P, 0.12, 0.35, 0.88, 0.8, 25, 29, '#3a3a40', '#2a2a30', '#1a1a20');
    const [vx, vy] = P(0.15, 0.8, 28); rect(x, vx + 1, vy, 5, 1, '#101014'); rect(x, vx + 8, vy, 3, 2, '#101010'); rect(ex, vx + 8, vy, 3, 1, fr % 2 ? '#30ff60' : '#106020');
    // antena de cuernos (una punta con papel de aluminio)
    const [ax, ay] = P(0.5, 0.55, 29);
    rect(x, ax - 2, ay - 2, 5, 2, '#2a2a30'); rect(x, ax - 1, ay - 3, 3, 1, '#3a3a42');
    line(x, ax - 1, ay - 3, ax - 7, ay - 17, '#a8acb4'); line(x, ax + 1, ay - 3, ax + 6, ay - 15, '#a8acb4');
    rect(x, ax + 5, ay - 17, 3, 3, '#d8dce4'); rect(x, ax + 6, ay - 17, 1, 1, '#ffffff');
  },

  // Sofá visto por detrás (el respaldo mira a la cámara): p.part L | M | R. Manta de ganchillo en zigzag.
  cjSofa(o, p) {
    const { x, P } = o, c = p.color || '#a8743a', part = p.part || 'M';
    const a0 = part === 'L' ? 0.06 : 0, a1 = part === 'R' ? 0.94 : 1;
    // patas de madera
    for (const a of part === 'L' ? [0.1] : part === 'R' ? [0.84] : []) { const [lx, ly] = P(a, 0.86, 0); rect(x, lx, ly - 3, 2, 3, '#3a2416'); }
    box(x, P, a0, 0.25, a1, 0.86, 2, 6, shade(c, -0.1), shade(c, -0.38), shade(c, -0.5));
    face(o, a0, a1, 0.86, 2, 6, (f, fe, w, h) => { rect(f, 0, 0, w, h, shade(c, -0.32)); for (let i = 1; i < w; i += 3) rect(f, i, 1, 1, h - 1, shade(c, -0.45)); rect(f, 0, 0, w, 1, shade(c, -0.15)); });
    // cojines de respaldo asomando por encima
    const cush = part === 'L' ? '#e8883a' : part === 'R' ? '#7a8a4a' : null;
    if (cush) { const A = part === 'L' ? 0.3 : 0.25; box(x, P, A, 0.42, A + 0.45, 0.56, 16, 24, shade(cush, 0.2), cush, shade(cush, -0.3)); const [cx, cy] = P(A + 0.05, 0.56, 22); rect(x, cx, cy, 5, 1, shade(cush, 0.4)); }
    // respaldo: pana de canutillo con remate redondeado
    box(x, P, a0, 0.56, a1, 0.86, 6, 19, shade(c, 0.22), c, shade(c, -0.3));
    face(o, a0, a1, 0.86, 6, 19, (f, fe, w, h) => {
      for (let i = 0; i < w; i++) rect(f, i, 0, 1, h, i % 2 ? c : shade(c, -0.08));
      rect(f, 0, 0, w, 1, shade(c, 0.32)); rect(f, 0, 1, w, 1, shade(c, 0.15)); rect(f, 0, 3, w, 1, shade(c, -0.2));
      rect(f, 0, h - 1, w, 1, shade(c, -0.3));
      if (part === 'L') rect(f, 0, 0, 1, h, shade(c, -0.25)); if (part === 'R') rect(f, w - 1, 0, 1, h, shade(c, -0.25));
      if (part !== 'R') {
        // manta de ganchillo en zigzag colgando del respaldo
        const cols = ['#e8a030', '#c8402a', '#f0d890', '#5a8a3a', '#8a4a2a', '#e8a030'];
        const x0 = part === 'L' ? Math.floor(w * 0.55) : 0, x1 = part === 'L' ? w : Math.floor(w * 0.7);
        for (let i = x0; i < x1; i++) {
          const zz = Math.abs(((i - x0) % 6) - 3);
          const len = 9 + (i % 2) + (i === x0 || i === x1 - 1 ? -1 : 0);
          for (let j = 0; j < len; j++) rect(f, i, j, 1, 1, cols[Math.floor((j + zz) / 2) % cols.length]);
          if (i % 2 === 0) rect(f, i, len, 1, 2, '#f0d890');
        }
      }
    });
    if (part !== 'M') {
      // reposabrazos con rulo
      const A0 = part === 'L' ? a0 - 0.02 : a1 - 0.22, A1 = part === 'L' ? a0 + 0.2 : a1 + 0.02;
      box(x, P, A0, 0.25, A1, 0.88, 6, 15, shade(c, 0.26), shade(c, -0.06), shade(c, -0.35));
      face(o, A0, A1, 0.88, 6, 15, (f, fe, w, h) => { rect(f, 0, 0, w, h, shade(c, -0.08)); rect(f, 0, 0, w, 2, shade(c, 0.28)); rect(f, 1, 3, w - 2, 1, shade(c, -0.25)); for (let j = 4; j < h; j += 2) rect(f, part === 'L' ? 0 : w - 1, j, 1, 1, shade(c, -0.3)); });
    }
  },

  // Sillón reclinable de frente, con tapete en el respaldo y la guía de la tele en el asiento
  cjSillon(o, p) {
    const { x, P } = o, c = p.color || '#6a7a3a';
    for (const a of [0.12, 0.84]) { const [lx, ly] = P(a, 0.86, 0); rect(x, lx, ly - 2, 2, 2, '#2a1a10'); }
    // respaldo alto con capitoné
    box(x, P, 0.1, 0.28, 0.9, 0.45, 2, 30, shade(c, 0.2), c, shade(c, -0.3));
    face(o, 0.1, 0.9, 0.45, 12, 30, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 2, shade(c, 0.25));
      for (let j = 4; j < h - 2; j += 5) for (let i = 2 + ((j / 5) & 1) * 2; i < w - 1; i += 4) { rect(f, i, j, 1, 1, shade(c, -0.4)); rect(f, i, j - 1, 1, 1, shade(c, 0.2)); }
      rect(f, 3, 0, w - 6, 5, '#f4f0e4'); for (let i = 3; i < w - 3; i += 2) rect(f, i, 5, 1, 1, '#f4f0e4');
    });
    // asiento con cojín
    box(x, P, 0.12, 0.4, 0.88, 0.86, 2, 11, shade(c, 0.25), shade(c, -0.1), shade(c, -0.35));
    face(o, 0.12, 0.88, 0.86, 2, 11, (f, fe, w, h) => { rect(f, 0, 0, w, h, shade(c, -0.12)); rect(f, 0, 0, w, 1, shade(c, 0.3)); rect(f, 0, 4, w, 1, shade(c, -0.3)); for (let i = 1; i < w; i += 2) rect(f, i, h - 2, 1, 2, shade(c, -0.35)); });
    // brazos
    for (const [A0, A1] of [[0.02, 0.2], [0.8, 0.98]]) {
      box(x, P, A0, 0.3, A1, 0.88, 2, 17, shade(c, 0.28), shade(c, 0.02), shade(c, -0.3));
      face(o, A0, A1, 0.88, 2, 17, (f, fe, w, h) => { rect(f, 0, 0, w, h, shade(c, 0.02)); rect(f, 0, 0, w, 2, shade(c, 0.32)); rect(f, 0, 2, w, 1, shade(c, -0.2)); });
    }
    // guía de la tele y palanca
    const [gx, gy] = P(0.35, 0.65, 11); rect(x, gx, gy - 1, 5, 2, '#f4f0e6'); rect(x, gx, gy - 1, 5, 1, '#c8283c');
    const [hx, hy] = P(0.98, 0.7, 8); rect(x, hx, hy - 4, 1, 4, '#c8c0a8'); rect(x, hx, hy - 5, 2, 1, '#e8e0c8');
  },

  // Mesa baja del salón con la guía de la tele, el mando y un bol de palomitas
  cjMesita(o) {
    const { x, P } = o; const c = '#7a4a2a';
    for (const a of [0.1, 0.84]) box3(x, P, a, 0.35, a + 0.06, 0.78, 0, 7, '#4a2a18');
    box(x, P, 0.02, 0.25, 0.98, 0.82, 7, 10, shade(c, 0.12), c, shade(c, -0.3));
    face(o, 0.02, 0.98, 0.82, 7, 10, (f, fe, w) => { veta(f, 0, 0, w, 3, c, 21, true); rect(f, 0, 0, w, 1, shade(c, 0.3)); });
    const [gx, gy] = P(0.1, 0.65, 10); rect(x, gx, gy - 1, 6, 2, '#f4f0e6'); rect(x, gx, gy - 1, 6, 1, '#c8283c'); pixelText(x, '9', gx + 1, gy - 5, '#ffe23c');
    const [rx, ry] = P(0.5, 0.75, 10); rect(x, rx, ry - 1, 4, 1, '#1a1a1e'); rect(x, rx + 1, ry - 1, 1, 1, '#c8283c');
    const [bx, by] = P(0.68, 0.5, 10); rect(x, bx, by - 3, 6, 3, '#d8d0b8'); rect(x, bx + 1, by - 1, 4, 1, '#b8b098'); for (let k = 0; k < 6; k++) rect(x, bx + k, by - 4 - (k % 2), 1, 1, '#fffbe8');
    const [mx, my] = P(0.35, 0.45, 10); rect(x, mx, my - 3, 3, 3, '#f4f0e6'); rect(x, mx, my - 2, 3, 1, '#3a6ab0'); rect(x, mx + 3, my - 2, 1, 1, '#f4f0e6');
  },

  // Lámpara de pie con pantalla de tambor (p.light decide cuándo luce)
  cjLampara(o, p) {
    const { x, ex, P } = o, zt = p.alta || 44;
    const [bx, by] = P(0.5, 0.6, 0);
    rect(x, bx - 3, by - 2, 7, 2, '#3a3028'); rect(x, bx - 2, by - 3, 5, 1, '#5a4a3a');
    rect(x, bx, by - zt + 8, 1, zt - 10, '#b89a50'); rect(x, bx + 1, by - zt + 8, 1, zt - 10, '#7a6430');
    const sh = p.shade || '#f0e2c0';
    const [sx, sy] = P(0.18, 0.6, zt);
    for (let j = 0; j < 11; j++) { const ww = 9 + Math.round(j * 0.4); const X = bx - Math.floor(ww / 2); rect(x, X, sy + j, ww, 1, j % 3 === 0 ? shade(sh, -0.08) : sh); rect(ex, X, sy + j, ww, 1, j > 8 ? '#fff4d0' : '#ffe8b0'); }
    rect(x, bx - 6, sy + 11, 13, 1, shade(sh, -0.3)); for (let i = -6; i <= 6; i += 2) rect(x, bx + i, sy + 12, 1, 1, '#c8a060');
    rect(ex, bx - 3, sy + 11, 7, 1, '#fffae8');
    void sx;
  },

  // Cajas de la mudanza: p.text, p.n (1-2 alturas), p.open
  cjCajas(o, p) {
    const { x, P } = o;
    box(x, P, 0.06, 0.2, 0.94, 0.86, 0, 13, '#c89a5a', '#b88a4a', '#906a38');
    face(o, 0.06, 0.94, 0.86, 0, 13, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#b88a4a'); rect(f, 0, 0, w, 1, '#d0a464'); for (let i = 0; i < w; i += 4) rect(f, i, 1, 1, h - 1, '#ac7e42');
      rect(f, Math.round(w / 2) - 1, 0, 2, 4, '#d8c8a0');
      if (p.text) { const t = p.text.split('|'); t.forEach((s, k) => pixelText(f, s, 1, 5 + k * 6, k ? '#c8283c' : '#3a2410')); }
    });
    if (p.n !== 1) {
      box(x, P, 0.16, 0.3, 0.8, 0.78, 13, 23, '#d0a464', '#c0944e', '#987040');
      const [a, b] = P(0.16, 0.78, 20); rect(x, a + 2, b, 6, 1, '#7a5a3a'); rect(x, a + 2, b + 2, 4, 1, '#7a5a3a');
      if (p.open) {
        poly(x, [P(0.16, 0.3, 23), P(0.8, 0.3, 23), P(0.85, 0.1, 30), P(0.2, 0.1, 30)], '#c09048');
        const [tx, ty] = P(0.3, 0.5, 23); rect(x, tx, ty - 3, 3, 3, '#3a6ab0'); rect(x, tx + 4, ty - 4, 2, 4, '#e8e0c8'); rect(x, tx + 7, ty - 2, 3, 2, '#c8283c');
      } else { const [tx, ty] = P(0.16, 0.54, 23); rect(x, tx, ty, 10, 1, '#d8c8a0'); }
    } else top(o, 0.06, 0.94, 0.2, 0.86, 13, '#d4a868');
  },

  // Teléfono de pared con cable en espiral larguísimo (objeto de pared, y = -1)
  cjTelPared(o, p) {
    const { x, P } = o, c = p.color || '#e8dcb8';
    face(o, 0.15, 0.6, 1, 30, 46, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(c, -0.25)); rect(f, 1, 0, w - 2, h - 1, c); rect(f, 1, 0, w - 2, 1, shade(c, 0.3));
      // auricular en su horquilla
      rect(f, 0, 1, 2, 14, shade(c, -0.1)); rect(f, 0, 1, 3, 3, shade(c, 0.1)); rect(f, 0, 12, 3, 3, shade(c, 0.1));
      // teclado
      for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) rect(f, 3 + i * 1.5, 4 + j * 2, 1, 1, j === 3 && i === 2 ? '#c8283c' : '#5a5040');
      rect(f, 3, 2, 4, 1, '#3a3428');
    });
    // pegatina con el número del hospital
    const [nx, ny] = P(0.62, 1, 44); rect(x, nx, ny, 6, 5, '#ffe15a'); rect(x, nx + 1, ny + 1, 4, 1, '#3a3a3a'); rect(x, nx + 1, ny + 3, 3, 1, '#c8283c');
    // cable rizado: baja por la pared y se enreda en el suelo hacia la cocina
    const [cx, cy] = P(0.18, 1, 30), pts = [[cx, cy]];
    const path = [[0.2, 1.1, 18], [0.3, 1.3, 6], [0.45, 1.6, 1], [0.8, 1.8, 1], [1.1, 1.6, 1], [1.0, 1.3, 1], [0.7, 1.4, 1], [1.2, 1.9, 1], [1.7, 1.85, 1]];
    for (const [a, b, z] of path) pts.push(P(a, b, z));
    for (let k = 0; k < pts.length - 1; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay)));
      for (let s = 0; s <= n; s++) { const X = ax + (bx - ax) * s / n, Y = ay + (by - ay) * s / n; rect(x, X, Y, 1, 1, s % 2 ? c : shade(c, -0.35)); }
    }
  },

  // Equipo de música: mueble con tocadiscos, amplificador con vúmetros y discos de mamá
  cjEquipo(o) {
    const { x, ex, P } = o;
    box(x, P, 0.04, 0.25, 0.96, 0.85, 0, 13, '#7a4a2a', '#6a4024', '#4a2a18');
    face(o, 0.04, 0.96, 0.85, 0, 13, (f, fe, w, h) => {
      veta(f, 0, 0, w, h, '#6a4024', 31); rect(f, 0, 0, w, 1, '#8a5a34');
      const cols = ['#c8283c', '#f0d020', '#3a6ab0', '#f4f0e6', '#2a2a2a', '#e86a2a', '#5a9a5a', '#8a4ae0', '#d8b048'];
      for (let i = 1; i < w - 1; i++) { const cc = cols[(i * 7) % cols.length]; rect(f, i, 2, 1, h - 4, cc); rect(f, i, 2, 1, 1, shade(cc, 0.4)); }
      rect(f, 0, h - 2, w, 2, '#3a2214');
    });
    // amplificador con vúmetros verdes
    box(x, P, 0.08, 0.3, 0.92, 0.8, 13, 17, '#c8c8cc', '#a8a8b0', '#7a7a84');
    face(o, 0.08, 0.92, 0.8, 13, 17, (f, fe, w) => { rect(f, 0, 0, w, 4, '#9a9aa4'); rect(f, 1, 1, 4, 2, '#1a2a1a'); rect(fe, 1, 1, 4, 2, '#6aff8a'); rect(fe, 1, 1, 2, 1, '#ffffff'); rect(f, 7, 1, 2, 2, '#3a3a42'); rect(f, 10, 1, 2, 2, '#3a3a42'); });
    // tocadiscos con tapa levantada
    box(x, P, 0.08, 0.3, 0.92, 0.78, 17, 20, '#3a2a20', '#2a1e16', '#1a1410');
    const [dx, dy] = P(0.25, 0.55, 20); rect(x, dx, dy - 1, 8, 2, '#1a1a1a'); rect(x, dx + 3, dy - 1, 2, 1, '#c8283c');
    const [tx, ty] = P(0.75, 0.5, 20); rect(x, tx, ty - 3, 1, 3, '#c8c8d0'); rect(x, tx - 3, ty - 3, 4, 1, '#c8c8d0');
    poly(x, [P(0.08, 0.3, 20), P(0.92, 0.3, 20), P(0.92, 0.27, 27), P(0.08, 0.27, 27)], '#6a7a88');
    const [lx, ly] = P(0.15, 0.28, 26); rect(x, lx, ly, 5, 1, '#b8c8d4');
  },

  // ---------------------------------------------------------------- cocina
  // Cocina eléctrica color almendra con la tetera roja
  cjCocina(o) {
    const { x, ex, P } = o, c = '#e8dcc0';
    box(x, P, 0.04, 0.2, 0.96, 0.9, 0, 18, shade(c, 0.1), c, shade(c, -0.3));
    face(o, 0.04, 0.96, 0.9, 0, 18, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 3, '#b8b0a0');
      for (let i = 2; i < w - 2; i += 3) { rect(f, i, 1, 1, 1, '#1a1a1a'); rect(f, i, 0, 1, 1, '#e8e0d0'); }
      rect(f, 1, 4, w - 2, 11, '#8a8478'); rect(f, 2, 5, w - 4, 7, '#16141a'); rect(f, 3, 6, 3, 1, '#4a4a58'); rect(f, 2, 4, w - 4, 1, '#d8d8e0');
      rect(f, 1, h - 2, w - 2, 2, '#3a3630');
    });
    top(o, 0.04, 0.96, 0.2, 0.9, 18, '#f0e8d4');
    for (const [a, b] of [[0.25, 0.4], [0.7, 0.4], [0.25, 0.75], [0.7, 0.75]]) { const [bx, by] = P(a, b, 18); rect(x, bx - 3, by - 1, 6, 2, '#2a2a2e'); rect(x, bx - 2, by - 1, 4, 1, '#4a4a52'); }
    // panel trasero con reloj
    box(x, P, 0.04, 0.15, 0.96, 0.25, 18, 26, '#d8ccb0', '#c8bca0', '#9a9080');
    const [px, py] = P(0.3, 0.25, 25); rect(x, px, py, 6, 3, '#101410'); rect(ex, px + 1, py + 1, 4, 1, '#40e070');
    for (const a of [0.1, 0.75, 0.85]) { const [kx, ky] = P(a, 0.25, 23); rect(x, kx, ky, 2, 2, '#3a3a3a'); }
    // tetera
    const [kx, ky] = P(0.65, 0.4, 18);
    rect(x, kx - 2, ky - 6, 7, 6, '#c8283c'); rect(x, kx - 1, ky - 7, 5, 1, '#e84a4a'); rect(x, kx + 1, ky - 9, 1, 2, '#2a2a2a'); rect(x, kx - 4, ky - 5, 2, 1, '#c8283c'); rect(x, kx - 1, ky - 5, 1, 3, '#f08080');
  },

  // Encimera con armarios bajos: p.v = toaster | sink | radio | mail | plain (sink admite frames para la gota)
  cjEncimera(o, p) {
    const { x, ex, P } = o, wood = '#8a5a32', lam = '#d8b050';
    box(x, P, 0, 0.2, 1, 0.9, 0, 15, shade(wood, 0.1), wood, shade(wood, -0.3));
    face(o, 0, 1, 0.9, 0, 15, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(wood, -0.2));
      for (const d of [0, 8]) { veta(f, d + 1, 1, 6, h - 4, wood, 41 + d); rect(f, d + 2, 3, 4, h - 8, shade(wood, 0.08)); rect(f, d + 2, 3, 4, 1, shade(wood, 0.28)); knob(f, d ? d + 1 : d + 6, 6, '#d8c890'); }
      rect(f, 0, h - 3, w, 3, '#2a1a10');
    });
    box(x, P, -0.02, 0.12, 1.02, 0.95, 15, 17, lam, shade(lam, -0.1), shade(lam, -0.35));
    face(o, -0.02, 1.02, 0.95, 15, 17, (f, fe, w) => { rect(f, 0, 0, w, 2, '#b8bcc4'); rect(f, 0, 0, w, 1, '#e8ecf0'); });
    for (let k = 0; k < 10; k++) { const [sx, sy] = P(hash2(k, 3, p.seed || 1), 0.2 + hash2(k, 5, 2) * 0.7, 17); rect(x, sx, sy, 1, 1, shade(lam, -0.2)); }
    const v = p.v || 'plain';
    if (v === 'sink') {
      poly(x, [P(0.15, 0.35, 17), P(0.85, 0.35, 17), P(0.85, 0.8, 17), P(0.15, 0.8, 17)], '#8a9098');
      poly(x, [P(0.2, 0.4, 17), P(0.8, 0.4, 17), P(0.8, 0.75, 17), P(0.2, 0.75, 17)], '#4a525c');
      const [dx, dy] = P(0.5, 0.58, 17); rect(x, dx, dy - 1, 2, 1, '#2a2e34');
      // grifo de cuello de cisne
      const [fx, fy] = P(0.5, 0.3, 17);
      rect(x, fx - 3, fy - 2, 7, 2, '#c8ccd4'); rect(x, fx, fy - 9, 1, 7, '#d8dce4'); rect(x, fx + 1, fy - 9, 1, 7, '#9aa0a8'); rect(x, fx, fy - 10, 4, 1, '#e8ecf4'); rect(x, fx + 3, fy - 9, 1, 2, '#9aa0a8');
      rect(x, fx - 4, fy - 4, 2, 2, '#c8283c'); rect(x, fx + 4, fy - 4, 2, 2, '#3a6ab0');
      // la gota (frames: se forma, cae y salpica)
      const fr = (p.frame || 0) % 6, gx = fx + 3;
      if (fr === 1) rect(x, gx, fy - 7, 1, 1, '#a8d8ff');
      if (fr === 2) rect(x, gx, fy - 7, 1, 2, '#a8d8ff');
      if (fr === 3) rect(x, gx, fy - 4, 1, 2, '#a8d8ff');
      if (fr === 4) { rect(x, gx - 1, fy + 2, 1, 1, '#c8e8ff'); rect(x, gx + 1, fy + 2, 1, 1, '#c8e8ff'); rect(x, gx, fy + 1, 1, 1, '#ffffff'); }
      // escurreplatos
      const [ex2, ey2] = P(0.85, 0.5, 17); for (let k = 0; k < 4; k++) rect(x, ex2 + k * 2, ey2 - 6 + (k % 2), 1, 6 - (k % 2), ['#f4f0e6', '#e8d8b0', '#f4f0e6', '#c8d8e8'][k]);
      void ex;
    } else if (v === 'toaster') {
      const [tx, ty] = P(0.15, 0.6, 17); rect(x, tx, ty - 7, 9, 7, '#c8ccd4'); rect(x, tx, ty - 7, 9, 1, '#f0f4f8'); rect(x, tx + 1, ty - 5, 7, 1, '#e8ecf0'); rect(x, tx + 2, ty - 8, 2, 1, '#2a2a2a'); rect(x, tx + 5, ty - 8, 2, 1, '#2a2a2a'); rect(x, tx + 9, ty - 4, 1, 2, '#2a2a2a'); rect(x, tx + 3, ty - 9, 1, 1, '#c89050');
      const [bx, by] = P(0.75, 0.45, 17); rect(x, bx - 1, by - 5, 5, 5, '#e8d0a0'); rect(x, bx - 1, by - 5, 5, 1, '#c8a060'); rect(x, bx, by - 3, 3, 1, '#c8283c');
    } else if (v === 'radio') {
      const [rx, ry] = P(0.1, 0.5, 17); rect(x, rx, ry - 6, 9, 6, '#7a4a2a'); rect(x, rx + 1, ry - 5, 4, 4, '#3a2a1a'); for (let j = 0; j < 4; j += 2) rect(x, rx + 1, ry - 5 + j, 4, 1, '#5a4030'); rect(x, rx + 6, ry - 5, 2, 2, '#f0e0b0'); rect(ex, rx + 6, ry - 5, 2, 1, '#ffd890'); rect(x, rx + 7, ry - 2, 1, 1, '#d8d0b0'); rect(x, rx + 8, ry - 11, 1, 5, '#a8acb4');
      // tarro de galletas con forma de búho
      const [jx, jy] = P(0.72, 0.5, 17); rect(x, jx - 1, jy - 8, 6, 8, '#a87040'); rect(x, jx, jy - 7, 1, 2, '#f4f0e6'); rect(x, jx + 3, jy - 7, 1, 2, '#f4f0e6'); rect(x, jx + 1, jy - 5, 2, 1, '#e8a030'); rect(x, jx - 1, jy - 9, 1, 1, '#a87040'); rect(x, jx + 4, jy - 9, 1, 1, '#a87040');
    } else if (v === 'mail') {
      const [mx, my] = P(0.12, 0.5, 17); for (let k = 0; k < 4; k++) rect(x, mx + (k % 2), my - 1 - k, 7, 1, ['#f4f0e6', '#e8e0c8', '#f0c8d0', '#c8dcf0'][k]);
      const [kx, ky] = P(0.7, 0.6, 17); rect(x, kx - 1, ky - 2, 6, 2, '#5a8ab0'); rect(x, kx, ky - 3, 2, 1, '#d8b048'); rect(x, kx + 2, ky - 3, 1, 1, '#c8ccd4');
    }
  },

  // Nevera almendra con imanes, fotos y la nota de mamá
  cjNevera(o) {
    const { x, P } = o, c = '#ece2c8';
    box(x, P, 0.06, 0.2, 0.94, 0.9, 0, 40, shade(c, 0.1), c, shade(c, -0.3));
    face(o, 0.06, 0.94, 0.9, 0, 40, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, c); rect(f, w - 1, 0, 1, h, shade(c, -0.15));
      rect(f, 0, 11, w, 1, '#8a8070'); rect(f, 0, 12, w, 1, shade(c, 0.2));
      // tiradores de madera
      rect(f, 1, 3, 1, 6, '#7a4a2a'); rect(f, 1, 14, 1, 12, '#7a4a2a'); rect(f, 2, 14, 1, 12, '#a87040');
      // imanes: fruta, letras, el cometa
      const mag = [[4, 2, '#e83a3a'], [9, 4, '#f0d020'], [11, 1, '#40a050'], [5, 16, '#3a6ab0'], [12, 30, '#e070d0']];
      for (const [i, j, cc] of mag) { rect(f, i, j, 2, 2, cc); rect(f, i, j, 1, 1, shade(cc, 0.4)); }
      // la nota de mamá
      rect(f, 6, 14, 7, 9, '#fbf8ee'); for (let j = 16; j < 22; j += 2) rect(f, 7, j, 5, 1, '#5a6aa0'); rect(f, 10, 21, 2, 1, '#e83a5a'); rect(f, 8, 13, 2, 2, '#e83a3a');
      // dibujo infantil del cometa y foto de clase
      rect(f, 4, 25, 8, 6, '#f4f0e6'); rect(f, 5, 26, 1, 1, '#ffe23c'); for (let k = 0; k < 4; k++) rect(f, 6 + k, 26 + k * 0.5, 1, 1, '#3a8ae8'); rect(f, 4, 31, 8, 1, '#c8c0a8');
      rect(f, 9, 33, 5, 4, '#a8c8e8'); rect(f, 10, 34, 1, 1, '#f2c6a0'); rect(f, 12, 34, 1, 1, '#f2c6a0'); rect(f, 9, 36, 5, 1, '#6a8a4a');
      // menú de pizza
      rect(f, 3, 3, 5, 7, '#c8283c'); rect(f, 4, 4, 3, 2, '#ffe15a'); rect(f, 4, 7, 3, 1, '#f4f0e6');
      rect(f, 0, h - 2, w, 2, '#3a3630');
    });
    // caja de cereales y pan encima
    box(x, P, 0.15, 0.35, 0.5, 0.6, 40, 50, '#f0c020', '#e8a020', '#b87810');
    const [cx, cy] = P(0.15, 0.6, 48); rect(x, cx + 1, cy, 4, 2, '#3a6ab0'); rect(x, cx + 2, cy + 3, 2, 2, '#c8283c');
    box(x, P, 0.55, 0.4, 0.9, 0.7, 40, 45, '#e8c890', '#d8b070', '#a87e40');
  },

  // Cubo de basura de pedal y escoba apoyada; calendario lo pinta la pared
  cjBasura(o) {
    const { x, P } = o;
    box(x, P, 0.2, 0.4, 0.65, 0.8, 0, 14, '#d8ccb0', '#c8bca0', '#9a9080');
    const [lx, ly] = P(0.2, 0.8, 14); rect(x, lx, ly - 1, 8, 1, '#e8dcc0'); rect(x, lx + 3, ly + 13, 3, 1, '#5a5048');
    const [px, py] = P(0.3, 0.8, 9); rect(x, px, py, 5, 1, '#b0a490');
    // escoba
    const [bx, by] = P(0.85, 0.35, 0); line(x, bx, by - 4, bx - 4, by - 40, '#c89a5a'); for (let k = 0; k < 6; k++) rect(x, bx - 2 + k, by - 6, 1, 6, k % 2 ? '#d8b048' : '#a87e30'); rect(x, bx - 2, by - 7, 6, 1, '#c8283c');
  },

  // Mesa de la cocina de formica y patas cromadas; p.part L | R. La L lleva la lámpara colgante.
  cjMesaCocina(o, p) {
    const { x, ex, P } = o, L = p.part !== 'R';
    for (const a of L ? [0.08] : [0.86]) for (const b of [0.3, 0.8]) { const [lx, ly] = P(a, b, 0); rect(x, lx, ly - 13, 1, 13, '#d8dce4'); rect(x, lx + 1, ly - 13, 1, 13, '#8a909a'); }
    const a0 = L ? 0.02 : 0, a1 = L ? 1 : 0.98;
    top(o, a0, a1, 0.2, 0.9, 15, '#f0e0b0');
    for (let k = 0; k < 12; k++) { const [bx, by] = P(a0 + hash2(k, 1, 9) * (a1 - a0), 0.25 + hash2(k, 2, 9) * 0.6, 15); const cc = ['#e86a3a', '#3a9aa8', '#2a2a2a'][k % 3]; rect(x, bx, by, k % 2 ? 2 : 1, 1, cc); }
    face(o, a0, a1, 0.9, 13, 15, (f, fe, w) => { rect(f, 0, 0, w, 2, '#c8ccd4'); rect(f, 0, 0, w, 1, '#f4f8fc'); for (let i = 0; i < w; i += 3) rect(f, i, 1, 1, 1, '#9aa0a8'); });
    if (L) {
      // frutero, servilletero y salero
      const [fx, fy] = P(0.3, 0.55, 15); rect(x, fx, fy - 2, 8, 2, '#c8a060'); rect(x, fx + 1, fy - 4, 2, 2, '#e83a3a'); rect(x, fx + 3, fy - 5, 2, 3, '#f0d020'); rect(x, fx + 5, fy - 4, 2, 2, '#e88a2a'); rect(x, fx + 4, fy - 6, 1, 1, '#3a8a3a');
      const [nx, ny] = P(0.8, 0.45, 15); rect(x, nx, ny - 4, 3, 4, '#f4f0e6'); rect(x, nx - 1, ny - 1, 5, 1, '#c8a060');
      // lámpara colgante de cristal naranja
      const [hx, hy] = P(1.0, 0.55, 44);
      rect(x, hx, hy - 30, 1, 30, '#2a2a2a');
      for (let j = 0; j < 7; j++) { const ww = 4 + j * 1.6; rect(x, hx - ww / 2 + 0.5, hy + j, ww, 1, j < 2 ? '#a8501a' : '#d8702a'); rect(ex, hx - ww / 2 + 0.5, hy + j, ww, 1, j < 2 ? '#ffb060' : '#ffd090'); }
      rect(x, hx - 7, hy + 7, 15, 1, '#7a3a10'); rect(ex, hx - 3, hy + 7, 7, 1, '#fff4c0');
    } else {
      // taza de mamá, el periódico y la cena tapada con papel de aluminio
      const [mx, my] = P(0.15, 0.4, 15); rect(x, mx, my - 4, 3, 4, '#f4f0e6'); rect(x, mx + 3, my - 3, 1, 2, '#f4f0e6'); rect(x, mx, my - 4, 3, 1, '#5a3a20'); rect(x, mx, my - 2, 3, 1, '#3a6ab0');
      const [px, py] = P(0.35, 0.7, 15); rect(x, px, py - 1, 8, 2, '#e8e4d8'); rect(x, px + 1, py - 1, 6, 1, '#4a4a4a');
      const [dx, dy] = P(0.65, 0.45, 15); rect(x, dx - 1, dy - 1, 8, 1, '#f4f0e6'); rect(x, dx, dy - 3, 6, 2, '#c8ccd4'); rect(x, dx + 1, dy - 3, 2, 1, '#f0f4f8');
    }
  },

  // Silla de cocina cromada con asiento de vinilo; p.back = respaldo hacia la cámara
  cjSillaCocina(o, p) {
    const { x, P } = o, c = p.color || '#c8383a';
    for (const a of [0.25, 0.72]) { const [lx, ly] = P(a, 0.75, 0); rect(x, lx, ly - 10, 1, 10, '#d8dce4'); rect(x, lx + 1, ly - 10, 1, 10, '#8a909a'); }
    box(x, P, 0.2, 0.4, 0.8, 0.8, 10, 12, shade(c, 0.2), c, shade(c, -0.3));
    const bb = p.back ? 0.82 : 0.4;
    for (const a of [0.24, 0.72]) { const [sx, sy] = P(a, bb, 12); rect(x, sx, sy - 12, 1, 12, '#c8ccd4'); }
    box(x, P, 0.2, bb - 0.05, 0.8, bb, 18, 25, shade(c, 0.15), c, shade(c, -0.3));
    const [hx, hy] = P(0.25, bb, 24); rect(x, hx, hy, 9, 1, shade(c, 0.35)); for (let i = 1; i < 9; i += 3) rect(x, hx + i, hy + 3, 1, 1, shade(c, -0.35));
  },

  // Perchero junto a la puerta con abrigos, bufanda y paraguas
  cjPerchero(o) {
    const { x, P } = o;
    const [bx, by] = P(0.5, 0.6, 0);
    rect(x, bx - 4, by - 1, 9, 1, '#3a2414'); rect(x, bx, by - 46, 2, 46, '#6a4024'); rect(x, bx + 1, by - 46, 1, 46, '#4a2a18'); rect(x, bx - 1, by - 49, 4, 3, '#7a4a2a');
    // abrigo azul marino de mamá
    for (let j = 0; j < 24; j++) { const ww = 6 + Math.round(j * 0.25); rect(x, bx - ww, by - 44 + j, ww, 1, j % 5 === 0 ? '#2a3a6a' : '#1e2a50'); }
    rect(x, bx - 4, by - 38, 1, 1, '#d8b048'); rect(x, bx - 4, by - 33, 1, 1, '#d8b048');
    // bufanda de rayas y gorro
    for (let j = 0; j < 18; j++) rect(x, bx + 2, by - 43 + j, 2, 1, j % 4 < 2 ? '#e8a030' : '#c8402a');
    rect(x, bx + 2, by - 49, 5, 3, '#3a8a5a'); rect(x, bx + 3, by - 50, 3, 1, '#4aa06a');
    // paraguas apoyado
    line(x, bx + 6, by - 1, bx + 9, by - 22, '#2a2a30'); for (let k = 0; k < 5; k++) rect(x, bx + 6 + k * 0.4, by - 20 + k * 3, 3, 3, '#3a6ab0');
    rect(x, bx + 8, by - 23, 2, 2, '#c8a060');
  },

  // ---------------------------------------------------------------- pasillo
  // Barandilla del hueco de la escalera (a lo largo de x, al fondo del hueco); p.poste = poste de arranque a la derecha
  cjBaranda(o, p) {
    const { x, P } = o, b = 0.7;
    for (let i = 0; i < 16; i += 3) { const [sx, sy] = P(i / 16, b, 0); rect(x, sx + 1, sy - 18, 1, 18, '#f0ead8'); rect(x, sx + 2, sy - 18, 1, 18, '#c8c0aa'); }
    const [ax, ay] = P(0, b, 19); rect(x, ax, ay, 16, 2, '#5a3420'); rect(x, ax, ay, 16, 1, '#9a6a3e');
    const [fx, fy] = P(0, b, 1); rect(x, fx, fy, 16, 2, '#6a4428');
    if (p.poste) { const [nx, ny] = P(0.9, b, 0); rect(x, nx - 1, ny - 24, 4, 24, '#6a4024'); rect(x, nx - 1, ny - 24, 1, 24, '#8a5a34'); rect(x, nx - 2, ny - 27, 6, 3, '#5a3420'); rect(x, nx - 1, ny - 29, 4, 2, '#7a4a2a'); }
  },
  // Consola del pasillo: lámpara, cuenco de llaves y la guía telefónica
  cjConsola(o, p) {
    const { x, ex, P } = o, c = '#7a4a2a';
    for (const a of [0.1, 0.84]) box3(x, P, a, 0.35, a + 0.06, 0.75, 0, 16, '#4a2a18');
    box(x, P, 0.04, 0.3, 0.96, 0.8, 16, 19, shade(c, 0.12), c, shade(c, -0.3));
    face(o, 0.1, 0.9, 0.78, 11, 16, (f, fe, w, h) => { veta(f, 0, 0, w, h, c, 51); rect(f, w / 2 - 1, 2, 2, 1, '#d8b048'); });
    const [gx, gy] = P(0.12, 0.6, 19); rect(x, gx, gy - 2, 7, 2, '#f0d020'); rect(x, gx, gy - 2, 7, 1, '#e8c010'); 
    const [kx, ky] = P(0.55, 0.65, 19); rect(x, kx, ky - 1, 4, 1, '#c8a060'); rect(x, kx + 1, ky - 2, 2, 1, '#d8dce4');
    // lámpara de mesa con pantalla plisada
    const [lx, ly] = P(0.72, 0.5, 19);
    rect(x, lx - 2, ly - 6, 5, 6, '#3a6a8a'); rect(x, lx - 1, ly - 7, 3, 1, '#5a8aaa'); rect(x, lx, ly - 11, 1, 4, '#d8b048');
    for (let j = 0; j < 8; j++) { const ww = 6 + Math.round(j * 0.6); rect(x, lx - ww / 2, ly - 19 + j, ww, 1, j % 2 ? '#f0e8d0' : '#e0d4b4'); rect(ex, lx - ww / 2, ly - 19 + j, ww, 1, '#fff0c8'); }
    void p;
  },
  // Cesto de la ropa sucia (con un calcetín que intenta escapar)
  cjCesto(o) {
    const { x, P } = o;
    box(x, P, 0.2, 0.35, 0.8, 0.8, 0, 14, '#c8a878', '#b8945e', '#8a6a40');
    face(o, 0.2, 0.8, 0.8, 0, 14, (f, fe, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) rect(f, i, j, 1, 1, (i + j) % 3 ? '#b8945e' : '#8a6a40'); rect(f, 0, 0, w, 2, '#d8b888'); });
    const [tx, ty] = P(0.25, 0.55, 14); rect(x, tx, ty - 3, 4, 3, '#3a6ab0'); rect(x, tx + 4, ty - 4, 3, 4, '#f4f0e6'); rect(x, tx + 7, ty - 2, 2, 2, '#c8283c');
    const [sx, sy] = P(0.8, 0.8, 10); rect(x, sx, sy, 2, 6, '#f4f0e6'); rect(x, sx, sy + 5, 4, 2, '#f4f0e6'); rect(x, sx, sy + 1, 2, 1, '#c8283c');
  },

  // ---------------------------------------------------------------- habitación de Jason
  // Cama individual pegada a la pared (2×2 tiles), edredón espacial
  cjCama(o) {
    const { x, P } = o;
    // somier y patas
    box(x, P, 0.08, 0.15, 1.92, 1.85, 0, 6, '#6a4428', '#5a3820', '#3a2414');
    // colchón y edredón
    box(x, P, 0.12, 0.12, 1.88, 1.88, 6, 12, '#1e2a5a', '#1a2450', '#121a3a');
    const q = rng(61);
    for (let k = 0; k < 26; k++) { const [sx, sy] = P(0.2 + q() * 1.6, 0.2 + q() * 1.6, 12); rect(x, sx, sy, 1, 1, q() > 0.7 ? '#ffe23c' : '#e8ecff'); }
    // planeta con anillos y cometa bordados
    const [px, py] = P(1.2, 1.0, 12); rect(x, px, py - 1, 4, 3, '#e86a2a'); rect(x, px - 2, py, 8, 1, '#f0d020');
    const [cx, cy] = P(0.6, 0.6, 12); for (let s = 0; s < 6; s++) rect(x, cx + s, cy + s * 0.4, 1, 1, s < 2 ? '#ffffff' : '#7ab0ff');
    face(o, 0.12, 1.88, 1.88, 3, 12, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#1a2450');
      for (let i = 0; i < w; i++) { const wave = Math.round(Math.sin(i * 0.5) * 1.2); rect(f, i, h - 2 + wave, 1, 2, '#121a3a'); }
      for (let i = 2; i < w; i += 5) rect(f, i, 2 + (i % 3), 1, 1, '#ffe23c');
      rect(f, 0, 0, w, 1, '#3a4a8a');
    });
    // almohada arrugada y cabecero de madera
    box(x, P, 0.2, 0.3, 0.6, 1.5, 12, 15, '#f4f0e6', '#e0dccc', '#b8b4a4');
    const [wx, wy] = P(0.3, 1.5, 15); rect(x, wx, wy - 1, 4, 1, '#ffffff');
    box(x, P, 0.02, 0.1, 0.14, 1.9, 0, 24, '#8a5a34', '#7a4a2a', '#5a3420');
    face(o, 0.02, 0.14, 1.9, 0, 24, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#7a4a2a'); rect(f, 0, 0, w, 2, '#a87040'); });
    box(x, P, 1.86, 0.1, 1.98, 1.9, 0, 15, '#8a5a34', '#7a4a2a', '#5a3420');
    // cómic abierto y cascos sobre la cama; caja debajo
    const [kx, ky] = P(1.3, 1.5, 12); rect(x, kx, ky - 1, 7, 2, '#f4f0e6'); rect(x, kx, ky - 1, 3, 2, '#e83a3a'); rect(x, kx + 4, ky - 1, 3, 2, '#3a8ae8');
    const [hx, hy] = P(0.9, 1.3, 12); rect(x, hx, hy - 2, 1, 2, '#e8792b'); rect(x, hx + 4, hy - 2, 1, 2, '#e8792b'); rect(x, hx, hy - 3, 5, 1, '#2b2b33');
    const [ux, uy] = P(1.5, 1.88, 4); rect(x, ux, uy - 2, 8, 3, '#c89a5a'); rect(x, ux + 1, uy - 2, 3, 1, '#f4f0e6');
  },

  // Mesilla de noche: p.v = jason (radiodespertador 3:33, walkman y cintas) | mama (lámpara, foto, vaso) | mama2 (despertador, libro, crema)
  cjMesitaNoche(o, p) {
    const { x, ex, P } = o, c = p.v === 'jason' ? '#8a5a34' : '#e8dcc8';
    box(x, P, 0.18, 0.25, 0.82, 0.8, 0, 13, shade(c, 0.12), c, shade(c, -0.3));
    face(o, 0.1, 0.9, 0.8, 0, 13, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); rect(f, 1, 1, w - 2, 4, shade(c, 0.08)); rect(f, 1, 6, w - 2, 5, shade(c, 0.08)); rect(f, 1, 5, w - 2, 1, shade(c, -0.25)); knob(f, w / 2, 3, '#d8b048'); knob(f, w / 2, 8, '#d8b048'); rect(f, 0, h - 2, w, 2, shade(c, -0.4)); });
    if (p.v === 'jason') {
      const [rx, ry] = P(0.12, 0.6, 13); rect(x, rx, ry - 7, 13, 7, '#2a2a30'); rect(x, rx, ry - 7, 13, 1, '#4a4a52'); rect(x, rx + 1, ry - 6, 11, 5, '#140808');
      pixelText(ex, '333', rx + 1, ry - 6, '#ff3a2a'); rect(ex, rx + 4, ry - 5, 1, 1, '#ff3a2a'); rect(ex, rx + 4, ry - 3, 1, 1, '#ff3a2a'); rect(x, rx + 10, ry - 9, 1, 2, '#a8acb4');
      // cintas apiladas y el walkman encima del radiodespertador
      for (let k = 0; k < 2; k++) { rect(x, rx + 1 + k, ry - 9 - k * 2, 6, 2, ['#f4f0e6', '#c8283c'][k]); rect(x, rx + 2 + k, ry - 9 - k * 2, 4, 1, '#888'); }
      rect(x, rx + 8, ry - 12, 4, 5, '#ffd020'); rect(x, rx + 9, ry - 11, 2, 2, '#2a2a2a'); rect(x, rx + 9, ry - 11, 1, 1, '#c8c8d0'); rect(x, rx + 8, ry - 13, 4, 1, '#2b2b33');
    } else if (p.v === 'mama') {
      const [lx, ly] = P(0.5, 0.45, 13);
      rect(x, lx - 2, ly - 7, 5, 7, '#c8b0d8'); rect(x, lx - 1, ly - 8, 3, 1, '#d8c8e8'); rect(x, lx, ly - 11, 1, 3, '#d8b048');
      for (let j = 0; j < 8; j++) { const ww = 7 + Math.round(j * 0.7); for (let i = 0; i < ww; i++) { rect(x, lx - ww / 2 + i, ly - 19 + j, 1, 1, (i % 2) ? '#f4ecd8' : '#e8dcc0'); } rect(ex, lx - ww / 2, ly - 19 + j, ww, 1, '#fff2d0'); }
      const [fx, fy] = P(0.2, 0.75, 13); rect(x, fx, fy - 6, 4, 6, '#d8b048'); rect(x, fx + 1, fy - 5, 2, 4, '#a8c0d0'); rect(x, fx + 1, fy - 4, 2, 1, '#f2c6a0');
      const [gx, gy] = P(0.75, 0.75, 13); rect(x, gx, gy - 4, 2, 4, '#b8d8e8'); rect(x, gx, gy - 2, 2, 2, '#7aa8c0');
    } else {
      const [cx, cy] = P(0.25, 0.6, 13); rect(x, cx, cy - 5, 5, 5, '#c8283c'); rect(x, cx + 1, cy - 4, 3, 3, '#f4f0e6'); rect(x, cx + 2, cy - 4, 1, 2, '#2a2a2a'); rect(x, cx, cy - 7, 2, 2, '#d8b048'); rect(x, cx + 3, cy - 7, 2, 2, '#d8b048');
      const [bx, by] = P(0.55, 0.7, 13); rect(x, bx, by - 2, 6, 2, '#3a6a4a'); rect(x, bx, by - 2, 6, 1, '#f4f0e6'); rect(x, bx + 1, by - 3, 5, 1, '#8a2a3a');
      const [hx, hy] = P(0.7, 0.4, 13); rect(x, hx, hy - 4, 2, 4, '#f0c8d0'); rect(x, hx, hy - 5, 2, 1, '#f4f0e6');
    }
  },

  // Escritorio de Jason (p.part L: tele portátil y consola PULSAR · R: flexo, deberes y bote de lápices)
  cjEscritorio(o, p) {
    const { x, ex, P } = o, L = p.part !== 'R', c = '#c8a878';
    const a0 = L ? 0.04 : 0, a1 = L ? 1 : 0.96;
    if (L) box3(x, P, 0.06, 0.3, 0.5, 0.85, 0, 16, '#b89868'); else box3(x, P, 0.86, 0.3, 0.94, 0.85, 0, 16, '#a88858');
    if (L) face(o, 0.06, 0.5, 0.85, 0, 16, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#b89868'); for (const j of [1, 6, 11]) { rect(f, 1, j, w - 2, 4, '#c8a878'); rect(f, w / 2 - 1, j + 1, 2, 1, '#6a4a2a'); } });
    box(x, P, a0, 0.2, a1, 0.9, 16, 18, shade(c, 0.12), c, shade(c, -0.3));
    if (L) {
      // tele portátil con un juego de naves en pantalla
      box(x, P, 0.15, 0.3, 0.75, 0.75, 18, 30, '#e8e4dc', '#d8d4cc', '#a8a49c');
      face(o, 0.15, 0.75, 0.75, 18, 30, (f, fe, w, h) => {
        rect(f, 0, 0, w, h, '#d8d4cc'); rect(f, 1, 1, w - 4, h - 3, '#1a1a20'); rect(f, 2, 2, w - 6, h - 5, '#0a1028');
        rect(fe, 2, 2, w - 6, h - 5, '#0a0830'); rect(fe, 3, 3, 1, 1, '#ffffff'); rect(fe, 6, 4, 1, 1, '#ffffff'); rect(fe, 3, h - 5, 2, 1, '#40ff60'); rect(fe, 4, h - 6, 1, 1, '#40ff60'); rect(fe, 5, 3, 1, 1, '#ff3cac'); rect(fe, 4, 5, 1, 1, '#ffe23c');
        rect(f, w - 2, 2, 1, 1, '#3a3a3a'); rect(f, w - 2, 5, 1, 1, '#3a3a3a');
      });
      const [ax, ay] = P(0.6, 0.5, 30); line(x, ax, ay, ax + 3, ay - 9, '#a8acb4');
      // consola PULSAR y joystick
      box(x, P, 0.1, 0.78, 0.7, 0.95, 18, 21, '#2a2a30', '#1a1a20', '#101014');
      face(o, 0.1, 0.7, 0.95, 18, 21, (f, fe, w) => { rect(f, 0, 0, w, 3, '#1a1a20'); rect(f, 0, 1, w, 1, '#c8283c'); rect(f, w - 3, 0, 2, 1, '#e86a2a'); rect(fe, 1, 0, 1, 1, '#ff3030'); });
      const [jx, jy] = P(0.85, 0.75, 18); rect(x, jx - 2, jy - 2, 5, 2, '#1a1a20'); rect(x, jx, jy - 6, 1, 4, '#2a2a2a'); rect(x, jx - 1, jy - 7, 3, 2, '#c8283c'); rect(x, jx + 2, jy - 3, 1, 1, '#e8792b');
    } else {
      // flexo, cuaderno, bote de lápices y una maqueta de cohete
      const [lx, ly] = P(0.75, 0.4, 18);
      rect(x, lx - 2, ly - 1, 5, 1, '#2a6a8a'); line(x, lx, ly - 1, lx - 2, ly - 10, '#2a6a8a'); line(x, lx - 2, ly - 10, lx - 7, ly - 13, '#2a6a8a');
      rect(x, lx - 11, ly - 14, 6, 3, '#3a8aaa'); rect(x, lx - 10, ly - 12, 4, 1, '#5aaac8'); rect(ex, lx - 10, ly - 11, 4, 1, '#fff4c0');
      const [nx, ny] = P(0.1, 0.65, 18); rect(x, nx, ny - 1, 8, 2, '#f4f0e6'); for (let i = 1; i < 8; i += 2) rect(x, nx + i, ny - 1, 1, 1, '#8ab0d8'); rect(x, nx + 2, ny - 2, 5, 1, '#e8792b');
      const [px, py] = P(0.15, 0.35, 18); rect(x, px, py - 4, 3, 4, '#c8283c'); rect(x, px, py - 6, 1, 2, '#ffe23c'); rect(x, px + 2, py - 7, 1, 3, '#3a8ae8');
      const [rx, ry] = P(0.45, 0.3, 18); rect(x, rx, ry - 12, 2, 12, '#f4f0e6'); rect(x, rx, ry - 14, 2, 2, '#c8283c'); rect(x, rx - 1, ry - 3, 4, 3, '#c8283c'); rect(x, rx, ry - 9, 2, 1, '#3a6ab0');
    }
  },
  // Silla giratoria de escritorio vista por detrás
  cjSillaEsc(o, p) {
    const { x, P } = o, c = p.color || '#3a6ab0';
    const [bx, by] = P(0.5, 0.6, 0);
    rect(x, bx - 5, by - 1, 11, 1, '#2a2a2e'); for (const d of [-5, 0, 5]) rect(x, bx + d, by - 1, 2, 2, '#1a1a1e');
    rect(x, bx, by - 10, 2, 9, '#8a8a94');
    box(x, P, 0.2, 0.35, 0.8, 0.75, 10, 13, shade(c, 0.2), c, shade(c, -0.3));
    const bb = p.front ? 0.42 : 0.82;
    box(x, P, 0.22, bb - 0.1, 0.78, bb, 13, 26, shade(c, 0.2), c, shade(c, -0.3));
    const [sx, sy] = P(0.3, bb, 24); rect(x, sx, sy, 7, 1, shade(c, 0.35)); for (let i = 1; i < 8; i += 2) rect(x, sx + i, sy + 6, 1, 6, shade(c, -0.15));
    // chaqueta vaquera colgada del respaldo
    rect(x, sx - 1, sy + 1, 10, 6, '#4a6a9a'); rect(x, sx + 3, sy + 1, 1, 6, '#2a4a7a'); rect(x, sx, sy + 7, 2, 3, '#4a6a9a'); rect(x, sx + 7, sy + 7, 2, 3, '#4a6a9a');
  },
  // Estantería de Jason: cómics, cintas, muñecos, trofeo y lámpara de lava (p.light 'power')
  cjEstanteJ(o) {
    const { x, ex, P } = o, c = '#a87e4e';
    box(x, P, 0.06, 0.25, 0.94, 0.8, 0, 44, shade(c, 0.12), c, shade(c, -0.3));
    face(o, 0.06, 0.94, 0.8, 0, 44, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(c, -0.15)); rect(f, 1, 1, w - 2, h - 2, '#4a3020');
      const shelves = [11, 22, 33]; for (const j of shelves) { rect(f, 0, j, w, 2, c); rect(f, 0, j, w, 1, shade(c, 0.25)); }
      rect(f, 0, 0, 1, h, c); rect(f, w - 1, 0, 1, h, shade(c, -0.25)); rect(f, 0, 0, w, 1, shade(c, 0.25));
      // lámpara de lava
      rect(f, 2, 5, 3, 6, '#2a1a3a'); rect(fe, 2, 5, 3, 6, '#ff3cac'); rect(fe, 3, 6, 1, 2, '#ffd0f0'); rect(fe, 2, 9, 2, 1, '#ffa0e0'); rect(f, 2, 4, 3, 1, '#c8ccd4'); rect(f, 1, 10, 5, 1, '#c8ccd4');
      // trofeo de béisbol infantil y nave de juguete
      rect(f, 8, 6, 3, 3, '#d8b048'); rect(f, 9, 9, 1, 1, '#d8b048'); rect(f, 8, 10, 3, 1, '#5a3a22'); rect(f, 12, 8, 2, 2, '#c8ccd4'); rect(f, 11, 9, 1, 1, '#c8283c');
      // cintas de casete en fila
      const cc = ['#f4f0e6', '#2a2a2a', '#c8283c', '#3a6ab0', '#f0d020', '#40a050', '#e070d0'];
      for (let i = 2; i < w - 2; i++) { rect(f, i, 14, 1, 7, cc[i % cc.length]); rect(f, i, 16, 1, 1, '#888'); }
      // cómics apilados y muñecos
      for (let k = 0; k < 5; k++) rect(f, 2, 31 - k, 7, 1, ['#e83a3a', '#3a8ae8', '#f0d020', '#40c060', '#e070d0'][k]);
      rect(f, 11, 27, 2, 5, '#3a6ab0'); rect(f, 11, 26, 2, 1, '#f2c6a0'); rect(f, 13, 28, 1, 4, '#c8283c'); rect(f, 13, 27, 1, 1, '#d8dce4');
      // juegos de mesa abajo
      rect(f, 2, 36, w - 4, 3, '#c8283c'); rect(f, 2, 39, w - 4, 3, '#2a6ab0'); rect(f, 3, 37, 4, 1, '#ffe23c'); rect(f, 3, 40, 3, 1, '#f4f0e6');
    });
    // maqueta del cometa encima
    const [mx, my] = P(0.5, 0.5, 44); rect(x, mx - 1, my - 3, 3, 3, '#e8f4ff'); for (let s = 0; s < 6; s++) rect(x, mx + 2 + s, my - 2 + s * 0.3, 1, 1, '#7ab0ff'); rect(x, mx, my, 1, 1, '#5a5a5a');
  },
  // Puf de vinilo rojo
  cjPuf(o, p) {
    const { x, P } = o, c = p.color || '#c8283c';
    const [cx, cy] = P(0.5, 0.6, 0);
    for (let j = 0; j < 11; j++) { const ww = Math.round(14 - Math.abs(j - 7) * (j < 7 ? 1.1 : 1.6)); rect(x, cx - ww / 2, cy - 11 + j, ww, 1, j < 3 ? shade(c, 0.25) : j > 8 ? shade(c, -0.3) : c); }
    rect(x, cx - 3, cy - 9, 2, 1, shade(c, 0.5)); rect(x, cx + 1, cy - 6, 3, 1, shade(c, -0.15));
  },
  // Montón de ropa, pelota de baloncesto y zapatillas
  cjRopa(o) {
    const { x, P } = o;
    const [cx, cy] = P(0.4, 0.6, 0);
    rect(x, cx - 5, cy - 3, 9, 3, '#3a5a8a'); rect(x, cx - 4, cy - 4, 6, 1, '#4a6a9a'); rect(x, cx - 2, cy - 6, 6, 3, '#f4f0e6'); rect(x, cx, cy - 5, 2, 1, '#c8283c'); rect(x, cx + 3, cy - 3, 3, 2, '#2a2a2a');
    const [bx, by] = P(0.85, 0.4, 0); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 10) rect(x, bx + i, by - 4 + j, 1, 1, (i === 0 || j === 0) ? '#3a1a0a' : '#e86a2a');
    const [sx, sy] = P(0.2, 0.9, 0); rect(x, sx, sy - 2, 5, 2, '#f4f0e6'); rect(x, sx, sy - 1, 5, 1, '#c8283c');
  },
  // Armario de dos puertas: p.v = jason (pegatinas) | mama (entreabierto, con vestidos)
  cjArmario(o, p) {
    const { x, P } = o, c = p.v === 'mama' ? '#e8dcc8' : '#a87e4e';
    box(x, P, 0.04, 0.25, 0.96, 0.8, 0, 48, shade(c, 0.12), c, shade(c, -0.3));
    face(o, 0.04, 0.96, 0.8, 0, 48, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(c, -0.12));
      const half = Math.floor(w / 2);
      for (const d of [0, half]) { veta(f, d + 1, 2, half - 1, h - 5, c, 71 + d); rect(f, d + 2, 4, half - 3, 16, shade(c, 0.07)); rect(f, d + 2, 23, half - 3, 18, shade(c, 0.07)); rect(f, d + 2, 4, half - 3, 1, shade(c, 0.3)); rect(f, d + 2, 23, half - 3, 1, shade(c, 0.3)); }
      knob(f, half - 2, 22, '#d8b048'); knob(f, half + 1, 22, '#d8b048');
      rect(f, 0, 0, w, 2, shade(c, 0.25)); rect(f, 0, h - 3, w, 3, shade(c, -0.45));
      if (p.v === 'mama') {
        // puerta derecha entreabierta: vestidos y la bata
        rect(f, half, 2, half - 1, h - 5, '#2a2028'); const dc = ['#c8607a', '#5a7ab0', '#f4f0e6', '#8a5a9a'];
        for (let k = 0; k < 4; k++) { rect(f, half + 1 + k * 2, 5, 2, 22 + (k % 2) * 6, dc[k]); rect(f, half + 1 + k * 2, 4, 1, 1, '#c8ccd4'); }
        rect(f, half - 1, 2, 2, h - 5, shade(c, -0.3));
      } else {
        // pegatinas del cometa y de un grupo
        rect(f, 3, 8, 4, 4, '#ffe23c'); rect(f, 4, 9, 2, 2, '#ff8a20'); rect(f, half + 3, 28, 5, 3, '#ff3cac');
      }
    });
  },

  // ---------------------------------------------------------------- habitación de mamá
  // Cama de matrimonio que avanza hacia la cámara (2 tiles de ancho, 3,4 de fondo): colcha de anillos
  cjCamaDoble(o) {
    const { x, P } = o;
    // cabecero de madera tallada
    face(o, 0.02, 1.98, 0.25, 0, 30, (f, fe, w, h) => {
      for (let i = 0; i < w; i++) { const arch = Math.round(4 * Math.sin(Math.PI * i / w)); rect(f, i, 4 - arch, 1, h - 4 + arch, '#7a4a2a'); rect(f, i, 4 - arch, 1, 1, '#a87040'); }
      rect(f, 3, 10, w - 6, 12, '#6a3e22'); for (let i = 5; i < w - 5; i += 4) rect(f, i, 12, 2, 8, '#8a5a34');
      rect(f, 0, 0, 2, h, '#5a3420'); rect(f, w - 2, 0, 2, h, '#5a3420'); rect(f, 0, 0, 2, 2, '#a87040'); rect(f, w - 2, 0, 2, 2, '#a87040');
    });
    box(x, P, 0.1, 0.25, 1.9, 3.3, 0, 7, '#6a4428', '#5a3820', '#3a2414');
    // colcha
    poly(x, [P(0.08, 0.3, 13), P(1.92, 0.3, 13), P(1.92, 3.3, 13), P(0.08, 3.3, 13)], '#f0e4d8');
    const cols = ['#e8a8b8', '#a8c8e0', '#f0d890', '#b8d8a8'];
    for (let bj = 0; bj < 6; bj++) for (let bi = 0; bi < 7; bi++) { const a = 0.2 + bi * 0.25, b = 0.9 + bj * 0.4; const [sx, sy] = P(a, b, 13); rect(x, sx, sy, 3, 1, cols[(bi + bj) % 4]); rect(x, sx + 1, sy + 1, 1, 1, cols[(bi + bj + 1) % 4]); }
    face(o, 0.08, 1.92, 3.3, 3, 13, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, '#e8dccc'); for (let i = 0; i < w; i += 4) { rect(f, i, 2, 3, 1, cols[(i / 4) % 4]); rect(f, i + 1, 5, 2, 1, cols[(i / 4 + 2) % 4]); }
      for (let i = 0; i < w; i++) if (i % 3 === 0) rect(f, i, h - 1, 1, 1, '#c8bcac');
      rect(f, 0, 0, w, 1, '#fffaf0');
    });
    // manta doblada a los pies y almohadas con volante
    poly(x, [P(0.1, 2.6, 14), P(1.9, 2.6, 14), P(1.9, 3.1, 14), P(0.1, 3.1, 14)], '#7a8ab0');
    const [mx, my] = P(0.1, 3.1, 14); rect(x, mx, my, 29, 1, '#5a6a90');
    for (const a of [0.2, 1.05]) { box(x, P, a, 0.35, a + 0.75, 0.85, 13, 17, '#fbf8f0', '#ece8dc', '#c8c4b8'); const [px, py] = P(a, 0.85, 14); for (let i = 0; i < 12; i += 2) rect(x, px + i, py, 1, 1, '#e8c8d0'); }
    // pie de cama
    box(x, P, 0.04, 3.25, 1.96, 3.38, 0, 12, '#8a5a34', '#7a4a2a', '#5a3420');
    face(o, 0.04, 1.96, 3.38, 0, 12, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#7a4a2a'); rect(f, 0, 0, w, 1, '#a87040'); for (let i = 3; i < w - 2; i += 4) rect(f, i, 3, 2, 6, '#6a3e22'); });
    // zapatillas de estar por casa
    const [zx, zy] = P(1.95, 3.7, 0); rect(x, zx, zy - 2, 4, 2, '#e8a8b8'); rect(x, zx + 5, zy - 1, 4, 2, '#e8a8b8'); rect(x, zx + 1, zy - 3, 2, 1, '#f4f0e6');
  },
  // Tocador (p.part L: espejo con fotos, perfumes · R: cómoda con el cajón cerrado con llave)
  cjTocador(o, p) {
    const { x, ex, P } = o, L = p.part !== 'R', c = '#f0e6d4';
    const a0 = L ? 0.04 : 0, a1 = L ? 1 : 0.96;
    box(x, P, a0, 0.25, a1, 0.85, 0, 18, shade(c, 0.08), c, shade(c, -0.3));
    face(o, a0, a1, 0.85, 0, 18, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, shade(c, -0.1));
      for (const j of L ? [1, 7, 12] : [1, 7, 12]) { rect(f, 1, j, w - 2, 5, c); rect(f, 1, j, w - 2, 1, '#fffaf0'); }
      for (const j of [3, 9, 14]) { knob(f, Math.floor(w / 2), j, '#d8b048'); knob(f, Math.floor(w / 2) - 1, j, '#b89038'); }
      if (!L) { rect(f, Math.floor(w / 2) - 1, 2, 3, 3, '#b89038'); rect(f, Math.floor(w / 2), 3, 1, 2, '#1a1010'); rect(f, Math.floor(w / 2) - 3, 5, 7, 1, '#d8ccb8'); }
      rect(f, 0, h - 2, w, 2, shade(c, -0.45));
    });
    box(x, P, a0 - 0.02, 0.2, a1 + 0.02, 0.88, 18, 19, '#fffaf0', shade(c, -0.05), shade(c, -0.3));
    if (L) {
      // espejo ovalado con fotos metidas en el marco
      face(o, 0.15, 0.95, 0.3, 19, 46, (f, fe, w, h) => {
        const cx = w / 2, cy = h / 2;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = ((i - cx + 0.5) / (w / 2)) ** 2 + ((j - cy + 0.5) / (h / 2)) ** 2; if (d <= 1) rect(f, i, j, 1, 1, d > 0.78 ? '#d8b048' : d > 0.7 ? '#8a6a20' : mixHex('#8aa0b8', '#c8d8e8', (i + j) / (w + h))); }
        for (let k = 0; k < 4; k++) rect(f, 3 + k, 6 + k, 1, 1, '#f4faff');
        rect(f, 1, 10, 4, 5, '#f4f0e6'); rect(f, 2, 11, 2, 2, '#c8a080'); rect(f, w - 5, 14, 4, 5, '#f4f0e6'); rect(f, w - 4, 15, 2, 2, '#a8c0d8');
      });
      const [px, py] = P(0.2, 0.6, 19); rect(x, px, py - 5, 2, 5, '#f0a8c0'); rect(x, px, py - 6, 2, 1, '#d8b048'); rect(x, px + 3, py - 4, 3, 4, '#a8e0d8'); rect(x, px + 4, py - 5, 1, 1, '#c8ccd4'); rect(x, px + 7, py - 3, 2, 3, '#e8c060');
      const [bx, by] = P(0.75, 0.7, 19); rect(x, bx, by - 1, 1, 1, '#c8c8d0'); rect(x, bx + 2, by - 1, 1, 1, '#c8c8d0'); void ex;
    } else {
      // joyero de música y cepillo
      const [jx, jy] = P(0.15, 0.6, 19); rect(x, jx, jy - 5, 8, 5, '#8a3a4a'); rect(x, jx, jy - 5, 8, 1, '#a85a6a'); rect(x, jx + 3, jy - 3, 2, 1, '#d8b048');
      const [cx, cy] = P(0.7, 0.7, 19); rect(x, cx, cy - 1, 5, 1, '#c8a060'); rect(x, cx + 5, cy - 2, 2, 2, '#7a4a2a');
      // marco de foto boca abajo
      const [fx, fy] = P(0.6, 0.4, 19); rect(x, fx, fy - 1, 5, 1, '#5a3a22');
    }
  },
  // Uniforme de enfermera en su galán de noche: cofia, estetoscopio y placa
  cjUniforme(o) {
    const { x, P } = o;
    const [bx, by] = P(0.5, 0.6, 0);
    rect(x, bx - 4, by - 1, 9, 1, '#3a2414'); rect(x, bx, by - 40, 1, 40, '#5a3a22');
    rect(x, bx - 6, by - 38, 13, 1, '#7a5a3a');
    // vestido blanco
    for (let j = 0; j < 26; j++) { const ww = 9 + Math.round(j * 0.22); rect(x, bx - Math.floor(ww / 2), by - 37 + j, ww, 1, j % 6 === 0 ? '#e8e8e4' : '#f8f8f4'); }
    rect(x, bx - 1, by - 37, 3, 2, '#d8d8d4'); for (const j of [-32, -27, -22]) rect(x, bx, by + j, 1, 1, '#c8c8c0');
    rect(x, bx - 5, by - 23, 11, 1, '#d0d0c8');
    // placa y estetoscopio
    rect(x, bx + 2, by - 33, 3, 2, '#2a5a9a'); rect(x, bx + 2, by - 33, 3, 1, '#f4f0e6');
    for (let k = 0; k < 7; k++) rect(x, bx - 3 + (k < 4 ? 0 : k - 3), by - 36 + k, 1, 1, '#2a2a30'); rect(x, bx + 1, by - 29, 2, 2, '#a8acb4');
    // cofia con raya azul
    rect(x, bx - 3, by - 44, 7, 3, '#ffffff'); rect(x, bx - 3, by - 43, 7, 1, '#3a6ab0'); rect(x, bx - 2, by - 45, 5, 1, '#f4f4f0');
    // zuecos
    rect(x, bx - 5, by - 2, 4, 2, '#f4f4f0'); rect(x, bx + 2, by - 2, 4, 2, '#f4f4f0');
  },
  // Secreter de mamá con cartas atadas con cinta, máquina de escribir y lámpara verde
  cjSecreter(o) {
    const { x, ex, P } = o, c = '#7a4a2a';
    box(x, P, 0.04, 0.25, 0.96, 0.85, 0, 16, shade(c, 0.12), c, shade(c, -0.3));
    face(o, 0.04, 0.96, 0.85, 0, 16, (f, fe, w, h) => { veta(f, 0, 0, w, h, c, 91); rect(f, 1, 2, w - 2, 5, shade(c, 0.1)); rect(f, 1, 8, w - 2, 6, shade(c, 0.1)); knob(f, w / 2, 4); knob(f, w / 2, 10); rect(f, 0, h - 2, w, 2, shade(c, -0.4)); });
    box(x, P, 0.02, 0.2, 0.98, 0.9, 16, 18, shade(c, 0.2), shade(c, 0.05), shade(c, -0.3));
    // casillero trasero con sobres
    box(x, P, 0.08, 0.2, 0.92, 0.35, 18, 30, shade(c, 0.1), c, shade(c, -0.3));
    face(o, 0.08, 0.92, 0.35, 18, 30, (f, fe, w, h) => { rect(f, 0, 0, w, h, '#3a2214'); for (const i of [4, 9]) rect(f, i, 0, 1, h, c); rect(f, 0, 5, w, 1, c); rect(f, 1, 1, 2, 4, '#f4f0e6'); rect(f, 5, 2, 3, 3, '#f0d8c8'); rect(f, 10, 7, 3, 4, '#c8dcf0'); rect(f, 1, 7, 2, 4, '#e8e0c8'); });
    // fajo de cartas con cinta roja
    const [lx, ly] = P(0.12, 0.7, 18); for (let k = 0; k < 4; k++) rect(x, lx + (k % 2), ly - 1 - k, 7, 1, ['#f4f0e6', '#e8e0c8', '#f0d8c8', '#e8e8f0'][k]); rect(x, lx + 3, ly - 5, 1, 5, '#c8283c'); rect(x, lx + 2, ly - 6, 3, 1, '#c8283c');
    // lámpara de banquero
    const [bx, by] = P(0.75, 0.55, 18); rect(x, bx - 2, by - 1, 5, 1, '#d8b048'); rect(x, bx, by - 6, 1, 5, '#d8b048'); rect(x, bx - 4, by - 9, 9, 3, '#2a7a4a'); rect(x, bx - 3, by - 10, 7, 1, '#3a9a5a'); rect(ex, bx - 3, by - 6, 7, 1, '#fff0c0');
  },

  // ---------------------------------------------------------------- sótano
  // Calentador de agua con llama piloto azul (p.light 'power')
  cjCalentador(o) {
    const { x, ex, P } = o, c = '#e4e0d4';
    face(o, 0.12, 0.88, 0.75, 0, 42, (f, fe, w, h) => {
      for (let i = 0; i < w; i++) { const t = i / w, sh = t < 0.2 ? 0.15 : t > 0.75 ? -0.3 : 0; rect(f, i, 2, 1, h - 4, shade(c, sh)); }
      rect(f, 0, 0, w, 3, '#b8b4a8'); rect(f, 1, 0, w - 2, 1, '#d8d4c8'); rect(f, 0, h - 3, w, 3, '#8a867a');
      // óxido y chorreones
      for (let k = 0; k < 14; k++) { const i = Math.floor(hash2(k, 1, 33) * w), j = Math.floor(10 + hash2(k, 2, 33) * (h - 14)); rect(f, i, j, 1, 1 + (k % 3), '#a8784a'); }
      rect(f, 2, 7, 7, 5, '#f4f0e6'); pixelText(f, 'HOT', 2, 7, '#c8283c'); rect(f, 2, 13, 7, 1, '#3a3a3a');
      // termostato y ventanilla de la llama
      rect(f, 4, h - 15, 4, 4, '#2a2a2a'); rect(f, 5, h - 14, 2, 2, '#c8a040');
      rect(f, 2, h - 9, 8, 5, '#1a1a1e'); rect(fe, 3, h - 7, 6, 2, '#1a2a6a'); rect(fe, 4, h - 8, 1, 2, '#4a8aff'); rect(fe, 6, h - 8, 1, 2, '#6aaaff'); rect(fe, 5, h - 9, 1, 1, '#c8e0ff'); rect(fe, 7, h - 7, 1, 1, '#3a6aff');
    });
    top(o, 0.12, 0.88, 0.3, 0.75, 42, '#c8c4b8');
    // tuberías de cobre hasta el techo
    for (const [a, cc] of [[0.3, '#c87a4a'], [0.65, '#b86a3a']]) { const [px, py] = P(a, 0.5, 42); rect(x, px, py - 30, 2, 30, cc); rect(x, px, py - 30, 1, 30, shade(cc, 0.3)); rect(x, px - 1, py - 4, 4, 2, '#8a5a3a'); }
    const [vx, vy] = P(0.72, 0.6, 30); rect(x, vx, vy, 3, 2, '#c8283c'); rect(x, vx + 1, vy - 1, 1, 1, '#c8283c');
    // bandeja con un charquito
    const [dx, dy] = P(0.05, 0.85, 0); rect(x, dx, dy - 1, 16, 1, '#7a7a84'); rect(x, dx + 3, dy - 1, 6, 1, '#4a6a7a');
  },
  // Estantería metálica: botes de pintura, tarros de conserva y cajas de Navidad
  cjEstanteMetal(o) {
    const { x, P } = o;
    for (const a of [0.08, 0.88]) { const [px, py] = P(a, 0.8, 0); rect(x, px, py - 44, 1, 44, '#8a909a'); rect(x, px + 1, py - 44, 1, 44, '#5a606a'); }
    for (const z of [2, 16, 30, 43]) { box(x, P, 0.06, 0.3, 0.94, 0.8, z, z + 1, '#a8aeb8', '#7a808a', '#5a606a'); }
    // botes de pintura
    for (let k = 0; k < 3; k++) { const [bx, by] = P(0.15 + k * 0.27, 0.6, 3); const cc = ['#e8e4d8', '#4a8ac8', '#c8a040'][k]; rect(x, bx, by - 6, 4, 6, '#a8acb4'); rect(x, bx, by - 4, 4, 3, cc); rect(x, bx, by - 7, 4, 1, '#c8ccd4'); for (let j = 0; j < 3; j++) rect(x, bx + 1, by - 4 + j, 1, 1, shade(cc, -0.3)); }
    // tarros de conserva (uno con algo verde dentro)
    for (let k = 0; k < 4; k++) { const [jx, jy] = P(0.15 + k * 0.2, 0.6, 17); const cc = ['#c8402a', '#e8a030', '#5a8a3a', '#2a5a4a'][k]; rect(x, jx, jy - 5, 3, 5, '#d8e8ec'); rect(x, jx, jy - 4, 3, 4, cc); rect(x, jx, jy - 6, 3, 1, '#d8b048'); rect(x, jx, jy - 3, 1, 1, '#f4faff'); }
    // caja de Navidad y radio vieja
    const [cx, cy] = P(0.12, 0.7, 31); rect(x, cx, cy - 9, 12, 9, '#b88a4a'); pixelText(x, 'XMAS', cx, cy - 7, '#c8283c'); rect(x, cx + 1, cy - 10, 3, 1, '#40a050'); rect(x, cx + 6, cy - 11, 1, 2, '#ffe23c');
  },
  // Banco de trabajo: L con tornillo y la caja de herramientas roja · R con tarros de tornillos y lámpara de pinza
  cjBanco(o, p) {
    const { x, ex, P } = o, L = p.part !== 'R', c = '#a8845a';
    const a0 = L ? 0.04 : 0, a1 = L ? 1 : 0.96;
    for (const a of L ? [0.08] : [0.86]) for (const b of [0.3, 0.8]) box3(x, P, a, b - 0.05, a + 0.07, b + 0.05, 0, 17, '#6a4a2a');
    box(x, P, a0, 0.2, a1, 0.9, 17, 20, shade(c, 0.15), c, shade(c, -0.3));
    face(o, a0, a1, 0.9, 17, 20, (f, fe, w) => { veta(f, 0, 0, w, 3, c, 111, true); rect(f, 0, 0, w, 1, shade(c, 0.3)); });
    // estante bajo con cosas
    box(x, P, a0, 0.3, a1, 0.85, 4, 5, '#8a6a44', '#7a5a3a', '#5a4028');
    const [sx, sy] = P(a0 + 0.1, 0.7, 5); rect(x, sx, sy - 4, 6, 4, '#3a3a40'); rect(x, sx + 8, sy - 3, 4, 3, '#c8a040');
    if (L) {
      // tornillo de banco
      const [vx, vy] = P(0.12, 0.85, 20); rect(x, vx, vy - 5, 6, 5, '#4a5a6a'); rect(x, vx, vy - 5, 6, 1, '#7a8a9a'); rect(x, vx + 2, vy - 1, 1, 4, '#a8acb4'); rect(x, vx - 1, vy + 2, 5, 1, '#a8acb4');
      // caja de herramientas roja con bandeja abierta
      const [tx, ty] = P(0.45, 0.6, 20);
      rect(x, tx, ty - 7, 11, 7, '#c8283c'); rect(x, tx, ty - 7, 11, 1, '#e84a4a'); rect(x, tx, ty - 3, 11, 1, '#8a1a28'); rect(x, tx + 4, ty - 9, 3, 2, '#3a3a3a');
      rect(x, tx + 1, ty - 10, 2, 3, '#a8acb4'); rect(x, tx + 8, ty - 11, 1, 4, '#e8c040'); rect(x, tx + 9, ty - 9, 1, 2, '#2a2a2a');
      // linterna asomando
      rect(x, tx + 2, ty - 12, 5, 2, '#3a3a42'); rect(x, tx + 6, ty - 13, 2, 4, '#c8ccd4'); rect(x, tx + 7, ty - 12, 1, 2, '#fff4c0');
    } else {
      // tarros de tornillos colgados y lámpara de pinza
      for (let k = 0; k < 3; k++) { const [jx, jy] = P(0.1 + k * 0.22, 0.5, 20); rect(x, jx, jy - 4, 3, 4, '#d8e4e8'); rect(x, jx, jy - 3, 3, 2, ['#8a8a94', '#c8a040', '#6a6a74'][k]); rect(x, jx, jy - 5, 3, 1, '#c8283c'); }
      const [lx, ly] = P(0.85, 0.35, 20);
      rect(x, lx, ly - 2, 3, 2, '#2a2a2e'); line(x, lx + 1, ly - 2, lx - 3, ly - 14, '#5a5a62');
      for (let j = 0; j < 5; j++) { rect(x, lx - 7 + j * 0.3, ly - 18 + j, 6 + j, 1, j < 1 ? '#8a909a' : '#a8aeb8'); } rect(ex, lx - 5, ly - 13, 7, 1, '#fff2c0');
      // radio de válvulas
      const [rx, ry] = P(0.5, 0.75, 20); rect(x, rx, ry - 5, 7, 5, '#6a4a2a'); rect(x, rx + 1, ry - 4, 3, 3, '#c8b890'); rect(x, rx + 5, ry - 4, 1, 1, '#2a2a2a');
    }
  },
  // Bici vieja de mamá (sillín de banana, cesta y ruedas pinchadas), con telarañas
  cjBiciVieja(o) {
    const { x, P } = o, col = '#3a9aa8';
    const [bx, by] = P(0.0, 0.6, 0);
    const wheel = (cx, cy) => { for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = i * i + j * j; if (d <= 36 && d >= 22) rect(x, cx + i, cy + j + (j > 3 ? 1 : 0), 1, 1, '#1a1a1e'); else if (d <= 2) rect(x, cx + i, cy + j, 1, 1, '#a8acb4'); else if (d < 22 && (i === 0 || j === 0 || i === j || i === -j)) rect(x, cx + i, cy + j, 1, 1, '#7a8088'); } };
    const w1 = [bx + 3, by - 7], w2 = [bx + 24, by - 7];
    wheel(...w1); wheel(...w2);
    const pedal = [bx + 13, by - 7], seat = [bx + 9, by - 17], head = [bx + 21, by - 18];
    line(x, ...w1, ...pedal, col, 2); line(x, ...pedal, ...seat, col, 2); line(x, ...pedal, ...head, col, 2); line(x, ...head, ...w2, '#a8acb4'); line(x, ...w1, ...seat, col);
    rect(x, seat[0] - 6, seat[1] - 2, 9, 2, '#f4f0e6'); rect(x, seat[0] - 6, seat[1] - 1, 9, 1, '#e8a8b8');
    line(x, head[0], head[1], head[0] - 2, head[1] - 6, '#c8ccd4'); rect(x, head[0] - 6, head[1] - 7, 9, 1, '#c8ccd4'); rect(x, head[0] - 7, head[1] - 7, 2, 2, '#f4f0e6'); rect(x, head[0] + 2, head[1] - 7, 2, 2, '#f4f0e6');
    // cesta de mimbre con flores de plástico
    rect(x, head[0] + 1, head[1] - 4, 7, 5, '#c8a070'); for (let i = 0; i < 7; i += 2) rect(x, head[0] + 1 + i, head[1] - 4, 1, 5, '#a8804a'); rect(x, head[0] + 2, head[1] - 6, 2, 2, '#f070a0'); rect(x, head[0] + 5, head[1] - 6, 2, 2, '#ffe23c');
    // telarañas
    line(x, head[0] + 1, head[1] - 7, head[0] + 7, head[1] - 14, '#d8d8e0'); line(x, head[0] + 4, head[1] - 10, head[0] + 8, head[1] - 9, '#c8c8d0');
  },
  // Cubo bajo la gotera (frames: la gota cae del tubo y salpica; el agua es turbia)
  cjCubo(o, p) {
    const { x, P } = o, fr = (p.frame || 0) % 8;
    const [bx, by] = P(0.5, 0.6, 0);
    // charco alrededor
    for (let i = -9; i <= 9; i++) rect(x, bx + i, by + (Math.abs(i) > 6 ? 0 : 1), 1, 1, Math.abs(i) % 3 ? '#3a4a48' : '#5a6a66');
    for (let j = 0; j < 9; j++) { const ww = 9 - Math.floor(j / 4); rect(x, bx - Math.floor(ww / 2) - 1, by - 9 + j, ww + 2, 1, j === 0 ? '#a8acb4' : j % 3 === 0 ? '#6a7078' : '#8a909a'); }
    rect(x, bx - 5, by - 10, 11, 2, '#2a3a34'); rect(x, bx - 4, by - 10, 9, 1, '#3a5a48');
    for (let k = 0; k < 3; k++) rect(x, bx - 3 + k * 3, by - 10, 1, 1, '#5a7a4a');
    rect(x, bx - 6, by - 12, 1, 3, '#8a909a'); rect(x, bx + 6, by - 12, 1, 3, '#8a909a'); line(x, bx - 6, by - 12, bx, by - 16, '#7a8088'); line(x, bx + 6, by - 12, bx, by - 16, '#7a8088');
    // gota
    const zs = [60, 48, 34, 20], gx = bx;
    if (fr < 4) { const [, gy] = P(0.5, 0.15, zs[fr]); rect(x, gx, gy, 1, 2, '#9ac8b8'); rect(x, gx, gy, 1, 1, '#d8f4e8'); }
    if (fr === 4) { rect(x, gx - 2, by - 12, 1, 1, '#a8d8c8'); rect(x, gx + 2, by - 12, 1, 1, '#a8d8c8'); rect(x, gx, by - 13, 1, 1, '#d8f4e8'); }
    if (fr === 5) { rect(x, gx - 3, by - 10, 2, 1, '#6a9a80'); rect(x, gx + 2, by - 10, 2, 1, '#6a9a80'); }
    if (fr === 6) { rect(x, gx - 4, by - 10, 1, 1, '#5a8a70'); rect(x, gx + 4, by - 10, 1, 1, '#5a8a70'); }
  },
  // Bombilla desnuda colgando del techo con cadenita (p.light 'interior')
  cjBombilla(o) {
    const { x, ex, P } = o;
    const [bx, by] = P(0.5, 0.5, 52);
    rect(x, bx, by - 24, 1, 20, '#2a2a2e');
    rect(x, bx - 1, by - 5, 3, 3, '#5a4a3a'); rect(x, bx - 1, by - 2, 3, 4, '#f0e8c8'); rect(x, bx - 2, by - 1, 5, 2, '#f0e8c8');
    rect(ex, bx - 1, by - 2, 3, 4, '#fff8d8'); rect(ex, bx - 2, by - 1, 5, 2, '#fff4c0'); rect(ex, bx, by - 1, 1, 1, '#ffffff');
    for (let k = 0; k < 8; k++) rect(x, bx + 2, by - 4 + k * 1.5, 1, 1, '#a8acb4');
  },
  // Trastos bajo una sábana (un sillón… o algo con forma de sillón) y un trineo
  cjTrastos(o) {
    const { x, P } = o;
    face(o, -0.2, 1.0, 0.8, 0, 30, (f, fe, w, h) => {
      for (let j = 0; j < h; j++) { const ww = j < 8 ? 10 + j : j < 14 ? 17 : 19; const X = Math.floor((w - ww) / 2) + 1; for (let i = 0; i < ww; i++) { const fold = Math.sin(i * 0.9 + j * 0.15); rect(f, X + i, j, 1, 1, fold > 0.6 ? '#f0ece0' : fold < -0.5 ? '#b8b4a8' : '#dcd8cc'); } }
      for (let i = 2; i < w - 2; i += 3) rect(f, i, h - 1, 2, 1, '#a8a498');
      // manchas de humedad en la sábana
      rect(f, 6, 20, 3, 2, '#a8a890'); rect(f, 12, 24, 2, 3, '#a0a888');
    });
    // trineo de madera apoyado
    const [sx, sy] = P(0.9, 0.85, 0); line(x, sx, sy, sx + 3, sy - 26, '#a87040', 2); line(x, sx + 6, sy, sx + 9, sy - 26, '#a87040', 2); for (let k = 0; k < 5; k++) rect(x, sx + k * 0.6, sy - 4 - k * 5, 9, 2, '#c8283c');
  },
  // Lavadora de carga superior
  cjLavadora(o) {
    const { x, P } = o, c = '#f0ece0';
    box(x, P, 0.08, 0.25, 0.92, 0.85, 0, 22, shade(c, 0.08), c, shade(c, -0.3));
    face(o, 0.08, 0.92, 0.85, 0, 22, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 4, '#c8c0b0'); rect(f, 2, 1, 2, 2, '#3a3a3a'); rect(f, w - 4, 1, 2, 2, '#3a3a3a'); rect(f, 6, 1, 2, 1, '#3a6ab0'); rect(f, 1, h - 2, w - 2, 2, '#8a8478'); rect(f, 2, 8, w - 4, 1, '#d8d4c8'); });
    box(x, P, 0.08, 0.2, 0.92, 0.3, 22, 26, '#e8e4d8', '#d8d4c8', '#a8a498');
    const [dx, dy] = P(0.2, 0.6, 22); rect(x, dx, dy - 2, 6, 2, '#e8a030'); rect(x, dx + 1, dy - 3, 4, 1, '#f0d020'); rect(x, dx + 8, dy - 1, 3, 1, '#b8d8e8');
  },
};

// ================================================================ PAREDES DEL FONDO
const crossStitch = (x, X, Y) => { rect(x, X - 1, Y - 1, 22, 14, '#6a4428'); rect(x, X, Y, 20, 12, '#f4ecd8'); for (let i = 0; i < 20; i += 2) rect(x, X + i, Y, 1, 1, '#e8a0a0'); pixelText(x, 'HOME', X + 3, Y + 2, '#c8402a'); for (let k = 0; k < 3; k++) rect(x, X + 4 + k * 5, Y + 9, 2, 1, '#5a8a3a'); };
// Marco de foto: c = color del marco, draw(X, Y, w, h) pinta dentro
function marco(x, X, Y, w, h, c, draw) { rect(x, X - 1, Y - 1, w + 2, h + 2, shade(c, -0.4)); rect(x, X, Y, w, h, c); rect(x, X + 1, Y + 1, w - 2, h - 2, '#f4f0e6'); rect(x, X + 2, Y + 2, w - 4, h - 4, '#c8b898'); draw(X + 2, Y + 2, w - 4, h - 4); rect(x, X, Y, w, 1, shade(c, 0.3)); }
const cara = (x, X, Y, piel, pelo, ropa) => { rect(x, X, Y, 3, 3, piel); rect(x, X, Y - 1, 3, 1, pelo); rect(x, X - 1, Y + 3, 5, 3, ropa); };
function zocalo(x, W, H, h, c) { rect(x, 0, H - h, W, h, c); for (let i = 0; i < W; i += 6) rect(x, i, H - h + 2, 1, h - 5, shade(c, -0.18)); rect(x, 0, H - h - 1, W, 2, shade(c, -0.35)); rect(x, 0, H - h + 1, W, 1, shade(c, 0.2)); rect(x, 0, H - 3, W, 3, shade(c, -0.55)); }

// Salón (x 0..11) y cocina (x 11..18)
export function paintSalonBack(x, ex, W, H) {
  const K = 176;
  // papel pintado de rayas con flores (setentero, heredado de los anteriores inquilinos)
  rect(x, 0, 0, K, H, '#e6d4a8');
  for (let i = 0; i < K; i += 12) { rect(x, i, 0, 2, H, '#cfa868'); rect(x, i + 6, 0, 1, H, '#ddc490'); for (let j = 4 + (i % 24 ? 6 : 0); j < H - 22; j += 12) { rect(x, i + 3, j, 2, 2, '#d8783a'); rect(x, i + 3, j + 2, 1, 2, '#6a8a4a'); rect(x, i + 9, j + 6, 1, 1, '#c85a2a'); } }
  // marcas de humedad viejas en el papel
  for (let k = 0; k < 30; k++) rect(x, 140 + hash2(k, 1, 5) * 20, 6 + hash2(k, 2, 5) * 10, 1, 1, '#c8b890');
  zocalo(x, K, H, 22, '#7a5232');
  rect(x, 0, 0, W, 3, '#5a3a22'); rect(x, 0, 3, W, 1, '#a07a50');
  // fotos encima de la tele y punto de cruz
  marco(x, 66, 12, 12, 14, '#c8a050', (X, Y) => { rect(x, X, Y, 8, 6, '#8ac0e8'); rect(x, X, Y + 6, 8, 4, '#4a8a4a'); cara(x, X + 3, Y + 4, '#f2c6a0', '#6a3a1a', '#c8283c'); });
  marco(x, 80, 9, 16, 12, '#5a3a22', (X, Y) => { rect(x, X, Y, 12, 8, '#c8b088'); rect(x, X, Y + 5, 12, 3, '#8a7a5a'); cara(x, X + 2, Y + 2, '#d8b898', '#5a4030', '#8a6a5a'); cara(x, X + 7, Y + 3, '#d8b898', '#3a2a20', '#6a5a4a'); rect(x, X + 10, Y, 1, 3, '#5a4a40'); });
  marco(x, 98, 13, 10, 12, '#c8a050', (X, Y) => { rect(x, X, Y, 6, 8, '#e8d0d8'); cara(x, X + 1, Y + 3, '#f2c6a0', '#c87a3a', '#f4f0e6'); });
  crossStitch(x, 40, 12);
  // reloj de sol setentero (sunburst) sobre la ventana
  const cx = 150, cy = 13;
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; for (let s = 4; s < (k % 2 ? 9 : 11); s++) rect(x, cx + Math.cos(a) * s, cy + Math.sin(a) * s * 0.8, 1, 1, '#c8a040'); }
  for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 10) rect(x, cx + i, cy + j, 1, 1, '#f4ecd8');
  rect(x, cx, cy - 3, 1, 3, '#222'); rect(x, cx, cy, 2, 1, '#222');
  // interruptor junto a la puerta de la cocina
  rect(x, 168, H - 36, 4, 6, '#f4ecd8'); rect(x, 169, H - 34, 1, 2, '#888');
  // marco de la cocina (jamba de madera)
  rect(x, K - 3, 0, 5, H, '#6a4428'); rect(x, K - 3, 0, 1, H, '#8a5a34'); rect(x, K + 1, 0, 1, H, '#3a2414');
  // ---- cocina: pared amarilla, azulejos y armarios altos
  rect(x, K + 2, 0, W - K - 2, H, '#f0dca0');
  for (let j = 6; j < H; j += 8) for (let i = K + 4 + ((j / 8) & 1) * 4; i < W; i += 8) rect(x, i, j, 1, 1, '#e0c880');
  const by0 = H - 34, by1 = H - 17;
  for (let j = by0; j < by1; j += 4) for (let i = K + 18; i < W - 20; i += 4) { const alt = ((i - K) / 4 + (j - by0) / 4) % 2; rect(x, i, j, 4, 4, alt ? '#f4ecd8' : '#e8a050'); rect(x, i, j, 4, 1, '#c8b890'); rect(x, i, j, 1, 4, '#c8b890'); if (!alt) rect(x, i + 1, j + 1, 2, 2, '#c8702a'); }
  // armarios altos (dejan hueco a la ventana del fregadero, x 13,6..15,4)
  const cab = (X0, X1) => { rect(x, X0, 6, X1 - X0, 20, '#6a4024'); for (let i = X0 + 1; i < X1 - 1; i += 10) { veta(x, i, 7, 9, 18, '#8a5a32', i); rect(x, i + 1, 9, 7, 14, '#9a6a3e'); rect(x, i + 1, 9, 7, 1, '#b88a5a'); rect(x, i + (i % 20 ? 7 : 1), 21, 1, 2, '#d8c890'); } rect(x, X0, 26, X1 - X0, 1, '#3a2414'); };
  cab(K + 16, 216); cab(248, 270);
  // campana de la cocina sobre los fogones
  rect(x, 192, 20, 16, 7, '#d8ccb0'); rect(x, 191, 26, 18, 2, '#b8ac90'); rect(x, 194, 27, 12, 1, '#3a3428');
  // la puerta del sótano (siempre «cerrada», con pestillo… por fuera)
  const dx = K + 3;
  rect(x, dx - 1, H - 41, 15, 41, '#3a2414'); veta(x, dx, H - 40, 13, 40, '#7a4a2a', 3);
  rect(x, dx + 2, H - 37, 9, 14, '#6a4024'); rect(x, dx + 2, H - 20, 9, 14, '#6a4024'); rect(x, dx + 2, H - 37, 9, 1, '#9a6a3e'); rect(x, dx + 2, H - 20, 9, 1, '#9a6a3e');
  rect(x, dx + 10, H - 22, 2, 2, '#d8b048'); rect(x, dx + 9, H - 30, 3, 1, '#a8acb4'); rect(x, dx + 11, H - 31, 1, 3, '#a8acb4');
  rect(x, dx + 9, H - 34, 3, 2, '#5a5a62'); rect(x, dx + 12, H - 34, 2, 1, '#8a8a94'); // pestillo por fuera
  // calendario del hospital con los turnos marcados
  const qx = 272;
  rect(x, qx, 14, 14, 18, '#f4f0e6'); rect(x, qx, 14, 14, 6, '#2a5a9a'); rect(x, qx + 2, 15, 10, 3, '#a8c8e8');
  for (let k = 0; k < 20; k++) { const i = k % 5, j = Math.floor(k / 5); rect(x, qx + 1 + i * 2.6, 22 + j * 2.4, 2, 1, (k % 3 === 0) ? '#c8283c' : '#888'); }
  rect(x, qx + 6, 13, 1, 2, '#a8acb4');
}
// Pasillo de arriba: tres puertas (Jason, baño, mamá) y fotos del cole
export function paintPasilloBack(x, ex, W, H) {
  rect(x, 0, 0, W, H, '#a8b8c8');
  for (let j = 3; j < H - 22; j += 6) for (let i = (j / 6) % 2 ? 4 : 0; i < W; i += 8) { rect(x, i, j, 1, 1, '#8a9ab0'); rect(x, i + 1, j + 1, 1, 1, '#c8d4e0'); }
  zocalo(x, W, H, 22, '#f0ead8');
  rect(x, 0, 0, W, 3, '#e8e2d0'); rect(x, 0, 3, W, 1, '#b8b0a0');
  // hueco de la escalera a la izquierda: pared en sombra
  rect(x, 0, 0, 30, H, '#7a8a9a'); for (let j = 6; j < H; j += 6) rect(x, 0, j, 30, 1, '#6a7a8a'); rect(x, 30, 0, 2, H, '#5a6a7a');
  const puerta = (X, c, deco) => {
    rect(x, X - 2, H - 42, 20, 42, '#f4f0e6'); rect(x, X - 2, H - 42, 20, 1, '#ffffff'); rect(x, X - 1, H - 41, 18, 41, '#c8c0aa');
    veta(x, X, H - 40, 16, 40, c, X);
    rect(x, X + 2, H - 37, 12, 15, shade(c, 0.08)); rect(x, X + 2, H - 19, 12, 16, shade(c, 0.08)); rect(x, X + 2, H - 37, 12, 1, shade(c, 0.3)); rect(x, X + 2, H - 19, 12, 1, shade(c, 0.3));
    rect(x, X + 13, H - 22, 2, 2, '#d8b048'); rect(x, X + 13, H - 22, 1, 1, '#f8e090');
    deco(X);
  };
  // puerta de Jason: cartel de PROHIBIDO EL PASO y pegatina del cometa
  puerta(52, '#9a6a3e', X => { rect(x, X + 2, H - 37, 12, 11, '#ffe23c'); rect(x, X + 2, H - 37, 12, 1, '#c8a020'); for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = i * i + j * j; if (d <= 16 && d >= 9) rect(x, X + 8 + i, H - 32 + j, 1, 1, '#c8283c'); } for (let k = -2; k <= 2; k++) rect(x, X + 8 + k, H - 32 - k, 1, 1, '#c8283c'); rect(x, X + 7, H - 33, 2, 2, '#1a1a1a'); rect(x, X + 4, H - 16, 4, 4, '#3a6ab0'); rect(x, X + 5, H - 15, 1, 1, '#ffffff'); });
  // baño
  puerta(88, '#e8e0cc', X => { rect(x, X - 1, H - 36, 19, 7, '#3a6ab0'); rect(x, X - 1, H - 36, 19, 1, '#5a8ad0'); pixelText(x, 'BANO', X + 1, H - 35, '#f4f0e6'); rect(x, X + 10, H - 37, 2, 1, '#f4f0e6'); });
  // puerta de mamá: corona de flores secas
  puerta(124, '#9a6a3e', X => { for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; rect(x, X + 7 + Math.cos(a) * 4, H - 32 + Math.sin(a) * 4, 2, 2, ['#c86a8a', '#e8c060', '#6a8a4a'][k % 3]); } });
  // fotos del cole en fila (de 1º a 7º)
  const fotos = [[74, 8], [74, 20], [110, 8], [146, 8], [146, 20], [160, 10], [160, 22]];
  fotos.forEach(([X, Y], k) => marco(x, X, Y, 9, 10, k % 2 ? '#c8a050' : '#5a3a22', (A, B) => { rect(x, A, B, 5, 6, '#7aa0c8'); cara(x, A + 1, B + 2, '#f2c6a0', '#6a3a1a', ['#c8283c', '#3a6ab0', '#f0d020', '#40a050', '#e86a2a', '#8a4ae0', '#c8283c'][k]); }));
}
// Habitación de Jason: azul con pósters inventados y tablón de corcho
export function paintJasonBack(x, ex, W, H) {
  rect(x, 0, 0, W, H, '#5a7aa8');
  for (let i = 0; i < W; i += 10) { rect(x, i, 0, 4, H, '#5272a0'); rect(x, i + 4, 0, 1, H, '#6a8ab8'); }
  zocalo(x, W, H, 8, '#e8e2d0');
  rect(x, 0, 0, W, 3, '#e8e2d0'); rect(x, 0, 3, W, 1, '#8a9ab8');
  // marcas de chinchetas y cinta de anteriores pósters
  for (let k = 0; k < 8; k++) rect(x, 30 + hash2(k, 4, 2) * 150, 6 + hash2(k, 5, 2) * 20, 1, 1, '#d8d8c8');
  // póster grande: banda inventada NEON TIDE
  const P1 = (X, Y, w, h) => {
    rect(x, X - 1, Y - 1, w + 2, h + 2, '#101018');
    for (let j = 0; j < h; j++) rect(x, X, Y + j, w, 1, mixHex('#2a0a3a', '#ff3cac', j / h * 0.8));
    for (let j = 0; j < 6; j++) rect(x, X + 2, Y + h - 14 + j * 2, w - 4, 1, j % 2 ? '#28e0ff' : '#ff6ac8');
    for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j <= 16) rect(x, X + w / 2 + i, Y + 9 + j, 1, 1, j > 1 ? '#ff6a3a' : '#ffd060');
    pixelText(x, 'NEON', X + 2, Y + 2, '#28e0ff'); pixelText(x, 'TIDE', X + w - 16, Y + h - 6, '#ffe23c');
    rect(x, X - 1, Y - 2, 2, 2, '#c8283c'); rect(x, X + w - 1, Y - 2, 2, 2, '#c8283c');
  };
  P1(6, 8, 22, 30);
  // póster de COSMIC COP (la peli del momento)
  const cx = 70, cy = 10, cw = 16, ch = 24;
  rect(x, cx - 1, cy - 1, cw + 2, ch + 2, '#101018'); for (let j = 0; j < ch; j++) rect(x, cx, cy + j, cw, 1, mixHex('#0a1440', '#3a2a8a', j / ch));
  rect(x, cx + 5, cy + 4, 6, 5, '#d8dce4'); rect(x, cx + 6, cy + 6, 4, 2, '#28e0ff'); rect(x, cx + 4, cy + 9, 8, 8, '#2a5ab8'); rect(x, cx + 7, cy + 11, 2, 2, '#ffd030'); rect(x, cx + 2, cy + 9, 2, 9, '#a8202c');
  rect(x, cx, cy + ch - 6, cw, 6, '#ffe23c'); pixelText(x, 'COP', cx + 3, cy + ch - 5, '#c8283c');
  // póster del Halley con la fecha
  const hx = 112, hy = 6, hw = 26, hh = 18;
  rect(x, hx - 1, hy - 1, hw + 2, hh + 2, '#101018'); rect(x, hx, hy, hw, hh, '#06082a');
  for (let k = 0; k < 12; k++) rect(x, hx + hash2(k, 9, 1) * hw, hy + hash2(k, 8, 1) * hh, 1, 1, '#ffffff');
  for (let s = 0; s < 14; s++) rect(x, hx + 6 + s, hy + 4 + s * 0.4, 1, 1 + (s > 6 ? 1 : 0), s < 3 ? '#ffffff' : '#7ab0ff');
  rect(x, hx + 4, hy + 3, 3, 3, '#ffffff'); pixelText(x, "86", hx + hw - 9, hy + hh - 6, '#ffe23c');
  // tablón de corcho: fotos de Portland, entradas, un mapa del cielo hecho a mano
  const tx = 112, ty = 28, tw = 30, th = 20;
  rect(x, tx - 2, ty - 2, tw + 4, th + 4, '#6a4428'); rect(x, tx, ty, tw, th, '#c8985a');
  for (let k = 0; k < 30; k++) rect(x, tx + hash2(k, 1, 77) * tw, ty + hash2(k, 2, 77) * th, 1, 1, '#a87a40');
  rect(x, tx + 2, ty + 2, 8, 6, '#f4f0e6'); rect(x, tx + 3, ty + 3, 6, 3, '#7aa0c8'); cara(x, tx + 4, ty + 4, '#f2c6a0', '#2a1a10', '#3a8a3a');
  rect(x, tx + 12, ty + 3, 7, 4, '#ff8ab0'); rect(x, tx + 13, ty + 4, 5, 1, '#c8283c');
  rect(x, tx + 21, ty + 2, 7, 9, '#0a1028'); for (let k = 0; k < 5; k++) rect(x, tx + 22 + k, ty + 3 + k * 1.4, 1, 1, '#ffffff'); rect(x, tx + 22, ty + 9, 5, 1, '#ffe15a');
  rect(x, tx + 4, ty + 11, 10, 7, '#f4ecd8'); for (let j = 0; j < 3; j++) rect(x, tx + 5, ty + 12 + j * 2, 8, 1, '#8a8aa0');
  rect(x, tx + 17, ty + 13, 9, 5, '#e8e0c8'); pixelText(x, 'PDX', tx + 18, ty + 13, '#2a6a3a');
  for (const [a, b] of [[tx + 5, ty + 2], [tx + 15, ty + 3], [tx + 24, ty + 2], [tx + 8, ty + 11], [tx + 21, ty + 13]]) rect(x, a, b, 1, 1, '#e02020');
  // banderín y calendario con el 11 rodeado
  for (let j = 0; j < 8; j++) rect(x, 150, 10 + j, 16 - j * 2, 1, '#c8283c'); pixelText(x, 'GO', 151, 11, '#f4f0e6'); rect(x, 149, 9, 1, 10, '#d8d0b8');
  rect(x, 172, 12, 12, 14, '#f4f0e6'); rect(x, 172, 12, 12, 4, '#3a6ab0'); for (let k = 0; k < 12; k++) rect(x, 173 + (k % 4) * 3, 18 + Math.floor(k / 4) * 2.5, 2, 1, k === 10 ? '#c8283c' : '#888'); rect(x, 181, 22, 3, 3, '#c8283c'); rect(x, 182, 23, 1, 1, '#f4f0e6');
}
// Habitación de mamá: papel de florecitas, friso blanco y el hueco de una foto que ya no está
export function paintMamaBack(x, ex, W, H) {
  rect(x, 0, 0, W, H, '#e8d0d0');
  for (let j = 4; j < H - 24; j += 8) for (let i = (j / 8) % 2 ? 4 : 0; i < W; i += 8) { rect(x, i, j, 2, 1, '#c87a8a'); rect(x, i + 1, j - 1, 1, 1, '#c87a8a'); rect(x, i + 1, j + 1, 1, 2, '#7a9a6a'); }
  // friso de madera blanca
  rect(x, 0, H - 24, W, 24, '#f4eee0'); for (let i = 0; i < W; i += 16) { rect(x, i + 2, H - 20, 12, 14, '#ece4d4'); rect(x, i + 2, H - 20, 12, 1, '#ffffff'); rect(x, i + 13, H - 20, 1, 14, '#d0c8b8'); }
  rect(x, 0, H - 25, W, 2, '#d0c8b8'); rect(x, 0, H - 3, W, 3, '#a89880');
  rect(x, 0, 0, W, 3, '#f4eee0'); rect(x, 0, 3, W, 1, '#c8b0b0');
  // sobre la cama: el hueco más claro de un cuadro que ya no está (y el clavo)
  rect(x, 70, 10, 22, 16, '#f0dede'); rect(x, 80, 8, 1, 1, '#5a5a5a');
  // fotos junto a la mesilla: graduación de enfermería, Jason bebé y mamá con el tío Ray de críos en el embalse
  marco(x, 100, 8, 12, 15, '#d8b048', (X, Y) => { rect(x, X, Y, 8, 11, '#a8b8c8'); cara(x, X + 3, Y + 4, '#f2c6a0', '#5a3a1a', '#ffffff'); rect(x, X + 3, Y + 2, 3, 1, '#ffffff'); });
  marco(x, 115, 12, 10, 10, '#f4f0e6', (X, Y) => { rect(x, X, Y, 6, 6, '#f0d8e0'); rect(x, X + 2, Y + 2, 2, 2, '#f2c6a0'); });
  marco(x, 100, 26, 22, 13, '#5a3a22', (X, Y) => { rect(x, X, Y, 18, 5, '#b8a888'); rect(x, X, Y + 5, 18, 4, '#7a8a8a'); for (let i = 0; i < 18; i += 2) rect(x, X + i, Y + 6, 1, 1, '#9aaaa8'); rect(x, X + 13, Y + 1, 2, 5, '#4a4038'); rect(x, X + 13, Y, 1, 1, '#4a4038'); cara(x, X + 3, Y + 3, '#d8b898', '#5a4030', '#a88a7a'); cara(x, X + 8, Y + 4, '#d8b898', '#3a2a20', '#6a7a8a'); });
  // cruz de ganchillo… no: un atrapasueños comprado en la feria del condado
  const dx = 36, dy = 12; for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; rect(x, dx + Math.cos(a) * 5, dy + Math.sin(a) * 5, 1, 1, '#a87040'); } for (let k = 0; k < 6; k++) rect(x, dx - 2 + k, dy - 2 + (k % 3), 1, 1, '#d8c8a0');
  for (const o2 of [-3, 0, 3]) { rect(x, dx + o2, dy + 6, 1, 6, '#d8c8a0'); rect(x, dx + o2, dy + 12, 1, 3, '#f4f0e6'); }
}
// Sótano: bloques de hormigón, humedad, tuberías, cuadro de fusibles y tablero de herramientas
export function paintSotanoBack(x, ex, W, H) {
  for (let j = 0; j < H; j += 6) for (let i = ((j / 6) & 1) * 8 - 8; i < W; i += 16) {
    const c = shade('#8a8a84', (hash2(i, j, 41) - 0.5) * 0.14);
    rect(x, Math.max(0, i), j, 15, 5, c); rect(x, Math.max(0, i), j + 5, 16, 1, '#5a5a56'); rect(x, i + 15, j, 1, 6, '#5a5a56');
  }
  // humedad que sube desde el suelo
  for (let i = 0; i < W; i++) { const hh = 6 + Math.round(4 * Math.sin(i / 11) + 3 * hash2(i, 0, 9)); for (let j = H - hh; j < H; j++) if (hash2(i, j, 12) > 0.3) rect(x, i, j, 1, 1, '#5a6058'); }
  // la grieta que rezuma, sobre el cubo (x ≈ 8,5): chorretón verdoso
  const gx = 136;
  for (let j = 6; j < H - 4; j++) { const off = Math.round(Math.sin(j * 0.4) * 2); rect(x, gx + off, j, 1, 1, '#2a302a'); if (j > 10) rect(x, gx + off - 2, j, 5, 1, j % 3 ? '#4a5a50' : '#56685a'); }
  for (let k = 0; k < 8; k++) rect(x, gx - 3 + hash2(k, 3, 5) * 6, 14 + k * 6, 1, 1, '#7a9a6a');
  // tuberías bajo el techo
  rect(x, 0, 6, W, 3, '#7a6a5a'); rect(x, 0, 6, W, 1, '#a89a8a'); for (let i = 20; i < W; i += 40) rect(x, i, 5, 3, 5, '#5a4a3a');
  rect(x, 40, 11, W - 40, 2, '#b87a4a'); rect(x, 40, 11, W - 40, 1, '#d89a6a'); rect(x, gx - 2, 9, 5, 5, '#6a5a4a');
  // cuadro de fusibles junto a la escalera
  rect(x, 58, 22, 12, 16, '#5a5e66'); rect(x, 59, 23, 10, 14, '#7a7e86'); for (let k = 0; k < 6; k++) rect(x, 60 + (k % 2) * 4, 25 + Math.floor(k / 2) * 4, 3, 2, '#2a2a2e'); rect(x, 66, 36, 1, 1, '#c8283c');
  // tablero de herramientas sobre el banco (x 10..12)
  const tx = 162, ty = 16; rect(x, tx, ty, 28, 18, '#a8865a'); for (let j = 1; j < 18; j += 3) for (let i = 1; i < 28; i += 3) rect(x, tx + i, ty + j, 1, 1, '#6a5030');
  rect(x, tx + 3, ty + 3, 1, 10, '#c8ccd4'); rect(x, tx + 2, ty + 2, 3, 2, '#a8acb4');
  rect(x, tx + 8, ty + 3, 1, 9, '#c8283c'); rect(x, tx + 7, ty + 12, 3, 3, '#3a3a3a');
  rect(x, tx + 13, ty + 4, 5, 2, '#5a5a62'); rect(x, tx + 15, ty + 6, 1, 7, '#c8a040');
  rect(x, tx + 21, ty + 3, 4, 4, '#3a3a3a'); rect(x, tx + 22, ty + 4, 2, 2, '#a8acb4'); rect(x, tx + 20, ty + 10, 6, 1, '#e8c040'); rect(x, tx + 22, ty + 11, 2, 5, '#e8c040');
  // calendario viejo clavado: abril de 1962
  rect(x, 214, 18, 12, 14, '#e8e0c8'); rect(x, 214, 18, 12, 4, '#8a6a3a'); pixelText(x, '62', 216, 23, '#3a2a1a'); for (let k = 0; k < 8; k++) rect(x, 215 + (k % 4) * 3, 29 + Math.floor(k / 4) * 1.5, 2, 1, k === 5 ? '#c8283c' : '#888');
}
export const paintLeftCasa = col => (x, ex, W, H) => rect(x, 0, 0, W, H, col);

// ================================================================ SUELOS
export function sueloCasa(t, fx, fy, px, py, n) {
  switch (t) {
    case 'tarimaCasa': { // roble claro a lo largo, juntas escalonadas
      const row = Math.floor(py / 3), off = (row * 13) % 32, joint = ((px + off) % 32) === 0;
      let c = [176, 122, 74].map(k => k + (hash2(row, Math.floor((px + off) / 32), 8) - 0.5) * 24 + n * 8);
      if (hash2(px >> 1, py, 4) > 0.93) c = c.map(k => k * 0.88);
      if (py % 3 === 2 || joint) c = c.map(k => k * 0.74);
      return c;
    }
    case 'linoCocina': { // linóleo setentero: baldosas de 8×4 con flor de cuatro pétalos
      const i = ((px % 8) + 8) % 8, j = ((py % 4) + 4) % 4, alt = (Math.floor(px / 8) + Math.floor(py / 4)) & 1;
      let c = alt ? [214, 186, 120] : [190, 150, 88];
      if (i === 0 || j === 0) c = [150, 112, 66];
      else if ((i === 3 || i === 4) && (j === 1 || j === 2)) c = alt ? [176, 96, 46] : [226, 204, 150];
      return c.map(k => k + n * 8);
    }
    case 'moquetaCasa': { const v = hash2(px, py, 31); let c = [176, 152, 116]; if (v > 0.8) c = [196, 172, 134]; else if (v < 0.15) c = [150, 128, 96]; return c.map(k => k + n * 6); }
    case 'moquetaAzul': { const v = hash2(px, py, 33); let c = [84, 104, 140]; if (v > 0.8) c = [104, 124, 160]; else if (v < 0.15) c = [66, 84, 118]; return c.map(k => k + n * 6); }
    case 'moquetaRosa': { const v = hash2(px, py, 35); let c = [198, 160, 156]; if (v > 0.8) c = [214, 180, 174]; else if (v < 0.15) c = [174, 138, 136]; return c.map(k => k + n * 6); }
    case 'cementoCasa': {
      const b = hash2(px >> 3, py >> 2, 51);
      let c = [120, 118, 112].map(k => k + (b - 0.5) * 14 + n * 12);
      if (hash2(px, py, 52) > 0.97) c = c.map(k => k - 22);
      if (fy < 0.6) c = c.map(k => k * (0.78 + fy * 0.3));
      // grieta del suelo que va hacia el cubo
      if (Math.abs(fx - 8.5 - Math.sin(fy * 3) * 0.3) < 0.04 && fy < 4) c = [70, 72, 70];
      return c;
    }
    case 'escalonCasa': { // escalones de moqueta que bajan hacia la cámara
      const v = fy - Math.floor(fy);
      let c = v < 0.6 ? [150, 58, 70] : v < 0.75 ? [190, 150, 110] : [70, 30, 36];
      if (fx - Math.floor(fx) < 0.08 && fx < 1) c = [110, 80, 52];
      return c.map(k => k * (1 - (fy - 1) * 0.07) + n * 6);
    }
  }
  return null;
}

export const CASA_PAINTERS = CASA;
