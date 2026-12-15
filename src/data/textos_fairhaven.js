// ===== Textos del Parque Fairhaven =====
// Se mezclan en story.js (INTERACT). Los 7 de Fairhaven, como en BIBLIA.md (14 de agosto de 1979).
const J = (g, t) => g.say('jason', t);
const noche = g => { const h = g.clock.hourAbs % 24; return h >= 21 || h < 6; };

export const INTERACT_FAIRHAVEN = {
  async fhEntrada(g) { await J(g, 'La entrada principal: un arco de chapa con las letras F-A-I-R-H-A-V-E-N, cada una en su círculo, y bombillas fundidas. Las verjas están cerradas con cadena y un cartel de "CLOSED" descolorido por el sol. Yo he entrado por el otro lado. Como todo el mundo, supongo.'); },
  async taquillaVieja(g) {
    await J(g, 'La taquilla vieja. Ventanilla de cristal, un rollo de tickets amarillos pegado por la humedad y la puerta con candado. Por dentro parece seca. Y tiene enchufe.');
    await J(g, 'Si este sitio tuviera luz, sería un buen escondite. Si.');
  },
  async fhNoria(g) {
    await J(g, 'La noria, de cerca. Más alta de lo que parecía desde el museo. Dieciséis góndolas descoloridas, quietas desde 1979. "SKY WHEEL".');
    await J(g, noche(g) ? 'La bombilla roja sigue encendida. Una sola, arriba a la izquierda. No hay luz en todo el parque. Esa bombilla no debería estar encendida.' : 'En una de las góndolas de arriba juraría que hay alguien sentado. Parpadeo. Es la sombra de un tornillo. Seguramente.');
  },
  async chocones(g) { await J(g, 'Los coches de choque. Tres coches parados en mitad de la pista, cada uno mirando a un lado, como si se hubieran quedado congelados a mitad de partida. En uno hay una gorra de béisbol infantil.'); },
  async tunelDoor(g) {
    await J(g, '"THE TUNNEL — A BOAT RIDE TO DREAMLAND". Una luna dormida pintada en la fachada y la boca del túnel tapiada con tablones. "KEEP OUT".');
    await J(g, 'Entre las tablas sale aire frío. Huele a agua estancada, y aquí no hay agua desde hace siete años. Pego el ojo: negro. Y, muy al fondo, algo que podría ser música. O el viento.');
  },
  async barca(g) { await J(g, 'Una barca con forma de cisne, varada en el cauce seco. Lleva pintado un 7. El cisne tiene la pintura de los ojos corrida, como si hubiera llorado.'); },
  async cauce(g) { await J(g, 'El cauce de las barcas: un canal de hormigón seco que sale de El Túnel. Barro agrietado, hojas y una chancla de niño. El agua venía del acueducto, por debajo de la explanada. La cortaron en 1979.'); },
  async carrusel(g) { await J(g, 'El carrusel. Los caballos siguen ensartados en sus barras, con la pintura saltada. A uno le falta un ojo y alguien le ha pintado otro con rotulador. Más grande. Mirando hacia el Túnel.'); },
  async puesto1(g) { await J(g, 'Un puesto de "RING TOSS". Botellas cubiertas de polvo y aros por el suelo. En el mostrador, siete aros apilados con cuidado. Siete.'); },
  async puesto2(g) { await J(g, 'El puesto de dardos. Los globos se deshincharon hace años y cuelgan como pieles. Las dianas tienen agujeros. Todos en el centro.'); },
  async generador(g) {
    await J(g, 'La casa del generador. "DANGER". "STAFF ONLY". La persiana está echada y tiene un candado. Dentro se oye un zumbido muy bajito, intermitente.');
    await J(g, 'Si alguien pusiera esto en marcha, el parque entero se encendería. No sé si eso es una buena idea.');
  },
  async carteles7(g) {
    await J(g, 'Carteles de "DESAPARECIDO" en la valla. Muchos, unos encima de otros, los de debajo amarillos y los de encima nuevos. Siempre las mismas caras.');
    await J(g, 'Daniel Okoro, 9 años. Lisa Marsh, 11. Peter Haines, 10. Amy Lund, 8. "Vistos por última vez el 14 de agosto de 1979 en el parque Fairhaven."');
  },
  async carteles7b(g) {
    await J(g, 'Más carteles. Robert Fitch, 12 años. Susan Kerr, 10. Michael Dunn, 9. Debajo de alguno hay flores, frescas. Alguien ha venido esta semana.');
    await J(g, 'Son siete. Siempre siete. Pero en uno de los carteles viejos, en la esquina, alguien ha escrito a lápiz: "¿Y EL OCTAVO?".');
    g.st.flags.octavoNino = true;
  },
  async vallaTrasera(g) { await J(g, 'La valla trasera del parque. Al otro lado, bosque y la carretera que sube a la colina del Canal 9. La antena se ve entre los pinos, con su luz roja. Alguien ha cortado la alambrada: hay un hueco justo para pasar. Por ahí se sale a la carretera.'); },
};
