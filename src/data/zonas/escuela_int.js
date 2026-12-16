// ===== Interiores de la escuela: pasillo con el aula 4 y gimnasio =====
// Pasillo (x 0..16): taquillas, trofeos, despacho del director y audiovisuales (cerrados), y la puerta del gimnasio.
// Aula 4 (x 17..25), recortada como una casa de muñecas: la pizarra del ciclo del agua y los dibujos.
// Gimnasio: pista, gradas, canastas y focos que parpadean. Se comunican por dentro (puertas del fondo).
import { paintPasilloBack, paintGymBack } from '../../art/escuela_int.js';
import { paintLeftLisa } from '../../art/plaza_int.js';
import { libroVisible } from '../secundarias.js';

// horario de las puertas de dentro (no hay edificios en la escena para calcularlo)
const openAt = ha => { const h = ((ha % 24) + 24) % 24; return { school: h >= 7 && h < 17, gym: h >= 7 && h < 21 }; };

// ---------------------------------------------------------------- pasillo y aula 4
const pp = [];
const q = (kind, x, y, p = {}) => pp.push({ kind, x, y, ...p });
q('bancoEspera', 8, 1); q('libroBib', 8, 1, { alto: 10, a: 0.3, block: false, deco: true, visibleIf: libroVisible('libroBib2') }); // libro de la biblioteca (misión) q('vitrinaTrofeos', 4, 0, { light: 'always' }); q('fuenteEsc', 12, 0);
q('cuboFregona', 14, 7); q('trash', 4, 8); q('plant', 15, 1);
// (sin tabique en x = 16 entre el pasillo y el aula 4: en vista lateral se veía como un poste)
q('mesaProfe', 19, 1); q('globo', 17, 1);
const DESKS = [[18, 3], [20, 3], [22, 3], [24, 3], [18, 5], [20, 5], [22, 5], [24, 5]];
DESKS.forEach(([x, y], k) => q('pupitreEsc', x, y, { seed: k + 3, dibujo: k % 3 === 0, block: !(x === 20 && y === 5), silla: !(x === 20 && y === 5) }));   // en el de x 20, fila de delante, se sienta el castigado

export const ESCUELA_PASILLO = {
  id: 'escuelaPasillo', name: 'Escuela · pasillo', w: 25, h: 9, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 25, y1: 9 },
  groundAt(x, y) { return x >= 16.6 && y <= 5 ? 'tarima' : 'linoleo'; },
  groundDeco: { ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0) },
  room: { W: 25, D: 9, H: 76, paintBack: paintPasilloBack, paintLeft: paintLeftLisa('#d8ccac'), ventanas: [{ u: 272 + 94, v: 16, w: 12, h: 26, montantes: [6] }, { u: 272 + 112, v: 16, w: 12, h: 26, montantes: [6] }] },
  ambiente: { escaparate: { x0: 1, x1: 16, prof: 2.5 } },
  openAt,
  props: pp,
  bounds: { x0: 0, y0: 0, x1: 25, y1: 9 },
  exit: { x0: 7.7, x1: 9.3, y: 8.62, to: 'escuela', tx: 26.5, ty: 4.9, dir: 'S', label: 'Salir al patio' },
  doors: [{ id: 'pasilloGym', x: 0.9, y: 0.4, r: 0.7, to: 'gimnasio', tx: 17.9, ty: 1.9, dir: 'S', label: 'Ir al gimnasio', shop: 'gym' }],
  edges: ['door'],
  points: { door: [8.5, 8.4], entry: [8.5, 7.9], castigado: [20.5, 5.84] },
  lights: [
    { kind: 'ceiling', x: 4.0, y: 4.0, z: 74, color: 0xf0f4ff, r: 140, k: 0.42 }, { kind: 'ceiling', x: 11.0, y: 4.0, z: 74, color: 0xf0f4ff, r: 140, k: 0.42 },
    { kind: 'ceiling', x: 21.0, y: 3.5, z: 74, color: 0xfff4e0, r: 140, k: 0.4 },
    { kind: 'always', x: 4.5, y: 0.6, z: 34, color: 0xffe8c0, r: 30, glow: 0.4 },
    { kind: 'always', x: 8.5, y: 8.9, z: 10, color: 0xff3030, r: 34, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'libroBib2', x: 8.5, y: 1.7, r: 1.1, label: 'Libro olvidado', pri: -0.4, when: libroVisible('libroBib2') },
    { id: 'escTaquillas', x: 3.5, y: 0.6, r: 1.6, label: 'Taquillas' },
    { id: 'escDirector', x: 6.8, y: 2.0, r: 0.8, label: 'Despacho del director' },
    { id: 'escTrofeos', x: 4.5, y: 1.2, r: 0.8, label: 'Vitrina de trofeos' },
    { id: 'escFeria', x: 8.8, y: 0.6, r: 0.8, label: 'Cartel de la Feria' },
    { id: 'escAudio', x: 10.9, y: 0.6, r: 0.8, label: 'Audiovisuales' },
    { id: 'escFuente', x: 12.5, y: 1.0, r: 0.8, label: 'Fuente de agua' },
    { id: 'escTablon', x: 14.4, y: 0.6, r: 0.9, label: 'Tablón de dibujos' },
    { id: 'escFregona', x: 14.5, y: 8.2, r: 0.8, label: 'Cubo del conserje' },
    { id: 'escPizarra', x: 19.5, y: 2.3, r: 1.3, label: 'Pizarra' },
    { id: 'escVentanas', x: 23.8, y: 2.3, r: 1.1, label: 'Ventanas del aula' },
    { id: 'escPupitre', x: 22.5, y: 6.3, r: 1.0, label: 'Pupitres' },
    { id: 'escMesaProfe', x: 19.5, y: 2.3, r: 0.7, label: 'Mesa de la maestra', pri: 0.2 },
  ],
  music: { day: 'post', night: 'post' },
};

// ---------------------------------------------------------------- gimnasio
const gp = [];
const g = (kind, x, y, p = {}) => gp.push({ kind, x, y, ...p });
for (let x = 5; x <= 16; x++) g('gradaGym', x, 0);
g('canasta', 0, 5); g('canasta', 21, 5, { flip: true });
g('colchoneta', 1, 8); g('colchoneta', 2, 8); g('carroBalones', 19, 8); g('balon', 12, 6, { block: false });

export const GIMNASIO = {
  id: 'gimnasio', name: 'Escuela · gimnasio', w: 22, h: 10, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 22, y1: 10 },
  groundAt() { return 'pista'; },
  groundDeco: { ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0) },
  room: { W: 22, D: 10, H: 84, paintBack: paintGymBack, paintLeft: paintLeftLisa('#d8c898'), ventanas: [24, 104, 232, 312].map(u => ({ u, v: 6, w: 32, h: 16, montantes: [8, 16, 24] })) },
  ambiente: { escaparate: false, dia: [0.78, 0.76, 0.74], noche: [0.36, 0.34, 0.38] },
  openAt,
  props: gp,
  bounds: { x0: 0, y0: 0, x1: 22, y1: 10 },
  exit: { x0: 6.7, x1: 8.3, y: 9.62, to: 'escuela', tx: 7.5, ty: 4.9, dir: 'S', label: 'Salir al patio' },
  doors: [{ id: 'gymPasillo', x: 17.9, y: 0.4, r: 0.7, to: 'escuelaPasillo', tx: 0.9, ty: 1.9, dir: 'S', label: 'Ir al pasillo', shop: 'school' }],
  edges: ['door'],
  points: { door: [7.5, 9.4], entry: [7.5, 8.9] },
  lights: [
    // focos del techo: uno parpadea (y de noche, más)
    { kind: 'ceiling', x: 4.0, y: 5.0, z: 82, color: 0xf4f8ff, r: 150, k: 0.4 }, { kind: 'ceiling', x: 11.0, y: 5.0, z: 82, color: 0xf4f8ff, r: 150, k: 0.4 },
    { kind: 'flicker', x: 17.5, y: 5.0, z: 82, color: 0xf4f8ff, r: 150, glow: 0.4, k: 0.5, flicker: 0.45, id: 'gymFlicker' },
    { kind: 'flicker', x: 7.5, y: 8.0, z: 82, color: 0xf4f8ff, r: 110, glow: 0.2, k: 0.3, flicker: 0.15 },
    { kind: 'always', x: 11.6, y: 0.4, z: 70, color: 0xff4030, r: 40, glow: 0.5 },
    { kind: 'always', x: 7.5, y: 9.9, z: 10, color: 0xff3030, r: 34, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'gymMarcador', x: 11.5, y: 1.2, r: 1.6, label: 'Marcador' },
    { id: 'gymBanderines', x: 15.5, y: 1.2, r: 1.0, label: 'Banderines', pri: 0.2 },
    { id: 'gymGradas', x: 7.5, y: 1.4, r: 1.2, label: 'Gradas' },
    { id: 'gymCanasta', x: 1.4, y: 5.6, r: 1.0, label: 'Canasta' },
    { id: 'gymCanasta2', x: 20.6, y: 5.6, r: 1.0, label: 'Canasta' },
    { id: 'gymBalon', x: 12.5, y: 6.6, r: 0.8, label: 'Balón' },
    { id: 'gymColchonetas', x: 2.0, y: 7.9, r: 1.0, label: 'Colchonetas' },
    { id: 'gymCarro', x: 19.5, y: 7.9, r: 0.8, label: 'Carro de balones' },
    { id: 'gymFoco', x: 17.5, y: 4.0, r: 1.2, label: 'Mirar el foco' },
  ],
  music: { day: 'post', night: 'post' },
};
