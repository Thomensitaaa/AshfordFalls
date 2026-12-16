// ===== Banco de diálogos de NPC =====
// Muchas frases por tipo de personaje, momento del día y tiempo, para que nadie repita lo mismo.
// pickFresh() saca frases de una "bolsa": no repite ninguna hasta haberlas dicho todas.

const BAGS = new Map();
export function pickFresh(key, pool) {
  if (!pool || !pool.length) return null;
  let b = BAGS.get(key);
  if (!b || !b.left.length || b.pool !== pool) {
    const left = pool.map((_, i) => i);
    for (let i = left.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [left[i], left[j]] = [left[j], left[i]]; }
    // que la primera de la bolsa nueva no sea la última que se dijo
    if (b && b.last != null && left.length > 1 && left[left.length - 1] === b.last) [left[0], left[left.length - 1]] = [left[left.length - 1], left[0]];
    b = { pool, left, last: b ? b.last : null }; BAGS.set(key, b);
  }
  const i = b.left.pop(); b.last = i;
  return pool[i];
}

// ---------------------------------------------------------------- peatones: saludos (bocadillo al cruzarte)
export const SALUDOS = {
  adulto: [
    'Buenas.', 'Hola, chico.', '¿Qué tal?', 'Bonita tarde.', '(silba una canción de la radio)', 'Perdona.', 'Uf, qué prisa llevo.',
    'Las palomas trabajan para alguien. No digo más.', '¿Has visto mi otro calcetín? Se ha ido sin despedirse.', 'Hoy huele a martes.',
    'Mi pez se llama Kevin. Tu Kevin no. Otro Kevin.', 'Los patos no tienen rodillas. Piénsalo.', 'Si me buscas, estoy aquí.',
    'He soñado que era una tostadora. Muy realista.', 'Ojo con el bordillo: muerde.', 'Llevo tres días sin parpadear. Bueno, dos.',
    'Esto está bien. Todo está bien. (no está bien)', 'Ay, madre. Ya empezamos otra vez.', 'Se viene, se viene…',
    'Es que no sé, Rick… parece falso.', 'Y yo con estos pelos.', 'Nadie: … Absolutamente nadie: … Yo: ¡hola!',
    '¿Qué? ¿Qué? ¿QUÉÉÉ?', 'Shhh. Es secreto. No hay secreto.', 'Hmm. Sospechoso. Muy sospechoso.',
    '¡Ese chaval trabaja en el videoclub! Rebobina, ¿eh?', 'Saluda a tu madre de mi parte. No sé quién es, pero salúdala.',
    'Hace un día de esos.', '¿Llevas hora? Da igual, no me la digas.', 'Cuidado, que el suelo está suelo.',
    'Voy a por tabaco. Para mi tortuga.', 'Hoy he desayunado dos veces. Por si acaso.', 'Mi coche hace un ruido nuevo. Le he puesto nombre.',
    '¿Tú también tienes la sensación de que alguien nos está mirando? Desde arriba. Desde… lo de arriba.',
    'Me he dejado algo en el fuego. O en el horno. O en 1979.', '(tararea el anuncio de los cereales)', 'Buenas tardes, joven emprendedor.',
    'Nunca te fíes de un gato con corbata.', 'Esto antes era todo campo. Bueno, ahora también, un poco.', 'Qué calor. O qué frío. Algo hace.',
  ],
  nino: [
    '¡Hola!', '¿Juegas?', '¡Te la llevas!', 'Tengo un chicle de hace tres días. ¿Lo quieres?', '¡Mira lo que sé hacer! … No, espera, no sé.',
    'Mi hermano dice que soy adoptada. Por extraterrestres.', '¡Eres el del videoclub! ¿Tienes pelis de miedo?', '¡Cuidado, lava!',
    'He encontrado una piedra que parece una patata.', '¡Voy a ser astronauta! O dentista. O dinosaurio.', '¿Sabes silbar? Yo no.',
    'Mi madre dice que no hable con desconocidos. Hola, desconocido.', '¡Pío pío! (no es un pájaro)', '¿Me das un dólar? ¿Y medio?',
    'Esta mañana he visto un ovni. Era una farola. Pero un ovni.', '¡Me sé el truco del COMET RUN! No te lo digo.',
  ],
  mayor: [
    'Buenas tardes, muchacho.', 'En mis tiempos esto era todo vacas.', '¿Tú eres el de los Murphy? ¿No? Pues te pareces.',
    'Qué juventud. Qué pelos.', 'Ay, mis rodillas.', 'El cometa ya lo vi en el diez. Este viene más flaco.', 'Despacito, que no hay prisa.',
    'Ponte una chaqueta, que refresca.', 'Mi difunto marido decía que este pueblo tiene memoria. Y rencor.', 'Hola, hola, hola.',
    '¿Has comido? Estás muy delgado.', 'Cuidado con el agua, chico. El agua se acuerda.',
    '¿Qué hora es, hijo? Da igual, no tengo prisa.', 'Saluda a tu madre de mi parte. A la tuya, sí.', 'Esta acera antes no tenía tantos baches. O yo tenía menos años.', 'Buenas. Habla alto, que no oigo de este lado.', 'Hoy me duele la cadera. Va a cambiar el tiempo.', '¿Tú trabajas en lo de las cintas? Tráeme una de vaqueros.',
  ],
  noche: [
    'Es tarde, chaval. A casa.', 'No me gusta esta calle de noche.', '¿Has oído eso? … Nada. Nada.', 'Las farolas parpadean más que ayer.',
    'Buenas noches. Si es que lo son.', 'Camina por la luz, chico.', 'Alguien me sigue desde la plaza. Creo que es mi sombra. Creo.',
    'A estas horas solo salen los gatos y los raros. Y yo. Que soy gato.', '(se sube el cuello de la chaqueta y acelera el paso)',
    '¿Tú no tienes casa?', 'Buenas noches. Cierra bien la ventana.', 'Vaya horas, ¿eh?', 'No mires hacia el embalse. Hazme caso.', 'Qué frío hace de repente.', '(te mira, mira la farola, sigue andando)',
  ],
  lluvia: [
    '¡Qué manera de llover!', 'Por fin llueve. Ya tocaba.', '¡Corre, que te calas!', 'Esta lluvia huele raro. A sótano.',
    'El paraguas me ha traicionado.', '¡Agua! ¡Agua de verdad!', 'Llueve hacia arriba. No, es el charco. Vale.',
    '¡Vaya tarde para salir sin paraguas!', 'Hoy no se seca nadie.', 'Mis zapatos son ahora dos peceras.', 'Esto no es lluvia, es el cielo vaciando el cubo.', '¡Cuidado con el charco! Ese no tiene fondo.',
  ],
};

// ---------------------------------------------------------------- peatones: conversación (al pulsar E)
export const CHARLAS = {
  adulto: [
    '¿Eres nuevo? Bienvenido a Ashford Falls. No hay mucho que hacer, pero el pastel de Dot compensa.', 'Perdona, tengo prisa.',
    'Dicen que el sábado habrá telescopios en el museo. Mi hijo no habla de otra cosa.', 'Esta semana duermo fatal. Sueño con agua. Con mucha agua.',
    '¿Has visto la antena de la colina? Mi abuela dice que vuelve a funcionar. Mi abuela dice muchas cosas.',
    'He comprado un walkman. Ahora camino con banda sonora. Soy el protagonista. Tú eres un extra.',
    'Si las palomas pudieran votar, ganarían. Son muchísimas.', 'No me mires así. Bueno, sí. Mírame así. Me gusta.',
    'Mi cuñado dice que el cometa es un ovni. Mi cuñado también dice que la sopa es una bebida.',
    '¿Sabes qué es lo peor de los lunes? Que vuelven. SIEMPRE vuelven.', 'Esto es fino. Todo es fino. Muy fino.',
    'Una vez gané a un ganso a mirarnos fijamente. Me sigue odiando.', 'Ayer vi un perro conduciendo. Bueno, iba en el asiento del copiloto. Pero con actitud.',
    '¿Tú también oyes un zumbido en la cabina de teléfono? No, ¿verdad? Vale. Vale, vale.', 'Mi horóscopo dice que hoy conoceré a alguien importante. ¿Eres importante? No. Vale.',
    'El embalse está tan bajo que se ve el tejado de la iglesia vieja. Mi padre se casó ahí. Dentro. Antes del agua, claro.',
    '¿Has visto al perro de los Miller? Max. Grandote, cara de bueno. Tres días ya.', 'Van a tirar Fairhaven por fin. Ya era hora. Ese sitio me pone los pelos de punta.',
    'Gus vende linternas como churros. Algo sabe la gente que yo no sé.', 'Anoche mi tele se encendió sola a las 3:33. Mi mujer dice que fue el gato. No tenemos gato.',
    'Mi hija quiere un peinado como el de la tele. Le he dicho que no cabe por la puerta.', 'He perdido las llaves. Llevo buscándolas desde 1982.',
    '¿Tú crees que los perros saben que son perros? Yo a veces dudo que yo sea yo.', 'Esto de los ordenadores no tiene futuro. Una moda, como el agua con gas.',
    'El otro día me tropecé con un recuerdo. Me hice daño.', 'Si ves a mi marido, dile que la cena está fría. Siempre está fría. Es su forma de ser.',
    'Mi vecino colecciona tapones de botella. Tiene cuatro mil. Ninguna botella.', '¿Qué es eso que llevas? ¿Prisa? Yo también la tenía de joven.',
    'He leído que el cometa trae mala suerte. También he leído que trae buena. Leo mucho.', 'A veces me quedo mirando el embalse y el embalse me mira a mí. Empate.',
    'Mi jefe dice que soy imprescindible. Por eso no me deja irme de vacaciones. Nunca. Jamás.', 'Llevo un día de esos en los que hasta las tostadas me miran mal.',
    'Me encanta este pueblo. Cuando no da miedo, es precioso.', 'He apuntado tu cara. No sé para qué, pero la he apuntado.',
    '¿Cine esta noche? "Noche Roja". Dicen que se muere el lago. Ya me lo has destripado, ¿verdad? Lo veo en tu cara.',
    'En la radio dicen que mañana va a hacer tiempo. Siempre aciertan.', 'Fui a Portland una vez. Mucha gente. Demasiadas personas por persona.',
    'Mi abuelo decía: "nunca cuentes los pasos del puente viejo". Ya no hay puente viejo. Se lo llevó el agua. Yo los conté.',
  ],
  nino: [
    '¿Sabías que si te tragas un chicle se te queda siete años? Llevo cuatro.', 'Mi perro se comió mis deberes. No tengo perro. Fue mi hermano.',
    'He visto a Kevin ganar al COMET RUN. Bueno, casi. Bueno, perdió. Pero casi.', '¿Tú tienes la pegatina del cometa? Yo tengo dos. Una es un garbanzo pegado.',
    'Mi profe dice que el cometa vuelve cada 76 años. Para entonces seré viejísimo. Como de cuarenta.', 'Un día me voy a escapar a Fairhaven. Para volver enseguida, eh.',
    'Mi hermana dice que en el embalse viven ahogados. Le he dicho que se calle. Pero bajito.', 'Si cierras los ojos muy fuerte ves colores. Y a veces a un señor.',
    '¿Me dejas tu bici? Solo un minuto. O una semana.', 'Cuando sea mayor voy a ser cazador de fantasmas. O fontanero. Es parecido.',
    'He encontrado una moneda de 1959 en la alcantarilla. Mi padre dice que no meta la mano. Ya la he metido.', 'Mi gato habla. Dice "miau". Pero con intención.',
  ],
  mayor: [
    'Yo vi el cometa en 1910, ¿sabes? Mi madre nos encerró en el sótano con una manta mojada. Por los gases. Fue la mejor noche de mi vida.',
    'Antes del embalse había un pueblo ahí abajo. Ashford Falls de verdad. Este es el de repuesto.', 'No te fíes de la antena de la colina. Nadie la enciende y se enciende.',
    'En mis tiempos los chicos trabajaban. Como tú. Me alegra verte trabajar. ¿Trabajas? Pues eso.', 'Mi Stanley siempre decía que el agua se acuerda de todo. Murió de un resfriado. Pero lo dijo.',
    'Las cosas antes duraban. Las neveras, los matrimonios, los resfriados.', 'Siéntate un rato, chico. No, de pie también vale. La juventud no se sienta.',
    'Cuando yo era joven, la Feria del Cometa duraba una semana. Y no había tantos carteles de niños perdidos.',
    'Los jóvenes de ahora tienen tantas cosas… y siguen aburridos. Nosotros teníamos un palo. Y éramos felices con el palo.', 'El ferrocarril pasaba por aquí antes de la guerra. Todavía se oye algún silbato por la noche. Sin tren.', 'Conocí a tu abuelo. O a uno que se le parecía. En este pueblo todos se parecen un poco.', 'La farmacia vendía antes refrescos y gaseosas. Ahora solo pastillas. Así va el mundo.', 'Cuando cerraron la fábrica de conservas el pueblo se quedó muy callado. Nunca volvió a hacer el mismo ruido.', '¿Ves esa grieta en la acera? Estaba ahí cuando Truman. Es más vieja que tú y que tu padre.', 'Mi nieto me ha regalado un walkman. Lo uso para no oír a mi nieto.',
  ],
  noche: [
    'A estas horas deberías estar en casa, chico. Las calles cambian cuando anochece.', 'Las alcantarillas cantan de noche. Bajito. Como una nana.',
    '¿Ves la luz roja de la antena? Antes no parpadeaba. Ahora sí. Y cuenta.', 'Si oyes que alguien te llama por tu nombre desde el agua, no contestes. Mi abuela lo decía. Yo lo digo.',
    'No me gusta el silencio de esta calle. Hasta los grillos se han callado.', 'He visto a un niño en la parada del bus. A estas horas. Empapado. No llovía.',
    'El bus de las once pasa vacío. Pero frena en todas las paradas.', 'La tele de mi casa se enciende sola a medianoche. Solo da nieve. Y una cuenta atrás.', 'Hay un perro que me sigue cada noche hasta casa. Nunca le he visto la cara.', 'De noche el pueblo parece más grande. Como si salieran calles nuevas.', 'Me voy a dormir con la luz encendida. No es miedo. Es la factura, que me da igual.', 'Mi vecina dice que su hijo habla dormido. Dice números. Siempre los mismos.',
  ],
  lluvia: [
    'Con lo que necesitábamos esta lluvia… y ahora no para.', '¿Has visto cómo sube el agua por los desagües? Parece que respira.',
    'Llueve tanto que el embalse va a acordarse de quién era.', 'Me he dejado la ropa tendida. Bueno, ya está lavada.',
    'Cuando llueve así, el sótano de Correos se llena de agua que huele a lago.', 'Mi abuelo decía que en Ashford llueve para que no se nos olvide lo que hay debajo.', 'La lluvia de abril trae flores. La de este pueblo trae más lluvia.', 'He visto a una niña con chubasquero amarillo cruzar la calle. Sin pisar ni un charco. Ni uno.', 'El parte dice soleado. El hombre del tiempo de Canal 9 nunca acierta. Igual no mira afuera.',
  ],
};

// ---------------------------------------------------------------- charlas entre vecinos (parejas)
export const CHARLA_PAREJAS = {
  day: [
    ['¿Has probado la tarta nueva de Dot?', 'Es la misma de siempre con otro nombre.'],
    ['Mi hijo quiere un ordenador.', '¿Para qué? Si ya tiene calculadora.'],
    ['¿Sabes algo del perro de los Miller?', 'Nada. Ni un ladrido.'],
    ['Han puesto telescopios en el museo.', 'A ver si se ve algo más que nubes.'],
    ['¿Te has fijado en el agua del grifo?', 'Sabe a moneda vieja.'],
    ['Mi mujer dice que ronco.', 'Y tu vecino. Y el mío.'],
    ['¿Vas a la reunión del ayuntamiento?', 'Solo si hay galletas.'],
    ['He visto a Whitaker hablando solo en la parada.', 'No hablaba solo. Hablaba con el banco.'],
    ['Dicen que van a reabrir el Canal 9.', '¿Para emitir qué? ¿Nieve?'],
    ['¿Sabes quién es R.V.?', 'No. Pero me debe dinero.'],
  ],
  night: [
    ['¿Tú también lo has oído?', 'Será el viento. Dime que es el viento.'],
    ['Las 3:33 otra vez en el reloj del horno.', 'El mío marca siempre las 3:33. Lo tiro mañana.'],
    ['Vámonos ya.', 'Sí. Esta calle no me gusta a estas horas.'],
    ['¿Por qué cierran tan pronto en la tienda?', 'Porque Hank no quiere estar aquí cuando se apaguen las farolas.'],
    ['Mi perro no quiere salir de noche.', 'El mío tampoco. Y antes salía solo.'],
    ['¿Has visto la luz en la antena?', 'No mires. Dicen que si la miras, te mira.'],
    ['Me voy, que mañana madrugo.', 'Y yo. Y no porque madrugue.'],
  ],
  rain: [
    ['¡Menudo diluvio!', 'Lo raro es que el embalse no sube.'],
    ['¿Has visto el desagüe de la esquina?', 'Hace burbujas. Como si alguien respirara abajo.'],
    ['Se me han mojado hasta las ideas.', 'Las mías ya venían mojadas.'],
    ['¡Corre, al diner!', '¡Que invite el que llegue último!'],
    ['Este tiempo es para quedarse en casa viendo una peli.', 'Si te alquilan alguna. El videoclub ya no tiene de miedo.'],
    ['Mira cómo bajan los ríos por la calle.', 'Todos van hacia el embalse. Todos.'],
  ],
  kids: [
    ['¡Te pillé!', '¡No vale, estaba en casa!'],
    ['¿Vamos al callejón?', 'Ni loco. Ahí vive el señor que come cables.'],
    ['Mi hermano dice que el cometa nos va a matar.', 'El tuyo dice muchas cosas.'],
    ['¿Me cambias el cromo de la nave?', 'Por dos de los de dinosaurio. Y un chicle.'],
    ['¡Esta noche vemos el cometa desde el tejado!', '¡Si tu madre te deja!'],
    ['Mi récord en COMET RUN es de 4000.', 'El de R.V. es de 333 333. No eres nadie.'],
    ['¿Tú crees en fantasmas?', 'Solo los martes.'],
    ['Te reto a tocar la puerta del Correos viejo.', 'Te reto a que te calles.'],
  ],
};

// ---------------------------------------------------------------- trabajadores de la Calle Mayor centro
export const TRABAJO = {
  marge: {
    saludo: ['Sesión de las diez. Mayores de trece. ¿Tienes trece?', 'Hoy "Noche Roja". Ya sabes cómo acaba. Todos lo saben.', 'Las entradas no se devuelven. Los sustos tampoco.', '¿Palomitas? Son de ayer. Como siempre.'],
    charla: [
      'Llevo veinte años vendiendo entradas. He visto "Noche Roja" ciento doce veces. Al final se muere el lago. Ups.',
      'Las palomitas son de ayer. Las de ayer son de anteayer. Es tradición.', 'Si oyes ruidos en la sala tres, no son ratas. Son ratas MUY grandes.',
      '¿Una entrada de niño? Ponte de puntillas. Más. Ahí. Vale, adulto.', 'El proyeccionista se duerme a mitad de la segunda bobina. Por eso las películas tienen intermedio.',
      'Una vez vino un actor famoso. Bueno, era un señor de Salem con sombrero. Pero lo celebramos igual.', 'La moqueta del vestíbulo es de 1934. Si la miras mucho, te mira.',
      '¿Sabes cuál es la mejor peli del mundo? La que estás viendo cuando se te olvida que estás viendo una peli. Eso y "Cosmic Cop".',
      'Un chico pidió una entrada para "la sesión de las 3:33". No tenemos sesión de las 3:33. Le vendí una para la de las diez. No vino.',
      'Me gusta este trabajo. Nadie habla. Todos miran hacia el mismo sitio. Como en la iglesia, pero con mantequilla.',
    ],
  },
  spike: {
    saludo: ['No toques los de plástico.', 'Mirar es gratis. Tocar, un dólar.', 'Si buscas el número 13 de "Lago", no existe.', '¿Tipos con capa o tipos sin capa? No contestes. Era una prueba.'],
    charla: [
      '¿Cosmic Cop número 1? No está a la venta. Ni por tu bici. Ni por tu alma. Bueno, por tu alma igual sí.',
      'Los cómics no son para niños. Son para gente que no ha crecido. Es distinto.', '¿Quién ganaría: Cosmic Cop o un oso con láseres? Exacto. Nadie lo sabe. Ciencia.',
      'El número 13 de "Lago" no existe. Lo dice todo el mundo. Todo el mundo miente.', 'Mi madre dice que debería buscar un trabajo de verdad. Le he enseñado la caja registradora. Ha llorado.',
      'Esta gorra me la regaló un dibujante de verdad. Bueno, me la vendió. Bueno, la encontré en su basura.',
      'Si los superhéroes existieran, ¿dónde vivirían? Aquí no. Aquí no pasa nada. Nada de nada. … ¿verdad?',
      'Un cliente me trajo un cómic mojado. Decía que lo había sacado del embalse. Estaba seco por dentro. Lo tengo en la trastienda. No me gusta.',
      'Los jueves vienen los del club de rol. Llevan seis meses en la misma mazmorra. Creo que ya viven ahí.', 'No es un hobby. Es una inversión. En papel. Que se moja.',
    ],
  },
  pratt: {
    saludo: ['Si traes un paquete, a la cola.', 'Sellos de Halley, veinte centavos.', 'Correos de Ashford Falls. Hoy con retraso.', '¿Carta para alguien? No me lo digas. Soy una tumba.'],
    charla: [
      'Hoy han llegado once cartas sin remitente. Todas para el mismo buzón. Del pueblo viejo. Bajo el agua. Qué cosas.',
      'Sellos de Halley, a veinte centavos. Coleccionables. Como los resfriados.', 'No, no puedes enviar a tu hermana por correo. Lo he mirado.',
      'Si ves al cartero, dile que vuelva. Lleva desde el martes repartiendo en círculos.', 'Treinta años en esta ventanilla. He visto pasar cartas de amor, de deudas y una de un gato. Muy bien escrita.',
      'Hay un apartado postal, el 79, que nadie alquila y siempre tiene cartas. Las devuelvo. Vuelven.', 'Me gusta el olor del papel recién sellado. A orden. A que alguien se acuerda de ti.',
      'La señora Kowalski manda cada lunes una carta a su marido. Su marido murió en el 71. Yo la sello igual. Es lo correcto.',
      'Un niño me preguntó si se podían mandar cartas al cometa. Le dije que sí, con sello aéreo. Ahora tengo que pensar qué hago con ella.',
    ],
  },
  lou: {
    saludo: ['Fichas, cinco por un dólar.', 'No le pegues a la máquina. Ella se acuerda.', 'El récord de COMET RUN sigue siendo de R.V. Ánimo.', 'Bienvenido al único sitio del pueblo con luz de verdad.'],
    charla: [
      'COMET RUN se traga monedas. Y a veces escupe otras. De 1959. No preguntes.', 'El récord lo tiene un tal R.V. Nadie sabe quién es. Yo tampoco. No me mires.',
      'Si le das una patada a la máquina, la máquina te da una patada a ti. Respeto mutuo.', 'Esto es un negocio serio. Mira mi barba. Es una barba seria.',
      'Compré las máquinas a un tipo de Fairhaven cuando cerraron. Venían con fichas dentro. Fichas de un parque que ya no existe.',
      'Kevin es buen chaval. Malo con el joystick, pero buen chaval.', 'Mi médico dice que debería hacer ejercicio. Juego al tenis. En la máquina. Con mucha energía.',
      'De noche, cuando cierro, la máquina del fondo se enciende sola. Siempre marca la misma puntuación. 333 333.',
      'El secreto de la vida es como el de cualquier máquina de laberintos: comer, huir, y no pensar en los fantasmas.',
    ],
  },
  bud: {
    saludo: ['(barre exactamente la misma baldosa)', 'Buenas. Cuidado, que está recién barrido. Hace un año.', 'La escoba y yo saludamos.', '(silba y barre al mismo ritmo)'],
    charla: [
      'Llevo barriendo esta baldosa desde las cuatro. Está casi limpia. Casi.', 'La escoba y yo tenemos un acuerdo. Yo no pregunto y ella no habla.',
      'Anoche las alcantarillas cantaban. Bajito. Como una nana. Seguro que era el viento.', 'Esto es fino. Todo es fino. (barre)',
      'Lo que tira la gente dice mucho de la gente. Aquí tiran envoltorios de chocolatina y miedo.', 'Encontré una llave en la rejilla del desagüe. Una llave antigua. De una puerta que ya no está.',
      'Mi padre barría esta calle. Y su padre barría la del pueblo viejo. Esa ya no hace falta barrerla.', 'Si me pagaran por cada chicle, sería rico. Me pagan por hora. Soy lento a propósito.',
      'El otro día barrí una sombra. No se movió. Volví a barrerla. Se movió hacia el otro lado.',
    ],
  },
  kowalski: {
    saludo: ['Chico, ¿te gustan las palomas?', 'Bernardo, saluda al chico.', 'Ven, siéntate. No muerden. Casi ninguna.', 'Hola, tesoro.'],
    charla: [
      'Esta es Gertrudis. Esa, Bernardo. Aquella, también Bernardo. Hay muchos Bernardos.',
      'Mi Stanley decía que las palomas saben cosas. Murió en 1971. Las palomas no fueron al entierro. Sospechoso.',
      'Ay, el cometa. Cuando pasó en el 10 mi abuela se encerró en el sótano con una pistola de agua.', 'Cada lunes le escribo a Stanley. La señora Pratt me sella la carta sin preguntar. Es una buena mujer.',
      'Las palomas se fueron toda una semana en 1979. Justo esa semana. Luego volvieron. Todas menos una.',
      'No me gusta la gente con prisa. Las palomas tampoco. Por eso estamos aquí.', '¿Pan? No, el pan no es para ti. Bueno, un trocito.',
      'Yo me crié en el pueblo viejo. Cuando el agua está quieta, todavía oigo las campanas. Cosas de vieja.',
    ],
  },
  lucy: {
    saludo: ['¡Has pisado la raya! ¡Pierdes!', '¡Hola! Mi gorro tiene una bola.', '¿Juegas a la comba? ¡No tengo comba!', '¡Tommy hace trampas!'],
    charla: [
      '¿Sabías que si pisas la raya se te cae la casa? Lo dice Tommy. Tommy no sabe nada.', 'Mi gorro tiene una bola. La bola se llama Pompón. Es mi mejor amiga.',
      'Cuando sea mayor voy a ser astronauta. O pez. Lo que haya.', 'Mi abuela dice que no me acerque al agua. Pero el agua se acerca sola cuando llueve.',
      'He hecho un dibujo del cometa. Tiene cara. Sonríe. Bueno, enseña los dientes.', 'Tommy dice que eres el novio de Carla. Yo digo que no. ¿Quién gana?',
    ],
  },
  tommy: {
    saludo: ['¡Tú la llevas!', '¡Choca esos cinco! ¡Tarde!', '¡Mira mi gorra! ¡Es de béisbol de verdad!', '¡No me pillas!'],
    charla: [
      '¡Te la quedas! ¡No vale decir que no juegas!', 'Mi hermano dice que en el callejón vive un señor que solo come cables. Mola.',
      'He visto un ovni. Bueno, era un pájaro. Pero un pájaro muy raro.', 'Si te subes a la antena de la colina ves todo el pueblo. Y el pueblo de abajo. El del agua.',
      'Tengo una colección de chapas. Dieciséis. Quince. Una me la comí sin querer.', '¿Me enseñas a jugar al COMET RUN? Lou dice que soy pequeño. Soy mediano.',
    ],
  },
};
