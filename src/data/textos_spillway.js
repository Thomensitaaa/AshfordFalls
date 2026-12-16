// ===== Textos de The Spillway (interior) =====
// Se mezclan en story.js. Roz (camarera y dueña) y Clem (pescador jubilado) son inventados: ver docs/EN_EL_JUEGO.md.
// El bar lleva el nombre del aliviadero de la presa. Con la sequía, el embalse está en mínimos y asoma el campanario
// del pueblo hundido (MAPA): en la barra se apuesta cuánto saldrá para el sábado.
import { pickFresh } from './dialogos.js';
import { STOCK, comprarOHablar } from './tiendas.js';
const J = (g, t) => g.say('jason', t);

// Roz, de pie al final de la barra (16-24 h); Clem, sentado en la barra (17-23 h)
export const NPCS_SPILLWAY = [
  { id: 'roz', sheet: 'mujer4', name: 'Roz', scene: 'spillway', talkR: 3.0, speed: 1.0, spec: { portraitBg: '#2a1410' },
    schedule: [{ from: 0, to: 16, act: 'absent' }, { from: 16, to: 99, act: 'stand', at: 'rozIn', dir: 'S', wanderR: 0.3 }] },
  { id: 'clem', sheet: 'abuelo2', name: 'Clem', scene: 'spillway', speed: 0.7, spec: { portraitBg: '#1a2a2a' },
    schedule: [{ from: 0, to: 17, act: 'absent' }, { from: 17, to: 23, act: 'sit', at: 'clemSeat', dir: 'N' }, { from: 23, to: 99, act: 'absent' }] },
];

export const GREET_SPILLWAY = { roz: 'Refresco y gracias, chico.', clem: 'Shh. Que va ganando.' };

export const ITEMS_SPILLWAY = {
  zarzaparrilla: { name: 'Zarzaparrilla', desc: 'Una botella fría de zarzaparrilla del Spillway. Dulce, con burbujas. Calma el miedo.', stack: true, food: true },
  cacahuetes: { name: 'Bolsa de cacahuetes', desc: 'Cacahuetes salados del cuenco de la barra, en una bolsa de papel. Calman el miedo y dan sed.', stack: true, food: true },
};
export const STOCK_SPILLWAY = {
  roz: {
    hola: 'A ti te sirvo refrescos y cacahuetes. Lo demás, cuando te afeites.',
    items: [
      { id: 'zarzaparrilla', price: 50 },
      { id: 'cacahuetes', price: 25 },
    ],
    sinDinero: 'No te llega, chico. Y no, no te apunto en la cuenta de tu tío.',
    gracias: ['Ahí tienes.', 'Bébetela despacio, que es lo más fuerte que vas a tomar aquí.', 'Invita la casa al hielo.'],
  },
};
Object.assign(STOCK, STOCK_SPILLWAY);

const ROZ = [
  'Esto se llama así por el aliviadero de la presa. Mi padre decía que un bar es eso: por donde se va lo que sobra.',
  'La tele no se apaga. La última vez que la apagué, volvió a encenderse sola a las tres y pico. Desde entonces la dejo y punto.',
  'La porra del campanario va ya por cuarenta dólares. Yo no juego. A mí me da igual cuánto asome: no quiero verlo.',
  'Aquí viene gente que no va al diner. Y al revés. Dot y yo nos llevamos bien precisamente por eso.',
  'Tu tío Ray venía mucho, antes. Se sentaba de espaldas a la tele. Siempre de espaldas.',
  'Los viernes hay billar y peleas. Los jueves solo billar. Hoy es jueves, ¿no? Pues vete antes de las nueve igualmente.',
];
const CLEM = [
  'Cuarenta años pescando en el embalse. Nunca lo había visto tan bajo. Ayer ya se le veían las campanas al campanario.',
  'De crío me decían que de noche, si pegas la oreja al agua, se oyen las campanas del pueblo de abajo. Este año no hace falta ni pegar la oreja.',
  'El abuelo de tu amigo Danny, el guarda de la presa, se sentaba ahí. Decía que el agua tiene memoria. Yo creía que era el whisky.',
  'Hay truchas que no pican desde el 79. Truchas listas. O truchas asustadas.',
  'Shh. Que va ganando.',
];

export const TALK_SPILLWAY = {
  async roz(g) {
    const R = t => g.say('roz', t);
    if (!g.mem('roz').talks) {
      await R('¿Tú no eres el sobrino de Ray? Soy Roz. El bar es mío y la barra también. Hasta las nueve puedes estar: refrescos, billar si no rompes nada y nada de preguntas raras.');
      await R('Bueno. Las preguntas raras, si son buenas, sí.');
      return;
    }
    if (g.st.flags.porraVista && !g.st.flags.rozPorra) {
      g.st.flags.rozPorra = true;
      await J(g, '¿Qué es lo de la porra del campanario?');
      await R('Con la sequía, el embalse está en mínimos y asoma el campanario del pueblo viejo. El que estaba ahí antes de la presa.');
      await R('Se apuesta cuántos palmos se verán el sábado, el día de la Feria. Alguien tachó su apuesta en rojo y escribió debajo "ENTERO". Ni idea de quién fue.');
      return;
    }
    if (await comprarOHablar(g, 'roz')) return;
    await R(pickFresh('talk_roz', ROZ));
  },
  async clem(g) {
    const C = t => g.say('clem', t);
    if (!g.mem('clem').talks) { await C('Clem. Jubilado. Pescador. Aficionado a que gane alguien, me da igual quién. ¿Tú quién eres? No me lo digas, da igual.'); return; }
    await C(pickFresh('talk_clem', CLEM));
  },
};

export const INTERACT_SPILLWAY = {
  async spNeon(g) { await J(g, 'Botellas delante de un espejo y dos neones: "RIVER BOCK" y "ON TAP". En el espejo, entre botella y botella, me veo yo con cara de tener quince años. Porque los tengo.'); },
  async spGrifos(g) { await J(g, 'Tres grifos de latón con mangos de colores. El rojo tiene un papel pegado: "NO VA. NO PREGUNTES".'); },
  async spCacahuetes(g) { await J(g, 'Un cuenco de cacahuetes. Gratis, para que la gente beba más. Conmigo el plan no funciona: me dan sed de zarzaparrilla.'); },
  async spCenicero(g) { await J(g, 'Un cenicero lleno y un cigarro todavía encendido, sin dueño a la vista. El humo sube recto, como si no hubiera aire en el bar.'); },
  async spTele(g) {
    await J(g, 'La tele del soporte. Echa el partido. Nadie lo mira, pero si alguien intenta cambiar de canal, todo el bar protesta.');
    if (g.st.flags.teleBarNieve) await J(g, 'Ahora va bien. Pero cuando se fue a nieve nadie dijo nada, y eso es lo que más me ha asustado.');
  },
  async spPorra(g) {
    await J(g, '"PORRA DEL CAMPANARIO — ¿Cuántos palmos el sábado?". Una lista de nombres y números: 2, 3, 3 y medio, 4…');
    await J(g, 'Una apuesta tachada en rojo y, debajo, con otra letra: "ENTERO". Al lado, alguien ha dibujado con tiza el campanario saliendo del agua.');
    g.st.flags.porraVista = true;
  },
  async spGramola(g) { await J(g, 'Una gramola con canciones country que no conozco: "El tren de las seis", "Mi camioneta y yo", "Bajo el agua". Esa última tiene la tecla gastada.'); },
  async spFotos(g) {
    await J(g, 'Dos fotos viejas: la presa recién hecha y su inauguración, en 1934. Dos hombres con sombrero delante de una cinta.');
    await J(g, 'Debajo, a máquina: "E. DALTON, INGENIERO, Y EL ALCALDE". Dalton. Como mamá. Como yo.');
    g.st.flags.fotoDaltonBar = true;
  },
  async spTrucha(g) { await J(g, 'Una trucha disecada con una placa: "CLEM — 1979 — LA ÚLTIMA QUE PICÓ". La trucha tiene cara de saber algo.'); },
  async spBillar(g) { await J(g, 'Una mesa de billar con el tapete remendado. Faltan dos bolas y nadie sabe dónde están. La lámpara de encima zumba.'); },
  async spDiana(g) { await J(g, 'Una diana con tres dardos. Ninguno en el centro. El que mejor está, está en el verde, que no da puntos.'); },
  async spCartel(g) { await J(g, '"MENORES HASTA LAS 21 H — SOLO REFRESCOS". Alguien ha corregido el 21 a boli con un 19 y otro alguien lo ha vuelto a corregir a 21.'); },
  async spReservado(g) { await J(g, 'Un reservado con la mesa llena de iniciales grabadas a navaja. Hay muchas. Algunas tienen una fecha: 62, 79. Nada de este año. Todavía.'); },
  async spBarriles(g) { await J(g, 'Barriles de cerveza vacíos. Suenan a hueco si les das un golpe. Uno no suena a hueco. No vuelvo a darle.'); },
};
