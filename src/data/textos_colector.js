// ===== Textos del colector de la Calle Mayor y del socavón de las obras =====
// Se mezclan en story.js (INTERACT). Flags: socavonVisto, registroAbierto, tuboKevin, palotesColector,
// grieta1934, ecoColector.
const J = (g, t) => g.say('jason', t);
const miedo = (g, v) => { g.st.miedo = Math.min(1, (g.st.miedo || 0) + v); };
const pick = a => a[Math.floor(Math.random() * a.length)];

export const INTERACT_COLECTOR = {
  // --- en la calle: el socavón (la puerta es manual; esto solo se usaría si se cerrara)
  async socavon(g) { await J(g, 'El socavón de las obras. Abajo está oscuro como la boca de un lobo.'); },
  // --- pates al registro del sótano del arcade: desde abajo se puede empujar la tapa
  async colPates(g) {
    await J(g, 'Pates de hierro clavados en el ladrillo. Suben a una tapa de registro. Por la posición… estoy justo debajo del Galaxy Arcade.');
    await J(g, 'Subo, apoyo el hombro en la tapa y empujo. Nada. Otra vez, con todo el cuerpo. Cruje el óxido… y cede.');
    g.st.flags.registroAbierto = true; g.audio.play('door');
    await J(g, 'Ya está. Ahora se puede subir y bajar por aquí. Lou no se va a enterar. Espero.');
  },
  async colRejilla(g) {
    await J(g, 'Una rejilla que corta el paso hacia otro túnel. Va hacia el norte, hacia la Plaza del Condado.');
    await J(g, 'El candado es nuevo. De los caros, con el sello del condado. Alguien no quiere que se pase de aquí para allá. O de allá para aquí.');
  },
  async colTubo(g) {
    g.st.flags.tuboKevin = true;
    await J(g, 'Un tubo de desagüe que se mete en la pared. No tendrá ni medio metro. Yo no quepo ni loco.');
    await J(g, 'Kevin sí cabría. Kevin cabe por cualquier sitio, como los gatos.');
  },
  async colPalotes(g) {
    g.st.flags.palotesColector = true;
    if (g.st.flags.cometRunSotano || g.st.flags.fusible7) await J(g, 'Palotes de tiza, de cinco en cinco. Los mismos que hay en el sótano del arcade, junto a la escalera. Alguien baja aquí. Y lo cuenta.');
    else await J(g, 'Palotes de tiza, de cinco en cinco. Siete rayas. Alguien ha contado algo aquí abajo. Bajadas, quizá.');
  },
  async colPlaca(g) { await J(g, 'Una placa de latón: "STORM 1954". El colector de lluvia. Es de los años cincuenta. Lo de debajo, por lo que se ve, es bastante más viejo.'); },
  async colGrieta(g) {
    if (!g.st.flags.grieta1934) {
      g.st.flags.grieta1934 = true; miedo(g, 0.12);
      await J(g, 'Detrás del ladrillo hay otra pared. Piedra, en bloques enormes, con musgo negro. Esto no es de 1954.');
      await J(g, 'En uno de los bloques hay algo tallado: un círculo cruzado por tres rayas. Lo toco. Está frío. Y mojado, aunque la piedra de alrededor está seca.');
      await J(g, 'Por la grieta sale aire. Aire que huele a lago. A lago de verdad, de los que no tienen fondo.');
      return;
    }
    await J(g, pick(['El círculo con tres rayas. Si acerco la oreja a la grieta, se oye agua corriendo, mucha, muy lejos.', 'La piedra de detrás sigue mojada. No ha llovido en meses.']));
  },
  async colReguera(g) { await J(g, 'Un hilo de agua por el canalillo del centro. En plena sequía, con el embalse bajo mínimos. Corre hacia el oeste, hacia el río. O eso debería.'); },
  async colEco(g) {
    if (!g.st.flags.ecoColector) {
      g.st.flags.ecoColector = true; miedo(g, 0.15); g.audio.play('static', { dur: 0.6, vol: 0.06 });
      await J(g, 'Me quedo quieto. Las gotas. Mi respiración. Y, muy lejos, por los túneles… una musiquita. Como la sintonía de un programa de niños.');
      await J(g, 'Se corta de golpe. Como cuando alguien apaga la tele.');
      return;
    }
    await J(g, pick(['Solo gotas. Y mi corazón, que va a mil.', 'Nada. Ni musiquita ni nada. Mejor así.', 'Un chapoteo, lejos. Una rata. Seguro que una rata.']));
  },
  async colEscombros(g) { await J(g, 'Tierra seca, cascotes de asfalto y ladrillos del techo. La sequía agrietó el suelo y la calle se vino abajo. Eso dicen los del ayuntamiento.'); },
};
