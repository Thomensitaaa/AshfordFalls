// ===== Textos de la Ferretería de Gus (interior) =====
// Gus es Vigilante (PERSONAJES): vende linternas «porque sabe lo que viene». Atiende detrás del mostrador.
const J = (g, t) => g.say('jason', t);

export const INTERACT_FERRETERIA = {
  async ferRotulo(g) { await J(g, '"GUS HARDWARE — SINCE 1958". El rótulo está pintado a mano. La G se ha retocado tantas veces que ya es de otro color.'); },
  async ferPilas(g) { await J(g, 'Pilas de todos los tamaños y cajas de velas. Muchas velas. Más de las que necesita un pueblo en un año, y eso que estamos en abril.'); },
  async ferLinternas(g) {
    await J(g, 'Un cartel: "SOLD OUT". Queda una sola linterna roja al fondo de la balda.');
    await J(g, 'Debajo del cartel, a lápiz: "Pedir 60 más. Antes del sábado".');
    g.st.flags.linternasGus = true;
  },
  async ferPintura(g) { await J(g, 'Botes de pintura. Hay un hueco donde debería estar el rojo. Alguien se ha llevado todo el rojo.'); },
  async ferCuerda(g) { await J(g, 'Cajones de tornillos ordenados al milímetro y rollos de cuerda. Gus mide la cuerda con los brazos, dicen. Nunca se equivoca.'); },
  async ferHerramientas(g) { await J(g, 'Un tablero perforado con herramientas colgadas: martillos, serruchos, llaves inglesas. Cada una tiene su silueta pintada detrás. No falta ninguna.'); },
  async ferCalendario(g) {
    await J(g, 'Un calendario de abril de 1986 de una marca de pintura. El sábado 5, el día de la Feria, está rodeado con boli azul.');
    await J(g, 'Al lado, alguien ha dibujado un cometa pequeño. Con la misma forma que el broche de las fotos del diner.');
  },
  async ferGondola(g) { await J(g, 'Bombillas, cinta americana, pilas sueltas, cerillas. Todo lo que hace falta cuando se va la luz. Está todo en el pasillo de la entrada, a mano.'); },
  async ferLibro(g) {
    await J(g, 'El libro de pedidos, abierto. Linternas: 60 en marzo, 60 en abril. Velas: 200.');
    await J(g, 'Una línea subrayada: "Pedido especial: cadena de 10 m y candado de seguridad. Pagado en efectivo. Sin nombre". Recogido el martes.');
    g.st.flags.pedidoCadena = true;
  },
  async ferCaja(g) { await J(g, 'Una caja registradora de manivela. Al lado, un bote de caramelos de menta "para los clientes". Está vacío.'); },
  async ferTimbre(g) {
    const n = g.npc('gus');
    if (n && n.state === 'out' && n.scene === g.sceneId) {
      await J(g, 'Ding.');
      await g.say('gus', 'Te estoy viendo, chico. No hace falta el timbre. Si buscas linternas, llegas tarde. Vuelve el lunes.');
      await g.say('gus', 'Y no toques las llaves de detrás del mostrador. Esas no están a la venta.');
      return;
    }
    await J(g, 'Ding. Nadie viene.');
  },
  async ferLlaves(g) { await J(g, 'La máquina de copiar llaves. Todavía está caliente. Hay limaduras de latón en la bandeja: alguien ha hecho una copia hace poco.'); },
  async ferTableroLlaves(g) {
    await J(g, '"KEYS CUT". Un tablero con llaves de clientes, cada una en su gancho con una etiqueta.');
    await J(g, 'Hay un gancho vacío. Su etiqueta dice "C9", con un 9 rojo. El mismo rojo del logo del Canal 9.');
    g.st.flags.ganchoC9 = true;
  },
  async ferRadio(g) {
    await J(g, 'Una radio vieja sintonizada en la emisora del condado: el parte del tiempo. "Cielos despejados para la Feria del Cometa". Entre frase y frase, un chasquido.');
  },
  async ferBarril(g) { await J(g, 'Un barril de clavos sueltos. Encima, una caja con cerrojos y bisagras de puerta. Gus ha puesto un cartel: "REFUERCE SU PUERTA".'); },
  async ferBarriles(g) { await J(g, 'Barriles de clavos de dos y tres pulgadas. Se venden a peso, con una pala de metal. Huele a hierro.'); },
  async ferCortacesped(g) { await J(g, 'Un cortacésped rojo en exposición: "SPRING SALE". Tiene polvo de un año entero.'); },
  async ferBotas(g) { await J(g, 'Botas de agua amarillas. Un cartel: "LAST 2". ¿Quién compra botas de agua en abril, con el embalse seco?'); },
};
