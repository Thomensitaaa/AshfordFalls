// ===== Textos de la Colina del Canal 9 =====
// Se mezclan en story.js (INTERACT). Whitaker vive en la falda; de 20 a 23 h está en el pueblo (ver npcs.js).
const J = (g, t) => g.say('jason', t);
const h24 = g => g.clock.hourAbs % 24;
const noche = g => h24(g) >= 21 || h24(g) < 6;
const fuera = g => h24(g) >= 20 && h24(g) < 23.2;          // Whitaker está en la Calle Mayor

export const INTERACT_COLINA = {
  async whitDoor(g) {
    if (fuera(g)) { await J(g, 'Llamo. Nada. La camioneta está, pero la casa está a oscuras, salvo una lucecita verde detrás de la ventana. Como un aparato encendido.'); return; }
    if (h24(g) >= 23.2 || h24(g) < 7) { await J(g, 'Es tardísimo. Se oye una radio dentro, muy bajita, solo ruido. Mejor no llamar a estas horas.'); return; }
    await J(g, 'Llamo dos veces. Pasos. Alguien aparta un poco la cortina y la vuelve a dejar caer.');
    await g.say('whit', 'No compro nada. Y no firmo nada.');
    if (g.mem('whit').talks) await g.say('whit', '…Ah. Eres tú, el chico de la tienda de vídeos. Hoy no, chico. Hoy no.');
    else await J(g, 'Y ya está. La puerta no se abre. En el felpudo pone "GO AWAY", y no lo dice de broma.');
  },
  async whitVentana(g) {
    await J(g, 'La ventana tiene las cortinas casi cerradas. Por la rendija se ven estanterías llenas de aparatos: radios, un osciloscopio, una tele sin carcasa.');
    if (noche(g)) await J(g, 'La tele está encendida. Sin imagen: solo nieve. Pero el señor de la casa la está mirando como quien mira un programa.');
  },
  async buzonWhit(g) {
    await J(g, 'Un buzón con un "1" pintado a mano. Está lleno: propaganda, facturas… y un sobre de la compañía eléctrica con el sello "ÚLTIMO AVISO".');
    await J(g, 'No es asunto mío. Pero el sobre de debajo lleva un remite raro: "KCN9 — Dpto. de Personal". Matasellos de 1962.');
  },
  async camioneta(g) {
    await J(g, 'Una camioneta verde, vieja pero cuidada. En la caja hay un rollo de cable coaxial, una escalera y una caja de herramientas con el nombre "WHITAKER" grabado.');
    await J(g, 'En el salpicadero, una pegatina medio arrancada: el logo del Canal 9. Un 9 dentro de una antena con rayitos.');
  },
  async antenaCanal9(g) {
    await J(g, 'Allí arriba está la emisora del Canal 9. Un edificio bajo y, al lado, la antena: una torre de hierro que se ve desde todo el pueblo.');
    if (noche(g)) await J(g, 'La luz roja de la punta parpadea. Encendida… apagada… encendida. No lleva un ritmo normal. Es como si contara algo.');
    else await J(g, 'De día la luz roja casi no se ve. Pero la miro un rato y ahí está: un parpadeo. Otro. Lleva apagada desde 1962, dicen.');
  },
  async cartel9(g) { await J(g, 'Un cartel verde: "CHANNEL 9 — 2 MI". Tiene agujeros de perdigones. Alguien ha usado el Canal 9 para practicar tiro. Varias veces.'); },
  async posteCables(g) {
    await J(g, 'Un poste de teléfono. Los cables suben por la ladera hasta la emisora. Si la emisora está muerta desde 1962… ¿por qué los cables parecen nuevos?');
  },
  async vistaPueblo(g) {
    await J(g, 'Desde aquí se ve todo Ashford Falls: la Calle Mayor, el campanario, la noria parada de Fairhaven y, al fondo, la presa con el embalse.');
    if (noche(g)) await J(g, 'De noche, las luces del pueblo parecen pocas. Y entre ellas, en algunas ventanas, el mismo resplandor azul de las teles. Todas a la vez.');
  },
};

// ---- explanada de la emisora
export const INTERACT_EMISORA = {
  async emisoraDoor(g) {
    await J(g, 'Puertas de cristal con una cadena gruesa y un candado raro: tiene grabado el logo del Canal 9, el 9 dentro de una antena. No es un candado de ferretería. Es un candado hecho para esta puerta.');
    await J(g, 'Por el cristal sucio se ve un pasillo con moqueta naranja y, al fondo, una puerta con un cartel: "ON AIR". Apagado. Creo.');
    g.st.flags.candadoCanal9 = true;
  },
  async emisoraLetras(g) { await J(g, 'Letras de chapa azul: "CHANN_L 9". La E se cayó y dejó su sombra en el hormigón, más clara que el resto. Veinticuatro años de sol alrededor de una letra que ya no está.'); },
  async letraCaida(g) { await J(g, 'La E, tirada en el suelo. Los tornillos de detrás no están oxidados ni rotos: están desenroscados. Alguien la quitó. Con destornillador.'); },
  async recepcion(g) { await J(g, 'La ventanilla de recepción, con la persiana bajada. Hay un timbre. No lo toco. Bueno, lo toco. No suena. Mejor.'); },
  async transmisor(g) {
    await J(g, 'La caseta del transmisor. "DANGER". "STAFF ONLY". Pego la oreja a la puerta metálica.');
    await J(g, 'Zumba. Un zumbido grave y constante, como una nevera enorme. Algo ahí dentro está encendido. En una emisora cerrada desde 1962.');
  },
  async antenaBase(g) {
    await J(g, 'La base de la antena. Desde aquí abajo no se ve el final: la torre se pierde hacia arriba, franjas rojas y blancas, hasta la luz.');
    await J(g, 'La valla tiene candado y alambre de espino, y la escalerilla tiene su propia jaula, también cerrada. En la caja de conexiones hay un piloto verde encendido.');
    if (noche(g)) await J(g, 'Arriba, la luz roja parpadea. Aquí abajo, en la caja, el piloto verde parpadea con ella. A la vez. Exactamente a la vez.');
  },
  async furgoneta(g) {
    await J(g, 'La furgoneta de exteriores del Canal 9: "9 NEWS". Ruedas pinchadas, la parabólica del techo torcida y un nido en el retrovisor.');
    await J(g, 'Dentro, en el asiento, una caja de cintas de vídeo con etiquetas a mano. Solo leo una: "ABRIL 62 — NO EMITIR". Las puertas están cerradas.');
  },
  async parabolica(g) { await J(g, 'Una parabólica grande, comida por el óxido. No apunta al cielo: apunta abajo, al pueblo. A las casas. Como si en vez de recibir, escuchara.'); },
  async huellas(g) {
    await J(g, 'En el barro de la explanada hay huellas. De botas, de varias personas. Y recientes: el borde aún no se ha secado.');
    await J(g, 'Van de la carretera a la caseta del transmisor y vuelven. Nadie viene aquí arriba, dicen. Pues alguien viene.');
    g.st.flags.huellasEmisora = true;
  },
};
