// ===== Misiones secundarias de las salas (tanda 2: recados de ambiente) =====
// Mismo sistema que data/secundarias.js: viven en g.sides (◇ en el panel) y se enganchan a las charlas con HOOKS.
// Se pueden hacer cualquier día. Son de ambiente: no destapan nada del misterio.
//   sq_rollo     · Cine Rialto       → callejón (puerta de artistas)            → Walt
//   sq_placa     · Museo             → Pawn & Loan (Mort)                       → guía
//   sq_sello     · Comisaría         → Registro del juzgado (secretaria, 9–17) → ayudante
//   sq_banderin  · Escuela (Boyle)   → biblioteca (Historia local)              → Boyle
// Algunos personajes también se hablan desde un objeto (la taquilla del museo, el timbre de la comisaría, la ventanilla
// del Registro): esos objetos llaman a la charla original sin pasar por los ganchos, así que aquí también se envuelven.

import { fmt } from './tiendas.js';

const J = (g, t) => g.say('jason', t);
const presente = (g, id) => (g.npcs || []).find(n => n.id === id && n.state === 'out' && n.scene === g.sceneId);
const PRECIO_PLACA = 200;

export const SIDE_SEC2 = {
  sq_rollo: { title: 'El rollo perdido', steps: { buscar: 'Busca el rollo 3 de NOCHE ROJA en el callejón, junto a la puerta de artistas del Rialto', volver: 'Lleva el rollo a Walt (Cine Rialto)', done: 'Completada' } },
  sq_placa: { title: 'La pieza que falta', steps: { comprar: 'Consigue la placa de 1910 «para los niños buenos» en Pawn & Loan', volver: 'Lleva la placa a la guía del museo (de 10 a 18 h)', done: 'Completada' } },
  sq_sello: { title: 'El sello que falta', steps: { llevar: 'Lleva el permiso de la Feria a la secretaria del Registro (juzgado, de 9 a 17 h)', volver: 'Devuelve el permiso sellado al ayudante (comisaría)', done: 'Completada' } },
  sq_banderin: { title: 'El banderín de 1971', steps: { anuario: 'Busca el anuario de 1971 en la biblioteca (Historia local)', volver: 'Lleva los nombres al entrenador Boyle (patio de la escuela, de 15 a 18:30)', done: 'Completada' } },
};

export const ITEMS_SEC2 = {
  rollo3: { name: 'Rollo 3 de NOCHE ROJA', desc: 'Dos latas de película, frías y pesadas. En la cinta roja de la tapa: «NOCHE ROJA · 3/4 · RIALTO».' },
  placa1910: { name: 'Placa de 1910', desc: '«FERIA DEL COMETA · 1910 · PARA LOS NIÑOS BUENOS». Latón con un agujero redondo donde iba el cometa.' },
  permisoFeria: { name: 'Permiso de fuegos artificiales', desc: 'Impreso de la Oficina del Sheriff para los fuegos de la Feria del Cometa. Firmado por el sheriff. Falta el sello del Registro.' },
  permisoSellado: { name: 'Permiso sellado', desc: 'El permiso de los fuegos de la Feria con el sello del condado, todavía un poco húmedo de tinta.' },
  nombres71: { name: 'Nombres del equipo de 1971', desc: 'Una hoja de libreta con los nueve nombres de las Nutrias de 1971, copiados del anuario.' },
};

export const DOCS_SEC2 = {
  fotogramaRoja: {
    title: 'Fotograma de NOCHE ROJA',
    text: 'Un trozo de película de un solo cuadro, del tamaño de un sello. Walt lo ha cortado del rollo 3 con unas tijeras de uñas.\n\nA contraluz se ve la escena del muelle: la protagonista de espaldas, con un farol, mirando el agua. Todo rojo.\n\nEn la lata alguien escribió con rotulador: «Este cuadro se repite. Cortado 4 veces. — W.F.»',
  },
  anuario71: {
    title: 'Anuario del instituto de Ashford Falls, 1971 (página 48)',
    text: 'LAS NUTRIAS · CAMPEONES DE DISTRITO 1971\n\nFoto de grupo en el gimnasio: nueve chicos con el pelo largo y un balón con el año pintado a mano. Delante, de rodillas, un base bajito y serio: «B. BOYLE (capitán)».\n\nPie de foto: «La mejor temporada de la historia del instituto. 14 victorias y 2 derrotas. ¡Que dure!».\n\nNo duró. Lo siguiente que ganaron fue en 1979, y el banderín de 1979 lleva cinta.',
  },
  registroLlamadas: {
    title: 'Libro de registro de llamadas (marzo de 1986)',
    text: 'Páginas de hace unas semanas. La letra del ayudante, grande y redonda:\n\n· «Gato en el tejado de la iglesia metodista. Bajó solo.»\n· «Petardos en Elm Street (adelantados de la Feria).»\n· «Señora Pratt: el cartero reparte en círculos.»\n· «Coche mal aparcado delante del Rialto (otra vez Walt).»\n· «Luces en el embalse.» · «Luces en el embalse.»\n· «Robo de un gnomo de jardín. Apareció en otro jardín.»\n\nAl margen, con la letra de otro: «¿Desde cuándo?».',
  },
};

// ---------------------------------------------------------------- lo que ven las zonas
export const rolloVisible = g => g.sideStep('sq_rollo') === 'buscar' && !g.st.flags.rolloCogido;

export const INTERACT_SEC2 = {
  async lataRollo(g) {
    if (!rolloVisible(g)) return;
    await J(g, 'Dos latas de película redondas, apoyadas contra la pared como si fueran basura. La cinta roja dice «NOCHE ROJA · 3/4».');
    await J(g, 'Están heladas. Más frías que el callejón. Me las llevo antes de que alguien las tire al contenedor.');
    g.st.flags.rolloCogido = true; g.give('rollo3'); g.side('sq_rollo', 'volver');
  },
};

// ---------------------------------------------------------------- ganchos en las charlas
export const HOOKS_SEC2 = {
  async walt(g) {
    const W = t => g.say('walt', t), s = g.sideStep('sq_rollo');
    if (!g.mem('walt').talks) return false;
    if (!s) {
      await W('Chico. ¿Tienes piernas jóvenes? Me falta el rollo tres de NOCHE ROJA. Sin el tres la película salta del beso al entierro y la gente se queja. Bueno, se quejaría si viniera alguien.');
      await W('El de la distribuidora deja las latas en la puerta de artistas, en el callejón de atrás. Y no llama. Nunca llama. Tráemelo y te lo pago.');
      g.side('sq_rollo', 'buscar'); return true;
    }
    if (s === 'volver' && g.has('rollo3')) {
      g.take('rollo3');
      await J(g, 'Tu rollo tres. Estaba en la puerta de atrás, como decías.');
      await W('Bendito seas. ¿Ves? Fría. Las latas siempre llegan frías, aunque haga calor. La película lo agradece.');
      g.addMoney(100, 'Encargo de Walt');
      await W('Y toma, para tu colección. Un cuadro que sobra en este rollo. Lo corto cada semana y cada semana vuelve a estar. Ya no me molesto en tirarlo.');
      g.addDoc('fotogramaRoja'); g.side('sq_rollo', 'done'); return true;
    }
    return false;
  },
  async guia(g) {
    const S = t => g.say('guia', t), s = g.sideStep('sq_placa');
    if (!g.mem('guia').talks) return false;
    if (!s) {
      await S('¿Te gustan las vitrinas? A mí me gustan cuando están completas. La de 1910 no lo está: falta una placa de la Feria, la de «para los niños buenos».');
      await S('Alguien la sacó el invierno pasado para limpiarla y nunca volvió. Mort, el de la casa de empeños, compra de todo. Si la ves por allí… el museo te la paga. Tengo un sobre para estas cosas.');
      g.side('sq_placa', g.has('placa1910') ? 'volver' : 'comprar'); return true;
    }
    if (s === 'volver' && g.has('placa1910')) {
      g.take('placa1910');
      await J(g, 'La placa de la vitrina de 1910. Estaba en Pawn & Loan.');
      await S('¡Es ella! Tiene la muesca del alfiler en el mismo sitio. Qué alegría. El sobre es tuyo.');
      g.addMoney(300, 'La placa del museo');
      await S('En la Feria de 1910 se repartieron cuarenta, a los niños que se portaban bien en el desfile. El cometa era de latón pegado con cola y a casi todas se les cayó el primer día. Nos quedan dos.');
      await S('Ahora ya son dos otra vez. Voy a ponerle una etiqueta: «DEVUELTA POR UN NIÑO BUENO». Es broma. O no.');
      g.st.flags.placaMuseo = true; g.side('sq_placa', 'done'); return true;
    }
    return false;
  },
  async mort(g) {
    const M = t => g.say('mort', t);
    if (g.sideStep('sq_placa') !== 'comprar' || g.has('placa1910')) return false;
    await J(g, 'La placa de la Feria de 1910 de tu vitrina… es del museo. La están buscando.');
    await M('Todo lo que hay en mis vitrinas es de alguien, chaval. Por eso está en mis vitrinas. Me la trajo una señora en enero. Pagué por ella.');
    const c = await g.ask('mort', `Dos dólares y es tuya. Ni un centavo menos. (Llevas ${fmt(g.money)})`, ['Te la compro.', 'Ahora no.']);
    if (c !== 0) return true;
    if (g.money < PRECIO_PLACA) { await M('Con eso no llegas. Vuelve cuando suenes más al bolsillo.'); return true; }
    g.spend(PRECIO_PLACA); g.give('placa1910'); g.st.flags.placaComprada = true; g.side('sq_placa', 'volver');
    await M('Hecho. Dile a la del museo que la próxima vez cierre la vitrina con llave. Yo lo hago.');
    return true;
  },
  async ayudante(g) {
    const A = t => g.say('ayudante', t), s = g.sideStep('sq_sello');
    if (!g.mem('ayudante').talks) return false;
    if (!s) {
      await A('Oye, sobrino de Ray. ¿Me haces un favor oficial? El permiso de los fuegos de la Feria necesita el sello del Registro, y el Registro está a cincuenta metros. Pero yo estoy solo de guardia.');
      await A('Llévaselo a la secretaria del juzgado, que lo selle, y me lo traes. Si te para alguien, dices que eres «personal auxiliar». No lo eres. Pero suena bien.');
      g.give('permisoFeria'); g.side('sq_sello', 'llevar'); return true;
    }
    if (s === 'volver' && g.has('permisoSellado')) {
      g.take('permisoSellado');
      await J(g, 'El permiso, sellado.');
      await A('¡Mírale! Más rápido que el correo interno. Toma, por las molestias. Del bote del café, no se lo digas al sheriff.');
      g.addMoney(100, 'Encargo del ayudante');
      await A('Y si quieres, mira el libro de llamadas de atrás. No hay nada secreto. Hay un gnomo de jardín, eso sí.');
      await J(g, 'Paso las hojas hacia marzo.');
      g.addDoc('registroLlamadas'); g.st.flags.registroAtras = true; g.side('sq_sello', 'done'); return true;
    }
    return false;
  },
  async secretaria(g) {
    const S = t => g.say('secretaria', t);
    if (g.sideStep('sq_sello') !== 'llevar' || !g.has('permisoFeria')) return false;
    await J(g, 'Me manda el ayudante del sheriff. El permiso de los fuegos de la Feria. Necesita su sello.');
    await S('Claro que lo necesita. Todo lo necesita. ¿Y por qué no viene él? Ah, «está solo de guardia». Lleva solo de guardia desde 1981.');
    await S('A ver… firma del sheriff, fecha, «fuegos artificiales, explanada de la Feria, sábado». Bien.');
    await J(g, '¡Pum! El sello baja con un golpe que retumba por todo el vestíbulo.');
    await S('Ya está. Dile que el sello cuesta veinticinco centavos y que se los perdono por esta vez. Por ti, no por él.');
    g.take('permisoFeria'); g.give('permisoSellado'); g.side('sq_sello', 'volver'); return true;
  },
  async coach(g) {
    const B = t => g.say('coach', t), s = g.sideStep('sq_banderin');
    if (!g.mem('coach').talks) return false;
    if (!s) {
      await B('Tú. Sí, tú, el de las zapatillas. ¿Sabes leer rápido? El mes que viene hay cena de antiguos alumnos y quieren colgar el banderín del 71 con los nombres del equipo.');
      await B('Yo me sé uno. El mío. Los otros ocho… los tengo en la punta de la lengua desde hace quince años. Están en el anuario de la biblioteca, en Historia local. Cópiamelos y te invito a algo.');
      g.side('sq_banderin', 'anuario'); return true;
    }
    if (s === 'volver' && g.has('nombres71')) {
      g.take('nombres71');
      await J(g, 'Los nueve nombres del 71. Tú eras el capitán.');
      await B('Capitán y base. Un metro sesenta y ocho y la mejor muñeca del condado. Hutchins, Kowalski, Reyes… ¡Reyes! Claro. Nunca pasaba la pelota.');
      g.addMoney(150, 'Encargo del entrenador');
      await B('Catorce victorias, dos derrotas. Campeones de distrito. Después de aquello no ganamos nada en ocho años. Disfruta de ganar algo cuando te pase, chaval. Dura menos que un partido.');
      g.st.flags.banderin71 = true; g.side('sq_banderin', 'done'); return true;
    }
    return false;
  },
};

// ---------------------------------------------------------------- objetos que cambian con las misiones
// (se aplican en story.js sobre INTERACT ya montado)
export function envolverSec2(INTERACT) {
  const conGancho = (id, npc) => {
    const o = INTERACT[id];
    INTERACT[id] = async (g, it) => {
      if (presente(g, npc) && await HOOKS_SEC2[npc](g)) { g.mem(npc).talks++; return; }
      return o(g, it);
    };
  };
  conGancho('musTaquilla', 'guia'); conGancho('comInfo', 'ayudante'); conGancho('juzRegistro', 'secretaria');

  const bib = INTERACT.bibEstantes2;
  INTERACT.bibEstantes2 = async (g, it) => {
    if (g.sideStep('sq_banderin') !== 'anuario') return bib(g, it);
    await J(g, 'Entre «El acueducto Dalton» y «Lo que el embalse se llevó» están los anuarios del instituto, uno por año. El de 1971 tiene una nutria en la tapa.');
    await J(g, 'Página 48: «LAS NUTRIAS · CAMPEONES DE DISTRITO». Copio los nueve nombres en una hoja de la libreta.');
    g.addDoc('anuario71'); g.give('nombres71'); g.side('sq_banderin', 'volver');
  };
  const med = INTERACT.pwMedallas;
  INTERACT.pwMedallas = async (g, it) => {
    if (g.st.flags.placaComprada) return J(g, 'Medallas militares y una insignia de bombero. En el terciopelo se nota todavía el hueco de la placa del museo.');
    if (g.sideStep('sq_placa') === 'comprar') return J(g, 'Ahí está: «FERIA DEL COMETA · 1910 · PARA LOS NIÑOS BUENOS». La que falta en el museo. Tendré que hablar con Mort.');
    return med(g, it);
  };
  const ban = INTERACT.gymBanderines;
  INTERACT.gymBanderines = async (g, it) => {
    if (!g.st.flags.banderin71) return ban(g, it);
    await J(g, 'Banderines: 1962, 1971 y 1979. Ahora sé que el de 1971 fue de verdad: campeones de distrito, con Boyle de capitán. Al de 1979 le siguen tapando el año con cinta blanca.');
  };
}
