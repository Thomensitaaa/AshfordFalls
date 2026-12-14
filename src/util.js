// ===== Utilidades generales: matemáticas, color, canvas y fuente pixel =====
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, t) => { t = clamp((t - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);

export function rng(seed) {
  let s = (Math.imul(seed | 0, 2654435761) >>> 0) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
export function hash2(x, y, s = 0) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export function hashStr(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

export function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
export function rgb2hex(c) { return '#' + c.map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join(''); }
export function shade(h, a) { const c = hex2rgb(h); return rgb2hex(c.map(v => (a < 0 ? v * (1 + a) : v + (255 - v) * a))); }
export function mixHex(a, b, t) { const x = hex2rgb(a), y = hex2rgb(b); return rgb2hex(x.map((v, i) => v + (y[i] - v) * t)); }
export const hexNum = h => parseInt(h.slice(1), 16);
export function lerpColor(a, b, t) {
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255, br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
  return (Math.round(lerp(ar, br, t)) << 16) | (Math.round(lerp(ag, bg, t)) << 8) | Math.round(lerp(ab, bb, t));
}
export const rgbNum = (r, g, b) => (clamp(Math.round(r * 255), 0, 255) << 16) | (clamp(Math.round(g * 255), 0, 255) << 8) | clamp(Math.round(b * 255), 0, 255);

export function mkCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h));
  const x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingEnabled = false;
  return [c, x];
}
export function poly(x, pts, col) {
  x.fillStyle = col; x.beginPath(); x.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) x.lineTo(pts[i][0], pts[i][1]);
  x.closePath(); x.fill();
}
export function rect(x, a, b, w, h, col) { x.fillStyle = col; x.fillRect(Math.round(a), Math.round(b), Math.round(w), Math.round(h)); }

// Quita el antialiasing de los bordes: todo píxel es opaco o transparente.
export function crisp(c) {
  const x = c.getContext('2d', { willReadFrequently: true });
  const d = x.getImageData(0, 0, c.width, c.height), a = d.data;
  for (let i = 3; i < a.length; i += 4) a[i] = a[i] < 100 ? 0 : 255;
  x.putImageData(d, 0, 0); return c;
}
// Contorno oscuro exterior (estilo de la referencia) + luz de borde superior/izquierda.
export function outline(c, col = '#1a1220', rim = true) {
  const x = c.getContext('2d', { willReadFrequently: true });
  const w = c.width, h = c.height;
  const d = x.getImageData(0, 0, w, h), a = d.data, src = new Uint8ClampedArray(a);
  const [or, og, ob] = hex2rgb(col);
  const op = (i, j) => i >= 0 && j >= 0 && i < w && j < h && src[(j * w + i) * 4 + 3] > 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = (j * w + i) * 4;
    if (src[k + 3] === 0) {
      if (op(i - 1, j) || op(i + 1, j) || op(i, j - 1) || op(i, j + 1)) { a[k] = or; a[k + 1] = og; a[k + 2] = ob; a[k + 3] = 255; }
    } else if (rim) {
      if (!op(i, j - 1)) { a[k] = a[k] + (255 - a[k]) * 0.18; a[k + 1] = a[k + 1] + (255 - a[k + 1]) * 0.18; a[k + 2] = a[k + 2] + (255 - a[k + 2]) * 0.18; }
      else if (!op(i + 1, j)) { a[k] *= 0.78; a[k + 1] *= 0.78; a[k + 2] *= 0.8; }
    }
  }
  x.putImageData(d, 0, 0); return c;
}
// Variación de color por píxel (texturas "sucias" tipo pixel art)
export function noiseFill(x, x0, y0, w, h, base, amt, seed = 1) {
  const c = hex2rgb(base);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const n = (hash2(x0 + i, y0 + j, seed) - 0.5) * amt;
    x.fillStyle = rgb2hex(c.map(v => v + n * 255));
    x.fillRect(x0 + i, y0 + j, 1, 1);
  }
}

// ---- Fuente pixel 3x5 para carteles y letreros ----
const G = {
  A: '.#.#.#####.##.#',
  B: '##.#.###.#.###.',
  C: '.###..#..#...##',
  D: '##.#.##.##.###.',
  E: '####..##.#..###',
  F: '####..##.#..#..',
  G: '.###..#.##.#.##',
  H: '#.##.#####.##.#',
  I: '###.#..#..#.###',
  J: '..#..#..##.#.#.',
  K: '#.##.###.#.##.#',
  L: '#..#..#..#..###',
  M: '#...###.###.#.##...##...#',
  N: '#..###.##.###..##..#',
  O: '.#.#.##.##.#.#.',
  P: '##.#.###.#..#..',
  Q: '.#.#.##.###..##',
  R: '##.#.###.#.##.#',
  S: '.###...#...###.',
  T: '###.#..#..#..#.',
  U: '#.##.##.##.####',
  V: '#.##.##.##.#.#.',
  W: '#...##...##.#.###.###...#',
  X: '#.##.#.#.#.##.#',
  Y: '#.##.#.#..#..#.',
  Z: '###..#.#.#..###',
  '0': '####.##.##.####',
  '1': '.#.##..#..#.###',
  '2': '##...#.#.#..###',
  '3': '##...#.#...###.',
  '4': '#.##.####..#..#',
  '5': '####..##...###.',
  '6': '.###..####.####',
  '7': '###..#.#..#..#.',
  '8': '####.#####.####',
  '9': '####.####..###.',
  ' ': '...............',
  '.': '.............#.',
  '-': '......###......',
  '!': '.#..#..#.....#.',
  '?': '##...#.#.....#.',
  "'": '.#..#..........',
  ':': '....#.....#....',
  '/': '..#..#.#.#..#..',
  '&': '.#.#.#.#.#.#.##',
  '#': '#.#####.#####.#',
  ',': '..........#.#..',
};
const ACC = { 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ñ': 'N', 'Ü': 'U' };
export function pixelText(x, str, px, py, col, s = 1) {
  x.fillStyle = col;
  let cx = px;
  for (let ch of str.toUpperCase()) {
    ch = ACC[ch] || ch;
    const g = G[ch] || G[' '], gw = g.length / 5; // M y W miden 5 de ancho, N 4; el resto, 3
    for (let j = 0; j < 5; j++) for (let i = 0; i < gw; i++) if (g[j * gw + i] === '#') x.fillRect(cx + i * s, py + j * s, s, s);
    cx += (gw + 1) * s;
  }
}
export const pixelTextW = (str, s = 1) => [...str.toUpperCase()].reduce((w, ch) => w + ((G[ACC[ch] || ch] || G[' ']).length / 5 + 1) * s, 0) - s;

export const wait = ms => new Promise(r => setTimeout(r, ms));
export const pick = (arr, r = Math.random) => arr[Math.floor(r() * arr.length)];
