// ===== Textos del juzgado y de los interiores de la escuela (pasillo, aula 4 y gimnasio) =====
// Se mezclan en story.js (GREET, TALK, INTERACT).
import { pick } from '../util.js';

const J = (g, t) => g.say('jason', t);
const presente = (g, id) => (g.npcs || []).find(n => n.id === id && n.state === 'out' && n.scene === g.sceneId);

export const GREET_INT2 = {
  guardia: 'Bolsillos vacíos, chaval. Bueno, da igual, el detector no funciona. No se lo digas a nadie.',
  secretaria: 'Registro del Condado, buenas tardes. Nacimientos, defunciones, bodas y desgracias varias.',
  castigado: '"No hablaré en clase. No hablaré en clase. No hablaré…" ¿Qué miras?',
};

export const TALK_INT2 = {
  async guardia(g) {
    const G = t => g.say('guardia', t);
    if (!g.mem('guardia').talks) return G('Guardia del juzgado. Treinta años en esta puerta. He visto pasar a tres jueces, dos alcaldes y un oso. El oso fue el más educado.');
    await G(pick([
      'Arriba no se sube. Planta 2 cerrada por obras desde 1979. Las obras van despacio. Muy despacio. No hay obreros.',
      'La puerta de la torre solo la abre el relojero. Viene una vez al año, ajusta el reloj y se va sin hablar con nadie. Y al día siguiente vuelve a ir tres minutos tarde.',
      'En la sala no hay juicio hasta el lunes. Si quieres sentarte en la silla del juez, no. Ni yo me he sentado nunca. Bueno, una vez.',
      'Las escrituras del pueblo viejo están ahí, en la vitrina. La gente firmó para irse. Dicen que firmó. Algunas firmas se parecen mucho entre sí.',
      'Por la noche, la sala cruje. Es la madera. La madera vieja cruje. Eso me digo y me lo creo, que es lo importante.',
    ]));
  },
  async secretaria(g) {
    const S = t => g.say('secretaria', t);
    if (!g.mem('secretaria').talks) return S('¿Un Dalton? Os tengo a todos fichados, cielo. En el buen sentido. Tu bisabuelo firmó la mitad de los papeles de este edificio. La otra mitad la firmaron para echarlo.');
    await S(pick([
      'Partidas de nacimiento, veinticinco centavos la copia. Las de defunción, gratis. Nadie quiere esas.',
      'El año pasado vino un señor del museo a fotocopiar todos los nacimientos de 1968. Todos. Le cobré igual. A veinticinco centavos.',
      'Los libros de antes de 1934 están abajo, en el sótano. Huelen a río. Siempre han olido a río.',
      'A veces viene gente a pedir partidas de niños que no existen. Y yo busco, que es mi trabajo. Y no existen, que es su trabajo.',
      'Si te casas algún día, vienes aquí. Si te mueres, también. Este mostrador lo ve todo dos veces.',
    ]));
  },
  async castigado(g) {
    const C = t => g.say('castigado', t);
    if (!g.mem('castigado').talks) return C('Me ha castigado la señorita Hale por hablar. Doscientas frases. Llevo ciento doce. ¿Tú eres el nuevo? El del videoclub. ¿Tenéis "Cosmic Cop 2"? Mi madre dice que es violenta. Por eso la quiero.');
    await C(pick([
      'La de la pizarra, lo de "3:33", no lo ha escrito nadie. Bueno, alguien. Pero cuando la señorita preguntó, nadie levantó la mano. Y estábamos todos.',
      'Los dibujos de agua los hacemos porque sí. Te pones a dibujar y te sale agua. A todos. Es raro, pero no es raro, ¿sabes?',
      'Si ves al conserje, dile que no me he movido. Me he movido. Pero dile que no.',
      'Tommy Briggs dice que desde el puente de los arcos se ve el campanario del pueblo viejo cuando baja el agua. Tommy dice muchas cosas.',
      'Ciento trece. "No hablaré en clase." Ciento catorce. "No hablaré en clase." … Esto no es clase, ¿verdad? Pues hablo.',
    ]));
  },
};

export const INTERACT_INT2 = {
  // ---------------------------------------------------------------- JUZGADO
  async juzEscalera(g) {
    await J(g, pick([
      'La escalinata de mármol sube a la planta 2. Hay un cordón rojo y un cartel: "CERRADO POR OBRAS". El cartel tiene el color de 1979.',
      'Los peldaños están gastados en el centro. Mucha gente subió. En el último peldaño visible hay una marca de agua, como si alguien bajara chorreando.',
    ]));
  },
  async juzRegistro(g) {
    const n = presente(g, 'secretaria');
    if (n) { await TALK_INT2.secretaria(g, n); g.mem('secretaria').talks++; return; }
    await J(g, 'La ventanilla del Registro está cerrada con una persiana de latón. Un cartel: "VUELVO EN 5 MINUTOS". Por el polvo, no.');
  },
  async juzLibros(g) {
    const m = g.mem('juzLibros');
    if (!m.seen) { m.seen = 1; return J(g, 'Detrás del mostrador, los libros del registro, uno por año. Lomos de piel verde con letras de oro. Al de 1968 le han puesto una cinta roja. Ninguno más tiene cinta.'); }
    await J(g, pick([
      'Estiro el cuello. El de 1968 está más gordo que los demás, como si se hubiera mojado. O como si le hubieran metido algo. O sacado.',
      'Los libros de defunciones son más finos. Menos los de 1934 y 1962. Esos dos son los más gruesos de toda la estantería.',
    ]));
  },
  async juzSello(g) { await J(g, 'El sello del condado: una presa, el agua y trece rayas. Lo he visto mil veces en el papel del colegio. Nunca había contado las rayas. Trece.'); },
  async juzRetratos(g) {
    await J(g, pick([
      'Dos jueces de otro siglo. Uno sonríe un poco. El otro mira hacia la puerta de la torre, como si esperara a que saliera alguien.',
      'Placas: "JUEZ H. CALLOWAY, 1931-1952" y "JUEZ R. PEMBERTON, 1952-1980". El segundo se jubiló en 1980. Justo después.',
    ]));
  },
  async juzTorre(g) {
    if (!g.mem('juzTorre').seen) { g.mem('juzTorre').seen = 1; return J(g, '"TORRE". Cerrada. Desde aquí se oye el mecanismo del reloj: tic… tac… Muy lento. Más lento que un segundo. Por eso se atrasa, supongo.'); }
    await J(g, pick([
      'Cuento los tics. Uno cada segundo y algo. A las 3:33 deben de ir… no sé. No quiero saberlo.',
      'Por debajo de la puerta sale polvo y una pluma de paloma. Gris. Será de Gerald.',
    ]));
  },
  async juzVitrina(g) {
    const m = g.mem('juzVitrina');
    if (!m.seen) { m.seen = 1; return J(g, 'Vitrina: "LEY DE EXPROPIACIÓN DEL VALLE, 1932" y las escrituras de las casas del pueblo viejo, con sus firmas. Familias enteras que vendieron para que el agua lo cubriera todo.'); }
    await J(g, pick([
      'Me fijo en las firmas. Hay siete u ocho escritas con la misma letra, inclinada, de pluma. Distintos apellidos. La misma mano.',
      'Una de las escrituras tiene un lacre rojo y una nota: "PENDIENTE". Fecha: 1934. Sigue pendiente.',
      'Debajo del cristal, una foto del valle antes del embalse: la iglesia, la escuela vieja y un puente con arcos. Trece arcos.',
    ]));
  },
  async juzDirectorio(g) {
    await J(g, 'Directorio de letras blancas: "REGISTRO · PLANTA BAJA", "SALA 1 · PLANTA BAJA", "ARCHIVO · SÓTANO", "PLANTA 2 · —". En la planta 2 alguien ha quitado todas las letras.');
  },
  async juzDetector(g) {
    if (presente(g, 'guardia')) return J(g, 'Paso por el detector de metales. Llevo las llaves, monedas y una chapa. No pita. El guardia ni levanta la vista del crucigrama.');
    await J(g, 'El detector de metales tiene una lucecita verde encendida. No hay nadie mirando. Paso. No pita. Paso otra vez. Pita una sola vez, cuando ya estoy lejos.');
  },
  async juzBanco(g) { await J(g, pick(['Un banco de nogal como los de la iglesia. Alguien ha grabado debajo del asiento, donde nadie mira: "INOCENTE".', 'Me siento. El eco del vestíbulo devuelve cada ruido dos veces. Mi respiración también.'])); },
  async juzEstrado(g) {
    if (!g.mem('juzEstrado').seen) { g.mem('juzEstrado').seen = 1; return J(g, 'El estrado del juez. Desde abajo parece enorme, hecho para que el que está arriba se sienta Dios y el que está abajo se sienta pequeño. Funciona.'); }
    await J(g, pick([
      'El mazo está gastado de un solo lado. Alguien daba siempre los golpes igual. Tres. Pausa. Tres.',
      'Sobre el estrado hay una Biblia y, debajo, una carpeta que dice "CAUSA 1979-08". Está atada con cinta. Mejor no tocar nada del juez.',
    ]));
  },
  async juzTestigos(g) { await J(g, 'El sitio de los testigos. El micrófono está desenchufado. Aun así, cuando me acerco, hace un pequeño zumbido.'); },
  async juzReloj(g) {
    const m = g.mem('juzReloj');
    if (!m.seen) { m.seen = 1; return J(g, 'El reloj de la sala está parado. Marca las 3:33. No las tres y media: las tres y treinta y tres. Exactas.'); }
    await J(g, pick(['Sigue parado a las 3:33. Le han quitado la pila. Y aun así, a veces, juraría que la aguja tiembla.', 'Fuera, la torre va tres minutos tarde. Aquí dentro, el tiempo se paró en las 3:33. Este edificio no se pone de acuerdo consigo mismo.']));
  },
  async juzJurado(g) { await J(g, 'Doce sillas para el jurado. Hay una decimotercera, más pequeña, al final de la fila. De niño. Nadie sabe para qué.'); },
  async juzPublico(g) { await J(g, pick(['Los bancos del público. En el respaldo de uno, con navaja: "1979 · NOS MINTIERON".', 'Me siento en la última fila. Desde aquí se ve el sello del condado, el reloj parado y la silla del juez vacía. Da más miedo vacía.'])); },

  // ---------------------------------------------------------------- ESCUELA: PASILLO Y AULA 4
  async pasilloGym(g) { await J(g, 'La puerta del gimnasio está cerrada con cadena. A través del cristal se ve la pista a oscuras y un foco encendido. Parpadeando.'); },
  async gymPasillo(g) { await J(g, 'La puerta del pasillo está cerrada desde el otro lado. Después de las cinco, el colegio se acaba. El gimnasio no.'); },
  async escTaquillas(g) {
    await J(g, pick([
      'Taquillas verdes con candado. Una tiene pegado un dibujo de agua con celo. Otra tiene una pegatina: "OTTERS #1". Otra, solo un número rayado: 13.',
      'La taquilla 13 no tiene candado. La abro: dentro solo hay arena. Arena húmeda, como de orilla. La cierro.',
      'Se oye algo dentro de una taquilla. Un goteo. Tic. Tic. Las taquillas no tienen agua.',
    ]));
  },
  async escDirector(g) { await J(g, '"DIRECTOR". Por la puerta se oye una radio con las noticias y alguien que suspira mucho. Mejor no llamar. Llamar al director nunca sale bien.'); },
  async escTrofeos(g) {
    await J(g, pick([
      'Trofeos de los Otters: campeones de 1962 y 1971. Una foto del equipo de 1979 con un hueco en la fila de abajo. Como si alguien se hubiera movido. O lo hubieran recortado.',
      'Un banderín: "OTTERS · 1979 · TEMPORADA SUSPENDIDA". Suspendida en agosto.',
    ]));
  },
  async escFeria(g) { await J(g, 'Cartel: "FERIA DEL COMETA · SÁBADO 5 · VOLUNTARIOS AL MUSEO · ¡DISFRÁZATE!". El cometa está pintado con purpurina. Se cae al tocarlo.'); },
  async escAudio(g) {
    if (!g.mem('escAudio').seen) { g.mem('escAudio').seen = 1; return J(g, '"AUDIOVISUALES · NO". Cerrada con llave. Por la rendija se ve la luz azul de una tele encendida. Una tele encendida en una sala cerrada.'); }
    await J(g, pick(['Pego la oreja. Estática. Y, debajo de la estática, una canción infantil muy bajita. De esas de "a dormir, a dormir".', 'La luz azul de la rendija parpadea. Tres veces. Pausa. Tres veces.']));
  },
  async escFuente(g) { await J(g, pick(['La fuente del pasillo gotea. Gota. Gota. Gota. Pulso el botón: sale un agua turbia, marrón, y luego clara. Como dice el conserje.', 'Bebo un poco. Sabe a hierro y a piedra. Como el agua de la comisaría. Como toda el agua del pueblo, supongo.'])); },
  async escTablon(g) {
    await J(g, pick([
      'El tablón de la clase de dibujo: seis dibujos de seis niños distintos. En todos hay agua. En cuatro hay un campanario. En uno, una niña dentro del agua, saludando.',
      'Debajo de uno de los dibujos, con letra muy cuidada: "MI CASA CUANDO LLUEVA MUCHO". La casa está debajo del agua y tiene la luz encendida.',
    ]));
  },
  async escFregona(g) { await J(g, 'El cubo del conserje. El agua está gris y tiene una capa de algo que flota. Me parece ver un reflejo moverse. Es el mío. Seguro.'); },
  async escPizarra(g) {
    if (!g.mem('escPizarra').seen) { g.mem('escPizarra').seen = 1; return J(g, '"EL CICLO DEL AGUA": nube, lluvia, río, mar, nube. Al lado, mal borrado pero se lee: "3:33". Con otra letra. Más pequeña.'); }
    await J(g, pick(['Paso el borrador por el "3:33". Se borra. Cuando me doy la vuelta, sigue ahí. Bueno, se ve igual de mal que antes. Supongo que lo borré mal.', 'Bajo el dibujo del río alguien ha añadido trece rayitas, como arcos. Y una flecha: "VUELVE".']));
  },
  async escMesaProfe(g) { await J(g, 'Mesa de la señorita Hale. Una manzana, un libro de notas y una redacción corregida en rojo: "Mi pueblo". Nota: un 3. Comentario: "Demasiada agua".'); },
  async escVentanas(g) { await J(g, pick(['Dibujos de agua pegados en el cristal, por dentro. Desde aquí se ve el campo y, detrás, los arcos. Los dibujos y los arcos coinciden. Como si los hubieran calcado.', 'En el cristal, con vaho y el dedo, alguien ha escrito "AQUÍ ABAJO". Pero hoy no hace frío para que haya vaho.'])); },
  async escPupitre(g) { await J(g, pick(['Pupitres con iniciales grabadas: "K+D", "OTTERS", "T.B. ESTUVO AQUÍ". Y en uno, una fecha: "14-8-79".', 'Dentro de un pupitre: chicles pegados, un cromo de béisbol y una hoja doblada con un dibujo de agua. Hasta los que no son de este curso dibujan agua.'])); },

  // ---------------------------------------------------------------- GIMNASIO
  async gymMarcador(g) { await J(g, 'El marcador eléctrico: HOME 00 · GUEST 13. No hay partido. Desde el 79 marca eso y nadie sabe apagarlo. El conserje dice que desenchufarlo no sirve.'); },
  async gymBanderines(g) { await J(g, 'Banderines: 1962, 1971 y 1979. Al de 1979 le han tachado el año con cinta blanca. Debajo de la cinta se lee: "CAMPEONES". No lo fueron. La temporada se suspendió.'); },
  async gymGradas(g) { await J(g, pick(['Gradas de madera plegables. Debajo, en la oscuridad, hay envoltorios de chicle de los 70 y una zapatilla pequeña. Izquierda.', 'Me siento en la grada. El foco del fondo parpadea. Cada vez que se apaga, el gimnasio parece más grande.'])); },
  async gymCanasta(g) { await J(g, pick(['Lanzo el balón. Toca el aro, da tres vueltas y se sale. Típico.', 'La red está nueva. La de la otra canasta, también. Pero en el suelo, debajo, hay un charquito. Siempre debajo de las canastas.'])); },
  async gymCanasta2(g) { await INTERACT_INT2.gymCanasta(g); },
  async gymBalon(g) { await J(g, 'Un balón suelto en medio de la pista. Lo boto: pom. Pom. Desde las gradas, el eco tarda un poco en contestar. Pom.'); },
  async gymColchonetas(g) { await J(g, 'Colchonetas de gimnasia apiladas. Huelen a goma y a humedad. La de abajo está empapada. No ha llovido en el gimnasio. Que yo sepa.'); },
  async gymCarro(g) { await J(g, 'El carro de balones. Doce balones naranjas y uno blanco, viejo, con letras borradas. Trece.'); },
  async gymFoco(g) {
    const m = g.mem('gymFoco');
    if (!m.seen) { m.seen = 1; return J(g, 'El foco de este lado parpadea. Se apaga, se enciende. Se apaga… y, durante el segundo que está apagado, en el suelo de la pista queda un brillo húmedo con forma de huellas.'); }
    await J(g, pick(['Lo miro fijamente. Tres parpadeos. Pausa. Tres parpadeos. Como la cuerda de la bandera de la plaza.', 'Cuando se apaga, las huellas mojadas van hacia la puerta del pasillo. Cuando se enciende, no hay nada.']));
  },
};
