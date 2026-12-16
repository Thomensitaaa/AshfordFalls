// ===== Elm Street baja: objetos propios (huellas mojadas, verja del sendero y cartel de la bajada) =====
// Pintores con la firma de siempre (o, p): o.x = lienzo, o.ex = emisivo, o.P(a, b, z) = proyección dentro de la casilla.
import { rect, shade, hash2, pixelText } from '../util.js';

export const ELMB_PAINTERS = {
  // Huellas de pies descalzos, mojadas, que solo ve Jason («ver la señal»). p.dx, p.dy: hacia dónde van (casillas).
  // Dos pisadas por casilla, alternando izquierda y derecha; un brillo azulado tenue en el lienzo emisivo.
  huellas(o, p) {
    const { x, ex, P } = o, dx = p.dx ?? 0, dy = p.dy ?? 1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    for (let k = 0; k < 2; k++) {
      const t = 0.25 + k * 0.5, side = k ? 1 : -1;
      const a = 0.5 + ux * (t - 0.5) - uy * 0.13 * side, b = 0.5 + uy * (t - 0.5) + ux * 0.13 * side;
      const [cx, cy] = P(a, b, 0);
      // el pie en pantalla: f = hacia dónde apunta (la casilla mide 16 px de ancho y 6 de fondo), n = de lado
      let fx = ux * 16, fy = uy * 6; const fl = Math.hypot(fx, fy) || 1; fx /= fl; fy /= fl;
      const nx = -fy, ny = fx, c = '#33505e', hi = '#a8e0f0';            // opacos: crisp() binariza el alfa
      const px = (s, n, col, cv = x) => rect(cv, Math.round(cx + fx * (s - 2.5) + nx * n), Math.round(cy + fy * (s - 2.5) + ny * n), 1, 1, col);
      for (let s = 0; s <= 1; s++) px(s, 0, c);                                         // talón
      for (let s = 2; s <= 4; s++) { px(s, 0, c); px(s, side * 0.9, c); }               // planta
      for (const n of [-1, 0, 1]) px(5.6, n * 0.9, c);                                   // dedos
      px(3, 0, hi); px(0, 0, hi);                                                        // brillo del agua
      for (let s = 0; s <= 5; s++) px(s, 0, '#5ab0d0', ex);                              // brillo tenue de noche
    }
    // gotitas sueltas
    for (let i = 0; i < 3; i++) { const [gx, gy] = P(0.2 + hash2(i, dx * 7 + dy, 3) * 0.6, 0.2 + hash2(dy * 5, i, 9) * 0.6, 0); rect(x, gx, gy, 1, 1, '#5a8494'); }
  },
  // Verja de tubo del condado con cadena y candado; cartel de «sendero cerrado»
  verjaSendero(o) {
    const { x, P } = o, metal = '#8a8e92', dk = '#4a4e54';
    const [l0, b0] = P(0.05, 0.6, 0), [r0] = P(0.95, 0.6, 0);
    for (const px of [l0, r0 - 2]) { rect(x, px, b0 - 22, 2, 22, dk); rect(x, px, b0 - 22, 1, 22, metal); }
    for (const yy of [b0 - 20, b0 - 12, b0 - 5]) { rect(x, l0 + 2, yy, r0 - l0 - 4, 2, metal); rect(x, l0 + 2, yy + 1, r0 - l0 - 4, 1, dk); }
    for (let i = l0 + 6; i < r0 - 4; i += 6) rect(x, i, b0 - 20, 1, 17, dk);
    // cadena y candado
    const cx = Math.round((l0 + r0) / 2);
    for (let i = -6; i <= 6; i += 2) rect(x, cx + i, b0 - 13 + Math.round(Math.abs(i) / 4), 2, 1, '#b8b0a0');
    rect(x, cx - 2, b0 - 11, 5, 4, '#c8a030'); rect(x, cx - 1, b0 - 13, 3, 2, '#8a8a8a'); rect(x, cx, b0 - 10, 1, 1, '#2a2a2a');
    // cartel
    rect(x, cx - 15, b0 - 34, 30, 11, '#f4f0e6'); rect(x, cx - 14, b0 - 33, 28, 9, '#c8283c');
    pixelText(x, 'CERRADO', cx - 13, b0 - 32, '#f4f0e6');
    rect(x, cx - 1, b0 - 23, 2, 3, dk);
  },
  // Cartel de calle (dos placas verdes en cruz): ELM ST y la flecha de la bajada
  cartelCalle(o, p) {
    const { x, P } = o, [cx, cy] = P(0.5, 0.5, 0);
    rect(x, cx - 1, cy - 40, 2, 40, '#7a7e86'); rect(x, cx - 1, cy - 40, 1, 40, '#a8acb4');
    rect(x, cx - 14, cy - 46, 28, 7, '#1f6a3a'); rect(x, cx - 13, cy - 45, 26, 5, '#2a8a4a');
    pixelText(x, p.t1 || 'ELM ST', cx - 12, cy - 45, '#f4f0e6');
    rect(x, cx - 10, cy - 38, 20, 7, '#1f6a3a'); rect(x, cx - 9, cy - 37, 18, 5, '#2a8a4a');
    pixelText(x, p.t2 || 'BAJA', cx - 8, cy - 37, '#f4f0e6');
  },
  // Escalones de cemento que bajan la ladera (planos, en el suelo)
  escalones(o) {
    const { x, P } = o;
    for (let k = 0; k < 4; k++) {
      const [a0, b0] = P(0.1, 0.1 + k * 0.22, 0), [a1] = P(0.9, 0.1 + k * 0.22, 0);
      rect(x, a0, b0, a1 - a0, 2, shade('#b8b2a6', -k * 0.06)); rect(x, a0, b0 + 2, a1 - a0, 1, '#6a665e');
    }
  },
};
