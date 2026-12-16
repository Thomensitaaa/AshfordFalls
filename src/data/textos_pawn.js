// ===== Textos de Pawn & Loan (interior) =====
// Se mezclan en story.js. Mort (Mortimer Kessler) es inventado: ver docs/EN_EL_JUEGO.md. Compra y vende de todo
// «menos recuerdos». Guarda la cajita de música de 1962 en el escaparate por un trato que no explica del todo:
// de quién es la cajita sigue por definir (PENDIENTE).
import { pickFresh } from './dialogos.js';
import { STOCK, comprarOHablar } from './tiendas.js';
const J = (g, t) => g.say('jason', t);

// Mort atiende delante de la vitrina, de 10 a 19 h
export const NPCS_PAWN = [
  { id: 'mort', sheet: 'gordo1', name: 'Mort', scene: 'pawn', talkR: 3.0, speed: 0.8, spec: { portraitBg: '#2a2410' },
    schedule: [{ from: 0, to: 19, act: 'stand', at: 'mortIn', dir: 'S', wanderR: 0.3 }, { from: 19, to: 99, act: 'absent' }] },
];

export const GREET_PAWN = { mort: '¿Compras o vendes?' };

// lo que vende Mort (se mezcla con STORY.ITEMS)
export const ITEMS_PAWN = {
  bate: { name: 'Bate de béisbol', desc: 'De madera, con cinta en el mango y la firma lijada. Pesa lo justo para no sentirse solo.' },
  walkies: { name: 'Walkie-talkies (uno no va)', desc: 'Una pareja de walkies naranjas. Uno funciona; el otro solo hace «ksshh». Danny sabría arreglarlo.' },
};
export const STOCK_PAWN = {
  mort: {
    hola: 'Todo lo que ves está a la venta. Menos lo que no.',
    items: [
      { id: 'bate', price: 300, once: true, line: 'Un bate. Lo empeñó un chico que quería ir a la universidad. No volvió a por él, así que supongo que fue.' },
      { id: 'walkies', price: 200, once: true, line: 'Uno no va. Te lo digo antes de cobrarte, que aquí somos honrados. Bastante.' },
    ],
    sinDinero: 'No te llega. Aquí se empeña, no se fía. Son cosas distintas, aunque lo parezcan.',
    gracias: ['Trato hecho.', 'Cuídalo. Las cosas de aquí ya han tenido una vida.'],
  },
};

const MORT = [
  'Lo que la gente empeña dice más de un pueblo que el periódico. Este mes: escopetas, crucifijos y una tele. Nadie quiere una tele este mes.',
  'Cada reloj de la pared lleva la hora del día en que lo trajeron. No los pongo en hora. Sería como mentir.',
  'En el 79 me trajeron más cosas que en diez años. Gente que se iba del pueblo con prisa. Algunos no volvieron ni a por el dinero.',
  'El cartel de la persiana lo escribí yo: "NO COMPRAMOS RECUERDOS". Los recuerdos vuelven a por ti. Las guitarras, no.',
  '¿Ves la cortina? Detrás no hay nada que te interese. Lo digo para que no te intereses.',
  'Tu tío Ray vino una vez a empeñar algo. Lo tuvo en la mano un minuto entero. Luego se lo guardó y se fue. Eso también me lo he visto mil veces.',
];

export const TALK_PAWN = {
  async mort(g) {
    const M = t => g.say('mort', t);
    if (!g.mem('mort').talks) {
      await M('Mortimer Kessler. Mort. Compro, vendo y no pregunto. Bueno, pregunto, pero no me acuerdo de las respuestas.');
      await M('Si traes algo para empeñar, déjalo en el mostrador. Si traes preguntas sobre la cajita del escaparate, la respuesta es no.');
      return;
    }
    if (g.st.flags.pawnCajita && !g.st.flags.mortCajita) {
      g.st.flags.mortCajita = true;
      await J(g, 'La cajita de música del escaparate. ¿De quién es?');
      await M('…Ya sabía yo.');
      await M('Me la trajeron en abril del 62. No vendían: pagaron. Un depósito para que estuviera en el escaparate, de cara a la calle, "hasta que vengan a por ella".');
      await M('El depósito llegaba justo hasta este mes. Veinticuatro años. No me preguntes quién la trajo: me hicieron prometer que no lo diría, y yo, de eso, sí me acuerdo.');
      return;
    }
    if (g.st.flags.pawnSuper8 && !g.st.flags.mortSuper8) {
      g.st.flags.mortSuper8 = true;
      await J(g, 'En el libro pone que en agosto del 79 alguien empeñó una Super 8 con la película dentro.');
      await M('El 15 de agosto. Un chaval con la cara blanca. Dijo que volvía el lunes. No volvió.');
      await M('La película sigue dentro. No la he revelado. Hay cosas que una casa de empeños no tiene por qué ver.');
      await M('No se vende. Si un día vuelve, es suya.');
      return;
    }
    if (await comprarOHablar(g, 'mort')) return;
    await M(pickFresh('talk_mort', MORT));
  },
};
Object.assign(STOCK, STOCK_PAWN);

export const INTERACT_PAWN = {
  async pwGold(g) { await J(g, '"WE BUY GOLD". Debajo, más pequeño: "Y plata. Y relojes. Y casi todo". Alguien ha añadido a boli: "menos recuerdos".'); },
  async pwLicencia(g) { await J(g, 'Licencia de prestamista del condado, a nombre de Mortimer Kessler. Expedida en 1958, renovada cada año. El sello de este año es rojo.'); },
  async pwCasa(g) { await J(g, 'Una tele pequeña, una máquina de escribir, una tostadora, una lámpara y un tocadiscos con radio. La tele tiene una etiqueta: "FUNCIONA. A VECES DEMASIADO".'); },
  async pwOcio(g) {
    await J(g, 'Trofeos de bolos, una cámara de fotos, una fila de discos y una cámara Super 8 negra con un punto rojo.');
    await J(g, 'La Super 8 tiene una etiqueta distinta: "NO SE VENDE — 15/8/79".');
  },
  async pwGuitarras(g) { await J(g, 'Cinco guitarras colgadas. Una tiene pegatinas de un grupo del instituto de hace veinte años. Ninguna está afinada; lo sé porque Danny lo diría.'); },
  async pwRelojes(g) {
    await J(g, 'Un muro de relojes. Todos funcionan y ninguno marca la misma hora. El de cuco está parado con el pájaro a medio salir.');
    await J(g, 'Ninguno marca las 3:33. Me sorprende darme cuenta de que lo he buscado.');
  },
  async pwCortina(g) { await J(g, 'Una cortina granate con un cartel: "PRIVADO". Detrás se oye un ventilador. O algo que respira con la misma regularidad que un ventilador.'); },
  async pwVitrinaRelojes(g) { await J(g, 'Relojes de pulsera y de bolsillo sobre terciopelo. Uno de bolsillo tiene la tapa grabada con unas iniciales que alguien ha rayado a propósito.'); },
  async pwAnillos(g) { await J(g, 'Anillos de boda. Muchos. Más de los que debería haber en un pueblo de este tamaño. Cada uno tiene una etiqueta con una fecha. Varias son de agosto del 79.'); },
  async pwLibro(g) {
    await J(g, 'El libro de empeños, abierto en el mostrador. Mort apunta con una letra pequeñísima.');
    await J(g, '"2-IV-86: escopeta del 12. 2-IV-86: crucifijo de plata. 3-IV-86: televisor, el cliente no quiere el dinero, solo que nos lo quedemos".');
    await J(g, 'Muchas páginas atrás, una esquina doblada: "15-VIII-79: cámara Super 8 con película dentro, sin revelar. \'Vuelvo el lunes\'". Al lado, en rojo: "NO VOLVIÓ".');
    g.st.flags.pawnSuper8 = true;
  },
  async pwMedallas(g) { await J(g, 'Medallas militares, una insignia de bombero y una placa de la Feria del Cometa de 1910 «para los niños buenos». Tiene un agujero donde estaba el cometa.'); },
  async pwCajita(g) {
    if (!g.st.flags.pawnCajita) {
      await J(g, 'La cajita del escaparate, vista desde dentro. Está bajo una campana de cristal, de cara a la calle. La bailarina mira hacia fuera, no hacia la tienda.');
      await J(g, 'La etiqueta: "1962 — NO SE VENDE". No tiene llave de cuerda. Alguien la ha quitado.');
      g.st.flags.pawnCajita = true;
      return;
    }
    await J(g, 'Me acerco a la campana. Muy bajito, aunque no tiene cuerda, suena una nota. Una sola.');
    await J(g, 'Es la misma nota con la que empieza la nana de la radio de Briggs. Lo sé sin saber cómo lo sé.');
    g.st.miedo = Math.min(1, (g.st.miedo || 0) + 0.06);
    g.st.flags.cajitaNota = true;
  },
  async pwDiscos(g) { await J(g, 'Una caja de discos de segunda mano. Música country, un disco de villancicos y uno sin carátula que pone a mano "HORA DEL SUEÑO — CANAL 9". Está rayado entero, a propósito.'); },
  async pwBaul(g) { await J(g, 'Un baúl de viaje verde con pegatinas de hoteles. Está cerrado con un candado nuevo. Un baúl viejo con un candado nuevo es la cosa más sospechosa de esta tienda, y eso es decir mucho.'); },
};
