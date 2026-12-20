// ===== Historia del Día 1: objetos, documentos, misiones, diálogos e interacciones =====
import { pickFresh, SALUDOS, CHARLAS, CHARLA_PAREJAS, TRABAJO } from './dialogos.js';
import { wait, pick } from '../util.js';
import { GREET_OESTE, TALK_OESTE, INTERACT_OESTE } from './textos_oeste.js';
import { GREET_CALLES, TALK_CALLES } from './textos_calles.js';
import { GREET_PLAZA, TALK_PLAZA, INTERACT_PLAZA } from './textos_plaza.js';
import { INTERACT_PLAZA_INT } from './textos_plaza_int.js';
import { GREET_INT2, TALK_INT2, INTERACT_INT2 } from './textos_int2.js';
import { GREET_ESCUELA, TALK_ESCUELA, INTERACT_ESCUELA } from './textos_escuela.js';
import { GREET_TRASERAS, TALK_TRASERAS, INTERACT_TRASERAS } from './textos_traseras.js';
import { GREET_ELM, TALK_ELM, INTERACT_ELM } from './textos_elm.js';
import { GREET_FERIA, TALK_FERIA, INTERACT_FERIA } from './textos_feria.js';
import { INTERACT_ESTE } from './textos_este.js';
import { INTERACT_FAIRHAVEN } from './textos_fairhaven.js';
import { INTERACT_COLINA, INTERACT_EMISORA } from './textos_colina.js';
import { INTERACT_COLECTOR } from './textos_colector.js';
import { INTERACT_CUADRO } from './cuadro.js';
import { GREET_ARCADE, INTERACT_ARCADE, ITEMS_ARCADE, INTERACT_ARCADE_SOTANO, kevinLlave } from './textos_arcade.js';
import { GREET_DINER, INTERACT_DINER, TALK_DINER } from './textos_diner.js';
import { INTERACT_FERRETERIA } from './textos_ferreteria.js';
import { GREET_TVSHOP, INTERACT_TVSHOP, TALK_TVSHOP } from './textos_tvshop.js';
import { GREET_PAWN, INTERACT_PAWN, TALK_PAWN, ITEMS_PAWN } from './textos_pawn.js';
import { GREET_SPILLWAY, INTERACT_SPILLWAY, TALK_SPILLWAY, ITEMS_SPILLWAY } from './textos_spillway.js';
import { ITEMS_TIENDA, comprarOHablar } from './tiendas.js';

export const ITEMS = {
  tape_terror: { name: 'Cinta: La Noche del Espantapájaros', desc: 'Devuelta sin rebobinar. Sección: TERROR.', genre: 'terror' },
  tape_comedia: { name: 'Cinta: Mi Abuela es Agente Secreto', desc: 'Huele a palomitas. Sección: COMEDIA.', genre: 'comedia' },
  tape_cifi: { name: 'Cinta: Galaxia Perdida', desc: 'La carátula tiene una nave pintada a mano. Sección: CI-FI.', genre: 'cifi' },
  cena: { name: "Bolsa de Dot's Diner", desc: 'Hamburguesa doble sin pepinillos para el tío Ray. Todavía caliente.' },
  moneda: { name: 'Moneda de 25 centavos', desc: 'Suficiente para una partida de COMET RUN… o para una llamada.' },
  llaves: { name: 'Llaves de Rewind Video', desc: 'Un llavero con un casete de plástico. El tío Ray confía en ti.' },
  cinta333: { name: 'Cinta grabada: "CANAL 9 — 3:33"', desc: 'La grabó el vídeo de la trastienda. Tú no la metiste ahí.' },
};
Object.assign(ITEMS, ITEMS_TIENDA); // objetos de las tiendas
export const DOCS = {
  fairhaven: { title: 'Cartel: ¿HAS VISTO A ESTOS NIÑOS?', text: 'DESAPARECIDOS el 14 de agosto de 1979\nen el Parque de Atracciones Fairhaven.\n\nDaniel Okoro (9) · Lisa Marsh (11)\nPeter Haines (10) · Amy Lund (8)\nRobert Fitch (12) · Susan Kerr (10)\nMichael Dunn (9)\n\nCualquier información: Oficina del Sheriff de Ashford Falls.\n\nAl dorso, a rotulador y con letra temblorosa:\n"EL CANAL 9 LO SABÍA"' },
  courier: { title: 'The Ashford Falls Courier — 3 de abril de 1986', text: 'EL EMBALSE, EN MÍNIMOS HISTÓRICOS\nLa sequía deja al descubierto restos del antiguo pueblo, inundado en 1934. Las autoridades piden no acercarse a la orilla.\n\nEL HALLEY, VISIBLE ESTA SEMANA\nEl Museo de Ashford Falls organiza la Feria del Cometa el sábado 5 de abril.\n\nBREVES\nAprobada la demolición del Parque Fairhaven, cerrado desde 1979.\nSe busca a "Max", labrador, desaparecido el lunes.' },
  feria: { title: 'Cartel: ¡Feria del Cometa!', text: 'Sábado 5 de abril · Museo de Ashford Falls\nTelescopios, concurso de disfraces espaciales y tarta de manzana.\n\n"El Halley vuelve cada 76 años. ¡No te lo pierdas! La próxima vez tendrás 90."' },
  tablon: { title: 'Tablón de anuncios del videoclub', text: '· SE BUSCA PERRO: Max, labrador color miel. Desaparecido el lunes.\n· Clases de guitarra. Pregunta por Lou.\n· ¿Alguien más oye una emisora rara de madrugada? Llamadme. — K.\n· Se vende Atari 2600, poco uso.' },
  recorte62: { title: 'Recorte de prensa (abril de 1962)', text: 'CANAL 9 CESA SUS EMISIONES "POR PROBLEMAS TÉCNICOS"\n\nLa emisora local interrumpió su señal la madrugada del jueves, durante su programa infantil de medianoche, un espacio que según la dirección "nunca figuró en la programación".\n\nAl día siguiente se denunció la desaparición de una niña de 8 años.\n\n(En el margen, a lápiz: "3:33")' },
};
export const STICKERS = [{ id: 'st1', name: 'Halley sonriente' }, { id: 'st2', name: "HALLEY '86" }, { id: 'st3', name: '1910 · 1986 · ?' }];
export const NOTES = {
  rezagado: { title: '¿? — La silueta de la farola', text: 'Alta, demasiado delgada. Brazos que llegan a las rodillas. Solo se mueve cuando no la miras.', status: 'Fase 1: indefensos. No sabemos cómo dañarla. Mantenla a la vista y busca la luz.' },
};
export const QUESTS = {
  llegar: 'Ve a Rewind Video: hoy empieza tu primer turno',
  hablarRay: 'Habla con el tío Ray',
  cintas: g => g.st.flags.tapesTaken ? `Coloca las cintas devueltas en su sección (${g.st.flags.tapesPlaced || 0}/3)` : 'Recoge las cintas del buzón de devoluciones',
  cena: "Recoge la cena del tío Ray en Dot's Diner",
  entregar: 'Lleva la cena al tío Ray',
  cierre: 'Tiempo libre. Habla con el tío Ray cuando quieras cerrar',
  luces: 'Apaga las luces de la tienda (interruptor junto a la salida)',
  rebobinar: 'Rebobina las cintas en el vídeo de la trastienda',
  que: '¿Qué ha sido eso? Sal a la calle',
  volver: 'Vuelve al videoclub. Al sofá. YA.',
};
export const SIDE = {
  sq_cometa: { title: 'Lo que vio la señora Holloway', steps: { poster: 'Busca los carteles de los niños de Fairhaven', canal9: 'Alguien escribió "EL CANAL 9 LO SABÍA". ¿Quién sabe del Canal 9?', done: 'Completada' } },
  sq_record: { title: 'El récord de R.V.', steps: { coin: 'Consigue una moneda para jugar a COMET RUN', play: 'Juega a COMET RUN en el videoclub', done: 'Completada' } },
};

// ---------------------------------------------------------------- charlas ambientales
export const CHATTER_BASE = {
  day: [
    ['¿Has visto el cometa?', 'Anoche. Parecía más cerca que en las fotos.'],
    ['Dicen que el embalse está más bajo que nunca.', 'Mi primo dice que ya asoma el campanario de la iglesia vieja.'],
    ['¿Vas a ir a la Feria del Cometa?', 'Si no llueve… y si me dejan salir del trabajo.'],
    ['Por fin van a tirar Fairhaven.', 'Ya era hora. Ese sitio me pone los pelos de punta.'],
    ['Mi tele hace cosas raras de madrugada.', '¿La tuya también? Será la antena.'],
    ['Gus está vendiendo linternas como churros.', 'Será por el cometa. La gente está muy rara esta semana.'],
    ['¿Te has enterado de lo del perro de los Miller?', 'Max… Pobre bicho. Tres días ya.'],
  ],
  rain: [['¡Qué manera de llover!', 'Con la sequía que llevamos, bendita sea.'], ['¿Tienes paraguas?', 'Tengo un periódico. Que es casi lo mismo.']],
  night: [['Se está haciendo tarde.', 'Sí. Estas calles dan mal rollo de noche.'], ['¿Has oído eso?', '¿El qué? … No me asustes.']],
  kids: [['¡Te he machacado otra vez!', '¡El joystick estaba roto! ¡Revancha!'], ['¿Quién será R.V.?', 'Un adulto. O un fantasma. O un adulto fantasma.']],
};
export const CHATTER = Object.fromEntries(Object.keys(CHATTER_BASE).map(k => [k, [...CHATTER_BASE[k], ...(CHARLA_PAREJAS[k] || [])]]));
export const GREET = {
  ...Object.fromEntries(Object.entries(TRABAJO).map(([k, v]) => [k, v.saludo])),
  dot: '¡Hola, cariño!', hank: 'Buenas tardes, chaval.', edna: 'Hola, cielo.', gus: '¡Eh, chico nuevo!', kevin: '¡Eh! ¿Juegas a COMET RUN?', danny: 'Hola…', carla: '…', whit: '…', ray: '¡Jason!',
};
export const PED_GREET = ['Buenas.', 'Hola, chico.', '¿Qué tal?', 'Bonita tarde.', '(silba una canción de la radio)', 'Perdona.', 'Uf, qué prisa llevo.',
  // cosas sin sentido
  'Las palomas trabajan para alguien. No digo más.', '¿Has visto mi otro calcetín? Se ha ido sin despedirse.', 'Hoy huele a martes.',
  'Mi pez se llama Kevin. Tu Kevin no. Otro Kevin.', 'Los patos no tienen rodillas. Piénsalo.', 'Si me buscas, estoy aquí.',
  'He soñado que era una tostadora. Muy realista.', 'Ojo con el bordillo: muerde.', 'Llevo tres días sin parpadear. Bueno, dos.',
  // memes
  'Esto está bien. Todo está bien. (no está bien)', 'Ay, madre. Ya empezamos otra vez.', 'Se viene, se viene…',
  'Es que no sé, Rick… parece falso.', 'Y yo con estos pelos.', 'Nadie: … Absolutamente nadie: … Yo: ¡hola!',
  '¿Qué? ¿Qué? ¿QUÉÉÉ?', 'Shhh. Es secreto. No hay secreto.', 'Hmm. Sospechoso. Muy sospechoso.'];
// Tipo de peatón según su hoja: niño, mayor o adulto; de noche y con lluvia, frases propias a veces
export function pedKind(g, n) {
  const sh = n.def.sheet || '';
  if (g.weather && g.weather.raining && Math.random() < 0.5) return 'lluvia';
  if (g.env && g.env.night > 0.6 && Math.random() < 0.5) return 'noche';
  if (sh.startsWith('nin')) return 'nino';
  if (['hombre3', 'abuelo2', 'abuela'].includes(sh)) return 'mayor';
  return 'adulto';
}
export const PED_TALK = [
  '¿Eres nuevo? Bienvenido a Ashford Falls. No hay mucho que hacer, pero el pastel de Dot compensa.', 'Perdona, tengo prisa.',
  'Dicen que el sábado habrá telescopios en el museo. Mi hijo no habla de otra cosa.', 'Esta semana duermo fatal. Sueño con agua. Con mucha agua.',
  '¿Has visto la antena de la colina? Mi abuela dice que vuelve a funcionar. Mi abuela dice muchas cosas.',
  'He comprado un walkman. Ahora camino con banda sonora. Soy el protagonista. Tú eres un extra.',
  'Si las palomas pudieran votar, ganarían. Son muchísimas.', 'No me mires así. Bueno, sí. Mírame así. Me gusta.',
  'Mi cuñado dice que el cometa es un ovni. Mi cuñado también dice que la sopa es una bebida.',
  '¿Sabes qué es lo peor de los lunes? Que vuelven. SIEMPRE vuelven.', 'Esto es fino. Todo es fino. Muy fino.',
  'Una vez gané a un ganso a mirarnos fijamente. Me sigue odiando.', 'Ayer vi un perro conduciendo. Bueno, iba en el asiento del copiloto. Pero con actitud.',
  '¿Tú también oyes un zumbido en la cabina de teléfono? No, ¿verdad? Vale. Vale, vale.', 'Mi horóscopo dice que hoy conoceré a alguien importante. ¿Eres importante? No. Vale.'];

// ---------------------------------------------------------------- diálogos con NPC
export const TALK = {
  async ray(g, n) {
    const q = g.q, R = (t, o) => g.say('ray', t, o), J = (t, o) => g.say('jason', t, o);
    if (q.active('hablarRay')) {
      await R('¡Mira quién ha llegado! El nuevo empleado del mes. Bueno… el único empleado.');
      const c = await g.ask('jason', '…', ['¿Cuánto me vas a pagar?', 'Gracias por el trabajo, tío Ray.', '¿Esto es un videoclub o un museo?']);
      if (c === 0) await R('Tres pavos la hora y todas las palomitas rancias que puedas comer. Trato de familia.');
      if (c === 1) { await R('Nada de gracias. Tu madre necesita un respiro, y tú algo que hacer que no sea meterte en líos.'); g.rel('ray', 1); }
      if (c === 2) { await R('Oye, oye. Rewind Video tiene la mejor sección de terror del condado. Un respeto.'); g.rel('ray', 1); }
      await R('Primera tarea: el buzón de devoluciones está a reventar. Cada cinta, a su sección. Las etiquetas están encima de las estanterías.');
      await R("Y luego te acercas a Dot's y me traes la cena. Ya está pagada. Hamburguesa doble, sin pepinillos. SIN pepinillos, Jason.");
      q.done('hablarRay'); q.activate('cintas'); q.activate('cena');
      return;
    }
    if (q.active('entregar') && g.has('cena')) {
      g.take('cena');
      await R('¡Mi héroe! Dime que no lleva pepinillos.');
      const c = await g.ask('jason', '…', ['Sin pepinillos.', 'Puede que me haya comido un par de patatas por el camino.']);
      if (c === 1) await R('Un peaje razonable. Te lo descuento del sueldo. Es broma. Más o menos.');
      else await R('Eres un buen chico, Jason. No se lo digas a nadie, que tengo una reputación.');
      if (!g.st.flags.adelanto) { g.st.flags.adelanto = true; await R('Toma, un adelanto del sueldo. Tres pavos. Para que veas que aquí se paga.'); g.addMoney(300, 'Adelanto de Ray'); }
      q.done('entregar'); g.checkCierre();
      return;
    }
    if (q.active('cierre')) {
      const c = await g.ask('ray', g.clock.hourAbs < 21.8 ? '¿Qué pasa, chaval? Aún queda un rato para cerrar.' : 'Son casi las diez. ¿Cerramos?', ['Vamos a cerrar.', 'Todavía no.', '¿Qué sabes del Canal 9?']);
      if (c === 1) { await R('Pues date una vuelta. Conoce el barrio. Y no te acerques a Fairhaven.'); return; }
      if (c === 2) { await R('¿El Canal 9? Eso cerró antes de que yo tuviera tu edad. Tu madre lo veía de pequeña, creo.'); await R('…Mira, hay cosas de este pueblo que es mejor dejar donde están. Venga, a trabajar.'); g.st.flags.askedRay9 = true; return; }
      if (g.clock.hourAbs < 21.8) await R('¿Ya? Bueno, a estas horas no viene ni el Tato. Vamos allá.');
      if (!g.st.flags.paga1) { g.st.flags.paga1 = true; await R('Y toma: el resto del sueldo. Seis horas a tres pavos, menos el adelanto. No te lo gastes todo en Dot\'s.'); g.addMoney(g.st.flags.adelanto ? 1500 : 1800, 'Sueldo de Rewind Video'); }
      await g.closingScene();
      return;
    }
    if (q.active('cintas') || q.active('cena')) {
      const lines = [];
      if (q.active('cintas')) lines.push('Las cintas, Jason. Terror con terror, comedia con comedia. No es física cuántica.');
      if (q.active('cena')) lines.push("Mi cena no va a venir andando desde Dot's. Bueno, ojalá.");
      await R(pick(lines)); return;
    }
    await R(pick(['¿Sabías que el 90% de la gente no rebobina? Es una epidemia.', 'Si alguien pregunta por "Cosmic Cop 3", aún no ha salido. Lo preguntan cada día.', 'Este fin de semana, todo el pueblo estará en la Feria del Cometa. Cerraremos pronto.']));
  },
  async dot(g, n) {
    const D = t => g.say('dot', t), q = g.q;
    if (q.active('cena') && !g.has('cena')) {
      if (!g.mem('dot').talks) await D('Tú debes de ser el sobrino de Ray. Tienes su misma cara de no haber dormido.');
      await D('Vienes a por su cena, ¿a que sí? Aquí tienes: doble, sin pepinillos. Dile a tu tío que me debe dos semanas de cafés.');
      g.give('cena'); q.done('cena'); q.activate('entregar');
      return;
    }
    if (await comprarOHablar(g, 'dot')) return;
    if (g.weather.raining) return D('Menuda nochecita. Hacía años que no llovía así en abril. Con el embalse seco, se agradece… pero da mal rollo.');
    if (g.clock.hourAbs > 20) return D('Si ves a alguien raro por la calle esta noche, entras aquí, ¿me oyes? Dot siempre tiene café y una sartén a mano.');
    await D(pick(['¿Qué te pongo, cariño? Ah, que estás trabajando. Ray, explotador.', 'Las tortitas de los jueves son las mejores del condado. No lo digo yo, lo dice todo el mundo. Bueno, lo digo yo.', 'Tu tío era un trasto a tu edad. Siempre metido en Fairhaven con su pandilla.']));
  },
  async hank(g, n) {
    const H = t => g.say('hank', t);
    if (!g.mem('hank').talks) {
      await H('Buenas tardes, chaval. Tú no eres de por aquí, ¿verdad?');
      const c = await g.ask('jason', '…', ['Acabo de mudarme. Soy el sobrino de Ray Dalton.', '¿Pasa algo, agente?']);
      if (c === 1) await H('Aún no. Y me gustaría que siguiera así.');
      await H('Agente Mercer. Si ves algo raro, me avisas. Y por raro me refiero a críos colándose en Fairhaven. Lo van a demoler y no quiero héroes.');
      return;
    }
    if (g.clock.hourAbs > 21) return H('Vete a casa, chaval. Con esta lluvia no se ve ni a un palmo.');
    await H(pick(['Tres llamadas esta semana por "luces en el embalse". Seguro que son críos con linternas.', 'Si encuentras a un labrador color miel, se llama Max. Los Miller están desesperados.', 'Circula. Y nada de bici por la acera.']));
  },
  async edna(g, n) {
    const E = t => g.say('edna', t);
    if (!g.mem('edna').talks) {
      await E('Ah, tú debes de ser el chico nuevo. El sobrino de Raymond. Tienes los ojos de tu madre.');
      await g.say('jason', '¿Conoce a mi madre?');
      await E('En Ashford Falls todo el mundo se conocía, cielo. Antes.');
    }
    const c = await g.ask('jason', '…', ['¿Antes de qué?', '¿Ha visto el cometa?', 'Tengo que irme.']);
    if (c === 0) {
      await E('Antes de Fairhaven. El parque de atracciones. En el verano del 79, siete niños entraron en El Túnel y no salieron.');
      await E('Aún quedan carteles por ahí, si te fijas. Los padres nunca dejaron de pegarlos.');
      if (!g.sideStep('sq_cometa')) g.side('sq_cometa', 'poster');
    } else if (c === 1) {
      await E('Esta noche se verá mejor, si las nubes lo permiten. Mi madre lo vio en 1910, ¿sabes? Decía que aquella primavera el pueblo… cambió.');
      await E('Que todos los niños soñaban lo mismo. Tonterías de vieja, ¿verdad?');
    } else await E('Ve con cuidado, cielo. Y no te quedes en la calle cuando oscurezca.');
  },
  async gus(g, n) {
    const G = t => g.say('gus', t);
    if (!g.mem('gus').talks) await G('¿Tú eres el sobrino de Ray? Bienvenido. Si necesitas clavos, pintura o linternas, aquí estoy hasta las siete. Las linternas vuelan esta semana, no sé qué le pasa a la gente.'); // y luego ya se puede comprar
    if (await comprarOHablar(g, 'gus')) return;
    await G(pick(['Mi abuelo decía que cuando pasa el cometa los animales se ponen nerviosos. Mi perra lleva tres días aullando a la colina.', 'Pilas, velas, linternas. Hoy he vendido más que en todo marzo. Ni que fuera a acabarse el mundo.', '¿Ves esa antena en la colina? De pequeño veía el Canal 9 todas las tardes. Luego, un día, nada.']));
  },
  async kevin(g, n) {
    const K = t => g.say('kevin', t);
    if (await kevinLlave(g, n)) return; // dentro del arcade: la llave del sótano
    await K('¿Juegas a COMET RUN? Alguien con las iniciales R.V. tiene el récord en TODAS las máquinas del pueblo. Hasta en la del videoclub.');
    await g.say('danny', 'Dicen que es una chica. Dicen que juega sin mirar la pantalla.');
    if (!g.sideStep('sq_record')) g.side('sq_record', g.has('moneda') ? 'play' : 'coin');
  },
  async danny(g, n) { return TALK.kevin(g, n); },
  async carla(g, n) {
    const C = t => g.say('carla', t);
    await C('¿Qué miras? …Ah, perdona. Llevo los cascos.');
    await C('Estoy escuchando la radio. Desde hace unos días, de madrugada, se cuela una emisora rara. Como un programa infantil antiguo.');
    await C('Una mujer que da las buenas noches y… dice nombres. Da muchísima grima. Seguro que es una broma de los de la universidad.');
    g.st.flags.heardRadio = true;
  },
  async whit(g, n) {
    const W = t => g.say('whit', t);
    if (!g.mem('whit').talks) {
      await W('…');
      await g.say('jason', '¿Señor? ¿Está bien?');
      await W('¿Ves esa luz roja en la colina, chico? La antena del Canal 9. Lleva apagada desde 1962.');
      await W('Esta semana ha vuelto a parpadear.');
    }
    const c = await g.ask('jason', '…', ['¿Qué era el Canal 9?', 'Me está asustando.']);
    if (c === 0) {
      await W('La televisión del pueblo. Yo era técnico allí. Una noche de abril emitimos algo que no estaba en la programación. A la mañana siguiente nos cerraron.');
      if (g.sideStep('sq_cometa') === 'canal9') {
        await W('¿Has visto el cartel? ¿"El Canal 9 lo sabía"? …Toma. Lo he guardado veinticuatro años. Quizá tú sepas qué hacer con esto.');
        g.addDoc('recorte62'); g.side('sq_cometa', 'done');
      }
    } else await W('Bien. El miedo es útil. Chico… esta noche no dejes ninguna tele encendida.');
  },
  async ped(g, n) { const k = pedKind(g, n); await g.say(n.id, pickFresh('pedtalk_' + k, CHARLAS[k])); },
  async marge(g, n) { if (await comprarOHablar(g, 'marge')) return; await g.say('marge', pickFresh('talk_marge', TRABAJO.marge.charla)); },
  async spike(g, n) { if (await comprarOHablar(g, 'spike')) return; await g.say('spike', pickFresh('talk_spike', TRABAJO.spike.charla)); },
  async pratt(g, n) { await g.say('pratt', pickFresh('talk_pratt', TRABAJO.pratt.charla)); },
  async lou(g, n) { if (await comprarOHablar(g, 'lou')) return; await g.say('lou', pickFresh('talk_lou', TRABAJO.lou.charla)); },
  async bud(g, n) { await g.say('bud', pickFresh('talk_bud', TRABAJO.bud.charla)); },
  async kowalski(g, n) { await g.say('kowalski', pickFresh('talk_kowalski', TRABAJO.kowalski.charla)); },
  async lucy(g, n) { await g.say('lucy', pickFresh('talk_lucy', TRABAJO.lucy.charla)); },
  async tommy(g, n) { await g.say('tommy', pickFresh('talk_tommy', TRABAJO.tommy.charla)); },
};

// ---------------------------------------------------------------- interacciones con el escenario
export const INTERACT = {
  async poster(g) {
    await g.say('jason', 'Un cartel viejo. El sol lo ha dejado casi blanco, pero alguien le ha puesto cinta adhesiva nueva hace poco.');
    await g.say('jason', '"¿HAS VISTO A ESTOS NIÑOS?"… Siete caras. Fairhaven, 1979. Hay algo escrito por detrás.');
    g.addDoc('fairhaven');
    const s = g.sideStep('sq_cometa'); if (!s || s === 'poster') g.side('sq_cometa', 'canal9');
  },
  async newsbox(g) { await g.say('jason', 'Veinticinco centavos por el periódico… La máquina está rota y se abre sola. Gracias, Ashford Falls.'); g.addDoc('courier'); },
  async board(g) { g.addDoc('feria'); await g.say('jason', 'La Feria del Cometa. El sábado. Telescopios y tarta de manzana. El plan perfecto si tuviera amigos aquí.'); },
  async mailbox(g) { await g.say('jason', 'Debería escribir a mis amigos de Portland. "Hola, sigo vivo. El pueblo es… tranquilo."'); },
  async phone(g) {
    if (g.st.phoneRinging) return g.answerPhone();
    await g.say('jason', g.has('moneda') ? 'No pienso gastar mi única moneda en una llamada.' : 'Un teléfono público. Sin monedas no hay llamadas.');
  },
  async trashArcade(g) {
    if (g.st.flags.trashA) return g.say('jason', 'Ya he rebuscado aquí. No pienso volver a meter la mano.');
    g.st.flags.trashA = true;
    await g.say('jason', 'Entre envoltorios de chicle y un vaso de refresco… ¡una moneda de 25 centavos! Y una pegatina del cometa.');
    g.give('moneda'); g.addSticker('st1');
    if (g.sideStep('sq_record') === 'coin') g.side('sq_record', 'play');
  },
  async trashDiner(g) { await g.say('jason', 'Restos de tortitas y un olor que me va a perseguir toda la noche.'); },
  async benchPark3(g) {
    if (g.inv.col.includes('st2')) return g.say('jason', 'Solo chicles pegados. Muchos chicles.');
    await g.say('jason', 'Alguien ha pegado una pegatina debajo del banco. "HALLEY \'86". Ahora es mía.'); g.addSticker('st2');
  },
  async rayCar(g) { await g.say('jason', 'La ranchera del tío Ray. Paneles de imitación madera y una pegatina: "REBOBINA, SÉ AMABLE".'); },
  async hwDoor(g) { await g.say('jason', g.clock.hourAbs < 19 ? 'La ferretería de Gus. Huele a aceite y a madera.' : 'Cerrado. "VOLVEMOS MAÑANA A LAS 8".'); },
  async dinerDoor(g) { await g.say('jason', g.clock.hourAbs < 23 ? 'Huele a café y a tortitas.' : 'Cerrado. Las sillas están encima de las mesas.'); },
  async arcadeDoor(g) { await g.say('jason', g.clock.hourAbs < 22 ? 'Galaxy Arcade. El ruido de las máquinas se oye desde la calle. Hoy no tengo tiempo… ni dinero.' : 'Cerrado. Dentro, las pantallas siguen encendidas en modo demostración.'); },
  async barrierL(g) { await g.say('jason', 'Calle cortada por obras. "DESVÍO POR ELM STREET". Hoy no hay escapatoria del turno.'); },
  async barrierR(g) { return INTERACT.barrierL(g); },
  async hydrant(g) { await g.say('jason', 'Una boca de incendios. Algún perro ya la ha bautizado.'); },
  async cinemaDoor(g) { await g.say('jason', g.clock.hourAbs > 11 ? 'El Rialto. Huele a palomitas rancias y a moqueta. "NOCHE ROJA" es para mayores de 13… técnicamente.' : 'Cerrado hasta la sesión de tarde.'); },
  async comicsDoor(g) { await g.say('jason', g.clock.hourAbs < 20 ? 'Kapow Comics. Hay un número 1 de "Cosmic Cop" en el escaparate. Cuesta más que mi bici.' : 'Cerrado. En el cristal pone: "NO, NO TENEMOS EL NÚMERO 13".'); },
  async postDoor(g) { await g.say('jason', g.clock.hourAbs < 17 ? 'La oficina de correos. Cola de tres abuelas y un señor con una caja que hace tic-tac.' : 'Cerrado. Abren a las 9.'); },
  async alley(g) { await g.goScene('callejon', 60, 9.8, 'N'); }, // callejón de detrás del cine
  async schoolRd(g) { await g.goScene('escuela', 26.5, 15.6, 'N'); }, // School Road → la escuela
  async plazaGate(g) { await g.goScene('plaza', 29.5, 15.6, 'N'); }, // arco de la plaza → Plaza del Condado
  async copCar(g) { await g.say('jason', 'El coche patrulla de Mercer. Hay un donut a medio comer en el salpicadero.'); },
  async phone2(g) { await g.say('jason', 'Otra cabina. Alguien ha escrito un número en la pared: 555-0333. Mejor no.'); },
  // ---- videoclub ----
  async returnbox(g) {
    if (g.q.active('cintas') && !g.st.flags.tapesTaken) {
      g.st.flags.tapesTaken = true; g.st.flags.tapesPlaced = 0;
      ['tape_terror', 'tape_comedia', 'tape_cifi'].forEach(t => g.give(t, true));
      g.audio.play('pickup'); g.ui.toast('Has cogido 3 cintas devueltas');
      await g.say('jason', 'Tres cintas: "La Noche del Espantapájaros", "Mi Abuela es Agente Secreto" y "Galaxia Perdida". Ninguna rebobinada, claro.');
      g.q.refresh();
      return;
    }
    await g.say('jason', 'El buzón de devoluciones está vacío. Por ahora.');
  },
  async shelf(g, it) {
    const genre = it.genre, label = { terror: 'TERROR', comedia: 'COMEDIA', accion: 'ACCIÓN', cifi: 'CIENCIA FICCIÓN', estrenos: 'ESTRENOS' }[genre];
    const tape = Object.keys(ITEMS).find(k => ITEMS[k].genre === genre && g.has(k));
    if (tape) {
      g.take(tape); g.audio.play('tape');
      g.st.flags.tapesPlaced = (g.st.flags.tapesPlaced || 0) + 1;
      g.ui.toast(`Cinta colocada en ${label} (${g.st.flags.tapesPlaced}/3)`);
      if (g.st.flags.tapesPlaced >= 3) { g.q.done('cintas'); g.checkCierre(); await g.say('jason', 'Listo. Todas en su sitio. Soy un profesional del alquiler.'); }
      else g.q.refresh();
      return;
    }
    const held = ['tape_terror', 'tape_comedia', 'tape_cifi'].filter(k => g.has(k));
    if (held.length) return g.say('jason', `Aquí no va ninguna de las que llevo. Esta sección es ${label}.`);
    const flavor = {
      terror: 'Al fondo de la sección de terror hay una cinta sin carátula. Rotulador negro: "NO REBOBINAR". Mejor no tocarla.',
      comedia: 'Comedias. La mitad de las carátulas son un tipo sorprendido mirando a cámara.',
      accion: 'Explosiones, músculos y gafas de sol. Todas las carátulas son iguales y quiero verlas todas.',
      cifi: '"Galaxia Perdida", "Invasores de Neptuno", "El Planeta Rojo Ataca"… El tío Ray tiene buen gusto.',
      estrenos: 'Estrenos. "Cosmic Cop II" está alquilada. Siempre está alquilada.',
    };
    await g.say('jason', flavor[genre]);
  },
  async arcadeVideo(g) {
    if (g.has('moneda')) {
      g.take('moneda'); g.audio.play('coin'); await wait(300); g.audio.play('arcade');
      await g.say(null, 'Jason juega a COMET RUN. Esquiva asteroides, rescata astronautas… y pierde las tres vidas en dos minutos.');
      await g.say(null, 'PUNTUACIÓN: 12.400 · RÉCORD: R.V. — 98.650');
      await g.say('jason', '¿Otra vez R.V.? ¿Quién es esta persona y por qué juega en un videoclub?');
      g.side('sq_record', 'done');
      return;
    }
    if (!g.sideStep('sq_record')) g.side('sq_record', 'coin');
    await g.say('jason', 'COMET RUN. "INSERTA MONEDA". El récord de la máquina: R.V. — 98.650 puntos.');
  },
  async tvCounter(g) { await g.say('jason', g.st.rayGone ? 'Solo nieve en la pantalla. Mejor así.' : 'Un anuncio de cereales con un astronauta. El tío Ray lo tiene sin sonido desde 1983.'); },
  async register(g) { if (!g.st.rayGone) await g.say('ray', '¡Esas manitas lejos de la caja!'); else await g.say('jason', 'Cerrada con llave. El tío Ray no es tonto.'); },
  async phoneCounter(g) { await g.say('jason', 'Un teléfono beige con cable en espiral. Hay un pósit pegado: "MAMÁ: 555-0143".'); },
  async switch(g) {
    if (!g.st.power) return g.say('jason', 'Clic. Clic. Nada. Se ha ido la luz en todo el edificio.');
    if (!g.st.rayGone) { await g.say('ray', '¡Eh! ¡Que hay clientes!… Bueno, no hay clientes. Pero deja la luz.'); return; }
    g.st.lightsOn = !g.st.lightsOn; g.audio.play('switch');
    if (!g.st.lightsOn && g.q.active('luces')) { g.q.done('luces'); await g.say('jason', 'Así está mejor. Más o menos. El neón le da a todo un aire de película.'); }
  },
  async calendar(g) { await g.say('jason', 'Abril de 1986. El tío Ray ha rodeado el sábado 5 en rojo: "FERIA COMETA". Y el 11: "¡¡MÁXIMO ACERCAMIENTO!!".'); },
  async notice(g) { g.addDoc('tablon'); await g.say('jason', 'El tablón de anuncios. Un perro perdido, clases de guitarra… y alguien que oye una emisora rara de madrugada.'); },
  async standee(g) { await g.say('jason', 'Un Cosmic Cop de cartón a tamaño real. Alguien le ha pintado un bigote. Probablemente el tío Ray.'); },
  async popcorn(g) { await g.say('jason', 'Palomitas de ayer. O de anteayer. Jason se come un puñado igualmente.'); },
  async boxSticker(g) {
    if (g.inv.col.includes('st3')) return g.say('jason', 'Cajas de cintas viejas. Huelen a sótano.');
    await g.say('jason', 'Debajo de las cajas hay una pegatina: "1910 · 1986 · ?". ¿Por qué hay una interrogación?'); g.addSticker('st3');
  },
  async sofa(g) {
    if (g.q.active('volver')) return g.endDay();
    if (g.q.active('que')) return g.say('jason', 'Ni de broma me duermo ahora. Ese teléfono no para de sonar ahí fuera. Primero, a la calle.');
    await g.say('jason', 'Un sofá con más muelles que relleno. Perfecto para una siesta… cuando termine.');
  },
  async vcr(g) {
    if (g.q.active('rebobinar')) {
      if (g.st.lightsOn) return g.say('jason', 'Primero debería apagar las luces de la tienda. El tío Ray paga la factura de la luz con lágrimas.');
      return g.event333();
    }
    if (g.st.flags.event333) return g.say('jason', 'No pienso volver a tocar ese vídeo. Ni esa tele.');
    await g.say('jason', 'Un vídeo viejo con el reloj parpadeando: 12:00. Nadie lo ha puesto en hora nunca.');
  },
};

// Guion de la emisión del Canal 9
export const BROADCAST = [
  'BUENAS NOCHES, NIÑOS DE ASHFORD FALLS.',
  'SOY LA SEÑORITA PIP… ¡Y ESTO ES LA HORA DEL SUEÑO!',
  'YA ES MUY TARDE. TODOS LOS NIÑOS BUENOS DEBERÍAN ESTAR DORMIDOS.',
  'PERO ANTES DE DORMIR… DIGAMOS UN NOMBRE.',
  '…TOMMY… BRIGGS.',
  'DULCES SUEÑOS, TOMMY.',
];

// Calle Mayor oeste
Object.assign(GREET, GREET_OESTE);
Object.assign(TALK, TALK_OESTE);
Object.assign(GREET, GREET_CALLES); Object.assign(TALK, TALK_CALLES); // vecinos de la Calle Mayor centro y del Arco
Object.assign(INTERACT, INTERACT_OESTE);
Object.assign(GREET, GREET_PLAZA); Object.assign(TALK, TALK_PLAZA); Object.assign(INTERACT, INTERACT_PLAZA); // Plaza del Condado
Object.assign(INTERACT, INTERACT_PLAZA_INT); // biblioteca y comisaría
Object.assign(GREET, GREET_INT2); Object.assign(TALK, TALK_INT2); Object.assign(INTERACT, INTERACT_INT2); // juzgado y escuela por dentro
Object.assign(GREET, GREET_ESCUELA); Object.assign(TALK, TALK_ESCUELA); Object.assign(INTERACT, INTERACT_ESCUELA); // Escuela
Object.assign(GREET, GREET_TRASERAS); Object.assign(TALK, TALK_TRASERAS); Object.assign(INTERACT, INTERACT_TRASERAS); // callejón y patios
// Elm Street
Object.assign(GREET, GREET_ELM); Object.assign(TALK, TALK_ELM); Object.assign(INTERACT, INTERACT_ELM);
Object.assign(GREET, GREET_FERIA); Object.assign(TALK, TALK_FERIA); Object.assign(INTERACT, INTERACT_FERIA); // museo y explanada de la Feria
Object.assign(INTERACT, INTERACT_ESTE); // Calle Mayor este (el Arco)
Object.assign(INTERACT, INTERACT_FAIRHAVEN); // Parque Fairhaven
Object.assign(INTERACT, INTERACT_COLINA, INTERACT_EMISORA); // Colina del Canal 9 (falda y emisora)
Object.assign(GREET, GREET_ARCADE); Object.assign(INTERACT, INTERACT_ARCADE, INTERACT_ARCADE_SOTANO, INTERACT_COLECTOR, INTERACT_CUADRO); Object.assign(ITEMS, ITEMS_ARCADE); TALK.kevinArc = TALK.kevin; TALK.dannyArc = TALK.kevin; // Galaxy Arcade
Object.assign(GREET, GREET_DINER); Object.assign(INTERACT, INTERACT_DINER); Object.assign(TALK, TALK_DINER); // Dot's Diner
Object.assign(GREET, GREET_TVSHOP); Object.assign(INTERACT, INTERACT_TVSHOP); Object.assign(TALK, TALK_TVSHOP); // ACE TV & Radio
Object.assign(GREET, GREET_PAWN); Object.assign(INTERACT, INTERACT_PAWN); Object.assign(TALK, TALK_PAWN); Object.assign(ITEMS, ITEMS_PAWN); // Pawn & Loan
Object.assign(GREET, GREET_SPILLWAY); Object.assign(INTERACT, INTERACT_SPILLWAY); Object.assign(TALK, TALK_SPILLWAY); Object.assign(ITEMS, ITEMS_SPILLWAY); // The Spillway
Object.assign(INTERACT, INTERACT_FERRETERIA); // Ferretería de Gus
// Interiores de la Calle Mayor centro (cine, cómics, correos)
import { DOCS_INT, GREET_INT, TALK_INT, INTERACT_INT } from './textos_interiores.js';
Object.assign(DOCS, DOCS_INT); Object.assign(GREET, GREET_INT); Object.assign(TALK, TALK_INT); Object.assign(INTERACT, INTERACT_INT);
// Casa de Jason (Elm Street nº 33)
import { ITEMS_CASA, DOCS_CASA, INTERACT_CASA } from './textos_casa.js';
Object.assign(ITEMS, ITEMS_CASA); Object.assign(DOCS, DOCS_CASA); Object.assign(INTERACT, INTERACT_CASA);
// Misiones secundarias de las salas (data/secundarias.js): los ganchos van antes de la charla normal de cada personaje
import { SIDE_SEC, ITEMS_SEC, DOCS_SEC, INTERACT_SEC, HOOKS } from './secundarias.js';
import { SIDE_TRAB, DOCS_TRAB, HOOKS_TRAB } from './trabajos.js'; // trabajillos con minijuego (correos, diner, ferretería)
import { SIDE_BILLAR, HOOKS_BILLAR } from './billar.js'; // billar con Clem (The Spillway)
Object.assign(SIDE, SIDE_SEC, SIDE_TRAB, SIDE_BILLAR); Object.assign(ITEMS, ITEMS_SEC); Object.assign(DOCS, DOCS_SEC, DOCS_TRAB); Object.assign(INTERACT, INTERACT_SEC);
// primero los trabajillos y por fuera los encargos: si Ace espera su válvula, Gus atiende eso antes de ofrecer el inventario
// tanda 2 (data/secundarias2.js): el rollo de Walt, la placa del museo, el sello del Registro y el banderín de 1971
import { SIDE_SEC2, ITEMS_SEC2, DOCS_SEC2, INTERACT_SEC2, HOOKS_SEC2, envolverSec2 } from './secundarias2.js';
Object.assign(SIDE, SIDE_SEC2); Object.assign(ITEMS, ITEMS_SEC2); Object.assign(DOCS, DOCS_SEC2); Object.assign(INTERACT, INTERACT_SEC2); envolverSec2(INTERACT);
for (const H of [HOOKS_TRAB, HOOKS_BILLAR, HOOKS, HOOKS_SEC2]) for (const [id, hook] of Object.entries(H)) { const orig = TALK[id]; TALK[id] = async (g, n) => { if (await hook(g, n)) return; if (orig) return orig(g, n); }; }

// Día 2 · mañana (data/dia2.js): misiones, nota de mamá, la señora Briggs y las huellas de Elm baja
import { QUESTS_D2, DOCS_D2, GREET_D2, TALK_D2, INTERACT_D2, neveraDia2 } from './dia2.js';
Object.assign(QUESTS, QUESTS_D2); Object.assign(DOCS, DOCS_D2); Object.assign(GREET, GREET_D2); Object.assign(TALK, TALK_D2); Object.assign(INTERACT, INTERACT_D2);
{ const orig = INTERACT.csNevera; INTERACT.csNevera = async (g, it) => (g.clock.day === 2 && !g.st.flags.d2Nota ? neveraDia2(g) : orig(g, it)); }

// Día 2 · bloque 1b (data/dia2b.js): la pandilla, sus habilidades y el fin del tramo 1
import { QUESTS_D2B, ITEMS_D2B, DOCS_D2B, kevinVentana, dannyGaraje, charlaPandilla, enPandilla } from './dia2b.js';
Object.assign(QUESTS, QUESTS_D2B); Object.assign(ITEMS, ITEMS_D2B); Object.assign(DOCS, DOCS_D2B);
export const TALK_PANDILLA = charlaPandilla;
{
  const v = INTERACT.ebVentana, gj = INTERACT.ebGaraje;
  INTERACT.ebVentana = async (g, it) => {
    if (enPandilla(g) && g.player.id === 'kevin') return kevinVentana(g);
    if (enPandilla(g) && g.q.active('d2_kevin')) return g.say(g.player.id, 'Trepar ahí es cosa de Kevin. (Mantén Q o LB para cambiar de personaje).');
    return v(g, it);
  };
  INTERACT.ebGaraje = async (g, it) => {
    if (enPandilla(g) && g.player.id === 'danny') return dannyGaraje(g);
    if (enPandilla(g) && (g.q.active('d2_danny') || g.q.active('d2_garaje'))) return g.say(g.player.id, 'Es la base de Danny: el candado solo se lo sabe él. (Mantén Q o LB para cambiar de personaje).');
    return gj(g, it);
  };
}

// Día 2 · tramo 2 (data/dia2c.js): Karen en casa, Whitaker y la emisora por fuera
import { QUESTS_D2C, DOCS_D2C, GREET_D2C, enTramo2, hablarKaren, whitTramo2, cablesTramo2, zumbidoTramo2, antenaTramo2 } from './dia2c.js';
Object.assign(QUESTS, QUESTS_D2C); Object.assign(DOCS, DOCS_D2C); Object.assign(GREET, GREET_D2C);
TALK.karen = async g => hablarKaren(g);
{
  const h = g => g.clock.hourAbs % 24;
  const envolver = (id, fn, cuando = () => true) => { const o = INTERACT[id]; INTERACT[id] = async (g, it) => (enTramo2(g) && cuando(g) ? fn(g, it) : o(g, it)); };
  envolver('whitDoor', whitTramo2, g => h(g) >= 7 && h(g) < 20);
  envolver('posteCables', cablesTramo2);
  envolver('transmisor', zumbidoTramo2);
  envolver('antenaBase', antenaTramo2);
}

// Día 2 · tramo 3 (data/dia2d.js): la pértiga, el cuarto de Tommy y la primera Estática
import { QUESTS_D2D, ITEMS_D2D, DOCS_D2D, INTERACT_D2D, enTramo3, cogerPalo, cogerGuantes, montarPertiga, briggsNoche, entrarCuarto, tuboEnTienda } from './dia2d.js';
import { STOCK } from './tiendas.js';
Object.assign(QUESTS, QUESTS_D2D); Object.assign(ITEMS, ITEMS_D2D); Object.assign(DOCS, DOCS_D2D); Object.assign(INTERACT, INTERACT_D2D);
// Sendero de la ladera y orilla del embalse (data/embalse.js): objetos y la verja de Elm baja
import { INTERACT_EMB, verjaAbierta, cruzarVerja } from './embalse.js';
Object.assign(INTERACT, INTERACT_EMB);
// Día 2 · tramo 4 (data/dia2e.js): la caza de Tommy sonámbulo y los finales de las 3:33
import { QUESTS_D2E, DOCS_D2E, seccionador } from './dia2e.js';
Object.assign(QUESTS, QUESTS_D2E); Object.assign(DOCS, DOCS_D2E); INTERACT.seccionador = seccionador;
{ const o = INTERACT.ebVerja; INTERACT.ebVerja = async (g, it) => (verjaAbierta(g) ? cruzarVerja(g) : o(g, it)); }
STOCK.gus.items.push(tuboEnTienda);
{
  const envolver = (id, fn, cuando) => { const o = INTERACT[id]; INTERACT[id] = async (g, it) => (enTramo3(g) && cuando(g) ? fn(g, it) : o(g, it)); };
  envolver('csArmario', cogerPalo, g => g.q.active('d3_pertiga') && !g.has('palo') && !g.has('pertiga'));
  envolver('csFregadero', cogerGuantes, g => g.q.active('d3_pertiga') && !g.has('guantes') && !g.has('pertiga'));
  envolver('ebGaraje', montarPertiga, g => g.q.active('d3_pertiga'));
  envolver('ebBriggs', entrarCuarto, g => g.q.active('d3_tommy'));
  const tb = TALK.briggs; TALK.briggs = async (g, n) => (enTramo3(g) && g.st.flags.d3BriggsLlama && !g.st.flags.d3BriggsFuera ? briggsNoche(g) : tb(g, n));
}

// Día 3 · Capítulo 2 (data/dia3.js): la mañana después, Mercer en casa, la cabina y la pandilla en la Feria
import { QUESTS_D3, DOCS_D3, GREET_D3, envolverDia3 } from './dia3.js';
Object.assign(QUESTS, QUESTS_D3); Object.assign(DOCS, DOCS_D3); Object.assign(GREET, GREET_D3);
envolverDia3(INTERACT, TALK); // va al final: sus envoltorios mandan el sábado

// Día 3 · tramo 2 (data/dia3b.js): la Feria del Cometa, de 12:00 a 18:00
import { QUESTS_D3B, DOCS_D3B, ITEMS_D3B, envolverDia3b } from './dia3b.js';
Object.assign(QUESTS, QUESTS_D3B); Object.assign(DOCS, DOCS_D3B); Object.assign(ITEMS, ITEMS_D3B);
envolverDia3b(INTERACT, TALK); // después de envolverDia3: manda en la Feria del sábado
import { QUESTS_D3C, DOCS_D3C, envolverDia3c } from './dia3c.js';
Object.assign(QUESTS, QUESTS_D3C); Object.assign(DOCS, DOCS_D3C);
envolverDia3c(INTERACT); // Día 3 · tramo 3 (R.V.) y COMET RUN jugable
import { QUESTS_D3D, DOCS_D3D, envolverDia3d } from './dia3d.js';
Object.assign(QUESTS, QUESTS_D3D); Object.assign(DOCS, DOCS_D3D);
envolverDia3d(INTERACT); // Día 3 · tramo 4: Fairhaven de noche y El Túnel por dentro
