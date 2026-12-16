// ===== Día 2 · tramo 2 (15:00–20:00): Whitaker, el Canal 9 y la antena =====
// Empieza en el garaje de Danny. Whitaker abre la puerta y explica «La Hora del Sueño» y sus reglas (sin decir que la
// otra niña de 1962 era Karen). La pandilla mira la emisora por fuera: cables nuevos, el zumbido y la caja de la antena,
// donde Danny ve por dónde cortar la señal esta noche. Mamá (Karen) está en casa de 15:00 a 19:30, recién levantada.
// A las 20:00 (o al volver a casa con todo hecho) se cierra el tramo: «Continuará — tramo 3».
// Lo inventado está en docs/EN_EL_JUEGO.md como provisional.
import { pick } from '../util.js';
import { formarPandilla } from '../engine/pandilla.js';
import { empezarTramo3 } from './dia2d.js';

const S = (who, g, t) => g.say(who, t);
const J = (g, t) => S('jason', g, t), K = (g, t) => S('kevin', g, t), D = (g, t) => S('danny', g, t), C = (g, t) => S('carla', g, t);
const W = (g, t) => S('whit', g, t), M = (g, t) => S('karen', g, t);
export const FIN_TRAMO2 = 20 * 60;
export const enTramo2 = g => g.clock.day === 2 && !!g.st.flags.d2T2 && !g.st.flags.d2Fin2;
const hora = g => g.clock.hourAbs % 24;
const ctrl = g => (g.st.pandilla ? g.st.pandilla.ctrl : 'jason');

export const QUESTS_D2C = {
  d2t_karen: 'Pasa por casa: mamá ya se ha levantado (se va a trabajar a las 19:30)',
  d2t_whit: 'Habla con el Sr. Whitaker (Colina del Canal 9, casa nº 1)',
  d2t_emisora: g => {
    const F = g.st.flags, n = ['d2Cables', 'd2Zumbido'].filter(f => F[f]).length;
    return `Mirad la emisora por fuera: cables, zumbido y la caja de la antena (Danny)${n ? ` · pistas ${n}/2` : ''}`;
  },
  d2t_casa: 'Volved a casa antes de las 20:00',
};
export const DOCS_D2C = {
  reglasWhit: { title: 'Las reglas de Whitaker', text: 'Abril de 1962. El Sr. Whitaker era el técnico de guardia del Canal 9. A las 3:33 salió al aire un programa que nadie había programado: «La Hora del Sueño», con la Señorita Pip.\n\nAquella noche dijo dos nombres: dos niñas de ocho años. Ruth Ann Pruitt desapareció la noche siguiente. La otra se salvó («no me preguntes cómo; no me preguntes quién»).\n\n1. Sale a las 3:33, por cualquier aparato: tele, radio, teléfono. Aunque esté desenchufado.\n2. Solo nombra a niños que están despiertos a esa hora.\n3. El niño nombrado desaparece la noche siguiente. Veinticuatro horas.\n4. Se le puede salvar: con luz, con ruido o cortando la señal.\n\nTommy fue nombrado anoche. Es esta noche.' },
  cortarSenal: { title: 'Danny: dónde cortar la señal', text: 'La caja de la base de la antena no recibe: emite. El piloto verde parpadea con la luz roja de arriba.\n\nLa corriente no viene de la emisora: sube por los postes de la colina. Cables nuevos, de este año, con grapas brillantes.\n\nEl último poste, el de la curva antes de la explanada, tiene un seccionador: una palanca con candado de la compañía eléctrica. Si se baja a las 3:33, la antena se queda muda.\n\nDanny: «Necesito una pértiga aislante… o algo que se le parezca. Y que nadie me pregunte de dónde la saco».' },
};
export const GREET_D2C = { karen: 'Hola, cielo.' };

// ---------------------------------------------------------------- empezar el tramo 2 (desde el menú del fin del tramo 1)
export async function empezarTramo2(g) {
  g.ui.closeMenu(); g.ui.hideCard();
  g.locked = true;
  const F = g.st.flags; F.d2T2 = true; F.d2Fin = true;
  if (g.clock.t < 15 * 60) g.clock.t = 15 * 60;
  g.clock.cap = FIN_TRAMO2;
  if (!g.st.pandilla) formarPandilla(g);
  await g.ui.card('<h2>Día 2 · tramo 2</h2><p>Las tres de la tarde. El garaje de Danny huele a estaño y a lluvia.</p>', 1800);
  g.ui.hideCard();
  g.loadScene('elmBaja', 14.0, 5.4, 'S');
  await g.ui.fade(0, 700);
  g.ui.hud(true);
  try {
    if (g.has('walkiesOk')) await D(g, 'Walkies probados. Canal 3. Si alguien dice «cambio» sin motivo, le quito el suyo.');
    await C(g, 'Resumen: Tommy cuenta hasta tres, tres, tres. Las 3:33. El Canal 9. Y una antena que lleva muerta desde 1962 y parpadea.');
    await J(g, 'El señor Whitaker. El de la luz roja. Trabajaba en el Canal 9. Ayer me habló de la antena.');
    await K(g, 'El viejo del felpudo «GO AWAY». Genial. Me encanta.');
    await D(g, 'Si la antena parpadea, tiene corriente. Y si tiene corriente, se puede cortar. Quiero ver esa caja.');
    await J(g, 'Y yo tengo que pasar por casa. Mamá ya estará despierta. Si no me ve antes de irse a trabajar, me mata.');
    g.q.activate('d2t_karen'); g.q.activate('d2t_whit'); g.q.activate('d2t_emisora');
    g.ui.toast('La colina del Canal 9 está al oeste: por Fairhaven, la valla del fondo', 'help');
  } finally { g.locked = false; }
  g.save();
}

// ---------------------------------------------------------------- Karen, en casa
export async function hablarKaren(g) {
  const F = g.st.flags;
  if (F.d2Karen) {
    await M(g, pick([
      'Me voy a las siete y media. Tortitas en el congelador. El teléfono del hospital está en la pared. Y tú, en casa.',
      'No me mires así. Estoy bien. Cansada. «Cansada» es el estado natural de una madre.',
      'Si llama alguien preguntando por mí, di que estoy en la ducha. Si llama el casero, di que me he mudado.',
    ]));
    return;
  }
  F.d2Karen = true;
  await M(g, 'Mírate. Tienes cara de haber dormido menos que yo. Y yo he dormido ocho horas. Bueno, cinco. Bueno… ¿qué hora es?');
  await J(g, 'Las tres y pico. ¿Has visto a Tommy?');
  await M(g, 'Esta mañana, al salir del turno. Respira bien. El pulso, bien. Pero no se despierta, y eso no está bien.');
  await M(g, 'Su madre está sola. Le he dejado el número del hospital y le he dicho que llame a cualquier hora.');
  await M(g, 'Esta noche entro a las nueve. Turno de noche otra vez. Me voy a las siete y media.');
  await M(g, 'Cierra con llave. Nada de tele hasta las tantas. Y nada de embalse. Te lo digo en serio.');
  await J(g, 'Mamá se pone a enjuagar una taza y tararea. Una cancioncita lenta, de tres notas que suben y una que se queda colgando.');
  await J(g, 'Me suena. Me suena muchísimo. No sé de qué.');
  await J(g, '¿Qué canción es esa?');
  await M(g, '¿Cuál? …Ah. No sé. Se me ha pegado de algo. Creo que me la cantaban de pequeña. No me acuerdo de quién.');
  await M(g, 'Bah. Toma: tres dólares para pizza. Y para tus amigos, que os veo a todos con cara de conspiración.');
  g.addMoney(300, 'mamá: para la cena');
  g.q.done('d2t_karen'); comprobarTramo2(g);
}

// ---------------------------------------------------------------- Whitaker abre la puerta
export async function whitTramo2(g) {
  const F = g.st.flags;
  if (F.d2Whit) { await W(g, pick(['Ya os lo he dicho todo. Subid a mirar esa antena. Desde fuera.', 'Esta noche, ninguna tele encendida. Ni una.'])); return; }
  F.d2Whit = true;
  await J(g, 'Llamo. Esta vez no me voy.');
  await W(g, 'No compro nada. Y no firmo nada.');
  await J(g, 'Tommy Briggs no se despierta. Cuenta «uno, dos, tres… tres, tres». Y anoche una voz de mujer dijo su nombre por la radio.');
  await J(g, 'Silencio al otro lado. Mucho rato. Luego, el ruido de una cadena.');
  g.audio.play('door');
  await W(g, '…Pasad. Rápido. Y no toquéis nada que zumbe.');
  await g.ui.fade(1, 500); await g.ui.fade(0, 500);
  await W(g, 'Abril de 1962. Yo era el técnico de guardia del Canal 9. A las tres y treinta y tres salió al aire algo que no estaba en la programación. Yo no lo puse. Nadie lo puso.');
  await W(g, 'Un programa infantil. «La Hora del Sueño». Una mujer con guantes blancos y una sonrisa demasiado grande. La Señorita Pip.');
  await C(g, '«Buenas noches, niños». La he oído. En mi radio. Dos noches seguidas.');
  await W(g, 'Entonces ha vuelto.');
  if (!g.inv.docs.includes('recorte62')) {
    await W(g, 'Toma. Lo he guardado veinticuatro años. Ya no sé si guardarlo es cuidarlo o esconderlo.');
    g.addDoc('recorte62');
  }
  await W(g, 'Aquella noche dijo dos nombres. Dos niñas de ocho años. Una era Ruth Ann Pruitt. A la noche siguiente, a la misma hora, salió de su cama y no volvió. Nunca la encontraron.');
  await J(g, '¿Y la otra?');
  await W(g, '…La otra se salvó. No me preguntes cómo. No me preguntes quién.');
  await W(g, 'He tenido veinticuatro años para entenderlo. Escuchad bien, porque no pienso repetirlo.');
  await W(g, 'Uno: sale a las 3:33. Por cualquier aparato. Tele, radio, teléfono. Aunque esté desenchufado.');
  await W(g, 'Dos: solo nombra a niños que están despiertos a esa hora.');
  await W(g, 'Tres: el niño al que nombra desaparece la noche siguiente. Veinticuatro horas. Ni una más.');
  await K(g, 'A Tommy lo nombraron anoche…');
  await W(g, 'Entonces es esta noche. A las 3:33.');
  await W(g, 'Cuatro: se le puede salvar. Con luz. Con ruido. O cortando la señal. A ella no le gusta nada de eso.');
  await D(g, '¿Cortar la señal? ¿Cómo se corta una señal que sale de una antena apagada?');
  await W(g, 'Esa antena no está apagada, chico. Esa es la pregunta buena. Subid y miradla. Desde fuera. Y no entréis.');
  await W(g, 'Ahora, fuera de mi casa. Y esta noche, ninguna tele encendida.');
  g.addDoc('reglasWhit');
  g.q.done('d2t_whit'); comprobarTramo2(g);
}

// ---------------------------------------------------------------- la emisora por fuera
export async function cablesTramo2(g) {
  const F = g.st.flags;
  await S(g.player.id, g, 'Un poste de teléfono. Los cables suben por la ladera hasta la emisora.');
  if (F.d2Cables) return D(g, 'Cables nuevos. Ya lo hemos visto. Me sigue sin gustar.');
  F.d2Cables = true;
  await D(g, 'Esos cables son nuevos. Mirad las grapas: brillan. Y el aislante no tiene ni una grieta. Esto lo ha puesto alguien este año.');
  await K(g, '¿Para una emisora cerrada desde 1962? Qué ahorradores.');
  g.ui.toast('Pista: cables nuevos', 'quest'); g.updateQuestHud && g.updateQuestHud();
}
export async function zumbidoTramo2(g) {
  const F = g.st.flags;
  await S(g.player.id, g, 'La caseta del transmisor. Pego la oreja a la puerta metálica. Zumba: grave, constante, como una nevera enorme.');
  if (F.d2Zumbido) return;
  F.d2Zumbido = true;
  g.audio.play('static', { dur: 0.6, vol: 0.18 });
  await C(g, 'Calla. … Escucha. No es un zumbido seguido: sube y baja. Tres veces arriba, una abajo.');
  await J(g, 'Como la canción de mamá. No digo nada. No sé por qué no digo nada.');
  g.ui.toast('Pista: el zumbido del transmisor', 'quest'); g.updateQuestHud && g.updateQuestHud();
}
export async function antenaTramo2(g) {
  const F = g.st.flags;
  await S(g.player.id, g, 'La base de la antena. Valla con candado y alambre de espino. En la caja de conexiones hay un piloto verde encendido.');
  if (F.d2Antena) return D(g, 'El último poste, el de la curva. Seccionador. Esta noche. No me hagáis repetirlo, que me pongo nervioso.');
  if (ctrl(g) !== 'danny') {
    await S(g.player.id, g, 'Cables, una caja gris, un piloto… Para mí esto es chino. Danny lo entendería.');
    g.ui.toast(g.input.usingPad ? 'Mantén LB y elige a Danny' : 'Mantén Q y elige a Danny', 'help');
    return;
  }
  F.d2Antena = true;
  await D(g, 'A ver. Caja de empalmes. El piloto verde parpadea… con la luz roja de arriba. A la vez. Esto no recibe nada: emite.');
  await D(g, 'Y la corriente no le llega de la emisora. Mirad el tubo: baja al suelo y se va hacia la carretera. Por los postes.');
  if (F.d2Cables) await D(g, 'Por los postes de los cables nuevos. Claro.');
  await D(g, 'El último poste, el de la curva antes de la explanada, tiene un seccionador. Una palanca. Si la bajas, todo esto se queda muerto.');
  await K(g, '¿Y por qué no la bajamos ya?');
  await D(g, 'Porque tiene candado de la compañía eléctrica, porque son 7.000 voltios y porque me gustan mis dedos. Hace falta una pértiga aislante.');
  await C(g, 'Y porque si la cortamos ahora, alguien la vuelve a subir antes de las 3:33. Tiene que ser esta noche. A la hora.');
  g.addDoc('cortarSenal');
  g.q.done('d2t_emisora'); comprobarTramo2(g);
}

function comprobarTramo2(g) {
  if (['d2t_whit', 'd2t_emisora'].every(q => g.q.isDone(q)) && !g.q.active('d2t_casa') && !g.q.isDone('d2t_casa')) g.q.activate('d2t_casa');
}
// al entrar en casa con todo hecho, se cierra el tramo
export async function llegarCasaTramo2(g) {
  if (!enTramo2(g) || !g.q.active('d2t_casa')) return;
  g.locked = true;
  try {
    await J(g, 'En casa. La cocina huele a café recalentado.');
    if (hora(g) < 19.5 && !g.q.isDone('d2t_karen')) await M(g, '¡Por fin! ¿Dónde estabais? Bueno, no me lo digáis.');
    await C(g, 'Plan: luz, ruido, y Danny en el poste a las 3:33. Y alguien vigilando el sendero de los Briggs.');
    await K(g, 'Yo traigo linternas. Y petardos. Los petardos son ruido. Ruido legal. Casi.');
  } finally { g.locked = false; }
  await finTramo2(g);
}

// ---------------------------------------------------------------- fin del tramo 2
export async function finTramo2(g) {
  if (g.st.flags.d2Fin2) return; g.st.flags.d2Fin2 = true;
  g.locked = true;
  for (const q of ['d2t_casa', 'd2t_karen', 'd2t_whit', 'd2t_emisora']) if (g.q.active(q)) g.q.done(q);
  await g.ui.fade(1, 900);
  g.ui.hud(false);
  const docs = ['reglasWhit', 'cortarSenal'].filter(d => g.inv.docs.includes(d)).length;
  await g.ui.card(`<h2>Día 2 · fin del tramo 2</h2><p>Las ocho de la tarde. Mamá se ha ido a trabajar. La luz roja de la colina ya se ve desde la ventana.</p><p>Tommy fue nombrado anoche. Le quedan siete horas y treinta y tres minutos.</p><p class="small">Pistas clave: ${docs}/2 · Documentos: ${g.inv.docs.length}</p><p>Siguiente — tramo 3: la noche.</p>`, 400);
  g.ui.openMenu([{ label: 'Seguir con el tramo 3', fn: () => empezarTramo3(g) }, { label: 'Seguir explorando (modo libre)', fn: () => g.freeMode() }, { label: 'Volver al título', fn: () => g.toTitle() }], 'Día 2');
}
