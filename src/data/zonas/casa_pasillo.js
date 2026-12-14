// ===== Casa de Jason: pasillo del piso de arriba =====
// La escalera baja por la izquierda (salida al sur). Tres puertas: la de Jason, el baño y la de mamá.
import { paintPasilloBack, paintLeftCasa } from '../../art/casa_jason.js';
import { ambCasa, primeraVez } from './casa_salon.js';

const pp = [];
const p = (kind, x, y, o = {}) => pp.push({ kind, x, y, ...o });
p('cjBaranda', 0, 0); p('cjBaranda', 1, 0, { poste: true });
p('cjCesto', 9, 0); p('cjConsola', 10, 0, { light: 'night' });

export const CASA_PASILLO = {
  id: 'casaPasillo', name: 'Casa · pasillo de arriba', w: 11, h: 5, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 11, y1: 5 },
  groundAt(x, y) { return x < 2 && y >= 1 ? 'escalonCasa' : 'moquetaCasa'; },
  groundDeco: { ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0), decals: [] },
  room: { W: 11, D: 5, H: 70, paintBack: paintPasilloBack, paintLeft: paintLeftCasa('#a8b8c8') },
  props: pp,
  bounds: { x0: 0, y0: 0, x1: 11, y1: 5 },
  exit: { x0: 0.1, x1: 2.0, y: 4.6, to: 'casaSalon', tx: 3.4, ty: 1.45, dir: 'S', label: 'Bajar al salón' },
  doors: [
    { id: 'casaPuertaJason', x: 3.75, y: 0.5, r: 0.6, to: 'casaJason', tx: 6.0, ty: 7.0, dir: 'N', label: 'Entrar en tu cuarto' },
    { id: 'casaPuertaMama', x: 8.25, y: 0.5, r: 0.6, to: 'casaMama', tx: 5.5, ty: 7.0, dir: 'N', label: 'Entrar en el cuarto de mamá' },
  ],
  edges: [],
  points: { entry: [1.0, 1.2] },
  ambAt: ambCasa([0.86, 0.85, 0.84], [0.36, 0.35, 0.5]),
  tick: primeraVez('pasillo', 'El pasillo cruje en tres sitios. Ya me los sé: para entrar de madrugada sin que mamá me oiga.'),
  lights: [
    { kind: 'night', x: 10.4, y: 0.9, z: 36, color: 0xffe0b0, r: 90, glow: 0.4 },
    { kind: 'interior', x: 6.0, y: 2.5, z: 66, color: 0xfff0d8, r: 120, k: 0.25 },
  ],
  interact: [
    { id: 'cpFotos', x: 5.0, y: 0.4, r: 0.8, label: 'Fotos del cole' },
    { id: 'cpBano', x: 6.0, y: 0.5, r: 0.6, label: 'Puerta del baño' },
    { id: 'cpCesto', x: 9.5, y: 0.9, r: 0.7, label: 'Cesto de la ropa' },
    { id: 'cpConsola', x: 10.5, y: 0.9, r: 0.7, label: 'Mesita del pasillo' },
    { id: 'cpBaranda', x: 1.2, y: 0.9, r: 0.6, label: 'Barandilla' },
  ],
  music: { day: 'casa', night: 'casaNoche' },
};
