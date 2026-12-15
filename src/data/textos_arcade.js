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

// ===== El sótano del arcade =====
export const ITEMS_ARCADE = {
  llaveSotano: { name: 'Llave del sótano del arcade', desc: 'Pequeña, de latón, con un llavero de plástico de COMET RUN. Kevin la «encontró» en el bote de premios de Lou.' },
};
const K = (g, t) => g.say('kevin', t);
const miedo = (g, v) => { g.st.miedo = Math.min(1, (g.st.miedo || 0) + v); };

// Kevin, dentro del arcade, a partir de la segunda charla: la llave del sótano (solo si llevas linterna)
export async function kevinLlave(g, n) {
  if (n.id !== 'kevinArc' || g.has('llaveSotano') || g.st.flags.sotanoArcade || !g.mem('kevinArc').talks) return false;
  const luz = g.has('linternaGus') || g.has('linterna');
  if (!g.st.flags.kevinSotano) {
    g.st.flags.kevinSotano = true;
    await K(g, 'Oye, nuevo. ¿Ves la puerta de STAFF ONLY, la del fondo? Es el sótano. Lou guarda ahí las máquinas viejas.');
    await K(g, 'Una vez bajé con Danny. Había una COMET RUN tapada con una sábana… y estaba encendida. Sin enchufar. Te lo juro por mi madre.');
    if (g.npc('dannyArc') && g.npc('dannyArc').state === 'out') await g.say('danny', 'No pienso volver a bajar. Ni de coña.');
  }
  if (!luz) { await K(g, 'Si consigues una linterna, te dejo la llave. Ahí abajo la bombilla está fundida y yo no veo ni mis zapatillas. Gus vende linternas.'); return true; }
  await K(g, '¿Llevas linterna? Toma. Se la cogí a Lou del bote de premios. Si te pilla, no me conoces.');
  g.give('llaveSotano');
  await K(g, 'Y si la máquina te dice algo… luego me lo cuentas. Pero desde aquí arriba.');
  return true;
}

export const INTERACT_ARCADE_SOTANO = {
  async arcSotano(g) { // la puerta, sin llave
    if (g.npc('lou') && g.npc('lou').state === 'out' && g.npc('lou').scene === 'arcade') { await g.say('lou', '¡Eh, eh! Eso es el almacén, chaval. Ahí abajo no baja nadie más que yo. Y yo tampoco, si puedo evitarlo.'); return; }
    await J(g, 'Una puerta de metal con un cartel: "STAFF ONLY". Solo personal. Cerrada con llave. Por debajo sale un aire frío que huele a sótano mojado.');
  },
  async asCuadro(g) {
    await J(g, 'El cuadro eléctrico del arcade. Hay una nota pegada con celo, con la letra de Lou: "NO TOCAR EL 7. NO SÉ QUÉ ALIMENTA. — LOU".');
    await J(g, 'El fusible 7 no tiene etiqueta. El cable que sale de él no va a ninguna máquina de arriba: se mete en la pared, hacia la calle.');
    g.st.flags.fusible7 = true;
  },
  async asTrastos(g) { await J(g, 'Algo grande bajo una sábana gris de polvo. Por la forma, otra recreativa. Y un trineo apoyado. ¿Un trineo? En Oregón nieva una vez cada diez años.'); },
  async asMaquina(g) { await J(g, 'Una recreativa muerta. La pantalla tiene un "OUT" pegado con cinta. El mueble está lleno de firmas a rotulador de chavales de hace años.'); },
  async asMaquina2(g) { await J(g, 'Otra máquina vieja, de laberinto. Le falta el joystick. En el hueco alguien ha metido un chicle. Fósil, a estas alturas.'); },
  async asRejilla(g) {
    if (g.env.night > 0.5) await J(g, 'La rejilla da a la acera de la Calle Mayor. Se ve la luz naranja de una farola. Y nada más. Nadie pasa.');
    else await J(g, 'La rejilla da a la acera de la Calle Mayor. Pasan zapatos: unas botas, unas zapatillas, otras botas. Desde aquí abajo el pueblo es solo pies.');
  },
  async asCometRun(g) {
    if (!g.st.flags.cometRunSotano) {
      g.st.flags.cometRunSotano = true; miedo(g, 0.18); g.audio.play('static', { dur: 0.5, vol: 0.12 });
      await J(g, 'Una COMET RUN viejísima, de las primeras. La sábana está retirada a medias, como si alguien hubiera querido mirar y luego se lo hubiera pensado mejor.');
      await J(g, 'El cable está en el suelo. Desenchufado. Y la pantalla… está encendida. Verde. Un solo récord, el número 1: "RV. 98650".');
      await J(g, 'La pantalla está caliente. Muy caliente. Como si alguien acabara de jugar.');
      return;
    }
    await J(g, pickT(['"RV. 98650". Sigue encendida. Sigue desenchufada. No voy a pensar en ello.', 'Juraría que el zumbido de la máquina cambia de tono cuando me acerco.', 'He movido el cable con el pie. Nada. La pantalla ni parpadea.']));
  },
  async asCajas(g) { await J(g, 'Cajas marcadas «TKN»: fichas de latón con el planeta de GALAXY. Lou podría comprar medio pueblo con esto. Si las fichas valieran algo fuera de aquí.'); },
  async asCalendario(g) { await J(g, 'Un calendario de 1979, abierto en agosto. Nadie lo ha pasado de mes en siete años. El martes 14 tiene un círculo rojo, apretado, de los que rompen el papel.'); g.st.flags.calendario1979 = true; },
  async asCajaLou(g) { await J(g, '"LOU — NO!". Está precintada con cinta de embalar, vuelta tras vuelta. Lo que haya dentro, Lou no quería que se saliera.'); },
  async asPremios(g) { await J(g, 'Premios que nadie canjeó: ositos con los ojos descoloridos, yoyós, gafas de sol de plástico. Huelen a humedad y a feria vieja.'); },
  async asBombilla(g) { await J(g, 'La bombilla del techo. Fundida, con el filamento roto. Tiro del cordón por si acaso: clic. Nada. Bien. Genial.'); g.audio.play('switch'); },
  async asPinball(g) { await J(g, 'Un pinball viejo de madera, "OLD". Las bolas siguen dentro: se oyen rodar cuando lo tocas. Y una vez, cuando NO lo he tocado.'); miedo(g, 0.05); },
  async asRegistro(g) {
    if (!g.st.flags.registroArcade) {
      g.st.flags.registroArcade = true;
      await J(g, 'Una tapa de registro de hierro, en mitad del suelo. Abajo se oye agua. Correr agua. En plena sequía.');
      await J(g, 'Por el borde sale un aire húmedo que huele a lago. Como el sótano de casa. Exactamente igual.');
    }
    await J(g, 'Intento levantarla con los dedos. Pesa una barbaridad y está trabada de óxido. Desde aquí arriba no hay manera.');
    await J(g, 'Si este agujero da a la alcantarilla de la calle… el socavón de las obras también. Está justo ahí delante, en la calzada.');
  },
};
const pickT = a => a[Math.floor(Math.random() * a.length)];
