// ===== Toby, el perro de los Becker (Elm Street): comportamiento =====
// Sentado junto a su caseta respira y mueve la cola; si Jason pasa cerca se levanta, se acerca a la valla y lo mira;
// al ladrar da un saltito. De noche, cuando ladra al desagüe, se planta frente a la alcantarilla con el pelo erizado.
// Nunca sale de su jardín (x 50.3..53.5, y 4.8..5.45: la valla está en la fila 6 y la cancela en x = 49). Va por la parte
// de atrás del césped para que asome por encima de la valla.
// Los fotogramas los pinta art/perro.js; aquí se elige cuál se ve y se mueve el sprite del objeto 'toby'.
import { clamp } from '../../util.js';
import { toN, WS } from '../../iso.js';

const HOME = [53.1, 5.0], X0 = 50.3, X1 = 53.5, YF = 5.45, DRAIN_SPOT = [53.5, 5.45];
const T = { obj: null, x: HOME[0], y: HOME[1], face: 1, hop: 0, barkT: 0, drainT: 0, alertT: 0, it: null, ent: { x: HOME[0], y: HOME[1], z: 24, fixed: true } };

// posición del perro (para los bocadillos y para saber a qué distancia está Jason)
export const toby = T;

// ladrido con saltito (y bocadillo opcional)
export function tobyBark(g, text, dur = 1.8) {
  T.barkT = 0.9;
  if (text) g.ui.bubble(T.ent, text, dur);
}
// de noche: va frente a la alcantarilla y le ladra un rato
export function tobyDrain(g, text) {
  T.drainT = 8;
  tobyBark(g, text, 2.6);
}

export function tobyTick(g, dt) {
  const W = g.world;
  if (!T.obj || !W.props.includes(T.obj)) {           // escena recién cargada
    T.obj = W.props.find(o => o.p.id === 'toby'); if (!T.obj) return;
    T.x = HOME[0]; T.y = HOME[1]; T.face = 1; T.barkT = T.drainT = T.alertT = 0;
    T.it = (g.scene.interact || []).find(i => i.id === 'elmDog');
  }
  const p = g.player, time = g.R.time;
  T.barkT = Math.max(0, T.barkT - dt); T.drainT = Math.max(0, T.drainT - dt); T.alertT = Math.max(0, T.alertT - dt);
  const near = g.mode === 'play' && Math.hypot(p.x - T.x, p.y - T.y) < 4.5;
  if (near) T.alertT = 2.5;
  // a dónde quiere ir
  let tx = HOME[0], ty = HOME[1], mode = 'sit';
  if (T.drainT > 0) { [tx, ty] = DRAIN_SPOT; mode = 'drain'; if (T.barkT <= 0 && Math.random() < dt * 0.6) T.barkT = 0.9; }
  else if (T.alertT > 0) { tx = clamp(p.x + (HOME[0] > p.x ? 0.9 : -0.9), X0, X1); ty = YF; mode = 'alert'; }   // junto a la valla, a un lado de Jason
  const dx = tx - T.x, dy = ty - T.y, d = Math.hypot(dx, dy), sp = 2.4 * dt;
  const moving = d > 0.12;
  if (moving) { T.x += dx / d * Math.min(sp, d); T.y += dy / d * Math.min(sp, d); if (Math.abs(dx) > 0.05) T.face = dx > 0 ? 1 : -1; }
  T.x = clamp(T.x, X0, X1); T.y = clamp(T.y, 4.8, YF);
  if (!moving && mode === 'alert' && Math.abs(p.x - T.x) > 0.2) T.face = p.x > T.x ? 1 : -1;   // mira a Jason
  // fotograma
  const flip = T.face < 0 ? 11 : 0, barking = T.barkT > 0 && (T.barkT > 0.6 || (T.barkT < 0.45 && T.barkT > 0.15));
  let fr;
  if (moving) fr = flip + 6 + (Math.floor(time * 9) % 2);
  else if (mode === 'drain') fr = barking ? 23 : 22;
  else if (mode === 'alert' || T.barkT > 0) fr = barking ? flip + 8 : flip + 4 + (Math.floor(time * 7) % 2);
  else fr = flip + (Math.floor(time * 1.4) % 2) * 2 + (Math.floor(time * 3.2) % 2);              // sentado: respira y mueve la cola
  if (mode === 'drain' && moving && T.barkT > 0) fr = flip + 10;
  // saltito al ladrar (dos botes en 0,9 s)
  const ph = T.barkT > 0 ? (0.9 - T.barkT) / 0.45 : 0, z = T.barkT > 0 ? Math.round(Math.abs(Math.sin(ph * Math.PI)) * (mode === 'drain' ? 2 : 4)) : 0;
  const o = T.obj, a = o.frames ? o.frames[0] : o.a;
  o.frame = fr;
  const [sx, sy] = toN(T.x - 0.5, T.y - 0.5);
  o.views[0].position.set(Math.round(sx - a.ox) * WS, Math.round(sy - a.oy - z) * WS);
  o.views[0].zIndex = (T.y + 0.55) * 100;               // delante de la caseta (5.9), detrás de la valla (6.9)
  T.ent.x = T.x + 0.1; T.ent.y = T.y;
  if (T.it) { T.it.x = T.x; T.it.y = T.y; }
}
