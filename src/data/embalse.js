// ===== Sendero de la ladera y orilla del embalse: objetos =====
// La verja de Elm baja deja pasar al sendero de noche desde el tramo 4 del Día 2 (o en modo libre); de día y antes,
// sigue cerrada. Los textos los dice el personaje que llevas. Lo inventado está en docs/EN_EL_JUEGO.md (provisional).
import { pick } from '../util.js';

const Yo = (g, t) => g.say(g.player.id || 'jason', t);
const quien = g => g.player.id || 'jason';
// ¿Se puede cruzar la verja? De noche (21:30–5:30) tras el tramo 3 del Día 2, o en modo libre
export const verjaAbierta = g => { const h = g.clock.t / 60; const noche = h >= 21.5 || h % 24 < 5.5; return noche && (g.st.free || !!g.st.flags.d2Fin3); };

export async function cruzarVerja(g) {
  g.audio.play('door', { vol: 0.4 });
  if (!g.st.flags.sdCruzada) {
    g.st.flags.sdCruzada = true;
    await Yo(g, 'La cadena tiene holgura. Si me agacho, quepo por debajo de la barra.');
  }
  g.goScene('sendero', 1.8, 8.4, 'E');
}

export const INTERACT_EMB = {
  async cartelSendero(g) {
    await Yo(g, 'Un cartel de madera del condado: «SENDERO DE LA LADERA · EMBALSE ½ MI». Tiene perdigones. Alguien ha practicado puntería con él.');
    if (!g.st.flags.sdCartel) { g.st.flags.sdCartel = true; await Yo(g, 'Las farolas llevan números de chapa. Las pusieron cuando el sendero estaba abierto. Ahora nadie las arregla, pero siguen encendiéndose.'); }
  },
  async farolaRota(g) {
    await Yo(g, pick(['La farola 15. Sin bombilla. El cable cuelga y se mueve un poco, aunque no hace viento.', 'La 15 está rota. Debajo, el suelo está pisoteado, como si alguien se quedara aquí de pie mucho rato. A oscuras.']));
  },
  async tronco(g) {
    const t = { jason: 'Un abeto caído. El corte es limpio, de sierra, pero el tocón no está por ningún lado.', kevin: 'Un tronco caído. Podría saltarlo. Podría. Pero de noche, mejor rodearlo.', danny: 'Un abeto caído. Lo cortaron con motosierra y lo dejaron aquí. Típico del condado.', carla: 'Un tronco atravesado. Tiene hongos que brillan un poco. Me parece que no es por la luna.' };
    await Yo(g, t[quien(g)] || t.jason);
  },
  async cartelEmbalse(g) {
    await Yo(g, '«ASHFORD RESERVOIR · NO SWIMMING». Alguien ha rascado la S. «NO WIMMING».');
    if (!g.st.flags.orCartel) { g.st.flags.orCartel = true; await Yo(g, 'El agua está más baja que nunca. Donde estoy pisando, antes había dos metros de agua.'); }
  },
  async barca(g) {
    await Yo(g, pick(['Una barca de remos varada en el barro. El agua se fue y la dejó aquí. Tiene el remo dentro, como si alguien fuera a volver.', 'La barca tiene un nombre pintado en la popa, borrado del todo. Dentro, un charco y un cubo de cebo vacío.']));
  },
  async buzonViejo(g) {
    await Yo(g, 'Un buzón. En mitad del embalse. Del pueblo de antes, el que inundaron para hacer la presa.');
    if (!g.st.flags.orBuzon) { g.st.flags.orBuzon = true; await Yo(g, 'Tiene la banderita levantada. Se quedaría así cuando inundaron el valle. Seguro que es eso.'); }
  },
  async campanario(g) {
    await Yo(g, 'El campanario de la iglesia del pueblo viejo. Sale del agua como un dedo. La campana sigue ahí arriba.');
    if (!g.st.flags.orCampana && g.inv.docs.includes('tommyCampana')) { g.st.flags.orCampana = true; await Yo(g, 'Tommy dijo «la campana me llama». Desde aquí no se oye nada. Solo el agua.'); }
  },
  async embarcadero(g) {
    await Yo(g, pick(['El embarcadero viejo. Faltan tablones. Se mete en el agua hacia el campanario, como si fuera un camino.', 'Las tablas crujen. Debajo, el agua está negra y quieta. Muy quieta.']));
  },
  async aguaEmbalse(g) {
    await Yo(g, 'Aquí se acaba el embarcadero. El agua está fría incluso de mirarla. Los sonámbulos vienen hasta aquí. Si llegan antes de las 3:33…');
  },
};
