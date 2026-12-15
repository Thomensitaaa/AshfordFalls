// ===== Textos de la escuela: saludos, conversaciones e interacciones =====
// Se mezclan en story.js (GREET, TALK, INTERACT).
import { pick } from '../util.js';

const hora = g => g.clock.hour;
const abierto = (g, de, a) => hora(g) >= de && hora(g) < a;

export const GREET_ESCUELA = {
  conserje: 'Las clases acabaron hace rato, chico. A no ser que vengas a fregar.',
  coach: '¡Codo arriba, Petey! ¡ARRIBA! … Ah, hola.',
  petey: '¿Juegas? Necesitamos un exterior. O un interior. O alguien.',
  ruthie: 'Petey batea como mi abuela. Y mi abuela está muerta.',
};

export const TALK_ESCUELA = {
  async conserje(g) {
    const C = t => g.say('conserje', t);
    if (!g.mem('conserje').talks) return C('Soy el conserje. Llevo aquí desde que el gimnasio tenía calefacción de carbón. Las llaves de todo esto me las sé de memoria. Todas menos una, que nunca encuentro.');
    await C(pick([
      'Los focos del gimnasio parpadean desde hace una semana. Cambio los tubos y siguen. Como si les diera miedo quedarse encendidos.',
      'Si ves a algún crío subido a los arcos, me avisas. El último que subió bajó contando cosas raras y no volvió a subir. Bien hecho, por cierto.',
      'La escalera larga está en mi cuarto, bajo llave. Y ahí se queda. No me mires así.',
      'Este mes he despegado veinte dibujos de las ventanas del aula cuatro. Todos de agua. Los vuelven a pegar al día siguiente. No sé quién.',
      'Las fuentes de los pasillos echan el agua turbia por las mañanas. A las nueve ya sale clara. El director dice que son las tuberías viejas.',
    ]));
  },
  async coach(g) {
    const B = t => g.say('coach', t);
    if (!g.mem('coach').talks) return B('Boyle. Entrenador de béisbol, de baloncesto, de educación física y, los jueves, de mecanografía. ¿Tú eres nuevo? Tienes brazo de exterior izquierdo. O de no hacer deporte. Ya veremos.');
    await B(pick([
      'Las Nutrias no han ganado un partido desde 1979. Es una tradición. Las tradiciones se respetan.',
      'No mandéis la pelota por encima de la valla del fondo. Cae junto a los arcos y nadie quiere ir a buscarla. Nadie. Tengo una caja entera de pelotas nuevas por eso.',
      'Se me ha borrado medio equipo esta semana. No vienen. Sus madres dicen que duermen mucho. Que sueñan mucho. A mí me suena a excusa.',
      '¡Petey! ¡Mira la pelota, no a las nubes!',
    ]));
  },
  async petey(g) {
    const P = t => g.say('petey', t);
    if (!g.mem('petey').talks) return P('Soy Petey. Voy a ser el mejor bateador del condado. Ahora mismo soy el peor, pero eso es porque el bate está torcido. Seguro.');
    await P(pick([
      'Mi hermano dice que si subes al puente a las doce de la noche ves luces en el embalse. Mi hermano también dice que comió un gusano de tres colores.',
      'Tommy Briggs dice que los arcos cantan cuando hay viento. Es mentira. Cantan sin viento.',
      '¿Tienes chicle? Si me das un chicle te cuento un secreto. Vale, el secreto es que no tengo secretos.',
    ]));
  },
  async ruthie(g) {
    const R = t => g.say('ruthie', t);
    if (!g.mem('ruthie').talks) return R('Ruthie. Soy la capitana. Nadie me ha votado pero lo soy igual. ¿Tú eres el nuevo de la casa azul de Elm? Mi madre dice que tu madre es de aquí. Que se fue y ha vuelto. Que eso no lo hace nadie.');
    await R(pick([
      'En mi clase faltan tres. La señorita pasa lista y dice sus nombres muy bajito, como si no quisiera que se oyeran.',
      'Si cojo una pelota de las que caen junto a los arcos, está mojada. Siempre. Aunque no haya llovido.',
      'Petey tiene miedo del puente. Yo no. Bueno, un poco. Por la noche sí.',
    ]));
  },
};

export const INTERACT_ESCUELA = {
  async gymDoor(g) {
    await g.say('jason', abierto(g, 7, 21)
      ? 'El gimnasio. Huele a goma, a sudor y a cera. Dentro alguien bota un balón… y para. Bota… y para.'
      : 'Cerrado. Por las ventanas de arriba se ve un foco encendido que parpadea. Solo uno.');
  },
  async classWin(g) {
    await g.say('jason', pick([
      'Las ventanas del aula cuatro. Hay dibujos pegados en el cristal: olas, gotas, un lago. Todos azules. Ninguno tiene sol.',
      'Un dibujo con lápices de colores: una casa debajo del agua, con peces en la ventana. Abajo, con letra de niño: "AQUÍ SE ESTÁ CALENTITO".',
    ]));
  },
  async schoolBoard(g) {
    await g.say('jason', pick([
      'Tablón del colegio. "OBJETOS PERDIDOS: UNA CHAQUETA, UN TERMO, TRES ZAPATILLAS IZQUIERDAS". Tres. Izquierdas.',
      '"BAILE DE PRIMAVERA – CANCELADO". Debajo, a boli: "otra vez".',
      '"RECORDATORIO: PROHIBIDO SUBIR A LOS ARCOS. — EL DIRECTOR". Hay alguien que ha subrayado "prohibido" tantas veces que parece un consejo.',
    ]));
  },
  async schoolDoor(g) {
    await g.say('jason', abierto(g, 7, 17)
      ? 'La escuela del condado. Pasillos de linóleo, taquillas verdes y olor a sacapuntas. Se oye a alguien castigado copiando frases.'
      : 'Cerrada. Por el ojo de buey de la puerta se ve el pasillo, a oscuras. Al fondo, una fuente de agua gotea. Gota. Gota. Gota.');
  },
  async bikes(g) { await g.say('jason', 'Una bici azul atada al aparcabicis. Tiene el sillín lleno de polvo y telarañas en los radios. Alguien la dejó aquí hace semanas y no ha vuelto a por ella.'); },
  async cafeDoor(g) { await g.say('jason', abierto(g, 7, 15) ? 'La cafetería. Hoy tocaba pastel de carne. Lo sé porque lo huelo desde aquí. Y desde mi casa.' : 'Cerrado. En la puerta: "EL VIERNES, PESCADO". Debajo, alguien ha escrito "EL PESCADO NOS MIRA".'); },
  async bus(g) {
    await g.say('jason', pick([
      'El autobús de la escuela. Ruta 9: Elm, la carretera vieja y la orilla del embalse. En la ventanilla del fondo alguien ha dibujado una cara con el dedo. Por fuera.',
      'Dentro huele a plátano olvidado. El conductor se ha dejado la radio puesta, muy bajita. Solo estática.',
    ]));
  },
  async busStop(g) { await g.say('jason', '"PARADA ESCOLAR". Horario: 7:40 y 15:20. Alguien ha añadido con rotulador: "3:33 — NO LO COJAS".'); },
  async schoolFlag(g) { await g.say('jason', 'La bandera del colegio y la del estado de Oregón. La cuerda está mojada. El mástil, seco.'); },
  async schoolSign(g) { await g.say('jason', 'Letrero de letras de quita y pon: "HOME OF THE OTTERS · FERIA DEL COMETA SÁB 5". Les falta una T y han puesto una cruz en su lugar.'); },
  async arcos(g) {
    if (!g.mem('arcosEscuela').seen) { g.mem('arcosEscuela').seen = 1; return g.say('jason', 'Detrás del campo pasa un tramo de los Trece Arcos. Los críos lo llaman "el puente". Es altísimo. Por arriba corre el agua del acueducto, se oye desde aquí. Sin una escalera muy larga no se sube. Y mejor así.'); }
    await g.say('jason', pick([
      'En la piedra de cada arco hay una marca tallada, justo en la clave. Parece una letra. No de ningún alfabeto que conozca.',
      'Un hilo de agua cae de una junta del canal, muy arriba. No llega al suelo: el viento la deshace antes.',
      'Me parece ver a alguien de pie ahí arriba. Parpadeo. No hay nadie. Claro que no hay nadie.',
    ]));
  },
  async backstop(g) { await g.say('jason', 'La malla de detrás del home. Hay una pelota encajada en un agujero, tan arriba que nadie la ha podido sacar. Lleva ahí desde siempre, dicen.'); },
  async bleachers(g) { await g.say('jason', pick(['Gradas de aluminio. Al sentarte suenan como un tambor. Abajo hay chicles fosilizados de varias generaciones.', 'En el último escalón, grabado con navaja: "¿DÓNDE ESTÁIS?". Alguien ha intentado borrarlo con tippex. Se lee igual.'])); },
};
