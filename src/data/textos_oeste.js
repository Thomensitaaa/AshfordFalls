// ===== Textos de la Calle Mayor oeste: saludos, conversaciones e interacciones =====
// Se mezclan en story.js (GREET, TALK, INTERACT).
import { pick } from '../util.js';

export const GREET_OESTE = {
  wanda: '¡Cielo! ¿Traes calcetines desparejados? Aquí los adoptamos.',
  darryl: 'Bienvenido a Pioneer Foods. Pasillo tres: misterio.',
  sal: 'Siéntate cuando quieras. Después de Otis. Otis tarda.',
  otis: '(ronca con mucha dignidad)',
  pruitt: '¡Joven! ¿Una receta o un batido? Las dos curan.',
};

export const TALK_OESTE = {
  async wanda(g) {
    const W = t => g.say('wanda', t);
    if (!g.mem('wanda').talks) return W('Soy Wanda. Llevo la lavandería desde que las lavadoras tenían manivela. La número tres lleva girando desde 1979. Nadie la ha puesto. Nadie la apaga.');
    await W(pick([
      'Cada semana desaparecen calcetines. Uno de cada par. Yo creo que hay un pueblo entero de calcetines sueltos bajo el embalse.',
      'Me han traído una sábana que olía a lago. A lago de verdad, con patos. El señor no recordaba haber estado en ningún lago.',
      'Si metes una moneda en la secadora siete y pegas la oreja, se oye una radio. Siempre la misma canción. Siempre a mitad.',
      'Detergente "Tsunami Floral". Te deja la ropa tan limpia que da miedo. Literalmente: el perro de la señora Bishop le ladra a sus camisas.',
    ]));
  },
  async darryl(g) {
    const D = t => g.say('darryl', t);
    if (!g.mem('darryl').talks) return D('Darryl, cajero del mes. Bueno, del mes de enero. De 1984. No han vuelto a hacer el concurso, así que técnicamente sigo siéndolo.');
    await D(pick([
      'Hoy alguien ha comprado cuarenta latas de judías y una brújula. Le he preguntado si iba de acampada. Me ha dicho: "Todavía no".',
      'Los carritos tienen voluntad propia. El cuatro siempre tira a la izquierda. Hacia la colina. Siempre hacia la colina.',
      '¿Papel o plástico? Es la pregunta más importante de tu vida y la vas a contestar sin pensar. Como todos.',
      'El código de barras del pan de molde es 3-3-3. Lo he comprobado tres veces. Ahora el pan me mira raro.',
    ]));
  },
  async sal(g) {
    const S = t => g.say('sal', t);
    if (!g.mem('sal').talks) return S('Sal. Corto el pelo en esta calle desde que Elvis era delgado. Hoy corto fuera: dentro hay goteras y en abril no llueve. Excepto cuando llueve.');
    await S(pick([
      'El poste gira hacia arriba. Siempre hacia arriba. Una vez, en el 62, giró hacia abajo toda una noche. No me preguntes.',
      'El corte de moda es el mullet: negocios delante, fiesta detrás. Yo lo llamo "el indeciso".',
      'Otis viene a afeitarse cada día. No tiene barba desde 1971. Viene por la conversación. Y duerme toda la conversación.',
      '¿Quieres el corte "Cosmic Cop"? Son tres dólares y una promesa de no llorar.',
    ]));
  },
  async otis(g) {
    const O = t => g.say('otis', t);
    await O(pick([
      'Zzz… ¿eh? ¿Ya es 1986? Vale. Despiértame en el 2061, cuando vuelva el cometa.',
      'Yo vi el Halley en 1910. Tenía un año. Lo recuerdo perfectamente: era como una sopa brillante.',
      'Zzz… el agua… el campanario… ¡No, Sal, por el lado izquierdo no!',
    ]));
  },
  async pruitt(g) {
    const P = t => g.say('pruitt', t);
    if (!g.mem('pruitt').talks) return P('Doc Pruitt, farmacéutico licenciado y maestro batidor. A un lado, aspirinas. Al otro, batidos de malta. La gente necesita las dos cosas, normalmente en ese orden.');
    await P(pick([
      'El especial de hoy es el "Halley Float": cerveza de raíz, helado de vainilla y una pajita que da vueltas. Tarda 76 años en terminarse.',
      'Esta semana todo el pueblo me pide pastillas para dormir. Dicen que sueñan con una señora en la tele. Les vendo valeriana y un consejo: no enciendan la tele.',
      'No, joven, el jarabe para la tos no da superpoderes. Lo comprobé en 1958. Me pasé tres días hablando con un buzón.',
      'Taburete del medio, no. Ahí se sentaba el viejo Hendricks. Se sigue sentando, a veces. Gira solo.',
    ]));
  },
};

const open = (g, h) => g.clock.hour >= 7 && g.clock.hour < h;
export const INTERACT_OESTE = {
  async barrierOeste(g) { await g.say('jason', 'Obras. Por aquí se va hacia la Carretera 9… cuando la terminen. Llevan "terminándola" desde que yo iba a preescolar.'); },
  async rte9(g) { await g.say('jason', '"RTE 9 · SOON". Próximamente. Como mi paga.'); },
  async thriftDoor(g) { await g.say('jason', open(g, 18) ? 'Twice Nice, ropa de segunda mano. Huele a abuela y a naftalina. Hay una chaqueta de cuero que juraría que es de mi profesor de gimnasia.' : 'Cerrado. Un maniquí sin cabeza me vigila desde el escaparate.'); },
  async laundryDoor(g) { await g.say('jason', open(g, 21) ? 'La lavandería. Hace un calor de sauna y suena como una nave espacial a punto de despegar.' : 'Cerrado. Pero la lavadora tres sigue girando. Sola. Claro.'); },
  async laundryWin(g) { await g.say('jason', 'Las lavadoras giran como ojos hipnóticos. Un calcetín rojo da vueltas solo en la número tres. Parece que me saluda.'); },
  async alleyOeste(g) { await g.say('jason', 'Un callejón entre la lavandería y el súper. Sale vapor de una rejilla y huele a suavizante. El callejón más limpio del pueblo.'); },
  async carts(g) { await g.say('jason', 'Carritos encajados como un tren. Uno tiene la rueda que hace "clac-clac-clac". Es el que siempre me toca.'); },
  async marketDoor(g) { await g.say('jason', open(g, 22) ? 'Pioneer Foods. Hilo musical, luces que zumban y una pirámide de latas de sopa que nadie se atreve a tocar.' : 'Cerrado. Dentro, una pirámide de latas en la penumbra. Da más miedo que de día.'); },
  async marketWin(g) { await g.say('jason', 'Ofertas: "2X1 EN SOPA", "HUEVOS 89C", "CARNE MISTERIOSA". Bueno, la última pone "MEAT", pero yo sé leer entre líneas.'); },
  async barberPole(g) { await g.say('jason', g.env.night > 0.4 ? 'El poste de barbero gira iluminado. Rojo, blanco y azul, subiendo para siempre. Si lo miras mucho rato te mareas. Lo he mirado mucho rato.' : 'El poste de barbero gira y gira. ¿Adónde van las rayas cuando llegan arriba? Nadie lo sabe. Ciencia.'); },
  async barberDoor(g) { await g.say('jason', open(g, 19) ? 'La barbería de Sal. Revistas de 1977, olor a loción y una radio con béisbol. Mamá dice que me toca cortarme el pelo. Mamá no manda en mi pelo.' : 'Cerrado. En el cristal: "SI ES URGENTE, ES QUE NO ES PELO".'); },
  async officeDoor(g) { await g.say('jason', open(g, 17) ? 'Kessler Insurance. "¿Asegurado contra todo?". Hay un folleto de "seguro contra inundaciones" con la cara de la presa sonriendo.' : 'Cerrado. Las persianas están medio bajadas, como si la oficina tuviera sueño.'); },
  async gumball(g) {
    if (!g.st.flags.gumballOeste) { g.st.flags.gumballOeste = true; await g.say('jason', 'Una máquina de chicles. Meto la mano por debajo por si acaso… ¡Un chicle olvidado! Sabe a fresa y a 1983.'); return; }
    await g.say('jason', 'Diez centavos por bola. No llevo diez centavos. Llevo una pelusa y un tíquet del Rialto.');
  },
  async pharmacyDoor(g) { await g.say('jason', open(g, 23) ? "Pruitt's Drugs & Soda. A la izquierda, jarabes; a la derecha, batidos. El sitio donde te curan y te ponen enfermo a la vez." : 'Cerrado. El neón de las sodas parpadea un rato y se apaga.'); },
  async sodaWin(g) { await g.say('jason', 'La barra de sodas: taburetes rojos, grifos cromados y una copa de helado del tamaño de mi cabeza. El taburete del medio gira solo un poquito.'); },
  async booksDoor(g) { await g.say('jason', open(g, 20) ? 'Page Turner Books. En el escaparate, "Historia de Ashford Falls, tomo I". El tomo II lleva agotado desde 1962. Qué casualidad.' : 'Cerrado. "VOLVEMOS CUANDO TERMINEMOS EL CAPÍTULO".'); },
  async bankDoor(g) { await g.say('jason', open(g, 17) ? 'Cascade Savings. Te regalan una piruleta si abres una cuenta. Tengo 3 dólares y 40 centavos. Mi cuenta sería un chiste.' : 'Cerrado. El reloj del vestíbulo marca las 3:33. Seguro que está parado. Seguro.'); },
  async oPhone(g) { await g.say('jason', 'Una cabina. Alguien ha rayado en el metal: "LLAMA A LA LAVANDERÍA Y PREGUNTA POR LA TRES". No, gracias.'); },
  async elmGate(g) {
    const elm = g.sceneDef('elm');
    if (elm && elm.points && elm.points.fromMayor) return g.goScene('elm', ...elm.points.fromMayor, 'S');
    await g.say('jason', 'Elm Street. Casas con porche, aspersores y perros que te ladran por turnos. Hoy no tengo nada que hacer allí… creo.');
  },
};
