// ===== Interior del Museo de Ashford Falls =====
// Sala del pueblo (x 0..9): maqueta del pueblo viejo antes de 1934, herramientas de la presa, retrato de Elias Dalton.
// Vestíbulo (x 9..16): taquilla con la guía, libro de visitas, puertas de la cúpula y del sótano (cerradas).
// Sala del cometa (x 16..24): fotos de 1910, el meteorito, el maniquí del astrónomo y el despacho del Dr. Ashby (cerrado).
import { paintMuseoBack } from '../../art/museo.js';
import { paintLeftLisa } from '../../art/plaza_int.js';

const pp = [];
const q = (kind, x, y, p = {}) => pp.push({ kind, x, y, ...p });
// sala del pueblo
q('maqueta', 2, 4, { id: 'maqueta' });
q('cordon', 2, 6, { block: false }); q('cordon', 3, 6, { block: false }); q('cordon', 4, 6, { block: false }); q('cordon', 5, 6, { block: false, end: true });
q('vitrinaPresa', 6, 1); q('vitrinaPresa', 7, 1);
q('bancoNogal', 1, 8, { end: 'L' }); q('bancoNogal', 2, 8, { end: 'R' });
q('plant', 0, 9); q('plant', 8, 9);
[0, 1, 2, 3].forEach(y => q('wally', 9, y, { color: '#3a4a5a' }));
// vestíbulo: taquilla y libro de visitas
q('bibMostrador', 10, 6, { v: 'end' }); q('bibMostrador', 11, 6, { v: 'stamp' });
q('libroFirmas', 14, 6, { id: 'libroFirmas' });
q('trash', 15, 9);
[0, 1, 2, 3, 4, 5].forEach(y => q('wally', 16, y, { color: '#3a4a5a' }));
// sala del cometa
q('maniqui', 23, 2); q('meteorito', 19, 4);
q('cordon', 18, 6, { block: false }); q('cordon', 19, 6, { block: false }); q('cordon', 20, 6, { block: false, end: true });
q('vitrinaHist', 22, 6); q('vitrinaHist', 23, 6);
q('bancoNogal', 18, 8, { end: 'L' }); q('bancoNogal', 19, 8, { end: 'R' });
q('plant', 23, 9);

export const MUSEO = {
  id: 'museo', name: 'Museo de Ashford Falls', w: 24, h: 10, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 24, y1: 10 },
  groundAt() { return 'roble'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0),
    decals: [{ k: 'rug', x: 12.5, y: 9.5, w: 0.9, h: 0.45 }],
  },
  room: { W: 24, D: 10, H: 96, paintBack: paintMuseoBack, paintLeft: paintLeftLisa('#3a4a5a') },
  ambiente: { escaparate: { x0: 10, x1: 15, prof: 2 }, zonas: [{ x0: 16.5, y0: 0, x1: 24, y1: 10, dia: [0.62, 0.62, 0.72], noche: [0.34, 0.34, 0.44] }] },
  openAt(ha) { const h = ha % 24; return { museo: h >= 10 && h < 18 }; },
  props: pp,
  bounds: { x0: 0, y0: 0, x1: 24, y1: 10 },
  exit: { x0: 11.7, x1: 13.3, y: 9.62, to: 'feria', tx: 29.5, ty: 4.9, dir: 'S', label: 'Salir a la explanada' },
  edges: ['door'],
  points: {
    door: [12.5, 9.4], entry: [12.5, 8.9],
    guia: [10.9, 5.3],
    ash1: [20.5, 2.4], ash2: [21.0, 1.2], ash3: [18.0, 4.6], ash4: [21.0, 7.4], ash5: [4.0, 7.2],
  },
  lights: [
    { kind: 'ceiling', x: 4.0, y: 5.0, z: 94, color: 0xfff0d0, r: 150, k: 0.38 }, { kind: 'ceiling', x: 12.5, y: 5.0, z: 94, color: 0xfff0d0, r: 150, k: 0.4 },
    { kind: 'ceiling', x: 20.5, y: 5.0, z: 94, color: 0xe8e8ff, r: 140, k: 0.32 },
    // focos de las vitrinas, la maqueta y el meteorito
    { kind: 'power', x: 3.5, y: 4.6, z: 40, color: 0xfff0c0, r: 50, glow: 0.4 },
    { kind: 'power', x: 7.0, y: 1.6, z: 50, color: 0xfff0c0, r: 34, glow: 0.3 },
    { kind: 'power', x: 19.5, y: 4.6, z: 40, color: 0xffd8a0, r: 40, glow: 0.4 },
    { kind: 'always', x: 12.5, y: 9.9, z: 10, color: 0xff3030, r: 34, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'musMaqueta', x: 3.5, y: 6.6, r: 1.5, label: 'Maqueta del pueblo viejo' },
    { id: 'musDalton', x: 1.8, y: 0.6, r: 1.0, label: 'Retrato de Elias Dalton' },
    { id: 'musFotosPresa', x: 5.0, y: 0.6, r: 1.0, label: 'Fotos de la presa' },
    { id: 'musPlano', x: 8.0, y: 0.6, r: 0.8, label: 'Plano enmarcado' },
    { id: 'musVitrinaPresa', x: 7.0, y: 2.6, r: 1.1, label: 'Herramientas de la presa' },
    { id: 'musTaquilla', x: 11.0, y: 7.1, r: 1.0, label: 'Taquilla' },
    { id: 'musLibro', x: 14.5, y: 7.1, r: 0.9, label: 'Libro de visitas' },
    { id: 'musCupula', x: 11.25, y: 0.5, r: 0.8, label: 'Puerta de la cúpula' },
    { id: 'musHorario', x: 13.0, y: 0.5, r: 0.7, label: 'Horario' },
    { id: 'musSotano', x: 14.75, y: 0.5, r: 0.8, label: 'Puerta del sótano' },
    { id: 'musFotos1910', x: 21.0, y: 0.5, r: 0.9, label: 'Fotos de 1910' },
    { id: 'musManiqui', x: 23.5, y: 3.4, r: 0.8, label: 'Maniquí' },
    { id: 'musMeteorito', x: 19.5, y: 6.2, r: 1.2, label: 'Meteorito' },
    { id: 'musOrbita', x: 22.4, y: 0.5, r: 0.7, label: 'Órbita del cometa' },
    { id: 'musAshby', x: 18.25, y: 0.5, r: 0.8, label: 'Despacho del director' },
    { id: 'musRecuerdos', x: 23.0, y: 7.2, r: 1.1, label: 'Vitrina de 1910' },
  ],
  music: { day: 'post', night: 'post' },
};
