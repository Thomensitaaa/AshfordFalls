// ===== Ambiente de los interiores: la luz que entra por el escaparate y las ventanas del fondo =====
// Se pinta en coordenadas nativas (16 px por tile en x, 6 px por tile en y) y el motor lo mezcla en el mapa de luz
// (world.js): de día, recuadros de sol sobre el suelo junto a la fachada; de noche, el azul de la calle y el reflejo
// naranja de las farolas. Las ventanas de la pared del fondo tienen su versión de día y de noche (capa aditiva).
import { mkCanvas, rect, clamp, hash2 } from '../util.js';
import { TXN, TYN } from '../iso.js';

// Mancha de luz del escaparate sobre el suelo. W, D: tamaño de la sala en tiles.
// e: { x0, x1 } tramo de fachada con cristal (tiles), prof: hasta dónde entra la luz (tiles), farolas: x de las farolas de fuera.
export function paintEscaparate(W, D, e = {}) {
  const x0 = e.x0 ?? 0, x1 = e.x1 ?? W, prof = e.prof ?? 4.5, farolas = e.farolas || [x0 + (x1 - x0) * 0.22, x0 + (x1 - x0) * 0.78];
  const ph = Math.ceil(prof * TYN) + 4, pw = TXN * W + 24, ox = 12;      // lienzo: franja del suelo junto a la fachada
  const mkLayer = () => mkCanvas(pw, ph);
  const [dc, dx] = mkLayer(), [nc, nx] = mkLayer();
  const di = dx.createImageData(pw, ph), ni = nx.createImageData(pw, ph);
  // cristales: paneles de ~1,4 tiles separados por montantes de 2 px
  const panes = []; const n = Math.max(1, Math.round((x1 - x0) / 1.4)), pwT = (x1 - x0) / n;
  for (let k = 0; k < n; k++) panes.push([x0 + k * pwT, x0 + (k + 1) * pwT]);
  const q = v => Math.round(clamp(v, 0, 1) * 7) / 7;                     // bandas, como las demás luces
  for (let j = 0; j < ph; j++) {
    const d = (ph - 1 - j) / TYN;                                       // profundidad desde la fachada (tiles)
    const f = clamp(1 - d / prof, 0, 1);
    for (let i = 0; i < pw; i++) {
      const xt = (i - ox) / TXN, k = (j * pw + i) * 4;
      // de día el sol entra algo sesgado (luz de la tarde por la derecha)
      const xs = xt - d * 0.35;
      let inPane = 0;
      for (const [a, b] of panes) if (xs > a + 0.07 && xs < b - 0.07) { inPane = 1; break; }
      const wash = xt > Math.max(0, x0 - 0.3) && xt < Math.min(W, x1 + 0.3) ? 1 : 0;   // sin salirse de la sala
      const dv = q((inPane ? 0.62 : 0.12) * f * f * wash + (hash2(i, j, 5) > 0.97 ? 0.04 : 0));
      di.data[k] = 255; di.data[k + 1] = 244; di.data[k + 2] = 222; di.data[k + 3] = dv * 255;
      // de noche: el azul de la calle por los cristales y dos manchas cálidas de farola
      const xn = xt + d * 0.1;
      let inN = 0; for (const [a, b] of panes) if (xn > a + 0.07 && xn < b - 0.07) { inN = 1; break; }
      let warm = 0; for (const fx of farolas) warm = Math.max(warm, clamp(1 - Math.abs(xt - fx) / 1.1, 0, 1));
      const nb = (inN ? 0.6 : 0.14) * f * wash, nw = warm * warm * f * f * 0.75 * wash * (inN ? 1 : 0.4);
      const nv = q(Math.max(nb, nw));
      const t = nv > 0 ? nw / (nb + nw + 1e-6) : 0;
      ni.data[k] = 70 + 185 * t; ni.data[k + 1] = 100 + 70 * t; ni.data[k + 2] = 190 - 110 * t; ni.data[k + 3] = nv * 255;
    }
  }
  dx.putImageData(di, 0, 0); nx.putImageData(ni, 0, 0);
  return { dia: dc, noche: nc, x: -ox, y: D * TYN - ph };
}

// Ventanas de la pared del fondo (u, v, w, h en px de la textura de la pared). Devuelve dos capas para sumar encima:
// de día, cielo claro; de noche, azul oscuro con el reflejo de una farola y alguna estrella.
export function paintVentanas(W, H, ventanas) {
  const [dc, dx] = mkCanvas(TXN * W, H), [nc, nx] = mkCanvas(TXN * W, H);
  for (const v of ventanas) {
    const { u, w, h } = v, y0 = v.v;
    for (let j = 0; j < h; j++) {
      const t = j / Math.max(1, h - 1);
      rect(dx, u, y0 + j, w, 1, `rgba(${Math.round(150 + 60 * t)},${Math.round(190 + 40 * t)},255,${0.55 + 0.15 * t})`);
      rect(nx, u, y0 + j, w, 1, `rgba(${Math.round(30 + 20 * t)},${Math.round(44 + 26 * t)},${Math.round(100 + 40 * t)},0.55)`);
    }
    // brillo diagonal del cristal (día) y reflejo de farola (noche)
    for (let k = 0; k < Math.min(w, h); k++) { rect(dx, u + 2 + k, y0 + h - 2 - k, 1, 1, 'rgba(255,255,255,0.45)'); }
    const fx = u + Math.round(w * (v.farola ?? 0.7)), fy = y0 + Math.round(h * 0.55);
    rect(nx, fx - 1, fy - 1, 3, 3, 'rgba(255,170,80,0.55)'); rect(nx, fx, fy, 1, 1, 'rgba(255,220,150,0.95)');
    rect(nx, fx - 2, fy, 5, 1, 'rgba(255,150,70,0.3)');
    rect(nx, u + 2, y0 + 1, 1, 1, 'rgba(220,230,255,0.9)');
    // montantes (no brillan)
    for (const m of v.montantes || [Math.floor(w / 2)]) { dx.clearRect(u + m, y0, 1, h); nx.clearRect(u + m, y0, 1, h); }
  }
  return { dia: dc, noche: nc, x: 0, y: -H };
}
