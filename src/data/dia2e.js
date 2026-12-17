// ===== Día 2 · tramo 4 (00:00–3:33): la caza =====
// A medianoche Tommy sale de casa sonámbulo y camina hacia el embalse (engine/sonambulo.js): Elm baja → verja →
// sendero de la ladera → orilla → final del embarcadero. Danny se separa de verdad y se va solo al último poste de la
// colina con la pértiga (engine/pandilla.js: separar); con la rueda se salta de un sitio a otro.
// Finales (aceptados por el usuario), a las 3:33:
//  - SALVADO: Tommy no ha llegado al agua, llevas a Danny en el seccionador (pértiga enganchada) y hay luz o ruido junto a Tommy.
//  - CON PÉRDIDA: Tommy no ha llegado al agua y hay luz o ruido, pero la señal no se corta: Pip lo suelta, pero su cuerpo
//    no aguanta y muere en la orilla.
//  - PERDIDO: Tommy llega al agua (o a las 3:33 no hay ni luz ni ruido y sigue andando hasta ella).
//  - PERDIDO CON INFORMACIÓN: llega al agua mientras Jason lo mira con la linterna encendida → documento sobre Pip.
// La luz cuenta si es el haz de la linterna sobre Tommy o una farola encendida; el ruido, los petardos de Kevin con mecha
// (desde las 3:25, junto a Tommy). Lo inventado está en docs/EN_EL_JUEGO.md como provisional.
import { empezarDia3 } from './dia3.js';
import { formarPandilla, separar, juntar } from '../engine/pandilla.js';
import { empezarSonambulo, pararSonambulo, updateSonambulo, luzEstatica, distTommy } from '../engine/sonambulo.js';
import { luzEnPunto, enCono, tieneLinterna, USOS } from '../engine/linterna.js';

const S = (who, g, t) => g.say(who, t);
const J = (g, t) => S('jason', g, t), K = (g, t) => S('kevin', g, t), D = (g, t) => S('danny', g, t), C = (g, t) => S('carla', g, t);
const Yo = (g, t) => S(g.player.id || 'jason', g, t);
export const INICIO_T4 = 24 * 60, FIN_TRAMO4 = 24 * 60 + 3 * 60 + 33;   // 00:00 y 3:33 (minutos desde el inicio del día)
export const enTramo4 = g => g.clock.day === 2 && !!g.st.flags.d2T4 && !g.st.flags.d2Fin4;
const POSTE = { scene: 'colina', x: 44.5, y: 8.4 };
const ZONA = { elmBaja: 'Elm baja', sendero: 'el sendero de la ladera', orilla: 'la orilla del embalse' };

export const QUESTS_D2E = {
  d4_tommy: g => `Frena a Tommy: que no llegue al agua antes de las 3:33 (ahora: ${ZONA[g.st.son ? g.st.son.scene : 'elmBaja'] || '¿?'})`,
  d4_danny: g => (!g.has('pertiga') ? 'Danny no tiene pértiga: sin ella no puede tocar el seccionador' : g.st.flags.d4Enganchada ? 'A las 3:33, lleva a Danny (mantén Q) para bajar el seccionador' : 'Danny: engancha la pértiga en el seccionador del último poste de la colina'),
  d4_ruido: 'A las 3:33, luz o ruido junto a Tommy: el haz de la linterna, una farola o los petardos de Kevin',
};
export const DOCS_D2E = {
  pipAgua: { title: 'Lo que vi en el embalse (Jason)', text: 'Tommy llegó al final del embarcadero y no se paró. Yo lo tenía en el haz de la linterna.\n\nDel agua salieron dos guantes blancos, de presentadora de tele. Le cogieron de las manos. No tiraron de él: él fue solo. Contento.\n\nLa campana del campanario sonó una vez. Abajo, donde estaba el pueblo viejo, el agua tenía una luz azul, como una tele encendida en una habitación a oscuras.\n\nPip no viene al pueblo. Espera ahí abajo, en el pueblo inundado, y los llama hasta el agua.\n\nAntes de que se cerrara el agua, una de las manos se volvió hacia mí. Como si me saludara.' },
};

// ---------------------------------------------------------------- inicio
export async function empezarTramo4(g) {
  g.ui.closeMenu(); g.ui.hideCard();
  g.locked = true;
  const F = g.st.flags; F.d2T4 = true; F.d2Fin3 = true; F.d2T3 = true;
  if (g.clock.t < INICIO_T4) g.clock.t = INICIO_T4;
  g.clock.cap = FIN_TRAMO4; g.clock.speed = 0.5;
  if (!g.st.pandilla) formarPandilla(g);
  if (!tieneLinterna(g)) g.give('linterna', true);
  await g.ui.card('<h2>Día 2 · tramo 4</h2><p>Las doce de la noche. Elm baja está en silencio. Solo zumban las farolas.</p><p>La puerta de los Briggs se abre sola.</p>', 2000);
  g.ui.hideCard();
  g.loadScene('elmBaja', 30, 9.4, 'N');
  empezarSonambulo(g);
  await g.ui.fade(0, 700);
  g.ui.hud(true);
  try {
    await C(g, 'Ahí. En el porche. Es Tommy.');
    await J(g, 'Va descalzo, con la gorra puesta como si fuera al cole. Tiene los ojos abiertos, pero no mira a ningún sitio.');
    await D(g, 'No lo despertéis de golpe. Whitaker lo dijo: si se despierta mal, es peor.');
    await K(g, 'Pues se va hacia la verja. Hacia el agua.');
    if (g.has('pertiga')) {
      await D(g, 'Yo me voy al poste de la colina, con la pértiga. Engancho el seccionador y a las 3:33 en punto bajo la palanca.');
      await D(g, 'Pero a las 3:33 tenéis que estar conmigo. Si no estáis, me va a temblar el pulso. Lo sé.');
    } else await D(g, 'Sin pértiga no puedo tocar el seccionador. Pero voy al poste igualmente. Por si acaso.');
    await C(g, 'Los demás, con Tommy. Ponte delante y se para. Dale luz y va más despacio. Sin empujarle.');
    await K(g, 'Y a última hora, mis petardos con mecha larga. Cerca de él. Ruido legal. Casi.');
    separar(g, 'danny', POSTE.scene, POSTE.x, POSTE.y, 'N');
    g.ui.toast('Danny se va solo a la colina. Mantén Q para saltar de un sitio a otro', 'quest');
    g.q.activate('d4_tommy'); g.q.activate('d4_danny'); g.q.activate('d4_ruido');
  } finally { g.locked = false; }
  g.save();
}

// ---------------------------------------------------------------- el seccionador (colina, último poste de la curva)
export async function seccionador(g) {
  if (!enTramo4(g)) return Yo(g, 'El último poste de la curva. Arriba, una caja gris con una palanca larga: el seccionador. Un rayo pintado y «PELIGRO».');
  if (g.player.id !== 'danny') return Yo(g, 'El seccionador. Esto es cosa de Danny. Y de su pértiga.');
  if (!g.has('pertiga')) return D(g, 'Sin la pértiga no toco eso ni loco. Ni cuerdo.');
  if (!g.st.flags.d4Enganchada) {
    g.st.flags.d4Enganchada = true; g.audio.play('switch', { vol: 0.4 });
    await D(g, 'Guantes. Pértiga. Engancho el gancho en el ojo de la palanca… dentro.');
    await D(g, 'Ahora, a esperar. A las 3:33 tiro hacia abajo. Ni antes ni después: si la corto antes, se vuelve a conectar sola.');
    g.updateQuestHud(); return;
  }
  await D(g, g.clock.t >= FIN_TRAMO4 - 3 ? 'Ya casi. Las manos quietas. Tres, treinta y…' : 'La pértiga está enganchada. Solo falta que sean las 3:33. Y que no me tiemble el pulso.');
}

// ---------------------------------------------------------------- los petardos de Kevin
USOS.petardos = g => {
  if (!enTramo4(g)) return undefined;
  if (g.player.id !== 'kevin') return 'Los petardos son de Kevin. Que los encienda él, que sabe.';
  const s = g.st.son;
  if (!s || s.scene !== g.sceneId || distTommy(g, g.sceneId, g.player.x, g.player.y) > 3) return 'Tengo que ponerlos cerca de Tommy. Si no, solo despierto a los perros.';
  if (g.clock.t < FIN_TRAMO4 - 8) return 'Todavía no. La mecha larga dura ocho minutos como mucho. A partir de las tres y veinticinco.';
  g.st.flags.d4Mecha = { scene: g.sceneId, x: g.player.x, y: g.player.y, t: g.clock.t };
  g.take('petardos'); g.audio.play('switch', { vol: 0.5 }); g.updateQuestHud();
  g.ui.toast('Petardos con mecha: sonarán a las 3:33 (si Tommy sigue cerca)', 'quest');
  return 'Los ato a la mecha larga y la enciendo. Si he contado bien, revientan a las 3:33 en punto. Más o menos.';
};

// ---------------------------------------------------------------- cada fotograma
export function updateTramo4(g, dt) {
  if (!enTramo4(g)) { g._vel4 = false; return; }
  if (!g._vel4) { g._vel4 = true; g.clock.speed = 0.5; }   // a mitad de velocidad al empezar (o al cargar); luego manda el menú
  updateSonambulo(g, dt);
  if (g.locked || g.mode !== 'play' || g._fin4) return;
  const s = g.st.son, F = g.st.flags;
  if (s && s.agua) {                                       // ha llegado al agua
    const p = g.player, mira = p.id === 'jason' && g.sceneId === s.scene && g.st.flashOn && Math.hypot(p.x - s.x, p.y - s.y) < 8;
    return finTramo4(g, mira ? 'perdidoInfo' : 'perdido');
  }
  if (!F.d4Aviso25 && g.clock.t >= FIN_TRAMO4 - 8) { F.d4Aviso25 = true; g.ui.toast('3:25. Faltan ocho minutos', 'quest'); }
  if (!F.d4Aviso31 && g.clock.t >= FIN_TRAMO4 - 2) { F.d4Aviso31 = true; g.ui.toast(F.d4Enganchada ? '3:31. ¡Salta a Danny (Q) y quédate en el poste!' : '3:31. La pértiga no está enganchada…', 'quest'); }
  if (g.clock.t >= FIN_TRAMO4) finTramo4(g, evaluar(g));
}

// ¿Qué final toca a las 3:33?
export function evaluar(g) {
  const s = g.st.son, F = g.st.flags, p = g.player;
  if (!s || s.agua) return 'perdido';
  const corte = !!F.d4Enganchada && g.has('pertiga') && p.id === 'danny' && g.sceneId === POSTE.scene && Math.hypot(p.x - POSTE.x, p.y - POSTE.y) < 2.6;
  let luz = false;
  if (s.scene === g.sceneId) luz = (g.st.flashOn && enCono(g, s.x, s.y)) || luzEnPunto(g, s.x, s.y, false) > 0.2;
  else luz = luzEstatica(s.scene, s.x, s.y) > 0.2;
  const m = F.d4Mecha, ruido = !!m && m.scene === s.scene && Math.hypot(m.x - s.x, m.y - s.y) < 7;
  F.d4Luz = luz; F.d4Ruido = ruido; F.d4Corte = corte;
  if (!luz && !ruido) return 'perdido';
  return corte ? 'salvado' : 'perdida';
}

// ---------------------------------------------------------------- los finales
export async function finTramo4(g, final) {
  if (g._fin4) return; g._fin4 = true;
  g.locked = true;
  const F = g.st.flags, s = g.st.son || {};
  F.d2Final = final;
  const despertador = F.d4Ruido ? 'los petardos de Kevin revientan a la vez, como una ráfaga' : 'la luz le da de lleno en la cara';
  try {
    if (final === 'salvado' || (F.d4Corte && final !== 'perdidoInfo')) {
      if (g.player.id === 'danny') {
        await D(g, 'Tres… treinta y… tres.');
        g.audio.play('switch'); g.weather.flash = 1;
        await D(g, '¡Abajo! … Arriba, en la emisora, la luz roja de la antena parpadea y se apaga. Por primera vez desde ayer.');
      }
    }
    if (final === 'perdidoInfo') {
      await J(g, 'Ha llegado al final del embarcadero. No se para.');
      await J(g, 'En el haz… salen del agua. Dos guantes blancos. Le cogen de las manos.');
      await J(g, 'No tira de él. Él va solo. Contento. Y la campana… suena. Una vez.');
      g.addDoc('pipAgua');
    }
  } catch (e) { console.error(e); }
  await g.ui.fade(1, 1200);
  pararSonambulo(g);
  g.ui.hud(false);
  const T = {
    salvado: `<h2>${g.clock.label}</h2><p>En el embalse, ${despertador}. Tommy parpadea. Se mira los pies descalzos, llenos de barro.</p><p>—¿Por qué estoy aquí? Tengo frío.</p><p>Al mismo tiempo, en la colina, Danny baja la palanca. La luz roja de la antena se apaga.</p><p>Esa noche, en el campanario, la campana no suena.</p>`,
    perdida: `<h2>${g.clock.label}</h2><p>En el embalse, ${despertador}. Tommy se para en seco. Se despierta. Mira a la pandilla y sonríe, muy cansado.</p><p>—Ya no me llama.</p><p>Se sienta en el barro, despacio, como si pesara mucho. No se vuelve a levantar.</p><p>Arriba, en la colina, la luz roja de la antena sigue parpadeando. Nadie cortó la señal.</p>`,
    perdido: `<h2>${g.clock.label}</h2><p>Tommy llega al final del embarcadero. No se para. Da un paso más.</p><p>El agua se cierra sin ruido. Ni una onda.</p><p>En el campanario, la campana suena una vez.</p>`,
    perdidoInfo: `<h2>${g.clock.label}</h2><p>Tommy llega al final del embarcadero y da un paso más. El agua se cierra sin ruido.</p><p>Jason lo ha visto todo con la linterna. Lo que había en el agua no se le va a olvidar nunca.</p><p class="small">Nuevo documento: «Lo que vi en el embalse».</p>`,
  }[final];
  await g.ui.card(T, 5200);
  const TIT = { salvado: 'Tommy está a salvo', perdida: 'Tommy no ha vuelto a casa', perdido: 'Tommy ha desaparecido', perdidoInfo: 'Tommy ha desaparecido' }[final];
  const POST = { salvado: 'Mañana, la señora Briggs no sabrá nunca por qué su hijo amaneció con barro hasta las rodillas.', perdida: 'Al amanecer, el sheriff encuentra a Tommy en la orilla. Para el pueblo, ha sido el frío. La casa de los Briggs se queda a oscuras.', perdido: 'Al amanecer, en la orilla, solo hay unas huellas pequeñas que se meten en el agua. Ninguna vuelve.', perdidoInfo: 'Al amanecer, en la orilla, solo hay unas huellas pequeñas que se meten en el agua. Jason sabe algo que nadie más sabe.' }[final];
  F.d2Fin4 = true; g.clock.speed = 1; g.clock.cap = null; g._vel4 = false;
  for (const q of ['d4_tommy', 'd4_danny', 'd4_ruido']) if (g.q.active(q)) g.q.done(q);
  juntar(g);
  await g.ui.card(`<h2>Fin del Día 2</h2><p><b>${TIT}.</b></p><p>${POST}</p><p class="small">Documentos: ${g.inv.docs.length}</p><p>Siguiente: Día 3 · la Feria del Cometa.</p>`, 600);
  g._fin4 = false;
  g.ui.openMenu([{ label: 'Empezar el Día 3', fn: () => empezarDia3(g) }, { label: 'Seguir explorando (modo libre)', fn: () => g.freeMode() }, { label: 'Volver al título', fn: () => g.toTitle() }], 'Fin del Día 2');
}
