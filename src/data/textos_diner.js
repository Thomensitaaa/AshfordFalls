// ===== Textos de Dot's Diner (interior) =====
// Se mezclan en story.js. Earl (cocinero) y Vern (camionero) son inventados: ver docs/EN_EL_JUEGO.md.
import { pickFresh } from './dialogos.js';
const J = (g, t) => g.say('jason', t);

export const GREET_DINER = { earl: '¡Marchando!', vern: 'Mm.' };

const EARL = [
  'Llevo veinte años en esta plancha. Dot dice que soy parte del mobiliario. Por lo menos no me ha pintado de rojo.',
  'Las tortitas de los jueves llevan un secreto. Si te lo digo, Dot me despide. Y luego me mata. Por ese orden.',
  'El café es gratis para los polis. Mercer se toma cuatro. Luego dice que no duerme.',
  '¿Ves esa nevera? Hace un ruido a las tres y pico de la madrugada. Como si alguien llamara desde dentro. Es el motor. Seguro que es el motor.',
  'Los jueves por la noche viene gente a mirar el cometa con prismáticos. Piden café solo y no hablan conmigo. Yo friego.',
  'Si quieres trabajo, aquí siempre falta alguien que friegue. Paga en tortitas.',
];
const VERN = [
  'Vengo de Medford. Mañana a Portland. Aquí paro por la tarta de manzana. Y porque es el único sitio abierto en cincuenta millas.',
  'Anoche, bajando por la carretera de la presa, vi una luz roja encendiéndose y apagándose en lo alto de la colina. Donde la emisora vieja. Pensaba que esa antena estaba muerta.',
  'En la radio de la cabina, al pasar por aquí, solo se oye estática. Y a veces una cancioncilla. De niños. Apago y ya está.',
  'Tu pueblo es raro, chico. Bonito, pero raro. Nadie mira hacia el embalse. Ni de reojo.',
  'Dot me ha dicho que me vaya antes de que anochezca. Con una sonrisa. Pero me lo ha dicho dos veces.',
];

export const TALK_DINER = {
  async earl(g) {
    const E = t => g.say('earl', t);
    if (g.q && g.q.active && g.q.active('cena') && !g.has('cena')) { await E('¿La cena de Ray? Doble y sin pepinillos, ya está hecha. Te la da Dot, que está fuera en la terraza. Aquí dentro mando yo solo en la plancha.'); return; }
    if (!g.mem('earl').talks) await E('Tú eres el sobrino de Ray, ¿no? Soy Earl. Cocino. No hago cafés, no cobro y no doy conversación. Bueno, a veces la doy.');
    await E(pickFresh('talk_earl', EARL));
  },
  async vern(g) {
    const V = t => g.say('vern', t);
    if (!g.mem('vern').talks) await V('No soy de aquí. Vern. Llevo el camión de la madera. Siéntate si quieres, pero no me robes la tarta.');
    await V(pickFresh('talk_vern', VERN));
  },
};

export const INTERACT_DINER = {
  async dinEarl(g) {
    const n = g.npc && g.npc('earl');
    if (!n || n.state !== 'out') { await J(g, 'No hay nadie en la plancha.'); return; }
    n.face(g.player.x, g.player.y); await TALK_DINER.earl(g, n); g.mem('earl').talks++;
  },
  async dinMenu(g) { await J(g, 'MENÚ: hamburguesa 1,95, tortitas 1,50, tarta 0,95, café 0,40. Debajo, a tiza: "Rellenamos el café gratis. Las tortitas, no. Dot."'); },
  async dinCocina(g) { await J(g, 'La ventanilla de la cocina. Huele a cebolla y a sirope. Un timbre de "ORDER" y una rueda llena de comandas escritas con la letra de Dot.'); },
  async dinCaja(g) { await J(g, 'Una caja registradora que suena como una máquina tragaperras. Pegado al lado: "Se fía a Ray Dalton: 2 semanas de cafés".'); },
  async dinPeriodico(g) {
    await J(g, 'El Ashford Gazette de hoy: "LA FERIA DEL COMETA ABRE ESTE FIN DE SEMANA". Más abajo: "El parque Fairhaven será demolido en mayo".');
    await J(g, 'Y en una esquina, entre anuncios: "Los Miller buscan a su labrador, Max. Color miel. Responde a su nombre".');
  },
  async dinTartas(g) { await J(g, 'Dos tartas bajo campanas de cristal: manzana y cereza. A la de cereza le falta un trozo. Dot dice que la de cereza "se la lleva el cometa". No sé qué significa.'); },
  async dinCafe(g) { await J(g, 'La cafetera, con dos jarras. Una con la tapa naranja (descafeinado) que nadie toca. El café de la otra es tan fuerte que podría arrancar un coche.'); },
  async dinBatidora(g) { await J(g, 'Una batidora verde menta para batidos. Tiene un vaso de metal todavía con restos de fresa.'); },
  async dinTablon(g) {
    await J(g, 'El tablón de corcho. Una nota dice "COMET WATCH: observación del cometa. Jueves a las 21:00, aquí. Traed prismáticos". Hoy es jueves.');
    await J(g, 'Al lado, el cartel de Max, el perro de los Miller, y un "Se vende Chevy, buen estado, pregunte a Gus". La chincheta del cartel del cometa es roja. Las demás son blancas.');
    g.st.flags.cometWatchDiner = true;
  },
  async dinFotos(g) {
    await J(g, 'Fotos enmarcadas. La grande pone "1962": un grupo de vecinos delante del diner, con banderines de la Feria del Cometa. Reconozco a Dot, joven y pelirroja. Y a Gus, con pelo.');
    await J(g, 'Todos llevan el mismo broche en la solapa: un cometa pequeño. Todos miran a la cámara menos una mujer mayor del fondo, que mira hacia el embalse.');
    g.st.flags.fotoDiner1962 = true;
  },
  async dinReservado(g) { await J(g, 'Un reservado con un cartelito: "RSV". Por detrás, a boli: "Jueves noche — no sentar a nadie". Las tazas ya están puestas boca abajo. Siete.'); },
  async dinMesa(g) { await J(g, 'Dos tazas de café a medias y un plato con migas de tortita. Quien estuviera aquí se fue con prisa. La propina está debajo del plato: una moneda de 1962.'); },
  async dinMesa2(g) { await J(g, 'Una mesa limpia junto a la ventana. Desde aquí se ve la terraza, a Dot con su libreta y, al fondo, la luz del Galaxy Arcade.'); },
  async dinGramola(g) {
    await J(g, 'La gramola. Elvis, los Beach Boys, Buddy Holly… nada posterior a 1965. Cuesta 10 centavos la canción.');
    await J(g, 'La tecla B-7 no tiene etiqueta. Alguien la ha tapado con cinta. Mejor no.');
  },
  async dinPerchero(g) {
    if (g.weather && g.weather.raining) { await J(g, 'El perchero, lleno de abrigos mojados. Entre ellos, un chubasquero amarillo de niña, pequeñito.'); return; }
    await J(g, 'Un perchero con una chaqueta de camionero y un chubasquero amarillo de niña, pequeñito. Está empapado. Hoy no ha llovido.');
  },
  async dinReloj(g) { await J(g, 'Un reloj con forma de taza de café. Va cinco minutos adelantado. "Así nadie llega tarde", dice Dot.'); },
};
