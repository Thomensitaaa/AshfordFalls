// ===== Minijuegos: pantalla encima del juego con un lienzo pixel art de 320×180 =====
// Uso: const r = await jugar(g, JUEGO). JUEGO = { titulo, ayuda, intro: [líneas], init(g) → estado,
//   update(st, dt, I, fin, g), draw(ctx, st) }. fin(resultado) termina la partida (se ve el final 1,6 s).
// Mientras dura, el mundo sigue vivo detrás pero Jason no se mueve (g.locked). Esc / Q: dejarlo (resultado null).
import { rect, pixelText, pixelTextW } from '../util.js';

export const MW = 320, MH = 180;
export const txt = (c, s, x, y, col, k = 1) => pixelText(c, s, Math.round(x), Math.round(y), col, k);
export const txtC = (c, s, cx, y, col, k = 1) => pixelText(c, s, Math.round(cx - pixelTextW(s, k) / 2), Math.round(y), col, k);
export const caja = (c, x, y, w, h, fondo, borde) => { rect(c, x, y, w, h, borde); rect(c, x + 1, y + 1, w - 2, h - 2, fondo); };
// barra de tiempo / paciencia (k de 0 a 1)
// flecha de pixel art (la fuente no tiene < ^ >): dir = 'left' | 'up' | 'down' | 'right', centrada en (x, y)
export function flecha(c, dir, x, y, col) {
  for (let k = 0; k < 4; k++) {
    const l = 1 + k * 2;
    if (dir === 'up') rect(c, x - k, y - 2 + k, l, 1, col); else if (dir === 'down') rect(c, x - k, y + 1 - k, l, 1, col);
    else if (dir === 'left') rect(c, x - 2 + k, y - k, 1, l, col); else rect(c, x + 1 - k, y - k, 1, l, col);
  }
}
export const barra = (c, x, y, w, k, col = '#e8c040') => { rect(c, x, y, w, 4, '#1a1020'); rect(c, x + 1, y + 1, Math.max(0, (w - 2) * k), 2, k < 0.25 ? '#e84a4a' : col); };

export function jugar(g, juego) {
  return new Promise(res => {
    const el = document.createElement('div'); el.id = 'mini';
    el.innerHTML = `<div class="mtit"></div><canvas width="${MW}" height="${MH}"></canvas><div class="mhelp"></div>`;
    el.querySelector('.mtit').textContent = juego.titulo;
    el.querySelector('.mhelp').textContent = juego.ayuda + ' · Esc: dejarlo';
    document.body.appendChild(el);
    const ctx = el.querySelector('canvas').getContext('2d'); ctx.imageSmoothingEnabled = false;
    const st = juego.init(g); st.t = 0;
    const antes = g.locked; g.locked = true;
    let fase = 'intro', fin = null, tFin = 0;
    const acabar = r => { if (fin) return; fin = { r }; tFin = 1.8; g.audio.play(r && r.bien ? 'quest' : 'blip'); };
    g.mini = {
      st, // (lo leen las pruebas)
      update(dt, I) {
        if (!fin && (I.consume('menu') || I.consume('cancel'))) { fin = { r: null }; tFin = 0; }
        if (fase === 'intro' && !fin) { if (I.consume('act')) { fase = 'juego'; g.audio.play('confirm'); } }
        else if (!fin) { st.t += dt; juego.update(st, dt, I, acabar, g); }
        else tFin -= dt;
        rect(ctx, 0, 0, MW, MH, '#000'); juego.draw(ctx, st);
        if (fase === 'intro' && !fin) {
          rect(ctx, 40, 40, 240, 100, 'rgba(10,6,20,0.92)'); rect(ctx, 40, 40, 240, 1, '#e8c040'); rect(ctx, 40, 139, 240, 1, '#e8c040');
          txtC(ctx, juego.titulo, 160, 48, '#e8c040');
          (juego.intro || []).forEach((l, i) => txtC(ctx, l, 160, 64 + i * 10, '#e8e0f0'));
          if (Math.floor(performance.now() / 400) % 2) txtC(ctx, `PULSA ${g.input.usingPad ? 'A' : 'E'} PARA EMPEZAR`, 160, 126, '#7ae8a0');
        }
        if (fin && fin.r) {
          rect(ctx, 60, 64, 200, 44, 'rgba(10,6,20,0.92)'); rect(ctx, 60, 64, 200, 1, '#e8c040'); rect(ctx, 60, 107, 200, 1, '#e8c040');
          txtC(ctx, fin.r.titulo || 'FIN', 160, 72, fin.r.bien ? '#7ae8a0' : '#e8a040', 2);
          if (fin.r.linea) txtC(ctx, fin.r.linea, 160, 92, '#e8e0f0');
        }
        if (fin && tFin <= 0) { el.remove(); g.mini = null; g.locked = antes; res(fin.r); }
      },
    };
  });
}
