// ===== Elm Street: saludos, conversaciones e interacciones (se mezclan en story.js) =====
import { pick } from '../util.js';

export const GREET_ELM = {
  dempsey: '¡Eh, chaval! Cuidado con el aspersor, que no distingue.',
  becky: '¡Uno, dos, tres… no me cuentes los saltos, que me desconcentras!',
  abernathy: 'Hola, tesoro. ¿Has merendado? Tienes cara de no haber merendado.',
};

export const TALK_ELM = {
  async dempsey(g) {
    await g.say('dempsey', pick([
      'Treinta años regando este césped. Ni una mala hierba. Bueno, una. Se llama Gerald. Le tengo respeto.',
      'El agua sale más fría que nunca, chico. Y sabe a hierro. Y a… campanas. No me preguntes cómo sabe una campana.',
      'Dicen que el embalse está tan bajo que se ve la iglesia vieja. Yo me bauticé ahí. Ahora es de los peces. Tienen buen gusto.',
      'Mi mujer dice que riego por las noches dormido. Por eso el césped está tan verde. Y yo tan cansado.',
    ]));
  },
  async becky(g) {
    await g.say('becky', pick([
      '¿Sabes la canción del cometa? La canta todo el cole. Nadie sabe quién la inventó. Mi profe se pone blanca cuando la oye.',
      'Toby ladra a la alcantarilla todas las noches a la misma hora. Mamá dice que son ratas. Las ratas no cantan, ¿verdad?',
      'Esta noche he soñado que la calle estaba debajo del agua y todos seguíamos saltando a la comba. Ha molado. Un poco.',
      'Mi récord son 333 saltos. Bueno, 33. Bueno, me lo he inventado. ¡Pero mola el número!',
    ]));
  },
  async abernathy(g) {
    const A = t => g.say('abernathy', t);
    if (!g.mem('abernathy').talks) { await A('Tú eres el chico nuevo del treinta y tres, el sobrino de Ray. Bienvenido a Elm Street, cielo. Aquí nunca pasa nada.'); await A('…Nada que se pueda contar en voz alta, quiero decir.'); return; }
    await A(pick([
      'Los flamencos son Fred y Ginger. Bailan cuando nadie mira. Lo sé porque por las mañanas no están donde los dejé.',
      'Mi Harold veía el Canal 9 cada noche antes de… bueno. Antes. La tele sigue encendiéndose sola a las tres y pico. Qué cosas.',
      'La casa de al lado lleva vacía desde el 79. Los Fenwick se fueron sin llevarse ni los platos. Y aun así, a veces hay luz.',
      'Tu madre trabaja demasiado, tesoro. Si necesitáis algo, yo tengo tarta de ruibarbo. Siempre. No sé hacer otra cosa.',
    ]));
  },
};

const J = (g, t) => g.say('jason', t);
export const INTERACT_ELM = {
  async jasonDoor(g) {
    const h = g.clock.hourAbs;
    if (h < 21.8) return J(g, pick(['Mi casa. Bueno, la casa. Todavía huele a cajas de mudanza. Y aún no he acabado el turno: si entro, mamá me pregunta por qué no estoy en el videoclub.',
      'Mamá ha dejado una nota en la puerta: "Cena en la nevera. Rebobina tú también, cariño". Muy graciosa. Primero, el turno.']));
    return J(g, 'La luz del porche está encendida. Mamá la deja así hasta que llego. Todavía no… primero tengo que terminar lo del tío Ray.');
  },
  async jasonMail(g) {
    if (g.st.flags.elmMail) return J(g, 'Solo publicidad. "¡LLEGA EL COMETA! ¡TELESCOPIOS A PLAZOS!". El cometa ya pagó al contado.');
    g.st.flags.elmMail = true;
    await J(g, 'Facturas para mamá, un folleto de pizzas… y una carta para mí. Sin sello. Sin remite.');
    await J(g, 'Dentro solo hay un papel mojado. Pone "33" en lápiz. Mi número de casa. O una hora. Vale, no pienso dormir.');
  },
  async jasonBike(g) { await J(g, pick(['Mi bici. Roja, rápida y con una rueda que hace "clic" cada vuelta. Hoy voy andando: el tío Ray dice que en el centro la roban hasta los patos.', 'La pata de cabra está doblada. Igual que mi moral desde que nos mudamos.'])); },
  async jasonWindow(g) { await J(g, g.env && g.env.night > 0.5 ? 'Se ve a mamá en el sofá con la tele puesta. Está dormida. La tele, no.' : 'El salón, lleno de cajas. Mamá ha etiquetado una como "COSAS DE JASON (NO TOCAR)". La ha tocado.'); },
  async elmDog(g) {
    g.ui.bubbleAt(52.2, 4.4, '¡GUAU!', 1.6);
    await J(g, pick(['Toby. Pequeño, peludo y convencido de que es un lobo. Me ladra como si le debiera dinero.', 'Le tiendo la mano. Me la huele, se calla y mira fijamente hacia la alcantarilla. Gracias, Toby. Muy tranquilizador.']));
  },
  async maxHouse(g) { await J(g, '"MAX". La caseta de los Miller. La cadena está suelta y el cuenco lleno de agua… aunque no ha llovido. Tres días sin el perro, dicen.'); },
  async elmFlyer(g) {
    await J(g, '"¿HAS VISTO A MAX? Perro pastor, cariñoso, responde a su nombre y a la palabra GALLETA. Visto por última vez junto a la alcantarilla de Elm".');
    await J(g, 'Alguien ha escrito debajo, con otra letra: "ESTÁ ABAJO". Genial. Fantástico. Estupendo.');
  },
  async elmSprinkler(g) { await J(g, 'El aspersor del señor Dempsey. El agua está helada y huele a lago. El lago está a seis kilómetros.'); },
  async elmFlamingo(g) { await J(g, pick(['Un flamenco de plástico. Me mira con un ojo. Con el otro también, pero desde el otro lado.', 'Juraría que esta mañana estaba en el otro lado del jardín.'])); },
  async elmForSale(g) { await J(g, '"FOR SALE". El cartel está descolorido y la agencia cerró en 1981. Nadie compra la casa. Nadie la vende tampoco, al parecer.'); },
  async vaciaDoor(g) {
    if (g.env && g.env.night > 0.5) return J(g, 'Hay luz arriba. Hay una sombra en la ventana. La casa lleva vacía desde 1979. Me voy a dar la vuelta muy despacito.');
    await J(g, 'La puerta está cerrada con un candado oxidado. En el felpudo pone "BIENVENIDOS". Qué optimista.');
  },
  async elmDrain(g) { await J(g, 'Se oye agua corriendo ahí abajo. Mucha agua. En plena sequía. Y algo más… como un timbre de bici, muy lejos.'); },
  async elmDeadEnd(g) { await J(g, '"DEAD END". Fin de la calle. Detrás solo hay bosque y una pista que baja hacia el embalse. Mamá me ha prohibido ir. Mamá tiene razón. Por una vez.'); },
  async elmBarrier(g) { return INTERACT_ELM.elmDeadEnd(g); },
  async elmHoop(g) { await J(g, 'La canasta de los Abernathy. No tienen hijos. La señora Abernathy dice que "es para cuando vuelvan". No he preguntado quiénes.'); },
  async elmDoor(g, it) {
    const lines = [
      ['Llamo. Se oye una radio dentro: "…y el nivel del embalse sigue bajando". Nadie abre.', 'La puerta de los Miller tiene una foto de Max pegada con celo. Mejor no molestar.'],
      ['El felpudo del señor Dempsey dice "LIMPIA TUS PIES". Debajo, más pequeño: "Y TUS PENSAMIENTOS". Vale.', 'Huele a tarta quemada y a aceite de motor. Una combinación muy de este barrio.'],
      ['Toco el timbre de los Abernathy. Suena "Para Elisa". Tres veces. No lo he tocado tres veces.', 'Hay un cartel: "NO SE ADMITEN VENDEDORES NI COMETAS". Ella sabrá.'],
      ['Desde dentro, la señora Becker grita "¡BECKY, A CENAR!". Yo no soy Becky. Me voy.', 'La tele de los Becker está tan alta que se oye el anuncio entero de los cereales. Tienen dibujos. Me gusta.'],
    ];
    await J(g, pick(lines[it.house] || lines[0]));
  },
};
