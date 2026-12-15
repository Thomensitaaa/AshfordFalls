// ===== Textos de los interiores de la plaza: Biblioteca municipal y Oficina del Sheriff =====
// Se mezclan en story.js (INTERACT). Las conversaciones de la bibliotecaria y el ayudante están en textos_plaza.js.
import { pick } from '../util.js';
import { TALK_PLAZA } from './textos_plaza.js';

const J = (g, t) => g.say('jason', t);
// ¿Está esta persona en la sala? (para hablar con ella a través del mostrador)
const presente = (g, id) => (g.npcs || []).find(n => n.id === id && n.state === 'out' && n.scene === g.sceneId);
async function hablar(g, id) { const n = presente(g, id); if (!n) return false; await TALK_PLAZA[id](g, n); g.mem(id).talks++; return true; }

export const INTERACT_PLAZA_INT = {
  // ---------------------------------------------------------------- BIBLIOTECA
  async bibMostrador(g) {
    if (await hablar(g, 'bibliotecaria')) return;
    await J(g, 'No hay nadie en recepción. Hay un timbre, pero tiene un papelito pegado encima: "NO". Solo eso.');
  },
  async bibRadio(g) {
    if (!g.mem('bibRadio').seen) { g.mem('bibRadio').seen = 1; return J(g, 'Una radio de válvulas de las de antes, de baquelita marrón. Está encendida muy bajito, entre dos emisoras. Ni música ni voces: un siseo, como agua corriendo por una tubería.'); }
    await J(g, pick([
      'Giro un poco el dial. Siseo. Un poco más. Siseo. Un poco más… y por un segundo alguien cuenta en voz baja: "…once, doce…". Luego, siseo otra vez.',
      'La aguja del dial está pegada con cinta adhesiva en un punto sin número. Alguien quiere que se quede justo ahí.',
      'Pongo la mano encima. Está caliente, como todas las radios viejas. Pero vibra un poco. Como si respirara.',
    ]));
  },
  async bibFichero(g) {
    await J(g, pick([
      'El fichero de tarjetas. Busco "Dalton": Dalton, Elias. "Planos del acueducto y la presa. Archivo, sótano. NO SE PRESTA." Debajo, a lápiz: "NI SE MIRA".',
      'Busco "Fairhaven": hay una tarjeta, pero las fichas que debería haber detrás no están. Solo el hueco, y polvo con la forma de un taco de tarjetas.',
      'Busco "Canal 9". "Ver: Televisión, historia local". Busco "Televisión, historia local". "Ver: Canal 9". Genial.',
      'Un cajón está abierto. Tarjetas de préstamo de 1979. Muchas son de niños. Muchas no se devolvieron nunca.',
    ]));
  },
  async bibCarro(g) {
    await J(g, pick([
      'El carrito de las devoluciones. "Moby Dick", "Guía de pesca del noroeste", "El faro" y un libro de recetas con una página doblada: sopa de pescado.',
      'Todos los libros del carrito tienen el canto ondulado, como si se hubieran mojado y secado al sol. Todos.',
    ]));
  },
  async bibEstantes(g) {
    await J(g, pick([
      'Novela, de la A a la M. Hay un hueco en la D. El tejuelo del libro de al lado dice "DALTON, R." No sabía que alguien de mi familia hubiera escrito un libro.',
      'Las baldas de arriba no las alcanza nadie. Ahí hay libros con el lomo en blanco. Ningún título. Ningún autor.',
      'Ciencia ficción. Alguien ha dejado un marcapáginas en todos los libros que hablan de cometas. Todos en la misma página: la 133.',
    ]));
  },
  async bibEstantes2(g) {
    await J(g, pick([
      'Historia local: "Ashford Falls, 1890-1934", "El acueducto Dalton" y "Lo que el embalse se llevó", de un autor que firma solo con iniciales.',
      '"Lo que el embalse se llevó". Lo abro: falta el capítulo seis. Arrancado con cuidado, sin romper ni una hoja de alrededor.',
    ]));
  },
  async bibVentana(g) {
    await J(g, g.clock.hour >= 20 || g.clock.hour < 7
      ? 'Por el ventanal solo se ve mi reflejo. Y detrás, la biblioteca. Y detrás de la biblioteca, mi reflejo otra vez, pero más lejos.'
      : 'Por el ventanal se ve la torre del juzgado y, mucho más lejos, la línea gris del embalse. Desde aquí parece muy quieto.');
  },
  async bibArchivo(g) {
    if (!g.mem('bibArchivo').seen) { g.mem('bibArchivo').seen = 1; return J(g, '"ARCHIVO · SOLO PERSONAL". Cerrada con llave. Por la rendija de abajo sale un aire frío y huele a humedad. Ahí abajo están los planos de mi bisabuelo.'); }
    await J(g, pick([
      'Pego la oreja a la puerta. Se oye gotear. Despacio. Tic. Tic. Como un reloj que va tarde.',
      'La cerradura es nueva. La puerta es de 1935. Alguien cambió la cerradura hace poco.',
      'Sin la llave de la bibliotecaria, no hay manera. Y no tiene pinta de prestarla.',
    ]));
  },
  async bibRetrato(g) {
    if (!g.mem('bibRetrato').seen) { g.mem('bibRetrato').seen = 1; return J(g, 'Un retrato al óleo: "E. DALTON". Traje oscuro, camisa blanca… y donde debería estar la cara, una mancha de humedad. Justo ahí. En toda la pared no hay otra.'); }
    await J(g, pick([
      'La mancha tiene la forma de una cara. No la suya, creo. Una más pequeña.',
      'Me acerco. El cuadro está seco. La mancha está debajo de la pintura, no encima.',
      'Igual que la estatua de la plaza. A Elias Dalton no le dejan tener cara en ningún sitio.',
    ]));
  },
  async bibReloj(g) {
    await J(g, pick([
      'El reloj de la biblioteca va bien. Es el único del pueblo que va bien. Debajo, el cartel de SILENCE en inglés, porque aquí el silencio es oficial.',
      'Tic, tac. Aquí dentro se oye más fuerte que cualquier otra cosa. Será el silencio. O será el reloj.',
    ]));
  },
  async bibMesa(g) {
    await J(g, pick([
      'Una mesa larga de roble con lámparas verdes. Alguien ha grabado en la madera, muy pequeñito: "C. ESTUVO AQUÍ". Y debajo, otra letra: "Y YO".',
      'Hay un libro abierto: "Ingeniería hidráulica para todos". Alguien ha subrayado una frase: "El agua siempre vuelve a su cauce".',
      'Me siento un momento. Las lámparas zumban. La silla cruje. Por un segundo, me siento como en clase. Me levanto.',
    ]));
  },
  async bibGlobo(g) { await J(g, pick(['Un globo terráqueo de antes de muchas guerras. Lo giro: Oregón ni sale. Ashford Falls, menos.', 'Alguien ha marcado con un punto de boli el sitio exacto del pueblo. Bueno, aproximado. Bueno, en el Pacífico.'])); },
  async bibMicro(g) {
    if (!g.mem('bibMicro').seen) { g.mem('bibMicro').seen = 1; return J(g, 'El lector de microfichas. Tiene puesta una ficha del Courier de 1934: "INAUGURADA LA PRESA DALTON. EL PUEBLO VIEJO DESCANSA BAJO LAS AGUAS". En la foto, todo el pueblo aplaude.'); }
    await J(g, pick([
      'Giro la manivela. Anuncios de 1934: tractores, tónicos, "VISITE EL NUEVO EMBALSE". Y una esquela: siete apellidos en la misma semana.',
      'Me acerco a la foto de la inauguración. En primera fila, un hombre con planos bajo el brazo. Mi bisabuelo. La microficha está rayada justo en su cara.',
    ]));
  },
  async bibMicro2(g) {
    const m = g.mem('bibMicro2');
    if (!m.seen) { m.seen = 1; return J(g, 'Este lector tiene puesta otra ficha: el Courier de agosto de 1979. Voy pasando días… 12, 13, 14… y el del 14 de agosto salta de la página 2 a la 4. Falta un fotograma. Recortado.'); }
    await J(g, pick([
      'Vuelvo al 14 de agosto de 1979. Donde debería estar la página 3, la película está cortada a tijera y pegada con celo. Muy limpio. Muy a propósito.',
      'En la página 2 del 14 de agosto: "FAIRHAVEN CIERRA SUS PUERTAS TRAS EL ACCIDENTE". No dice qué accidente. La continuación estaba en la página 3.',
      'Miro el borde del corte con la lupa del lector. En la última línea que se ve, media palabra: "…OMEN". Nada más.',
    ]));
  },
  async bibCajones(g) {
    await J(g, pick([
      'Microfichas del Courier por años: 1911, 1930, 1950, 1970. Cada cajón tiene una etiqueta escrita a máquina. El de 1979 tiene dos etiquetas. Una encima de otra.',
      'Abro el cajón de los 50. Todo en orden. Abro el de los 70. Todo en orden… menos un hueco en agosto del 79 del tamaño de una ficha.',
    ]));
  },
  async bibPeriodicos(g) {
    await J(g, pick([
      'El Courier de hoy: "LA FERIA DEL COMETA BATE RÉCORD DE VOLUNTARIOS". "EL EMBALSE, A SU NIVEL MÁS ALTO EN 20 AÑOS". "SE BUSCAN GATOS GRISES".',
      'El Oregonian de ayer. En la sección de sucesos, tres líneas: "Avistan luces en el embalse de Ashford Falls. El sheriff lo atribuye a pescadores furtivos".',
      'Una revista de televisión. Programación de Canal 9: hasta las 12. Luego, carta de ajuste. Nadie ha escrito nada en las 3:33. Esta vez.',
    ]));
  },
  async bibPortada(g) { await J(g, 'Primera plana enmarcada: "ASHFORD FALLS COURIER · 1934". Foto de la presa recién acabada. Pie de foto: "UN PUEBLO NUEVO SOBRE EL VIEJO". Dicho así suena peor que como quisieran.'); },
  async bibMapa(g) {
    await J(g, pick([
      'Mapa del pueblo viejo, 1890. Calles, la iglesia, la escuela, el río… Todo lo que ahora está bajo el embalse. Alguien ha marcado la iglesia con una cruz roja muy pequeña.',
      'El río del mapa va justo por donde hoy corre el acueducto. Como si el acueducto fuera el río, pero levantado del suelo. Trece arcos. Trece puentes en el mapa.',
    ]));
  },

  // ---------------------------------------------------------------- OFICINA DEL SHERIFF
  async comInfo(g) {
    if (await hablar(g, 'ayudante')) return;
    await J(g, 'Toco el timbre del mostrador. Ding. Desde el fondo, alguien grita: "¡Un momento!". Llevo esperando ese momento un rato.');
  },
  async comLibro(g) {
    if (!g.mem('comLibro').seen) { g.mem('comLibro').seen = 1; return J(g, 'El libro de registro de llamadas, abierto sobre el mostrador. Hoy: "buzón robado (Elm)", "vaca en la carretera vieja", "luces en el embalse", "luces en el embalse", "luces en el embalse".'); }
    await J(g, pick([
      'Paso hacia atrás. "Luces en el embalse" aparece casi cada noche desde hace dos semanas. Siempre a la misma hora: entre las tres y las cuatro.',
      'Al lado de cada "luces en el embalse", alguien ha escrito "pescadores" con otra letra. Y al lado de uno, otra letra más: "¿A las 3:33? — H.M."',
      'En la página de hoy hay una denuncia de los Miller: "perro (Max) aullando de madrugada hacia el embalse". Resuelto: "es un perro".',
    ]));
  },
  async comPuerta(g) {
    await J(g, pick([
      'La portezuela de la barandilla. Tiene un pestillo por dentro. Por fuera solo tiene un cartel: "SOLO PERSONAL AUTORIZADO". Yo no estoy autorizado ni para estar aquí.',
      'Podría saltarla. Mide lo que mide un niño de ocho años. Pero hay un ayudante del sheriff a tres metros. Mejor no.',
    ]));
  },
  async comBuscados(g) {
    await J(g, pick([
      'Carteles de SE BUSCA: un tipo que robaba gasolina, otro que robaba gasolina mejor. Y uno de 1979, amarillento, sin foto: "SE BUSCA INFORMACIÓN". Nada más.',
      'Hay una marca más clara en la pared, de un cartel que quitaron. Del tamaño exacto de los carteles de niños desaparecidos.',
    ]));
  },
  async comMapa(g) {
    await J(g, 'Por encima de las mesas se ve un mapa del condado lleno de chinchetas rojas. Casi todas alrededor del embalse. Debajo, una tarjeta: "LUCES". Alguien se lo está tomando en serio.');
  },
  async comBebedero(g) {
    await J(g, pick([
      'Bebo un vaso. El agua sabe a hierro y a algo más, como a piedra mojada. El ayudante me mira beber como si fuera un acto de valor.',
      'En la garrafa sube una burbuja. Glup. Luego nada. Luego otra: glup. Como si alguien respirara debajo del agua.',
    ]));
  },
  async comMaquina(g) {
    if (g.mem('comMaquina').seen) return J(g, 'La máquina sigue teniendo una chocolatina atascada en la espiral. Es la que quería. Siempre es la que quieres.');
    g.mem('comMaquina').seen = 1;
    await J(g, 'Meto veinticinco centavos. La espiral gira, la chocolatina avanza… y se queda colgando. Le doy un golpe. El ayudante, sin mirar: "No le pegues, que se enfada".');
  },
  async comBanco(g) {
    await J(g, pick([
      'Sillas de plástico naranja atornilladas entre sí, para que nadie se las lleve. Alguien ha dejado una revista: "Pesca y caza, marzo de 1986".',
      'Me siento. La silla está fría. En el respaldo, rayado con una llave: "AQUÍ ESPERÉ 3 HORAS". Debajo: "Y YO 4".',
    ]));
  },
  async comBanco2(g) { await INTERACT_PLAZA_INT.comBanco(g); },
  async comDespachos(g) {
    if (!g.mem('comDespachos').seen) { g.mem('comDespachos').seen = 1; return J(g, 'Al fondo, tres puertas: el despacho del sheriff, los calabozos y una que pone "PRUEBAS · PRIVADO" en rojo. La mesa con la placa de Mercer está llena de papeles y tiene un dónut a medio comer.'); }
    await J(g, pick([
      'La puerta de PRUEBAS tiene dos cerraduras. Una de ellas es nueva, igual que la del archivo de la biblioteca.',
      'Por la puerta de los calabozos sale una radio con un partido de béisbol. Quien esté ahí dentro, al menos se entretiene.',
      'En la mesa de Mercer, un expediente con una goma elástica. En la tapa, a rotulador: "FAIRHAVEN". Está demasiado lejos para leer más. Por ahora.',
      'El fluorescente de encima de los calabozos parpadea. Nadie lo cambia. "Es así desde el 79", dirá alguien si pregunto. Así que no pregunto.',
    ]));
  },
};
