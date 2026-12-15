// ===== Textos del Museo de Ashford Falls y de la explanada de la Feria del Cometa =====
// Se mezclan en story.js (GREET, TALK, INTERACT).
import { pick } from '../util.js';

const J = (g, t) => g.say('jason', t);
const presente = (g, id) => (g.npcs || []).find(n => n.id === id && n.state === 'out' && n.scene === g.sceneId);
async function hablar(g, id) { const n = presente(g, id); if (!n) return false; await TALK_FERIA[id](g, n); g.mem(id).talks++; return true; }
const abierto = g => { const h = g.clock.hourAbs % 24; return h >= 10 && h < 18; };

export const GREET_FERIA = {
  guia: 'Bienvenido al Museo de Ashford Falls. La entrada es gratis para menores de doce. ¿Tienes doce? Tienes cara de doce.',
  ashby: '¡Ah, un visitante joven! Pocas cosas me alegran más. Pasa, pasa. El cometa no espera a nadie.',
  voluntaria: '¡Cuidado con los cables! Bueno, no hay cables todavía. Pero cuidado igual.',
};

export const TALK_FERIA = {
  async guia(g) {
    const S = t => g.say('guia', t);
    if (!g.mem('guia').talks) return S('Soy la guía. Bueno, soy la guía los jueves y los viernes. Los sábados soy la que vende las chapas del cometa. Si quieres la visita guiada, empieza por la maqueta. Y no toques la maqueta.');
    await S(pick([
      'La cúpula se abre el sábado, para la Feria. El telescopio es de 1910, lo trajo un astrónomo de Boston que vino a ver el Halley y se quedó. Se quedó para siempre. Está en el cementerio.',
      'El sótano es privado. Ahí guarda el doctor Ashby las piezas que no caben. Yo no he bajado nunca. Ni ganas, la verdad: huele a río.',
      'La maqueta la hizo un señor del pueblo viejo antes de que lo inundaran. Casa por casa. Dicen que tardó once años y que le faltó una. La suya.',
      'Las píldoras de la vitrina son de verdad. En 1910 la gente compraba "píldoras anticometa". No servían para nada. Bueno, para que alguien se hiciera rico.',
      'Si firmas en el libro de visitas, el doctor Ashby lo lee todas las noches. Le gusta saber quién viene. Lo apunta todo.',
    ]));
  },
  async ashby(g) {
    const A = t => g.say('ashby', t);
    const m = g.mem('ashby');
    if (!m.talks) return A('Doctor Leonard Ashby, director de este pequeño templo del pasado. Y tú… espera, no me lo digas. Esa barbilla. Eres un Dalton. El nieto de Karen… no, el hijo. Qué rápido pasa el tiempo. Tu bisabuelo está ahí colgado, en la sala del pueblo. Salúdale de mi parte.');
    await A(pick([
      'El 11 de abril el Halley estará más cerca que nunca. Cada setenta y seis años, como un reloj. La gente piensa que los cometas pasan. No: los cometas vuelven.',
      'La Feria es para los niños, sobre todo. Globos, algodón, el telescopio… Los niños son lo más importante de la Feria. Ven el sábado. Trae a tus amigos. A todos.',
      'Tu bisabuelo era un hombre brillante. Muy brillante. Hundió un pueblo entero para salvarlo. Hay quien dice que salvó otra cosa. Yo solo soy historiador.',
      'La maqueta es mi pieza favorita. Ahí abajo, bajo el embalse, sigue todo: la iglesia, el puente, las casas. Con la sequía, dicen que ya asoma el campanario. Qué ironía, ¿no? El pasado siempre sale a flote.',
      '¿Qué tal tu madre? Dale recuerdos. Hacía mucho que no volvía. Uno siempre vuelve a Ashford Falls. Como el cometa.',
    ]));
  },
  async voluntaria(g) {
    const V = t => g.say('voluntaria', t);
    if (!g.mem('voluntaria').talks) return V('Soy del Comité de la Feria. Bueno, soy el Comité de la Feria: los demás tenían "cosas". Si quieres echar una mano, el sábado necesitamos a alguien con el disfraz de cometa. Da mucho calor. Paga en algodón de azúcar.');
    await V(pick([
      'El escenario lo montamos ayer y ya está torcido. El doctor Ashby dice que da igual, que lo importante es la iluminación. Ha traído unos focos que no sé de dónde ha sacado.',
      'A las 6 del sábado habla el doctor Ashby. Luego hay concurso de disfraces y, cuando anochezca, todos a mirar el cometa por los telescopios. Si las nubes nos dejan.',
      'Lo de la noria es una pena. Antes, desde aquí, se veía encendida por las noches. Desde lo de 1979… bueno. No se habla de lo de 1979. Es una norma del Comité.',
      'Esta explanada antes era huerta. Dicen que por debajo pasa un canal viejo. Cuando hace silencio, se oye el agua. Pero nunca hace silencio, gracias a Dios.',
      '¿Ves esa caseta a medio montar? Es la del tiro al pato. Los patos han desaparecido. Todos. Alguien se ha llevado cuarenta patos de madera. ¿Quién quiere cuarenta patos de madera?',
    ]));
  },
};

export const INTERACT_FERIA = {
  // ---- explanada
  async museoDoor(g) { await J(g, abierto(g) ? 'El museo. Puerta de bronce, columnas, y una pancarta enorme del cometa.' : 'Cerrado. Horario: de 10 a 18. Por el cristal de arriba se ve una lucecita encendida al fondo. Alguien sigue dentro.'); },
  async telescopio(g) { await J(g, 'Un telescopio en su trípode, tapado. Cartelito: "25 CENTAVOS — SÁBADO". Miro por el ocular igual. Negro. Bueno, mi ojo y un poco de tapa.'); },
  async cometaFigura(g) { await J(g, '"¡HOLA!" Un cometa de contrachapado con un agujero para meter la cara. Sonríe demasiado. Los cometas no deberían sonreír.'); },
  async taquilla(g) { await J(g, 'La taquilla de la Feria. "ENTRADA LIBRE — TICKETS PARA ATRACCIONES". Está cerrada con un candado y dentro hay un rollo de tickets amarillos.'); },
  async cartelFeria(g) { await J(g, '"FERIA DEL COMETA — SÁBADO 5 DE ABRIL — 6 PM. Telescopios, algodón, concurso de disfraces. Discurso del Dr. Ashby. ¡Que no se lo pierda ningún niño!"'); },
  async casetaPeluches(g) { await J(g, 'La caseta de premios. Peluches de colores colgados del toldo. Uno es un cometa con ojos. Tiene una etiqueta: "PREMIO GORDO". Es lo más pequeño de la caseta.'); },
  async casetaMedio(g) { await J(g, 'A medio montar: tablones, una caja de herramientas y el toldo enrollado. En un tablón, escrito con tiza: "TIRO AL PATO". No hay ni un pato.'); },
  async casetaAlgodon(g) { await J(g, 'Algodón de azúcar. La máquina está tapada con una sábana. Huele a azúcar quemado de otros años.'); },
  async casetaHotdog(g) { await J(g, 'Perritos calientes. La plancha está fría y hay un cartel: "2 X 1 SI VIENES DISFRAZADO DE COMETA". Hay gente en este pueblo que hará eso. Hay gente que lo hará encantada.'); },
  async casetaCometas(g) { await J(g, 'Cometas de papel para volar. Cometas del cielo, cometas de papel. Este pueblo tiene un solo chiste y lo repite mucho.'); },
  async escenario(g) { await J(g, 'El escenario de la Feria. "HALLEY 86". Un micrófono de pie, un altavoz y dos focos apuntando hacia aquí. El sábado habla el director del museo. Desde aquí arriba se verá a todos los niños del pueblo.'); },
  async fairhavenSign(g) {
    await J(g, 'El camino del parque Fairhaven, cortado con vallas. Cartel: "PARK CLOSED". Debajo, otro más pequeño: "PROPIEDAD DEL CONDADO — DEMOLICIÓN EN JUNIO".');
    await J(g, 'Hoy no. Me espera el videoclub. Y no me apetece meterme en un parque cerrado de noche. Ni de día.');
  },
  async noria(g) { await J(g, 'Allí, detrás de los pinos: la noria de Fairhaven. Parada. Desde 1979, dicen. Una de las bombillas sigue encendida. Una sola. ¿Quién paga esa luz?'); },
  async cupula(g) { await J(g, 'La cúpula del museo, verde de cobre viejo. La rendija está abierta y asoma el telescopio. Apunta al cielo… o al pueblo. Desde aquí no lo sé.'); },
  async feriaRejilla(g) { await J(g, 'Una tapa de alcantarilla en medio del césped. Pego la oreja. Agua. Corriendo despacio, muy abajo. Por aquí no hay río.'); },
  // ---- museo por dentro
  async musMaqueta(g) {
    await J(g, 'El pueblo viejo, antes de 1934. Casitas, el aserradero, la iglesia con su campanario y el puente de trece arcos sobre el río. Placa: "ASHFORD FALLS, 1933".');
    await J(g, 'Junto a la iglesia, alguien ha pintado a mano una crucecita roja. No es de la maqueta: la pintura es más nueva. Me lo apunto.');
    g.st.flags.maquetaCruz = true;
  },
  async musDalton(g) { await J(g, '"ELIAS DALTON — INGENIERO DE LA PRESA (1934)". Bigote, cara seria, ojos de no haber dormido. Tiene mi barbilla. O yo la suya. Me mira como si supiera algo de mí que yo no sé.'); },
  async musFotosPresa(g) { await J(g, 'Fotos de la presa en construcción: cientos de hombres, grúas, barro. En una, un grupo posa delante del pueblo viejo vacío. Nadie sonríe. Uno ha tapado la cara con el sombrero.'); },
  async musPlano(g) { await J(g, 'Un plano a tinta del valle antes de la inundación. El río, el pueblo… y una marca roja en el mismo sitio que la cruz de la maqueta. Lo de "la iglesia" ya empieza a ser mucha casualidad.'); },
  async musVitrinaPresa(g) { await J(g, 'Herramientas de la presa: un pico, una barrena, un casco con lámpara de carburo y un plano enrollado. Cartela: "Donación de la familia Dalton". Pues mira, algo nuestro en un museo.'); },
  async musTaquilla(g) {
    if (await hablar(g, 'guia')) return;
    await J(g, 'La taquilla. Un sello de "VISITADO", folletos del cometa y una campanilla. No hay nadie.');
  },
  async musLibro(g) {
    await J(g, 'El libro de visitas. "¡Precioso!", "Muy educativo", "Mi hijo se ha asustado con el maniquí". Firmo: "Jason D., Elm Street". Ya está. Inmortal.');
    await J(g, 'Paso hojas hacia atrás. Muy atrás. Agosto de 1979: una excursión de verano, ocho firmas de niños con letra redonda. Siete se leen. La octava está borrada con goma, hasta hacer un agujerito en el papel.');
  },
  async musCupula(g) { await J(g, '"CÚPULA — OBSERVATORIO". Cerrada. Por el cristal se ve una escalera de caracol. Un papel: "ABIERTA EL SÁBADO PARA LA FERIA. OBSERVACIÓN DEL COMETA: 25 CENTAVOS".'); },
  async musHorario(g) { await J(g, '"Horario: de martes a domingo, de 10 a 18 h. Lunes cerrado. Grupos escolares, consultar al Dr. Ashby."'); },
  async musSotano(g) { await J(g, '"SÓTANO — PRIVADO". Una cadena cruzada y un candado nuevo, brillante. Es lo más nuevo que hay en todo el museo. Por debajo de la puerta sale aire frío. Y huele a río.'); },
  async musFotos1910(g) { await J(g, 'Fotos de mayo de 1910: el Halley sobre el pueblo viejo, con una cola que cruza medio cielo. En otra, una fila de niños mirando hacia arriba. Alguien ha contado con lápiz en el marco: trece.'); },
  async musManiqui(g) { await J(g, 'Un maniquí vestido de astrónomo de 1910: chistera, levita y prismáticos. Tiene la cara pintada con una sonrisa muy fina. Juraría que antes miraba hacia la maqueta.'); },
  async musMeteorito(g) { await J(g, '"METEORITO DE ASHFORD — cayó en 1910, durante el paso del cometa". Una piedra negra del tamaño de un melón. Está fría. Bueno, no la he tocado. Pero se ve fría.'); },
  async musOrbita(g) { await J(g, 'Un dibujo de la órbita del Halley: una elipse larguísima alrededor del Sol. 1835, 1910, 1986. Alguien ha añadido a lápiz entre 1910 y 1986: "1934 — 1962 — 1979". Esos no son años del cometa.'); },
  async musAshby(g) {
    await J(g, '"DR. L. ASHBY — DIRECTOR". Cristal esmerilado y una lámpara encendida al otro lado. Llamo. Nada.');
    await J(g, 'Desde dentro llega un tic… tic… tic. Metal contra piedra. Despacio, con paciencia. Como alguien que pica una figura en una roca.');
  },
  async musRecuerdos(g) { await J(g, 'Recuerdos de 1910: "PÍLDORAS ANTICOMETA", una máscara antigás, paraguas "a prueba de cola de cometa" y una postal: "Saludos desde Ashford Falls — ¡Sobrevivimos al cometa!". Sobrevivieron. Casi todos.'); },
};
