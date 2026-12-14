// ===== Casa de Jason: la habitación de mamá (arriba) =====
// Mamá es enfermera del turno de noche en el hospital del condado. Secreter con cartas, cama de matrimonio,
// fotos (y el hueco de una que ya no está), tocador con un cajón cerrado con llave, armario y el uniforme.
import { paintMamaBack, paintLeftCasa } from '../../art/casa_jason.js';
import { ambCasa, primeraVez } from './casa_salon.js';

const mp = [];
const m = (kind, x, y, o = {}) => mp.push({ kind, x, y, ...o });
m('cjVentana', 2, -1, { a0: -0.35, w: 1.5, z0: 26, h: 26, view: 'jardin', estilo: 'visillo', color: '#c87a8a', seed: 12, light: 'day', block: false });
m('cjSecreter', 0, 0, { light: 'night' }); m('cjMesitaNoche', 3, 0, { v: 'mama', light: 'night' });
m('cjCamaDoble', 4, 0); [[5, 0], [4, 1], [5, 1], [4, 2], [5, 2], [4, 3], [5, 3]].forEach(([x, y]) => m('cjBloque', x, y));
m('cjMesitaNoche', 6, 0, { v: 'mama2' }); m('cjTocador', 7, 0, { part: 'L' }); m('cjTocador', 8, 0, { part: 'R' });
m('cjArmario', 9, 0, { v: 'mama' }); m('cjUniforme', 10, 0);
m('cjCajas', 9, 4, { n: 1, text: 'KA.|62' }); m('plant', 0, 6);

export const CASA_MAMA = {
  id: 'casaMama', name: 'Casa · cuarto de mamá', w: 11, h: 8, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 11, y1: 8 },
  groundAt() { return 'moquetaRosa'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0),
    decals: [{ k: 'rug', x: 5.0, y: 5.0, w: 1.8, h: 0.8 }],
  },
  room: { W: 11, D: 8, H: 70, paintBack: paintMamaBack, paintLeft: paintLeftCasa('#e8d0d0') },
  props: mp,
  bounds: { x0: 0, y0: 0, x1: 11, y1: 8 },
  exit: { x0: 4.7, x1: 6.3, y: 7.62, to: 'casaPasillo', tx: 8.25, ty: 1.25, dir: 'S', label: 'Salir al pasillo' },
  edges: [],
  points: { entry: [5.5, 7.0] },
  ambAt: ambCasa([0.95, 0.9, 0.88], [0.38, 0.34, 0.5]),
  tick: primeraVez('mama', g => g.env && g.env.night > 0.5 ? 'El cuarto de mamá, sin mamá. Está de turno hasta las siete. La cama hecha parece de hotel.' : 'El cuarto de mamá. Huele a crema de manos y a hospital. Ella dice que eso no se quita nunca.'),
  lights: [
    { kind: 'day', x: 2.1, y: 1.3, z: 0, color: 0xfff2e0, r: 110, k: 0.45 },
    { kind: 'night', x: 3.5, y: 0.8, z: 30, color: 0xffd8a0, r: 110, glow: 0.8 },
    { kind: 'night', x: 0.8, y: 0.8, z: 26, color: 0xfff0c0, r: 70, glow: 0.5 },
  ],
  interact: [
    { id: 'cmSecreter', x: 0.6, y: 1.0, r: 0.8, label: 'Secreter (cartas)' },
    { id: 'cmVentana', x: 2.1, y: 0.5, r: 0.6, label: 'Ventana' },
    { id: 'cmMesilla', x: 3.5, y: 0.9, r: 0.6, label: 'Mesilla de mamá' },
    { id: 'cmCama', x: 5.0, y: 4.0, r: 1.0, label: 'Cama' },
    { id: 'cmHueco', x: 3.3, y: 1.3, r: 0.4, label: 'Marca en la pared' },
    { id: 'cmFotos', x: 6.6, y: 0.4, r: 0.6, label: 'Fotos' },
    { id: 'cmMesilla2', x: 6.5, y: 1.0, r: 0.5, label: 'Despertador' },
    { id: 'cmTocador', x: 7.5, y: 0.9, r: 0.7, label: 'Tocador' },
    { id: 'cmCajon', x: 8.5, y: 0.9, r: 0.7, label: 'Cajón cerrado' },
    { id: 'cmArmario', x: 9.5, y: 0.9, r: 0.7, label: 'Armario' },
    { id: 'cmUniforme', x: 10.5, y: 0.9, r: 0.7, label: 'Uniforme de enfermera' },
    { id: 'cmCaja1979', x: 9.5, y: 4.7, r: 0.8, label: 'Caja «KAREN 1962»' },
  ],
  music: { day: 'casa', night: 'casaNoche' },
};
