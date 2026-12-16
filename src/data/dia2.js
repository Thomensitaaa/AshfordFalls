// ===== Día 2 (viernes 4 de abril de 1986) · tramo 1, bloque 1a: la mañana =====
// 08:00 Jason se despierta en su cuarto. Mamá (Karen) duerme después del turno de noche: no sale en pantalla,
// le deja una nota en la nevera. Tommy Briggs no se despierta. En Elm baja, su madre espera en el porche; desde
// debajo de la ventana de Tommy bajan unas huellas mojadas que solo ve Jason («ver la señal»), calle abajo
// hasta la verja del sendero del embalse. Al final: buscar a Kevin y a Danny en el recreo (11:00, bloque 1b).
// Lo inventado está en docs/EN_EL_JUEGO.md como provisional.
import { pick } from '../util.js';

const J = (g, t) => g.say('jason', t);
const B = (g, t) => g.say('briggs', t);
const manana = g => g.clock.day === 2 && g.clock.hourAbs < 15;

// Fin del bloque 1a: el reloj se para aquí hasta que exista el recreo (bloque 1b)
export const DIA2_CAP = 11 * 60;

export const QUESTS_D2 = {
  d2_nota: 'Baja a la cocina: mamá suele dejar notas en la nevera',
  d2_tommy: 'Ve a casa de los Briggs, en Elm baja (escalones del seto de enfrente)',
  d2_huellas: g => g.st.flags.d2Huella0 ? 'Sigue las huellas mojadas calle abajo' : 'Algo brilla en el césped, junto al porche de los Briggs',
  d2_recreo: 'Busca a Kevin y a Danny en el recreo de la escuela (11:00)',
};

export const DOCS_D2 = {
  notaMama2: { title: 'Nota de mamá (viernes)', text: 'Jason:\n\nHe llegado a las 7. Me voy a dormir hasta las 3. NO me despiertes salvo incendio (de los de verdad, de los que queman).\n\nLa señora Briggs llamó al hospital de madrugada: no consigue despertar a Tommy, el niño de Elm baja. He pasado a verle al salir del turno. Respira bien y el pulso es bueno. Tiene la frente ardiendo y el termómetro marca 36. Fiebre sin fiebre. No lo había visto nunca.\n\nElla está sola en casa. Si te acercas, sé amable y no le hagas muchas preguntas.\n\nTortitas en el congelador. Tostadora: SÍ (esta vez sí).\nY no bajes al embalse. Lo digo en serio.\n\nTe quiero.\nMamá' },
};

export const GREET_D2 = { briggs: 'Ah… hola, guapo.' };

// ---------------------------------------------------------------- empezar el día
export async function empezarDia2(g) {
  g.ui.closeMenu(); g.ui.hideCard();
  Object.assign(g.st, { power: true, lightsOn: true, blackout: false, rayGone: false, tvOn: false, lightOverride: {}, free: false, phoneRinging: false, terror: 0, terrorTarget: 0, terrorMusic: false });
  g.st.flags.dia2 = true;
  g.npc('ray').def.override = null;
  for (const k in g.qs) if (g.qs[k] === 'active') g.qs[k] = 'done';     // lo que quedara del Día 1 se cierra
  g.clock.day = 2; g.clock.t = 8 * 60; g.clock.cap = DIA2_CAP;
  g.weather.mode = 'auto'; g.weather.wet = 0.6;                          // ha llovido toda la noche
  g.loadScene('casaJason', 2.0, 3.0, 'S');
  g.ui.hud(false);
  await g.ui.card('<h1>Día 2</h1><p>Oregón · viernes, 4 de abril de 1986</p><p class="small">08:00</p>', 2600);
  g.ui.hideCard(); g.ui.hud(true);
  await g.ui.fade(0, 1200);
  await J(g, 'Las ocho. He dormido… creo. He soñado con agua. Todo el rato, agua.');
  await J(g, 'La casa está en silencio. Mamá habrá vuelto del turno y estará durmiendo.');
  g.q.activate('d2_nota');
  g.locked = false;
  g.save();                                                              // se guarda al empezar el día
}

// ---------------------------------------------------------------- la nota de la nevera (envuelve INTERACT.csNevera)
export async function neveraDia2(g) {
  g.st.flags.d2Nota = true;
  await J(g, 'Hay una nota nueva en la nevera, encima de la de ayer. Con el imán del cometa.');
  g.addDoc('notaMama2');
  await J(g, 'Tommy Briggs. Ayer correteaba por la calle con los otros críos, gritando. Hoy no se despierta.');
  await J(g, 'Elm baja: por los escalones del seto, justo enfrente de casa.');
  g.q.done('d2_nota'); g.q.activate('d2_tommy');
}

// ---------------------------------------------------------------- la señora Briggs
export const TALK_D2 = {
  async briggs(g, n) {
    if (g.mem('briggs').talks) {
      await B(g, pick(['Sigue igual. Duerme y murmura. Duerme y murmura.', 'El médico viene a las doce. Dicen que será un virus. Los virus no hablan del agua, ¿verdad?',
        'Gracias por venir, Jason. De verdad. Nadie más ha venido.', 'Salgo a respirar cada rato. Ahí dentro hace un frío… con la calefacción a tope.']));
      return;
    }
    await B(g, '¿Sí? Ah… tú eres el hijo de Karen. La enfermera. Te pareces a ella. Bueno, ella a ti. Bueno, ya me entiendes.');
    await B(g, 'Ha venido esta mañana al salir del turno. Ha sido muy amable. Nadie más ha venido.');
    await J(g, '¿Cómo está Tommy?');
    await B(g, 'Dormido. No se despierta, Jason. Le hablo, le muevo, le pongo su música… nada. Tiene los ojos medio abiertos y no me ve.');
    await B(g, 'Y está ardiendo. Le toco la frente y quema. Pero el termómetro marca treinta y seis. Tu madre lo ha mirado tres veces. «Fiebre sin fiebre», ha dicho.');
    await B(g, 'Y habla. Todo el rato lo mismo, muy bajito: «el agua está fría»… «ya voy»… «ya voy».');
    await B(g, '¿Ya voy adónde, cariño? Si no te has movido de la cama.');
    const r = await g.ask('jason', '…', ['¿Puedo verle?', 'Si necesita algo, avíseme.']);
    if (r === 0) await B(g, 'No, cielo. Ahora no. Está… Mejor no. Pero gracias.');
    else await B(g, 'Eres un buen chico. Dile a tu madre que gracias. Otra vez.');
    await B(g, 'Salgo un momento a respirar. Ahí dentro hace un frío… y tengo la calefacción a tope.');
    g.q.done('d2_tommy');
    if (!g.st.flags.d2Huella0) { await J(g, '(Junto al porche, en el césped, algo brilla. Como agua al sol. Pero no hay sol.)'); g.q.activate('d2_huellas'); }
  },
};

// ---------------------------------------------------------------- Elm baja: puertas, cosas y huellas
export const INTERACT_D2 = {
  async ebCarla(g) {
    if (manana(g)) { await J(g, 'Llamo. Abre la madre de Carla, con bata y una taza de café: «Carla ya se ha ido a clase, cielo. Ella nunca llega tarde. Nunca».'); return; }
    await J(g, pick(['Nadie abre. Arriba, en el tejado, hay una antena de radio enorme. Más grande que la de la tele.', 'Por la ventana se oye una radio: alguien deletrea letras y números en voz alta. Muy despacio.']));
  },
  async ebDanny(g) {
    await J(g, pick(['Nadie. En la puerta hay una nota: «DANNY: LA CENA ESTÁ EN EL HORNO. NO TOQUES EL HORNO». Trabajan los dos, supongo.',
      'El timbre no suena. Lo han desmontado. Hay dos cables pelados donde estaba. Eso ha sido Danny, seguro.']));
  },
  async ebGaraje(g) {
    await J(g, 'El garaje de Danny. La puerta basculante está cerrada con un candado de bici. Por la rendija sale olor a soldador y se oye una radio mal sintonizada.');
    if (!g.st.flags.ebGaraje) { g.st.flags.ebGaraje = true; await J(g, 'Danny dice que es su base. Yo diría que es su laboratorio. O su búnker. O las tres cosas.'); }
  },
  async ebBriggs(g) {
    const b = g.npc('briggs');
    if (b && b.state === 'out' && b.scene === g.sceneId) { await J(g, 'La señora Briggs está aquí fuera, en el porche. Mejor hablo con ella.'); return; }
    await J(g, 'Llamo. Dentro suena la tele, muy baja. Nadie abre. En el felpudo: «LOS BRIGGS · BIENVENIDOS».');
  },
  async ebVentana(g) {
    if (g.clock.day === 2) {
      await J(g, 'Arriba, encima del tejadillo del porche, la ventana del cuarto de Tommy. Las cortinas, cerradas. El cristal está empañado… por dentro.');
      if (!g.st.flags.ebVentana) { g.st.flags.ebVentana = true; await J(g, 'Kevin podría subir por la columna del porche sin despeinarse. Yo me rompería algo. Varias cosas.'); }
      return;
    }
    await J(g, 'Un porche con columpio. Encima, el tejadillo y una ventana con pegatinas de dinosaurios. El cuarto de Tommy, seguro.');
  },
  async eb47(g) { await J(g, pick(['Un señor mayor abre una rendija con la cadena puesta: «No compramos nada». Cierra. No he dicho nada.', 'Nadie abre. En el buzón pone «47 · NO PUBLICIDAD · NO COMETAS».'])); },
  async ebBici(g) { await J(g, 'Una bici azul con una pegatina de la NASA y el timbre roto. De Carla, seguro: nadie más pegaría una lanzadera espacial en una bici.'); },
  async ebGnomo(g) { await J(g, pick(['El gnomo de los Briggs. Le falta la nariz. Alguien se la ha pintado con rotulador.', 'El gnomo mira hacia la calle. Juraría que ayer miraba hacia la casa.'])); },
  async ebFin(g) { await J(g, '"DEAD END". Fin de la calle. Detrás, solo bosque. Desde aquí se oye el embalse. O eso creo: un rumor muy bajo, como una tele sin canal.'); },
  async ebSubir(g) { await J(g, 'Los escalones suben a Elm Street. A mi calle. Treinta y dos escalones. Los he contado. No sé por qué los he contado.'); },
  async ebVerja(g, it) {
    if (huellasActivas(g) && g.st.flags.d2Huella0) return INTERACT_D2.ebHuellas(g, { tramo: 2 });
    await J(g, 'Una verja del condado con cadena y candado: «SENDERO DE LA LADERA · CERRADO». Por debajo se ve el camino de tierra, bajando entre los abetos hacia el embalse.');
    if (!g.st.flags.ebVerja) { g.st.flags.ebVerja = true; await J(g, 'De día no se puede pasar. De noche… de noche no quiero pasar.'); }
  },
  // «Ver la señal» (habilidad de Jason): las huellas que nadie más ve
  async ebHuellas(g, it) {
    const t = it.tramo || 0, F = g.st.flags;
    if (t === 0) {
      if (!F.d2Huella0) {
        F.d2Huella0 = true; g.audio.play('gota', { vol: 0.12 });
        g.ui.toast('Jason · ver la señal: ves rastros que los demás no ven', 'quest');
        await J(g, 'Huellas. De pies descalzos, pequeños. Mojadas, como si acabaran de salir del agua.');
        await J(g, 'Empiezan aquí, debajo del tejadillo del porche. Justo debajo de la ventana de Tommy.');
        await J(g, 'La señora Briggs las está pisando ahora mismo. No las ve. Nadie las ve. Solo yo.');
        if (!g.q.isDone('d2_huellas')) g.q.activate('d2_huellas'); g.q.refresh();
        return;
      }
      return J(g, 'Las huellas siguen ahí, brillando. No se secan.');
    }
    if (!F.d2Huella0) return J(g, 'Una huella mojada. Y otra. Y otra. Vienen de… ¿del porche de los Briggs?');
    if (t === 1) {
      if (!F.d2Huella1) { F.d2Huella1 = true; await J(g, 'Cruzan la calle en diagonal. Sin dudar. Como quien sabe adónde va.'); return J(g, 'Pasos cortos, de niño. Y muy juntos. Como si fuera andando dormido.'); }
      return J(g, 'Siguen calle abajo, hacia el final.');
    }
    // t === 2: la verja
    if (!F.d2Huella2) {
      F.d2Huella2 = true; g.audio.play('gota', { vol: 0.12 });
      await J(g, 'Terminan aquí. Pasan por debajo de la verja del sendero y siguen ladera abajo, hacia el embalse.');
      await J(g, 'Solo de bajada. No hay ninguna de subida.');
      await J(g, 'Tommy está en su cama. Su madre lo ha dicho. Pero estas huellas son suyas. Lo sé igual que sé cuándo va a sonar el teléfono.');
      await J(g, 'Tengo que contárselo a alguien. A Kevin y a Danny. Salen al recreo a las once.');
      g.q.done('d2_huellas'); if (g.qs.d2_tommy !== 'done') g.q.done('d2_tommy'); g.q.activate('d2_recreo');
      return;
    }
    return J(g, 'Las huellas se pierden ladera abajo, entre los abetos. El agua las llama. O algo que está en el agua.');
  },
};
const huellasActivas = g => manana(g) && (g.player.id || 'jason') === 'jason';
