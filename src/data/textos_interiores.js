// ===== Textos de los interiores: Cine Rialto, Kapow Comics y correos (saludos, charlas, objetos y documentos) =====
import { pick } from '../util.js';

export const DOCS_INT = {
  lago13: { title: 'Cómic: LAGO nº 13 (no existe)', text: 'Portada: un lago de noche. Del agua asoma un campanario. En el cielo, un cometa con cara de no haber dormido.\n\nSin precio. Sin editorial. Sin código de barras.\n\nTodas las páginas están en blanco salvo la última, dibujada a lápiz: un reloj de pared marcando las 3:33 y, debajo, un bocadillo vacío.\n\nEn la contraportada, sello de goma: "DEVUÉLVASE AL PUEBLO VIEJO".' },
  cartaSin: { title: 'Carta sin remitente', text: 'Sobre amarillento. Destinataria: "Sra. Ruth Bellamy · Calle del Molino, 12 · Ashford Falls (pueblo viejo)".\n\nLa calle del Molino está bajo el embalse desde 1934.\n\nEl matasellos es de Ashford Falls. La fecha: 4 ABR 1986.\n\nMañana.\n\nNo tiene remitente. Por el borde del sobre asoma un poco de arena húmeda.' },
};

export const GREET_INT = {
  walt: 'Entradas, por favor. Ah, no traes. Bueno, mira, pero no toques.',
  kip: '¡Bienvenido a Kapow! No mires la caja del fondo.',
  delgado: 'Ventanilla dos. La uno está de luto.',
};

export const TALK_INT = {
  async walt(g) {
    const m = g.mem('walt');
    if (!m.talks) {
      await g.say('walt', 'Walt Fenwick. Acomodador desde 1949 y proyeccionista desde que el anterior proyeccionista se fue a por tabaco. En 1961.');
      await g.say('jason', '¿Y volvió?');
      await g.say('walt', 'Volvió el tabaco. Él no.');
      return;
    }
    await g.say('walt', pick([
      'En la Sala 2 pongo "NOCHE ROJA" aunque no haya nadie. Si la apago, la sala se enfada. Las salas tienen memoria, chico.',
      'Cuando el Halley pasó en 1910, mi padre dijo que el cielo olía a gas. Este año huele a palomitas. Hemos progresado.',
      'Hay un fotograma de "NOCHE ROJA" que no estaba en la copia que nos mandaron. Un campanario saliendo del agua. Yo no lo he cortado. Nadie lo ha pegado.',
      'Las butacas de la fila tres crujen solas a las tres y media. Bueno, a las tres y treinta y tres. Soy un hombre preciso.',
      'Moqueta original de 1931. Debajo hay otra moqueta. Y debajo de esa, otra. Nunca he llegado al suelo. No pienso intentarlo.',
    ]));
  },
  async kip(g) {
    const m = g.mem('kip');
    if (!m.talks) {
      await g.say('kip', 'Soy Kip. Ayudante de Spike. Bueno, "becario". Bueno, me paga en cómics con las esquinas dobladas.');
      await g.say('kip', 'Spike está fuera porque dice que los clientes "huelen la desesperación" si está detrás del mostrador.');
      return;
    }
    await g.say('kip', pick([
      '¿Quién ganaría: Cosmic Cop o el Capitán Embalse? Pregunta trampa. El Capitán Embalse no existe. Lo inventé para que Spike llorara.',
      'Los jueves hay partida de rol. Yo soy el máster. Mis jugadores mueren mucho. Es un estilo.',
      'Alguien deja cómics en la caja N-Z por la noche. Cerramos con llave. Spike dice que es un "fan". Yo digo que es un fantasma. Empate.',
      'Tengo los cromos del cometa repetidos. Cambio un Halley sonriente por lo que sea. Por favor. Tengo cuarenta.',
      'Este pueblo es tan aburrido que el cómic más vendido es el del tiempo. "El Hombre Nublado". Número 6. Llueve.',
    ]));
  },
  async delgado(g) {
    const m = g.mem('delgado');
    if (!m.talks) {
      await g.say('delgado', 'Señora Delgado, treinta y dos años en correos. He visto cartas que llegan antes de escribirse. No preguntes cómo, rellena el impreso.');
      return;
    }
    await g.say('delgado', pick([
      'Esta semana el apartado 333 recibe correo todos los días. El apartado 333 no tiene dueño. Lo cerramos en 1979.',
      'Si quieres mandar algo urgente, mándalo ayer. Aquí a veces funciona.',
      'La señora Pratt dice que el cartero reparte en círculos. Mentira. Reparte en espiral. Hay una diferencia.',
      'Sellos del cometa, veinte centavos. Si los pegas al revés, la carta vuelve. Lo dice el reglamento. Bueno, lo digo yo.',
      'El impreso para enviar un paquete al extranjero es el B-7. El de enviarlo al pueblo viejo no existe. Pero lo piden. Cada vez más.',
    ]));
  },
};

// Si la tienda está abierta, la puerta lleva dentro; si no, Jason dice la frase de cerrado
const enter = (g, id, to, tx, ty, closed) => g.env.open && g.env.open[id] ? g.goScene(to, tx, ty, 'N') : g.say('jason', closed);
const npcSay = async (g, id, fallback) => { const n = g.npc(id); if (n && n.scene === g.sceneId && n.state === 'out') { await g.data.TALK[id](g, n); g.mem(id).talks++; } else await g.say('jason', fallback); };

export const INTERACT_INT = {
  // ---- puertas de la calle ----
  async cinemaDoor(g) { await enter(g, 'cinema', 'cinema', 5.5, 8.9, 'Cerrado. Abren a las 11. Por la rendija sale olor a palomitas de ayer.'); },
  async comicsDoor(g) { await enter(g, 'comics', 'comics', 7.0, 7.9, 'Cerrado. En el cristal pone: "NO, NO TENEMOS EL NÚMERO 13".'); },
  async postDoor(g) { await enter(g, 'post', 'post', 7.5, 7.9, 'Cerrado. Abren a las 9. Por la ranura del buzón se oye… ¿una radio?'); },
  // ---- Cine Rialto ----
  async cinePalomitas(g) {
    if (g.st.flags.palomitas) return g.say('jason', 'Ya me he comido una palomita del suelo. No voy a repetir esa decisión vital.');
    g.st.flags.palomitas = true;
    await g.say('jason', 'La máquina hace "pop" cada tres segundos aunque no haya maíz dentro. Eso no puede ser bueno.');
    await g.say('jason', 'Me como una palomita. Sabe a 1974. No sé cómo sé a qué sabe 1974, pero es esto.');
  },
  async cineChuches(g) { await g.say('jason', 'Regaliz rojo, caramelos de menta y una caja de bombones con un cometa dibujado. Edición limitada. "Limitada" porque nadie los compra.'); },
  async cineCaja(g) { await npcSay(g, 'walt', 'Una caja registradora de latón. El último número marcado es 3,33. Qué casualidad tan poco casual.'); },
  async cineCartelRoja(g) { await g.say('jason', '"NOCHE ROJA: el lago no olvida". Una chica gritando a un lago. El lago parece bastante tranquilo, la verdad.'); },
  async cineCartelCop(g) { await g.say('jason', '"COSMIC COP: la ley llega desde las estrellas". Lleva un casco con visera y una placa más grande que mi cabeza. Obra maestra.'); },
  async cineSala1(g) { await g.say('jason', 'Sala 1. Cortinas de terciopelo que han visto pasar cincuenta años de chicles pegados. Hoy está cerrada "por goteras". No ha llovido en un mes.'); },
  async cineCabina(g) {
    await g.say('jason', 'PRIVADO. La cabina de proyección. Se oye el traqueteo del proyector… y alguien tarareando.');
    const w = g.npc('walt');
    if (w && w.state === 'out') await g.say('jason', 'Pero Walt está aquí abajo. Entonces, ¿quién tararea? …Mejor no subo.');
  },
  async cineAtril(g) { await g.say('jason', 'El atril del acomodador. Un rollo de entradas, una linterna y una libreta: "Sala 2 — espectadores: 0. Espectadores que se van antes del final: 1".'); },
  async cineCartelera(g) { await g.say('jason', '"PRONTO: FARO". Un faro en medio de un bosque. Sin mar. Me encanta cuando el cine no se molesta en explicar nada.'); },
  async cineCenicero(g) { await g.say('jason', 'Un cenicero de pie. Arena, colillas y un ticket de 1979 doblado en forma de grulla.'); },
  async cineBanco(g) { await g.say('jason', 'Vinilo naranja. Al sentarte hace un ruido que no es culpa tuya, pero lo parece.'); },
  async cineStandee(g) { await g.say('jason', 'Cosmic Cop de cartón tamaño real. Alguien le ha pintado bigote con rotulador. Le queda bien. Le da autoridad.'); },
  async cinePantalla(g) {
    const n = (g.mem('pantalla').talks = (g.mem('pantalla').talks || 0) + 1);
    if (n === 1) { await g.say('jason', '"NOCHE ROJA". Un lago rojo, una luna enorme y… un campanario saliendo del agua.'); await g.say('jason', 'Ese campanario lo he visto en la foto del periódico. El del pueblo viejo, bajo el embalse.'); return; }
    if (n === 2) { g.st.terrorTarget = 0.15; await g.say('jason', 'La imagen parpadea. Por un segundo la pantalla se queda en negro y aparece un rótulo: "CANAL 9". Luego vuelve el lago.'); g.st.terrorTarget = 0; return; }
    await g.say('jason', 'Sigue el lago. Nadie en la sala. Las butacas, todas bajadas. Como si estuvieran ocupadas.');
  },
  async cineButaca(g) { await g.say('jason', 'Butacas de terciopelo granate. En una hay un chicle con la forma exacta de Oregón. Arte.'); },
  async cineMoqueta(g) { await g.say('jason', 'La moqueta tiene un dibujo de rombos que, si lo miras mucho rato, se mueve. No lo mires mucho rato.'); },
  // ---- Kapow Comics ----
  async kCosmicPoster(g) { await g.say('jason', 'Póster de "COSMIC COP". Casco, capa, y la frase: "¡El crimen no tiene gravedad!". No entiendo el chiste, pero lo respeto.'); },
  async kEstante(g) { await g.say('jason', 'Superhéroes y terror. "El Hombre Nublado", "Las Brujas del Instituto", "Grapadora Atómica". Este pueblo tiene problemas.'); },
  async kEstanteCifi(g) { await g.say('jason', 'Ciencia ficción. Una portada con el Halley y un astronauta saludando. El astronauta tiene la cara de Kip. Kip dice que es casualidad.'); },
  async kFiguras(g) { await g.say('jason', 'Muñecos en su blíster. "NO ABRIR NUNCA", dice una etiqueta de Spike. Más abajo, otra: "EN SERIO".'); },
  async kFiguras2(g) { await g.say('jason', 'Un Cosmic Cop con capa de verdad, de tela. Cuesta 12 dólares. Mi paga de tres semanas. Y de un riñón.'); },
  async kLogo(g) { await g.say('jason', '¡KAPOW! El letrero tiene una onomatopeya. Me parece justo: la tienda también suena así cuando Spike cierra la caja.'); },
  async kCajas(g) { await g.say('jason', 'Números atrasados, en bolsita, ordenados de la A a la M. Huelen a sótano y a infancia de otra persona.'); },
  async kCajaRara(g) {
    if (g.inv.docs.includes('lago13')) return g.say('jason', 'Sigo buscando, pero solo está lo normal. El "LAGO 13" ya no aparece. Como si se hubiera ido a otra caja. O a otro sitio.');
    await g.say('jason', 'N, O, P… "LAGO". Números 1 al 12. Y detrás… un número 13.');
    await g.say('jason', 'Spike dice que el 13 no existe. Este no tiene precio ni editorial. Solo un sello: "DEVUÉLVASE AL PUEBLO VIEJO".');
    g.addDoc('lago13');
    const k = g.npc('kip'); if (k && k.state === 'out') g.ui.bubble(k, '¡Eso no es nuestro! ¡No lo he puesto yo!', 3);
  },
  async kGiratorio(g) { await g.say('jason', 'Le doy vueltas al expositor. Chirría como en una peli de miedo. Le doy otra vuelta. Por la ciencia.'); },
  async kGiratorio2(g) { await g.say('jason', 'Cómics a 75 centavos. Uno se llama "¿Dónde está Max?". Sale un labrador. Mejor no pensar en eso.'); },
  async kCaja(g) { await npcSay(g, 'kip', 'La caja registradora marca 1,25. El precio de un cómic. Y de mi dignidad, según mi hermana.'); },
  async kCartas(g) { await g.say('jason', 'Cromos del cometa en una vitrina. Uno brilla. Pone "1910 · 1986 · ?". El signo de interrogación es lo que más me preocupa.'); },
  async kMesaRol(g) { await g.say('jason', 'Una partida a medias de "Criptas y Grifos". El mapa es una presa. Hay una figurita de un niño en el fondo del agua. Qué partida más alegre.'); },
  async kPizarra(g) { await g.say('jason', '"ROL. JUEVES 7PM. TRAED DADOS. NO HAY PIZZA (ya no)". Alguien ha dibujado un dragón. O un perro. O un dragón-perro.'); },
  async kNoSeFia(g) { await g.say('jason', '"NO SE FÍA. NI A TI. NI A TU PRIMO. NI A TU PRIMO EL QUE TIENE COCHE." Spike tiene enemigos concretos.'); },
  async kStandee(g) { await g.say('jason', 'Otro Cosmic Cop de cartón. Este sin bigote. Parece más joven. Más ingenuo. Aún no conoce Ashford Falls.'); },
  async kCajasLago(g) { await g.say('jason', 'Cajas con "LAGO" escrito a rotulador. Pesan muchísimo. Y están… húmedas por abajo.'); },
  // ---- Correos ----
  async pVentanilla(g) { await npcSay(g, 'delgado', 'Ventanilla 1. Un cartelito: "CERRADA POR DEFUNCIÓN DEL BOLÍGRAFO".'); },
  async pVentanilla2(g) { await npcSay(g, 'delgado', 'Ventanilla 2. Nadie. Se oye un sello golpear el papel en la trastienda. Pum. Pum. Pum.'); },
  async pBasculaCarta(g) { await g.say('jason', 'Una báscula para cartas. Pongo mi mano encima: 300 gramos. Mi mano vale 39 centavos de franqueo.'); },
  async pSellos(g) { await g.say('jason', 'Sellos del Halley, del castor de Oregón y uno de la presa de 1934 que pone "PROGRESO". La presa tiene cara de no querer posar.'); },
  async pApartados(g) {
    await g.say('jason', 'Apartados postales de latón, del 301 al 336. El 333 tiene la ventanita blanca: está lleno hasta arriba.');
    await g.say('jason', 'Una etiqueta pegada: "SIN TITULAR DESDE 1979. NO DEPOSITAR". Alguien no ha leído la etiqueta. Muchas veces.');
  },
  async pTablon(g) {
    await g.say('jason', 'SE BUSCA: un hombre con sombrero por robar ganado. Otro por "conducta impropia con un buzón". Y debajo…');
    if (!g.inv.docs.includes('fairhaven')) {
      await g.say('jason', '"¿HAS VISTO A ESTOS NIÑOS?" Fairhaven, 1979. Siete caras. El papel está más nuevo que el del cartel de la calle.');
      g.addDoc('fairhaven');
      const s = g.sideStep('sq_cometa'); if (!s || s === 'poster') g.side('sq_cometa', 'canal9');
      return;
    }
    await g.say('jason', 'El cartel de Fairhaven otra vez. En este alguien ha rodeado la fecha con boli rojo: 14 de agosto. Y al lado: "¿y en abril?".');
  },
  async pBuzonPared(g) {
    if (g.inv.docs.includes('cartaSin')) return g.say('jason', 'La ranura para cartas. Ahora está vacía. Creo. No pienso meter la mano otra vez.');
    await g.say('jason', 'De la ranura para cartas asoma un sobre amarillento. Se ha quedado atascado… y está mojado.');
    await g.say('jason', 'No tiene remitente. Y el matasellos es de mañana.');
    g.addDoc('cartaSin');
    const d = g.npc('delgado'); if (d && d.state === 'out') g.ui.bubble(d, 'Déjala ahí, cielo. Esas vuelven solas.', 3);
  },
  async pPupitre(g) { await g.say('jason', 'Impresos rosas, azules y blancos. Un bolígrafo encadenado. La cadena es más larga que el bolígrafo. Alguien aquí ha sufrido.'); },
  async pBascula(g) { await g.say('jason', 'Me subo a la báscula: 43 kilos. Y una aguja que tiembla sola, como si alguien invisible se subiera conmigo. Me bajo.'); },
  async pBandera(g) { await g.say('jason', 'La bandera, recta y planchada. La señora Delgado la plancha los lunes. Lo sé porque lo pone en el calendario: "LUNES: BANDERA".'); },
  async pSacas(g) { await g.say('jason', 'Sacas de correo llenas. Una tiene una mancha de barro con forma de mano pequeña. Seguro que es del cartero. El cartero tiene manos pequeñas. Seguro.'); },
  async pRotulo(g) { await g.say('jason', '"ASHFORD FALLS POST OFFICE". Letras doradas que alguien repasa cada año. Bajo la "O" se lee otra palabra borrada: "FAIRHAVEN".'); },
  async pReloj(g) { await g.say('jason', 'El reloj de correos va siempre en hora. El del ayuntamiento, tres minutos tarde. Alguien en este pueblo miente.'); },
};
