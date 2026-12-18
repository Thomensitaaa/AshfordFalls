// ===== Rezagados del subsuelo =====
// REGLAS / DECISIONES (Ronda 26): un Rezagado solo avanza A OSCURAS y CUANDO NO LO MIRAS; con luz estable se queda
// quieto aunque no lo mires. Bajo tierra «mirarlo» es iluminarlo: si el haz de la linterna lo toca (sin parpadeo) o
// está bajo una luz (la del socavón), se congela. A oscuras solo se le ven los ojos y los dientes; de muy cerca
// (≤ 2,5 casillas), si lo tienes de frente, también lo ves y se para. Si la linterna parpadea por falta de pilas,
// se apaga o apunta a otro lado, avanza a saltos, con un chasquido de estática.
// Si te alcanza no es el fin del día: Jason se despierta arriba, junto al socavón, más tarde y muerto de miedo.
// Escenas con Rezagados y sus «nidos» (se elige el más lejano a la entrada).
import { toS, DIR_VEC, WS } from '../iso.js';
import { clamp } from '../util.js';
import { luzEnPunto, enCono } from './linterna.js';

const NIDOS = { colector: [[2.6, 3.6], [19.8, 3.8]], sendero: [[6, 5.4], [33.5, 5.6], [57, 5.4]], fairhaven: [[61, 8.5], [40, 15]], tunel: [[24.5, 4.6]] };
const SALIDA = { colector: ['street', 38.0, 11.4, 'S'], sendero: ['elmBaja', 44.6, 14.4, 'W'], fairhaven: ['fairhaven', 2.6, 10.3, 'E'], tunel: ['fairhaven', 55.5, 5.4, 'S'] }; // dónde despierta quien lleves si lo atrapan
// En el sendero de la ladera solo hay Rezagado de noche (desde las 21:30 hasta que amanece)
const ACTIVO = { sendero: g => { const h = g.clock.t / 60; return h >= 21.5 || h % 24 < 5.5; },
  // Fairhaven (Día 3, tramo 4): en el parque, hasta que arranca el generador; en El Túnel, toda la noche
  fairhaven: g => g.clock.day === 3 && !!g.st.flags.c2T4 && !g.st.flags.c2Fin4 && !g.st.flags.c2Generador,
  tunel: g => g.clock.day === 3 && !!g.st.flags.c2T4 && !g.st.flags.c2Fin4 };
// lo que se dice al verlo y al despertar (por escena; quien hable es el personaje que llevas)
const TEXTOS = {
  colector: {
    visto1: ['Ahí, al fondo. Dos puntitos brillando a la altura de… no, más arriba. Mucho más arriba que una persona.', 'Como la silueta de la farola. Si le doy la luz, no se mueve. Si dejo de dársela…'],
    visto: 'Los ojos otra vez. Luz. Necesito luz.',
    despierta: ['Estoy sentado en la acera, junto a las vallas. No sé cómo he salido. Tengo barro seco en las manos y en la cara.', 'Han pasado casi tres cuartos de hora. No me acuerdo de nada. Solo de los dientes.'],
  },
  fairhaven: {
    visto1: ['Junto a la valla del fondo. Dos puntitos, muy arriba, donde no llega nada. No es la noria.', 'Si le doy la linterna, no se mueve. Si dejo de dársela… Necesitamos las luces del parque.'],
    visto: 'Otra vez los ojos. Más cerca. Linterna. Linterna.',
    despierta: ['Estoy sentado junto al hueco de la valla, a la entrada del parque. La pandilla me mira como a un fantasma.', 'Han pasado tres cuartos de hora. Tengo hojas secas en la boca. Lo último que recuerdo son los dientes.'],
  },
  tunel: {
    visto1: ['Al fondo del cauce, junto a la puerta de hierro. Dos puntitos. A la altura del castillo de cartón.', 'Aquí abajo no hay más luz que la mía. Que no se me acaben las pilas.'],
    visto: 'Ahí sigue. Entre las barcas. Luz.',
    despierta: ['Estoy fuera, sentado contra la casa del generador. El motor sigue haciendo pof-pof-pof.', 'Han pasado tres cuartos de hora. Tengo barro del cauce hasta las rodillas, y está mojado.'],
  },
  sendero: {
    visto1: ['Entre los abetos. Dos puntitos a la altura de las ramas bajas. No es un ciervo. Los ciervos no son tan altos.', 'Mientras las farolas aguantan, no se mueve. Cuando se apagan…'],
    visto: 'Ahí sigue. Más cerca que antes. Luz, luz, luz.',
    despierta: ['Estoy sentado junto a la verja del sendero, en Elm baja. La cadena sigue puesta. No sé cómo he vuelto.', 'Tengo agujas de pino en el pelo y han pasado tres cuartos de hora. Lo último que recuerdo son los dientes.'],
  },
};

let ojosTex = null;
function texOjos() {
  if (ojosTex) return ojosTex;
  ojosTex = [0, 1].map(j => { // mismo lienzo que buildRezagado (18×46): ojos y una raja de dientes
    const c = document.createElement('canvas'); c.width = 18; c.height = 46; const x = c.getContext('2d');
    x.fillStyle = '#e8fff0'; x.fillRect(7 + j, 4, 1, 1); x.fillRect(10 + j, 4, 1, 1);
    x.fillStyle = 'rgba(220,220,200,0.75)'; for (let i = 6 + j; i < 12 + j; i++) if (i % 2 === 0) x.fillRect(i, 7, 1, 1);
    return PIXI.Texture.from(c);
  });
  return ojosTex;
}

function quitar(g) {
  const z = g.rezSub; if (!z) return;
  for (const v of [z.view, z.ojos]) if (!v.destroyed) { if (v.parent) v.parent.removeChild(v); v.destroy({ children: true }); } // world.load ya los puede haber destruido
  g.rezSub = null;
}

// Al cargar una escena: crea o retira el Rezagado de esa escena
export function entrarEscenaRez(g) {
  const habia = !!g.rezSub; quitar(g);
  if (habia && !g.rez) g.st.terrorTarget = 0;
  const nidos = NIDOS[g.sceneId]; if (!nidos || g.st.flags.dayOver || (ACTIVO[g.sceneId] && !ACTIVO[g.sceneId](g))) return;
  const p = g.player, [nx, ny] = nidos.reduce((a, b) => Math.hypot(b[0] - p.x, b[1] - p.y) > Math.hypot(a[0] - p.x, a[1] - p.y) ? b : a);
  const s = new PIXI.Sprite(g.rezTex[0]); s.anchor.set(0.5, 0.97); s.scale.set(WS);
  const view = new PIXI.Container(); view.addChild(s); g.R.worldObj.addChild(view);
  const ojos = new PIXI.Sprite(texOjos()[0]); ojos.anchor.set(0.5, 0.97); ojos.scale.set(WS); ojos.blendMode = PIXI.BLEND_MODES.ADD; g.R.glow.addChild(ojos);
  g.rezSub = { view, s, ojos, x: nx, y: ny, jumpT: 1.5, ft: 0, blinkT: 2, visto: false };
}

export function updateRezSub(g, dt) {
  const z = g.rezSub; if (!z) return;
  const p = g.player, b = g.scene.bounds;
  // parpadeo de la silueta y de los ojos
  z.ft -= dt; if (z.ft <= 0) { z.ft = 0.08 + Math.random() * 0.25; const f = Math.floor(Math.random() * 3); z.s.texture = g.rezTex[f]; z.ojos.texture = texOjos()[f === 1 ? 1 : 0]; }
  z.blinkT -= dt; const parpadea = z.blinkT < 0.12; if (z.blinkT <= 0) z.blinkT = 1.5 + Math.random() * 3;
  const [sx, sy] = toS(z.x, z.y); z.view.position.set(Math.round(sx), Math.round(sy)); z.view.zIndex = z.y * 100; z.ojos.position.copyFrom(z.view.position);
  const d = Math.hypot(z.x - p.x, z.y - p.y);
  const f = DIR_VEC[p.dir] || [0, 1], vx = (z.x - p.x) / (d || 1), vy = (z.y - p.y) / (d || 1);
  const deFrente = f[0] * vx + f[1] * vy > 0.7;
  const enLuz = luzEnPunto(g, z.x, z.y, false) > 0.08, enHaz = enCono(g, z.x, z.y);
  const quieto = enLuz || enHaz || (deFrente && d < 2.5);
  z.ojos.alpha = parpadea ? 0 : enHaz ? 0.35 : 0.9;
  if (g.mode !== 'play' || g.st.flags.dayOver) return;
  g.st.terrorTarget = Math.max(g.rez ? g.st.terrorTarget : 0, clamp(1.0 - d / 12, 0.1, 0.7));
  // primera vez que se le ve (ojos en pantalla y a menos de 10 casillas)
  if (!z.visto && d < 10 && !g.locked) { const [scx] = g.R.toScreen(sx, sy); if (scx > 0 && scx < g.R.W) { z.visto = true; avistamiento(g); } }
  if (g.locked || g.busyInteract || !z.visto) return;
  if (!quieto) {
    z.jumpT -= dt;
    if (z.jumpT <= 0) {
      z.jumpT = 0.6 + Math.random() * 0.5; const step = Math.min(0.9, d - 0.5);
      z.x = clamp(z.x - vx * step, b.x0 + 0.4, b.x1 - 0.4); z.y = clamp(z.y - vy * step, b.y0 + 0.5, b.y1 - 0.4);
      g.audio.play('static', { dur: 0.1, vol: 0.1 + (1 - Math.min(1, d / 12)) * 0.2 });
    }
  }
  if (d < 0.8) atrapado(g);
}

async function avistamiento(g) {
  g.locked = true;
  g.st.miedo = Math.min(1, (g.st.miedo || 0) + 0.15);
  const T = TEXTOS[g.sceneId] || TEXTOS.colector, quien = g.player.id || 'jason', flag = 'rezVisto_' + g.sceneId;
  if (!g.st.flags[flag]) {
    g.st.flags[flag] = true; if (g.sceneId === 'colector') g.st.flags.rezSubVisto = true;
    for (const t of T.visto1) await g.say(quien, t);
    g.addNote('rezagado');
  } else await g.say(quien, T.visto);
  g.locked = false;
}

async function atrapado(g) {
  const z = g.rezSub; if (!z || g.locked) return;
  g.locked = true; g.audio.play('scare'); g.st.terror = 1; g.weather.flash = 1;
  await new Promise(r => setTimeout(r, 700));
  await g.ui.fade(1, 250);
  const de = g.sceneId, [to, x, y, dir] = SALIDA[de] || ['street', 38, 11.4, 'S'];
  g.clock.t += 45; g.st.flashOn = false; g.st.miedo = Math.max(g.st.miedo || 0, 0.75); g.st.flags['rezAtrapa_' + de] = (g.st.flags['rezAtrapa_' + de] || 0) + 1; if (de === 'colector') g.st.flags.rezSubAtrapa = (g.st.flags.rezSubAtrapa || 0) + 1;
  g.loadScene(to, x, y, dir);
  await g.ui.fade(0, 900);
  const T = TEXTOS[de] || TEXTOS.colector, quien = g.player.id || 'jason';
  for (const t of T.despierta) await g.say(quien, t);
  g.locked = false;
  g.onEnter && g.onEnter(to);
}
