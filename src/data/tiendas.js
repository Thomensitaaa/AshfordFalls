// ===== Dinero y tiendas (versión sencilla) =====
// El dinero se guarda en céntimos en g.st.money. Jason empieza con 85 centavos y cobra 3 $/hora en Rewind Video
// (JUGABLES): Ray le paga el turno al cerrar. Cada vendedor tiene su catálogo; lo comprado va al inventario
// (los consumibles se acumulan: g.inv.qty). Usar los objetos (linterna, comida contra el miedo) llegará después.
import { pick } from '../util.js';

export const MONEY_START = 85;
export const fmt = c => '$' + (c / 100).toFixed(2);

// objetos que se venden (se mezclan con STORY.ITEMS). stack: se acumulan
export const ITEMS_TIENDA = {
  pilas: { name: 'Pilas (pack de 2)', desc: 'Pilas grandes de las de linterna. Gus dice que duran «lo justo».', stack: true },
  linternaGus: { name: 'Linterna roja', desc: 'La última que le quedaba a Gus. Pesa, alumbra y sirve de porra.' },
  velas: { name: 'Velas', desc: 'Velas blancas de las de apagón, con una caja de cerillas.', stack: true },
  cinta: { name: 'Cinta americana', desc: 'Un rollo plateado. Arregla casi todo.', stack: true },
  cafe: { name: 'Café para llevar', desc: 'Café de Dot en vaso de cartón. Quita el sueño y templa los nervios.', stack: true, food: true },
  tarta: { name: 'Trozo de tarta de manzana', desc: 'Envuelto en una servilleta. Comer algo dulce calma el miedo.', stack: true, food: true },
  batido: { name: 'Batido de fresa', desc: 'En vaso de metal, «para devolver». Calma el miedo.', stack: true, food: true },
  palomitas: { name: 'Palomitas del Rialto', desc: 'Una bolsa de palomitas de ayer. Como siempre.', stack: true, food: true },
  comic12: { name: 'Cosmic Cop nº 12', desc: 'El último número. El 13 «no existe», según Spike.' },
  cromos: { name: 'Sobre de cromos del cometa', desc: 'Cinco cromos del Halley. Seguro que te salen repetidos.', stack: true },
};

// catálogos: id del objeto, precio en céntimos y, si hace falta, condición o frase del vendedor al comprar
export const STOCK = {
  gus: {
    hola: '¿Qué te pongo, chico?',
    items: [
      { id: 'pilas', price: 75 },
      { id: 'linternaGus', price: 350, once: true, line: '¿Una linterna? Es la última. ¿Para qué quiere un crío una linterna en abril?… No es asunto mío. Toma.', flag: 'gusLinterna' },
      { id: 'velas', price: 50 },
      { id: 'cinta', price: 125 },
    ],
    sinDinero: 'No te llega, chico. Aquí no se fía. Ni al sobrino de Ray.',
    gracias: ['Gracias. Y ten cuidado por ahí.', 'Buena compra.', 'Que te aproveche. Bueno, son pilas.'],
  },
  dot: {
    hola: '¿Qué te pongo, cariño?',
    items: [
      { id: 'cafe', price: 40 },
      { id: 'tarta', price: 95 },
      { id: 'batido', price: 100 },
    ],
    sinDinero: 'Te falta un poco, cariño. Vuelve cuando Ray te pague. Que te pague, ¿eh?',
    gracias: ['Aquí tienes. Invita la casa a la sonrisa.', '¡Marchando! Bueno, ya está hecho.', 'Para ti, cielo. Y vuelve a casa temprano.'],
  },
  lou: {
    hola: '¿Cambio? Monedas de 25, para las máquinas.',
    items: [
      { id: 'moneda', price: 25, when: g => !g.has('moneda'), after: g => { if (g.sideStep('sq_record') === 'coin') g.side('sq_record', 'play'); } },
    ],
    sinDinero: 'Sin dinero no hay monedas, chaval. Es la ley de la física.',
    gracias: ['Que se te dé bien.', 'Suerte con COMET RUN. La vas a necesitar.'],
  },
  spike: {
    hola: 'Bienvenido al templo. ¿Qué te llevas?',
    items: [
      { id: 'comic12', price: 75, once: true },
      { id: 'cromos', price: 25 },
    ],
    sinDinero: 'Sin pasta no hay cómics. Lo pone en el cartel: NO SE FÍA.',
    gracias: ['Gran elección. Bueno, elección.', 'Que lo disfrutes. No lo dobles.'],
  },
  marge: {
    hola: '¿Palomitas? Son de ayer.',
    items: [
      { id: 'palomitas', price: 75 },
    ],
    sinDinero: 'Te falta dinero, chico. Las palomitas de ayer también cuestan.',
    gracias: ['Que aproveche.', 'No me las devuelvas, que te conozco.'],
  },
};

// Menú de compra. Devuelve true si ha comprado algo.
export async function vender(g, who) {
  const S = STOCK[who]; if (!S) return false;
  let bought = false, first = true;
  for (;;) {
    const list = S.items.filter(s => (!s.once || !g.has(s.id)) && (!s.when || s.when(g)));
    if (!list.length) { await g.say(who, 'No me queda nada que venderte, de momento.'); return bought; }
    const names = list.map(s => `${g.data.ITEMS[s.id].name} · ${fmt(s.price)}`);
    const c = await g.ask(who, (first ? S.hola : '¿Algo más?') + `  (Llevas ${fmt(g.money)})`, [...names, 'Nada, gracias.']);
    first = false;
    if (c == null || c >= list.length) return bought;
    const s = list[c];
    if (g.money < s.price) { await g.say(who, S.sinDinero); continue; }
    g.spend(s.price); g.addItem(s.id); bought = true;
    if (s.flag) g.st.flags[s.flag] = true;
    if (s.after) s.after(g);
    await g.say(who, s.line || pick(S.gracias));
  }
}

// Opciones extra en el menú de un vendedor (p. ej. trabajillos, data/trabajos.js): EXTRAS[who] = [{ label, when(g), run(g) }]
export const EXTRAS = {};
// Pregunta inicial al hablar con un vendedor: comprar, las opciones extra que toquen o solo hablar
export async function comprarOHablar(g, who) {
  const ex = (EXTRAS[who] || []).filter(e => !e.when || e.when(g));
  const c = await g.ask('jason', '…', ['Quiero comprar algo.', ...ex.map(e => e.label), 'Solo quería hablar.']);
  if (c === 0) { await vender(g, who); return true; }
  if (c > 0 && c <= ex.length) { await ex[c - 1].run(g); return true; }
  return false;
}
