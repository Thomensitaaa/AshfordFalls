// ===== Día 2 · tramo 3 (20:00–00:00): preparativos y la primera Estática =====
// Empieza en casa de Jason, sin mamá. Danny monta una pértiga aislante (palo de escoba + tubo de PVC de Gus + guantes
// de goma) para bajar el seccionador a las 3:33. Hacia las 21:00 (o con la pértiga lista) la señora Briggs pide a la
// pandilla que se quede con Tommy mientras va a la farmacia de guardia: en su cuarto, la radio se enciende sola y sale
// la Estática (engine/estatica.js). Al desenchufarla, Tommy murmura: «La campana me llama».
// Se cierra al esperar junto a la verja del sendero de Elm baja con todo hecho, o a las 00:00: «Continuará — tramo 4».
// Lo inventado está en docs/EN_EL_JUEGO.md como provisional.
import { pick } from '../util.js';
import { formarPandilla } from '../engine/pandilla.js';
import { empezarEstatica, estaticaActiva, desenchufar } from '../engine/estatica.js';
import { empezarTramo4 } from './dia2e.js';

const S = (who, g, t) => g.say(who, t);
const J = (g, t) => S('jason', g, t), K = (g, t) => S('kevin', g, t), D = (g, t) => S('danny', g, t), C = (g, t) => S('carla', g, t);
const B = (g, t) => S('briggs', g, t), T = (g, t) => S('tommy', g, t);
const Yo = (g, t) => S(g.player.id, g, t);                       // lo dice el personaje que llevas
export const FIN_TRAMO3 = 24 * 60;
export const enTramo3 = g => g.clock.day === 2 && !!g.st.flags.d2T3 && !g.st.flags.d2Fin3;
const ctrl = g => (g.st.pandilla ? g.st.pandilla.ctrl : 'jason');
const PIEZAS = [['palo', 'palo de escoba (armario de debajo de la escalera)'], ['tuboPVC', 'tubo de PVC (ferretería de Gus, cierra a las 21:00)'], ['guantes', 'guantes de goma (fregadero de casa)']];

export const QUESTS_D2D = {
  d3_pertiga: g => {
    const faltan = PIEZAS.filter(([id]) => !g.has(id)).map(([, t]) => t);
    return faltan.length ? `La pértiga de Danny: falta ${faltan.join(', ')}` : 'La pértiga: llevad las piezas al garaje de Danny (con Danny)';
  },
  d3_briggs: 'La señora Briggs os busca: id a su porche (Elm baja nº 45)',
  d3_tommy: 'Quedaos con Tommy en su cuarto',
  d3_esperar: 'Esperad junto a la verja del sendero, al final de Elm baja (hasta las 00:00)',
};
export const ITEMS_D2D = {
  palo: { name: 'Palo de escoba', desc: 'Sin el cepillo. Mide más que Kevin, lo cual no es difícil.' },
  tuboPVC: { name: 'Tubo de PVC', desc: 'Dos metros de tubo gris de fontanería. Gus no ha preguntado para qué. Mejor.' },
  guantes: { name: 'Guantes de goma', desc: 'Amarillos, de fregar. Talla «mamá». Huelen a limón.' },
  pertiga: { name: 'Pértiga aislante (casera)', desc: 'Palo de escoba forrado de PVC, cinta aislante y unos guantes de goma pegados al mango. Danny dice que aguanta «casi seguro» 7.000 voltios.' },
  petardos: { name: 'Petardos', desc: 'Una ristra de petardos del 4 de julio que Kevin tenía escondidos. Ruido. Mucho ruido.' },
};
export const DOCS_D2D = {
  tommyCampana: { title: 'Tommy: «La campana me llama»', text: 'En el cuarto de Tommy, la radio de la mesilla se encendió sola. Del altavoz salieron manos de nieve; Jason las vio antes que nadie. Al desenchufar el alargador, todo paró.\n\nTommy, sin despertarse, dijo: «La campana… la campana me llama».\n\nEn su pared hay un dibujo a ceras: una casa, un lago y una campana que sale del agua. Arriba, en lápiz: «333».\n\nCarla: «El campanario del pueblo inundado. Ahí es adonde va a ir esta noche».' },
};
export const tuboEnTienda = { id: 'tuboPVC', price: 150, once: true, when: g => enTramo3(g) && !g.has('pertiga'), line: '¿Tubo de PVC? ¿A estas horas? … No me lo cuentes. Dos metros. Ni una pregunta.' };

// ---------------------------------------------------------------- empezar el tramo 3 (desde el menú del fin del tramo 2)
export async function empezarTramo3(g) {
  g.ui.closeMenu(); g.ui.hideCard();
  g.locked = true;
  const F = g.st.flags; F.d2T3 = true; F.d2Fin2 = true; F.d2T2 = true;
  if (g.clock.t < 20 * 60) g.clock.t = 20 * 60;
  g.clock.cap = FIN_TRAMO3;
  if (!g.st.pandilla) formarPandilla(g);
  await g.ui.card('<h2>Día 2 · tramo 3</h2><p>Las ocho de la tarde. Mamá se ha ido a trabajar. La casa suena distinta sin ella.</p>', 1800);
  g.ui.hideCard();
  g.loadScene('casaSalon', 3.4, 7.0, 'N');
  await g.ui.fade(0, 700);
  g.ui.hud(true);
  try {
    await C(g, 'Lista. Uno: cortar la señal a las 3:33. Dos: luz y ruido. Tres: alguien con Tommy todo el rato.');
    await D(g, 'Para el poste necesito una pértiga aislante. Casera: un palo de escoba, un tubo de PVC para forrarlo y guantes de goma. Gordos.');
    await J(g, 'La escoba está en el armario de debajo de la escalera. Los guantes de fregar, en el fregadero.');
    await D(g, 'Y el tubo, en la ferretería de Gus. Los viernes cierra a las nueve. O sea, ya.');
    await K(g, 'El ruido lo pongo yo. Petardos del 4 de julio. Los tenía escondidos en la mochila «para una emergencia». Esto es una emergencia.');
    g.give('petardos');
    g.q.activate('d3_pertiga');
  } finally { g.locked = false; }
  g.save();
}

// ---------------------------------------------------------------- las piezas
export async function cogerPalo(g) {
  await Yo(g, 'El armario de debajo de la escalera. La aspiradora, el paraguas roto… y la escoba.');
  await J(g, 'Le quito el cepillo. Lo siento, escoba. Ahora eres ciencia.');
  g.give('palo'); g.updateQuestHud();
}
export async function cogerGuantes(g) {
  await Yo(g, 'Bajo el fregadero: estropajos, lejía y los guantes amarillos de mamá. Talla «mamá».');
  g.give('guantes'); g.updateQuestHud();
}
export async function montarPertiga(g) {
  const faltan = PIEZAS.filter(([id]) => !g.has(id));
  if (faltan.length) { await D(g, 'Me faltan piezas: ' + faltan.map(([, t]) => t.split(' (')[0]).join(', ') + '. Sin eso, no hay pértiga.'); return; }
  if (ctrl(g) !== 'danny') {
    await Yo(g, 'Las piezas están. Pero esto lo tiene que montar Danny.');
    g.ui.toast(g.input.usingPad ? 'Mantén LB y elige a Danny' : 'Mantén Q y elige a Danny', 'help'); return;
  }
  await D(g, 'Base de operaciones. Nadie toque nada. Sobre todo eso.');
  g.audio.play('door'); await g.ui.fade(1, 350);
  await D(g, 'Palo dentro del tubo. Cinta aislante cada palmo. Los guantes pegados al mango, para no tocar nada que no sea goma.');
  await g.ui.fade(0, 350);
  await D(g, 'Pértiga aislante, modelo Danny 1986. Aguanta siete mil voltios. Casi seguro. Bastante seguro. Vale: no la toquéis por la punta.');
  for (const [id] of PIEZAS) g.take(id);
  g.give('pertiga');
  g.q.done('d3_pertiga'); comprobarTramo3(g);
}

// ---------------------------------------------------------------- la señora Briggs
export async function briggsNoche(g) {
  const F = g.st.flags;
  await B(g, 'Ah… sois vosotros. Tú eres Jason, ¿verdad? El hijo de la enfermera.');
  await B(g, 'Tommy tiene que tomarse un jarabe y la farmacia de guardia no me lo da por teléfono. Media hora. ¿Os podéis quedar con él? No quiero dejarlo solo. No puedo.');
  await J(g, 'Claro. Nos quedamos.');
  await B(g, 'Si se mueve, si dice algo… no lo despertéis de golpe. Tu madre dice que eso es malo.');
  await B(g, 'Ah, y si la radio de su cuarto se enciende sola, apagadla. Lleva así toda la semana. Será el cable.');
  F.d3BriggsFuera = true;
  g.q.done('d3_briggs'); g.q.activate('d3_tommy');
  await entrarCuarto(g);
}
export async function entrarCuarto(g) {
  g.audio.play('door'); await g.ui.fade(1, 400);
  g.loadScene('casaBriggs', 5.0, 6.0, 'N');
  await g.ui.fade(0, 400);
  if (g.st.flags.d3Estatica) return;
  await empiezaRadio(g);
}
async function empiezaRadio(g) {
  const F = g.st.flags, prim = !F.d3EstVista;
  g.locked = true;
  try {
    if (prim) {
      F.d3EstVista = true;
      await C(g, 'Qué cuarto más… azul.');
      await K(g, 'Hola, Tommy. Soy Kevin. El del tejado. Perdona lo del tejado.');
      await T(g, '…uno, dos, tres… tres, tres…');
    }
    g.audio.play('static', { dur: 0.8, vol: 0.3 });
    await J(g, 'Clic. La radio de la mesilla se ha encendido sola. Y del altavoz sale… nieve. Como la de la tele sin señal. Pero de verdad. Flotando.');
    if (prim) await D(g, '¿Nieve? Yo solo oigo ruido. Mucho ruido.');
    await J(g, 'Va enchufada a un alargador. El enchufe está al otro lado del cuarto, en la pared del fondo. ¡Hay que desenchufarla!');
  } finally { g.locked = false; }
  const [x, y] = g.scene.points.radio;
  empezarEstatica(g, { x, y, alFin: finEstatica });
  g.ui.toast('Llega al enchufe del fondo y desenchúfalo (E). Jason ve dónde van a salir las manos.', 'help');
}
async function finEstatica(g) {
  const F = g.st.flags; F.d3Estatica = true;
  g.locked = true;
  try {
    await Yo(g, '¡Fuera! … La radio se apaga. La nieve se cae al suelo y desaparece antes de tocarlo.');
    await K(g, 'Se ha… ido. ¿Verdad? Decidme que se ha ido.');
    await T(g, 'La campana… la campana me llama.');
    await C(g, '¿Qué campana, Tommy?');
    await J(g, 'Mira la pared. Su dibujo: una casa, un lago… y una campana saliendo del agua. Y encima, «333».');
    await C(g, 'El campanario del pueblo inundado. Ahí es adonde va a ir esta noche.');
    g.addDoc('tommyCampana');
    await J(g, 'Se oye la puerta de abajo. La señora Briggs ha vuelto.');
    await g.ui.fade(1, 500);
    F.d3BriggsVuelve = true;
    g.loadScene('elmBaja', 25.6, 5.4, 'S');
    await g.ui.fade(0, 500);
    await B(g, 'Gracias, chicos. Ha estado tranquilo, ¿no? … Id a casa. Es tarde.');
    g.q.done('d3_tommy'); comprobarTramo3(g);
  } finally { g.locked = false; }
}

function comprobarTramo3(g) {
  if (g.q.isDone('d3_tommy') && !g.q.active('d3_esperar') && !g.q.isDone('d3_esperar')) {
    g.q.activate('d3_esperar');
    if (!g.has('pertiga')) g.ui.toast('Aún podéis montar la pértiga antes de medianoche', 'help');
  }
}

// ---------------------------------------------------------------- cada fotograma (desde game.update)
export function updateTramo3(g) {
  if (!enTramo3(g)) return;
  const F = g.st.flags, br = g.npc('briggs');
  if (br) br.def.override = F.d3BriggsVuelve ? { act: 'inside', door: 'briggsDoor' } : F.d3BriggsFuera ? { act: 'absent' } : F.d3BriggsLlama ? { act: 'stand', at: 'briggsSpot', dir: 'S', key: 'briggsNoche' } : null;
  if (g.locked || g.ui.dlgOpen || g.mode !== 'play') return;
  if (!F.d3BriggsLlama && (g.clock.t >= 21 * 60 || g.has('pertiga'))) {
    F.d3BriggsLlama = true; g.q.activate('d3_briggs'); g.audio.play('quest');
    g.ui.toast('Suena el teléfono en Elm baja… La señora Briggs está en su porche', 'quest');
  }
  if (g.q.active('d3_esperar') && g.sceneId === 'elmBaja' && g.player.x > 41) { finTramo3(g); return; }
  if (g.clock.t >= FIN_TRAMO3) finTramo3(g);
}
// al volver a entrar en el cuarto con la radio aún encendida
export function entrarCasaBriggs(g) {
  if (enTramo3(g) && g.q.active('d3_tommy') && g.st.flags.d3EstVista && !g.st.flags.d3Estatica && !estaticaActiva() && !g.locked) empiezaRadio(g);
}

// ---------------------------------------------------------------- objetos del cuarto de Tommy
export const INTERACT_D2D = {
  async tbTommy(g) {
    await Yo(g, pick(['Tommy, boca arriba, con los ojos medio abiertos. No parpadea. Respira despacio, como si contara las respiraciones.', 'Tiene los pies llenos de barro verde, y eso que no se ha levantado. Las sábanas están frías y mojadas.', 'Le tiembla la boca. «…tres, tres». Le pongo la mano en la frente: arde. Y el termómetro dice 36.']));
  },
  async tbRadio(g) {
    if (estaticaActiva()) { await Yo(g, '¡No se apaga! La rueda gira sola y el dial está helado. ¡El enchufe, el del fondo!'); return; }
    await Yo(g, g.st.flags.d3Estatica ? 'Desenchufada. El dial aún brilla un poco verde. Como si se resistiera a apagarse del todo.' : 'Una radio vieja de madera. Está apagada. De momento.');
  },
  async tbEnchufe(g) {
    if (estaticaActiva()) { await desenchufar(g); return; }
    await Yo(g, g.st.flags.d3Estatica ? 'El alargador, desenchufado. Lo dejo enrollado lejos de la pared. Por si acaso.' : 'El enchufe del alargador naranja. La radio de la mesilla va conectada aquí.');
  },
  async tbComoda(g) { await Yo(g, 'Cromos de béisbol, una pelota firmada por alguien que no sé leer y un guante con su nombre: «TOMMY B.». Un crío normal.'); },
  async tbVentana(g) { await Yo(g, 'Desde aquí se ve el final de Elm baja: la barrera, la verja del sendero… y más allá, el embalse. Brilla como una pantalla.'); },
  async tbDibujo(g) { await Yo(g, 'Un dibujo a ceras: una casa, un lago y una campana saliendo del agua. Arriba, en lápiz, alguien ha escrito «333». La letra no es de un niño de ocho años.'); },
  async tbArmario(g) { await Yo(g, 'Ropa doblada, una mochila del cole y unas botas de agua. Las botas están mojadas por dentro.'); },
};

// ---------------------------------------------------------------- fin del tramo 3
export async function finTramo3(g) {
  if (g.st.flags.d2Fin3) return; g.st.flags.d2Fin3 = true;
  g.locked = true;
  for (const q of ['d3_pertiga', 'd3_briggs', 'd3_tommy', 'd3_esperar']) if (g.q.active(q)) g.q.done(q);
  if (g.q.isDone('d3_esperar') || g.sceneId === 'elmBaja') {
    try {
      await C(g, 'Medianoche. Desde aquí se ve la ventana de Tommy.');
      await K(g, 'Si sale, lo veremos pasar por aquí. Por la verja. Hacia el agua.');
      if (g.has('pertiga')) await D(g, 'Y a las 3:33, yo estaré en ese poste. Con mis dedos. Todos.');
    } catch (e) { console.error(e); }
  }
  await g.ui.fade(1, 900);
  g.ui.hud(false);
  const ok = [g.has('pertiga') ? 'Pértiga: sí' : 'Pértiga: no', g.st.flags.d3Estatica ? 'Estática: vencida' : 'Estática: no', g.has('petardos') ? 'Petardos: sí' : ''].filter(Boolean).join(' · ');
  await g.ui.card(`<h2>Día 2 · fin del tramo 3</h2><p>Medianoche. Las farolas de Elm baja zumban. En el cuarto de Tommy, la cortina se mueve sin viento.</p><p>Faltan tres horas y treinta y tres minutos.</p><p class="small">${ok} · Documentos: ${g.inv.docs.length}</p><p>Siguiente — tramo 4: la caza.</p>`, 400);
  g.ui.openMenu([{ label: 'Seguir con el tramo 4', fn: () => empezarTramo4(g) }, { label: 'Seguir explorando (modo libre)', fn: () => g.freeMode() }, { label: 'Volver al título', fn: () => g.toTitle() }], 'Día 2');
}
