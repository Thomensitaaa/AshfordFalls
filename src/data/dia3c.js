// ===== Día 3 (sábado 5 de abril de 1986) · Capítulo 2 · tramo 3: Ray es R.V. (18:15–00:00) =====
// Tras el discurso, Kevin lleva a Marcus a casa y la pandilla queda en el Galaxy Arcade a las 21:00.
// · Feria de noche: los telescopios (25 ¢): el cometa… y la bombilla roja de la noria.
// · 21:00, arcade: un hombre juega a COMET RUN sin mirar la pantalla, bate el récord y teclea «RV.». Es Ray.
// · Sótano de casa: la caja «RAY — NO ABRIR»: carné del instituto (Raymond Vance Dalton), un pase de El Túnel
//   y una canica azul.
// · Rewind Video con luz: Ray cuenta a medias (El Túnel con 15 años, «éramos más de siete», el chico de las gafas
//   cuyo nombre no le sale) y se cierra con Ashby. Les prohíbe Fairhaven, les encierra y sale «a hablar con alguien».
// · Huida: solo Kevin cabe por la rejilla de la trastienda; baja por fuera y abre con la llave de la maceta.
// COMET RUN jugable: data/cometrun.js. Lo inventado está en docs/EN_EL_JUEGO.md como provisional.
import { pick } from '../util.js';
import { formarPandilla, colocarPandilla } from '../engine/pandilla.js';
import { finalD2 } from './dia3_estado.js';
import { partida, records, apuntar, tablaTexto } from './cometrun.js';
import { fmt } from './tiendas.js';
import { empezarTramo4D3 } from './dia3d.js';

const S = (id, g, t) => g.say(id, t);
const J = (g, t) => g.say('jason', t);
const N = (g, t) => g.say(null, t);
const R = (g, t) => g.say('ray', t);

export const INICIO_D3T3 = 18 * 60 + 15;
const CITA = 21 * 60, FIN_D3T3 = 23 * 60 + 55;
const tramo3 = g => g.clock.day === 3 && !g.st.free && !!g.st.flags.c2T3 && !g.st.flags.c2Fin3;
const SIN_KEVIN = ['jason', 'danny', 'carla'];

export const QUESTS_D3C = {
  c2_arcade: 'Galaxy Arcade a las 21:00: Kevin os espera dentro (Calle Mayor)',
  c2_caja: 'El sótano de casa: la caja del tío Ray, «NO ABRIR» (Elm Street)',
  c2_ray: 'Hay luz en Rewind Video. Ray está dentro',
  c2_huida: 'Ray os ha encerrado en el videoclub. Buscad una salida (solo Kevin cabe por la rejilla de la trastienda)',
};

export const DOCS_D3C = {
  carneRay: { title: 'Carné del instituto (1979)', text: 'ASHFORD FALLS HIGH SCHOOL · CURSO 1978–79\nRAYMOND VANCE DALTON · 9º grado\n\nUna foto de carné: Ray con quince años, sin bigote, flequillo y cara de no haber dormido.\n\nEn la misma caja: un pase de «THE TUNNEL — 1 RIDE» con el sello del 14 de agosto de 1979 y una canica azul.\n\nR.V. Raymond Vance. Nadie en el pueblo conocía su segundo nombre.' },
};

// ---------------------------------------------------------------- Ray: dónde está esta noche (cada fotograma)
function poner(g, id, sc, o, forzar) {
  const n = g.npc(id); if (!n) return;
  const want = sc || n.def.scene || 'street';
  let llega = false;
  if (n.scene !== want && (forzar || g.sceneId !== n.scene)) { n.scene = want; n.actKey = null; llega = !forzar && g.sceneId === want; }
  const cur = n.def.override && n.def.override.key;
  if (o || (cur && String(cur).startsWith('c2'))) { if (cur !== (o && o.key)) { n.def.override = o; n.actKey = null; } }
  if (llega) n.snap();
}
function colocarRay(g, forzar) {
  if (g.clock.day !== 3 || g._c2Arc || (g.st.flags.c2T4 && !g.st.flags.c2Fin4)) return;   // en el tramo 4 manda dia3d
  const F = g.st.flags, fuera = { act: 'absent', key: 'c2rayX' };
  if (!tramo3(g)) return poner(g, 'ray', null, null, forzar);
  if (!F.c2RayArcade) return g.clock.t >= CITA ? poner(g, 'ray', 'arcade', { act: 'stand', at: 'kevArc', dir: 'N', key: 'c2rayA' }, forzar) : poner(g, 'ray', 'video', fuera, forzar);
  if (!F.c2Encierro && F.c2Carne) return poner(g, 'ray', 'video', { act: 'stand', at: 'rayCounter', dir: 'E', key: 'c2rayV' }, forzar);
  poner(g, 'ray', 'video', { act: 'absent', key: 'c2rayF' }, forzar);
}

// ---------------------------------------------------------------- empezar (desde el menú del fin del tramo 2)
export async function empezarTramo3D3(g) {
  g.ui.closeMenu(); g.ui.hideCard();
  g.locked = true; // nada de interacciones mientras sale la tarjeta
  const F = g.st.flags; F.c2T3 = true; F.c2Fin3 = false; g.st.free = false;
  for (const k in g.qs) if (g.qs[k] === 'active') g.qs[k] = 'done';
  g.clock.day = 3; g.clock.t = INICIO_D3T3; g.clock.cap = CITA; g.clock.speed = 1;
  g.weather.mode = 'clear';
  colocarRay(g, true);
  g.loadScene('feria', 47.5, 12.6, 'W');
  formarPandilla(g); colocarPandilla(g); g.snapCamera();
  g.ui.hud(false);
  await g.ui.card('<h2>Día 3 · tramo 3</h2><p>R.V.</p><p class="small">18:15</p>', 2400);
  g.ui.hideCard(); g.ui.hud(true);
  await g.ui.fade(0, 900);
  g.locked = true;
  await N(g, 'La gente se dispersa hacia las casetas. El sol se esconde detrás de la noria.');
  await S('kevin', g, 'Mi madre me ha dado la orden: Marcus en casa antes de que anochezca. Le llevo, le meto en la cama y le cuento algo aburrido.');
  await S('kevin', g, 'A las nueve, en el Galaxy. Lou cierra a las diez y los sábados se queda poca gente. Es el mejor rato para jugar sin críos pegajosos.');
  await S('carla', g, 'Tú eres el crío pegajoso, Kevin.');
  await S('kevin', g, 'Y a mucha honra. A las nueve.');
  formarPandilla(g, SIN_KEVIN); colocarPandilla(g);
  await S('danny', g, 'Esta noche abren la cúpula y ponen los telescopios. Si queremos mirar el cometa, es ahora o en 2061.');
  g.q.activate('c2_arcade');
  g.locked = false;
  g.save();
}

// ---------------------------------------------------------------- 21:00, el Galaxy Arcade
async function escenaArcade(g) {
  const F = g.st.flags; if (g._c2Arc) return; g._c2Arc = true; g.locked = true;   // mientras dura, colocarRay no le toca
  const ray = g.npc('ray'); if (ray) { ray.def.override = { act: 'stand', at: 'kevArc', dir: 'N', key: 'c2rayA' }; ray.scene = 'arcade'; ray.actKey = null; ray.snap(); ray.actKey = 'c2rayA'; ray.x = 8.5; ray.y = 1.75; ray.dir = 'N'; ray.waitT = 999; ray.chatCD = 999; ray.bubbleCD = 999; }
  g.player.x = 4.2; g.player.y = 6.2; g.player.dir = 'E';
  formarPandilla(g); colocarPandilla(g); g.snapCamera();
  await N(g, 'Kevin ya está dentro, agachado detrás del air hockey. Nos hace señas como un comando.');
  await S('kevin', g, 'Chsss. Agachaos. Mirad quién está en MI máquina.');
  await N(g, 'Un hombre con cazadora juega a COMET RUN. Mueve el mando rápido, sin pausa. Tiene la cabeza girada hacia el suelo. No mira la pantalla.');
  g.audio.play('arcade');
  await S('danny', g, 'No está mirando. Está jugando a ciegas. Eso es estadísticamente imposible.');
  await S('kevin', g, 'Noventa mil… noventa y cinco… Va a pasar el récord. Va a pasar el récord de R.V.');
  g.audio.play('quest');
  await N(g, '«NEW HIGH SCORE». El hombre escribe sin mirar, con tres golpes secos: R… V… punto.');
  apuntar(g, 'RV.', 103300);
  await S('kevin', g, 'Es él. Es R.V. EN PERSONA. Llevo tres años intentando ganar a este tío.');
  await N(g, 'El hombre se gira hacia la puerta, aún con la vista en el suelo. El neón le da en la cara: bigote, cazadora verde.');
  await J(g, '…Es el tío Ray.');
  if (ray) { ray.def.override = { act: 'absent', key: 'c2rayX2' }; ray.actKey = 'c2rayX2'; ray.waitT = 0; ray.hide('absent'); }
  F.c2RayArcade = true; g._c2Arc = false;
  g.audio.play('door');
  await N(g, 'Ray sale sin vernos. La campanilla de la puerta tintinea.');
  await S('carla', g, '¿Tu tío? ¿El del videoclub? ¿El de «rebobina, sé amable»?');
  await S('kevin', g, 'R.V. es tu TÍO. Llevo tres años intentando ganar a tu tío. Necesito sentarme.');
  await J(g, 'En el sótano de casa hay una caja suya. «RAY — NO ABRIR». Me paso el día preguntándome qué hay dentro. Ya va siendo hora.');
  g.q.done('c2_arcade'); g.q.activate('c2_caja');
  g.clock.cap = FIN_D3T3;
  g.locked = false;
  g.save();
}

// ---------------------------------------------------------------- la caja de Ray
async function cajaRay(g) {
  const F = g.st.flags; F.c2Carne = true;
  await J(g, 'La caja de Ray. «RAY — NO ABRIR». Lo siento, tío Ray.');
  g.audio.play('pickup');
  await N(g, 'La cinta del precinto está tan vieja que se despega sola. Dentro: tebeos, una gorra de los Mariners, un walkman sin tapa…');
  await J(g, 'Y debajo, en un sobre: un carné del instituto. 1979. «RAYMOND VANCE DALTON». Con quince años, sin bigote.');
  await J(g, 'Raymond Vance. R. V.');
  await J(g, 'En el sobre hay más: un pase de «THE TUNNEL — 1 RIDE» con el sello del 14 de agosto de 1979. Y una canica azul. La que rodaba.');
  g.addDoc('carneRay');
  await S('kevin', g, 'Nadie en el pueblo sabía su segundo nombre. NADIE. Lou cree que R.V. es un fantasma.');
  await S('danny', g, 'Un pase de El Túnel del 14 de agosto. El día de los siete.');
  await S('carla', g, 'Tu tío estaba allí, Jason. Estuvo dentro.');
  await J(g, 'Cuando hemos pasado por la Calle Mayor, había luz en el videoclub. Hoy cerraba a las doce. Está ahí.');
  g.q.done('c2_caja'); g.q.activate('c2_ray');
  g.save();
}

// ---------------------------------------------------------------- Rewind Video: Ray cuenta (a medias) y os encierra
async function escenaRay(g) {
  const F = g.st.flags; F.c2RayHabla = true; g.locked = true;
  colocarRay(g, true);
  const ray = g.npc('ray'); if (ray) { ray.actKey = null; ray.snap(); ray.chatCD = 999; ray.bubbleCD = 999; }
  await R(g, 'Está cerrado… ¿Jason? ¿Qué hacéis aquí a estas horas? ¿Vuestras madres saben…?');
  const c = await g.ask('jason', '…', ['Enseñarle el carné.', '«Te hemos visto en el Galaxy, R.V.»']);
  if (c === 0) { await N(g, 'Jason deja el carné encima del mostrador. Ray lo mira mucho rato sin tocarlo.'); await R(g, 'Eso estaba en una caja que ponía «no abrir». En mayúsculas.'); }
  else { await R(g, '…'); await R(g, 'Nadie sabe que soy yo. Nadie. Lou cree que soy un fantasma. Me gustaba más así.'); }
  await S('kevin', g, '¿Cómo juegas sin mirar la pantalla?');
  await R(g, 'Desde 1979 hay cosas en las pantallas que no quiero ver. Aprendí a jugar de oído. Los cometas hacen un ruidito antes de llegar. Clic. Ahí está.');
  await S('carla', g, 'Estuviste en El Túnel.');
  await R(g, '…Sí. Tenía quince años. Era la excursión de verano. Yo iba con los pequeños: me pagaban dos dólares por vigilarlos.');
  await R(g, 'Éramos más de siete. Eso lo sé. En los carteles salen siete. Pero éramos más.');
  await R(g, 'Había un chico con gafas. Pelo negro, flequillo. Se reía como un pato. Se sentó conmigo en la barca.');
  await R(g, 'Y no me sale su nombre. Lo tengo aquí, en la punta de la lengua, desde hace siete años. Y no sale. Nadie se acuerda de él. Como si no hubiera existido.');
  await S('danny', g, '¿Y el doctor Ashby? El museo organizaba la excursión, ¿no?');
  await R(g, 'No. De Ashby no. Ni hoy ni nunca. ¿Me oís?');
  await J(g, 'Hoy, en el escenario, ha dicho una cosa bajito. «Cada vez que vuelve el cometa, el pueblo devuelve lo que le prestó.»');
  await N(g, 'Ray se pone blanco. Se le cae el carné de la mano.');
  await R(g, 'Esa frase ya la he oído. No me acuerdo dónde. No quiero acordarme.');
  await S('kevin', g, 'El lunes tiran Fairhaven. Si hay algo en El Túnel, tenemos que entrar antes…');
  await R(g, '¡NO!');
  await R(g, 'Ni se os ocurra acercaros a Fairhaven. Ni esta noche ni nunca. ¿Lo entendéis? Yo entré con ocho críos. Salí solo.');
  await R(g, 'Esta noche dormís aquí. Todos. Llamo a vuestras casas: «fiesta de pijamas en el videoclub». Hay sofá, palomitas y ochocientas películas.');
  await N(g, 'Ray llama por el teléfono del mostrador. Cuatro llamadas cortas. Ninguna madre pone pegas: es Ray.');
  await R(g, 'Tengo que hablar con alguien. Vuelvo en una hora. Y cierro por fuera.');
  if (ray) { ray.def.override = { act: 'absent', key: 'c2rayF' }; ray.actKey = 'c2rayF'; ray.hide('absent'); }
  g.audio.play('door'); setTimeout(() => g.audio.play('switch'), 400);
  await N(g, 'La persiana baja de golpe. Clac: el candado, por fuera.');
  F.c2Encierro = true;
  await S('carla', g, '«Hablar con alguien.» A las once de la noche. ¿Con quién habla tu tío a las once de la noche?');
  await S('danny', g, 'Tiene que haber otra salida. Siempre hay otra salida. Es una norma de los edificios.');
  g.q.done('c2_ray'); g.q.activate('c2_huida');
  g.locked = false;
  g.save();
}

// ---------------------------------------------------------------- la huida por la rejilla
async function huida(g) {
  const F = g.st.flags; F.c2Huida = true; g.locked = true;
  await S('kevin', g, 'Apartad. Esto es lo mío. Si no vuelvo, mis cómics para Marcus. Menos el número 1 de Cosmic Cop: ese, enterradlo conmigo.');
  await g.ui.fade(1, 700);
  g.audio.play('door');
  await N(g, 'Kevin se mete en el conducto como una lombriz. Se oye un golpe, un «¡ay!», un golpe más… y luego sus pasos por el tejado.');
  await N(g, 'Un minuto después, el ruido del candado, desde la calle.');
  g.clock.t = Math.max(g.clock.t, 23 * 60 + 50);
  g.loadScene('street', 14.5, 5.4, 'S');
  formarPandilla(g); colocarPandilla(g); g.snapCamera();
  await g.ui.fade(0, 700);
  await S('kevin', g, 'Ray esconde la llave de repuesto en la maceta de la puerta. Lo sé desde hace un año. Nunca la he usado. Bueno: una vez.');
  await S('danny', g, 'Ha dicho «vuelvo en una hora». Nos quedan menos de cuarenta minutos.');
  await S('carla', g, 'Fairhaven. Ahora. Antes de que lo tiren. Y antes de que vuelva tu tío.');
  await J(g, 'Ray salió solo de El Túnel. Nosotros vamos a entrar juntos. Y vamos a salir juntos.');
  F.c2Fin3 = true;
  for (const q of ['c2_arcade', 'c2_caja', 'c2_ray', 'c2_huida']) if (g.q.active(q)) g.q.done(q);
  await g.ui.fade(1, 900);
  g.ui.hud(false);
  const f = finalD2(g);
  const TXT = {
    salvado: 'Tommy duerme con la gorra puesta. Ray habla con alguien en algún sitio. Detrás de los árboles, la bombilla roja de la noria sigue encendida.',
    perdida: 'En Elm baja, una corona blanca. Ray habla con alguien en algún sitio. Detrás de los árboles, la bombilla roja de la noria sigue encendida.',
    perdido: 'En el embalse, nadie. Ray habla con alguien en algún sitio. Detrás de los árboles, la bombilla roja de la noria sigue encendida.',
  }[f === 'perdidoInfo' ? 'perdido' : f];
  const top = records(g)[0];
  await g.ui.card(`<h2>Día 3 · fin del tramo 3</h2><p>${TXT}</p><p class="small">R.V. = Raymond Vance Dalton · COMET RUN: ${top.n} ${top.s.toLocaleString('es-ES')}</p><p>Continuará — Fairhaven, de noche.</p>`, 600);
  g.ui.openMenu([{ label: 'Seguir con el tramo 4 (Fairhaven de noche)', fn: () => empezarTramo4D3(g) }, { label: 'Seguir explorando (modo libre)', fn: () => g.freeMode() }, { label: 'Volver al título', fn: () => g.toTitle() }], 'Día 3');
}

// ---------------------------------------------------------------- cada fotograma
export function updateTramo3D3(g, dt) {
  if (g.clock.day !== 3) return;
  colocarRay(g);
  if (!tramo3(g)) return;
  const F = g.st.flags, p = g.player;
  // encerrados: la persiana está echada
  if (F.c2Encierro && g.sceneId === 'video' && p.y > 8.95) {
    p.y = 8.95;
    if (!(g.R.time < (g._c2Persiana || 0))) { g._c2Persiana = g.R.time + 6; g.ui.toast('La persiana está echada. El candado, por fuera.', 'quest'); }
  }
  if (g.mode !== 'play' || g.locked || g.ui.dlgOpen || g.busyInteract || g.mini) return;
  if (g.sceneId === 'arcade' && !F.c2RayArcade) {
    if (g.clock.t >= CITA) { escenaArcade(g); return; }
    if (!g._c2EsperaArc) {
      g._c2EsperaArc = true;
      (async () => {
        g.locked = true;
        await J(g, 'Kevin todavía no ha llegado. Quedamos a las nueve.');
        const c = await g.ask('jason', '¿Esperamos aquí?', ['Esperar a las nueve.', 'Dar una vuelta antes.']);
        g.locked = false;
        if (c === 0) { g.clock.t = CITA; escenaArcade(g); }
      })();
    }
  } else if (g.sceneId !== 'arcade') g._c2EsperaArc = false;
  if (g.sceneId === 'video' && F.c2Carne && !F.c2RayHabla) { escenaRay(g); return; }
  if (g.sceneId === 'video' && F.c2RayArcade && !F.c2Carne && !F.c2VideoVacio) { F.c2VideoVacio = true; J(g, 'El videoclub está a oscuras. Ray no está. Primero, la caja del sótano.'); }
}

// ---------------------------------------------------------------- objetos y charlas
export function envolverDia3c(INTERACT) {
  const wrap = (obj, id, fn) => { const o = obj[id]; obj[id] = async (g, x) => { if (await fn(g, x)) return; if (o) return o(g, x); }; };
  const on = g => tramo3(g);

  // la caja del sótano
  wrap(INTERACT, 'coCajaRay', async g => {
    if (!on(g) || !g.st.flags.c2RayArcade) return;
    if (!g.st.flags.c2Carne) { await cajaRay(g); return true; }
    await J(g, 'La caja de Ray, abierta. Tebeos, la gorra de los Mariners y un hueco donde estaba el sobre.'); return true;
  });
  // la rejilla de la trastienda del videoclub
  INTERACT.rejillaVideo = async g => {
    if (!(on(g) && g.st.flags.c2Encierro)) { await J(g, 'Una rejilla de ventilación, arriba, en la pared de la trastienda. Sale aire de la calle.'); return; }
    if ((g.player.id || 'jason') !== 'kevin') {
      await S(g.player.id || 'jason', g, pick(['Una rejilla de ventilación. Yo no quepo ni de lado.', 'Por ahí no paso. Kevin sí. Kevin cabe por cualquier sitio.']));
      if (!g.st.flags.c2RejillaPista) { g.st.flags.c2RejillaPista = true; await S('kevin', g, 'Eso es trabajo para un profesional. Déjame a mí (Q).'); }
      return;
    }
    await huida(g);
  };
  // los telescopios de la Feria, por la noche
  wrap(INTERACT, 'telescopio', async g => {
    if (!on(g)) return;
    if (g.clock.hourAbs < 19.75) { await J(g, 'Todavía hay demasiada luz. «OBSERVACIÓN DEL COMETA AL ANOCHECER — 25 CENTAVOS».'); return true;}
    const c = await g.ask('jason', `Mirar por el telescopio: ${fmt(25)}.`, ['Mirar.', 'Ahora no.']);
    if (c !== 0) return true;
    if (g.money < 25) { await J(g, 'No me llega. Ni para mirar el cielo. Qué pueblo.'); return true; }
    g.spend(25);
    await N(g, 'Un ojo en el ocular. Al principio, negro. Luego, una mancha borrosa con una cola muy fina, como una pincelada de leche.');
    await J(g, 'El Halley. Setenta y seis años de viaje para venir a vernos. Es más pequeño de lo que pensaba. Y más frío.');
    if (!g.st.flags.c2Noria) {
      g.st.flags.c2Noria = true;
      await N(g, 'Al soltar el telescopio, se gira solo hacia el este. Hacia la noria de Fairhaven.');
      await J(g, 'La bombilla roja. Y en la góndola de arriba… alguien sentado. Pequeño. Con gafas. Parpadeo, y ya no está.');
    }
    return true;
  });
  // COMET RUN en el arcade (cualquier día) y en el videoclub (con moneda)
  wrap(INTERACT, 'arcCometRun', async g => {
    if (g.npc('kevinArc') && g.npc('kevinArc').state === 'out') return;
    const c = await g.ask(g.player.id || 'jason', `COMET RUN. «INSERT COIN». Una ficha: ${fmt(25)}.`, ['Jugar.', 'Ahora no.']);
    if (c === 0) await partida(g, 'arcade');
    return true;
  });
  wrap(INTERACT, 'arcadeVideo', async g => {
    if (!g.has('moneda')) return;
    await partida(g, 'video');
    g.side('sq_record', 'done');
    await J(g, records(g)[0].n === 'RV.' ? '¿Otra vez R.V.? Siempre R.V.' : 'Por fin alguien por encima de R.V.');
    return true;
  });
  wrap(INTERACT, 'arcHiScores', async g => {
    await J(g, 'La tabla de récords de COMET RUN: ' + tablaTexto(g) + '.');
    if (!g.st.flags.pipRecord) { await J(g, '«PIP — 00333». ¿Trescientos treinta y tres puntos? En COMET RUN todo da múltiplos de cincuenta. Esa puntuación no se puede hacer.'); g.st.flags.pipRecord = true; }
    return true;
  });
}
