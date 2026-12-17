// ===== COMET RUN: la recreativa (minijuego jugable) =====
// Una nave abajo esquiva cometas que caen y recoge estrellas (+500). Cada medio segundo vivo suma 50 (en COMET RUN
// todo da múltiplos de cincuenta… menos el «PIP — 00333» de la tabla). Tres vidas; cada vez más rápido: 1–2 minutos.
// Tabla de récords compartida por todas las máquinas del pueblo (g.st.cometRun), como dice el arcade.
import { rect, pick } from '../util.js';
import { jugar, MW, MH, txt, txtC } from '../engine/minijuegos.js';
import { fmt } from './tiendas.js';

export const RECORDS0 = [{ n: 'RV.', s: 98650 }, { n: 'KEV', s: 71200 }, { n: 'ACE', s: 52300 }, { n: 'DAN', s: 40100 }, { n: 'PIP', s: 333 }];
export const records = g => (g.st.cometRun = g.st.cometRun || RECORDS0.map(r => ({ ...r })));
export function apuntar(g, n, s) {
  const R = records(g), pip = R.find(r => r.n === 'PIP');
  const resto = R.filter(r => r.n !== 'PIP'), i = resto.findIndex(r => r.n === n);
  if (i >= 0) { if (resto[i].s >= s) return false; resto[i].s = s; } else resto.push({ n, s });
  resto.sort((a, b) => b.s - a.s);
  g.st.cometRun = [...resto.slice(0, 5), pip || { n: 'PIP', s: 333 }];             // la línea de PIP siempre al final
  return true;
}
export const tablaTexto = g => records(g).map((r, i) => `${i + 1}. ${r.n.padEnd(3)} ${String(r.s).padStart(6, '0')}`).join(' · ');
const INICIALES = { jason: 'JAS', kevin: 'KEV', danny: 'DAN', carla: 'CAR' };

const ESTRELLAS = Array.from({ length: 60 }, (_, i) => [(i * 97) % MW, (i * 53) % MH, i % 3]);
const JUEGO = {
  titulo: 'COMET RUN', ayuda: 'Flechas: mover',
  intro: ['ESQUIVA LOS COMETAS.', 'COGE LAS ESTRELLAS: +500.', 'TRES VIDAS. NO MIRES ATRAS.', 'INSERT COIN... OK'],
  init: () => ({ x: 160, y: 156, vidas: 3, puntos: 0, acum: 0, cometas: [], estrellas: [], inv: 0, tC: 0.6, tE: 2, msg: null }),
  update(s, dt, I, fin, g) {
    const sp = 120;
    if (I.down('left')) s.x -= sp * dt; if (I.down('right')) s.x += sp * dt;
    if (I.down('up')) s.y -= sp * 0.7 * dt; if (I.down('down')) s.y += sp * 0.7 * dt;
    s.x = Math.max(8, Math.min(MW - 8, s.x)); s.y = Math.max(100, Math.min(MH - 10, s.y));
    s.acum += dt; while (s.acum >= 0.5) { s.acum -= 0.5; s.puntos += 50; }
    const k = s.t;                                                     // dificultad: crece con el tiempo
    s.tC -= dt;
    if (s.tC <= 0) { s.tC = Math.max(0.16, 0.75 - k * 0.008); s.cometas.push({ x: 8 + Math.random() * (MW - 16), y: -8, vy: 55 + Math.random() * 50 + k * 1.6, vx: (Math.random() - 0.5) * (20 + k * 0.3), r: 3 + Math.floor(Math.random() * 3) }); }
    s.tE -= dt;
    if (s.tE <= 0) { s.tE = 2.2 + Math.random(); s.estrellas.push({ x: 12 + Math.random() * (MW - 24), y: -6, vy: 45 }); }
    for (const c of s.cometas) { c.y += c.vy * dt; c.x += c.vx * dt; }
    for (const e of s.estrellas) e.y += e.vy * dt;
    s.cometas = s.cometas.filter(c => c.y < MH + 10); s.estrellas = s.estrellas.filter(e => e.y < MH + 10 && !e.cogida);
    for (const e of s.estrellas) if (Math.abs(e.x - s.x) < 8 && Math.abs(e.y - s.y) < 8) { e.cogida = true; s.puntos += 500; g.audio.play('coin'); s.msg = { t: 0.7, s: '+500', x: e.x, y: e.y }; }
    s.inv -= dt;
    if (s.inv <= 0) for (const c of s.cometas) if (Math.hypot(c.x - s.x, c.y - s.y) < c.r + 4) {
      s.vidas--; s.inv = 1.6; c.y = MH + 20; g.audio.play('blip');
      if (s.vidas <= 0) { fin({ bien: true, puntos: s.puntos, titulo: 'GAME OVER', linea: `${s.puntos} PUNTOS` }); return; }
      break;
    }
    if (s.msg) { s.msg.t -= dt; if (s.msg.t <= 0) s.msg = null; }
  },
  draw(c, s) {
    rect(c, 0, 0, MW, MH, '#06040e');
    for (const [x, y, b] of ESTRELLAS) rect(c, x, (y + Math.floor(s.t * (8 + b * 10))) % MH, 1, 1, ['#3a3a5a', '#6a6a9a', '#c8c8f0'][b]);
    for (const e of s.estrellas) { const x = Math.round(e.x), y = Math.round(e.y); rect(c, x - 1, y - 3, 3, 7, '#ffe15a'); rect(c, x - 3, y - 1, 7, 3, '#ffe15a'); rect(c, x, y, 1, 1, '#ffffff'); }
    for (const m of s.cometas) {
      const x = Math.round(m.x), y = Math.round(m.y);
      for (let t = 1; t < 7; t++) rect(c, x - Math.round(m.vx * t * 0.02) - 1, y - t * 3, 2, 2, t < 3 ? '#8ae0ff' : '#3a6aa0');
      rect(c, x - m.r, y - m.r, m.r * 2, m.r * 2, '#c8e8ff'); rect(c, x - m.r + 1, y - m.r + 1, m.r, m.r, '#ffffff');
    }
    if (s.inv <= 0 || Math.floor(s.t * 10) % 2) {
      const x = Math.round(s.x), y = Math.round(s.y);
      rect(c, x - 1, y - 6, 3, 4, '#e8e8f0'); rect(c, x - 3, y - 2, 7, 4, '#c8283c'); rect(c, x - 6, y + 1, 13, 2, '#e8e8f0'); rect(c, x - 1, y + 3, 3, 2, '#ffb040');
    }
    txt(c, `SCORE ${String(s.puntos).padStart(6, '0')}`, 6, 4, '#7ae8a0');
    for (let i = 0; i < s.vidas; i++) { rect(c, MW - 14 - i * 12, 5, 7, 3, '#c8283c'); rect(c, MW - 12 - i * 12, 3, 3, 2, '#e8e8f0'); }
    if (s.msg) txtC(c, s.msg.s, s.msg.x, s.msg.y - (0.7 - s.msg.t) * 20, '#ffe15a');
  },
};

// Una partida: cobra (dinero o una moneda), juega, apunta el récord. Devuelve los puntos o null si lo dejas.
export async function partida(g, sitio = 'arcade') {
  const J = t => g.say(g.player.id || 'jason', t);
  if (sitio === 'video') { if (!g.has('moneda')) return null; g.take('moneda'); }
  else { if (g.money < 25) { await J('No me queda ni una ficha. COMET RUN no fía.'); return null; } g.spend(25); }
  g.audio.play('arcade');
  const r = await jugar(g, JUEGO);
  if (!r) return null;
  const quien = INICIALES[g.player.id || 'jason'] || 'JAS';
  const nuevo = apuntar(g, quien, r.puntos);
  const top = records(g)[0];
  await g.say(null, `PUNTUACIÓN: ${r.puntos.toLocaleString('es-ES')}${nuevo ? ` · ¡NUEVO RÉCORD PERSONAL! «${quien}» en la tabla` : ''} · RÉCORD: ${top.n} — ${top.s.toLocaleString('es-ES')}`);
  const F = g.st.flags;
  if (sitio === 'arcade' && r.puntos >= 20000 && !F.cometRunPremio) {
    F.cometRunPremio = true; g.addMoney(100, 'Premio de Lou');
    await g.say('lou', pick(['¡Veinte mil! Eso tiene premio, chaval. Un dólar. No se lo digas a nadie, que todos querrán.', '¡Más de veinte mil! Toma, un dólar de premio. La casa invita. Una vez.']));
  }
  return r.puntos;
}
export const PRECIO_FICHA = fmt(25);
