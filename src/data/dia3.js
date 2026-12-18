// ===== Día 3 (sábado 5 de abril de 1986) · Capítulo 2 · El Túnel · tramo 1: la mañana después (09:00–12:00) =====
// Jason se despierta solo (la pandilla ha dormido cada uno en su casa). Mamá vuelve del turno y abre la puerta al
// agente Mercer: alguien vio cuatro linternas en el embalse de madrugada. Lo que cuenta cambia con el final del Día 2
// (flag d2Final): Tommy en casa con barro · Tommy encontrado en la orilla · Tommy desaparecido y batida a las diez.
// Jason miente o cuenta la verdad (st.rel.mercer: la confianza de Mercer, para la comisaría del domingo).
// Después: Elm baja cambia según el final, la cabina de la Calle Mayor suena (la voz de la otra noche) y la pandilla
// espera en la explanada de la Feria a las 12:00 (fin del tramo).
// Lo inventado está en docs/EN_EL_JUEGO.md como provisional.
import { pick } from '../util.js';
import { formarPandilla, deshacerPandilla, colocarPandilla } from '../engine/pandilla.js';
import { finalD2, tommyMuerto, tommyDesaparecido, tommyEnCasa } from './dia3_estado.js';
import { empezarTramo2D3 } from './dia3b.js';

const J = (g, t) => g.say('jason', t);
const S = (id, g, t) => g.say(id, t);
const VOZ = (g, t) => g.say('???', t, { pitch: -220 });
const H = (g, t) => S('hank', g, t), M = (g, t) => S('karen', g, t);

export const INICIO_D3 = 9 * 60;
export const FIN_D3T1 = 12 * 60;
const PANDILLA_LLEGA = 11.5 * 60;
const tramo1 = g => g.clock.day === 3 && !g.st.free && !g.st.flags.c2Fin1;

export const QUESTS_D3 = {
  c2_puerta: 'Baja al salón: alguien llama a la puerta',
  c2_briggs: g => tommyEnCasa(g) ? 'Pasa por casa de los Briggs a ver a Tommy (Elm baja)' : tommyMuerto(g) ? 'Elm baja: la casa de los Briggs' : 'La batida sale de Elm baja a las diez',
  c2_feria: 'La pandilla te espera en la explanada de la Feria a las 12:00 (Calle Mayor este → la Feria)',
};

export const DOCS_D3 = {
  tarjetaMercer: { title: 'Tarjeta del agente Mercer', text: 'OFICINA DEL SHERIFF DEL CONDADO DE ASHFORD\nAgente H. Mercer\nTel. 555-0119\n\nPor detrás, a bolígrafo, con letra apretada:\n«Si te acuerdas de algo. O si alguien más empieza a andar dormido. A cualquier hora.»' },
  cartelTommy: { title: 'Cartel: DESAPARECIDO', text: 'DESAPARECIDO\n\nTOMMY BRIGGS · 8 años\nVisto por última vez el viernes 4 de abril por la noche, en su casa de Elm Street.\nLlevaba pijama de rayas y una gorra de béisbol roja. Iba descalzo.\n\nCualquier información: Oficina del Sheriff, 555-0119.\n\n(La foto es del colegio. Tommy sale sonriendo, con un diente menos.)' },
};

export const GREET_D3 = {};

// ---------------------------------------------------------------- quién está dónde (se reaplica cada fotograma: sobrevive a guardar y cargar)
function colocarGente(g) {
  const F = g.st.flags, hank = g.npc('hank'), karen = g.npc('karen'), briggs = g.npc('briggs');
  const dia3 = g.clock.day === 3 && !g.st.free;
  // Mercer, en el salón hasta que acaba la escena (c2MercerFin); cuando sales del salón vuelve a su ronda de siempre
  if (F.c2MercerFin && !F.c2MercerFuera && g.sceneId !== 'casaSalon') F.c2MercerFuera = true;
  const enCasa = dia3 && !F.c2MercerFuera;
  const wantScene = enCasa ? 'casaSalon' : 'street';
  const t4 = F.c2T4 && !F.c2Fin4;   // tramo 4: Mercer lo coloca data/dia3d.js
  if (hank && !t4 && hank.scene !== wantScene && g.sceneId !== wantScene && g.sceneId !== hank.scene) { hank.scene = wantScene; hank.actKey = null; }
  if (hank && !t4) {
    const ov = enCasa ? (F.c2MercerFin ? { act: 'absent', key: 'd3mFuera' } : { act: 'stand', at: 'mercerPt', dir: 'W', spawn: 'mercerPt', key: 'd3m' }) : null;
    if ((hank.def.override && hank.def.override.key) !== (ov && ov.key)) { hank.def.override = ov; hank.actKey = null; }
  }
  // Mamá: abre la puerta y, después de Mercer, se va a dormir
  if (karen) {
    const ov = dia3 ? (F.c2MercerFin ? { act: 'absent', key: 'd3kCama' } : { act: 'stand', at: 'karenPuerta', dir: 'W', spawn: 'karenPuerta', key: 'd3k' }) : null;
    if (g.clock.day === 3 && (karen.def.override && karen.def.override.key) !== (ov && ov.key)) { karen.def.override = ov; karen.actKey = null; }
  }
  // La señora Briggs: en el porche si Tommy está en casa; si no, no sale
  if (briggs) {
    const ov = g.clock.day === 3 ? (tommyEnCasa(g) ? { act: 'stand', at: 'briggsSpot', dir: 'S', wanderR: 0.3, key: 'd3b' } : { act: 'absent', key: 'd3bFuera' }) : null;
    if ((briggs.def.override && briggs.def.override.key) !== (ov && ov.key)) { briggs.def.override = ov; briggs.actKey = null; }
  }
}

// ---------------------------------------------------------------- empezar el día
export async function empezarDia3(g) {
  g.ui.closeMenu(); g.ui.hideCard();
  Object.assign(g.st, { power: true, lightsOn: true, blackout: false, rayGone: false, tvOn: false, lightOverride: {}, free: false, phoneRinging: false, terror: 0, terrorTarget: 0, terrorMusic: false, miedo: 0, flashOn: false });
  const F = g.st.flags;
  F.dia3 = true; F.c2Mercer = false; F.c2MercerFin = false; F.c2MercerFuera = false; F.c2Fin1 = false;
  g.npc('ray').def.override = null;
  for (const k in g.qs) if (g.qs[k] === 'active') g.qs[k] = 'done';
  deshacerPandilla(g);                                                    // cada uno ha dormido en su casa
  g.clock.day = 3; g.clock.t = INICIO_D3; g.clock.cap = FIN_D3T1; g.clock.speed = 1;
  g.weather.mode = 'clear'; g.weather.wet = 0.1;                         // sábado de sol: el día de la Feria
  colocarGente(g);
  g.loadScene('casaJason', 2.0, 3.0, 'S');
  g.ui.hud(false);
  await g.ui.card('<h1>Día 3</h1><p>Oregón · sábado, 5 de abril de 1986</p><p>Feria del Cometa</p><p class="small">09:00</p>', 2800);
  g.ui.hideCard(); g.ui.hud(true);
  await g.ui.fade(0, 1200);
  const f = finalD2(g);
  if (f === 'salvado') await J(g, 'Las nueve. He dormido cuatro horas y me duelen hasta las pestañas. Tommy está en su cama. Eso es lo único que importa.');
  else if (f === 'perdida') await J(g, 'Las nueve. No he dormido. Cada vez que cierro los ojos veo a Tommy sentado en el barro, sonriendo.');
  else await J(g, 'Las nueve. No he dormido. El agua se cerró sin ruido. Ni una onda. Lo sigo oyendo: ese ruido que no hizo.');
  g.audio.play('door'); setTimeout(() => g.audio.play('door'), 380);
  await J(g, 'Llaman a la puerta. Abajo. Fuerte, como llama alguien que no viene a vender nada.');
  g.q.activate('c2_puerta');
  g.locked = false;
  g.save();
}

// ---------------------------------------------------------------- Mercer en el salón
async function escenaMercer(g) {
  const F = g.st.flags; F.c2Mercer = true; g.locked = true;
  for (const id of ['hank', 'karen']) { const n = g.npc(id); if (n) { n.chatCD = 999; n.bubbleCD = 999; } } // sin frases de ambiente en mitad de la escena
  const f = finalD2(g), yaSeConocen = g.mem('hank').talks > 0;
  await M(g, 'Jason, cielo, baja un momento. Es… la policía. Acabo de llegar del turno y me encuentro a la policía en la puerta.');
  await H(g, yaSeConocen ? 'Hola otra vez, sobrino de Ray. Agente Mercer. Siéntate si quieres. Yo me quedo de pie.' : 'Agente Mercer. Hank, si te portas bien. No te asustes, no vengo a llevarte a ningún sitio. Todavía.');
  await H(g, 'A las tres y pico, el guarda de la presa vio cuatro linternas en la orilla del embalse. Cuatro críos, dice. Uno con una chaqueta roja.');
  if (f === 'salvado') {
    await H(g, 'Esta mañana la señora Briggs ha llamado a comisaría. Su hijo ha amanecido en la cama con barro hasta las rodillas y los pies helados.');
    await H(g, 'Ella dice que el niño es sonámbulo desde el jueves. Yo digo que un crío dormido no anda dos kilómetros descalzo y vuelve solo a su cama.');
    await M(g, 'Dios mío. ¿Tommy? ¿El pequeño de los Briggs?');
  } else if (f === 'perdida') {
    await H(g, 'Al amanecer encontramos a Tommy Briggs en la orilla. Sentado en el barro, como si se hubiera quedado dormido.');
    await H(g, 'El forense dice que ha sido el frío. Hacía nueve grados. Yo no me lo creo.');
    await M(g, '…');
  } else {
    await H(g, 'Tommy Briggs no está en su cama. En la orilla hay huellas pequeñas que se meten en el agua. Ninguna vuelve.');
    await H(g, 'A las diez sale una batida desde Elm baja. Media comisaría y medio pueblo. Los buzos llegan de Salem por la tarde.');
    await M(g, 'No… Ese niño juega delante de casa todos los días.');
  }
  await H(g, 'Así que te lo pregunto una vez, chaval, y delante de tu madre. ¿Dónde estabas anoche a las tres?');
  const c = await g.ask('jason', '…', ['Dormía. En mi cuarto.', 'Estábamos allí. Tommy andaba dormido. Intentamos pararlo.']);
  g.st.rel = g.st.rel || {};
  if (c === 0) {
    g.st.rel.mercer = (g.st.rel.mercer || 0) - 1; F.c2Mentira = true;
    await H(g, 'Dormías.');
    await H(g, 'Tienes barro seco en las zapatillas, chaval. Del rojo. Ese barro solo lo hay en la orilla del embalse.');
    await M(g, 'Jason…');
    await H(g, 'Vale. Dormías. Ya hablaremos cuando te acuerdes de otra cosa.');
  } else {
    g.st.rel.mercer = (g.st.rel.mercer || 0) + 1; F.c2Verdad = true;
    await M(g, '¡¿Qué?! ¿A las tres de la mañana? ¿En el embalse?');
    await H(g, 'Andaba dormido. Ya.');
    await H(g, f === 'salvado' ? 'Y lo parasteis. Cuatro críos con linternas.' : 'E intentasteis pararlo. Cuatro críos con linternas.');
    await H(g, 'No lo entiendo. Pero es lo primero que oigo hoy que no suena a excusa. Te creo… a medias. Que ya es mucho para mí.');
  }
  await H(g, 'Toma. Si te acuerdas de algo… o si alguien más empieza a andar dormido. A cualquier hora.');
  g.addDoc('tarjetaMercer');
  await H(g, 'Señora.');
  g.audio.play('door');
  F.c2MercerFin = true;
  const hank = g.npc('hank'); if (hank) { hank.def.override = { act: 'absent', key: 'd3mFuera' }; hank.actKey = 'd3mFuera'; hank.hide('absent'); }
  await M(g, c === 0
    ? 'Esta conversación no ha terminado, jovencito. Pero ahora no me tengo en pie. Esta noche tengo turno otra vez.'
    : 'Tú y yo vamos a hablar largo y tendido. Pero ahora no me tengo en pie. Esta noche tengo turno otra vez.');
  await M(g, 'Hoy es la Feria. Ve, si quieres. Pero con gente. Y de día. ¿Me oyes? De día.');
  const karen = g.npc('karen'); if (karen) { karen.def.override = { act: 'absent', key: 'd3kCama' }; karen.actKey = 'd3kCama'; karen.hide('absent'); }
  await J(g, f === 'salvado' ? 'Mamá sube a dormir. Mercer sabe algo. No sabe qué, pero sabe algo.' : 'Mamá sube a dormir. Yo me quedo mirando la puerta. El pueblo va a hacer la Feria igual. Como si nada.');
  g.q.done('c2_puerta'); g.q.activate('c2_briggs'); g.q.activate('c2_feria');
  g.locked = false;
  g.save();
}

// ---------------------------------------------------------------- la cabina de la Calle Mayor (envuelve INTERACT.phone)
async function llamadaJorge(g) {
  const F = g.st.flags; F.c2Llamada = true; g.st.phoneRinging = false; g.locked = true;
  await g.say(null, 'Jason descuelga. Estática. Y debajo, como desde el fondo de una piscina, alguien respira.');
  await J(g, '¿Diga?');
  g.audio.play('static', { dur: 0.6, vol: 0.2 });
  await VOZ(g, '…¿Vais a ir a la Feria?');
  await VOZ(g, 'Desde allí se ve la noria. Antes daba vueltas.');
  g.audio.play('static', { dur: 0.4, vol: 0.25 });
  await g.say(null, 'Clic. Línea muerta.');
  await J(g, 'Es la voz de la otra noche. La del «no le quites los ojos de encima». Es un niño. Y llama desde muy lejos. O desde muy abajo.');
  g.locked = false;
}

// ---------------------------------------------------------------- fin del tramo 1: la pandilla en la Feria
async function finTramo1D3(g) {
  const F = g.st.flags; if (F.c2Fin1) return; F.c2Fin1 = true;
  g.locked = true; g.st.phoneRinging = false;
  const f = finalD2(g);
  if (g.clock.t < PANDILLA_LLEGA) g.clock.t = PANDILLA_LLEGA + 15;
  if (g.sceneId === 'feria') { g.player.x = Math.max(g.player.x, 9); g.player.y = Math.max(g.player.y, 9.6); g.player.dir = 'E'; g.snapCamera(); }
  formarPandilla(g); colocarPandilla(g);
  const L = {
    salvado: [
      ['kevin', 'He dormido tres horas y he soñado con petardos. Mi madre dice que huelo a pólvora. Le he dicho que es colonia.'],
      ['danny', 'He estado pensando. Cortamos la señal y Tommy se despertó. Eso no es una coincidencia. Eso es un interruptor.'],
      ['carla', 'En mi casa nadie viene a la Feria. Desde 1979. Mi abuela dice que la Feria es para gente que no se acuerda de nada.'],
    ],
    perdida: [
      ['kevin', '…'],
      ['danny', 'No he dormido. He desmontado la radio dos veces. No sé qué buscaba. No lo he encontrado.'],
      ['carla', 'Han puesto una corona en su puerta. Y aquí están colgando banderines. Este pueblo está enfermo.'],
    ],
    perdido: [
      ['kevin', 'He ido a la batida. Me han echado. Dicen que los críos estorban. Yo solo quería mirar el agua.'],
      ['danny', 'Los buzos no van a encontrar nada. Lo sé. No sé cómo lo sé.'],
      ['carla', 'Hay carteles de Tommy en todas las farolas. Y debajo, en la valla de Fairhaven, siguen los de 1979. Nadie los quita.'],
    ],
  }[f === 'perdidoInfo' ? 'perdido' : f];
  for (const [id, t] of L) await S(id, g, t);
  if (F.c2Llamada) {
    await J(g, 'Me han llamado. A la cabina. La misma voz de la otra noche. Ha dicho que desde aquí se ve la noria. Que antes daba vueltas.');
    await S('carla', g, 'La noria de Fairhaven. Está ahí mismo, detrás de los árboles. Lleva parada desde 1979.');
  }
  for (const q of ['c2_briggs', 'c2_feria']) if (g.q.active(q)) g.q.done(q);
  await g.ui.fade(1, 900);
  g.ui.hud(false);
  const TXT = {
    salvado: 'Tommy duerme con fiebre y una gorra que no se quiere quitar. El pueblo cuelga banderines. Detrás de los árboles, la noria de Fairhaven no se mueve.',
    perdida: 'En Elm baja, las cortinas de los Briggs siguen echadas. En la explanada, la banda ensaya el himno del cometa. Detrás de los árboles, la noria de Fairhaven no se mueve.',
    perdido: 'En el embalse, los buzos no encuentran nada. En la explanada, la banda ensaya el himno del cometa. Detrás de los árboles, la noria de Fairhaven no se mueve.',
  }[f === 'perdidoInfo' ? 'perdido' : f];
  await g.ui.card(`<h2>Día 3 · fin del tramo 1</h2><p>${TXT}</p><p class="small">Mercer: ${F.c2Verdad ? 'le contaste la verdad' : 'le mentiste'} · Documentos: ${g.inv.docs.length}</p><p>Siguiente: la Feria del Cometa (12:00–18:00).</p>`, 600);
  g.ui.openMenu([{ label: 'Seguir con el tramo 2 (la Feria)', fn: () => empezarTramo2D3(g) }, { label: 'Seguir explorando (modo libre)', fn: () => g.freeMode() }, { label: 'Volver al título', fn: () => g.toTitle() }], 'Día 3');
}

// ---------------------------------------------------------------- cada fotograma
export function updateDia3(g, dt) {
  if (g.clock.day !== 3) return;
  colocarGente(g);
  if (!tramo1(g)) return;
  const F = g.st.flags;
  if (g.mode !== 'play' || g.locked || g.ui.dlgOpen || g.busyInteract) return;
  // Mercer espera en el salón
  if (!F.c2Mercer && g.sceneId === 'casaSalon') { escenaMercer(g); return; }
  if (!F.c2Mercer) return;
  // la cabina empieza a sonar la primera vez que pasas por la Calle Mayor
  if (!F.c2Llamada && !g.st.phoneRinging && g.sceneId === 'street') { g.st.phoneRinging = true; g.ringT = 0; g.ui.toast('Suena el teléfono de la cabina', 'quest'); }
  // la batida
  if (tommyDesaparecido(g) && g.sceneId === 'elmBaja' && !F.c2Batida && g.clock.t >= 10 * 60) { F.c2Batida = true; g.ui.toast('Desde el sendero llegan voces de la batida: «¡Tooommy!»', 'quest'); }
  // la Feria
  if (g.sceneId === 'feria') {
    if (g.clock.t >= PANDILLA_LLEGA) { finTramo1D3(g); return; }
    if (!g._c2Espera) {
      g._c2Espera = true;
      (async () => {
        g.locked = true;
        await J(g, 'Todavía están montando las casetas. La pandilla quedó a las doce.');
        const c = await g.ask('jason', '¿Espero aquí?', ['Esperar a la pandilla.', 'Dar una vuelta antes.']);
        g.locked = false;
        if (c === 0) { g.clock.t = Math.max(g.clock.t, PANDILLA_LLEGA); finTramo1D3(g); }
      })();
    }
  } else g._c2Espera = false;
}

// ---------------------------------------------------------------- objetos y charlas que cambian el sábado
export function envolverDia3(INTERACT, TALK) {
  const d3 = g => g.clock.day === 3;
  const wrap = (obj, id, fn) => { const o = obj[id]; obj[id] = async (g, x) => { if (await fn(g, x)) return; if (o) return o(g, x); }; };

  wrap(INTERACT, 'phone', async g => { if (d3(g) && g.st.phoneRinging && !g.st.flags.c2Llamada) { await llamadaJorge(g); return true; } });
  wrap(INTERACT, 'board', async g => {
    if (!d3(g)) return;
    await J(g, tommyDesaparecido(g)
      ? '«FERIA DEL COMETA · HOY · CASETAS DESDE LAS 12:00 · DISCURSO A LAS 6 PM». Encima, con chinchetas nuevas, el cartel de Tommy: DESAPARECIDO. Alguien lo ha clavado tapando el dibujo del cometa.'
      : '«FERIA DEL COMETA · HOY · Casetas desde las 12:00 · Discurso del Dr. Ashby a las 6 PM · Telescopios · Tarta de manzana». Ya no es «el sábado». Es hoy.');
    return true;
  });
  wrap(INTERACT, 'ebCartelTommy', async g => { await J(g, 'TOMMY BRIGGS, 8 AÑOS. La foto del colegio, con un diente menos. «Llevaba pijama de rayas y una gorra roja. Iba descalzo.»'); g.addDoc('cartelTommy'); return true; });
  wrap(INTERACT, 'ebBriggs', async g => {
    if (!d3(g)) return;
    if (tommyMuerto(g)) { await J(g, 'Las cortinas están echadas. En la puerta, una corona de flores blancas con una cinta morada: «TOMMY». Hay tres coches aparcados. No llamo.'); if (g.q.active('c2_briggs')) g.q.done('c2_briggs'); return true; }
    if (tommyDesaparecido(g)) { await J(g, 'La puerta está entornada. Dentro suena un teléfono que nadie coge. Todos están en la orilla.'); if (g.q.active('c2_briggs')) g.q.done('c2_briggs'); return true; }
  });
  wrap(INTERACT, 'ebVentana', async g => {
    if (!d3(g)) return;
    if (tommyEnCasa(g)) { await J(g, 'Arriba, en la ventana, Tommy, envuelto en una manta, con la gorra puesta. Me ve y levanta la mano. Despacio. Como si le pesara.'); return true; }
    if (tommyMuerto(g)) { await J(g, 'La ventana de Tommy, con sus pegatinas de dinosaurios. No puedo mirarla mucho rato.'); return true; }
    await J(g, 'La ventana de Tommy está abierta. Las cortinas se mueven. No hace viento.'); return true;
  });
  wrap(INTERACT, 'ebVerja', async g => {
    if (!d3(g) || tommyEnCasa(g) || g.clock.hourAbs >= 20) return;
    await J(g, 'Cinta amarilla cruzada en la verja: «NO PASAR · OFICINA DEL SHERIFF». Al otro lado, voces y linternas aunque es de día.'); return true;
  });

  // la señora Briggs, en el porche, si Tommy está en casa
  wrap(TALK, 'briggs', async g => {
    if (!d3(g)) return;
    const B = t => S('briggs', g, t);
    if (!g.st.flags.c2BriggsHablo) {
      g.st.flags.c2BriggsHablo = true;
      await B('Ah… hola, guapo. Gracias. No sé por qué te doy las gracias. Pero gracias.');
      await B('Tommy dice que estabas en su sueño. Con una linterna. Que le dabas en la cara y no le dejabas seguir andando.');
      await B('Tiene fiebre. No quiere quitarse la gorra ni para dormir. Dice que si se la quita, «le oyen».');
    } else await B(pick(['Está arriba. Ha preguntado por ti. Bueno, por «el de la linterna».', 'El agente Mercer ha estado aquí a las ocho. Me ha preguntado si cierro con llave. Siempre cierro con llave.']));
    if (g.q.active('c2_briggs')) g.q.done('c2_briggs');
    return true;
  });

  // Ray, Dot y algunos vecinos: frases del sábado según el final
  const frase = (id, L) => wrap(TALK, id, async g => {
    if (!d3(g) || !g.mem(id).talks) return;
    const f = finalD2(g), k = f === 'perdidoInfo' ? 'perdido' : f;
    await S(id, g, pick(L[k])); return true;
  });
  frase('ray', {
    salvado: ['Dicen que el pequeño de los Briggs se paseó dormido hasta el embalse. Yo a tu edad también hacía cosas raras de noche. No tan raras.', 'Hoy cierro a las doce. Todo el pueblo va a la Feria. Bueno, todo el pueblo menos yo.'],
    perdida: ['Lo de Tommy… Lo siento, chaval. Lo siento mucho. Hoy no hace falta que vengas a trabajar.', 'Van a hacer la Feria igual. Ese es el pueblo. Pasa algo y cuelgan banderines encima.'],
    perdido: ['Han venido a pedirme cintas para la batida. Cintas de vídeo, para grabar el agua. No sé para qué. Se las he dado.', 'Cuando yo tenía quince años desaparecieron unos críos. También hicieron la Feria aquel año. También.'],
  });
  frase('dot', {
    salvado: ['¿Te has enterado? El pequeño de los Briggs, sonámbulo. Su madre ha venido a por un café y no le paraban de temblar las manos.', 'Hoy cierro a las doce y me voy a la Feria. Tarta de manzana. La mía gana todos los años. Bueno, menos uno.'],
    perdida: ['Siéntate, cariño. Invita la casa. Hoy no se cobra a nadie que haya conocido a Tommy.', 'Ha venido el sheriff a desayunar. Ha dicho «el frío» tres veces. Como si tuviera que convencerse.'],
    perdido: ['Llevo café a la batida cada hora. Los hombres no dicen nada. Miran el agua y no dicen nada.', 'Si alguien te pregunta, cariño, no estabas allí. ¿Me oyes? En este pueblo es mejor no haber estado.'],
  });
  frase('dempsey', {
    salvado: ['El crío de los Briggs, paseando de madrugada. En mis tiempos los críos dormían. Bueno, no. Pero no tan lejos.'],
    perdida: ['Ese niño me tiraba la pelota al jardín todos los días. Todos. Hoy he dejado la puerta del jardín abierta. No sé por qué.'],
    perdido: ['He ido a la batida. Me han mandado a casa. Dicen que a mi edad no se mira el agua tanto rato.'],
  });
  frase('abernathy', {
    salvado: ['La señora Briggs no ha pegado ojo. Le he llevado una sopa. La sopa lo arregla todo menos lo que no.'],
    perdida: ['Han puesto una corona. Mañana vendrán con guisos. Es lo que se hace. Yo haré una tarta. No sé hacer otra cosa.'],
    perdido: ['Han puesto carteles en todas las farolas. En 1979 también pusieron carteles. Aún queda alguno en la valla de Fairhaven.'],
  });
}
