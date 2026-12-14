// ===== Objetos de la Calle Mayor oeste: poste de barbero (animado), carritos, sillón de barbero,
// pizarra de acera, máquina de chicles y señal de obras de la Carretera 9 =====
// Se enganchan a PAINTERS de props.js. Solo usan las utilidades en tiempo de pintado (sin ciclos al cargar).
import { poly, rect, shade, pixelText, pixelTextW, mkCanvas } from '../util.js';
import { box, onPlaneY } from './props.js';

const b3 = (x, P, a0, b0, a1, b1, z0, z1, c) => box(x, P, a0, b0, a1, b1, z0, z1, shade(c, 0.12), c, shade(c, -0.25));
const CH = '#c8ccd4', CH_DK = '#7a7e88';

export const OESTE_PAINTERS = {
  // Poste de barbero pegado a la fachada. p.frame (0..5) desplaza las franjas: con p.frames el motor lo anima.
  barberpole(o, p) {
    const { x, ex, P } = o;
    const f = p.frame || 0;
    const [bx, by] = P(0.5, 0.15, 0);
    // soporte a la pared
    const T = by - 34;                     // altura total ~ 34 px: queda bajo el letrero
    rect(x, bx - 1, T + 2, 3, 2, CH_DK);
    // remates cromados
    for (const [yy, h] of [[T + 2, 3], [T + 25, 3]]) { rect(x, bx - 4, yy, 9, h, CH); rect(x, bx - 4, yy, 9, 1, '#f0f2f6'); rect(x, bx + 3, yy, 2, h, CH_DK); }
    rect(x, bx - 1, T, 3, 2, CH); rect(x, bx, T - 1, 1, 1, '#f0f2f6');
    rect(x, bx, T + 28, 1, 3, CH_DK);
    // cilindro de cristal con franjas en espiral (rojo, blanco, azul)
    const top = T + 5, h = 20, w = 7;
    const cols = ['#d02030', '#f4f4f0', '#2a4ab0', '#f4f4f0'];
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const band = Math.floor(((i + j + f * 2) % 12 + 12) % 12 / 3);
      let c = cols[band];
      if (i === 0) c = shade(c, -0.35); else if (i === w - 1) c = shade(c, -0.25); else if (i === 2) c = shade(c, 0.18);
      rect(x, bx - 3 + i, top + j, 1, 1, c);
      rect(ex, bx - 3 + i, top + j, 1, 1, band === 0 ? '#ff5060' : band === 2 ? '#6080ff' : '#fffaf0');
    }
    rect(x, bx - 2, top + 1, 1, h - 2, 'rgba(255,255,255,0.35)');
  },
  // Fila de carritos de supermercado encajados
  cart(o, p) {
    const { x, P } = o;
    const n = p.n || 2;
    for (let k = n - 1; k >= 0; k--) {
      const a = 0.08 + k * 0.28;
      const [x0, y0] = P(a, 0.6, 0);
      // ruedas
      rect(x, x0 + 1, y0 - 2, 2, 2, '#222'); rect(x, x0 + 10, y0 - 2, 2, 2, '#222');
      rect(x, x0 + 1, y0 - 4, 11, 1, CH_DK);
      // cesta de alambre (trapecio)
      const bt = y0 - 15, bb = y0 - 6;
      for (let j = bt; j <= bb; j++) { const inset = Math.round((j - bt) * 0.25); rect(x, x0 + inset, j, 1, 1, CH); rect(x, x0 + 13 - inset, j, 1, 1, CH_DK); }
      for (let i = 0; i <= 13; i++) { rect(x, x0 + i, bt, 1, 1, '#e8eaee'); if (i > 2 && i < 11) rect(x, x0 + i, bb, 1, 1, CH_DK); }
      for (let i = 2; i < 13; i += 2) for (let j = bt + 1; j < bb; j++) if ((i + j) % 4 === 0) rect(x, x0 + i, j, 1, 1, '#9aa0aa');
      for (let j = bt + 3; j < bb; j += 3) rect(x, x0 + 1, j, 12, 1, '#9aa0aa');
      // asa roja
      rect(x, x0 - 2, bt - 3, 2, 4, CH_DK); rect(x, x0 - 3, bt - 4, 3, 1, '#d02030');
      rect(x, x0 + 4, y0 - 5, 1, 1, '#333');
    }
  },
  // Sillón de barbero en la acera (Sal corta fuera cuando hace bueno)
  // Sillón de barbero en la acera (Sal corta fuera cuando hace bueno). Va en dos piezas para que el cliente
  // quede "dentro": part 'back' (respaldo, una fila por detrás) y part 'front' (asiento, brazos y pie, delante).
  barberchair(o, p) {
    const { x, P } = o;
    if (p.part === 'back') {
      const B = 1.0;
      b3(x, P, 0.18, B + 0.3, 0.82, B + 0.4, 10, 30, '#c8283c');
      for (let z = 14; z < 30; z += 4) { const [sx, sy] = P(0.2, B + 0.4, z); rect(x, sx, sy, 9, 1, '#a01e2a'); }
      b3(x, P, 0.3, B + 0.3, 0.7, B + 0.38, 30, 35, '#1a1a20');
      b3(x, P, 0.46, B + 0.3, 0.54, B + 0.34, 26, 30, CH);
      return;
    }
    b3(x, P, 0.3, 0.45, 0.7, 0.75, 0, 3, '#9aa0aa');
    b3(x, P, 0.45, 0.5, 0.55, 0.62, 3, 8, CH);
    b3(x, P, 0.12, 0.35, 0.88, 0.82, 8, 13, '#b02030');
    for (const a of [0.04, 0.84]) { b3(x, P, a, 0.3, a + 0.12, 0.8, 13, 17, '#d8d8dc'); b3(x, P, a + 0.03, 0.66, a + 0.08, 0.72, 8, 13, CH_DK); }
    b3(x, P, 0.25, 0.8, 0.75, 0.92, 3, 5, CH);
    const [fx, fy] = P(0.14, 0.82, 11); rect(x, fx, fy, 11, 1, '#e85060');
  },
  // Pizarra de acera (caballete) con tiza
  aboard(o, p) {
    const { x, P } = o;
    const lines = p.lines || ['OPEN'];
    const [f, fx] = mkCanvas(18, 22);
    rect(fx, 0, 0, 18, 22, '#6a4428'); rect(fx, 1, 1, 16, 20, '#26302a');
    lines.slice(0, 3).forEach((t, i) => pixelText(fx, t.slice(0, 4), Math.max(1, Math.round((18 - pixelTextW(t.slice(0, 4))) / 2)), 3 + i * 6, ['#f4f0e6', p.accent || '#ffd060', '#9ad0ff'][i]));
    const [lx, ly] = P(0.2, 0.55, 0); rect(x, lx, ly - 4, 1, 4, '#4a2e1a'); rect(x, lx + 16, ly - 4, 1, 4, '#4a2e1a');
    onPlaneY(x, f, ...P(0.2, 0.55, 26));
    rect(x, lx + 2, ly - 3, 13, 1, '#4a2e1a');
  },
  // Máquina de chicles de bola
  gumball(o) {
    const { x, ex, P } = o;
    b3(x, P, 0.36, 0.4, 0.64, 0.62, 0, 3, '#8a1e24');
    b3(x, P, 0.47, 0.47, 0.53, 0.55, 3, 12, CH_DK);
    b3(x, P, 0.36, 0.4, 0.64, 0.62, 12, 19, '#c8283c');
    const [cx, cy] = P(0.5, 0.55, 26);
    for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) {
      const d = i * i + j * j; if (d > 36) continue;
      let c = d > 28 ? '#9ab8c8' : ['#e83a3a', '#f0d020', '#3a8ae8', '#40c060', '#f4f0e6', '#ff6ab0'][((i + 9) * 7 + (j + 9) * 3) % 6];
      if (i < -1 && j < -2 && d < 20) c = '#e8f4ff';
      rect(x, cx + i, cy + j, 1, 1, c);
    }
    rect(x, cx - 2, cy - 8, 5, 2, '#c8283c'); rect(x, cx - 1, cy + 9, 3, 2, CH);
    rect(x, cx - 1, cy + 11, 2, 1, '#f0d020');
  },
  // Señal de obras: Carretera 9 (próximamente)
  roadsign(o) {
    const { x, ex, P } = o;
    for (const a of [0.2, 0.78]) { const [lx, ly] = P(a, 0.5, 0); rect(x, lx, ly - 22, 2, 22, '#5a5e66'); }
    const [f, fx] = mkCanvas(24, 24), [fe, fex] = mkCanvas(24, 24);
    rect(fx, 0, 0, 24, 24, '#1a1a20'); rect(fx, 1, 1, 22, 22, '#ee7a1e');
    pixelText(fx, 'RTE', 6, 2, '#1a1a20'); pixelText(fx, '9', 10, 8, '#1a1a20');
    rect(fx, 2, 14, 20, 1, '#1a1a20');
    pixelText(fx, 'SOON', 4, 16, '#1a1a20');
    for (let i = 0; i < 24; i += 4) { rect(fx, i, 23, 2, 1, '#f4f0e6'); }
    rect(fex, 3, 0, 2, 2, '#ffb040'); rect(fex, 19, 0, 2, 2, '#ffb040');
    onPlaneY(x, f, ...P(0.12, 0.5, 46)); onPlaneY(ex, fe, ...P(0.12, 0.5, 46));
    const [bx, by] = P(0.12, 0.5, 48); rect(x, bx + 3, by, 2, 2, '#f8a020'); rect(x, bx + 19, by, 2, 2, '#f8a020');
  },
};
