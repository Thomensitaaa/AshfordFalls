// ===== Textos de la Plaza del Condado: saludos, conversaciones e interacciones =====
// Se mezclan en story.js (GREET, TALK, INTERACT).
import { pick } from '../util.js';

const hora = g => g.clock.hour;
const abierto = (g, de, a) => hora(g) >= de && hora(g) < a;
const hhmm = t => { const m = ((Math.floor(t) % 1440) + 1440) % 1440, h = Math.floor(m / 60), mm = m % 60; return `${(h % 12) || 12}:${String(mm).padStart(2, '0')}`; };

export const GREET_PLAZA = {
  bibliotecaria: 'Shhh. Ah, eres tú. Shhh igualmente.',
  ayudante: 'Circulando, chaval. Bueno, no hace falta que circules. Pero circula.',
  fitch: 'Cuidado, no pises a Gerald. Gerald es la gris.',
};

export const TALK_PLAZA = {
  async bibliotecaria(g) {
    const B = t => g.say('bibliotecaria', t);
    if (!g.mem('bibliotecaria').talks) return B('Soy la bibliotecaria. Treinta y un años en esa casa. Sé dónde está cada libro… menos los que se llevó tu familia, los Dalton, que nunca devuelven nada. Es broma. Casi.');
    await B(pick([
      'La hemeroteca tiene el Courier entero desde 1911 en microfichas. Bueno, entero entero, no. Faltan fotogramas. Siempre de los mismos años.',
      'Los planos del acueducto están en el sótano. No se prestan. No se fotocopian. Y, a ser posible, no se miran.',
      'La chica de las gafas, Carla, viene todas las tardes. Lee más que yo. Lo cual me ofende y me encanta a partes iguales.',
      'Cerramos a las ocho. Si oyes la radio de recepción hacer ruidos raros, es la antena. Llevo diciendo eso desde 1962.',
      'Si un libro vuelve mojado, lo ponemos a secar con pinzas. Este mes van seis. Y no ha llovido tanto. Hasta hoy.',
    ]));
  },
  async ayudante(g) {
    const A = t => g.say('ayudante', t);
    if (!g.mem('ayudante').talks) return A('Ayudante del sheriff. Sí, así me llaman. Hasta mi madre. Tú eres el sobrino de Ray, el del videoclub, ¿no? Dile que me debe dos cintas. Y una explicación.');
    await A(pick([
      'Si has visto algo raro, rellenas el formulario azul. Si has visto algo MUY raro, el amarillo. Del amarillo no tenemos.',
      'Mercer es el único que se lee todas las denuncias. El sheriff dice que eso es "buscarse problemas". Mercer dice que es "el trabajo".',
      'Esta semana: un buzón robado, una vaca en la carretera vieja y tres llamadas de luces en el embalse. Lo de la vaca lo hemos resuelto.',
      'La radio de la centralita hace un pitido a las tres y media. Pasadas. Bueno, a las tres y treinta y tres. Seguro que es una interferencia.',
      'No te sientes en el borde de la fuente. No por nada. Es que el último que lo hizo se quedó dormido y soñó con agua toda la noche.',
    ]));
  },
  async fitch(g) {
    const F = t => g.say('fitch', t);
    if (!g.mem('fitch').talks) return F('Me llamo Fitch. Vengo a dar de comer a las palomas desde que se jubiló el reloj. Bueno, el reloj no se ha jubilado. Va tres minutos tarde. Como yo.');
    await F(pick([
      'Cuando yo era crío, la fuente echaba agua del acueducto. Agua fría como un cuchillo. Un día dejó de salir. Nadie dijo por qué.',
      'Le picaron la cara a la estatua en el sesenta y dos. De noche. Nadie vio nada. Nadie vio nada… dos veces.',
      'Las palomas se van todas a la vez, a veces. Sin ruido. Siempre hacia el embalse. Luego vuelven como si nada.',
      'Mi mujer decía que el pueblo tiene memoria de pez. Yo digo que tiene memoria de embalse: todo está ahí, solo que debajo.',
      '¿Migas? Toma, échales unas. A Gerald no, que está a dieta.',
    ]));
  },
};

export const INTERACT_PLAZA = {
  async libraryDoor(g) {
    await g.say('jason', abierto(g, 9, 20)
      ? 'La biblioteca municipal. Huele a papel viejo y a calefacción. Dentro alguien estornuda y veinte personas hacen "shhh". Hoy no vengo a leer.'
      : 'Cerrada. Por la cristalera se ve la lámpara verde de recepción, encendida. Siempre se la dejan encendida.');
  },
  async notices(g) {
    await g.say('jason', pick([
      'Tablón del condado. "SE BUSCA PERRO. RESPONDE A BINGO". "CLASES DE ACORDEÓN". Y una hoja en blanco con una chincheta roja. Solo eso. En blanco.',
      '"REUNIÓN VECINAL: EL NIVEL DEL EMBALSE. JUEVES 19 H." Alguien ha tachado "jueves" y ha escrito "demasiado tarde".',
      '"FERIA DEL COMETA – VOLUNTARIOS". "SE VENDE BICI, CASI NUEVA". "PERDIDO: GATO GRIS". Tres gatos perdidos este mes. Todos grises.',
    ]));
  },
  async statue(g) {
    if (!g.mem('statuePlaza').seen) { g.mem('statuePlaza').seen = 1; return g.say('jason', '"ELIAS DALTON · INGENIERO DE LA PRESA · 1934. EL AGUA QUE CORRE NO OLVIDA." Mi bisabuelo. Señala hacia el embalse con una mano y con la otra sujeta unos planos. Y la cara… alguien se la arrancó a cincel.'); }
    await g.say('jason', pick([
      'Donde debería estar la cara hay piedra clara y marcas de cincel. Alguien se tomó muchas molestias para que no lo miraras a los ojos.',
      'Las palomas se posan en todas partes menos en la mano que señala el embalse.',
      'Me parezco a él, dicen. Por suerte no se le ve la cara. Por suerte, ¿no?',
    ]));
  },
  async courtDoor(g) {
    await g.say('jason', abierto(g, 9, 17)
      ? 'El juzgado del condado. Escaleras de mármol, eco y un guardia que me mira como si ya me hubiera juzgado. Mejor no.'
      : 'Cerrado. Las puertas de bronce tienen dos aldabas con forma de pez. No me había fijado nunca.');
  },
  async courtClock(g) {
    const real = g.clock.t, marca = real - 3;
    await g.say('jason', `El reloj de la torre marca las ${hhmm(marca)}. Mi reloj dice las ${hhmm(real)}. Tres minutos tarde, como siempre. Dicen que lo arreglan cada año y que cada año vuelve a atrasarse… justo tres.`);
  },
  async fountain(g) {
    await g.say('jason', pick([
      'La fuente del acueducto. Seca desde antes de que naciera mi madre. En el fondo hay hojas, monedas y un charco que no se evapora nunca.',
      'Placa: "AGUA DEL ACUEDUCTO DALTON · 1934". Por el caño no sale nada. Pero si acerco la oreja, se oye algo. Como una caracola. Como un río muy lejos.',
      'Hay una moneda de 1962 en el charco del fondo. Brilla como si la hubieran tirado ayer.',
    ]));
  },
  async fountainBack(g) { await INTERACT_PLAZA.fountain(g); },
  async flag(g) { await g.say('jason', pick(['La bandera, a media asta. Nadie sabe por quién. "Por todos", dice el conserje.', 'La cuerda del mástil golpea el metal: tin, tin, tin. Tres veces. Pausa. Tres veces.'])); },
  async sheriffDoor(g) {
    await g.say('jason', pick([
      'La Oficina del Sheriff. Dentro suena una radio, una máquina de escribir y alguien que se queja del café. (De momento no tengo nada que denunciar. De momento.)',
      'En el cristal de la puerta: "PARA EMERGENCIAS, LLAME. PARA LO DEMÁS, TAMBIÉN, PERO MÁS TARDE".',
    ]));
  },
  async garage(g) { await g.say('jason', 'El garaje de la comisaría. "NO PARKING". Por debajo de la persiana sale un aire frío que huele a cloaca.'); },
  async sheriffCar(g) { await g.say('jason', 'El coche del sheriff. Más limpio que el de Mercer. Sin donut. Con una escopeta y un ambientador de pino.'); },
  async pPhone(g) { await g.say('jason', 'La cabina de la plaza. En la guía, alguien ha rodeado el apellido "Dalton" con boli rojo. Muchas veces. Hasta romper el papel.'); },
  async pigeons(g) { await g.say('jason', pick(['Palomas. Una me mira con un solo ojo, de lado, muy seria. Creo que me está juzgando más que el juzgado.', 'Doy un paso y se apartan. Doy otro y vuelven. Les sobra paciencia.'])); },
  async plazaExit(g) { await g.goScene('street', 76.5, 4.9, 'S'); },
};
