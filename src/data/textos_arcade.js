// ===== Textos del Galaxy Arcade (interior) =====
// Se mezclan en story.js. Kevin y Danny dentro hablan como en la calle (TALK.kevin).
const J = (g, t) => g.say('jason', t);

export const GREET_ARCADE = { kevinArc: '¡Shh! Estoy en el nivel 7.', dannyArc: 'Hola… Kevin no me deja jugar.' };

export const INTERACT_ARCADE = {
  async arcHiScores(g) {
    await J(g, 'La tabla de récords de COMET RUN. Primero: "RV." con 98.650. Debajo, KEV con 71.200 (Kevin lo señala cada vez que pasa) y DAN con 40.100.');
    await J(g, 'Y la última línea: "PIP — 00333". ¿Trescientos treinta y tres puntos? En COMET RUN todo da múltiplos de cincuenta. Esa puntuación no se puede hacer.');
    g.st.flags.pipRecord = true;
  },
  async arcCometRun(g) {
    if (g.npc('kevinArc') && g.npc('kevinArc').state === 'out') { await J(g, 'COMET RUN. Kevin está jugando y no se va a apartar ni aunque se caiga el techo. Lleva la lengua fuera de concentración.'); return; }
    await J(g, 'COMET RUN. La pantalla de demostración: un cometa cruza el espacio y una nave lo persigue. Abajo parpadea "INSERT COIN".');
  },
  async arcMaze(g) { await J(g, 'Un laberinto azul con un muñequito amarillo perseguido por fantasmas de colores. El botón de "1 PLAYER" está pegajoso. No quiero saber de qué.'); },
  async arcRace(g) { await J(g, 'Una de carreras. Tiene un asiento delante que alguien ha arreglado con cinta americana. "BEST LAP: RV."'); },
  async arcBichos(g) { await J(g, 'Marcianitos que bajan en filas. La pantalla tiene una sombra quemada del marcador de tanto tiempo encendida.'); },
  async arcBoxeo(g) { await J(g, 'Una de boxeo. El púgil rojo lleva el récord. El azul tiene cara de haber perdido muchas veces. Me identifico con el azul.'); },
  async arcRota(g) {
    await J(g, 'Un cartel: "OUT OF ORDER". La pantalla está encendida, pero solo da nieve.');
    await J(g, 'Me acerco y en la nieve, durante un segundo, se forma algo. Unas letras. "SLEEP TIGHT". Y vuelve a ser nieve.');
  },
  async arcCambio(g) { await J(g, 'La máquina de cambio: billetes por monedas de 25. Se traga un dólar de cada diez, dice Kevin. Hoy no llevo dólares que perder.'); },
  async arcPoster(g) { await J(g, '"COMET RUN — ¡EL JUEGO DEL AÑO DEL COMETA!". Un cometa azul y la frase: "¿LLEGARÁS ANTES QUE ÉL?". Muy oportuno, con la Feria del Cometa a la vuelta de la esquina.'); },
  async arcNeon(g) { await J(g, 'El neón de GALAXY, con un planeta con anillos. La A parpadea. Lou dice que la arreglará desde 1983.'); },
  async arcPinball(g) { await J(g, 'Un pinball "STAR". Las luces se encienden en orden como si alguien jugara. No hay nadie. Es el modo demostración. Seguro.'); },
  async arcPinball2(g) { await J(g, 'Un pinball "SURF". El flipper izquierdo no sube. Por eso nadie juega a este.'); },
  async arcHockey(g) { await J(g, 'La mesa de air hockey. El aire no sopla y el disco se queda pegado. Tiene un rayón en el borde con unas iniciales: "L.M. + D.O. 1979".'); },
  async arcPremios(g) {
    await J(g, 'El mostrador de premios. Peluches, gomas de borrar con forma de cohete, anillos que brillan en la oscuridad. Todo cuesta mil tickets. Siempre mil.');
    await J(g, 'En una esquina, entre los peluches, hay una muñeca vieja con un vestido de los años sesenta. No tiene precio. Nadie se acuerda de quién la puso ahí.');
  },
};
