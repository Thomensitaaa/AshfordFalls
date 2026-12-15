// ===== Interior del Juzgado del Condado (Plaza del Condado) =====
// Vestíbulo de mármol (x 0..14): escalinata a la planta 2 (cerrada), Registro del Condado, detector de metales y
// la puerta de la torre del reloj. A la derecha, la sala del tribunal vacía (x 15..22), recortada como una casa de muñecas.
import { paintJuzBack } from '../../art/juzgado.js';
import { paintLeftLisa } from '../../art/plaza_int.js';

const pp = [];
const q = (kind, x, y, p = {}) => pp.push({ kind, x, y, ...p });
// Registro del Condado
q('mostradorRegistro', 5, 2, { v: 'end' }); q('mostradorRegistro', 6, 2, { v: 'win', n: 1, sello: true }); q('mostradorRegistro', 7, 2, { v: 'solid' }); q('mostradorRegistro', 8, 2, { v: 'end' });
// vestíbulo
q('vitrinaHist', 1, 5); q('vitrinaHist', 2, 5);
q('bancoNogal', 10, 3, { end: 'L' }); q('bancoNogal', 11, 3, { end: 'R' });
q('directorio', 12, 5); q('detector', 7, 7, { block: false }); q('escritorioPoli', 9, 7, { v: 'phone', seed: 11 }); q('sillaOfi', 9, 6, { dir: 'S', block: false });
q('columna', 4, 9, { fade: true, fadeTo: 0.25 }); q('columna', 11, 9, { fade: true, fadeTo: 0.25 });
q('plant', 0, 9); q('trash', 13, 8);
// tabique de la sala (x = 14, y 0..5): se entra por abajo
[0, 1, 2, 3, 4, 5].forEach(y => q('wally', 14, y, { color: '#5a3420' }));
// sala del tribunal
q('sillonJuez', 18, 0); q('estrado', 17, 1, { lampara: true }); q('estrado', 18, 1, { sello: true, mazo: true }); q('estrado', 19, 1);
q('testigos', 16, 2); q('bandera', 15, 0);
q('sillaBib', 21, 2, { dir: 'S', block: false }); q('sillaBib', 21, 3, { dir: 'S', block: false }); q('sillaBib', 21, 4, { dir: 'S', block: false });
q('mesaLectura', 15, 4, { end: 'L', periodico: true }); q('mesaLectura', 16, 4, { end: 'R' }); q('mesaLectura', 18, 4, { end: 'L', libros: true, seed: 4 }); q('mesaLectura', 19, 4, { end: 'R' });
q('sillaBib', 15, 5, { dir: 'N', block: false }); q('sillaBib', 16, 5, { dir: 'N', block: false }); q('sillaBib', 18, 5, { dir: 'N', block: false }); q('sillaBib', 19, 5, { dir: 'N', block: false });
q('barandilla', 15, 6, { end: 'L' }); q('barandilla', 16, 6); q('barandilla', 17, 6); q('comMostrador', 18, 6, { v: 'gate' }); q('barandilla', 19, 6); q('barandilla', 20, 6); q('barandilla', 21, 6, { end: 'R' });
q('bancoNogal', 15, 8, { end: 'L' }); q('bancoNogal', 16, 8, { end: 'R' }); q('bancoNogal', 19, 8, { end: 'L' }); q('bancoNogal', 20, 8); q('bancoNogal', 21, 8, { end: 'R' });

export const JUZGADO = {
  id: 'juzgado', name: 'Juzgado del Condado', w: 22, h: 10, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 22, y1: 10 },
  groundAt(x, y) { return x >= 14.6 && y <= 7 ? 'tarima' : 'marmol'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0),
    decals: [{ k: 'rug', x: 7.5, y: 9.5, w: 0.9, h: 0.45 }],
  },
  room: { W: 22, D: 10, H: 84, paintBack: paintJuzBack, paintLeft: paintLeftLisa('#d8d0c2') },
  ambiente: { escaparate: { x0: 2, x1: 13, prof: 3 }, zonas: [{ x0: 14.5, y0: 0, x1: 22, y1: 7.5, dia: [0.72, 0.68, 0.66], noche: [0.4, 0.36, 0.38] }] },
  props: pp,
  bounds: { x0: 0, y0: 0, x1: 22, y1: 10 },
  exit: { x0: 6.7, x1: 8.3, y: 9.62, to: 'plaza', tx: 29.5, ty: 4.9, dir: 'S', label: 'Salir a la plaza' },
  edges: ['door'],
  points: { door: [7.5, 9.4], entry: [7.5, 8.9], guard: [8.4, 7.6], guard2: [10.6, 8.6], clerk: [6.5, 1.4], clerk2: [7.6, 1.3] },
  lights: [
    // lámparas de bronce del vestíbulo y luz de la sala
    { kind: 'ceiling', x: 4.0, y: 5.0, z: 82, color: 0xfff0d0, r: 160, k: 0.42 }, { kind: 'ceiling', x: 10.0, y: 5.0, z: 82, color: 0xfff0d0, r: 160, k: 0.42 },
    { kind: 'ceiling', x: 18.5, y: 4.0, z: 80, color: 0xffe8c0, r: 130, k: 0.3 },
    { kind: 'power', x: 17.3, y: 1.5, z: 44, color: 0xfff0b0, r: 36, glow: 0.4 },
    { kind: 'power', x: 7.5, y: 7.5, z: 56, color: 0x80ff80, r: 18, glow: 0.4 },
    { kind: 'always', x: 1.5, y: 5.6, z: 30, color: 0xffe8c0, r: 34, glow: 0.3 },
    { kind: 'always', x: 7.5, y: 9.9, z: 10, color: 0xff3030, r: 34, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'juzEscalera', x: 2.0, y: 0.6, r: 1.6, label: 'Escalinata' },
    { id: 'juzRegistro', x: 6.5, y: 3.1, r: 0.9, label: 'Ventanilla del Registro' },
    { id: 'juzLibros', x: 7.8, y: 3.1, r: 0.7, label: 'Libros de registro' },
    { id: 'juzSello', x: 10.9, y: 2.6, r: 1.0, label: 'Sello del condado' },
    { id: 'juzRetratos', x: 9.8, y: 2.6, r: 0.8, label: 'Retratos de jueces' },
    { id: 'juzTorre', x: 13.5, y: 0.6, r: 0.8, label: 'Puerta de la torre' },
    { id: 'juzVitrina', x: 1.5, y: 6.1, r: 1.1, label: 'Vitrina del condado' },
    { id: 'juzDirectorio', x: 12.5, y: 6.1, r: 0.8, label: 'Directorio' },
    { id: 'juzDetector', x: 7.5, y: 7.9, r: 0.6, label: 'Detector de metales' },
    { id: 'juzBanco', x: 10.8, y: 4.2, r: 0.9, label: 'Banco' },
    { id: 'juzEstrado', x: 18.5, y: 2.3, r: 1.4, label: 'Estrado del juez' },
    { id: 'juzTestigos', x: 16.5, y: 3.1, r: 0.8, label: 'Estrado de testigos' },
    { id: 'juzReloj', x: 21.0, y: 1.6, r: 1.0, label: 'Reloj de la sala' },
    { id: 'juzJurado', x: 21.4, y: 5.2, r: 0.8, label: 'Tribuna del jurado' },
    { id: 'juzPublico', x: 17.5, y: 8.4, r: 1.0, label: 'Bancos del público' },
  ],
  music: { day: 'post', night: 'post' },
};
