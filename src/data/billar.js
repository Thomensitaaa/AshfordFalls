// ===== Una partida con Clem (secundaria, tanda 3): billar sencillo en The Spillway =====
// Mesa vista desde arriba con 6 bolas (a la mesa del bar le faltan dos). Por turnos: quien mete una bola sigue tirando;
// gana el primero que mete 3. Jason apunta con izquierda/derecha (arriba/abajo, fino) y tira con E dos veces (fuerza).
// Clem apunta solo, con algo de pulso de bar. Se juega de 17 a 21 h (Clem llega a las 17; Roz echa a los menores a las 21).
import { rect } from '../util.js';
import { jugar, MW, MH, txt, txtC, caja, barra } from '../engine/minijuegos.js';

const X0 = 52, Y0 = 40, X1 = 268, Y1 = 140, RB = 3.5, RP = 7;
const POCKETS = [[X0, Y0], [160, Y0 - 2], [X1, Y0], [X0, Y1], [160, Y1 + 2], [X1, Y1]];
const COLORES = ['#e8c020', '#2a5ab8', '#c82a2a', '#6a2a9a', '#e87a20', '#2a8a3a'];
const SALIDA = [100, 90];

function nuevaMesa() {
  const b = [{ x: SALIDA[0], y: SALIDA[1], vx: 0, vy: 0, blanca: true }];
  [[200, 90], [207, 86], [207, 94], [214, 82], [214, 90], [214, 98]].forEach(([x, y], i) => b.push({ x, y, vx: 0, vy: 0, col: COLORES[i] }));
  return b;
}
const quietas = s => s.bolas.every(b => b.dentro || Math.hypot(b.vx, b.vy) < 0.5);

function fisica(s, dt) {
  const n = 8, h = dt / n, B = s.bolas.filter(b => !b.dentro);
  for (let k = 0; k < n; k++) {
    for (const b of B) {
      if (b.dentro) continue;
      b.x += b.vx * h; b.y += b.vy * h;
      const v = Math.hypot(b.vx, b.vy);
      if (v > 0) { const nv = Math.max(0, v * Math.exp(-0.9 * h) - 40 * h); b.vx *= nv / v; b.vy *= nv / v; }
      for (const [px, py] of POCKETS) if (Math.hypot(b.x - px, b.y - py) < RP) { b.dentro = true; b.vx = b.vy = 0; s.metidas.push(b); s.ruido = 'pickup'; break; }
      if (b.dentro) continue;
      if (b.x < X0 + RB) { b.x = X0 + RB; b.vx = Math.abs(b.vx) * 0.8; } if (b.x > X1 - RB) { b.x = X1 - RB; b.vx = -Math.abs(b.vx) * 0.8; }
      if (b.y < Y0 + RB) { b.y = Y0 + RB; b.vy = Math.abs(b.vy) * 0.8; } if (b.y > Y1 - RB) { b.y = Y1 - RB; b.vy = -Math.abs(b.vy) * 0.8; }
    }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], c = B[j]; if (a.dentro || c.dentro) continue;
      const dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy);
      if (d > 0 && d < RB * 2) {
        const nx = dx / d, ny = dy / d, sep = (RB * 2 - d) / 2;
        a.x -= nx * sep; a.y -= ny * sep; c.x += nx * sep; c.y += ny * sep;
        const rel = (a.vx - c.vx) * nx + (a.vy - c.vy) * ny;
        if (rel > 0) { const j2 = rel * 0.96; a.vx -= j2 * nx; a.vy -= j2 * ny; c.vx += j2 * nx; c.vy += j2 * ny; if (!s.choque) s.choque = true; }
      }
    }
  }
}

// Clem: busca la bola y la tronera más fáciles (bola fantasma) y tira con un poco de error
function apuntaClem(s) {
  const blanca = s.bolas[0]; let mejor = null;
  for (const b of s.bolas) {
    if (b.blanca || b.dentro) continue;
    for (const [px, py] of POCKETS) {
      const dx = px - b.x, dy = py - b.y, d = Math.hypot(dx, dy), gx = b.x - dx / d * RB * 2, gy = b.y - dy / d * RB * 2;
      const ax = gx - blanca.x, ay = gy - blanca.y, da = Math.hypot(ax, ay);
      const corte = (ax * dx + ay * dy) / (da * d); // 1 = recto
      if (corte < 0.3) continue;
      const nota = corte * 2 - (d + da) / 200;
      if (!mejor || nota > mejor.nota) mejor = { nota, ang: Math.atan2(ay, ax), fuerza: Math.min(1, 0.35 + (d + da) / 320) };
    }
  }
  if (!mejor) { const b = s.bolas.find(b => !b.blanca && !b.dentro); mejor = { ang: Math.atan2(b.y - blanca.y, b.x - blanca.x), fuerza: 0.7 }; }
  return { ang: mejor.ang + (Math.random() - 0.5) * 0.06, fuerza: mejor.fuerza };
}

function tirar(s, ang, fuerza) {
  const b = s.bolas[0]; b.vx = Math.cos(ang) * (60 + fuerza * 360); b.vy = Math.sin(ang) * (60 + fuerza * 360);
  s.fase = 'rodando'; s.metidas = []; s.ruido = 'step';
}

const BILLAR = {
  titulo: 'UNA PARTIDA CON CLEM', ayuda: 'Izquierda/derecha: apuntar (arriba/abajo: fino) · E: cargar y tirar',
  intro: ['A TRES BOLAS: EL PRIMERO QUE METE', 'TRES, GANA. SI METES UNA, SIGUES.', 'APUNTA CON LAS FLECHAS. E PARA', 'CARGAR LA FUERZA Y E OTRA VEZ PARA TIRAR.'],
  init: () => ({ bolas: nuevaMesa(), turno: 'jason', fase: 'apuntar', ang: 0, carga: null, pw: 0, puntos: { jason: 0, clem: 0 }, metidas: [], espera: 0, aviso: null, tiros: 0 }),
  update(s, dt, I, fin) {
    const A = this.g.audio;
    if (s.aviso) { s.aviso.t -= dt; if (s.aviso.t <= 0) s.aviso = null; }
    if (s.fase === 'apuntar' && s.turno === 'jason') {
      if (I.down('left')) s.ang -= dt * 1.6; if (I.down('right')) s.ang += dt * 1.6;
      if (I.down('up')) s.ang -= dt * 0.25; if (I.down('down')) s.ang += dt * 0.25;
      if (s.carga != null) s.carga += dt;
      if (I.consume('act')) { if (s.carga == null) s.carga = 0; else { s.pw = Math.abs(Math.sin(s.carga * 2.2)); tirar(s, s.ang, s.pw); s.carga = null; s.tiros++; } }
    } else if (s.fase === 'apuntar' && s.turno === 'clem') {
      if (!s.plan) { s.plan = apuntaClem(s); s.espera = 1.3; }
      s.ang += Math.atan2(Math.sin(s.plan.ang - s.ang), Math.cos(s.plan.ang - s.ang)) * Math.min(1, dt * 4);
      s.espera -= dt; if (s.espera <= 0) { tirar(s, s.plan.ang, s.plan.fuerza); s.plan = null; s.tiros++; }
    } else if (s.fase === 'rodando') {
      fisica(s, dt);
      if (s.ruido) { A.play(s.ruido === 'pickup' ? 'pickup' : 'step'); s.ruido = null; } if (s.choque) { A.play('blip'); s.choque = false; }
      if (quietas(s)) {
        const blanca = s.bolas[0], buenas = s.metidas.filter(b => !b.blanca).length, rasca = !!blanca.dentro;
        s.puntos[s.turno] += buenas;
        if (blanca.dentro) { blanca.dentro = false; blanca.x = SALIDA[0]; blanca.y = SALIDA[1]; while (s.bolas.some(b => b !== blanca && !b.dentro && Math.hypot(b.x - blanca.x, b.y - blanca.y) < RB * 2)) blanca.y -= RB * 2; s.aviso = { t: 1.4, s: '¡BLANCA DENTRO!' }; }
        const quedan = s.bolas.filter(b => !b.blanca && !b.dentro).length;
        if (s.puntos.jason >= 3 || s.puntos.clem >= 3 || !quedan || s.tiros > 40) {
          const gana = s.puntos.jason > s.puntos.clem;
          return fin({ bien: gana, gana, titulo: gana ? '¡HAS GANADO!' : 'GANA CLEM', linea: `JASON ${s.puntos.jason} · CLEM ${s.puntos.clem}` });
        }
        if (!buenas || rasca) { s.turno = s.turno === 'jason' ? 'clem' : 'jason'; if (!s.aviso) s.aviso = { t: 1.1, s: s.turno === 'jason' ? 'TU TURNO' : 'TURNO DE CLEM' }; }
        else if (!s.aviso) s.aviso = { t: 1.0, s: s.turno === 'jason' ? '¡DENTRO! SIGUES' : 'CLEM SIGUE' };
        if (s.turno === 'jason') { const b = s.bolas.find(b => !b.blanca && !b.dentro); if (b) s.ang = Math.atan2(b.y - blanca.y, b.x - blanca.x); }
        s.fase = 'apuntar';
      }
    }
  },
  draw(c, s) {
    rect(c, 0, 0, MW, MH, '#2a1a14'); for (let x = 0; x < MW; x += 24) rect(c, x, 0, 1, MH, '#24160f');
    // marcador
    txt(c, `JASON ${s.puntos.jason}`, 10, 8, s.turno === 'jason' ? '#7ae8a0' : '#8a7a6a', 1); txt(c, `CLEM ${s.puntos.clem}`, 262, 8, s.turno === 'clem' ? '#e8a040' : '#8a7a6a', 1);
    txtC(c, s.turno === 'jason' ? 'TU TURNO' : 'TURNO DE CLEM', 160, 8, '#e8e0d0');
    // mesa
    rect(c, X0 - 12, Y0 - 12, X1 - X0 + 24, Y1 - Y0 + 24, '#6a3a1a'); rect(c, X0 - 12, Y0 - 12, X1 - X0 + 24, 2, '#8a5a2a');
    rect(c, X0 - 4, Y0 - 4, X1 - X0 + 8, Y1 - Y0 + 8, '#1e5a32'); rect(c, X0, Y0, X1 - X0, Y1 - Y0, '#2a7a44');
    rect(c, 120, 70, 14, 9, '#2e8048'); rect(c, 121, 71, 4, 3, '#246a3a'); // remiendo del tapete
    for (const [px, py] of POCKETS) { rect(c, px - 3, py - 5, 7, 11, '#0a0a0a'); rect(c, px - 5, py - 3, 11, 7, '#0a0a0a'); rect(c, px - 4, py - 4, 9, 9, '#0a0a0a'); }
    for (const b of s.bolas) if (!b.dentro) { const x = Math.round(b.x), y = Math.round(b.y); rect(c, x - 3, y - 2, 7, 5, b.blanca ? '#f4f4ec' : b.col); rect(c, x - 2, y - 3, 5, 7, b.blanca ? '#f4f4ec' : b.col); rect(c, x - 1, y - 2, 2, 1, '#ffffff'); rect(c, x - 2, y + 2, 5, 1, 'rgba(0,0,0,0.35)'); }
    // taco y línea de tiro
    if (s.fase === 'apuntar') {
      const b = s.bolas[0], cx = Math.cos(s.ang), cy = Math.sin(s.ang);
      if (s.turno === 'jason') for (let k = 8; k < 70; k += 4) rect(c, Math.round(b.x + cx * k), Math.round(b.y + cy * k), 1, 1, 'rgba(255,255,255,0.7)');
      const atras = 6 + (s.carga != null ? Math.abs(Math.sin(s.carga * 2.2)) * 10 : 0);
      for (let k = atras; k < atras + 56; k++) rect(c, Math.round(b.x - cx * k), Math.round(b.y - cy * k), 1, 1, k < atras + 6 ? '#e8e0c8' : '#a8743a');
    }
    if (s.turno === 'jason' && s.fase === 'apuntar') { txt(c, 'FUERZA', 10, 160, '#c8b8a0'); barra(c, 44, 160, 120, s.carga != null ? Math.abs(Math.sin(s.carga * 2.2)) : 0, '#e8c040'); }
    if (s.aviso) caja(c, 110, 82, 100, 15, '#120a1c', '#e8c040'), txtC(c, s.aviso.s, 160, 87, '#e8e0f0');
  },
};

// ---------------------------------------------------------------- Clem propone y paga
const J = (g, t) => g.say('jason', t);
const hoy = g => `billar_${g.clock.day || 1}`;
const conG = (g, J0) => ({ ...J0, update(s, dt, I, fin) { return J0.update.call({ g }, s, dt, I, fin); } });

export const SIDE_BILLAR = { sq_billar: { title: 'Una partida con Clem', steps: { jugar: 'Gana a Clem al billar (The Spillway, de 17 a 21 h)', done: 'Completada' } } };

async function partida(g) {
  const C = t => g.say('clem', t);
  const r = await jugar(g, conG(g, BILLAR));
  if (!r) return C('¿Te vas a mitad? Igual que los peces. Bueno, los peces ni vienen.');
  g.st.flags[hoy(g)] = true;
  if (!r.gana) return C(['Otra vez será, chico. Cuarenta años en esta mesa: el tapete me conoce.', 'Has tirado bien. Yo he tirado mejor. Así es la vida y así es el billar.'][Math.floor(Math.random() * 2)]);
  if (g.sideStep('sq_billar') === 'done') { await C('¿Otra vez? Me estás jubilando dos veces. Toma, cacahuetes. Es lo que pago.'); g.addItem('cacahuetes'); return; }
  await C('Me has ganado. Me ha ganado un crío. Bueno, te debo una historia, que es lo único que pago aparte de cacahuetes.');
  g.addItem('cacahuetes');
  await C('¿Has visto la porra del campanario, la apuesta tachada que pone "ENTERO"? Esa letra es mía. La tacharon ellos. Dicen que por eso no se apuesta.');
  await C('Mi padre ayudó a bajar las campanas antes de que llenaran el valle, en el 34. Bajaron todas menos una. Volvió a casa diciendo que esa no se dejaba.');
  await C('Por eso yo pesco donde pesco. Para no estar encima.');
  g.st.flags.clemCampana = true; g.side('sq_billar', 'done');
}

export const HOOKS_BILLAR = {
  async clem(g, n) {
    if (!g.mem('clem').talks || g.st.flags[hoy(g)]) return false;
    const C = t => g.say('clem', t);
    const nueva = !g.sideStep('sq_billar');
    if (nueva) {
      await C('¿Sabes jugar al billar? Da igual. Yo tampoco sabía en el 51. A tres bolas: el que mete tres, gana.');
      await C('Si me ganas, te cuento algo que no cuento. Si pierdes, me escuchas hablar de truchas.');
      g.side('sq_billar', 'jugar');
    }
    const c = await g.ask('jason', '…', ['Juguemos una partida.', nueva ? 'Ahora no.' : 'Solo quería hablar.']);
    if (c === 0) { await partida(g); return true; }
    return nueva; // «solo quería hablar»: sigue la charla normal de Clem
  },
};

export const JUEGO_BILLAR = BILLAR; // para las pruebas
