// ===== Misiones secundarias de las salas (tanda 1: encargos) =====
// Cada una vive en g.sides (se ven en el panel con ◇) y usa flags en g.st.flags.
// Se enganchan a las charlas de los personajes con HOOKS: si el gancho devuelve true, la charla normal no sale.
// Mientras una misión está a medias no hay recordatorios: el personaje habla de lo suyo (el panel ya dice qué falta).
//   sq_valvula · ACE TV & Radio  → Ferretería de Gus → ACE TV
//   sq_libros  · Biblioteca      → Dot's Diner, pasillo de la escuela y cine Rialto → Biblioteca
//   sq_mort    · Pawn & Loan     → Kapow Comics → Pawn & Loan
import { STOCK } from './tiendas.js';

const J = (g, t) => g.say('jason', t);

export const SIDE_SEC = {
  sq_valvula: { title: 'La válvula de Ace', steps: { pedir: 'Pide a Gus la válvula que le guarda a Ace (Ferretería)', volver: 'Lleva la válvula a Ace (ACE TV & Radio)', done: 'Completada' } },
  sq_libros: { title: 'Libros sin devolver', steps: { b0: 'Busca los 3 libros de la biblioteca: diner, escuela y cine (0/3)', b1: 'Busca los libros de la biblioteca (1/3)', b2: 'Busca los libros de la biblioteca (2/3)', volver: 'Devuelve los libros a la bibliotecaria', done: 'Completada' } },
  sq_mort: { title: 'El encargo de Mort', steps: { comprar: 'Consigue un Cosmic Cop nº 12 en Kapow Comics', llevar: 'Lleva el Cosmic Cop nº 12 a Mort (Pawn & Loan)', done: 'Completada' } },
};

export const ITEMS_SEC = {
  valvula: { name: 'Válvula 6V6', desc: 'Una válvula de radio envuelta en papel de periódico. En la caja, con la letra de Gus: «DE ACE. NO VENDER».' },
  librosBib: { name: 'Libros de la biblioteca', desc: 'Con el sello «BIBLIOTECA MUNICIPAL DE ASHFORD FALLS — DEVOLVER». Llevan semanas fuera.' },
};

export const DOCS_SEC = {
  courier1911: {
    title: 'The Ashford Falls Courier — 20 de mayo de 1911 (microficha)',
    text: 'UN AÑO DESPUÉS\nHoy hace un año que el cometa pasó sobre el valle. El pueblo no ha querido actos ni campanas.\n\nLas familias de los trece niños piden, una vez más, que no se hable del asunto. El reverendo ruega lo mismo desde el púlpito. Este periódico respetará su deseo.\n\nSólo una línea, que nos pidió una madre: «Aquella primavera todos los niños soñaban lo mismo. Que alguien lo apunte».\n\n— (Es el primer número de la hemeroteca. El del año anterior no está.)',
  },
};

// ---------------------------------------------------------------- libros (los usan las zonas: props y puntos)
export const LIBROS = { diner: 'libroBib1', escuela: 'libroBib2', cine: 'libroBib3' };
export const libroVisible = flag => g => g.st.flags.librosBusca && !g.st.flags[flag];
const librosTengo = g => Object.values(LIBROS).filter(f => g.st.flags[f]).length;

async function cogerLibro(g, flag, texto) {
  if (g.st.flags[flag]) return;
  await J(g, texto);
  g.st.flags[flag] = true; g.give('librosBib');
  const n = librosTengo(g);
  g.side('sq_libros', n >= 3 ? 'volver' : 'b' + n);
}

export const INTERACT_SEC = {
  libroBib1(g) { return cogerLibro(g, 'libroBib1', 'Un libro con el sello de la biblioteca, olvidado en el reservado: «Pesca con mosca en el noroeste». Tiene una mancha de café en cada página.'); },
  libroBib2(g) { return cogerLibro(g, 'libroBib2', 'En el banco del pasillo, un libro de la biblioteca: «El cometa Halley para jóvenes astrónomos». Alguien ha subrayado la fecha de 1910 tres veces.'); },
  libroBib3(g) { return cogerLibro(g, 'libroBib3', 'Encima del banco naranja hay un libro con el sello de la biblioteca: «Cuentos para dormir». Le falta la última página.'); },
};

// ---------------------------------------------------------------- ganchos en las charlas
export const HOOKS = {
  async ace(g) {
    const A = t => g.say('ace', t), s = g.sideStep('sq_valvula');
    if (!g.mem('ace').talks) return false; // primero se presenta
    if (!s) {
      await A('Oye, chaval. Ya que andas por ahí… Gus me guarda una válvula 6V6 desde hace un mes. Yo no salgo de la tienda: si salgo, el muro se pone nervioso.');
      await A('Tráemela y te doy un dólar. Uno entero.');
      g.side('sq_valvula', 'pedir'); return true;
    }
    if (s === 'volver' && g.has('valvula')) {
      g.take('valvula');
      await J(g, 'Te traigo la válvula de Gus.');
      await A('¡Mira tú! Sin abrir. Gus es el único hombre del pueblo que guarda cosas sin abrirlas.');
      g.addMoney(100, 'Encargo de Ace');
      await A('Es para la radio de los Briggs, la de color crema. Por si era eso. A veces una válvula cansada canta cosas que no son.');
      await A('…No era eso. Le he puesto la nueva antes de que vinieras y sigue igual. Más clara, si acaso.');
      await A('Esa nana la he oído antes. En el 62, por la tele, una madrugada. Mucha gente del pueblo dice que esa noche no oyó nada. Yo la oí.');
      g.st.flags.aceNana = true; g.side('sq_valvula', 'done'); return true;
    }
    return false;
  },
  async gus(g) {
    const G = t => g.say('gus', t);
    if (g.sideStep('sq_valvula') !== 'pedir') return false;
    await J(g, 'Vengo a por la válvula de Ace.');
    await G('¿La de Ace? Por fin. Lleva un mes en la trastienda ocupando sitio. Él no sale, ¿verdad? Nunca sale.');
    await G('Toma. Y dile que no me la pague, que me debe una radio y ya estamos en paz.');
    g.give('valvula'); g.side('sq_valvula', 'volver'); return true;
  },
  async bibliotecaria(g) {
    const B = t => g.say('bibliotecaria', t), s = g.sideStep('sq_libros');
    if (!g.mem('bibliotecaria').talks) return false;
    if (!s) {
      await B('Ya que eres un Dalton y los Dalton me deben libros desde 1934, podrías empezar a saldar la cuenta.');
      await B('Tres libros sin devolver. Uno lo dejó alguien en el diner de Dot, otro está en la escuela y el tercero lo vieron en el cine. La gente lee en cualquier sitio menos aquí.');
      await B('Tráemelos y te dejo mirar la hemeroteca. Los cajones de microfichas no se abren a cualquiera.');
      g.st.flags.librosBusca = true; g.side('sq_libros', 'b' + librosTengo(g)); return true;
    }
    if (s === 'volver') {
      g.take('librosBib');
      await J(g, 'Aquí están los tres.');
      await B('Pesca, el cometa y… cuentos para dormir. Sin la última página. Ese siempre vuelve sin la última página.');
      await B('Trato es trato. Primer cajón de la hemeroteca, el de 1911. Es el número más antiguo que tenemos. No me preguntes por el anterior.');
      await J(g, 'Pongo la microficha en el lector. La luz verde tarda en calentarse.');
      g.addDoc('courier1911'); g.side('sq_libros', 'done'); return true;
    }
    return false;
  },
  async mort(g) {
    const M = t => g.say('mort', t), s = g.sideStep('sq_mort');
    if (!g.mem('mort').talks) return false;
    if (!s) {
      await M('Tú lees tebeos, ¿no? Tienes cara de leer tebeos. Tengo un cliente que busca un Cosmic Cop, el número 12. Paga bien y no da su nombre. Como debe ser.');
      await M('Tráemelo de la tienda de Spike y te doy un dólar cincuenta. Cuesta setenta y cinco centavos. Haz la cuenta.');
      g.side('sq_mort', g.has('comic12') ? 'llevar' : 'comprar'); return true;
    }
    if (s === 'llevar' && g.has('comic12')) {
      g.take('comic12');
      await J(g, 'El Cosmic Cop nº 12, para tu cliente.');
      await M('Déjame ver… Sin doblar. Spike los trata como si fueran huevos.');
      g.addMoney(150, 'Encargo de Mort');
      await M('Mi cliente dice que el 13 existe. Que lo imprimieron y lo retiraron en una semana. Yo no pregunto. Pero si un día ves uno, ya sabes dónde estoy.');
      g.side('sq_mort', 'done'); return true;
    }
    return false;
  },
};

// comprar el nº 12 en Kapow adelanta el encargo de Mort
const c12 = STOCK.spike.items.find(i => i.id === 'comic12');
if (c12) c12.after = g => { if (g.sideStep('sq_mort') === 'comprar') g.side('sq_mort', 'llevar'); };
