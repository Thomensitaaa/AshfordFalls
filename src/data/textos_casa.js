// ===== Casa de Jason (Elm Street nº 33): objetos, documentos e interacciones (se mezclan en story.js) =====
// Lo que se sabe de la familia (docs/PERSONAJES.md): mamá es Karen Dalton, 32 años, hermana mayor del tío Ray y viuda:
// papá murió hace poco y dejó deudas. Se fue del pueblo de joven y Jason creció en Portland. Han vuelto por el dinero… y porque
// algo la llamaba. En 1962, con 8 años, la nombró Pip (Canal 9, la Hora del Sueño) y no lo recuerda. Aquí es enfermera de noche.
import { pick } from '../util.js';

export const ITEMS_CASA = {
  linterna: { name: 'Linterna del sótano', desc: 'Metálica, pesada y con las pilas a medias. Parpadea si la agitas. Como todo en esta casa.' },
  chapa: { name: 'Chapa de Fairhaven', desc: '"YO SOBREVIVÍ A EL TÚNEL · FAIRHAVEN". Oxidada. Estaba en el fondo de un cubo, en tu sótano, en un agua que huele a lago.' },
};

export const DOCS_CASA = {
  notaMama: { title: 'Nota de mamá (en la nevera)', text: 'Cariño:\n\nTengo turno de noche (de 11 a 7). La cena está en la nevera: lasaña, 20 minutos en el horno, NO en la tostadora.\n\nSi llama papá, dile que le llamo el domingo.\nNo dejes la tele encendida cuando te acuestes. Ya sé que dices que se enciende sola. Desenchúfala.\n\nPórtate bien con el tío Ray.\nTe quiero (aunque no rebobines).\n\nMamá\n\nP. D.: El sótano NO es un sitio para jugar. Hay humedades.' },
  diario: { title: 'Diario de Jason (PRIVADO. SÍ, TÚ. NO LO LEAS.)', text: '28 de marzo\nMudanza. Seis horas de coche con mamá cantando las mismas cuatro canciones. Ashford Falls: un semáforo, un videoclub y un lago sin agua. Genial.\n\n30 de marzo\nLa casa cruje. Mamá dice que es la madera "asentándose". Lleva cuarenta años asentándose. Que se siente ya.\n\n1 de abril\nEl radiodespertador marca las 3:33. Lo he desenchufado. Sigue marcando las 3:33. No es una broma del día de los inocentes. He mirado el calendario.\n\n2 de abril\nHe soñado con agua otra vez. Yo andaba por una calle debajo del lago y la gente me saludaba como si llegara tarde. Había un campanario. Sonaba.\nMañana empiezo en el videoclub del tío Ray. Tres dólares la hora. Soy rico.\n\n(La última línea está escrita con otra letra, más redonda, como de niña:)\n"No rebobines".' },
  cartasMama: { title: 'Cartas del secreter de mamá', text: '— Del tío Ray (noviembre de 1985):\n"Karen: siento muchísimo lo de Tom. Vuelve. La casa de papá y mamá en Elm está vacía, no tendrás que pagar alquiler, y el hospital necesita gente para las noches. Ya sé que juraste no volver. Pero aquí tienes familia. Y un videoclub."\n\n— Del Hospital del Condado de Ashford (febrero de 1986):\n"…nos complace confirmar su incorporación al turno de noche de la planta 3 a partir del 1 de abril."\n\n— Una hoja de cuaderno con letra de niña, abril de 1962:\n"Esta noche la tele se ha encendido sola otra vez. Salía una señora muy simpática que se llama (tachado, tachado, tachado). Dice que soy su preferida y que me va a venir a buscar. Mamá ha desenchufado la tele y luego ha llorado en la cocina."\n\n— Una nota reciente, con la letra de mamá de ahora:\n"Desde que volvimos sueño con agua. Todas las noches. Alguien me llama por mi nombre desde abajo, y lo peor es que la voz me suena."' },
};

const J = (g, t) => g.say('jason', t);
// Recorre las frases en orden, una por visita (y vuelve a empezar)
const seq = (g, id, arr) => { const k = 'cs_' + id, n = g.st.flags[k] || 0; g.st.flags[k] = n + 1; return arr[n % arr.length]; };
const noche = g => g.env && g.env.night > 0.5;

export const INTERACT_CASA = {
  // ================================================================ SALÓN
  async csTele(g) {
    const h = g.clock.hour;
    if (h >= 3 && h < 4) { g.audio.play('static', { dur: 1.2, vol: 0.4 }); await J(g, 'En la pantalla solo pone 3:33. No es un programa. Es la hora. La tele me está diciendo la hora. Me voy a mi cuarto andando de espaldas.'); return; }
    const r = Math.random();
    if (r < 0.25) { g.audio.play('static', { dur: 1.0, vol: 0.35 }); await J(g, seq(g, 'teleNieve', ['Nieve. Le doy un golpe a la tele, como hace mamá. Ahora es nieve más fuerte.', 'Solo nieve. Si acercas la oreja, en el ruido se oye como un coro de niños contando. Vale, no acerques la oreja.', 'Nieve. Muevo la antena. Nieve con más estilo.'])); return; }
    if (r < 0.45) {
      g.audio.play('blip', { pitch: -200 });
      await J(g, seq(g, 'teleCuenta', ['Una cuenta atrás en blanco sobre negro: 10… 9… 8… Cambio de canal. En el 4 también. En el 2 también. Vuelvo al 9 y va por el 3.', 'Otra vez la cuenta atrás. Llega al 1 y sale una carta de ajuste con un búho. El búho me guiña un ojo. Los búhos no guiñan.', 'Cuenta atrás. Esta vez la apago antes de que llegue a cero. Se oye llegar a cero igualmente. Desde dentro.']));
      return;
    }
    await J(g, seq(g, 'teleProg', [
      'El Canal 9. No sale en la guía, pero aquí se ve mejor que ninguno. Ahora echan "Mañanas con el Capitán Nube": un señor con un traje de nube que da consejos de higiene.',
      '"…y recordad, niños: el agua es vuestra amiga. Bebed agua. Mucha agua. El agua os recuerda." Qué anuncio más raro para una marca de grifos.',
      'Un concurso donde la gente adivina el nivel del embalse. El presentador no parpadea. Nadie parpadea. El público aplaude a destiempo.',
      'El parte del tiempo: "Despejado, con probabilidad de cometa". La presentadora señala el mapa de Ashford Falls y donde debería estar el lago hay un pueblo dibujado.',
      'Dibujos animados de un pez que vende seguros. Esto, al menos, es normal para la tele.',
    ]));
  },
  async csSofa(g) { await J(g, seq(g, 'sofa', ['El sofá de cuadros marrones. Vino con la casa. Tiene un hundimiento con la forma exacta de un señor que no conocemos.', 'Meto la mano entre los cojines: una moneda de 1962, una horquilla y un caramelo de menta duro como una piedra. El sofá tiene más historia que yo.', 'La manta de ganchillo la hizo la abuela. Pica. Pica con amor, dice mamá.'])); },
  async csMesita(g) { await J(g, seq(g, 'mesita', ['Una guía de la tele con el Canal 9 rodeado con rotulador. Yo no lo he rodeado. Mamá dice que ella tampoco.', 'Palomitas del tío Ray, de las rancias del videoclub. Me las como igual. Es un acto de amor familiar.', 'El mando a distancia. Tiene un botón de "9" gastadísimo. Los demás están como nuevos.'])); },
  async csSillon(g) { await J(g, seq(g, 'sillon', ['El sillón reclinable. Si tiras de la palanca te lanza hacia atrás como un asiento eyectable. Mamá lo llama "el sillón del abuelo". El abuelo no lo ha visto nunca.', 'Me siento. Me reclino. Me hundo. Ya no vivo aquí, vivo en el sillón.'])); },
  async csArmario(g) {
    if (!g.st.flags.csArmarioVisto) { g.st.flags.csArmarioVisto = true; await J(g, 'El armario de debajo de la escalera. Dentro: la aspiradora, un paraguas roto, botas de agua… y una marca de lápiz en la pared con alturas.'); return J(g, '"KAREN 1960", "KAREN 1961", "KAREN 1962"… y luego nada hasta "RAY 1969". Mamá y el tío Ray se medían aquí de pequeños. Esta casa era de los abuelos. Nadie me lo había dicho.'); }
    await J(g, pick(['La aspiradora me mira desde la oscuridad. Tiene dos faros y una manguera que parece una trompa. Le cierro la puerta con educación.', 'Las marcas de altura acaban en 1962. Después, nada. Como si ese año hubieran dejado de crecer. O de medirse.']));
  },
  async csFotos(g) { await J(g, seq(g, 'fotos', ['Yo en primero, con un diente menos y un corte de pelo que debería ser delito.', 'Mamá y el tío Ray de críos, en la orilla del embalse. Detrás, en el agua, asoma una cosa puntiaguda. Mamá dice que es una boya. Las boyas no tienen campana.', 'Un punto de cruz: "HOME". Le falta el "SWEET". Alguien lo descosió. Con cuidado.'])); },
  async csTocadiscos(g) {
    g.audio.play('tape');
    await J(g, seq(g, 'disco', ['Los discos de mamá: música disco, un señor con bigote que canta a los camiones y un vinilo sin portada que pone "C9 — 1961" a boli.', 'Pongo uno. Suena una canción de amor de 1978. Mamá dice que con esta conoció a papá. Lo quito. Demasiada información.', 'El vinilo sin portada tiene una canción infantil al revés. Lo sé porque al derecho no suena a nada. Al revés dice "buenas noches".']));
  },
  async csVentana(g) { await J(g, noche(g) ? 'El jardín de atrás. Los abetos se mueven aunque no hay viento. Bueno, igual hay viento. Pero solo para ellos.' : 'El jardín de atrás: césped, abetos y una caseta que no me atrevo a abrir. En esta casa no me atrevo a abrir casi nada.'); },
  async csCajas(g) { await J(g, seq(g, 'cajas', ['"COSAS DE JASON (NO TOCAR)". La han tocado. Alguien ha sacado mis cómics de "Cosmic Cop" y los ha vuelto a meter por orden. Yo nunca los tengo por orden.', '"FRÁGIL". Dentro, la vajilla buena. La que solo usamos cuando viene alguien. Nunca viene nadie.', '"LIBROS". Los libros de enfermería de mamá. Uno tiene una esquina doblada en el capítulo "Hipotermia por inmersión". Para leer en la cama, supongo.'])); },
  async csTelefono(g) {
    await J(g, seq(g, 'telefono', [
      'El teléfono de pared con el cable más largo del mundo. Llega hasta la cocina, el salón y, si tiras fuerte, hasta el porche. Mamá habla con el tío Ray paseando por toda la casa.',
      'Hay una pegatina con números: "HOSPITAL — PLANTA 3: 555-0143". "RAY (TIENDA)". "RAY (CASA, NO DESPUÉS DE LAS 11)".',
      'Descuelgo. Tono. Cuelgo. Descuelgo otra vez: no hay tono, se oye agua. Cuelgo muy despacio.',
      'Papá ya no llama. Algunas noches el teléfono suena una sola vez y se calla. Sé que no es él. Lo cojo igual.',
    ]));
  },
  async csLampara(g) { await J(g, 'La lámpara de pie. La pantalla tiene una quemadura con forma de cometa. Mamá dice que fue un cigarro de papá. Yo digo que es una señal. Mamá dice que me vaya a dormir.'); },
  async csPerchero(g) { await J(g, seq(g, 'perchero', ['El abrigo azul de mamá. En el bolsillo: caramelos de menta, una tirita y una pulsera de hospital sin nombre.', 'Un paraguas para un pueblo donde no llueve desde hace meses. Mamá es optimista.'])); },
  // ================================================================ COCINA
  async csCocina(g) { await J(g, seq(g, 'cocina', ['La cocina eléctrica. Los fogones tardan diez minutos en calentarse y tres horas en enfriarse. El reloj marca la hora bien. Es el único de la casa.', 'La tetera roja. Pita como un tren. Una vez pitó sola, sin fuego. Mamá dijo "presión residual". Mamá tiene una explicación para todo.'])); },
  async csTostadora(g) { await J(g, seq(g, 'tostadora', ['La tostadora. Me veo reflejado en ella, con la cara deformada. Mejora bastante.', 'Dentro hay un trozo de pan quemado con forma de… nada. Es pan quemado. No todo es una señal, Jason.'])); },
  async csFregadero(g) {
    g.audio.play('gota', { vol: 0.06 });
    if (!g.st.flags.csGrifo) { g.st.flags.csGrifo = true; await J(g, 'El grifo gotea. Lo cierro a tope. Sigue goteando. Una gota cada… cuento… tres segundos y pico. Tres coma tres tres, probablemente.'); return J(g, 'El agua sale turbia y fría, y huele a lago. Mamá dice que es "el agua del pueblo". El pueblo debería ir al médico.'); }
    await J(g, pick(['Plic. Plic. Plic. Voy a soñar con este grifo.', 'Pongo un vaso debajo. Mañana estará lleno de agua verdosa. Lo sé porque lo hice ayer.', 'Los platos de anoche. Mamá trabaja de noche y yo friego de día. Somos un equipo. Un equipo que no se ve nunca.']));
  },
  async csRadio(g) { await J(g, seq(g, 'radio', ['La radio de la cocina. "…KAFR, la voz de Ashford Falls. El nivel del embalse sigue bajando y ya asoma el tejado de la iglesia vieja. Y ahora, ¡los Hermanos Brisa!" La apago. Sé cómo acaba.', 'Muevo el dial entre emisoras y en un hueco de silencio una voz de mujer dice "buenas noches, niños". A las cuatro de la tarde.', 'Mamá la deja puesta para que la casa "no se oiga". No he preguntado qué se oye cuando está apagada.'])); },
  async csNevera(g) {
    if (!g.st.flags.csNota) {
      g.st.flags.csNota = true;
      await J(g, 'En la nevera, sujeta con un imán de una pizza, la nota de mamá.');
      g.addDoc('notaMama');
      return J(g, '"Desenchúfala". Ya lo hice, mamá. Dos veces. La tele no necesita enchufe para tener ganas.');
    }
    await J(g, seq(g, 'nevera', ['Lasaña, leche, un tarro de pepinillos (escondido del tío Ray) y una jarra de agua del grifo con algo flotando. No me la bebo.', 'Los imanes: una fresa, la letra J, el cometa Halley sonriendo y uno de "Ashford Falls County Hospital — salvamos vidas de noche".', 'Hay un dibujo mío de cuando tenía seis años: la casa, mamá, yo y un lago azul enorme. Lo dibujé en Portland. Nunca había visto este lago.']));
  },
  async csCalendario(g) { await J(g, 'El calendario del hospital. Mamá marca sus turnos en rojo: casi todas las noches. El viernes 11 tiene un cometa dibujado y "LIBRE (¡POR FIN!)".'); },
  async csBasura(g) { await J(g, pick(['La basura. Cajas de pizza congelada. Somos una familia que cocina con el congelador.', 'Hay un sobre del ayuntamiento roto en pedacitos. Leo "…inspección del sótano…" y "…filtraciones…". Mamá lo ha roto con mucha rabia. O con mucho miedo.'])); },
  async csMesaCocina(g) { await J(g, seq(g, 'mesaCocina', ['La cena, tapada con papel de aluminio. Mamá me la deja siempre aunque llegue a las tantas. Me la como fría. Fría está mejor. No se lo digáis.', 'El periódico de hoy, abierto por la página del embalse. Mamá ha subrayado "restos del antiguo pueblo" y ha escrito al margen: "no".', 'Su taza de café, todavía templada. "LA MEJOR ENFERMERA DEL MUNDO". Se la regalé yo. La compré en una gasolinera. Es verdad igualmente.'])); },

  // ================================================================ PASILLO
  async cpFotos(g) { await J(g, seq(g, 'fotosCole', ['Las fotos del cole, de primero a séptimo. En todas tengo los ojos cerrados. En todas. Es un talento.', 'En la de tercero, detrás de mí, en la ventana de la clase, hay una cara pegada al cristal. Era un segundo piso.'])); },
  async cpBano(g) { await J(g, seq(g, 'bano', ['El baño. Las tuberías hacen "glu-glu" cuando nadie tira de la cadena. Mamá lo llama "aire en las cañerías". Yo lo llamo "no pienso ducharme de noche".', 'La bañera tiene un cerco verde que no se va con nada. He probado con lejía, con estropajo y con palabrotas.', 'Llamo por si acaso. Nadie contesta. Bien. Perfecto. Así me gusta.'])); },
  async cpCesto(g) { await J(g, 'El cesto de la ropa sucia. Un calcetín intenta escapar. Lo entiendo.'); },
  async cpConsola(g) { await J(g, seq(g, 'consola', ['La guía telefónica de Ashford Falls. Pesa como un ladrillo. Hay un número subrayado en la página de la emisora: "CANAL 9 — 555-0909 (DESCONECTADO)".', 'El cuenco de las llaves. Las de casa, las del coche de mamá y una llave vieja de hierro sin etiqueta. Mamá dice que no sabe de qué es. Lo dice muy rápido.'])); },
  async cpBaranda(g) { await J(g, 'La barandilla. De pequeño mamá bajaba por aquí deslizándose, según el tío Ray. Lo pruebo. La barandilla cruje: "ni se te ocurra".'); },

  // ================================================================ HABITACIÓN DE JASON
  async crCamaJ(g) {
    if (g.st.flags.dayOver) return J(g, 'Mi cama. Después del día de hoy, podría dormir una semana. Si consigo cerrar los ojos.');
    await J(g, seq(g, 'camaJ', ['Mi cama. El edredón de planetas me lo regaló papá cuando tenía ocho años. Es infantil. No pienso cambiarlo nunca.', 'Me tumbo un segundo. El techo tiene una mancha de humedad con forma de lago. Con su campanario y todo.', 'Debajo de la cama: un monstruo de polvo, un calcetín y la caja de mis cosas secretas. El monstruo de polvo vigila la caja.']));
  },
  async crDiario(g) {
    if (!g.st.flags.crDiario) { g.st.flags.crDiario = true; await J(g, 'Debajo del colchón: mi diario. El mejor escondite del mundo, porque nadie busca debajo de un colchón. Nunca. En ninguna película.'); g.addDoc('diario'); return J(g, '…Un momento. Esa última línea no la he escrito yo.'); }
    await J(g, pick(['Mi diario. Lo releo y me doy un poco de vergüenza. Y un poco de miedo, por la última línea.', 'Escribo: "3 de abril. Primer día de trabajo." Y debajo, sin querer: "33". Lo tacho. Sigue leyéndose.']));
  },
  async crRadio(g) { await J(g, seq(g, 'radioJ', ['El radiodespertador marca las 3:33. Lleva así desde que lo enchufé. Lo desenchufo. Sigue marcando las 3:33.', 'Pongo la radio: estática y, debajo, alguien que tararea la canción del cometa que canta Becky. Lo apago. Sigue tarareando un segundo más.', 'Le he puesto una toalla encima para no verlo de noche. La toalla está empapada. No he mojado la toalla.'])); },
  async crWalkman(g) { await J(g, seq(g, 'walkman', ['Mi walkman amarillo, "a prueba de agua". Lo compré por eso. Nunca se sabe en este pueblo.', 'Las cintas: mis grabaciones de la radio de Portland (con el locutor hablando encima de todas las canciones), "NEON TIDE — EN DIRECTO" y una sin etiqueta que no recuerdo haber grabado.', 'Pongo la cinta sin etiqueta. Treinta segundos de agua corriendo y luego una niña que dice "uno, dos…" y se calla. Le doy la vuelta. Por la cara B, lo mismo, pero hacia atrás.'])); },
  async crArmarioJ(g) { await J(g, seq(g, 'armarioJ', ['Mi armario: tres camisetas, dos vaqueros, el traje de la boda de la tía Carol y un disfraz de astronauta para la Feria del Cometa que juro que no voy a ponerme.', 'Al fondo, detrás de las cajas, alguien rayó la madera hace mucho: "R.V. ESTUVO AQUÍ". ¿R.V.? ¿El del récord de COMET RUN?'])); },
  async crPosters(g) { await J(g, seq(g, 'posters', ['"NEON TIDE": el mejor grupo del mundo según yo y tres chavales de Portland. Su disco suena a piscina iluminada por la noche.', 'Cosmic Cop. "La ley llega desde las estrellas". La segunda parte está siempre alquilada en el videoclub. Trabajo allí. Sigue alquilada.', 'El póster del Halley: "1910 · 1986". Abajo, alguien ha añadido a boli "· 1962". No fui yo. El póster era nuevo.'])); },
  async crVentanaJ(g) {
    if (noche(g)) await J(g, seq(g, 'ventanaJN', ['Elm Street de noche. La farola, las casas, y arriba, el cometa: una pincelada borrosa. Si lo miras fijo parece que se acerca.', 'En la casa vacía del 39 hay luz en el piso de arriba. Una silueta en la ventana. Me está mirando. Bajo la persiana. Muy normal todo.', 'Toby ladra a la alcantarilla. Luego se calla de golpe. Eso es peor.']));
    else await J(g, seq(g, 'ventanaJD', ['Elm Street de día: el señor Dempsey regando, la señora Abernathy colocando sus flamencos. Un barrio de postal. De postal antigua y un poco rara.', 'Desde aquí veo mi bici en el jardín. Y al lado, en el césped, huellas mojadas que van hasta la alcantarilla. Pies descalzos. Pequeños.']));
  },
  async crCorcho(g) { await J(g, seq(g, 'corcho', ['Fotos de mis amigos de Portland. Dijeron que escribirían. Llevan dos semanas "escribiendo".', 'Mi mapa del cielo hecho a mano con la trayectoria del Halley. El 11 de abril, máximo acercamiento. El mismo día que mamá tiene libre. Pienso verlo desde el tejado.', 'El banderín de "GO PDX". En este pueblo nadie sabe lo que es PDX. Ventaja: puedo decir que es un grupo de rock.'])); },
  async crConsola(g) {
    g.audio.play('arcade');
    await J(g, seq(g, 'pulsar', ['La PULSAR, la consola que me regaló papá para que "no me aburriera en el pueblo nuevo". Con un solo juego: "ASTRO MINER". Lo he terminado once veces.', 'Pongo "ASTRO MINER". En la tabla de récords, el primero es R.V. con 98.650. ESTA CONSOLA ES MÍA. NADIE MÁS HA JUGADO.', 'Juego una partida. Al perder, en vez de "GAME OVER" pone "VUELVE A LAS 3:33". Apago. Enciendo. "GAME OVER". Vale. Me lo he imaginado.']));
  },
  async crEscritorioJ(g) { await J(g, seq(g, 'escritorioJ', ['Los deberes de Mates: ecuaciones. "Si un tren sale de Ashford Falls a las 3:33…". En serio, ¿quién escribe estos problemas?', 'La maqueta del cohete. Le falta pegar la aleta izquierda desde 1984. La aleta y yo tenemos un acuerdo.', 'El flexo. Si lo enciendes, la bombilla zumba en la misma nota que el radiodespertador. Están compinchados.'])); },
  async crEstante(g) { await J(g, seq(g, 'estante', ['Mis cómics, mis cintas y el trofeo de béisbol infantil "AL ESFUERZO". El esfuerzo fue de mamá, que me llevaba.', 'La lámpara de lava. Las burbujas suben y bajan. Esta noche han formado un 3. Luego otro. Luego otro.', 'La maqueta del cometa que hice para clase de Ciencias. Saqué un notable. La cola es de algodón. El profesor dijo que "el algodón no es un material espacial". Lo es ahora.'])); },
  async crCajasJ(g) { await J(g, seq(g, 'cajasJ', ['"JASON 2 DE 5". No pienso abrirla. Si la abro, me he mudado de verdad.', '"CÓMICS". Los buenos. Los que no se prestan ni al tío Ray. Sobre todo al tío Ray.'])); },
  async crPufJ(g) { await J(g, pick(['El puf. Me dejo caer: "pffff". Hace el mismo ruido que yo los lunes.', 'Desde el puf se ve la puerta del armario. Entreabierta. La había cerrado. El puf y yo no nos movemos.'])); },
  async crRopaJ(g) { await J(g, pick(['El montón de ropa. Mamá lo llama "la montaña". Yo lo llamo "el armario de fácil acceso".', 'Mi pelota de baloncesto, desinflada. Como mi carrera de baloncesto.'])); },
  async crCajaAbierta(g) { await J(g, seq(g, 'cajaAbierta', ['"JASON 3 DE 5", a medio abrir: mi colección de chapas, el Walkie-talkie roto y un álbum de fotos de cuando era pequeño.', 'En el álbum hay una foto que no recuerdo: yo con tres o cuatro años, en brazos de mamá, delante de una noria. Detrás pone a boli: "Fairhaven, julio 79". Mamá nunca me dijo que hubiéramos ido.'])); },

  // ================================================================ HABITACIÓN DE MAMÁ
  async cmSecreter(g) {
    if (!g.st.flags.cmCartas) { g.st.flags.cmCartas = true; await J(g, 'El secreter de mamá. Un fajo de cartas atado con una cinta roja. Ya sé que no debería. Lo sé. Lo hago igual.'); g.addDoc('cartasMama'); return J(g, 'Mamá tenía ocho años. Y ahora sueña con agua. Y nunca me ha dicho nada. Vuelvo a atar la cinta exactamente igual. Doble nudo. Como ella.'); }
    await J(g, pick(['Las cartas, atadas otra vez. No pienso volver a leerlas. Ya me las sé de memoria.', 'Una factura de la luz, una postal vieja de papá ("¡Saludos desde la convención de seguros!"; me la quedo yo) y la lista de la compra: "leche, pan, sal gorda, MUCHA sal gorda".']));
  },
  async cmVentana(g) { await J(g, noche(g) ? 'Desde aquí se ve el jardín y, más allá de los abetos, un resplandor sobre el embalse. Como si debajo del agua hubiera farolas.' : 'El jardín de atrás y los abetos. Mamá ha colgado un visillo de encaje "para tener intimidad". Los abetos no son muy cotillas.'); },
  async cmMesilla(g) { await J(g, seq(g, 'mesillaM', ['La lámpara de mamá, un vaso de agua y una foto mía de bebé. Salgo con cara de señor enfadado. Mamá dice que nací así.', 'El vaso de agua tiene una película verde por encima. Lo puso ayer. El agua del grifo se pone verde en un día.'])); },
  async cmCama(g) { await J(g, seq(g, 'camaM', ['La cama de mamá, hecha a la perfección. Duerme de día con un antifaz y tapones. Si la despiertas antes de las tres, te conviertes en sopa.', 'La colcha la cosió la abuela con trozos de vestidos viejos. Mamá sabe de qué vestido es cada trozo. El azul era de la boda. Lo ha puesto a los pies.'])); },
  async cmHueco(g) { await J(g, 'Sobre la cama hay un rectángulo más claro en el papel pintado y un clavo. Aquí había un cuadro. Ya sé cuál. No lo voy a decir.'); },
  async cmFotos(g) { await J(g, seq(g, 'fotosM', ['Mamá el día de su graduación de enfermería, en Portland, con cofia y todo. Sonríe como si supiera algo.', 'Mamá de adolescente con el tío Ray de crío en la orilla del embalse, cuando bajó tanto como ahora. Detrás asoma el campanario de la iglesia vieja. Ray sujeta un cubo. Mamá no sonríe. Mira el agua.', 'Yo de bebé. Calvo, gordo, gritando. Mamá la tiene enmarcada en dorado. El amor es ciego.'])); },
  async cmMesilla2(g) { await J(g, seq(g, 'despertador', ['El despertador de campanas de mamá, puesto a las 15:00. Duerme de día y vive de noche. Somos como dos turnos de una fábrica.', 'Un libro de misterio, "Muerte en el ferry", con el marcapáginas en la página 33. Mamá dice que le gusta "ir despacio".'])); },
  async cmTocador(g) { await J(g, seq(g, 'tocador', ['El espejo del tocador. Tiene fotos metidas en el marco: mamá con sus compañeras del hospital, todas con ojeras. Parece el póster de una peli de zombis.', 'Perfumes, horquillas y crema de manos "para manos de enfermera". Me echo un poco. Ahora huelo a hospital con flores.', 'En el espejo, durante un segundo, me pareció que detrás de mí la cama estaba deshecha. Me giro. Está hecha. Me vuelvo a mirar. Hecha.'])); },
  async cmCajon(g) {
    if (!g.st.flags.cmCajon) { g.st.flags.cmCajon = true; await J(g, 'El cajón de abajo de la cómoda está cerrado con llave. Es el único de toda la casa que tiene cerradura.'); return J(g, 'Alrededor de la cerradura, la madera está hinchada y oscura, como si algo dentro estuviera mojado. Y huele a lago. Claro que huele a lago.'); }
    await J(g, pick(['Cerrado. Tiro un poco. Muy cerrado. Desde dentro se oye un "tic, tic, tic". Como un reloj. O como gotas.', 'Necesito la llave. Y una buena excusa por si mamá me pilla. Tengo una de las dos: ninguna.', 'Pego la oreja. Silencio. Luego, muy bajito, una musiquilla de caja de música. La del Canal 9.']));
  },
  async cmArmario(g) { await J(g, seq(g, 'armarioM', ['El armario de mamá: uniformes, la bata, tres vestidos que nunca se pone y un vestido de fiesta de los setenta con lentejuelas. Mamá fue joven. Qué fuerte.', 'Al fondo, en una percha, el uniforme viejo del hospital de aquí, el de 1979. Planchado. Con la placa todavía puesta.'])); },
  async cmUniforme(g) { await J(g, seq(g, 'uniforme', ['El uniforme de enfermera, listo para esta noche. La placa dice "K. DALTON · R. N. · PLANTA 3". El estetoscopio está frío. Siempre está frío.', 'Mamá dice que en el turno de noche "siempre pasa algo a las tres y media". No lo dice como un chiste. Lo dice mientras se ata los zuecos.'])); },
  async cmCaja1979(g) {
    if (!g.st.flags.cmCaja) { g.st.flags.cmCaja = true; return J(g, '"KAREN · 1962 · NO ABRIR", con la letra de la abuela. Precintada con cinta de embalar por todos los lados, como si dentro hubiera un animal. Mamá dice que no sabe qué hay dentro. Pero no la tira.'); }
    await J(g, 'La caja de 1962. La agito un poco: suena como papeles… y algo de cristal. No la abro. Todavía.');
  },

  // ================================================================ SÓTANO
  async coCalentador(g) { await J(g, seq(g, 'calentador', ['El calentador. Una llamita azul que no se apaga nunca. Pone "HOT" para que no lo toques. Pone "HOT" con mucho optimismo: el agua sale fría siempre.', 'Hace "pof" cuando se enciende. Hoy ha hecho "pof" tres veces seguidas y luego "glu". Los calentadores no deberían hacer "glu".'])); },
  async coLavadora(g) { await J(g, pick(['La lavadora. Centrifuga como si quisiera irse de casa. Mamá le pone un ladrillo encima. Funciona.', 'Dentro hay una toalla mojada. Nadie ha puesto la lavadora. La toalla huele a lago.'])); },
  async coEstante(g) { await J(g, seq(g, 'estanteS', ['Botes de pintura, tarros de conserva de la abuela y una caja de Navidad. Uno de los tarros pone "PEPINILLOS 1962". Se ven… cosas flotando. No son pepinillos.', 'Una radio de válvulas vieja. La enciendo por curiosidad: tarda en calentarse y luego sintoniza sola el mismo hueco del dial. Silencio con forma de voz.'])); },
  async coGrieta(g) {
    if (!g.st.flags.coGrieta) { g.st.flags.coGrieta = true; await J(g, 'Una grieta en la pared, de arriba abajo. Rezuma agua. No mucha: la justa para que nunca se seque. La pared está fría como una nevera.'); return J(g, 'Toco el agua y me huelo los dedos: lago. Barro, algas y algo metálico. El lago está a seis kilómetros. Debajo de nosotros solo debería haber tierra.'); }
    await J(g, pick(['Pego la oreja a la grieta. Se oye agua correr, muy lejos. Y debajo del agua, una campana. Dong. Una sola vez.', 'La grieta parece más larga que ayer. Le hago una marca con tiza. Mañana sabré si crece. O si se borra la tiza. Lo que sea peor.']));
  },
  async coCubo(g) {
    g.audio.play('gota', { vol: 0.07 });
    if (!g.has('chapa') && g.st.flags.coCubo) {
      await J(g, 'Vacío el cubo en el sumidero. En el fondo, entre el barro verde, brilla algo pequeño y redondo.');
      g.give('chapa');
      return J(g, 'Una chapa: "YO SOBREVIVÍ A EL TÚNEL · FAIRHAVEN". El tío Ray tenía quince años en 1979. ¿Cómo ha llegado una chapa de 1979 a un cubo de mi sótano? Por la grieta no cabe. Creo.');
    }
    if (!g.st.flags.coCubo) { g.st.flags.coCubo = true; return J(g, 'Un cubo debajo de la gotera. Mamá lo vació el lunes. Está lleno otra vez de agua turbia, verdosa, con hojitas que no son de ningún árbol de aquí.'); }
    await J(g, pick(['Plic. Plic. El cubo se llena a su ritmo. Tres coma tres tres segundos por gota. Lo he cronometrado. Soy un poco raro.', 'El agua del cubo está quieta… y las ondas van hacia el centro, no hacia fuera.']));
  },
  async coHerramientas(g) {
    if (!g.has('linterna')) { await J(g, 'La caja de herramientas roja del abuelo: martillo, destornilladores, cinta americana… y una linterna de metal. Me la quedo. En este pueblo, la luz es un tema serio.'); g.give('linterna'); return; }
    await J(g, pick(['Cinta americana, alicates y tornillos sueltos. Lo básico para arreglar cualquier cosa, menos este pueblo.', 'En la tapa de la caja, rayado con un clavo: "R. D. — 1962 — NO BAJES SOLO". R. D.: Ray Dalton. El tío Ray tenía mi edad.']));
  },
  async coBanco(g) { await J(g, seq(g, 'banco', ['El banco de trabajo. Tarros de tornillos clavados por la tapa a una tabla: así no se caen. El abuelo era un genio. O muy desconfiado.', 'La radio de válvulas del banco tiene una etiqueta: "NO SINTONIZAR EL 9". Escrita a mano. Por alguien que lo sintonizó.', 'El tablero de herramientas tiene la silueta pintada de cada una. Falta la del hacha. Hay silueta, pero no hacha. Bueno.'])); },
  async coBici(g) { await J(g, seq(g, 'biciVieja', ['La bici de mamá cuando era pequeña: sillín de banana, cesta con flores de plástico y las ruedas pinchadas. Telarañas por todas partes. Hasta las arañas se han ido.', 'En la cesta hay un mapa doblado del pueblo viejo, de antes de la presa. Alguien rodeó una casa con lápiz. La calle se llamaba Elm Street.'])); },
  async coTrastos(g) { await J(g, seq(g, 'trastos', ['Algo grande tapado con una sábana. Tiene forma de sillón. Seguramente es un sillón. Seguro que es un sillón.', 'Levanto una esquina de la sábana: es un sillón. Uf. Un sillón empapado, con algas en los cojines. Bajo la esquina. Muy despacio.'])); },
  async coCajaRay(g) { await J(g, '"RAY — NO ABRIR". Del tío Ray, de cuando vivía aquí. Precintada. Pesa poco. Algo rueda dentro como una canica. O como un ojo de cristal. Decido que es una canica.'); },
  async coFusibles(g) { await J(g, 'El cuadro de fusibles. Cada uno tiene una etiqueta: "COCINA", "SALÓN", "ARRIBA", "TELE". La tele tiene fusible propio. Lo quito. Arriba, se sigue oyendo la tele.'); },
  async coCalendario(g) { await J(g, 'Un calendario viejo, de agosto de 1979. Nadie lo ha cambiado desde entonces. El día 14 está rodeado en rojo.'); },
};
