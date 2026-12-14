// ===== Toby, el perro de los Becker: fotogramas de su animación =====
// Un solo pintor ('toby') con p.frame; el motor genera todos los fotogramas (p.frames) y la escena elige cuál
// se ve en cada momento (src/data/zonas/toby.js). El perro mira a la derecha y los fotogramas 11..21 son su espejo.
//   0-3 sentado (cola arriba/abajo × respiración) · 4-5 de pie moviendo la cola · 6-7 andando · 8 ladrando
//   9-10 agazapado con el pelo erizado (gruñe / ladra) · 22-23 de frente, erizado, mirando a la alcantarilla
import { rect, shade } from '../util.js';

export const TOBY_FRAMES = 24;

export const PERRO_PAINTERS = {
  toby(o, p) {
    const { x, P } = o;
    const f = p.frame || 0, [cx, cy] = P(0.5, 0.5, 0);
    const fur = p.fur || '#d8c8a8', dk = shade(fur, -0.35), lt = shade(fur, 0.25), eye = '#1a1a1a', tongue = '#e86a7a';
    // de frente (simétrico)
    if (f >= 22) {
      const R = (dx, dy, w, h, c) => rect(x, cx + dx, cy + dy, w, h, c);
      const open = f === 23;
      R(-5, -5, 2, 5, fur); R(3, -5, 2, 5, fur); R(-5, -1, 2, 1, dk); R(3, -1, 2, 1, dk);   // patas abiertas, firmes
      R(-4, -10, 8, 6, fur); R(-4, -10, 1, 6, dk); R(-1, -8, 2, 4, lt);                        // pecho
      R(-4, -6, 8, 1, dk);
      // pelo erizado sobre los hombros
      for (let i = -6; i <= 5; i += 2) { R(i, -12 - ((i + 6) % 4 ? 1 : 0), 1, 2 + ((i + 6) % 4 ? 1 : 0), dk); R(i + 1, -11, 1, 1, fur); }
      R(-3, -15, 6, 5, fur); R(-2, -16, 4, 1, fur); R(-2, -15, 4, 1, lt);                        // cabeza baja, redondeada
      R(-5, -15, 2, 2, dk); R(3, -15, 2, 2, dk); R(-5, -13, 1, 1, dk); R(4, -13, 1, 1, dk);        // orejas echadas atrás
      R(-2, -13, 1, 1, eye); R(1, -13, 1, 1, eye); R(-2, -14, 1, 1, dk); R(1, -14, 1, 1, dk);      // ojos y ceño
      R(-2, -12, 4, 2, lt); R(-1, -12, 2, 1, eye);                                               // hocico y nariz
      if (open) { R(-2, -10, 4, 2, '#3a1418'); R(-2, -10, 1, 1, '#f4f0e6'); R(1, -10, 1, 1, '#f4f0e6'); R(-1, -9, 2, 1, tongue); }
      else { R(-2, -10, 1, 1, '#f4f0e6'); R(1, -10, 1, 1, '#f4f0e6'); }                           // enseña los dientes
      R(-3, -9, 6, 1, '#c8283c'); R(0, -8, 1, 1, '#ffe23c');                                    // collar
      R(4, -13, 1, 3, dk); R(5, -15, 1, 2, dk);                                                  // cola tiesa asomando
      return;
    }
    const flip = f >= 11, k = f % 11;
    const R = (dx, dy, w, h, c) => rect(x, flip ? cx - dx - w : cx + dx, cy + dy, w, h, c);
    if (k <= 3) {
      // sentado (como el dibujo de siempre), respira y mueve la cola
      const tailUp = k % 2 === 0, breath = k >= 2;
      R(-4, -9, 8, 8, fur); R(-5, -3, 10, 3, fur); R(-4, -9, 1, 8, dk);
      if (breath) R(4, -8, 1, 4, fur);
      const hy = breath ? -1 : 0;
      R(1, -14 + hy, 6, 6, fur); R(6, -11 + hy, 3, 3, fur); R(8, -11 + hy, 1, 1, eye);
      R(1, -15 + hy, 2, 4, dk); R(4, -12 + hy, 1, 1, eye);
      R(1, -8, 5, 1, '#c8283c'); R(3, -7, 1, 1, '#ffe23c');
      R(2, -3, 2, 3, fur); R(5, -3, 2, 3, fur);
      R(7, -9 + hy, 2, breath ? 2 : 1, tongue);
      if (tailUp) { R(-7, -7, 3, 1, fur); R(-8, -9, 1, 2, fur); } else { R(-7, -5, 3, 1, fur); R(-9, -6, 2, 1, fur); }
      return;
    }
    const crouch = k >= 9, bark = k === 8 || k === 10, walk = k === 6 || k === 7;
    const by = crouch ? 1 : 0;                       // agazapado: el cuerpo más bajo
    // patas (las del lado lejano, más oscuras)
    if (walk) {
      const s = k === 6 ? 1 : -1;
      R(-6 + s, -5, 2, 5, fur); R(-3 - s, -5, 1, 5, dk); R(3 - s, -5, 2, 5, fur); R(6 + s, -5, 1, 5, dk);
    } else if (crouch) {
      R(-7, -4, 2, 4, fur); R(-4, -4, 1, 4, dk); R(4, -4, 2, 4, fur); R(7, -4, 1, 4, dk); R(8, -1, 1, 1, fur);
    } else {
      R(-6, -5, 2, 5, fur); R(-3, -5, 1, 5, dk); R(3, -5, 2, 5, fur); R(5, -5, 1, 5, dk);
      if (bark) { R(6, -3, 1, 3, fur); }               // al ladrar se le abren las patas delanteras
    }
    // cuerpo
    R(-7, -10 + by, 13, 5, fur); R(-7, -6 + by, 13, 1, dk); R(-7, -10 + by, 13, 1, lt); R(-7, -10 + by, 1, 5, dk);
    // cola
    const wag = walk ? k === 6 : k === 4;
    if (crouch) { R(-10, -9 + by, 3, 1, fur); R(-11, -9 + by, 1, 1, dk); }                         // tiesa, hacia atrás
    else if (wag) { R(-8, -11, 1, 1, fur); R(-9, -12, 1, 1, fur); R(-10, -14, 1, 2, fur); }
    else { R(-8, -11, 1, 1, fur); R(-9, -11, 1, 1, fur); R(-10, -12, 1, 1, fur); R(-11, -13, 1, 1, fur); }
    // pelo erizado en el lomo
    if (crouch) for (let i = -6; i <= 4; i += 2) { const h = (i + 6) % 4 ? 3 : 2; R(i, -10 + by - h + 1, 1, h, dk); R(i + 1, -11 + by, 1, 1, fur); }
    // cabeza: alta al ladrar, baja al gruñir
    const hx = crouch ? 5 : 4, hy = crouch ? -12 + by : bark ? -16 : -15;
    R(hx, hy, 6, 6, fur); R(hx, hy, 6, 1, lt);
    if (crouch) { R(hx - 1, hy + 1, 2, 2, dk); } else R(hx, hy - 1, 2, 4, dk);                     // orejas: echadas atrás / caídas
    R(hx + 3, hy + 2, 1, 1, eye);
    if (bark) {
      // boca abierta
      R(hx + 5, hy + 2, 3, 2, fur); R(hx + 7, hy + 2, 1, 1, eye);
      R(hx + 5, hy + 4, 3, 1, '#3a1418'); R(hx + 5, hy + 5, 2, 1, fur); R(hx + 6, hy + 4, 1, 1, tongue);
      if (crouch) R(hx + 7, hy + 4, 1, 1, '#f4f0e6');
    } else {
      R(hx + 5, hy + 3, 3, 3, fur); R(hx + 7, hy + 3, 1, 1, eye);
      if (crouch) R(hx + 6, hy + 5, 1, 1, '#f4f0e6'); else if (k === 5) R(hx + 6, hy + 6, 1, 2, tongue);
    }
    R(hx, hy + 6, 3, 1, '#c8283c'); R(hx + 1, hy + 7, 1, 1, '#ffe23c');                         // collar
  },
};
