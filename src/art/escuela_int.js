// ===== Interiores de la escuela: pasillo con el aula 4 y gimnasio =====
// Pintores de objetos (se mezclan en PAINTERS de art/props.js), paredes del fondo y suelos.
import { mkCanvas, poly, rect, shade, hash2, rng, pixelText, pixelTextW } from '../util.js';
import { box } from './props.js';

function face(o, a0, a1, b, z0, z1, draw) {
  const w = Math.round((a1 - a0) * 16), h = Math.round(z1 - z0);
  const [f, fx] = mkCanvas(w, h), [fe, fex] = mkCanvas(w, h);
  draw(fx, fex, w, h);
  const [X, Y] = o.P(a0, b, z1);
  o.x.drawImage(f, Math.round(X), Math.round(Y)); o.ex.drawImage(fe, Math.round(X), Math.round(Y));
}
const top = (o, a0, a1, b0, b1, z, col) => poly(o.x, [o.P(a0, b0, z), o.P(a1, b0, z), o.P(a1, b1, z), o.P(a0, b1, z)], col);
const ctext = (f, t, X, w, Y, c, s = 1) => pixelText(f, t, X + Math.max(0, Math.round((w - pixelTextW(t, s)) / 2)), Y, c, s);
const GOLD = '#d8b048', GOLD_DK = '#8a6a20', GOLD_HI = '#f8e090';
const OTTER = '#2a5a3a', OTTER_HI = '#e8c040';                  // verde y amarillo de los Otters
const LOCKER = '#3a7a5a';

const ESC = {
  // Pupitre de alumno con silla (tablero inclinado y cajonera de rejilla)
  pupitreEsc(o, p) {
    const { x, P } = o; const wood = '#c8a070', metal = '#6a6e78';
    for (const [a, b] of [[0.2, 0.3], [0.8, 0.3], [0.2, 0.7], [0.8, 0.7]]) { const [lx, ly] = P(a, b, 0); rect(x, lx, ly - 16, 1, 16, metal); }
    box(x, P, 0.15, 0.25, 0.85, 0.5, 11, 15, '#5a5e68', '#4a4e58', '#3a3e48');        // cajonera
    poly(x, [P(0.08, 0.2, 18), P(0.92, 0.2, 18), P(0.92, 0.6, 16), P(0.08, 0.6, 16)], wood);
    face(o, 0.08, 0.92, 0.6, 15, 16, (f, fe, w, h) => rect(f, 0, 0, w, h, shade(wood, -0.35)));
    const r = rng(p.seed || 1);
    if (r() > 0.4) { const [bx, by] = P(0.25 + r() * 0.3, 0.4, 17); rect(x, bx, by - 1, 5, 2, ['#c8283c', '#2a5ab0', '#e8c020'][Math.floor(r() * 3)]); }
    if (p.dibujo) { const [dx, dy] = P(0.5, 0.42, 17); rect(x, dx - 3, dy - 1, 6, 2, '#f4f0e6'); rect(x, dx - 2, dy - 1, 4, 1, '#3a7ad0'); }
    // silla de pala detrás (la vemos de espaldas); sin silla si alguien se sienta ahí (la tapa el personaje)
    if (p.silla === false) return;
    for (const a of [0.25, 0.75]) { const [lx, ly] = P(a, 0.92, 0); rect(x, lx, ly - 10, 1, 10, metal); }
    top(o, 0.2, 0.8, 0.72, 0.98, 10, '#2a5a8a');
    face(o, 0.22, 0.78, 0.98, 10, 22, (f, fe, w, h) => { rect(f, 0, 0, w, 5, '#2a5a8a'); rect(f, 0, 0, w, 1, '#4a7aaa'); rect(f, 1, 5, 1, h - 5, metal); rect(f, w - 2, 5, 1, h - 5, metal); });
  },
  // Mesa del profesor con manzana, libro y bote de lápices
  mesaProfe(o) {
    const { x, P } = o; const c = '#7a5a3a';
    box(x, P, 0.02, 0.2, 0.98, 0.85, 0, 18, shade(c, 0.15), c, shade(c, -0.3));
    face(o, 0.02, 0.98, 0.85, 0, 18, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); rect(f, 0, 0, w, 1, shade(c, 0.3)); rect(f, w - 6, 2, 5, h - 3, shade(c, 0.08)); for (let k = 0; k < 3; k++) rect(f, w - 4, 4 + k * 5, 2, 1, GOLD); });
    const [ax, ay] = P(0.2, 0.55, 18); rect(x, ax, ay - 3, 3, 3, '#c8283c'); rect(x, ax + 1, ay - 4, 1, 1, '#3a2a1a'); rect(x, ax + 2, ay - 4, 1, 1, '#4a8a3a');
    const [bx, by] = P(0.5, 0.6, 18); rect(x, bx, by - 2, 7, 2, '#2a4a7a'); rect(x, bx, by - 3, 7, 1, '#f4efe0');
    const [cx, cy] = P(0.85, 0.45, 18); rect(x, cx, cy - 4, 2, 4, '#c8c8c8'); for (let k = 0; k < 3; k++) rect(x, cx + k - 1, cy - 7 + k % 2, 1, 3, ['#e8c020', '#c8283c', '#2a5ab0'][k]);
  },
  // Vitrina de trofeos del pasillo
  vitrinaTrofeos(o) {
    const { x, ex, P } = o; const c = '#6a4428';
    box(x, P, 0.04, 0.25, 0.96, 0.8, 0, 14, shade(c, 0.15), c, shade(c, -0.3));
    face(o, 0.04, 0.96, 0.8, 14, 54, (f, fe, w, h) => {
      rect(f, 0, 0, w, h, c); f.clearRect(1, 1, w - 2, h - 2);
      rect(f, 1, 1, w - 2, h - 2, '#2a3a3a');
      rect(fe, 1, 1, w - 2, h - 2, 'rgba(255,240,210,0.12)');
      for (const yy of [14, 27]) rect(f, 1, yy, w - 2, 1, '#c8ccd4');
      const cup = (X, Y, s) => { rect(f, X, Y - s - 3, s + 2, 1, GOLD_HI); rect(f, X, Y - s - 2, s + 2, s - 1, GOLD); rect(f, X + Math.floor(s / 2), Y - 3, 2, 2, GOLD_DK); rect(f, X - 1, Y - 1, s + 4, 1, GOLD_DK); rect(f, X - 1, Y - s - 2, 1, 2, GOLD); rect(f, X + s + 2, Y - s - 2, 1, 2, GOLD); };
      cup(2, 13, 5); cup(10, 13, 3); cup(3, 26, 3); rect(f, 9, 18, 5, 8, '#2a2a2a'); rect(f, 10, 19, 3, 3, '#f4f0e6');   // foto del equipo
      rect(f, 2, 32, 10, 6, '#c8283c'); rect(f, 3, 33, 8, 4, '#f4f0e6');                                      // banderín
      rect(f, 2, 2, 1, h - 4, 'rgba(255,255,255,0.5)');
    });
    top(o, 0.04, 0.96, 0.25, 0.8, 54, shade(c, 0.2));
  },
  // Cubo de fregona con escurridor (del conserje)
  cuboFregona(o) {
    const { x, P } = o;
    for (const a of [0.25, 0.75]) { const [wx, wy] = P(a, 0.75, 0); rect(x, wx - 1, wy - 2, 2, 2, '#1a1a1a'); }
    box(x, P, 0.2, 0.35, 0.8, 0.75, 2, 14, '#e8c020', '#d8a810', '#a87e08');
    top(o, 0.24, 0.76, 0.38, 0.72, 13, '#6a7a6a');
    box(x, P, 0.55, 0.4, 0.8, 0.7, 14, 20, '#5a5a5a', '#4a4a4a', '#2a2a2a');
    const [mx, my] = P(0.4, 0.55, 12); rect(x, mx, my - 34, 1, 34, '#c8a070'); for (let k = 0; k < 5; k++) rect(x, mx - 2 + k, my - 2, 1, 4, '#d8d0c0');
    const [sx, sy] = P(0.3, 0.75, 8); rect(x, sx, sy - 6, 9, 5, '#f4f4f4'); pixelText(x, '!', sx + 3, sy - 6, '#c8283c');
  },
  // Fuente de agua de pared (la que gotea)
  fuenteEsc(o) {
    const { x, P } = o;
    box(x, P, 0.25, 0.1, 0.75, 0.45, 18, 26, '#d8dce0', '#b8bcc4', '#8a8e98');
    face(o, 0.25, 0.75, 0.45, 12, 18, (f, fe, w, h) => { for (let j = 0; j < h; j++) rect(f, Math.round(j / 2), j, w - j, 1, '#9aa0a8'); });
    const [gx, gy] = P(0.5, 0.3, 26); rect(x, gx, gy - 1, 1, 1, '#9ab8d8');
    const [dx, dy] = P(0.5, 0.6, 0); rect(x, dx - 2, dy - 1, 5, 1, 'rgba(110,150,200,0.8)');
  },
  // ---- gimnasio
  // Canasta de pared (en los extremos de la pista); flip para la derecha
  canasta(o, p) {
    const { x, P } = o; const f = p.flip ? -1 : 1;
    const [px0, py0] = P(0.5, 0.5, 0);
    rect(x, px0 - 1, py0 - 70, 3, 70, '#3a3e48'); rect(x, px0 - 4, py0 - 2, 9, 2, '#2a2a2a');
    for (let k = 0; k < 10; k++) rect(x, px0 + f * k, py0 - 66 + Math.round(k * 0.2), 1, 2, '#3a3e48');
    const bx = px0 + f * 10 - 11, by = py0 - 80;
    rect(x, bx, by, 22, 15, '#f4f4f4'); rect(x, bx, by, 22, 1, '#c8c8c8'); rect(x, bx + 6, by + 6, 10, 7, '#c8283c'); rect(x, bx + 7, by + 7, 8, 5, '#f4f4f4');
    rect(x, bx + 5, by + 14, 12, 1, '#e86020'); rect(x, bx + 5, by + 15, 12, 1, '#c84010');
    for (let j = 0; j < 7; j++) for (let i = 0; i < 12 - j; i += 2) rect(x, bx + 5 + Math.floor(j / 2) + i, by + 16 + j, 1, 1, '#f0f0f0');
  },
  // Grada de madera plegable (tres escalones, un tile de ancho)
  gradaGym(o) {
    const { x, P } = o; const c = '#c89a5a';
    for (let s = 0; s < 3; s++) {
      const z = 8 + s * 10, b0 = 0.62 - s * 0.26;
      box(x, P, 0, b0, 1, b0 + 0.3, z - 2, z, shade(c, 0.15), c, shade(c, -0.3));
      face(o, 0, 1, b0 + 0.3, 0, z - 2, (f, fe, w, h) => { rect(f, 0, 0, w, h, shade(c, -0.5)); rect(f, 0, 0, w, 1, shade(c, -0.25)); for (let i = 3; i < w; i += 8) rect(f, i, 1, 1, h - 1, shade(c, -0.62)); });
    }
  },
  // Carro de balones
  carroBalones(o) {
    const { x, P } = o;
    for (const a of [0.15, 0.85]) { const [wx, wy] = P(a, 0.8, 0); rect(x, wx - 1, wy - 2, 3, 2, '#1a1a1a'); }
    face(o, 0.1, 0.9, 0.8, 2, 22, (f, fe, w, h) => { rect(f, 0, 0, w, 1, '#9aa0a8'); for (let i = 0; i < w; i += 3) rect(f, i, 0, 1, h, '#9aa0a8'); rect(f, 0, h - 1, w, 1, '#9aa0a8'); });
    const r = rng(5);
    for (let k = 0; k < 9; k++) { const [bx, by] = P(0.18 + (k % 3) * 0.27, 0.6, 6 + Math.floor(k / 3) * 6); const c = k % 4 === 0 ? '#e8e0d0' : '#d8681a'; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) rect(x, bx + i + Math.round(r()), by + j, 1, 1, c); rect(x, bx - 2, by, 5, 1, shade(c, -0.4)); }
  },
  // Colchoneta azul de gimnasia, apilada
  colchoneta(o) {
    const { x, P } = o;
    for (let k = 0; k < 3; k++) {
      const z = k * 5, c = k === 1 ? '#c8283c' : '#2a5aa8';
      box(x, P, 0.02 + k * 0.03, 0.15, 0.98 - k * 0.02, 0.9, z, z + 5, shade(c, 0.2), c, shade(c, -0.3));
      face(o, 0.02 + k * 0.03, 0.98 - k * 0.02, 0.9, z, z + 5, (f, fe, w, h) => { rect(f, 0, 0, w, h, c); for (let i = 3; i < w; i += 5) rect(f, i, 0, 1, h, shade(c, -0.25)); });
    }
  },
  // Balón suelto en la pista
  balon(o) {
    const { x, P } = o; const [bx, by] = P(0.5, 0.6, 3);
    for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 10) rect(x, bx + i, by + j, 1, 1, i < -1 && j < 0 ? '#f08a3a' : '#d8681a');
    rect(x, bx - 3, by, 7, 1, '#5a2a0a'); rect(x, bx, by - 3, 1, 7, '#5a2a0a');
  },
};

// Pasillo de la escuela (x 0..16) y el aula 4 (x 17..25) en la pared del fondo
export function paintPasilloBack(x, ex, W, H) {
  const zb = H - 12;
  // pasillo: pintura crema arriba, franja verde, azulejo abajo
  rect(x, 0, 0, 272, H, '#e8dcb8'); rect(x, 0, 0, 272, 4, '#f4ecd0');
  rect(x, 0, 30, 272, 3, OTTER); rect(x, 0, 33, 272, 1, OTTER_HI);
  for (let j = 34; j < zb; j += 4) for (let i = 0; i < 272; i += 6) { rect(x, i, j, 6, 4, ((i / 6 + j / 4) & 1) ? '#d8d0b0' : '#ccc4a4'); rect(x, i, j, 6, 1, '#e8e0c4'); }
  rect(x, 0, zb, 272, 12, '#3a4a40'); rect(x, 0, zb, 272, 1, '#5a6a60');
  // puerta al gimnasio (x 0..1.6)
  const door = (u, w, label, win = true) => {
    rect(x, u - 2, zb - 46, w + 4, 46, '#4a4a3a'); rect(x, u, zb - 44, w, 44, '#7a5a3a'); rect(x, u, zb - 44, w, 1, '#9a7a5a');
    if (win) { rect(x, u + 3, zb - 40, w - 6, 12, '#2a3a4a'); rect(x, u + 4, zb - 39, 1, 10, '#6a8aa8'); }
    rect(x, u + w - 4, zb - 22, 2, 2, GOLD);
    if (label) { rect(x, u - 2, zb - 54, w + 4, 7, '#1a1a1a'); ctext(x, label, u - 2, w + 4, zb - 53, '#f4ecd0'); }
  };
  door(4, 20, 'GYM');
  // taquillas verdes (x 2..5)
  for (let i = 30; i < 90; i += 8) {
    rect(x, i, 22, 8, zb - 22, LOCKER); rect(x, i, 22, 1, zb - 22, '#5a9a7a'); rect(x, i + 7, 22, 1, zb - 22, '#2a5a40');
    for (let k = 0; k < 3; k++) rect(x, i + 2, 25 + k * 2, 4, 1, '#2a5a40');
    rect(x, i + 5, 42, 1, 4, '#c8ccd4');
    if (i === 62) { rect(x, i + 1, 30, 6, 5, '#f4f0e6'); rect(x, i + 2, 31, 4, 1, '#3a7ad0'); rect(x, i + 2, 33, 3, 1, '#3a7ad0'); }   // dibujo de agua pegado
  }
  // despacho del director (x 6..7.5)
  door(94, 28, 'DIRECTOR');
  // carteles: feria del cometa y pancarta de los Otters
  rect(x, 126, 8, 30, 18, '#1a1a3a'); rect(x, 126, 8, 30, 1, OTTER_HI); for (let k = 0; k < 8; k++) rect(x, 150 - k * 2, 11 + k, 2, 1, k < 3 ? '#eaf6ff' : '#7ab0ff'); pixelText(x, 'FERIA', 128, 19, '#ffe15a');
  rect(x, 30, 8, 60, 10, OTTER); rect(x, 30, 8, 60, 1, OTTER_HI); ctext(x, 'GO OTTERS', 30, 60, 10, OTTER_HI);
  // audiovisuales (x 10..11.5), cerrada
  door(164, 22, 'VIDEO', true); rect(x, 168, zb - 26, 14, 7, '#c8283c'); ctext(x, 'NO', 168, 14, zb - 25, '#f4f4f4');
  // reloj
  for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = i * i + j * j; if (d <= 25) rect(x, 206 + i, 14 + j, 1, 1, d > 17 ? '#2a2a2a' : '#f4f4f4'); }
  rect(x, 206, 10, 1, 4, '#222'); rect(x, 206, 14, 3, 1, '#222');
  // tablón con dibujos de agua
  rect(x, 214, 26, 34, 24, '#b8885a'); rect(x, 214, 26, 34, 1, '#5a3a22');
  for (let k = 0; k < 6; k++) { const X = 216 + (k % 3) * 11, Y = 28 + Math.floor(k / 3) * 11; rect(x, X, Y, 9, 9, '#f4f0e6'); for (let i = 0; i < 9; i++) rect(x, X + i, Y + 5 + Math.round(Math.sin(i + k) * 1), 1, 4 - Math.round(Math.sin(i + k) * 1), '#3a7ad0'); }
  // ---- aula 4 (x 17..25): pizarra verde, abecedario, ventanas con dibujos de agua
  const a0 = 272;
  rect(x, a0, 0, W - a0, H, '#d8e0c8'); rect(x, a0, 0, W - a0, 4, '#e8eed8');
  rect(x, a0, zb - 16, W - a0, 16, '#a89070'); rect(x, a0, zb - 16, W - a0, 1, '#c8b090'); rect(x, a0, zb, W - a0, 12, '#5a4a3a');
  for (let i = 0; i < 26; i++) { rect(x, a0 + 4 + i * 4.6, 6, 4, 6, i % 2 ? '#f4f0e6' : '#e8e0c8'); pixelText(x, String.fromCharCode(65 + i), a0 + 4 + i * 4.6 + 0.5, 6, '#2a2a6a'); }
  const bx0 = a0 + 16, bw = 68;
  rect(x, bx0 - 3, 15, bw + 6, 32, '#7a5a3a'); rect(x, bx0, 17, bw, 28, '#2a4a3a');
  for (let k = 0; k < 40; k++) rect(x, bx0 + hash2(k, 1, 3) * bw, 17 + hash2(k, 2, 3) * 28, 2, 1, '#3a5a4a');      // borrones
  pixelText(x, 'EL CICLO DEL AGUA', bx0 + 2, 19, '#e8eed8');
  rect(x, bx0 + 6, 32, 10, 5, '#e8eed8'); rect(x, bx0 + 8, 30, 6, 2, '#e8eed8');          // nube
  for (let k = 0; k < 4; k++) rect(x, bx0 + 9 + k * 2, 38 + (k % 2), 1, 2, '#7ab0e8');      // lluvia
  for (let i = 0; i < 30; i++) rect(x, bx0 + 26 + i, 41 - Math.round(Math.sin(i / 4)), 1, 1, '#e8eed8');   // el río
  rect(x, bx0 + 50, 29, 12, 12, '#2a4a3a'); pixelText(x, '3:33', bx0 + 51, 32, '#4a6a5a');  // alguien escribió esto y lo borró mal
  rect(x, bx0, 45, bw, 2, '#5a3a22'); rect(x, bx0 + 8, 44, 4, 1, '#f4f4f4'); rect(x, bx0 + 40, 44, 6, 1, '#c8b0a0');
  // ventanas con dibujos pegados (a la derecha de la pizarra)
  for (const u of [a0 + 94, a0 + 112]) {
    rect(x, u - 2, 14, 16, 30, '#f4f0e6'); rect(x, u, 16, 12, 26, '#3a4a5a');
    rect(x, u + 2, 26, 8, 8, '#f4f0e6'); for (let i = 0; i < 8; i++) rect(x, u + 2 + i, 30 + Math.round(Math.sin(i)), 1, 3, '#3a7ad0');
  }
}

// Gimnasio: ladrillo pintado, marcador, ventanas altas y banderines
export function paintGymBack(x, ex, W, H) {
  const zb = H - 22;
  rect(x, 0, 0, W, H, '#e8d8a8');
  for (let j = 0; j < zb; j += 4) for (let i = ((j / 4) % 2) * 6; i < W; i += 12) rect(x, i, j, 12, 1, '#d8c898'), rect(x, i, j, 1, 4, '#d8c898');
  rect(x, 0, zb, W, 22, OTTER); rect(x, 0, zb, W, 2, OTTER_HI); rect(x, 0, H - 2, W, 2, '#1a2a1a');
  // ventanas altas (ver la escena: ventanas)
  for (const u of [24, 104, 232, 312]) { rect(x, u - 2, 4, 36, 20, '#c8c0a0'); rect(x, u, 6, 32, 16, '#3a4a5a'); for (let i = 8; i < 32; i += 8) rect(x, u + i, 6, 1, 16, '#c8c0a0'); for (let k = 0; k < 4; k++) rect(x, u + 2 + k * 8, 7, 6, 14, 'rgba(0,0,0,0)'); }
  // marcador eléctrico (centro)
  const sx = 160, sy = 6;
  rect(x, sx - 2, sy - 2, 56, 26, '#2a2a2a'); rect(x, sx, sy, 52, 22, '#101010');
  pixelText(x, 'HOME', sx + 3, sy + 2, '#f4f4f4'); pixelText(x, 'GUEST', sx + 30, sy + 2, '#f4f4f4');
  const dig = (X, t) => { pixelText(x, t, X, sy + 10, '#5a1010', 2); pixelText(ex, t, X, sy + 10, '#ff4030', 2); };
  dig(sx + 4, '00'); dig(sx + 32, '13');
  rect(x, sx + 24, sy + 12, 4, 6, '#3a1010'); rect(ex, sx + 24, sy + 12, 4, 6, '#ffb030');
  // banderines de campeonatos (uno con la fecha del 79 tachada)
  const pen = (X, t, c) => { for (let j = 0; j < 12; j++) rect(x, X, 30 + j, 22 - j * 1.6, 1, c); pixelText(x, t, X + 1, 32, '#f4f4f4'); };
  pen(64, '1962', '#c8283c'); pen(92, '1971', OTTER); pen(240, '1979', '#2a4a8a'); rect(x, 240, 34, 18, 1, '#f4f4f4');
  // mural OTTERS en la pared
  rect(x, 128, 34, 112, 14, OTTER); ctext(x, 'OTTERS', 128, 112, 36, OTTER_HI, 2);
  // puertas: a la izquierda, salida de emergencia; a la derecha, la del pasillo
  const door = (u, w, label) => { rect(x, u - 2, zb - 40, w + 4, 40, '#3a3a3a'); rect(x, u, zb - 38, w, 38, '#8a8e98'); rect(x, u + w / 2, zb - 38, 1, 38, '#5a5e68'); rect(x, u + 2, zb - 20, w - 4, 2, '#c8ccd4'); rect(x, u - 2, zb - 48, w + 4, 7, label === 'SALIDA' ? '#c82020' : '#1a1a1a'); ctext(x, label, u - 2, w + 4, zb - 47, '#f4f4f4'); };
  door(274, 26, 'PASILLO');
}

export function sueloEscInt(t, fx, fy, px, py, n) {
  if (t === 'pista') { // parquet claro de pista con líneas (pista de 22 × 10 tiles)
    const row = Math.floor(px / 3);
    let c = [206, 160, 100].map(q => q + (hash2(row, Math.floor((py + row * 5) / 8), 7) - 0.5) * 16 + n * 6);
    if (px % 3 === 0) c = c.map(q => q * 0.9);
    const cx = 176, cy = 30, dx = px - cx, dy = (py - cy) * 2.6;
    const d = Math.hypot(dx, dy);
    const line = (px === cx || px === cx - 1) || (Math.abs(d - 22) < 1) || py === 4 || py === 56 || px === 8 || px === 344
      || (Math.abs(Math.hypot(px - 8, dy) - 70) < 1 && px < 80) || (Math.abs(Math.hypot(px - 344, dy) - 70) < 1 && px > 272);
    if (line && py >= 4 && py <= 56 && px >= 8 && px <= 344) c = [240, 236, 226];
    if ((px < 40 || px > 312) && Math.abs(dy) < 20 && py >= 4 && py <= 56) c = c.map((q, i) => i === 0 ? q * 0.7 + 40 : q * 0.6);   // zona pintada
    return c;
  }
  return null;
}

export const ESCUELA_INT_PAINTERS = ESC;
