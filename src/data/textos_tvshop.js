// ===== Textos de ACE TV & Radio (interior) =====
// Se mezclan en story.js. Ace (Horace Pell) es inventado: ver docs/EN_EL_JUEGO.md. Es el «ACE 52300», tercero en la
// tabla del COMET RUN del arcade, detrás de R.V. y de Kevin. Repara teles y radios y no hace preguntas.
import { pickFresh } from './dialogos.js';
const J = (g, t) => g.say('jason', t);

// Ace atiende de pie delante de la mesa de trabajo, de 9 a 18 h
export const NPCS_TVSHOP = [
  { id: 'ace', sheet: 'hombre3', name: 'Ace', scene: 'tvshop', talkR: 3.0, speed: 0.8, spec: { portraitBg: '#1a2a2a' },
    schedule: [{ from: 0, to: 18, act: 'stand', at: 'aceIn', dir: 'S', wanderR: 0.3 }, { from: 18, to: 99, act: 'absent' }] },
];

export const GREET_TVSHOP = { ace: 'Mm. ¿Qué se ha roto?' };

const ACE = [
  'Las teles del escaparate están desenchufadas desde hace una semana. Las desenchufé yo. Siguen con nieve. No me preguntes.',
  'Desde el 62 no hay nada en el 9. Nada que se pueda ver. Pero si pones el oído pegado a la rejilla, de madrugada, hay algo.',
  'Una tele no se enciende sola. Lo dice el manual. Eso le digo a la gente cuando viene, y la gente se va más tranquila.',
  'COMET RUN: 52300. Tercero. Delante tengo a Kevin, que no tiene nada que hacer, y a R.V., que no sé quién es. Y llevo años mirando.',
  'Una válvula fundida huele a pelo quemado. Si una tele huele a otra cosa, se la devuelvo al cliente sin abrirla.',
  'Tu tío Ray me trajo una radio una vez. Hace mucho. Me dijo: "que no hable". Le dije que las radios hablan, que es lo suyo. No volvió.',
  'Si una radio canta de noche sin pilas, no es la radio. Eso ya no lo arreglo yo.',
  'Antes de 1979 venía media escuela a ver la tele en color del escaparate. Ahora cruzan a la otra acera.',
];

export const TALK_TVSHOP = {
  async ace(g) {
    const A = t => g.say('ace', t);
    if (!g.mem('ace').talks) {
      await A('Horace Pell. Todo el mundo me llama Ace, por lo de la tienda o por lo del arcade, depende de a quién preguntes.');
      await A('¿Traes algo roto? ¿No? Entonces no traes nada. Mira lo que quieras, pero no toques el muro.');
      return;
    }
    if (g.st.flags.caraTeles && !g.st.flags.aceCara) {
      g.st.flags.aceCara = true;
      await J(g, 'Las teles del muro. Hace un momento… todas a la vez han hecho como una cara.');
      await A('…');
      await A('Interferencias. Pasa cuando la antena de la colina se despierta. Últimamente se despierta mucho. No las mires mucho rato y ya está.');
      await A('Yo hace mucho que no las miro.');
      return;
    }
    if (g.st.flags.encargosAce && !g.st.flags.aceEncargos) {
      g.st.flags.aceEncargos = true;
      await J(g, 'En el tablón pone "Briggs — radio — canta de noche".');
      await A('La radio del pequeño de los Briggs. Su madre la trajo el lunes. Le cambié el altavoz y la probé tres noches.');
      await A('Canta. Sin enchufar. Una nana que no sé de dónde sale. Le he dicho a la señora que todavía no está.');
      return;
    }
    await A(pickFresh('talk_ace', ACE));
  },
};

export const INTERACT_TVSHOP = {
  async tvRotulo(g) { await J(g, '"ACE TV & RADIO — REPARACIONES — SE HABLA DE TODO MENOS DE PRECIOS". El rayo amarillo ha perdido una punta.'); },
  async tvMuro(g) {
    await J(g, 'Nueve teles apiladas, todas con nieve. Les sigo los cables con la vista: ninguno llega a un enchufe.');
    await J(g, 'El ruido de la nieve aquí dentro es tan fuerte que tapa la radio.');
    if (g.st.flags.caraTeles) await J(g, 'Me quedo mirando hasta que me lloran los ojos. Sólo nieve. Pero sé lo que he visto.');
  },
  async tvValvulas(g) { await J(g, 'Cajas de válvulas de repuesto, cada una envuelta en papel de periódico. Uno de los periódicos es de agosto del 79. Alguien ha recortado una noticia.'); },
  async tvPoster(g) { await J(g, '"COLOR TV! OREGONIC — VEA EL MUNDO COMO ES". Un póster de los sesenta. La niña de la tele sonríe demasiado.'); },
  async tvEncargos(g) {
    await J(g, 'El tablón de encargos. Resguardos de reparación con el nombre y lo que falla, a bolígrafo:');
    await J(g, '"HOLLOWAY — TV — se enciende sola". "WHITAKER — ANTENA — no tocar el repetidor". "BRIGGS — RADIO — canta de noche".');
    await J(g, 'El de Briggs es el único en rosa. Debajo, en mayúsculas: "NO DEVOLVER TODAVÍA".');
    g.st.flags.encargosAce = true;
  },
  async tvRadios(g) {
    await J(g, 'Radios de todos los tamaños, de baquelita y de madera. Todas apagadas.');
    if (g.env && g.env.night > 0.5) await J(g, 'Una, la pequeña de color crema, tiene el dial encendido. Muy bajito, alguien tararea. Le doy la vuelta: no tiene pilas.');
    else await J(g, 'La pequeña de color crema tiene una etiqueta atada al asa: "BRIGGS". El dial está un pelo a la izquierda del 9.');
    g.st.flags.radioBriggs = true;
  },
  async tvCajaRCA(g) { await J(g, 'Una caja con "RCA" y "N9" a rotulador. Dentro, piezas de un transmisor. Tienen las mismas etiquetas de inventario que la furgoneta de la emisora.'); },
  async tvReloj(g) { await J(g, 'Un reloj de pared. Va bien. Lo sé porque al lado hay otro, pequeño, parado a las 3:33, y nadie lo ha quitado.'); },
  async tvBanco(g) {
    await J(g, 'Una tele sin carcasa, con las tripas al aire. Las válvulas brillan naranja. La pantalla está fuera, apoyada contra la pared, mirándome.');
    if (g.env && g.env.night > 0.5) await J(g, 'No está enchufada. Las válvulas brillan igual.');
  },
  async tvLupa(g) { await J(g, 'Una lupa con flexo, el soldador todavía caliente y un rollo de estaño. Ace suelda sin mirar, como quien escribe su nombre.'); },
  async tvConsola(g) {
    await J(g, 'Una tele de consola de madera con antena de cuernos. Sale la carta de ajuste con un 9 en medio.');
    await J(g, 'Lleva la carta de ajuste del Canal 9 todo el día, y el Canal 9 cerró en 1962. Hace veinticuatro años.');
  },
  async tvAntenas(g) { await J(g, 'Cajas de antenas nuevas, sin abrir. Encima de una, a lápiz: "Para cuando Whitaker se deje".'); },
};
