// ===== Cuadro eléctrico de la Calle Mayor (MAPA: «encender o apagar tramos de farolas») =====
// Armario gris del ayuntamiento en la boca del callejón entre el arcade y el cine. Tres palancas, una por tramo
// de farolas, y un interruptor sin nombre con un «7» a rotulador que da luz a las bombillas de obra del colector.
// El estado vive en st.farolas ({ video, arcade, cine: false si está apagado }) y st.flags.cuadro7; el motor lo
// aplica cada fotograma como lightOverride (ver farolasOverride, en game.js). Los apagones del guion mandan más.
export const TRAMOS = [
  { id: 'video', nombre: 'Tramo del videoclub y el diner', back: [3, 11, 19, 27], front: [7, 23] },
  { id: 'arcade', nombre: 'Tramo del arcade', back: [35, 44], front: [31, 40, 48] },
  { id: 'cine', nombre: 'Tramo del cine y los cómics', back: [52, 61, 75], front: [56, 64, 72] },
];
const OBRA = ['colObra1', 'colObra2', 'colObra3'];

let cacheKey = '', cache = {};
export function farolasOverride(g) {
  const F = g.st.farolas || {}, k = TRAMOS.map(t => F[t.id] === false ? 0 : 1).join('') + (g.st.flags.cuadro7 ? 1 : 0) + (g.st.power === false ? 'x' : '');
  if (k === cacheKey) return cache;
  cacheKey = k; cache = {};
  for (const t of TRAMOS) if (F[t.id] === false) { for (const x of t.back) cache['lamp' + x] = 0; for (const x of t.front) cache['lampF' + x] = 0; }
  if (g.st.flags.cuadro7 && g.st.power !== false) for (const id of OBRA) cache[id] = 1;
  return cache;
}

const J = (g, t) => g.say('jason', t);
export const INTERACT_CUADRO = {
  async cuadroCalle(g) {
    if (g.st.power === false) { await J(g, 'El cuadro eléctrico. Le doy a las palancas y nada: no hay corriente ni aquí.'); return; }
    if (!g.st.flags.cuadroVisto) {
      g.st.flags.cuadroVisto = true;
      await J(g, 'Un armario gris del ayuntamiento: "PELIGRO — ALTA TENSIÓN". La cerradura está forzada, y no ayer precisamente.');
      await J(g, 'Dentro hay tres palancas grandes, una por cada tramo de farolas de la calle. Y un interruptor pequeño, sin etiqueta. Alguien le ha escrito un "7" con rotulador.');
    }
    const F = g.st.farolas || (g.st.farolas = {});
    for (;;) {
      const ops = [...TRAMOS.map(t => `${t.nombre}: ${F[t.id] === false ? 'APAGADO' : 'ENCENDIDO'}`), `Interruptor «7»: ${g.st.flags.cuadro7 ? 'ENCENDIDO' : 'APAGADO'}`, 'Cerrar el cuadro'];
      const c = await g.ask(null, '¿Qué palanca bajo?', ops);
      if (c == null || c >= ops.length - 1) break;
      g.audio.play('switch');
      if (c < TRAMOS.length) {
        const t = TRAMOS[c]; F[t.id] = F[t.id] === false; // alterna
        const de = g.env.night > 0.35;
        if (!F[t.id]) await J(g, de ? 'Clac. Las farolas de ese tramo se apagan de golpe. La calle se queda a medias, como un escenario cuando acaba la función.' : 'Clac. De día no se nota nada… pero esta noche ese tramo estará a oscuras.');
        else await J(g, de ? 'Clac. Las farolas parpadean, zumban… y vuelven. Mucho mejor.' : 'Clac. Ese tramo vuelve a tener corriente.');
      } else {
        g.st.flags.cuadro7 = !g.st.flags.cuadro7;
        if (g.st.flags.cuadro7) {
          await J(g, 'Subo el interruptor del 7. No se enciende ninguna farola. Pero bajo los pies, debajo del asfalto, algo empieza a zumbar.');
          await J(g, 'Por las rendijas del socavón sale una luz amarilla. ¿Hay bombillas ahí abajo?');
          g.st.flags.cuadro7Visto = true;
        } else await J(g, 'Bajo el 7. El zumbido de debajo de la calle se apaga.');
      }
    }
  },
};
