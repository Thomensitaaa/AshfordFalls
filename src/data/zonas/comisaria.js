// ===== Interior de la Oficina del Sheriff (Plaza del Condado) =====
// Vestíbulo (y 6..10) separado por el mostrador y una barandilla de las mesas de los agentes (y 0..4).
// En el fondo, las puertas del despacho del sheriff, los calabozos y la sala de pruebas (Cap. 2: de momento, cerradas).
import { paintComBack, paintLeftLisa } from '../../art/plaza_int.js';

const pp = [];
const q = (kind, x, y, p = {}) => pp.push({ kind, x, y, ...p });
// mostrador (x 3..9) y barandilla (x 0..2 y 11..17) con portezuela en x = 10
q('barandilla', 0, 5, { end: 'L' }); q('barandilla', 1, 5); q('barandilla', 2, 5);
q('comMostrador', 3, 5, { v: 'end' }); q('comMostrador', 4, 5, { v: 'win', label: 'AQUI', bell: true }); q('comMostrador', 5, 5, { v: 'solid' });
q('comMostrador', 6, 5, { v: 'win', libro: true }); q('comMostrador', 7, 5, { v: 'solid' }); q('comMostrador', 8, 5, { v: 'end' });
q('comMostrador', 9, 5, { v: 'gate' });
for (let x = 10; x <= 17; x++) q('barandilla', x, 5, x === 17 ? { end: 'R' } : {});
// mesas de los agentes
q('centralita', 1, 1, { seed: 2, light: 'power' }); q('sillaOfi', 1, 2, { dir: 'N', block: false });
q('archivador', 4, 0, { tele: true, light: 'power' }); q('pizarraCasos', 3, 2);
q('escritorioPoli', 6, 2, { v: 'type', seed: 4 }); q('sillaOfi', 6, 1, { dir: 'S', block: false });
q('escritorioPoli', 8, 2, { v: 'phone', name: true, donut: true, seed: 7 }); q('sillaOfi', 8, 1, { dir: 'S', block: false });
q('cafetera', 12, 0, { light: 'power' }); q('archivador', 11, 2, { open: true, color: '#8a8a7a' }); q('archivador', 17, 0, { plant: true });
q('escritorioPoli', 13, 3, { v: 'papers', seed: 9 }); q('sillaOfi', 14, 3, { dir: 'S', block: false });
// vestíbulo
q('bancoEspera', 0, 8, { revista: true }); q('bancoEspera', 1, 8);
q('bebedero', 12, 6); q('bancoEspera', 14, 8); q('bancoEspera', 15, 8); q('maquinaChoc', 17, 7, { light: 'power' });
q('plant', 0, 6); q('trash', 13, 9);

export const COMISARIA = {
  id: 'comisaria', name: 'Oficina del Sheriff', w: 18, h: 10, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 18, y1: 10 },
  groundAt() { return 'baldosaPoli'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0),
    decals: [{ k: 'rug', x: 9.0, y: 9.5, w: 0.9, h: 0.45 }],
  },
  room: { W: 18, D: 10, H: 72, paintBack: paintComBack, paintLeft: paintLeftLisa('#98a4a8') },
  ambiente: { escaparate: { x0: 6, x1: 12, prof: 2.5 }, dia: [0.8, 0.82, 0.86], noche: [0.4, 0.4, 0.46] },
  props: pp,
  bounds: { x0: 0, y0: 0, x1: 18, y1: 10 },
  exit: { x0: 8.2, x1: 9.8, y: 9.62, to: 'plaza', tx: 45.5, ty: 4.9, dir: 'S', label: 'Salir a la plaza' },
  edges: ['door'],
  points: {
    door: [9.0, 9.4], entry: [9.0, 8.9],
    dep1: [1.5, 2.9], dep2: [4.6, 4.3], dep3: [14.6, 4.2], dep4: [7.0, 3.6], dep5: [6.6, 4.3],
  },
  lights: [
    // fluorescentes del techo (uno parpadea encima de los calabozos)
    { kind: 'ceiling', x: 4.0, y: 3.0, z: 70, color: 0xe8f4ff, r: 140, k: 0.45 }, { kind: 'ceiling', x: 11.0, y: 3.0, z: 70, color: 0xe8f4ff, r: 140, k: 0.45 },
    { kind: 'ceiling', x: 5.0, y: 8.0, z: 70, color: 0xe8f4ff, r: 130, k: 0.4 }, { kind: 'ceiling', x: 13.0, y: 8.0, z: 70, color: 0xe8f4ff, r: 130, k: 0.4 },
    { kind: 'flicker', x: 14.6, y: 1.0, z: 66, color: 0xe8f4ff, r: 70, glow: 0.3, k: 0.5, flicker: 0.35 },
    { kind: 'power', x: 1.5, y: 1.6, z: 30, color: 0x9aff9a, r: 34, glow: 0.5, id: 'comRadio' },
    { kind: 'power', x: 4.5, y: 0.8, z: 48, color: 0xa0c0ff, r: 30, glow: 0.4 },
    { kind: 'power', x: 17.5, y: 7.8, z: 40, color: 0xfff0c0, r: 40, glow: 0.4 },
    { kind: 'always', x: 9.0, y: 9.9, z: 10, color: 0xff3030, r: 34, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'comInfo', x: 4.5, y: 6.1, r: 0.9, label: 'Ventanilla' },
    { id: 'comLibro', x: 6.5, y: 6.1, r: 0.8, label: 'Libro de registro' },
    { id: 'comPuerta', x: 9.5, y: 6.1, r: 0.7, label: 'Portezuela' },
    { id: 'comBuscados', x: 1.0, y: 6.1, r: 0.9, label: 'Carteles de SE BUSCA' },
    { id: 'comMapa', x: 7.0, y: 6.1, r: 0.6, label: 'Mapa del condado', pri: 0.3 },
    { id: 'comBebedero', x: 12.5, y: 7.1, r: 0.8, label: 'Fuente de agua' },
    { id: 'comMaquina', x: 17.0, y: 8.2, r: 0.9, label: 'Máquina de chocolatinas' },
    { id: 'comBanco', x: 1.0, y: 8.9, r: 1.0, label: 'Banco' },
    { id: 'comBanco2', x: 15.0, y: 8.9, r: 1.0, label: 'Banco' },
    { id: 'comDespachos', x: 13.0, y: 6.1, r: 1.6, label: 'Mirar al fondo', pri: 0.4 },
  ],
  music: { day: 'post', night: 'post' },
};
