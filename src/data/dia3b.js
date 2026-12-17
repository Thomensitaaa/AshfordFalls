// ===== Día 3 (sábado 5 de abril de 1986) · Capítulo 2 · tramo 2: la Feria del Cometa (12:00–18:00) =====
// La Feria abre: casetas terminadas, vecinos paseando y la pandilla junta (rueda de personajes).
// · Marcus (7), el hermano pequeño de Kevin, pegado a la caseta del algodón (0,25 $). Solo ambiente.
// · En la entrada, la señora Marsh (abuela de Carla, madre de Lisa) y el señor Okoro (padre de Daniel) reparten
//   octavillas de los 7 que nadie coge. Si llevas a Carla, escena con su abuela.
// · Broches: Dot (tartas), Gus (tómbola), la señora Holloway (banco) y la voluntaria llevan el mismo cometa dorado.
//   Jason se fija (0/4); con los cuatro, Carla lo une a la foto de 1962 del diner (flag fotoDiner1962).
// · Fairhaven de día: un obrero vigila el camino. Solo Kevin se cuela (va solo: data/pandilla irSolo). Dentro:
//   obreros, una excavadora y el aviso «DEMOLICIÓN: LUNES 14 DE ABRIL». Kevin vuelve y lo cuenta.
// · Actividades: las anillas (minijuego, 0,25 $) y el concurso de tartas de Dot.
// · A las 18:00, todos al escenario: discurso del Dr. Ashby, con una frase que solo oye Jason.
// Lo inventado está en docs/EN_EL_JUEGO.md como provisional.
import { pick, rect } from '../util.js';
import { formarPandilla, colocarPandilla, juntar, irSolo, jasonCerca } from '../engine/pandilla.js';
import { finalD2, tommyMuerto, tommyDesaparecido, tommyEnCasa } from './dia3_estado.js';
import { jugar, MW, MH, txt, txtC, caja, barra } from '../engine/minijuegos.js';
import { fmt } from './tiendas.js';
import { empezarTramo3D3 } from './dia3c.js';

const S = (id, g, t) => g.say(id, t);
const J = (g, t) => g.say('jason', t);
const N = (g, t) => g.say(null, t);

export const INICIO_D3T2 = 12 * 60;
export const FIN_D3T2 = 18 * 60;
const tramo2 = g => g.clock.day === 3 && !g.st.free && !!g.st.flags.c2T2 && !g.st.flags.c2Fin2;
const PRECIO = 25;
const BROCHES = ['dot', 'gus', 'edna', 'voluntaria'];
const nBroches = g => BROCHES.filter(id => (g.st.flags.c2Broche || {})[id]).length;

export const QUESTS_D3B = {
  c2_tarde: 'La Feria del Cometa: el discurso del Dr. Ashby es a las 6 PM (escenario, al este)',
  c2_marcus: `Marcus quiere algodón de azúcar (caseta ALGODÓN, ${fmt(PRECIO)})`,
  c2_broches: g => `Ese broche del cometa: ${nBroches(g)}/4 adultos lo llevan`,
  c2_fairhaven: 'Un obrero vigila el camino de Fairhaven. Kevin dice que él se cuela (cambia a Kevin con Q)',
};

export const DOCS_D3B = {
  octavilla79: { title: 'Octavilla: ¿HAS VISTO A ESTOS NIÑOS?', text: '¿HAS VISTO A ESTOS NIÑOS?\n\nDaniel Okoro (9) · Lisa Marsh (11) · Peter Haines (10) · Amy Lund (8)\nRobert Fitch (12) · Susan Kerr (10) · Michael Dunn (9)\n\n«Vistos por última vez en El Túnel del parque Fairhaven, 14 de agosto de 1979.»\n\nSiete fotos de colegio, fotocopiadas tantas veces que las caras casi son manchas.\nAbajo, a mano: «Nunca dejaremos de buscarlos. Las familias.»' },
  avisoDemol: { title: 'Aviso del Condado (Fairhaven)', text: 'CONDADO DE ASHFORD · OBRAS PÚBLICAS\nDEMOLICIÓN DEL PARQUE DE ATRACCIONES FAIRHAVEN\nInicio de los trabajos: LUNES 14 DE ABRIL DE 1986\nPROHIBIDO EL PASO\n\nDebajo se lee otro aviso, tapado: «…EN JUNIO». Alguien ha adelantado la fecha dos meses.\nTres días después del máximo del cometa (el 11).\n\n(Lo vio Kevin.)' },
  broches: { title: 'Los broches del cometa', text: 'Dot, Gus, la señora Holloway y la voluntaria del Comité llevan el mismo broche: un cometa pequeño, dorado.\nNingún otro vecino de la Feria lo lleva.\n\nCarla: «Eso no es un adorno. Es un uniforme.»' },
};

export const ITEMS_D3B = {
  peluche: { name: 'Peluche de cometa', desc: 'Un cometa de felpa con ojos de botón. Premio de las anillas. Sonríe un poco demasiado.' },
};

// ---------------------------------------------------------------- quién está dónde (cada fotograma; sobrevive a guardar y cargar)
let forzar = false;
function poner(g, id, sc, o) {
  const n = g.npc(id); if (!n) return;
  const want = sc || n.def.scene || 'street';
  let llega = false;
  if (n.scene !== want && (forzar || g.sceneId !== n.scene)) { n.scene = want; n.actKey = null; llega = !forzar && g.sceneId === want; }   // no desaparece delante de ti
  const cur = n.def.override && n.def.override.key;
  if (o || (cur && String(cur).startsWith('c2'))) { if (cur !== (o && o.key)) { n.def.override = o; n.actKey = null; } }   // no tocar overrides de otros sistemas
  if (llega) n.snap();                                                // al cargar partida en la Feria: aparece ya en su sitio
}
const GENTE = ['fGente1', 'fGente2', 'fGente3', 'fGente4', 'fGente5', 'fGente6'];
function colocarFeria(g) {
  if (g.clock.day !== 3) return;
  const F = g.st.flags, on = tramo2(g), h = g.clock.hourAbs;
  const de = (sc, o) => on ? [sc, o] : [null, null];
  poner(g, 'dot', ...de('feria', { act: 'stand', at: 'dotT', dir: 'S', key: 'c2dot' }));
  poner(g, 'gus', ...de('feria', { act: 'stand', at: 'gusT', dir: 'S', key: 'c2gus' }));
  poner(g, 'edna', ...de('feria', { act: 'sit', at: 'ednaB', dir: 'S', key: 'c2edna' }));
  poner(g, 'ashby', ...(on && F.c2Discurso ? ['feria', { act: 'stand', at: 'ashbyPt', dir: 'S', key: 'c2ash' }] : [null, null]));
  const padres = h < 17.75 ? (id, at) => ({ act: 'stand', at, dir: 'S', wanderR: 0.3, key: 'c2' + id }) : h < 18.2 ? id => ({ act: 'leave', edge: 'edgeL1', key: 'c2' + id + 'L' }) : id => ({ act: 'absent', key: 'c2' + id + 'X' });
  const fuera = { act: 'absent', key: 'c2fuera' };
  poner(g, 'sraMarsh', 'feria', on ? padres('marsh', 'marshPt') : fuera);
  poner(g, 'srOkoro', 'feria', on ? padres('okoro', 'okoroPt') : fuera);
  poner(g, 'marcus', 'feria', on ? (F.c2Algodon ? { act: 'stand', at: 'marcusPt', dir: 'S', wanderR: 1.2, key: 'c2marcusF' } : { act: 'stand', at: 'marcusPt', dir: 'N', key: 'c2marcus' }) : fuera);
  poner(g, 'obreroF', 'feria', on ? { act: 'stand', at: 'obreroPt', dir: 'W', key: 'c2obF' } : fuera);
  poner(g, 'feriante', 'feria', on ? { act: 'stand', at: 'ferianteT', dir: 'S', key: 'c2fer' } : fuera);
  poner(g, 'obrero1', 'fairhaven', on ? { act: 'wander', pts: ['obr1', 'obr2', 'obr4'], key: 'c2obr1' } : fuera);
  poner(g, 'capataz', 'fairhaven', on ? { act: 'wander', pts: ['obr3', 'obr2', 'obr1'], key: 'c2cap' } : fuera);
  const P = ['fG1', 'fG2', 'fG3', 'fG4', 'fG5', 'fG6', 'op1', 'op2', 'op3', 'op5'];
  GENTE.forEach((id, i) => poner(g, id, 'feria', on ? (F.c2Discurso ? { act: 'stand', at: ['fG3', 'fG6', 'op4', 'fG3', 'fG6', 'op4'][i], dir: 'N', wanderR: 1.5, key: 'c2gD' } : { act: 'wander', pts: [P[i], P[(i + 3) % P.length], P[(i + 6) % P.length]], key: 'c2g' }) : fuera));
}

// ---------------------------------------------------------------- empezar el tramo (desde el menú del fin del tramo 1)
export async function empezarTramo2D3(g) {
  g.ui.closeMenu(); g.ui.hideCard();
  g.locked = true; // nada de interacciones mientras sale la tarjeta
  const F = g.st.flags; F.c2T2 = true; F.c2Fin2 = false; F.c2Discurso = false; g.st.free = false; g._c2Final = false;
  for (const k in g.qs) if (g.qs[k] === 'active') g.qs[k] = 'done';
  g.clock.day = 3; g.clock.t = INICIO_D3T2; g.clock.cap = FIN_D3T2; g.clock.speed = 1;
  g.weather.mode = 'clear';
  forzar = true; colocarFeria(g); forzar = false;
  g.loadScene('feria', 9.5, 10.2, 'E');
  formarPandilla(g); colocarPandilla(g); g.snapCamera();
  g.ui.hud(false);
  await g.ui.card('<h2>Día 3 · tramo 2</h2><p>La Feria del Cometa</p><p class="small">12:00</p>', 2400);
  g.ui.hideCard(); g.ui.hud(true);
  await g.ui.fade(0, 900);
  g.locked = true;
  const f = finalD2(g);
  await J(g, f === 'salvado' ? 'A las doce en punto suena la banda y la explanada se llena. Algodón, banderines, críos corriendo. Parece un pueblo normal.' : 'A las doce en punto suena la banda y la explanada se llena. Como si anoche no hubiera pasado nada.');
  await S('kevin', g, 'Os presento a mi problema. Mi madre me ha dejado a Marcus «un rato». Un rato, en idioma de mi madre, son seis horas.');
  await S('marcus', g, '¡Algodón! ¡Kevin! ¡Algodón!');
  await S('kevin', g, 'No tengo ni un centavo. Jason tiene dinero. Jason es rico. Pídeselo a Jason.');
  await S('danny', g, 'He visto un obrero vigilando el camino de Fairhaven. Con casco. De día. Eso no lo hacían el jueves.');
  await S('kevin', g, 'Un tío con casco no me para a mí. Si alguien se cuela, soy yo. Vosotros hacéis bulto.');
  await S('carla', g, 'A las seis habla Ashby en el escenario. Quiero verle la cara cuando hable.');
  g.q.activate('c2_tarde'); g.q.activate('c2_marcus'); g.q.activate('c2_fairhaven');
  g.locked = false;
  g.save();
}

// ---------------------------------------------------------------- Marcus y el algodón
async function algodon(g) {
  const F = g.st.flags;
  if (F.c2Algodon) { await J(g, pick(['Marcus ya tiene su algodón. Si le compro otro, Kevin me mata.', 'Algodón de azúcar. Huele a feria y a dientes picados.'])); return; }
  const c = await g.ask('jason', `Un algodón para Marcus: ${fmt(PRECIO)}.`, ['Comprárselo.', 'Luego.']);
  if (c !== 0) { await S('marcus', g, '…'); return; }
  if (g.money < PRECIO) { await J(g, 'No me llega. Ni para un algodón. Esto es lo más triste que me ha pasado hoy. Bueno, no.'); return; }
  g.spend(PRECIO); F.c2Algodon = true;
  await N(g, 'El de la caseta enrolla una nube rosa más grande que la cabeza de Marcus.');
  await S('marcus', g, '¡Es el más grande del mundo! ¡Gracias, Jason! ¡Eres mi segundo hermano favorito!');
  await S('kevin', g, '¿Segundo? ¿Quién es el primero? Yo soy tu único hermano, enano.');
  await S('marcus', g, 'Jason.');
  if (g.q.active('c2_marcus')) g.q.done('c2_marcus');
}
async function talkMarcus(g) {
  if (!g.st.flags.c2Algodon) { await S('marcus', g, pick(['¿Me compras un algodón? Kevin dice que eres rico.', 'Ese algodón es azul. Y ese es rosa. ¿Cuál sabe mejor? Habrá que probar los dos.', 'Kevin dice que si lloro me lleva a casa. No voy a llorar. Quiero algodón.'])); return algodon(g); }
  await S('marcus', g, pick([
    'Kevin dice que esta noche, si me porto bien, me deja mirar el cometa por el telescopio. Me estoy portando muy bien.',
    'Tengo las manos pegadas. Mira. ¡No se despegan!',
    'Mi mamá dice que a los siete años ya se es mayor. Yo creo que sí.',
    '¿Tú has visto un cometa de verdad? Yo solo en la tele. En la tele tenía pelo.',
  ]));
}

// ---------------------------------------------------------------- las octavillas en la entrada
async function octavilla(g) { if (!g.inv.docs.includes('octavilla79')) g.addDoc('octavilla79'); g.st.flags.c2Octavilla = true; }
async function talkOkoro(g) {
  const O = t => S('srOkoro', g, t), F = g.st.flags;
  if (!F.c2Okoro) {
    F.c2Okoro = true;
    await N(g, 'Un hombre alto, de traje gris, con un fajo de octavillas. La gente pasa a su lado mirando al suelo.');
    await O('¿Una octavilla? No te va a quitar nada. Solo mira las caras. Con eso me basta.');
    await octavilla(g);
    await O('Daniel tenía nueve años. Le gustaban los cohetes. Se sabía de memoria los nombres de los astronautas del Apolo. Ahora tendría dieciséis.');
    await O('Cada año reparto doscientas. Cada año vuelvo a casa con ciento noventa. Las diez que se llevan son de niños. Los niños aún miran.');
    return;
  }
  await O(pick([
    'Todos los años pido permiso al Comité para poner una mesa. Todos los años me dicen que no. Por eso estoy de pie.',
    'El doctor Ashby me saluda cada año. Muy amable. Muy, muy amable. Nunca me coge una octavilla.',
    'Fairhaven lo tiran. Lo dicen como si fuera una buena noticia. Para mí es la última puerta por la que salió mi hijo.',
    'Si sabes algo, chico… lo que sea. Aunque parezca una tontería. Yo ya no distingo las tonterías de lo demás.',
  ]));
}
async function talkMarsh(g) {
  const M = t => S('sraMarsh', g, t), C = t => S('carla', g, t), F = g.st.flags;
  if ((g.player.id || 'jason') === 'carla' && !F.c2MarshCarla) {
    F.c2MarshCarla = true;
    await M('Carla. Te dije que no vinieras.');
    await C('Y tú me dijiste que no venías nunca, abuela.');
    await M('Yo no vengo a la Feria. Vengo a esto. Una vez al año. Para que no se les olvide.');
    await M('Lisa tenía once años. Se fue de excursión un día de agosto y nadie ha vuelto nunca a decirme nada que tuviera sentido.');
    await C('Abuela…');
    await M('Toma. Ponla en tu cuarto. No en un cajón: en la pared. Que te mire.');
    await octavilla(g);
    await M('Y a las seis, cuando hable ese hombre, no aplaudas. Hazme ese favor. No aplaudas.');
    await C('Nunca había hablado de Lisa delante de mí. Nunca. Ni una vez en dieciséis años.');
    return;
  }
  if (!F.c2Marsh) {
    F.c2Marsh = true;
    await N(g, 'Una señora mayor, muy derecha, con un abrigo negro en pleno sol. Tiende una octavilla sin decir nada.');
    await octavilla(g);
    await M('Mi hija es la segunda. Lisa. Once años. La de la coleta.');
    await M(g.st.pandilla ? 'Tú vas con mi nieta. Con Carla. Cuidádmela. Yo ya perdí a una.' : 'Si ves a mi nieta, a Carla, dile que se vaya a casa antes de que anochezca.');
    return;
  }
  await M(pick([
    'La gente coge un algodón y no coge esto. Lo entiendo. Pesa menos.',
    'Treinta años en este pueblo y me miran como si la que tuviera la culpa fuera yo.',
    'A las seis me voy. No pienso quedarme a oír a ese hombre. Ni este año ni ninguno.',
  ]));
}

// ---------------------------------------------------------------- los broches
const VE_BROCHE = {
  dot: 'Dot lleva en el delantal un broche: un cometa pequeño, dorado. En el diner no lo lleva nunca.',
  gus: 'Gus lleva un broche en la camisa. Un cometa dorado. Gus, que no lleva ni reloj.',
  edna: 'La señora Holloway lleva un cometa dorado prendido en el abrigo. A la altura del corazón.',
  voluntaria: 'La voluntaria lleva un broche dorado: un cometa pequeño. Como el de Dot.',
};
async function verBroche(g, id) {
  const F = g.st.flags; F.c2Broche = F.c2Broche || {};
  if (F.c2Broche[id] || !jasonCerca(g)) return;
  F.c2Broche[id] = true;
  const n = nBroches(g);
  await J(g, VE_BROCHE[id]);
  if (n === 1) { await J(g, 'Me quedo mirándolo. No sé por qué. Es solo un broche.'); g.q.activate('c2_broches'); }
  else if (n === 2) await J(g, 'Otro. El mismo broche. Ya van dos.');
  else if (n === 3) await J(g, 'Tres. Miro alrededor: nadie más lo lleva. Ni un solo vecino de los cien que hay aquí.');
  else {
    await J(g, 'Cuatro. Cuatro adultos con el mismo cometa dorado. Y nadie más.');
    if (F.fotoDiner1962) {
      await J(g, 'La foto del diner. 1962. Delante de los banderines. Todos llevaban ese broche. Dot, Gus…');
      await S('carla', g, 'Entonces no es un adorno de la Feria. Es un club. Uno que lleva por lo menos veinticuatro años reuniéndose.');
    } else {
      await S('carla', g, 'Cuatro, y ninguno de los otros vecinos. Eso no es un adorno, Jason. Es un uniforme.');
      await J(g, 'Me suena haberlo visto antes. En alguna foto vieja. No me acuerdo de dónde.');
    }
    g.addDoc('broches');
    if (g.q.active('c2_broches')) g.q.done('c2_broches');
  }
}

// ---------------------------------------------------------------- el concurso de tartas de Dot
const TARTAS = [
  'Tarta nº 1: manzana con canela. Crujiente por arriba, blanda por dentro. Es la mejor tarta que he probado en mi vida. Y lo sabe.',
  'Tarta nº 2: ruibarbo. Ácida. Muy ácida. Se me cierra un ojo solo.',
  'Tarta nº 3: nueces. Pegajosa, dulcísima. Hay algo duro dentro. Espero que sea una nuez.',
];
async function tartas(g) {
  const F = g.st.flags, D = t => S('dot', g, t);
  if (F.c2Voto != null) {
    await D(pick(['Gracias por votar, cariño. Los resultados, a las seis, en el escenario. Bueno, ya sabemos quién gana. Como siempre.', '¿Más tarta? Se acabó la cata, cariño. Pero si te portas bien…', 'El jurado soy yo, cariño. Es broma. Bueno, medio broma.']));
    return;
  }
  if (!F.c2TartasIntro) { F.c2TartasIntro = true; await D('¡Cariño! Concurso de tartas de la Feria. Prueba las tres y vota. La gracia es que no sabes de quién es cada una. Bueno, la mía la reconoce todo el pueblo.'); }
  F.c2Cata = F.c2Cata || [false, false, false];
  while (F.c2Cata.some(x => !x)) {
    const libres = [0, 1, 2].filter(i => !F.c2Cata[i]);
    const c = await g.ask('jason', 'Tres platos con un número. Un tenedor de plástico.', [...libres.map(i => `Probar la nº ${i + 1}.`), 'Luego.']);
    if (c >= libres.length) return;
    const i = libres[c]; F.c2Cata[i] = true; g.audio.play('pickup');
    await J(g, TARTAS[i]);
  }
  const v = await g.ask('jason', 'Una papeleta y un lápiz atado con una cuerda. ¿Qué tarta votas?', ['La nº 1, la de manzana.', 'La nº 2, la de ruibarbo.', 'La nº 3, la de nueces.']);
  F.c2Voto = v;
  if (v === 0) {
    await D('¡Lo sabía! Tienes buen gusto, cariño. La mía. Toma, que he guardado un trozo para los que votan bien.');
    g.addItem('tarta');
    await J(g, 'Un trozo de tarta envuelto en una servilleta. Dot me guiña un ojo. El broche le brilla en el delantal.');
  } else await D(v === 1 ? 'El ruibarbo, ¿eh? La señora Abernathy va a estar encantada. Un voto es un voto, cariño.' : 'La de nueces. Valiente. La hace la señora Kowalski desde 1955. Siempre con algo dentro.');
}

// ---------------------------------------------------------------- la tómbola de Gus
const PREMIOS_TOMBOLA = ['un llavero con un cometa de plástico', 'un peine', 'nada: «SIGA PROBANDO»', 'nada: «SIGA PROBANDO»', 'un caramelo de menta', 'una postal: «¡Sobrevivimos al cometa!»'];
async function tombola(g) {
  const G = t => S('gus', g, t);
  const c = await g.ask('jason', `Tómbola de la ferretería. Un boleto: ${fmt(PRECIO)}.`, ['Comprar un boleto.', 'No, gracias.']);
  if (c !== 0) { await G('Tú te lo pierdes, chico. Hay un juego de llaves inglesas que te cambia la vida.'); return; }
  if (g.money < PRECIO) { await G('Sin dinero no hay boleto, chico. Ni para ti ni para el alcalde.'); return; }
  g.spend(PRECIO);
  const p = pick(PREMIOS_TOMBOLA);
  await N(g, `Gus da vueltas al bombo. Saca un papelito enrollado. Te ha tocado ${p}.`);
  await G(p.startsWith('nada') ? 'Mala suerte. La suerte es como las pilas: dura lo justo.' : '¡Premio! Bueno. «Premio».');
}

// ---------------------------------------------------------------- las anillas (minijuego)
const BOT_X = [64, 96, 128, 160, 192, 224, 256], BOT_C = ['#3a8a4a', '#6a3a2a', '#3a6ab0', '#3a8a4a', '#6a3a2a', '#3a6ab0', '#3a8a4a'];
const ANILLAS = {
  titulo: 'LAS ANILLAS', ayuda: 'E: lanzar la anilla',
  intro: ['DIEZ ANILLAS Y TREINTA SEGUNDOS.', 'LANZA CUANDO LA MARCA ESTE', 'JUSTO DEBAJO DE UNA BOTELLA.', 'CADA BOTELLA CUENTA UNA VEZ.'],
  init: () => ({ tiempo: 30, quedan: 10, aciertos: 0, ax: 160, vuela: null, hechas: [], msg: null }),
  update(s, dt, I, fin, g) {
    s.tiempo -= dt;
    s.ax = 160 + 112 * Math.sin(s.t * 0.95);
    if (s.vuela) {
      s.vuela.t += dt;
      if (s.vuela.t >= 0.4) {
        const k = BOT_X.findIndex(bx => Math.abs(bx - s.vuela.x) <= 5);
        if (k >= 0 && !s.hechas[k]) { s.hechas[k] = true; s.aciertos++; g.audio.play('coin'); s.msg = { t: 0.8, s: '¡DENTRO!', x: BOT_X[k] }; }
        else { g.audio.play('blip'); s.msg = { t: 0.8, s: k >= 0 ? '¡YA TIENE!' : 'FUERA', x: s.vuela.x }; }
        s.vuela = null;
      }
    } else if (s.quedan > 0 && s.tiempo > 0 && I.consume('act')) { s.vuela = { x: s.ax, t: 0 }; s.quedan--; g.audio.play('select'); }
    if (s.msg) { s.msg.t -= dt; if (s.msg.t <= 0) s.msg = null; }
    if (!s.vuela && (s.quedan <= 0 || s.tiempo <= 0)) fin({ bien: s.aciertos >= 3, aciertos: s.aciertos, titulo: s.aciertos >= 5 ? '¡PREMIO GORDO!' : s.aciertos >= 3 ? '¡PREMIO!' : s.aciertos >= 1 ? 'PREMIO PEQUEÑO' : 'NADA', linea: `${s.aciertos} DE 7 BOTELLAS` });
  },
  draw(c, s) {
    for (let x = 0; x < MW; x += 8) rect(c, x, 0, 8, 40, (x >> 3) & 1 ? '#3a9a5a' : '#f4efe0');
    rect(c, 0, 40, MW, 50, '#2a3a2a'); rect(c, 0, 72, MW, 8, '#a8804a'); rect(c, 0, 80, MW, 2, '#6a5030');
    rect(c, 0, 82, MW, MH - 82, '#1a1a20');
    BOT_X.forEach((bx, k) => {
      rect(c, bx - 4, 54, 8, 18, BOT_C[k]); rect(c, bx - 3, 55, 2, 14, '#ffffff33'); rect(c, bx - 1, 46, 3, 8, BOT_C[k]); rect(c, bx - 1, 45, 3, 1, '#c8c8c0');
      if (s.hechas[k]) { rect(c, bx - 4, 50, 9, 2, '#e8c040'); }
    });
    // la marca y la anilla en la mano
    const ax = Math.round(s.ax);
    for (let y = 90; y < 140; y += 6) rect(c, ax, y, 1, 3, '#e8c04066');
    rect(c, ax - 5, 150, 11, 2, '#e8c040'); rect(c, ax - 5, 156, 11, 2, '#e8c040'); rect(c, ax - 6, 152, 1, 4, '#e8c040'); rect(c, ax + 6, 152, 1, 4, '#e8c040');
    if (s.vuela) { const k = s.vuela.t / 0.4, y = Math.round(150 - k * 100), w = Math.round(11 - k * 4); rect(c, Math.round(s.vuela.x - w / 2), y, w, 2, '#ffe060'); rect(c, Math.round(s.vuela.x - w / 2), y + 4, w, 2, '#ffe060'); }
    barra(c, 8, 6, 180, Math.max(0, s.tiempo) / 30); txt(c, `${Math.max(0, Math.ceil(s.tiempo))} S`, 194, 6, '#1a1a20');
    caja(c, 8, 164, 120, 12, '#2a1f3d', '#e8c040'); txt(c, `ANILLAS ${s.quedan}`, 14, 167, '#f4efe0'); txt(c, `DENTRO ${s.aciertos}`, 76, 167, '#7ae8a0');
    if (s.msg) txtC(c, s.msg.s, s.msg.x, 30 - (0.8 - s.msg.t) * 14, s.msg.s[1] === 'D' ? '#2a8a3a' : '#c83030');
  },
};
async function anillas(g) {
  const Fe = t => S('feriante', g, t), F = g.st.flags;
  if (!F.c2AnillasIntro) { F.c2AnillasIntro = true; await Fe('¡Anillas! ¡Diez anillas, siete botellas! ¡Tres dentro y te llevas premio! ¡Cinco y eliges lo que quieras de la estantería!'); }
  const c = await g.ask('jason', `Una partida: ${fmt(PRECIO)}.`, ['Jugar.', 'Ahora no.']);
  if (c !== 0) return;
  if (g.money < PRECIO) { await Fe('Sin pasta no hay anillas, chaval. Las anillas no son gratis. Bueno, las anillas sí. Tirarlas no.'); return; }
  g.spend(PRECIO);
  const r = await jugar(g, ANILLAS);
  if (!r) { await Fe('¿Te rajas? El dinero no se devuelve, ¿eh?'); return; }
  F.c2Anillas = Math.max(F.c2Anillas || 0, r.aciertos);
  if (r.aciertos >= 5) {
    if (!g.has('linternaGus') && !F.c2LinternaAnillas) {
      const e = await g.ask('jason', 'Elige premio de la estantería de arriba.', ['La linterna roja (la buena).', 'El peluche de cometa.']);
      if (e === 0) {
        F.c2LinternaAnillas = true; F.gusLinterna = true; g.give('linternaGus');
        await Fe('¿La linterna? ¿Con todos los peluches que hay? Allá tú. Me la dejó Gus para el premio gordo. Nadie la elige nunca.');
        await J(g, 'Pesa. Alumbra. Y sirve de porra. Es el mejor premio de la Feria y nadie lo sabe.');
        return;
      }
    }
    if (!g.has('peluche')) { g.give('peluche'); await Fe('¡El cometa de peluche! El premio gordo. Tiene ojos y todo.'); }
    else { g.addItem('pilas', 2); await Fe('¿Otra vez tú? Toma, dos packs de pilas. Y no vuelvas, que me arruinas.'); }
  } else if (r.aciertos >= 3) {
    if (!g.has('peluche')) { g.give('peluche'); await Fe('¡Premio! Un cometa de peluche. Sonríe, ¿ves? Como tú.'); }
    else { g.addItem('pilas'); await Fe('Ya tienes peluche. Toma unas pilas, que también es un premio.'); }
  } else if (r.aciertos >= 1) { g.addItem('pilas'); await Fe('Premio pequeño: un pack de pilas. Algo es algo.'); }
  else await Fe('Nada. Las botellas tienen el cuello estrecho, chaval. Como todo en esta vida.');
}

// ---------------------------------------------------------------- Fairhaven de día (solo Kevin)
const kevinSolo = g => { const P = g.st.pandilla; return !!(P && P.solo === 'kevin' && P.ctrl === 'kevin'); };
async function bloqueoCamino(g) {
  g.locked = true;
  const p = g.player; p.x = 56.6; p.dir = 'W';
  await S('obreroF', g, pick(['¡Eh! ¡Fuera, chavales! Zona de obras. Órdenes del Condado.', '¿Adónde vas tú? Por ahí no se pasa. Fuera.', '¡Que no! Que esto se tira el lunes y no quiero críos dentro.']));
  if (!g.st.flags.c2BloqueoK && g.st.pandilla) { g.st.flags.c2BloqueoK = true; await S('kevin', g, 'Te lo dije. A ti no te deja. Déjame a mí (Q).'); }
  g.locked = false;
}
async function kevinSeCuela(g) {
  g.locked = true;
  await S('kevin', g, 'Vosotros quedaos aquí haciendo bulto. Si el del casco pregunta, soy invisible.');
  await N(g, 'El obrero se gira a encender un cigarro. Kevin ya no está.');
  irSolo(g, { scene: 'feria', x: 55.8, y: 10.3, dir: 'W' });
  g.player.x = 57.9; g.player.y = 10.3; g.player.dir = 'E';
  g.st.flags.c2KevinDentro = true;
  g.locked = false;
}
async function pilladoKevin(g, id) {
  g.locked = true;
  await S(id, g, pick(['¡EH! ¡Tú! ¿De dónde sales? ¡Fuera de aquí!', '¡Chaval! ¡Que esto no es un parque! Bueno, sí. Pero ya no. ¡Fuera!']));
  await S('kevin', g, 'Vale, vale. Ya me iba. Qué carácter.');
  g.goScene('feria', 57.6, 10.3, 'W');
  g.locked = false;
}
async function kevinVuelve(g) {
  const F = g.st.flags; g.locked = true;
  g.player.x = Math.min(g.player.x, 56.2); g.player.dir = 'W';   // lejos del camino, que si no se vuelve a colar
  juntar(g); g.snapCamera(); F.c2KevinDentro = false;
  if (F.c2Aviso && !F.c2KevinCuenta) {
    F.c2KevinCuenta = true;
    await S('kevin', g, 'Vale. Escuchad. Dentro hay dos obreros, una excavadora amarilla aparcada al lado de la noria y conos delante de El Túnel.');
    await S('kevin', g, 'Y un cartel del Condado: «DEMOLICIÓN: LUNES 14 DE ABRIL». Debajo había otro que ponía «junio». Lo han adelantado.');
    await S('kevin', g, 'El Túnel tiene cadenas nuevas. Brillantes. Como el candado del sótano del museo.');
    await S('danny', g, 'El lunes 14. El cometa pasa más cerca el viernes 11. Tres días después.');
    await S('carla', g, 'Como si estuvieran esperando a que pase. Y luego, la excavadora.');
    await J(g, 'O como si quisieran tirar algo antes de que alguien mire dentro.');
    if (g.q.active('c2_fairhaven')) g.q.done('c2_fairhaven');
  } else if (!F.c2Aviso) await S('kevin', g, 'Hay obreros por todas partes. No he podido mirar bien. Pero junto a El Túnel había un cartel nuevo. Vuelvo luego.');
  else await S('kevin', g, 'Nada nuevo. La excavadora sigue ahí, mirándome.');
  g.locked = false;
}

// ---------------------------------------------------------------- 18:00: el discurso
async function discurso(g) {
  const F = g.st.flags; if (g._c2Final) return; g._c2Final = true;
  g.locked = true; g.st.phoneRinging = false; g.ui.prompt('');
  if (g.st.pandilla && g.st.pandilla.solo) juntar(g);
  F.c2KevinDentro = false;
  await g.ui.fade(1, 700);
  F.c2Discurso = true; g.clock.t = Math.max(g.clock.t, FIN_D3T2);
  forzar = true; colocarFeria(g); forzar = false;
  g.loadScene('feria', 50.5, 13.2, 'N');
  formarPandilla(g); colocarPandilla(g); g.snapCamera();
  for (const n of g.npcs) { n.chatCD = 120; n.bubbleCD = 120; }     // nadie charla durante el discurso
  await g.ui.fade(0, 700);
  const A = t => S('ashby', g, t), f = finalD2(g);
  await N(g, 'Las seis. La banda se calla. Media Feria se apiña delante del escenario. El Dr. Ashby sube despacio y da dos golpecitos al micrófono.');
  await A('¡Vecinos de Ashford Falls! Bienvenidos a la Feria del Cometa de 1986.');
  await A('Setenta y seis años. Lo que tarda el Halley en dar la vuelta. Lo que tarda una vida. Algunos de vosotros lo veréis dos veces. Los niños, seguro.');
  if (f !== 'salvado') await A('Hoy es un día difícil para una familia de este pueblo. Pensamos en ellos. Ashford Falls cuida de los suyos. Siempre lo ha hecho.');
  await A('Este pueblo ha sobrevivido a una inundación, a dos guerras y a la fábrica de conservas.');
  await N(g, 'Risas. Aplausos. Dot, Gus y la señora Holloway, en primera fila, aplauden a la vez. Los broches brillan al sol de la tarde.');
  await A('Y siempre, siempre, por lo mismo: porque aquí nos acordamos de lo que debemos.');
  await A('¡Esta noche, cuando oscurezca, telescopios para todos! Y algodón gratis para los niños. ¡Que no falte ni uno!');
  await N(g, 'Ashby se aparta un poco del micrófono. Baja la voz. Mira a la primera fila. Y luego, un segundo, a ti.');
  await g.say('ashby', '«Cada vez que vuelve el cometa, el pueblo devuelve lo que le prestó.»', { pitch: -120 });
  g.audio.play('whisper');
  await N(g, 'Aplausos otra vez. Nadie más parece haberlo oído.');
  await J(g, '¿Lo habéis oído? Lo último. Lo que ha dicho bajito.');
  await S('kevin', g, '¿El qué? ¿Lo de las conservas? Era buenísimo.');
  await S('danny', g, 'Ha dicho lo del algodón y se ha apartado del micro. No ha dicho nada más. Yo no he oído nada más.');
  await S('carla', g, '¿Qué has oído, Jason?');
  await J(g, '«Cada vez que vuelve el cometa, el pueblo devuelve lo que le prestó.»');
  await S('carla', g, F.c2MarshCarla ? '… Mi abuela me ha pedido que no aplaudiera. No he aplaudido.' : '… Yo no he aplaudido. No sé por qué. Las manos no me han querido.');
  if (F.c2Algodon) await S('marcus', g, '¡Kevin! ¡El señor ha dicho que esta noche hay algodón gratis para los niños!');
  else await S('marcus', g, '¡Kevin! ¡El señor ha dicho que esta noche hay algodón gratis para los niños! ¡Y yo sin algodón!');
  await S('kevin', g, 'Esta noche tú estás en casa, enano. Durmiendo. Con la puerta cerrada.');
  for (const q of ['c2_tarde', 'c2_marcus', 'c2_broches', 'c2_fairhaven']) if (g.q.active(q)) g.q.done(q);
  F.c2Fin2 = true;
  await g.ui.fade(1, 900);
  g.ui.hud(false);
  const TXT = {
    salvado: 'Tommy duerme con la gorra puesta. En la explanada, el pueblo aplaude a un hombre que habla de deudas. Detrás de los árboles, una excavadora espera al lunes.',
    perdida: 'En Elm baja, una corona blanca. En la explanada, el pueblo aplaude a un hombre que habla de deudas. Detrás de los árboles, una excavadora espera al lunes.',
    perdido: 'En el embalse, los buzos recogen. En la explanada, el pueblo aplaude a un hombre que habla de deudas. Detrás de los árboles, una excavadora espera al lunes.',
  }[f === 'perdidoInfo' ? 'perdido' : f];
  const res = [
    F.c2Octavilla ? 'octavilla de los 7' : 'sin octavilla',
    `broches ${nBroches(g)}/4`,
    F.c2KevinCuenta ? 'Fairhaven: demolición el lunes 14' : 'Fairhaven: sin mirar',
    F.c2Voto === 0 ? 'votaste la tarta de Dot' : F.c2Voto != null ? 'votaste otra tarta' : 'sin votar tartas',
  ].join(' · ');
  await g.ui.card(`<h2>Día 3 · fin del tramo 2</h2><p>${TXT}</p><p class="small">${res}</p><p>Continuará — la noche de la Feria.</p>`, 600);
  g.ui.openMenu([{ label: 'Seguir con el tramo 3 (R.V.)', fn: () => empezarTramo3D3(g) }, { label: 'Seguir explorando (modo libre)', fn: () => g.freeMode() }, { label: 'Volver al título', fn: () => g.toTitle() }], 'Día 3');
}

// ---------------------------------------------------------------- cada fotograma
export function updateTramo2D3(g, dt) {
  if (g.clock.day !== 3) return;
  colocarFeria(g);
  if (!tramo2(g)) return;
  const F = g.st.flags;
  if (g.mode !== 'play' || g.locked || g.ui.dlgOpen || g.busyInteract || g.mini) return;
  if (g.clock.t >= FIN_D3T2) { discurso(g); return; }
  if (!F.c2Aviso1730 && g.clock.t >= 17.5 * 60) { F.c2Aviso1730 = true; g.ui.toast('El discurso del Dr. Ashby empieza a las seis (escenario)', 'quest'); }
  const p = g.player;
  if (g.sceneId === 'fairhaven' && kevinSolo(g)) {
    F.c2KevinFH = true;
    if (!F.c2KevinIntro) { F.c2KevinIntro = true; S('kevin', g, 'Dentro. Ni me ha visto. Ahora, a mirar sin que me vean los del casco.'); return; }
  }
  if (g.sceneId === 'feria') {
    if (kevinSolo(g)) {
      if (F.c2KevinFH) { F.c2KevinFH = false; kevinVuelve(g); return; }
      if (p.x < 55) { juntar(g); F.c2KevinDentro = false; return; }   // se lo ha pensado mejor
    }
    if (p.x > 57.3 && p.y > 9.3 && p.y < 11.3 && !kevinSolo(g)) {
      if ((p.id || 'jason') === 'kevin' && g.st.pandilla) kevinSeCuela(g);
      else bloqueoCamino(g);
    }
  } else if (g.sceneId === 'fairhaven' && kevinSolo(g)) {
    for (const id of ['obrero1', 'capataz']) { const n = g.npc(id); if (n && n.state === 'out' && n.scene === 'fairhaven' && Math.hypot(n.x - p.x, n.y - p.y) < 1.3) { pilladoKevin(g, id); return; } }
  }
}

// ---------------------------------------------------------------- objetos y charlas del tramo
export function envolverDia3b(INTERACT, TALK) {
  const wrap = (obj, id, fn) => { const o = obj[id]; obj[id] = async (g, x) => { if (await fn(g, x)) return; if (o) return o(g, x); }; };
  const on = g => tramo2(g);

  INTERACT.casetaTartas = async g => { if (on(g)) return tartas(g); await J(g, 'Concurso de tartas. Tres pies de cristal vacíos y un cartel: «HOY, LA MEJOR TARTA DEL CONDADO».'); };
  INTERACT.casetaAnillas = async g => { if (on(g)) return anillas(g); await J(g, 'Las anillas. Siete botellas en fila y un cartel: «3 DENTRO = PREMIO». Ahora no hay nadie.'); };
  INTERACT.casetaTombola = async g => { if (on(g)) return tombola(g); await J(g, 'La tómbola de la ferretería. El bombo está tapado con una lona.'); };
  wrap(INTERACT, 'casetaAlgodon', async g => { if (!on(g)) return; await algodon(g); return true; });
  wrap(INTERACT, 'escenario', async g => {
    if (!on(g)) return;
    const c = await g.ask('jason', 'El escenario, con su micrófono y los focos. A las seis habla el Dr. Ashby.', ['Esperar aquí al discurso.', 'Todavía no.']);
    if (c === 0) { g.clock.t = FIN_D3T2; discurso(g); }
    return true;
  });
  wrap(INTERACT, 'fairhavenSign', async g => {
    if (!on(g)) return;
    await J(g, 'Las vallas del camino de Fairhaven. Encima del «PARK CLOSED», un cartel nuevo del Condado: «OBRAS — PROHIBIDO EL PASO». Y un obrero con casco haciendo de valla.');
    return true;
  });
  // Fairhaven de día (Kevin)
  const K = (g, t) => S(kevinSolo(g) ? 'kevin' : 'jason', g, t);
  INTERACT.fhAviso = async g => {
    await K(g, 'Un aviso del Condado clavado en un poste: «DEMOLICIÓN DEL PARQUE FAIRHAVEN · INICIO DE LOS TRABAJOS: LUNES 14 DE ABRIL».');
    await K(g, 'Debajo hay otro cartel tapado. Se lee el final: «…EN JUNIO». Lo han adelantado dos meses.');
    g.st.flags.c2Aviso = true;
    if (!g.inv.docs.includes('avisoDemol')) g.addDoc('avisoDemol');
  };
  INTERACT.excavadora = async g => { await K(g, kevinSolo(g) ? 'Una excavadora amarilla. Las llaves no están. Lo he mirado. Claro que lo he mirado.' : 'Una excavadora amarilla aparcada junto a la noria. El cazo apoyado en el suelo, como si estuviera dormida.'); };
  wrap(INTERACT, 'tunelDoor', async g => {
    if (g.clock.day < 3) return;
    await K(g, 'La boca de El Túnel. Tablones, conos y cadenas nuevas, brillantes, con un candado de los gordos. «DEMOLICIÓN: LUNES 14 DE ABRIL».');
    await K(g, kevinSolo(g) ? 'Por las rendijas sale aire frío. Huele a agua. Aquí no hay agua desde hace siete años. No me gusta. No me gusta nada.' : 'Por las rendijas sale aire frío. Huele a agua.');
    return true;
  });

  // personajes
  TALK.marcus = async g => talkMarcus(g);
  TALK.srOkoro = async g => talkOkoro(g);
  TALK.sraMarsh = async g => talkMarsh(g);
  TALK.feriante = async g => anillas(g);
  TALK.obreroF = async g => S('obreroF', g, pick(['¡Fuera, chavales! Zona de obras.', 'El lunes empezamos a tirar. Si queréis un recuerdo, compraos una postal.', 'A mí me pagan por estar aquí de pie. Y estoy de pie.']));
  TALK.obrero1 = async g => pilladoKevin(g, 'obrero1');
  TALK.capataz = async g => pilladoKevin(g, 'capataz');
  const GEN = {
    salvado: ['¡Qué día! Ni una nube. Esta noche se verá el cometa seguro.', 'Dicen que el pequeño de los Briggs anda dormido por las noches. Mi abuela decía que eso pasa cuando viene el cometa.'],
    perdida: ['Pobre familia, los Briggs. Y aquí estamos, comiendo algodón. Qué quieres que te diga. La vida sigue.', 'Han dicho que el Dr. Ashby dirá unas palabras por el niño. Es un buen hombre.'],
    perdido: ['¿Habéis visto los carteles del niño de los Briggs? Qué horror. Y aquí, banderines.', 'Mi marido está en la batida. Yo he traído a los críos. Alguien tiene que traerlos.'],
  };
  const GEN_ALL = ['¿Habéis probado la tarta de Dot? Gana todos los años.', 'Mi marido se ha disfrazado de cometa. Está por ahí. Brilla.', 'Dicen que el lunes tiran Fairhaven. Ya era hora. Ese sitio…', 'Esta noche, telescopios. Veinticinco centavos. Por ver una mancha. Pagaré, claro.'];
  const KIDS = ['¡Mi papá me ha ganado un peluche en las anillas!', '¿Tú también has soñado con agua esta semana? Mi hermana también.', '¡El algodón azul sabe igual que el rosa! ¡Es un timo!', 'Esta noche no me dejan quedarme a ver el cometa. Dicen que hace frío.'];
  for (const id of GENTE) TALK[id] = async (g, n) => { const kid = n && n.def.spec && n.def.spec.kid; const f = finalD2(g); await S(id, g, pick(kid ? KIDS : [...GEN_ALL, ...GEN[f === 'perdidoInfo' ? 'perdido' : f]])); };

  // los del broche
  wrap(TALK, 'dot', async (g, n) => { if (!on(g) || !n || n.scene !== 'feria') return; await verBroche(g, 'dot'); await tartas(g); return true; });
  wrap(TALK, 'gus', async (g, n) => {
    if (!on(g) || !n || n.scene !== 'feria') return;
    await verBroche(g, 'gus');
    if (!g.mem('gus').c2) { g.mem('gus').c2 = true; await S('gus', g, 'Hoy no vendo linternas, chico. Hoy vendo suerte. La tómbola de la ferretería: todo el dinero va para el Comité.'); }
    await tombola(g); return true;
  });
  wrap(TALK, 'edna', async (g, n) => {
    if (!on(g) || !n || n.scene !== 'feria') return;
    await verBroche(g, 'edna');
    await S('edna', g, pick([
      'Hacía años que no venía a la Feria, hijo. Mi madre me traía de niña. Ella vio el cometa de 1910. Decía que aquel año todos los niños soñaban lo mismo.',
      'Siéntate un momento. No. Mejor no. Ve con tus amigos. Quédate donde haya mucha gente, ¿me oyes? Mucha gente.',
      '¿El broche? Era de mi madre. Algunas cosas se heredan aunque una no quiera.',
    ]));
    return true;
  });
  wrap(TALK, 'voluntaria', async g => {
    if (!on(g)) return;
    await verBroche(g, 'voluntaria');
    await S('voluntaria', g, pick([
      '¡Por fin! Casetas terminadas, todo en su sitio. El doctor Ashby habla a las seis. No faltéis: es para los niños, sobre todo.',
      '¿El broche? Nos lo da el doctor Ashby a los del Comité. Me lo ha prendido él mismo esta mañana. Dice que lo llevaba mi abuela en el 62.',
      'Los patos del tiro al pato no han aparecido. Hemos puesto anillas. Las anillas no se las lleva nadie. Espero.',
    ]));
    return true;
  });
}
