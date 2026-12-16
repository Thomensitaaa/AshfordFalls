// ===== Día 2 · tramo 1, bloque 1b (11:00–15:00): la pandilla =====
// En el recreo, Kevin, Danny y Carla se unen a Jason (engine/pandilla.js: seguidores y rueda con Q/LB).
// Una habilidad de cada uno: Kevin trepa al tejadillo de los Briggs y mira a Tommy; Danny arregla los walkies
// de Pawn & Loan en su garaje; Carla cruza documentos del expediente y saca conclusiones (documentos nuevos).
// A las 15:00 (o al reunirse en el garaje con todo hecho) se cierra el tramo: «Continuará — tramo 2».
// Lo inventado está en docs/EN_EL_JUEGO.md como provisional.
import { pick } from '../util.js';
import { formarPandilla } from '../engine/pandilla.js';
import { empezarTramo2 } from './dia2c.js';

const S = (who, g, t) => g.say(who, t);
const J = (g, t) => S('jason', g, t), K = (g, t) => S('kevin', g, t), D = (g, t) => S('danny', g, t), C = (g, t) => S('carla', g, t);
export const FIN_TRAMO1 = 15 * 60;
export const enPandilla = g => !!g.st.pandilla && g.clock.day === 2;

export const QUESTS_D2B = {
  d2_kevin: 'Kevin: trepa al tejadillo de los Briggs y mira por la ventana de Tommy (Elm baja)',
  d2_danny: g => (g.has('walkies') ? 'Danny: arregla los walkies en el garaje de su casa (Elm baja)' : 'Danny: consigue los walkies rotos de Pawn & Loan ($2) y arréglalos en su garaje'),
  d2_carla: 'Carla: repasa el expediente (Esc → «Repasar el expediente»)',
  d2_garaje: 'Reuníos en el garaje de Danny (o esperad a las 15:00)',
};
export const ITEMS_D2B = {
  walkiesOk: { name: 'Walkie-talkies (arreglados)', desc: 'Naranjas, con cinta aislante y una antena de percha. Canal 3. Si se oye algo raro en el canal 3, cambiar al 4 (Danny dixit).' },
};
export const DOCS_D2B = {
  kevinVentana: { title: 'Lo que vio Kevin por la ventana', text: 'Tommy en la cama, boca arriba, con los ojos medio abiertos.\n\nLas sábanas, empapadas. Los pies, llenos de barro verde, como el de la orilla del embalse.\n\nEl vaso de agua de la mesilla, lleno hasta el borde. Y el cristal de la ventana, empañado por dentro.\n\nMovía la boca. Contaba: «uno, dos, tres… tres, tres». Y vuelta a empezar.' },
  conc_sueno: { title: 'Carla: el mismo sueño (1910 y 1986)', text: 'Courier de 1911: «Aquella primavera todos los niños soñaban lo mismo».\nNota de tu madre: Tommy no despierta y «sueña con agua».\n\nCarla: «No es un virus. Es la misma primavera. Y en 1910 desaparecieron trece niños. Apuntadlo».' },
  conc_333: { title: 'Carla: las 3:33', text: 'Recorte de 1962: Canal 9 se corta de madrugada; alguien escribió «3:33» en el margen.\nCómic LAGO nº 13: un reloj de pared que marca las 3:33.\nKevin: Tommy cuenta «uno, dos, tres… tres, tres».\n\nCarla: «Tres coincidencias ya no son una coincidencia. Si pasa algo, pasa a las tres y treinta y tres».' },
  conc_canal9: { title: 'Carla: el Canal 9', text: 'Recorte de 1962: el Canal 9 se corta durante un programa infantil «que nunca figuró en la programación» y al día siguiente desaparece una niña.\nCartel de Fairhaven (1979), al dorso: «EL CANAL 9 LO SABÍA».\n\nCarla: «Dos veces niños. Dos veces el Canal 9. La antena de la colina lleva apagada desde 1962… ¿seguro?».' },
  conc_campanario: { title: 'Carla: el campanario del cómic', text: 'Cómic LAGO nº 13: del agua asoma un campanario. Sello: «DEVUÉLVASE AL PUEBLO VIEJO».\nCourier de hoy: el embalse, en mínimos; asoman restos del pueblo inundado en 1934.\n\nCarla: «Ese campanario existe. Es la iglesia del pueblo viejo, y este año se ve. Alguien dibujó en 1986 algo que estaba bajo el agua desde 1934».' },
  conc_agua: { title: 'Carla: el agua llama', text: 'Nota de tu madre: Tommy no despierta; «fiebre sin fiebre».\nHuellas mojadas (solo las ve Jason): de su ventana al sendero del embalse, solo de bajada.\n\nCarla: «Todo baja hacia el agua. Tommy aún no ha ido, pero algo ya ha hecho el camino por él. Esta noche habrá que vigilar ese sendero».' },
};
// Cruces de Carla: [documento o condición A, B, conclusión]
const tiene = (g, k) => (k.startsWith('#') ? !!g.st.flags[k.slice(1)] : g.inv.docs.includes(k));
const CRUCES = [
  ['notaMama2', '#d2Huella2', 'conc_agua'],
  ['courier1911', 'notaMama2', 'conc_sueno'],
  ['recorte62', 'lago13', 'conc_333'],
  ['recorte62', 'fairhaven', 'conc_canal9'],
  ['lago13', 'courier', 'conc_campanario'],
];

// ---------------------------------------------------------------- el recreo (al llegar a la escuela con la misión activa)
export async function recreo(g) {
  if (g.st.pandilla || g._recreo) return; g._recreo = true;
  g.locked = true;
  try {
    if (g.clock.t < 11 * 60) {
      await J(g, 'Todavía no es la hora del recreo. Me siento en la valla y espero. Esperar se me da fatal.');
      await g.ui.fade(1, 500); g.clock.t = 11 * 60; await g.ui.fade(0, 500);
    }
    g.clock.cap = FIN_TRAMO1;
    g.audio.play('quest');
    formarPandilla(g);
    await K(g, '¡Eh, el del videoclub! ¿Qué haces en la valla? ¿Ya te han expulsado y todavía no has empezado?');
    await D(g, 'Hoy salimos a las once: los profes montan la Feria del Cometa. Y no se lo digas a nadie, pero no me quejo.');
    await J(g, 'Tommy Briggs no se despierta.');
    await D(g, 'Ya. Lo sabe todo el cole. Su madre llamó a la directora llorando.');
    await J(g, 'Esta mañana he visto unas huellas. Mojadas. Salen de debajo de su ventana y bajan hasta el sendero del embalse.');
    await K(g, '¿Huellas? Tío, ha llovido toda la noche. Todo el pueblo está mojado.');
    await J(g, 'Estas brillaban. Y nadie más las veía. Su madre las estaba pisando y no se enteraba.');
    await D(g, '…Vale. Eso no mola nada. Nada de nada.');
    await C(g, 'Huellas que solo ves tú. Qué original.');
    await C(g, 'Me he saltado Química. Si me vais a hacer perder el tiempo, que por lo menos sea interesante.');
    await C(g, 'Llevo dos noches oyendo en mi radio una emisora que no existe. Una voz de mujer que les canta a los niños. Anoche dijo un nombre: «Tommy».');
    await K(g, 'Vale: o es una broma o es lo más guapo que ha pasado en este pueblo en mi vida. Yo me apunto.');
    await D(g, 'Yo no me apunto. … Vale, me apunto. Pero si hay que entrar en algún sitio oscuro, entra Kevin.');
    await C(g, 'Tenemos hasta las tres. Cada uno, lo que sabe hacer.');
    await K(g, 'Yo subo al tejadillo de los Briggs y miro por la ventana de Tommy. Trepar es lo mío.');
    await D(g, 'Mort, el del Pawn, tiene unos walkies con uno roto. Dos dólares. Si me los traéis, os los arreglo en mi garaje. Así no nos perdemos.');
    if (g.money < 200 && !g.has('walkies')) { await D(g, 'Toma, mi paga. Si la pierdes, me debes una vida.'); g.addMoney(150, 'la paga de Danny'); }
    await C(g, 'Y yo leo. Dadme todos los papeles raros que tengáis y os digo qué tienen en común.');
    g.q.done('d2_recreo'); g.q.activate('d2_kevin'); g.q.activate('d2_danny'); g.q.activate('d2_carla');
    g.ui.toast(g.input.usingPad ? 'Mantén LB para cambiar de personaje' : 'Mantén Q para cambiar de personaje', 'help');
  } finally { g.locked = false; g._recreo = false; }
  g.save();
}

// ---------------------------------------------------------------- Kevin: el tejadillo de los Briggs
export async function kevinVentana(g) {
  const F = g.st.flags;
  if (F.d2Kevin) return K(g, 'Ya he subido una vez. Dos sería tentar a la suerte. Y a la señora Briggs.');
  F.d2Kevin = true;
  await K(g, 'La señora Briggs está dentro, en la cocina. Ahora o nunca.');
  g.audio.play('step', { vol: 0.2 }); await g.ui.fade(1, 350);
  await K(g, 'Columna del porche, canalón, tejadillo. Pan comido. Las tejas resbalan… están mojadas.');
  await g.ui.fade(0, 350);
  await K(g, 'Veo a Tommy. Está en la cama, boca arriba. Con los ojos medio abiertos. No me ve.');
  await K(g, 'Las sábanas están empapadas. Y los pies… tiene los pies llenos de barro. Barro verde. Del lago.');
  await K(g, 'El vaso de la mesilla está lleno hasta el borde. Y el cristal está empañado por dentro. Aquí fuera hace sol.');
  await K(g, 'Mueve la boca. Está contando. «Uno, dos, tres… tres, tres». Para. Vuelve a empezar.');
  await K(g, 'Me bajo. Me bajo YA.');
  g.audio.play('step', { vol: 0.2 });
  if (g.st.pandilla.ids.includes('jason')) await J(g, 'Las huellas eran suyas. Ha ido al lago esta noche… sin salir de la cama.');
  g.addDoc('kevinVentana');
  g.q.done('d2_kevin'); comprobarTodo(g);
}

// ---------------------------------------------------------------- Danny: los walkies, en su garaje
export async function dannyGaraje(g) {
  const F = g.st.flags;
  if (F.d2Danny) { await D(g, pick(['Bienvenidos a la base. Otra vez. No toquéis nada. Sobre todo eso.', 'Canal 3. Si oís algo raro en el canal 3, al 4. Si en el 4 también… corred.'])); return finSiTodo(g); }
  if (!g.has('walkies')) { await D(g, 'Mi garaje. Mi base. Primero los walkies de Mort, en Pawn & Loan: dos dólares. Sin walkies no hay base que valga.'); return; }
  F.d2Danny = true;
  await D(g, 'Bienvenidos a la base. No toquéis nada. Sobre todo eso. Y eso tampoco.');
  g.audio.play('door'); await g.ui.fade(1, 300); await g.ui.fade(0, 300);
  await D(g, 'A ver… cable soldado al revés y la antena partida. Esto lo ha «arreglado» alguien que no sabía. Yo sí sé.');
  g.audio.play('static', { dur: 0.5, vol: 0.25 });
  await D(g, 'Estaño, cinta aislante y una percha de antena. … ¿Me oyes? ¿Me oyes? ¡Me oigo! Funciona.');
  g.take('walkies'); g.give('walkiesOk');
  await D(g, 'Canal 3. Si alguien se pierde, canal 3. Y si oís algo raro en el canal 3… cambiad al 4.');
  g.q.done('d2_danny'); comprobarTodo(g);
}

// ---------------------------------------------------------------- Carla: cruzar el expediente
export async function carlaExpediente(g) {
  if (g._carlaLee) return; g._carlaLee = true; const antes = g.locked; g.locked = true;
  try {
    const nuevos = CRUCES.filter(([a, b, c]) => tiene(g, a) && tiene(g, b) && !g.inv.docs.includes(c));
    if (!nuevos.length) {
      await C(g, g.st.flags.d2Carla ? 'Ya le he sacado todo el jugo a estos papeles. Traedme más: periódicos viejos, recortes, cualquier cosa rara.' : 'Con esto no saco nada nuevo. Necesito más papeles. Con dos que encajen me basta.');
      return;
    }
    await C(g, 'A ver qué tenemos. Silencio, que leo.');
    for (const [, , c] of nuevos) { g.addDoc(c); await C(g, DOCS_D2B[c].text.split('\n\n').pop().replace(/^Carla: «|»$/g, '')); }
    if (!g.st.flags.d2Carla) { g.st.flags.d2Carla = true; g.q.done('d2_carla'); comprobarTodo(g); }
  } finally { g.locked = antes; g._carlaLee = false; }
}

function comprobarTodo(g) {
  if (['d2_kevin', 'd2_danny', 'd2_carla'].every(q => g.q.isDone(q)) && !g.q.isDone('d2_garaje')) g.q.activate('d2_garaje');
}
async function finSiTodo(g) { if (g.q.active('d2_garaje')) await finTramo1(g); }

// ---------------------------------------------------------------- fin del tramo 1
export async function finTramo1(g) {
  if (g.st.flags.d2Fin) return; g.st.flags.d2Fin = true;
  g.locked = true;
  if (g.q.active('d2_garaje')) g.q.done('d2_garaje');
  await g.ui.fade(1, 900);
  g.ui.hud(false);
  const hechas = ['d2_kevin', 'd2_danny', 'd2_carla'].filter(q => g.q.isDone(q)).length;
  await g.ui.card(`<h2>Día 2 · fin del tramo 1</h2><p>Las tres de la tarde. Mamá se despierta. Tommy, no.</p><p>Esta noche, las huellas volverán a bajar hacia el agua. Y esta vez, con Tommy dentro.</p><p class="small">Habilidades probadas: ${hechas}/3 · Documentos: ${g.inv.docs.length}</p><p>Siguiente — tramo 2: Whitaker, el Canal 9 y la antena.</p>`, 400);
  g.ui.openMenu([{ label: 'Seguir con el tramo 2', fn: () => empezarTramo2(g) }, { label: 'Seguir explorando (modo libre)', fn: () => g.freeMode() }, { label: 'Volver al título', fn: () => g.toTitle() }], 'Día 2');
}

// ---------------------------------------------------------------- hablar con los de la pandilla
export async function charlaPandilla(g, id) {
  const L = {
    kevin: () => (g.q.active('d2_kevin') ? 'Llévame a casa de los Briggs y déjame a mí. Bueno, cámbiate a mí. Ya me entiendes.' : pick(['¿Has visto cómo he subido? Ni un ruido. Bueno, uno. Pequeño.', 'Si mi madre pregunta, estoy en tu casa haciendo los deberes. ¿Qué deberes? Los de la vida.'])),
    danny: () => (g.q.active('d2_danny') ? (g.has('walkies') ? 'Al garaje. Mi soldador me echa de menos.' : 'Los walkies de Mort. En el Pawn. Dos dólares. Mi paga ya la tenéis, no la gastéis en chicles.') : pick(['Tengo frío. No hace frío. Pero tengo frío.', 'Si esto sale mal, que conste que yo lo dije. Lo digo ahora: esto va a salir mal.'])),
    carla: () => (g.q.active('d2_carla') ? 'Cuando quieras que lea, dímelo. Bueno, cámbiate a mí y abre el expediente.' : pick(['Odio que los críos tengáis razón.', 'Mi radio lleva toda la mañana callada. Eso me preocupa más que cuando habla.'])),
    jason: () => pick(['Sigo viendo brillos en el suelo. Pocos. Como si alguien hubiera paseado mojado por todo el pueblo.', 'Mamá se despierta a las tres. Si no estoy en casa, me mata. Si estoy, también, pero menos.']),
  };
  const f = L[id]; if (f) await S(id, g, f());
}
