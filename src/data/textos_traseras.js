// ===== Textos del callejón y de los patios traseros de Elm =====
// Se mezclan en story.js (GREET, TALK, INTERACT).
import { pick } from '../util.js';

const noche = g => g.clock.hour >= 20 || g.clock.hour < 6;

export const GREET_TRASERAS = {
  vince: 'Eh, crío. Si me ves fumando aquí, no me has visto. Si no me ves, tampoco.',
};

export const TALK_TRASERAS = {
  async vince(g) {
    const V = t => g.say('vince', t);
    if (!g.mem('vince').talks) return V('Vince. Cambio los rollos en el Rialto cuando Walt se duerme, o sea, siempre. Y salgo aquí a fumar entre bobina y bobina. Es el mejor trabajo del mundo si no te importa no ver el final de ninguna película.');
    await V(pick([
      '¿Lo de "MK" de las paredes? Lleva ahí desde antes de que yo naciera. Lo repintan. Nadie sabe quién. Ni qué significa. Bueno, todo el mundo tiene una teoría y todas son malas.',
      'No te acerques a la rejilla de noche. No por nada. Es que a veces se oye algo ahí abajo. Como alguien chapoteando. Como alguien jugando.',
      'Ese gato es de nadie. Bueno, es del callejón. Le llamamos Proyector porque se te queda mirando sin parpadear dos horas.',
      'Los del Courier imprimen de madrugada. A las tres y pico paran las máquinas un minuto. Siempre. Dicen que es para engrasarlas.',
      'El garaje del fondo está abierto desde hace una semana. Nadie lo ha alquilado. Nadie lo cierra. Yo no pienso mirar.',
    ]));
  },
};

export const INTERACT_TRASERAS = {
  // ---- callejón ----
  async almacenDoor(g) { await g.say('jason', 'La puerta trasera del almacén de Pioneer Foods. Huele a cartón mojado y a plátanos pasados. Un cartel: "SOLO PERSONAL. ESTO VA POR TI, DARRYL".'); },
  async dumpster1(g) { await g.say('jason', pick(['Un contenedor. Huele exactamente como te imaginas. Un poco peor.', 'Alguien ha tirado un montón de cintas VHS sin etiqueta. Todas rebobinadas hasta el mismo punto. No pienso ponerlas.'])); },
  async courierDoor(g) { await g.say('jason', noche(g) ? 'Dentro rugen las rotativas del Courier. Por la rendija huele a tinta caliente. Mañana el pueblo sabrá lo que pasó hoy. Más o menos.' : 'La imprenta del Courier. La puerta está entornada: se ven rollos de papel enormes y un calendario parado en 1979.'); },
  async dumpster2(g) { await g.say('jason', 'Periódicos viejos atados con cuerda. El de arriba: "CONTINÚA LA BÚSQUEDA". La fecha está arrancada.'); },
  async cat(g) { await g.say('jason', pick(['Un gato negro encima del contenedor. Me mira sin parpadear. Le miro sin parpadear. Pierdo.', 'El gato bosteza y se le ven todos los dientes. Luego mira la rejilla del colector, y se le eriza el lomo.'])); },
  async pasaje(g) { await g.say('jason', 'Un pasadizo estrecho entre dos edificios. Al fondo hay una puerta con una bombilla que no funciona y un cubo de pintura seco. Y otra vez "MK".'); },
  async grate(g) {
    if (!g.mem('rejilla').seen) { g.mem('rejilla').seen = 1; return g.say('jason', 'La rejilla del colector. Sale vapor tibio y huele a río. Abajo se oye agua corriendo, mucha, como si hubiera otro canal debajo del pueblo. Los barrotes están demasiado juntos para meter la mano. O para sacarla.'); }
    await g.say('jason', pick(['El vapor sale a bocanadas, como si algo respirara ahí abajo.', 'Pego la oreja. Agua. Y, muy lejos, una campanilla de bici. Otra vez.', 'Alguien ha dejado caer una moneda dentro. Se oye rebotar… y no llega a caer.']));
  },
  async tapiado(g) { await g.say('jason', 'Un edificio tapiado. Las tablas de la puerta están clavadas desde fuera. Desde fuera, eh. Como si lo que quisieran era que no saliera nada.'); },
  async tag333(g) { await g.say('jason', '"3:33" pintado en azul en el muro. La pintura todavía está fresca. Me miro las manos por si acaso.'); },
  async tagMK(g) { await g.say('jason', pick(['"MK". Las mismas letras que en el callejón del cine. Y en el pasadizo. ¿Unas iniciales? ¿Un aviso?', 'Debajo de la pintada alguien ha rayado con una llave: "NO SE FUE"'])); },
  async rialtoDoor(g) { await g.say('jason', '"STAGE DOOR". La puerta de artistas del Rialto, aunque aquí el único artista es el proyeccionista. Dentro suena la película al revés, amortiguada.'); },
  async dumpster3(g) { await g.say('jason', 'Cubos de palomitas aplastados y un cartel viejo de "NOCHE ROJA" roto por la mitad. A la protagonista le falta la cara. Como a la estatua de la plaza.'); },
  async garaje(g) { await g.say('jason', 'Un garaje con la persiana subida un palmo. Dentro está oscuro y huele a humedad. En el suelo, un charco que no viene de ninguna parte. Se ve un brillo naranja… es solo una bombilla de emergencia. Creo.'); },
  // ---- patios ----
  async max(g) { await g.say('jason', pick(['La caseta vieja de Max. Desde que duerme delante de casa, aquí solo guarda sus pelotas. Están todas mojadas.', 'La cadena está suelta y el cuenco volcado. Los Miller dicen que Max no quiere dormir aquí detrás. Que se pasa la noche ladrándole al canal.'])); },
  async shedDempsey(g) { await g.say('jason', 'La caseta del señor Dempsey. Candado nuevo en una puerta vieja. Por la rendija se ven cañas de pescar… y botas de agua, muchas, de todos los tamaños.'); },
  async pool(g) { await g.say('jason', 'Una piscina hinchable con dos dedos de agua verde y un patito de goma. El patito está mirando hacia el canal. Le doy la vuelta. Al rato está mirando hacia el canal otra vez.'); },
  async cajasJason(g) { await g.say('jason', 'Mis cajas. "JASON – CÓMICS", "JASON – VARIOS", "JASON – NO TOCAR". Mamá las ha sacado al patio porque dentro no caben. Dentro no cabe casi nada nuestro.'); },
  async colada(g) { await g.say('jason', 'La colada de mamá: sábanas, sus batas de trabajo y la camisa roja de cuadros de papá. No la tira. No la ponemos. Solo la lava.'); },
  async porch26(g) { await g.goScene('casaSalon', 3.4, 8.0, 'N'); },
  async swing(g) { await g.say('jason', pick(['El columpio de los Abernathy se balancea. No hace viento. No hay nadie.', 'Lo paro con la mano. Está frío y mojado. Lo suelto y vuelve a empezar, despacito.'])); },
  async ropaNinos(g) { await g.say('jason', 'Ropa de niño tendida en casa de los Abernathy. Pantalones cortos, un chubasquero amarillo. Está chorreando. Creo que nunca se seca.'); },
  async canal(g) { await g.say('jason', pick(['El canal de Elm. El agua baja rápida, clara y fría hacia el embalse. En plena sequía. Nadie en el pueblo lo encuentra raro.', 'En el fondo del canal hay cosas que brillan: chapas, canicas, una llave. Todo quieto, como pegado al fondo.', 'Si te quedas mirando el agua un rato, parece que el que se mueve eres tú.'])); },
  async vacia(g) { await g.say('jason', 'El patio de la casa vacía. La maleza me llega a la cintura. Hay un sendero aplastado que va desde la puerta de atrás hasta el canal. Alguien lo usa. De noche.'); },
  async hole(g) { await g.say('jason', 'A esta valla le falta una tabla, justo a la altura de un crío. Hay un sendero aplastado en la hierba de los dos lados. Alguien pasa por aquí a menudo.'); },
};
