// ===== Textos de la Calle Mayor este (el Arco) =====
// Se mezclan en story.js (INTERACT).
const J = (g, t) => g.say('jason', t);
const h24 = g => g.clock.hourAbs % 24;

export const INTERACT_ESTE = {
  async tvs(g) {
    await J(g, 'Tres teles en el escaparate, encendidas, las tres con nieve. Ni un canal. Un cartelito: "TV — REPARAMOS TODO".');
    if (h24(g) >= 21 || h24(g) < 6) await J(g, 'De noche, la nieve se ve más blanca. Y por un segundo juraría que las tres han hecho la misma forma. Como una cara. No. Nieve.');
  },
  async tvDoor(g) { await J(g, h24(g) >= 9 && h24(g) < 18 ? 'ACE TV & Radio. Dentro hay teles destripadas por todas partes y un señor con una lupa en la frente. No levanta la vista. "Si no traes nada roto, no traes nada", dice.' : 'Cerrado. "Volvemos mañana a las 9. Si se le ha roto la tele, no la mire."'); },
  async pawnDoor(g) { await J(g, h24(g) >= 10 && h24(g) < 19 ? 'Pawn & Loan. Huele a polvo y a cosas de otra gente. No tengo nada que empeñar, salvo mi dignidad, y ya la gasté el primer día de instituto.' : 'Cerrado, con persiana metálica. Alguien ha escrito encima con rotulador: "NO COMPRAMOS RECUERDOS".'); },
  async pawnWindow(g) { await J(g, 'Guitarras, relojes, un trofeo de bolos y una cámara Super 8. Al fondo, una cajita de música abierta con una bailarina que no gira. Etiqueta: "1962 — NO SE VENDE". ¿Para qué la tienen en el escaparate?'); },
  async spillwayDoor(g) { await J(g, h24(g) >= 16 ? 'The Spillway. Música country, bolas de billar y humo. Tengo quince años: el portero me mira como si yo fuera un chiste malo. Tiene razón.' : 'The Spillway, cerrado hasta las 4. Por la rendija se ve la tele del bar encendida, sin nadie mirando.'); },
  async arcoEscalera(g) {
    await J(g, 'Una escalera de hierro sube por la pila del Arco hasta el canal. Está enjaulada, con una portezuela y un candado. Cartel amarillo: "MANTENIMIENTO — PROHIBIDO SUBIR".');
    await J(g, 'Los primeros peldaños están brillantes, sin óxido. Alguien sube por aquí. A menudo.');
  },
  async arcoPlaca(g) {
    await J(g, 'El Arco. Uno de los Trece Arcos del acueducto, cruzando la calle por arriba. La placa dice "ARCO VII — 1934". El año en que inundaron el pueblo viejo.');
    await J(g, 'En la piedra de la clave hay algo picado: un círculo con una cola. Como un cometa. La piedra de alrededor está vieja y gris, pero las marcas parecen recientes.');
    g.st.flags.sigiloArco = true;
  },
  async arcoCalle(g) { await J(g, 'Por debajo del Arco se ve la calle que sigue hacia el norte, y el acueducto alejándose por la colina, arco tras arco. Desde aquí parece una cremallera cosiendo el pueblo.'); },
  async canalE(g) { await J(g, 'El canal de la acera sur. Casi seco por la sequía: un hilo de agua verde y piedras al aire. Las pilas del Arco están metidas dentro, con marcas de hasta dónde llegaba el agua. Llegaba muy alto.'); },
  async barrierE(g) { await J(g, 'Vallas de obras. "DESVÍO POR ELM STREET". Por la acera sí se pasa: el problema es la calzada, no yo.'); },
  async barrierE2(g) { await J(g, 'La calzada acaba aquí, con vallas. Más allá solo hay pinos y la explanada del museo.'); },
  async museoSign(g) { await J(g, '"FAIR — SAT 5 — >>>". La Feria del Cometa, por ahí. Han dibujado un cometa con tiza que sonríe. Otra vez los cometas sonrientes.'); },
};
