// ===== Trabajillos pagados (secundarias, tanda 2): minijuegos de correos, el diner y la ferretería =====
// La primera vez el personaje lo propone (misión secundaria ◇); después se puede repetir una vez al día
// (correos: hablando con la Sra. Delgado; Gus y Dot: opción en su menú de tienda). Cada turno gasta 20 minutos.
import { rect } from '../util.js';
import { jugar, MW, MH, txt, txtC, caja, barra, flecha } from '../engine/minijuegos.js';
import { EXTRAS, fmt } from './tiendas.js';

const J = (g, t) => g.say('jason', t);
const R = n => Math.floor(Math.random() * n);
const hoy = (g, id) => `trab_${id}_${g.clock.day || 1}`;
const avanzar = (g, min) => { const c = g.clock; c.t = c.cap ? Math.min(c.t + min, c.cap) : c.t + min; };
const disponible = (g, side, id) => { const s = g.sideStep(side); return s === 'jugar' || (s === 'done' && !g.st.flags[hoy(g, id)]); };

export const SIDE_TRAB = {
  sq_correo: { title: 'Clasificar el correo', steps: { jugar: 'Ayuda a la Sra. Delgado a clasificar cartas (Correos)', done: 'Completada' } },
  sq_mesas: { title: 'Turno de mesas', steps: { jugar: 'Sirve unas mesas en Dot\'s Diner (habla con Dot)', done: 'Completada' } },
  sq_inventario: { title: 'El inventario de Gus', steps: { jugar: 'Haz el inventario de la ferretería (habla con Gus)', done: 'Completada' } },
};

export const DOCS_TRAB = {
  cartaDalton: {
    title: 'Carta sin entregar (1934)',
    text: 'Sr. E. Dalton\nIngeniero jefe — Obras de la Presa\nAshford Falls, Oregón\n\nMatasellos: 2 de agosto de 1934.\nSin remite. En el lacre, un círculo cruzado por tres rayas.\n\nSigue cerrada. No la he abierto. Todavía.',
  },
};

// ---------------------------------------------------------------- dibujitos comunes
function persona(c, x, y, ropa, pelo, piel = '#e8b890') { // 10×18, pies en (x, y)
  rect(c, x - 3, y - 6, 2, 6, '#2a2a3a'); rect(c, x + 1, y - 6, 2, 6, '#2a2a3a');
  rect(c, x - 4, y - 13, 8, 8, ropa); rect(c, x - 5, y - 12, 1, 5, ropa); rect(c, x + 4, y - 12, 1, 5, ropa);
  rect(c, x - 3, y - 18, 6, 5, piel); rect(c, x - 3, y - 19, 6, 2, pelo); rect(c, x - 3, y - 17, 1, 2, pelo);
}
function icono(c, id, x, y) { // ~8×8 centrado en (x, y)
  if (id === 'cafe') { rect(c, x - 3, y - 2, 6, 5, '#f4f0e4'); rect(c, x - 2, y - 2, 4, 1, '#5a3010'); rect(c, x + 3, y - 1, 2, 2, '#f4f0e4'); rect(c, x - 1, y - 5, 1, 2, '#c8c8d8'); }
  else if (id === 'tarta') { rect(c, x - 4, y, 8, 3, '#d8a050'); rect(c, x - 3, y - 2, 6, 2, '#e8c070'); rect(c, x - 1, y - 3, 3, 1, '#c83030'); rect(c, x - 4, y + 3, 8, 1, '#f4f0e4'); }
  else if (id === 'batido') { rect(c, x - 2, y - 3, 5, 6, '#f4a0b8'); rect(c, x - 2, y - 4, 5, 1, '#fff0f4'); rect(c, x + 1, y - 7, 1, 4, '#e84a6a'); rect(c, x - 1, y + 3, 3, 1, '#c8c8d8'); }
  else if (id === 'pila') { rect(c, x - 1, y - 3, 3, 7, '#e8c020'); rect(c, x - 1, y + 2, 3, 2, '#2a2a2a'); rect(c, x, y - 4, 1, 1, '#c8c8c8'); }
  else if (id === 'linterna') { rect(c, x - 4, y - 1, 7, 3, '#c82a2a'); rect(c, x + 3, y - 2, 2, 5, '#c8c8d0'); rect(c, x + 4, y - 1, 1, 3, '#fff8c0'); rect(c, x - 2, y - 2, 2, 1, '#2a2a2a'); }
  else if (id === 'vela') { rect(c, x - 1, y - 3, 2, 7, '#f4f0e4'); rect(c, x - 1, y - 5, 2, 2, '#f4c040'); rect(c, x, y - 6, 1, 1, '#ff8a2a'); }
  else if (id === 'cinta') { rect(c, x - 3, y - 3, 7, 7, '#a8a8b0'); rect(c, x - 1, y - 1, 3, 3, '#3a3020'); rect(c, x - 3, y - 3, 7, 1, '#d8d8e0'); }
}

// ---------------------------------------------------------------- 1 · correos: clasificar cartas
const CALLES = ['ELM', 'MAYOR', 'PLAZA', 'COLINA'], TECLAS = ['left', 'up', 'down', 'right'];
const NOMBRES = ['J. MILLER', 'R. PRATT', 'L. ORTIZ', 'S. KOWALSKI', 'M. LEE', 'T. HAINES', 'C. LUND', 'B. OKORO', 'D. MARSH', 'P. NOLAN', 'F. GRANT', 'H. WEBB'];
const carta = () => ({ calle: R(4), nombre: NOMBRES[R(NOMBRES.length)], num: 1 + R(98) });
const CORREO = {
  titulo: 'CLASIFICAR EL CORREO', ayuda: 'Flechas: meter la carta en su casillero',
  intro: ['METE CADA CARTA EN EL CASILLERO', 'DE SU CALLE CON LAS FLECHAS.', 'TIENES 40 SEGUNDOS: 15 BIEN ES', 'UN TRABAJO PERFECTO. FALLAR QUITA 2 S.'],
  init: () => ({ tiempo: 40, bien: 0, mal: 0, n: 0, c: carta(), anim: null, sacude: 0, dalton: false }),
  update(s, dt, I, fin) {
    s.tiempo -= dt; s.sacude = Math.max(0, s.sacude - dt);
    if (s.anim) { s.anim.k += dt / 0.2; if (s.anim.k >= 1) s.anim = null; }
    for (let i = 0; i < 4; i++) if (I.consume(TECLAS[i])) {
      if (s.c.vieja) { s.dalton = true; s.anim = { k: 0, box: -1 }; }
      else if (i === s.c.calle) { s.bien++; s.anim = { k: 0, box: i }; this.g.audio.play('confirm'); }
      else { s.mal++; s.tiempo -= 2; s.sacude = 0.25; this.g.audio.play('blip'); continue; }
      s.n++; s.c = s.n === 6 ? { vieja: true } : carta(); break;
    }
    if (s.tiempo <= 0) fin({ bien: s.bien >= 15, aciertos: s.bien, dalton: s.dalton, titulo: s.bien >= 15 ? '¡BUEN TRABAJO!' : 'SE ACABÓ', linea: `${s.bien} BIEN · ${s.mal} MAL` });
  },
  draw(c, s) {
    rect(c, 0, 0, MW, MH, '#4a3a2a'); for (let y = 0; y < MH; y += 12) rect(c, 0, y, MW, 1, '#3e3022');
    rect(c, 0, 108, MW, 72, '#6a4a2a'); rect(c, 0, 108, MW, 2, '#8a6a3a');
    barra(c, 8, 6, 200, Math.max(0, s.tiempo) / 40); txt(c, `${Math.max(0, Math.ceil(s.tiempo))} S`, 214, 6, '#e8e0f0');
    txt(c, `BIEN ${s.bien}  MAL ${s.mal}`, 250, 6, '#7ae8a0');
    for (let i = 0; i < 4; i++) { // casilleros
      const x = 16 + i * 76; caja(c, x, 118, 60, 50, '#2a1e14', '#a8804a');
      for (let k = 0; k < 3; k++) rect(c, x + 6 + k * 17, 128, 14, 22, '#3a2a1a');
      rect(c, x + 8, 154, 44, 9, '#f4ecd4'); txtC(c, CALLES[i], x + 30, 156, '#2a1e14');
      flecha(c, TECLAS[i], x + 30, 113, '#e8c040');
    }
    if (s.anim && s.anim.box >= 0) { const k = s.anim.k, tx = 16 + s.anim.box * 76 + 30; rect(c, 160 + (tx - 160) * k - 12, 60 + 70 * k, 24, 14, '#f4f0e4'); }
    if (s.anim && s.anim.box < 0) { const k = s.anim.k; rect(c, 160 + 140 * k - 12, 60 - 40 * k, 24, 14, '#d8c890'); }
    // carta actual
    const dx = s.sacude ? Math.round(Math.sin(s.t * 80) * 3) : 0, x = 105 + dx, y = 30;
    if (s.c.vieja) {
      caja(c, x, y, 110, 60, '#d8c890', '#8a7a4a'); rect(c, x + 90, y + 6, 14, 16, '#8a4a3a'); txt(c, '1934', x + 89, y + 24, '#5a4a2a');
      txt(c, 'SR. E. DALTON', x + 8, y + 28, '#3a2a1a'); txt(c, 'OBRAS DE LA PRESA', x + 8, y + 38, '#3a2a1a');
      rect(c, x + 46, y + 48, 18, 10, '#8a1a1a'); rect(c, x + 51, y + 50, 8, 6, '#5a0a0a');
      txtC(c, 'ESTA NO TIENE CASILLERO... (CUALQUIER FLECHA: APARTARLA)', 160, 96, '#e8c040');
    } else {
      caja(c, x, y, 110, 60, '#f4f0e4', '#b8b0a0'); rect(c, x + 90, y + 6, 14, 16, '#4a6ab0'); rect(c, x + 92, y + 8, 10, 12, '#8ab0e8');
      txt(c, s.c.nombre, x + 8, y + 26, '#2a2a3a'); txt(c, `${s.c.num} ${CALLES[s.c.calle]} ST`, x + 8, y + 36, '#2a2a3a', 1);
      txt(c, 'ASHFORD FALLS', x + 8, y + 46, '#6a6a7a');
    }
  },
};

// ---------------------------------------------------------------- 2 · diner: turno de mesas
const PLATOS = ['cafe', 'tarta', 'batido'], MESA_X = [118, 168, 218, 268], ROPA = ['#3a6ab0', '#6a8a3a', '#8a3a6a', '#c8a030', '#3a8a8a', '#7a5a3a'];
const MESAS = {
  titulo: 'TURNO DE MESAS', ayuda: 'Izquierda/derecha: moverte · Arriba/abajo en la barra: elegir · E: servir',
  intro: ['EN LA BARRA (IZQUIERDA) COGE LO QUE', 'PIDE CADA MESA CON ARRIBA Y ABAJO.', 'LLÉVALO Y PULSA E PARA SERVIR.', 'SIRVE 8 ANTES DE QUE PASE 1 MINUTO.'],
  init: () => ({ tiempo: 60, pos: 0, px: 40, lleva: 0, mesas: [null, null, null, null], prox: 1, servidos: 0, perdidos: 0, msg: null }),
  update(s, dt, I, fin) {
    const A = this.g.audio;
    s.tiempo -= dt;
    if (I.consume('left')) s.pos = Math.max(0, s.pos - 1);
    if (I.consume('right')) s.pos = Math.min(4, s.pos + 1);
    const tx = s.pos === 0 ? 40 : MESA_X[s.pos - 1]; s.px += Math.sign(tx - s.px) * Math.min(Math.abs(tx - s.px), dt * 260);
    const llegado = Math.abs(tx - s.px) < 1;
    if (s.pos === 0 && llegado) { if (I.consume('up')) { s.lleva = (s.lleva + 2) % 3; A.play('select'); } if (I.consume('down')) { s.lleva = (s.lleva + 1) % 3; A.play('select'); } }
    if (I.consume('act') && llegado && s.pos > 0) {
      const m = s.mesas[s.pos - 1];
      if (m && m.quiere === s.lleva) { s.mesas[s.pos - 1] = null; s.servidos++; A.play('coin'); s.msg = { t: 0.8, s: '¡GRACIAS!', x: s.px }; }
      else if (m) { m.pac -= m.max * 0.3; A.play('blip'); s.msg = { t: 0.8, s: '¡ESO NO!', x: s.px }; }
    }
    s.prox -= dt;
    if (s.prox <= 0) { const libres = s.mesas.map((m, i) => m ? -1 : i).filter(i => i >= 0); if (libres.length) { const i = libres[R(libres.length)], max = 13 + R(5); s.mesas[i] = { quiere: R(3), pac: max, max, ropa: ROPA[R(ROPA.length)], pelo: ['#2a1a10', '#c8a060', '#6a3a1a', '#1a1a1a'][R(4)] }; } s.prox = 2.4 + Math.random() * 1.6; }
    s.mesas.forEach((m, i) => { if (m) { m.pac -= dt; if (m.pac <= 0) { s.mesas[i] = null; s.perdidos++; A.play('blip'); } } });
    if (s.msg) { s.msg.t -= dt; if (s.msg.t <= 0) s.msg = null; }
    if (s.tiempo <= 0) fin({ bien: s.servidos >= 8, servidos: s.servidos, titulo: s.servidos >= 8 ? '¡BUEN TURNO!' : 'SE ACABÓ', linea: `${s.servidos} SERVIDOS · ${s.perdidos} SE FUERON` });
  },
  draw(c, s) {
    rect(c, 0, 0, MW, 96, '#e8e0c8'); rect(c, 0, 90, MW, 6, '#c83a4a');
    for (let y = 96; y < MH; y += 8) for (let x = 0; x < MW; x += 8) rect(c, x, y, 8, 8, ((x + y) / 8) % 2 ? '#1a1a20' : '#e8e8e0');
    for (const wx of [14, 228]) { caja(c, wx, 22, 78, 50, '#8ab8d8', '#c8c0a8'); rect(c, wx + 38, 23, 2, 48, '#c8c0a8'); rect(c, wx + 1, 23, 76, 8, '#c83a4a'); for (let k = 0; k < 76; k += 8) rect(c, wx + 1 + k, 31, 4, 3, '#c83a4a'); }
    rect(c, 120, 18, 80, 22, '#1a1020'); txtC(c, "DOT'S", 160, 23, '#ff5a6a', 2);
    caja(c, 122, 46, 76, 40, '#1e2a22', '#8a6a3a'); txtC(c, 'MENU', 160, 50, '#f4f0e4'); txt(c, 'CAFE 40', 130, 60, '#e8e0c8'); txt(c, 'TARTA 95', 130, 68, '#e8e0c8'); txt(c, 'BATIDO 1.00', 130, 76, '#e8e0c8');
    barra(c, 8, 6, 200, Math.max(0, s.tiempo) / 60); txt(c, `${Math.max(0, Math.ceil(s.tiempo))} S`, 214, 6, '#2a2a3a'); txt(c, `SERVIDOS ${s.servidos}`, 250, 6, '#2a6a3a');
    // barra con los tres platos
    rect(c, 6, 104, 64, 34, '#c8c0a8'); rect(c, 6, 104, 64, 3, '#e8e0c8'); rect(c, 6, 138, 64, 22, '#8a2a3a');
    PLATOS.forEach((p, i) => { icono(c, p, 18 + i * 20, 116); if (s.lleva === i) { rect(c, 10 + i * 20, 124, 16, 1, '#e8c040'); } });
    txtC(c, 'BARRA', 38, 145, '#f4e0e0');
    MESA_X.forEach((x, i) => {
      const m = s.mesas[i];
      if (m) { persona(c, x - 10, 138, m.ropa, m.pelo); caja(c, x - 22, 96, 22, 16, '#fffff4', '#8a8a9a'); icono(c, PLATOS[m.quiere], x - 11, 104); barra(c, x - 22, 114, 22, m.pac / m.max, '#7ae8a0'); }
      rect(c, x - 14, 132, 28, 4, '#7ad8c8'); rect(c, x - 1, 136, 2, 14, '#a8a8b0'); rect(c, x - 6, 150, 12, 2, '#a8a8b0');
      txtC(c, String(i + 1), x, 156, '#8a8a9a');
    });
    persona(c, Math.round(s.px), 170, '#c8283c', '#5a3018');
    caja(c, Math.round(s.px) - 8, 142, 16, 12, '#fffff4', '#8a8a9a'); icono(c, PLATOS[s.lleva], Math.round(s.px), 148);
    if (s.msg) txtC(c, s.msg.s, s.msg.x, 124 - (0.8 - s.msg.t) * 20, s.msg.s[1] === 'G' ? '#2a8a3a' : '#c83030');
  },
};

// ---------------------------------------------------------------- 3 · ferretería: inventario
const COSAS = ['pila', 'linterna', 'vela', 'cinta'], PREGUNTA = { pila: 'CUANTAS PILAS?', linterna: 'CUANTAS LINTERNAS?', vela: 'CUANTAS VELAS?', cinta: 'CUANTOS ROLLOS DE CINTA?' };
function estante(ronda) {
  const tipos = COSAS.slice(0, 2 + ronda), celdas = [], n = {};
  tipos.forEach(t => (n[t] = 2 + R(5 + ronda)));
  for (const t of tipos) for (let k = 0; k < n[t]; k++) celdas.push(t);
  const huecos = Array.from({ length: 36 }, (_, i) => i).sort(() => Math.random() - 0.5);
  return { cosas: celdas.map((t, i) => ({ t, h: huecos[i] })), n, pide: tipos[R(tipos.length)] };
}
const INVENTARIO = {
  titulo: 'EL INVENTARIO DE GUS', ayuda: 'Mira el estante y cuenta · Arriba/abajo: número · E: apuntar',
  intro: ['GUS ENSEÑA UN ESTANTE UNOS SEGUNDOS.', 'CUENTA LO QUE HAY: LUEGO TE', 'PREGUNTARÁ CUÁNTOS HAY DE ALGO.', 'TRES ESTANTES.'],
  init: () => ({ ronda: 0, fase: 'mirar', tf: 6, e: estante(0), num: 0, aciertos: 0, ok: null }),
  update(s, dt, I, fin) {
    s.tf -= dt;
    if (s.fase === 'mirar' && s.tf <= 0) { s.fase = 'contar'; s.num = 0; this.g.audio.play('select'); }
    else if (s.fase === 'contar') {
      if (I.consume('up')) { s.num = Math.min(15, s.num + 1); this.g.audio.play('select'); }
      if (I.consume('down')) { s.num = Math.max(0, s.num - 1); this.g.audio.play('select'); }
      if (I.consume('act')) { s.ok = s.num === s.e.n[s.e.pide]; if (s.ok) s.aciertos++; this.g.audio.play(s.ok ? 'confirm' : 'blip'); s.fase = 'nota'; s.tf = 1.4; }
    } else if (s.fase === 'nota' && s.tf <= 0) {
      s.ronda++;
      if (s.ronda >= 3) return fin({ bien: s.aciertos >= 2, aciertos: s.aciertos, titulo: s.aciertos >= 2 ? '¡CUADRA!' : 'NO CUADRA', linea: `${s.aciertos} DE 3 BIEN` });
      s.e = estante(s.ronda); s.fase = 'mirar'; s.tf = 6 - s.ronda * 0.8;
    }
  },
  draw(c, s) {
    rect(c, 0, 0, MW, MH, '#5a4a38'); for (let x = 0; x < MW; x += 16) rect(c, x, 0, 1, MH, '#4e4030');
    txt(c, `ESTANTE ${s.ronda + 1}/3`, 8, 6, '#f4e8c8'); txt(c, `BIEN ${s.aciertos}`, 270, 6, '#7ae8a0');
    caja(c, 40, 20, 240, 126, '#3a2a1c', '#8a6a3a');
    for (let r = 0; r < 4; r++) rect(c, 42, 52 + r * 31, 236, 3, '#8a6a3a');
    if (s.fase === 'mirar') {
      for (const o of s.e.cosas) { const col = o.h % 9, fila = Math.floor(o.h / 9); c.save(); c.translate(58 + col * 25 + (o.h * 7) % 5, 40 + fila * 31); c.scale(2, 2); icono(c, o.t, 0, 0); c.restore(); }
      barra(c, 40, 150, 240, Math.max(0, s.tf) / (6 - s.ronda * 0.8), '#7ab8e8'); txtC(c, '¡CUENTA!', 160, 160, '#e8c040');
    } else {
      rect(c, 70, 40, 180, 90, '#f4ecd4'); rect(c, 70, 40, 180, 10, '#c8b890'); txtC(c, 'INVENTARIO', 160, 43, '#5a3a1a');
      for (let k = 0; k < 6; k++) rect(c, 80, 60 + k * 10, 160, 1, '#d8c8a8');
      c.save(); c.translate(96, 74); c.scale(2, 2); icono(c, s.e.pide, 0, 0); c.restore(); txt(c, PREGUNTA[s.e.pide], 112, 72, '#3a2a1a');
      txtC(c, String(s.num), 160, 92, '#1a1a3a', 3);
      flecha(c, 'up', 160, 84, '#8a7a5a'); flecha(c, 'down', 160, 115, '#8a7a5a');
      if (s.fase === 'nota') txtC(c, s.ok ? '¡BIEN!' : `ERAN ${s.e.n[s.e.pide]}`, 160, 136, s.ok ? '#2a8a3a' : '#c83030', 1);
    }
  },
};

// los juegos necesitan el audio del juego: se lo damos al empezar
const conG = (g, J0) => ({ ...J0, update(s, dt, I, fin) { return J0.update.call({ g }, s, dt, I, fin); } });

// ---------------------------------------------------------------- trabajos completos (diálogo + juego + paga)
async function trabajoCorreo(g) {
  const D = t => g.say('delgado', t);
  const r = await jugar(g, conG(g, CORREO));
  if (!r) return D('¿Ya? Los jóvenes de hoy os cansáis antes de cansaros.');
  g.st.flags[hoy(g, 'correo')] = true; avanzar(g, 20);
  const paga = r.aciertos >= 15 ? 75 : r.aciertos >= 8 ? 40 : 10;
  await D(r.aciertos >= 15 ? 'Ni una en el casillero de otro. Tienes manos de cartero. No es un piropo, pero casi.' : r.aciertos >= 8 ? 'No está mal. Mañana la señora Pratt recibirá la factura del señor Lee, pero no está mal.' : 'Hijo, esto lo arreglo yo luego. Toma algo por el rato.');
  g.addMoney(paga, 'Correos');
  if (r.dalton && !g.inv.docs.includes('cartaDalton')) {
    await J(g, 'Esta no tiene casillero. «Sr. E. Dalton, Obras de la Presa». Matasellos de 1934.');
    await D('Ah, esa. Está en la saca de las perdidas desde antes de que yo entrara. El edificio de las Obras de la Presa ya no existe. Nadie sabe a dónde mandarla.');
    await D('Tú eres un Dalton, ¿no? Pues llévatela. Así dejará de mirarme desde la saca.');
    await J(g, 'No tiene remite. Sólo un sello de lacre con un dibujo: un círculo cruzado por tres rayas.');
    g.addDoc('cartaDalton');
  }
  g.side('sq_correo', 'done');
}
async function trabajoMesas(g) {
  const D = t => g.say('dot', t);
  const r = await jugar(g, conG(g, MESAS));
  if (!r) return D('¿Te rindes? Normal. Esto es la guerra con delantal.');
  g.st.flags[hoy(g, 'mesas')] = true; avanzar(g, 20);
  if (r.servidos >= 8) { await D('¡Así se hace, cariño! Ni Earl se ha quejado, y Earl se queja del aire.'); g.addMoney(100, 'Turno en el diner'); g.addItem('tarta'); }
  else { await D(r.servidos >= 4 ? 'Bueno, bueno. Para ser el primer día… Toma, por el esfuerzo.' : 'Cariño, con esa velocidad se me enfría hasta el helado. Toma algo igual.'); g.addMoney(r.servidos >= 4 ? 50 : 20, 'Turno en el diner'); }
  g.side('sq_mesas', 'done');
}
async function trabajoInventario(g) {
  const G = t => g.say('gus', t);
  const r = await jugar(g, conG(g, INVENTARIO));
  if (!r) return G('¿Lo dejas? Bah, ya lo cuento yo. Llevo cuarenta años contando.');
  g.st.flags[hoy(g, 'inventario')] = true; avanzar(g, 20);
  if (r.aciertos >= 2) { await G('Cuadra. Por primera vez en un mes, cuadra. Toma, pilas de las buenas. Bueno, de las que hay.'); g.addItem('pilas', 2); }
  else { await G('No cuadra, pero yo tampoco lo cuadraba. Toma un paquete de pilas por el rato.'); g.addItem('pilas', 1); }
  g.side('sq_inventario', 'done');
}

// ---------------------------------------------------------------- quién lo propone y cómo se repite
EXTRAS.gus = [{ label: '¿Te ayudo con el inventario?', when: g => disponible(g, 'sq_inventario', 'inventario'), run: trabajoInventario }];
EXTRAS.dot = [{ label: '¿Te echo una mano con las mesas?', when: g => disponible(g, 'sq_mesas', 'mesas'), run: trabajoMesas }];

async function propone(g, side, decir, lineas, run) {
  for (const l of lineas) await decir(l);
  g.side(side, 'jugar');
  const c = await g.ask('jason', '…', ['Vale, te ayudo.', 'Ahora no.']);
  if (c === 0) await run(g); else await decir('Cuando quieras. La oferta no caduca. Bueno, sí, pero no pronto.');
  return true;
}

export const HOOKS_TRAB = {
  async delgado(g) {
    if (!g.mem('delgado').talks) return false;
    const D = t => g.say('delgado', t);
    if (!g.sideStep('sq_correo')) return propone(g, 'sq_correo', D, ['¿Tienes manos? Tengo una saca de cartas sin clasificar y la espalda de una mujer de sesenta.', 'Setenta y cinco centavos si me las metes en su casillero. Bien metidas.'], trabajoCorreo);
    if (!disponible(g, 'sq_correo', 'correo')) return false;
    const c = await g.ask('jason', '…', ['¿Hay cartas para clasificar?', 'Solo quería hablar.']);
    if (c === 0) { await trabajoCorreo(g); return true; }
    return false;
  },
  async gus(g) {
    if (!g.mem('gus').talks || g.sideStep('sq_inventario')) return false;
    return propone(g, 'sq_inventario', t => g.say('gus', t), ['Esta semana vendo linternas como si se fuera a acabar el mundo y ya no sé ni lo que me queda.', '¿Me haces el inventario? Te pago en pilas, que es lo que me sobra. O lo que me falta. Por eso el inventario.'], trabajoInventario);
  },
  async dot(g) {
    if (!g.mem('dot').talks || g.sideStep('sq_mesas') || (g.q.active('cena') && !g.has('cena'))) return false;
    return propone(g, 'sq_mesas', t => g.say('dot', t), ['¿Buscas trabajo, cariño? A la hora de la tarta esto es una guerra.', `Si me sirves unas mesas te doy ${fmt(100)} y un trozo de tarta. Trato de Dot.`], trabajoMesas);
  },
};

export const JUEGOS = { CORREO, MESAS, INVENTARIO, conG }; // para las pruebas
