// ===== Textos de los vecinos fijos de la Calle Mayor centro y de la calle del Arco (data/npcs_calles.js) =====
// Se mezclan en story.js (GREET, TALK). Cambian un poco según el día.
import { pick } from '../util.js';

export const GREET_CALLES = {
  lindqvist: ['Mira, «Pesadilla en la presa 3». Todavía no la han devuelto. Nadie la devuelve.', 'Ese cartel lleva ahí desde Navidad. Ya es de la familia.', '¿Tú has alquilado la de los lagartos? Yo tampoco. Por eso pregunto.'],
  tasha: ['(se baja un auricular) ¿Qué?', '(canturrea algo de Cyndi Lauper, fatal)', 'No me hables, que se me corta la cinta.'],
  dunphy: ['(pasa la página del periódico sin mirarte)', 'Buenos días. Malas noticias. Lo de siempre.', 'Hm. Hm. Hmmm.'],
  nell: ['Shh. Está el parte del tiempo. En las doce teles a la vez.', 'Mira la cuarta empezando por la izquierda. Siempre va un segundo tarde.', 'Ace no me cobra por mirar. Todavía.'],
  lyle: ['Siéntate si quieres. Este banco aguanta a dos. Bueno, a uno y medio.', '(da de comer a una paloma que no existe)', 'Por debajo del arco corre aire frío. Siempre. Hasta en agosto.'],
  deke: ['Menores, a la acera de enfrente.', '(echa el humo hacia arriba, hacia el arco)', 'Esta noche toca la banda de Roz. Tú no entras.'],
};

const dia = g => g.clock.day;

export const TALK_CALLES = {
  async lindqvist(g) {
    const L = t => g.say('lindqvist', t);
    if (!g.mem('lindqvist').talks) return L('Arne Lindqvist. Jubilado de Correos. Ahora me dedico a mirar este escaparate y a decidir qué no voy a alquilar. Es un trabajo de mucha responsabilidad.');
    if (dia(g) === 3) return L(pick([
      'Hoy es la Feria y yo aquí, mirando carátulas. Los cometas no tienen argumento. Esto sí.',
      'El dueño está raro estos días. Más callado. Bueno, el de los videoclubs siempre es un poco raro: viven a oscuras.',
    ]));
    await L(pick([
      'Tienen una sección de terror tan grande que le han puesto una cortina. Una cortina. Como si fuera a escaparse algo.',
      'Esta semana devolví una cinta y me la cobraron por no rebobinar. Juraría que la rebobiné. Juraría.',
      'Hace años esto era una zapatería. Mi primer par de botas de agua lo compré aquí. Las perdí en el embalse. Bueno, se las quedó el embalse.',
      'Los chavales dicen que alguien tiene el récord de una maquinita del arcade desde hace años. Iniciales y nada más. Como un fantasma con buena puntería.',
    ]));
  },
  async tasha(g) {
    const T = t => g.say('tasha', t);
    if (!g.mem('tasha').talks) return T('Tasha. Último curso. Estoy esperando a que alguien me saque de este pueblo. Mientras, espero en este banco, que es más cómodo.');
    if (dia(g) === 2) return T(pick([
      'En el instituto dicen que el pequeño de los Briggs está malo. Que no se despierta. Mi madre ha cerrado la ventana del cuarto con clavos. Por si acaso, dice. ¿Por si acaso qué?',
      'Hoy han pasado lista dos veces. La de inglés se ha equivocado de nombre y ha dicho uno que no está en la clase. Se ha quedado blanca.',
    ]));
    if (dia(g) === 3) return T(pick([
      'Voy a ir a la Feria solo por los algodones. Y por si viene alguien de fuera. Alguien con coche.',
      'Mi hermano dice que de noche hay luces en Fairhaven. Mi hermano también dice que es piloto. Tiene doce años.',
    ]));
    await T(pick([
      'Esta cinta me la grabó mi prima de la radio de Portland. Entre canción y canción se oye a un locutor diciendo la hora. Siempre las tres y pico.',
      'Si ves a mi madre, no me has visto. Si ves a mi padre, tampoco. Si ves a un chico alto con chupa vaquera, dile que estoy aquí.',
      '¿Tú también tienes la sensación de que el pueblo se calla un poco por las noches? Como si estuviera escuchando.',
    ]));
  },
  async dunphy(g) {
    const D = t => g.say('dunphy', t);
    if (!g.mem('dunphy').talks) return D('Walter Dunphy. Leo el periódico entero, anuncios incluidos, todas las mañanas. Así sé quién vende qué y quién se va del pueblo.');
    if (dia(g) === 3) return D(pick([
      'Aquí dice que la Feria del Cometa es «la cita más esperada del año». Lo dice todos los años. Lo escribe el mismo.',
      'Página cuatro: la presa se revisará «próximamente». Llevan poniendo «próximamente» desde que yo tenía pelo.',
    ]));
    await D(pick([
      'Necrológicas: nadie. Buena semana. Anuncios: alguien vende una caravana «sin estrenar desde 1979». Eso no es sin estrenar, es abandonada.',
      'Los martes el periódico llega mojado. Siempre. Y no llueve los martes. El repartidor dice que pasa por la orilla.',
      'Sección de objetos perdidos: una bicicleta roja, un perro, y «la paciencia de la señora Holloway». Ese último lo ha puesto ella.',
    ]));
  },
  async nell(g) {
    const N = t => g.say('nell', t);
    if (!g.mem('nell').talks) return N('Nell. No tengo tele en casa, así que vengo a ver la de Ace. Las doce. Es como tener una tele muy grande y muy desordenada.');
    if (dia(g) === 2) return N('Esta noche a las tres y pico, todas las teles del escaparate se pusieron en nieve a la vez. Lo vi desde mi ventana. Ace dice que fue una tormenta. No había tormenta.');
    await N(pick([
      'El Canal 9 cerró hace un montón de años. Pero a veces, si cambias rápido, entre el 8 y el 10 hay algo. Un segundo. Como una cara.',
      'Hoy echan el concurso de las tartas en la del medio. Y en la de la izquierda, el mismo concurso pero un segundo antes. Me pone nerviosa.',
      'Ace dice que si me compro una tele dejo de venir. Por eso no me la compro. Aquí hay compañía.',
    ]));
  },
  async lyle(g) {
    const L = t => g.say('lyle', t);
    if (!g.mem('lyle').talks) return L('Lyle Gaskin. Trabajé cuarenta años en la presa. Ahora me siento debajo del arco a vigilarla de lejos. Por costumbre.');
    if (dia(g) === 3) return L('¿Feria? Llevo cuarenta. Lo único que cambia es el precio del algodón de azúcar. Y quién falta en la foto del periódico.');
    await L(pick([
      'Los Trece Arcos se hicieron para llevar agua. Ahora solo llevan palomas. Y algo de eco: si hablas bajito aquí debajo, te contesta el de enfrente.',
      'En la presa había una regla: nunca bajes solo a la galería después de las tres. No ponía por qué. Las mejores reglas nunca lo ponen.',
      'Mi rodilla sabe cuándo va a cambiar el tiempo. Y cuándo va a cambiar otra cosa. Hoy me duele un poco. Ojo.',
    ]));
  },
  async deke(g) {
    const D = t => g.say('deke', t);
    if (!g.mem('deke').talks) return D('Deke. Portero del Spillway. Bueno, portero, camarero y el que saca la basura. Tú eres menor. Se te nota en todo.');
    await D(pick([
      'Si buscas a alguien, no está. Si alguien te busca a ti, tampoco has estado. Así funciona esto.',
      'Anoche un cliente pidió una cerveza y se quedó mirando el canal hasta cerrar. No se la bebió. Dejó la propina y se fue andando hacia el agua.',
      'Roz dice que el jukebox elige solo las canciones después de medianoche. Yo digo que es el cable. Ella dice que no tiene cable.',
    ]));
  },
};
