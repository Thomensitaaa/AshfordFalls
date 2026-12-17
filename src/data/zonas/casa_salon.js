// ===== Casa de Jason (Elm Street nº 33): salón y cocina, en la planta baja =====
// Salón (x 0..11): escalera al piso de arriba con armario debajo, la tele del Canal 9, el sofá de espaldas,
// el tocadiscos de mamá y las cajas de la mudanza. Cocina (x 11..18): puerta del sótano, fogones, fregadero
// que gotea, nevera con la nota de mamá y la mesa de formica. La puerta de la calle está abajo (salida al sur).
import { paintSalonBack, paintLeftCasa } from '../../art/casa_jason.js';

// Luz ambiente de las habitaciones de la casa: de día entra el sol; de noche mandan las lámparas
export const ambCasa = (dia, noche) => (dayF, on) => {
  const t = Math.max(0, Math.min(1, (dayF - 0.2) / 0.6));
  const a = noche.map((v, i) => v + (dia[i] - v) * t);
  return on ? a : a.map(v => v * 0.45);
};
// Primera vez que se entra en una estancia: una frase de Jason, sobre Jason aunque lleves a otro (sin bloquear el control)
export function primeraVez(id, frase) {
  return g => {
    const k = 'casaVista_' + id;
    if (g.st.flags[k] || g.mode !== 'play' || g.locked || g.ui.dlgOpen || g.busyInteract) return;
    const jason = (g.player.id || 'jason') === 'jason' ? g.player : (g.seguidores || []).find(c => c.id === 'jason');
    if (!jason) return;                                                   // la dice Jason (es su casa): si no está, otra vez será
    g.st.flags[k] = true;
    const t = typeof frase === 'function' ? frase(g) : frase;
    if (t) g.ui.bubble(jason, t, 3.6);
  };
}

const sp = [];
const s = (kind, x, y, p = {}) => sp.push({ kind, x, y, ...p });
// pared del fondo: escalera, ventanas y teléfono (objetos de pared, en y = -1)
s('cjEscalera', 2, -1, { style: 'casa', block: false });
s('cjVentana', 7, -1, { a0: 0.1, w: 1.8, z0: 26, h: 28, view: 'jardin', estilo: 'cortina', color: '#c8783a', seed: 4, light: 'day', block: false });
s('cjVentana', 14, -1, { a0: -0.4, w: 1.8, z0: 30, h: 22, view: 'cocina', estilo: 'visillo', color: '#e86a5a', seed: 6, maceta: true, light: 'day', block: false });
s('cjTelPared', 10, -1, { block: false });
[0, 1, 2].forEach(x => s('cjBloque', x, 0));
// salón
s('cjLampara', 4, 0, { light: 'night' }); s('cjTele', 5, 0, { frames: 24, fps: 3, light: 'power' }); s('plant', 6, 0);
s('cjEquipo', 7, 0, { light: 'power' }); s('cjCajas', 8, 0, { text: 'TV|OJO!', seed: 1 }); s('cjCajas', 9, 0, { text: 'JAS|NO!', open: true });
s('cjCajas', 9, 1, { n: 1, text: 'LIB' });
s('cjMesita', 5, 2); s('cjSillon', 2, 3);
s('cjSofa', 4, 5, { part: 'L' }); s('cjSofa', 5, 5, { part: 'M' }); s('cjSofa', 6, 5, { part: 'R' });
s('cjLampara', 7, 5, { light: 'night', alta: 40, shade: '#e8c890' });
s('cjPerchero', 1, 7);
// cocina
s('cjCocina', 12, 0, { light: 'power' }); s('cjEncimera', 13, 0, { v: 'toaster', seed: 2 }); s('cjEncimera', 14, 0, { v: 'sink', seed: 3, frames: 6, fps: 4 });
s('cjEncimera', 15, 0, { v: 'radio', seed: 4, light: 'power' }); s('cjNevera', 16, 0); s('cjBasura', 17, 0);
s('cjSillaCocina', 13, 4); s('cjSillaCocina', 14, 4, { color: '#c8383a' });
s('cjMesaCocina', 13, 5, { part: 'L', light: 'night' }); s('cjMesaCocina', 14, 5, { part: 'R' });
s('plant', 17, 8);

const BIENVENIDA = primeraVez('salon', g => g.q.active('llegar') || g.q.active('hablarRay') ? 'Hogar, dulce hogar. Cajas, olor a pintura… y el tío Ray esperándome en el videoclub. Rapidito.' : 'Hogar, dulce hogar. Bueno: hogar, cajas de cartón y una tele que hace lo que quiere.');

export const CASA_SALON = {
  id: 'casaSalon', name: 'Casa · salón y cocina', w: 18, h: 9, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 18, y1: 9 },
  groundAt(x) { return x >= 11 ? 'linoCocina' : 'tarimaCasa'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0),
    decals: [{ k: 'rug', x: 5.5, y: 2.9, w: 2.2, h: 1.0 }, { k: 'rug', x: 3.4, y: 8.6, w: 0.8, h: 0.35 }],
  },
  room: { W: 18, D: 9, H: 70, paintBack: paintSalonBack, paintLeft: paintLeftCasa('#c8a878') },
  props: sp,
  bounds: { x0: 0, y0: 0, x1: 18, y1: 9 },
  exit: { x0: 2.6, x1: 4.2, y: 8.62, to: 'elm', tx: 26, ty: 5.1, dir: 'S', label: 'Salir a Elm Street' },
  doors: [
    { id: 'casaSubir', x: 3.4, y: 0.6, r: 0.7, to: 'casaPasillo', tx: 1.0, ty: 1.2, dir: 'E', label: 'Subir al piso de arriba' },
    { id: 'casaSotanoPuerta', x: 11.6, y: 0.6, r: 0.6, to: 'casaSotano', tx: 3.4, ty: 1.45, dir: 'S', label: 'Bajar al sótano' },
  ],
  edges: [],
  points: { door: [3.4, 8.4], entry: [3.4, 8.0], karen1: [14.6, 2.0], karen2: [12.6, 2.2], karen3: [15.6, 6.8], karen4: [8.6, 3.6], mercerPt: [8.6, 3.3], karenPuerta: [10.0, 3.6] },
  ambAt: ambCasa([0.94, 0.91, 0.87], [0.4, 0.38, 0.54]),
  tick(g, dt) {
    BIENVENIDA(g);
    // el grifo de la cocina gotea cada 3,33 s (solo se oye de cerca)
    g._casaGrifo = (g._casaGrifo || 0) - dt;
    if (g._casaGrifo <= 0) { g._casaGrifo = 3.33; const d = Math.hypot(g.player.x - 14.5, g.player.y - 1); if (d < 4 && g.audio && g.audio.ready) g.audio.play('gota', { vol: 0.05 * (1 - d / 4) + 0.01 }); }
  },
  lights: [
    // sol por las ventanas
    { kind: 'day', x: 8.0, y: 1.4, z: 0, color: 0xfff2d8, r: 130, k: 0.45 }, { kind: 'day', x: 14.0, y: 1.4, z: 0, color: 0xfff2d8, r: 110, k: 0.4 },
    // lámparas (de noche)
    { kind: 'night', x: 4.5, y: 0.9, z: 40, color: 0xffd8a0, r: 110, glow: 0.8 },
    { kind: 'night', x: 7.5, y: 5.6, z: 36, color: 0xffcc90, r: 120, glow: 0.8 },
    { kind: 'night', x: 14.0, y: 5.5, z: 52, color: 0xffb870, r: 130, glow: 0.9, k: 0.9 },
    // la tele siempre encendida (nadie sabe apagarla del todo), el amplificador y el reloj de la cocina
    { kind: 'power', x: 5.5, y: 1.2, z: 14, color: 0x9ab8ff, r: 120, glow: 0.8, flicker: 0.35, id: 'casaTele' },
    { kind: 'power', x: 7.5, y: 1.0, z: 14, color: 0x80ff90, r: 18, glow: 0.3 },
    { kind: 'power', x: 12.3, y: 0.6, z: 24, color: 0x60ff80, r: 14, glow: 0.3 },
  ],
  interact: [
    { id: 'csTele', x: 5.5, y: 0.9, r: 1.0, label: 'Tele (Canal 9)' },
    { id: 'csSofa', x: 5.0, y: 5.7, r: 1.2, label: 'Sofá' },
    { id: 'csMesita', x: 5.5, y: 2.9, r: 0.9, label: 'Mesa baja' },
    { id: 'csSillon', x: 2.5, y: 3.7, r: 0.9, label: 'Sillón reclinable' },
    { id: 'csArmario', x: 1.6, y: 1.0, r: 0.8, label: 'Armario de debajo de la escalera' },
    { id: 'csFotos', x: 4.4, y: 0.5, r: 0.6, label: 'Fotos de la pared' },
    { id: 'csTocadiscos', x: 7.4, y: 0.9, r: 0.7, label: 'Tocadiscos de mamá' },
    { id: 'csVentana', x: 8.2, y: 0.5, r: 0.6, label: 'Ventana' },
    { id: 'csCajas', x: 9.3, y: 1.7, r: 0.9, label: 'Cajas de la mudanza' },
    { id: 'csTelefono', x: 10.4, y: 0.6, r: 0.7, label: 'Teléfono de pared' },
    { id: 'csLampara', x: 7.5, y: 5.6, r: 0.7, label: 'Lámpara de pie' },
    { id: 'csPerchero', x: 1.5, y: 7.6, r: 0.9, label: 'Perchero' },
    { id: 'csCocina', x: 12.5, y: 0.9, r: 0.8, label: 'Cocina' },
    { id: 'csTostadora', x: 13.5, y: 0.9, r: 0.7, label: 'Tostadora' },
    { id: 'csFregadero', x: 14.5, y: 0.9, r: 0.8, label: 'Fregadero' },
    { id: 'csRadio', x: 15.5, y: 0.9, r: 0.7, label: 'Radio de la cocina' },
    { id: 'csNevera', x: 16.5, y: 0.9, r: 0.8, label: 'Nevera (hay una nota)' },
    { id: 'csCalendario', x: 17.5, y: 0.4, r: 0.6, label: 'Calendario' },
    { id: 'csBasura', x: 17.4, y: 1.1, r: 0.6, label: 'Cubo de basura' },
    { id: 'csMesaCocina', x: 14.0, y: 5.7, r: 1.2, label: 'Mesa de la cocina' },
  ],
  music: { day: 'casa', night: 'casaNoche' },
};
