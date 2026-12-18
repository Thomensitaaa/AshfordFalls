// ===== Día 3 (sábado 5 → domingo 6 de abril de 1986) · Capítulo 2 · tramo 4: Fairhaven de noche (00:00–3:33) =====
// La pandilla entra en el parque a oscuras, sin Ray (les dejó encerrados en el videoclub).
// · Un Rezagado en el parque mientras no haya luz (engine/rezagados.js: oscuridad + no mirarlo; la linterna lo para).
// · Danny arranca el generador (la correa podrida → el cinturón de Kevin): se encienden las farolas y el arco.
// · Carla lee en la taquilla un plano de 1958: la casa del generador tiene una puerta de servicio a El Túnel.
// · El Túnel por dentro (data/zonas/tunel.js): la luna dormida, la nube con ocho nombres (uno rayado), la barca nº 8 y,
//   al fondo, una puerta de hierro con un símbolo que no es de la atracción (la sala del ritual: Día 4). Otro Rezagado.
// · 3:33: Kevin sube a la noria. Se enciende la bombilla roja y en la góndola está el chico de gafas:
//   «Me llamo Jorge. Jorge Thomen. Decídselo a Ray». Desaparece.
// · Al bajar llegan Ray y el agente Mercer con linternas. Mercer los cita el domingo en comisaría. Fin del Día 3.
// Lo inventado está en docs/EN_EL_JUEGO.md como provisional.
import { formarPandilla, colocarPandilla, juntar } from '../engine/pandilla.js';
import { tieneLinterna } from '../engine/linterna.js';
import { entrarEscenaRez } from '../engine/rezagados.js';
import { finalD2 } from './dia3_estado.js';

const S = (id, g, t) => g.say(id, t);
const J = (g, t) => g.say('jason', t), K = (g, t) => S('kevin', g, t), D = (g, t) => S('danny', g, t), C = (g, t) => S('carla', g, t);
const N = (g, t) => g.say(null, t), R = (g, t) => S('ray', g, t), H = (g, t) => S('hank', g, t);
const Yo = (g, t) => S(g.player.id || 'jason', g, t);
const JORGE = 'El chico de la góndola';

export const INICIO_D3T4 = 24 * 60, FIN_D3T4 = 24 * 60 + 3 * 60 + 33;   // 00:00 y 3:33 (minutos desde el inicio del día)
export const tramo4D3 = g => g.clock.day === 3 && !g.st.free && !!g.st.flags.c2T4 && !g.st.flags.c2Fin4;
const FAROLAS = ['fhFarola0', 'fhFarola1', 'fhFarola2', 'fhFarola3', 'fhFarola4', 'fhFarola5', 'fhFarola6', 'fhArco'];

export const QUESTS_D3D = {
  c2_luces: 'Fairhaven está a oscuras. Arrancad el generador (la casa del fondo, a la derecha). Danny sabe de motores (cambia con Q)',
  c2_plano: 'La taquilla vieja de la entrada: tiene que haber un plano del parque. Carla sabe leerlos (cambia con Q)',
  c2_tunel: 'Entrad en El Túnel por la puerta de servicio de la casa del generador. Mirad bien dentro',
  c2_noria: 'Las 3:33. La bombilla roja de la noria. Kevin trepa (cambia a Kevin con Q)',
};
export const DOCS_D3D = {
  planoFH: { title: 'Plano de Fairhaven (1958)', text: 'FAIRHAVEN AMUSEMENT PARK · PLANO DE SERVICIO · 1958\n\nCasa del generador (G) → «pasillo de mantenimiento» → El Túnel (T), detrás del decorado de la luna.\nEl canal de las barcas se llena por la «compuerta C», bajo la explanada del Museo.\n\nAl fondo de El Túnel, un rectángulo a lápiz que no está en la leyenda. Al lado, a lápiz también: «NO».\n\n(Lo leyó Carla.)' },
  nombresTunel: { title: 'Los nombres de la nube', text: 'En el decorado de la nube de El Túnel, grabados a navaja, ocho nombres de niño:\n\nDANNY O. · LISA · PETE · AMY · BOBBY · SUE · MIKEY\n\ny un octavo, rayado con tanta saña que ha atravesado la madera. Se lee una J. Y unas gafas dibujadas al lado.\n\nLos 7 de los carteles. Y uno más.' },
};

// ---------------------------------------------------------------- empezar (desde el menú del fin del tramo 3)
export async function empezarTramo4D3(g) {
  g.ui.closeMenu(); g.ui.hideCard();
  g.locked = true;
  const F = g.st.flags; F.c2T4 = true; F.c2Fin4 = false; g.st.free = false; g._c2Final4 = false;
  for (const k in g.qs) if (g.qs[k] === 'active') g.qs[k] = 'done';
  g.clock.day = 3; if (g.clock.t < INICIO_D3T4) g.clock.t = INICIO_D3T4; g.clock.cap = FIN_D3T4; g.clock.speed = 0.4;
  g.weather.mode = 'clear';
  Object.assign(g.st, { power: true, lightsOn: true, blackout: false });
  if (!tieneLinterna(g)) g.give('linterna', true);
  g.st.bat = Math.max(g.st.bat ?? 0.6, 0.9);   // Kevin cogió pilas nuevas del cajón de Ray antes de salir
  g.addItem('pilas', 2);
  g.ui.hud(false);
  await g.ui.card('<h2>Día 3 · tramo 4</h2><p>Fairhaven, de noche</p><p class="small">00:00</p>', 2400);
  g.ui.hideCard();
  g.loadScene('fairhaven', 2.6, 10.3, 'E');
  formarPandilla(g); colocarPandilla(g); g.snapCamera();
  g.ui.hud(true);
  await g.ui.fade(0, 900);
  await N(g, 'El hueco de la valla. Detrás, el parque entero a oscuras. Ni una bombilla. Solo la noria, recortada contra las estrellas.');
  await K(g, 'Por el día daba pena. De noche da otra cosa.');
  await D(g, 'Al fondo, a la derecha, hay una caseta con un tubo de escape. Es la casa del generador. Si arranca, tendremos luz.');
  await C(g, 'Y en la taquilla de la entrada tiene que haber papeles. Planos. Algo que diga cómo se entra en El Túnel sin romper el candado.');
  await K(g, 'Por cierto: antes de salir del videoclub he cogido dos paquetes de pilas del cajón de Ray. Ya se lo devolveremos. O no.');
  await J(g, 'Linterna encendida (F). Y nadie se separa.');
  g.q.activate('c2_luces'); g.q.activate('c2_plano');
  g.locked = false;
  g.save();
}

// ---------------------------------------------------------------- el generador (Danny)
async function generador(g) {
  const F = g.st.flags;
  if (!F.c2Generador) {
    if ((g.player.id || 'jason') !== 'danny') {
      await Yo(g, 'Un motor diésel enorme, con una manivela. Huele a gasoil viejo. Yo no sé ni por dónde se mira esto.');
      await D(g, 'Déjame a mí. Con motores me entiendo mejor que con personas (cambia a Danny con Q).');
      return;
    }
    g.locked = true;
    await D(g, 'Gasoil: queda. Bujías: no tiene, es diésel. La correa del ventilador… podrida. Se deshace en la mano.');
    await D(g, 'Kevin. Dame tu cinturón.');
    await K(g, '¿Mi cinturón de Cosmic Cop? ¿El de la hebilla con luz?');
    await D(g, 'O tu cinturón o nos comen.');
    await K(g, '…Que conste en acta.');
    g.audio.play('switch');
    await N(g, 'Danny ajusta el cinturón en las poleas, da tres vueltas a la manivela y se aparta. Pof. Pof-pof. Pof-pof-pof-pof.');
    F.c2Generador = true;
    for (const id of FAROLAS) g.st.lightOverride[id] = 1;
    g.audio.play('quest');
    entrarEscenaRez(g);      // con luz en el parque, el Rezagado se va
    await N(g, 'Las farolas del parque parpadean, dudan… y se encienden. El arco de la entrada, también. Todas menos la bombilla roja de la noria.');
    await C(g, 'Funcionan. Después de siete años, funcionan.');
    await D(g, 'Y aquí, detrás del motor, hay una puerta de hierro con un cartel: «STAFF». Da hacia El Túnel.');
    g.q.done('c2_luces');
    if (F.c2Plano) await C(g, 'El pasillo de mantenimiento del plano. Es esa.');
    else await D(g, 'Cerrada no está. Pero no pienso entrar sin saber adónde da.');
    if (F.c2Plano) g.q.activate('c2_tunel');
    g.locked = false; g.save();
    return;
  }
  if (!F.c2Plano) { await Yo(g, 'El motor hace pof-pof-pof. Detrás, la puerta de servicio. ¿Adónde da? Carla dijo algo de un plano en la taquilla.'); return; }
  const c = await g.ask(g.player.id || 'jason', 'La puerta de servicio. «STAFF». Detrás, un pasillo estrecho que baja hacia El Túnel.', ['Entrar en El Túnel.', 'Ahora no.']);
  if (c !== 0) return;
  g.audio.play('door');
  if (!g.st.flashOn && tieneLinterna(g)) g.st.flashOn = true;
  g.loadScene('tunel', 1.3, 1.4, 'E');
  colocarPandilla(g); g.snapCamera();
  if (!F.c2TunelDentro) {
    F.c2TunelDentro = true; g.locked = true;
    await N(g, 'El pasillo baja y se abre en una nave altísima. Huele a río, a hongos y a algodón de azúcar muy viejo.');
    await K(g, '«DREAMLAND». La barca al país de los sueños. Mi madre se montó aquí de pequeña. Dice que lloró.');
    await D(g, 'Esto lo vaciaron en 1979. Entonces, ¿por qué el barro del fondo está húmedo?');
    g.locked = false;
  }
}

// ---------------------------------------------------------------- la taquilla vieja (Carla lee el plano)
async function taquilla(g) {
  const F = g.st.flags;
  if (F.c2Plano) { await Yo(g, 'La taquilla, revuelta. Rollos de tickets de 1979, una caja de caramelos y la papelera donde estaba el plano.'); return; }
  if ((g.player.id || 'jason') !== 'carla') {
    await Yo(g, 'Dentro de la taquilla: rollos de tickets, un calendario de agosto de 1979 y un tubo de cartón con un plano lleno de números y flechas.');
    await C(g, 'Dámelo. Los planos se leen, no se miran (cambia a Carla con Q).');
    return;
  }
  F.c2Plano = true;
  await C(g, 'Plano de servicio de 1958. El canal de las barcas, la noria, los cables… Y la casa del generador: «pasillo de mantenimiento → T». T de Túnel.');
  await C(g, 'Sale detrás del decorado de la luna. Y el agua del canal entraba por una «compuerta C», bajo la explanada del Museo.');
  await C(g, 'Al fondo de El Túnel hay un rectángulo dibujado a lápiz. No está en la leyenda. Al lado pone «NO». A lápiz también.');
  await K(g, '«No» qué. ¿No entrar? ¿No abrir? ¿No mirar? Odio a la gente que deja notas incompletas.');
  g.addDoc('planoFH');
  g.q.done('c2_plano');
  if (F.c2Generador) g.q.activate('c2_tunel');
  g.save();
}

// ---------------------------------------------------------------- dentro de El Túnel
async function tunelVisto(g) {
  const F = g.st.flags;
  if (F.c2TunelVisto || !F.c2Nombres || !F.c2PuertaRitual) return;
  F.c2TunelVisto = true;
  g.clock.t = Math.max(g.clock.t, 24 * 60 + 3 * 60 + 15);
  await D(g, 'Son las tres y cuarto. ¿Las tres y cuarto? Hemos entrado hace nada.');
  await C(g, 'A las 3:33 se encendió la tele de Jason. Y la llamada de la cabina dijo: «desde allí se ve la noria». Fuera. A la noria.');
  g.q.done('c2_tunel'); g.q.activate('c2_noria');
  g.save();
}
const TUNEL_TEXTOS = {
  async tnCartel(g) { await Yo(g, '«DREAMLAND — BOAT RIDE». La mitad de las bombillas del borde están rotas. Las otras, llenas de polillas muertas.'); },
  async tnLuna(g) {
    await Yo(g, 'La luna dormida, con gorro de dormir y un ojo cerrado. Brilla un poco en la oscuridad: pintura fosforescente.');
    if (g.st.flags.c2T4) await C(g, 'En el plano, el pasillo salía «detrás de la luna». Y fíjate: el ojo está pintado cerrado, pero tiene una pestaña de más. Como si lo hubieran abierto y vuelto a cerrar.');
  },
  async tnNube(g) {
    const F = g.st.flags, yo = g.player.id || 'jason';
    await Yo(g, 'El decorado de la nube grande, a la altura de las barcas. Está lleno de nombres grabados a navaja. Nombres de niño.');
    if (yo === 'carla') await C(g, '«DANNY O.», «LISA», «PETE», «AMY», «BOBBY», «SUE», «MIKEY». Lisa. Mi tía Lisa escribió aquí. Con esta letra redonda que tiene en las postales.');
    else await C(g, 'Déjame ver. «DANNY O.», «LISA», «PETE», «AMY», «BOBBY», «SUE», «MIKEY». Lisa… Es la letra de mi tía. Esa letra redonda.');
    await D(g, 'Siete. Los siete de los carteles.');
    await K(g, 'Ocho. Hay uno más, abajo. Rayado tantas veces que ha agujereado la madera. Se ve una J. Y unas gafas dibujadas al lado.');
    await J(g, '«Había un chico con gafas.» Lo dijo Ray.');
    if (!F.c2Nombres) { F.c2Nombres = true; g.addDoc('nombresTunel'); }
    await tunelVisto(g);
  },
  async tnCastillo(g) { await Yo(g, 'Un castillo de cartón piedra con una ventanita iluminada pintada en amarillo. Alguien ha dibujado con tiza una cara asomada. Pequeña. Con gafas.'); },
  async tnPuerta(g) {
    const F = g.st.flags;
    await Yo(g, 'Una puerta de hierro. No es de la atracción: no tiene ni una bombilla, ni un dibujo, ni una estrella. Remaches, verdín y un candado oxidado por dentro.');
    await Yo(g, 'En el centro, un símbolo: un círculo con trece muescas y una cola de cometa que lo atraviesa. Por debajo sale aire frío y mojado. Y se oye agua.');
    if (!F.c2PuertaRitual) {
      F.c2PuertaRitual = true;
      if (F.c2T4) {
        await D(g, 'El rectángulo a lápiz del plano. El «NO». Es aquí.');
        await C(g, 'Trece muescas alrededor de un cometa. Esto no lo ha pintado un decorador de feria. Esto lo ha hecho alguien que contaba algo.');
        await K(g, 'Yo no abro eso. Que conste en acta otra vez.');
        await tunelVisto(g);
      }
    }
  },
  async tnBarca8(g) {
    await Yo(g, 'La barca-cisne número 8. Más pequeña que las otras, para dos. En el banco de atrás, encajada en una rendija: la patilla de unas gafas de pasta negra. De niño.');
    if (g.st.flags.c2T4) await J(g, '«Se sentó conmigo en la barca.» Ray, con quince años. Y el chico de las gafas.');
  },
  async tnCauce(g) { await Yo(g, 'El cauce de hormigón. Barro agrietado, seco desde 1979… menos aquí al fondo, donde está oscuro y blando. Y hay un charco que antes no estaba.'); },
};

// ---------------------------------------------------------------- 3:33, la noria (Kevin) y el final del Día 3
async function noria(g) {
  const F = g.st.flags;
  if (!(F.c2TunelVisto || g.clock.t >= FIN_D3T4 - 8)) { await Yo(g, 'La noria, parada desde 1979. Arriba del todo, una bombilla roja. Apagada. Por ahora.'); return; }
  if ((g.player.id || 'jason') !== 'kevin') {
    await Yo(g, 'La noria. La bombilla roja está arriba del todo. Desde aquí no se ve la góndola.');
    await K(g, 'Trepar es lo mío. Lo dice mi expediente. (Cambia a Kevin con Q.)');
    return;
  }
  if (g._c2Final4) return; g._c2Final4 = true;
  g.locked = true; g.ui.prompt('');
  await K(g, 'Voy. Si me caigo, que alguien le diga a Marcus que fue heroico.');
  await g.ui.fade(1, 700);
  await N(g, 'Kevin trepa por las patas en A, de travesaño en travesaño. Abajo, las linternas de los demás se hacen pequeñas.');
  g.clock.cap = null; g.clock.t = FIN_D3T4; g.clock.cap = FIN_D3T4;
  g.st.lightOverride.fhNoriaRoja = 1; F.c2NoriaRoja = true;
  g.audio.play('static', { dur: 1.2, vol: 0.25 });
  await g.ui.fade(0, 900);
  await N(g, '3:33. La bombilla roja se enciende sola. Las farolas del parque bajan, como si alguien hubiera apretado un regulador.');
  await K(g, 'Desde aquí se ve todo el pueblo. La Calle Mayor, el embalse… y en todas las casas, la misma luz azul. Como si todas las teles se hubieran encendido a la vez.');
  await N(g, 'En la góndola de arriba hay un chico sentado. Once años, pelo negro, flequillo, gafas de pasta negra con una patilla de menos. Balancea los pies.');
  await S(JORGE, g, 'Hola, Kevin. ¿A que se ve bonito?');
  await K(g, '…¿Me conoces?');
  await S(JORGE, g, 'Os oigo desde la tele. Desde los teléfonos. Desde todas partes. Fui yo el de la cabina.');
  await S(JORGE, g, 'Me llamo Jorge. Jorge Thomen. Me borraron de todos sitios. De las fotos, de los carteles, de las cabezas.');
  await S(JORGE, g, 'Decídselo a Ray. Por favor. Él me prometió que no me soltaría la mano.');
  await N(g, 'Un chasquido de estática. La bombilla roja se apaga. La góndola está vacía y se balancea sola.');
  await K(g, 'Jorge Thomen. Jorge Thomen. Jorge Thomen. No me lo pienso olvidar. No me lo pienso olvidar.');
  // abajo: llegan Ray y Mercer
  await g.ui.fade(1, 700);
  delete g.st.lightOverride.fhNoriaRoja;
  juntar(g);
  g.player.x = 20.2; g.player.y = 6.8; g.player.dir = 'S'; colocarPandilla(g);
  for (const [id, x, y, key] of [['ray', 18.6, 9.2, 'c2fRay'], ['hank', 21.8, 9.6, 'c2fHank']]) {
    const n = g.npc(id); if (!n) continue;
    n.scene = 'fairhaven'; n.def.override = { act: 'stand', at: [x, y], dir: 'N', key }; n.actKey = key; n.chatCD = 999; n.bubbleCD = 999;
    n.appear([x, y]); n.x = x; n.y = y; n.dir = 'N'; n.waitT = 999;
  }
  g.snapCamera();
  await g.ui.fade(0, 900);
  await N(g, 'Al bajar, dos linternas les dan en la cara.');
  await R(g, '¡¿Estáis locos?! ¡¿Por un conducto de ventilación?! ¡Kevin, tu madre me va a matar, y luego me va a matar otra vez!');
  await H(g, 'Agente Mercer. Llevo toda la noche dando vueltas por las obras con un mal presentimiento. Y mira lo que me encuentro: el club de los cuatro.');
  await K(g, 'Ray. Ray, escúchame. Jorge. Se llama Jorge Thomen.');
  await N(g, 'Ray se queda quieto. La linterna le tiembla.');
  await R(g, 'Jorge… Thomen.');
  await R(g, 'No… no me suena. Pero me duele aquí, detrás de los ojos. Como cuando una canción se te queda a medias.');
  await H(g, '¿Thomen? En el expediente de 1979 no hay ningún Thomen. Me lo leí entero la semana pasada.');
  await C(g, 'Por eso. Porque lo borraron.');
  await H(g, 'Mañana, domingo. A las diez, en comisaría. Los cuatro. Y tú también, Dalton.');
  await H(g, 'Y esta noche, a casa. Os llevo en el coche patrulla. Sin sirena, que ya habéis dado bastante espectáculo.');
  await J(g, 'Detrás de nosotros, la noria crujió. Como si alguien, muy arriba, se hubiera levantado del asiento.');
  F.c2Fin4 = true; F.dia3Fin = true;
  for (const q of ['c2_luces', 'c2_plano', 'c2_tunel', 'c2_noria']) if (g.q.active(q)) g.q.done(q);
  g.clock.cap = null; g.clock.speed = 1;
  await g.ui.fade(1, 900);
  for (const id of ['ray', 'hank']) { const n = g.npc(id); if (n) { n.hide('absent'); n.def.override = null; n.scene = n.def.scene || 'street'; n.actKey = null; n.waitT = 0; } }   // cada uno a su sitio de siempre
  g.ui.hud(false);
  const f = finalD2(g);
  const TXT = {
    salvado: 'Tommy duerme con la gorra puesta. Kevin repite un nombre en voz baja hasta quedarse dormido en el coche patrulla.',
    perdida: 'En Elm baja, una corona blanca. Kevin repite un nombre en voz baja hasta quedarse dormido en el coche patrulla.',
    perdido: 'En el embalse, nadie. Kevin repite un nombre en voz baja hasta quedarse dormido en el coche patrulla.',
  }[f === 'perdidoInfo' ? 'perdido' : f];
  const res = [F.c2Plano ? 'plano de 1958' : 'sin plano', F.c2Nombres ? 'ocho nombres' : 'sin nombres', F.c2PuertaRitual ? 'la puerta del símbolo' : 'sin puerta', 'Jorge Thomen'].join(' · ');
  await g.ui.card(`<h2>Fin del Día 3</h2><p>${TXT}</p><p class="small">${res}</p><p>Siguiente: Día 4 · domingo 6 de abril — la comisaría.</p>`, 600);
  g.ui.openMenu([{ label: 'Seguir explorando (modo libre)', fn: () => g.freeMode() }, { label: 'Volver al título', fn: () => g.toTitle() }], 'Día 3');
}

// ---------------------------------------------------------------- cada fotograma
export function updateTramo4D3(g, dt) {
  if (!tramo4D3(g)) return;
  const F = g.st.flags;
  if (F.c2Generador) { for (const id of FAROLAS) if (g.st.lightOverride[id] == null) g.st.lightOverride[id] = 1; g.st.lightOverride.tnMotor = 1; }   // tras cargar partida
  if (F.c2PuertaRitual) g.st.lightOverride.tnSimbolo = 0.6;
  if (g.clock.t >= FIN_D3T4 && !F.c2Aviso333 && !g.locked) {
    F.c2Aviso333 = true; g.st.lightOverride.fhNoriaRoja = 1;
    g.ui.toast('3:33. En la noria de Fairhaven se ha encendido la bombilla roja.', 'quest');
    for (const q of ['c2_tunel']) if (g.q.active(q)) g.q.done(q);
    if (!g.q.active('c2_noria') && !g.q.isDone('c2_noria')) g.q.activate('c2_noria');
  }
}

// ---------------------------------------------------------------- objetos
export function envolverDia3d(INTERACT) {
  const wrap = (obj, id, fn) => { const o = obj[id]; obj[id] = async (g, x) => { if (await fn(g, x)) return; if (o) return o(g, x); }; };
  const on = g => tramo4D3(g);
  wrap(INTERACT, 'generador', async g => { if (!on(g)) return; await generador(g); return true; });
  wrap(INTERACT, 'taquillaVieja', async g => { if (!on(g)) return; await taquilla(g); return true; });
  wrap(INTERACT, 'fhNoria', async g => { if (!on(g)) return; await noria(g); return true; });
  wrap(INTERACT, 'tunelDoor', async g => {
    if (!on(g)) return;
    await Yo(g, 'La boca de El Túnel: tablones, cadenas nuevas y un candado de los gordos. Por aquí no se entra sin una sierra.');
    if (!g.st.flags.c2Plano) await C(g, 'Tiene que haber otra entrada. Las atracciones tienen puertas para los mecánicos. Busquemos un plano.');
    return true;
  });
  Object.assign(INTERACT, TUNEL_TEXTOS);
}
