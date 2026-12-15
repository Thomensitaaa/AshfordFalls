// ===== Sótano del Galaxy Arcade =====
// Almacén de Lou bajo la sala: recreativas muertas, cajas de fichas y premios, el cuadro eléctrico y una tapa de registro
// que baja al colector de la Calle Mayor. La bombilla está fundida: sin linterna no se ve nada.
// Se entra por la puerta STAFF ONLY del fondo del arcade con la llave que te da Kevin (data/textos_arcade.js).
import { paintArcadeSotanoBack } from '../../art/arcade.js';

const op = [];
const s = (kind, x, y, o = {}) => op.push({ kind, x, y, ...o });
s('cjEscalera', 2, -1, { style: 'sotano', block: false }); [0, 1, 2].forEach(x => s('cjBloque', x, 0));
s('cjTrastos', 5, 0);
s('recreativa', 6, 0, { c: '#3a3a44', m: '#5a4a3a', broken: true, seed: 21, light: 'off' });
s('recreativaVieja', 8, 0, { light: 'always' });
s('recreativa', 9, 0, { c: '#4a3a2a', m: '#4a3a5a', game: 'maze', seed: 22, light: 'off' });
s('cjCajas', 10, 0, { text: 'TKN' }); s('cjCajas', 11, 0, { text: 'LOU|NO!' });
s('cjCajas', 12, 2, { text: 'TOY', n: 1 }); s('cjCajas', 13, 2, { open: true });
s('pinball', 0, 5, { c: '#4a4a3a', t: 'OLD', fw: 2, light: 'off' });
s('cjBombilla', 6, 3, { light: 'off', block: false });
s('tapaRegistro', 8, 5, { block: false });

export const ARCADE_SOTANO = {
  id: 'arcadeSotano', name: 'Galaxy Arcade · sótano', w: 14, h: 8, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 14, y1: 8 },
  groundAt() { return 'cementoCasa'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.2 : 0, fy < 0.4 ? (0.4 - fy) * 1.3 : 0),
    decals: [{ k: 'stain', x: 8.4, y: 5.3, r: 1.1 }, { k: 'stain', x: 12.2, y: 5.6, r: 0.6 }, { k: 'stain', x: 3.6, y: 6.2, r: 0.5 }],
  },
  room: { W: 14, D: 8, H: 70, paintBack: paintArcadeSotanoBack, paintLeft: (x, ex, W, H) => { x.fillStyle = '#4a4852'; x.fillRect(0, 0, W, H); } },
  ambiente: { escaparate: false }, // bajo tierra: no entra luz de la calle por delante
  props: op,
  bounds: { x0: 0, y0: 0, x1: 14, y1: 8 },
  doors: [{ id: 'asRegistro', x: 8.5, y: 5.5, r: 0.8, to: 'colector', tx: 8.5, ty: 1.4, dir: 'S', manual: true, needFlag: 'registroAbierto', label: 'Tapa de registro', labelOpen: 'Bajar al colector' },
    { id: 'arcSotSubir', x: 3.4, y: 0.6, r: 0.7, to: 'arcade', tx: 14.4, ty: 1.5, dir: 'S', label: 'Subir al arcade' }],
  edges: [],
  points: { entry: [3.4, 1.3] },
  // la bombilla está fundida: casi negro (solo la pantalla de la máquina vieja, la rejilla y la luz de arriba)
  ambAt: () => [0.09, 0.08, 0.13],
  tick: (g, dt) => {
    // zumbido de la máquina vieja y alguna gota en el registro
    g._arcSotT = (g._arcSotT || 0) - dt;
    if (g._arcSotT <= 0) { g._arcSotT = 2.4 + Math.random() * 2; if (g.audio && g.audio.ready) g.audio.play('gota', { vol: 0.035 }); }
  },
  lights: [
    { kind: 'always', x: 8.5, y: 0.8, z: 30, color: 0x60ffc0, r: 44, glow: 0.5, k: 0.45, flicker: 0.15, id: 'arcSotPantalla' },
    { kind: 'always', x: 2.2, y: 0.3, z: 64, color: 0xb080ff, r: 52, glow: 0.2, k: 0.25 },
    { kind: 'night', x: 7.8, y: 0.2, z: 62, color: 0xffc890, r: 40, k: 0.18 },
  ],
  interact: [
    { id: 'asCuadro', x: 4.6, y: 0.3, r: 0.6, label: 'Cuadro eléctrico' },
    { id: 'asTrastos', x: 5.5, y: 0.9, r: 0.6, label: 'Algo tapado con una sábana' },
    { id: 'asMaquina', x: 6.5, y: 0.9, r: 0.6, label: 'Recreativa vieja' },
    { id: 'asRejilla', x: 7.7, y: 0.2, r: 0.5, label: 'Rejilla de ventilación' },
    { id: 'asCometRun', x: 8.5, y: 0.9, r: 0.7, label: 'Recreativa desenchufada' },
    { id: 'asMaquina2', x: 9.5, y: 0.9, r: 0.6, label: 'Recreativa vieja' },
    { id: 'asCajas', x: 10.5, y: 0.9, r: 0.6, label: 'Cajas de fichas' },
    { id: 'asCalendario', x: 10.9, y: 0.2, r: 0.4, label: 'Calendario' },
    { id: 'asCajaLou', x: 11.5, y: 0.9, r: 0.6, label: 'Caja «LOU»' },
    { id: 'asPremios', x: 12.9, y: 2.9, r: 0.9, label: 'Cajas de premios' },
    { id: 'asBombilla', x: 6.5, y: 3.5, r: 0.8, label: 'Bombilla' },
    { id: 'asPinball', x: 1.0, y: 5.9, r: 1.1, label: 'Pinball viejo' },
  ],
  music: { day: 'casaNoche', night: 'casaNoche' },
};
