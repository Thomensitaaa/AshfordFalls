// ===== Casa de Jason: su habitación (arriba) =====
// Cama con edredón espacial, mesilla con el radiodespertador que siempre marca las 3:33, armario, pósters
// inventados, ventana a la calle, escritorio con la consola PULSAR, estantería, puf y cajas sin abrir.
import { paintJasonBack, paintLeftCasa } from '../../art/casa_jason.js';
import { ambCasa, primeraVez } from './casa_salon.js';

const jp = [];
const j = (kind, x, y, o = {}) => jp.push({ kind, x, y, ...o });
j('cjVentana', 5, -1, { a0: 0.15, w: 1.6, z0: 24, h: 28, view: 'calle', estilo: 'persiana', seed: 9, light: 'day', block: false });
j('cjCama', 0, 0); j('cjBloque', 1, 0); j('cjBloque', 0, 1); j('cjBloque', 1, 1);
j('cjMesitaNoche', 2, 0, { v: 'jason', light: 'power' }); j('cjArmario', 3, 0, { v: 'jason' });
j('cjEscritorio', 8, 0, { part: 'L', light: 'power' }); j('cjEscritorio', 9, 0, { part: 'R', light: 'night' });
j('cjSillaEsc', 7, 1, { front: true }); j('cjEstanteJ', 10, 0, { light: 'power' });
j('cjCajas', 11, 0, { text: 'JAS|2/5' }); j('cjCajas', 11, 1, { n: 1, text: 'COM' });
j('cjPuf', 6, 3); j('cjRopa', 4, 2, { block: false }); j('cjCajas', 10, 4, { text: 'JAS|3/5', open: true });

export const CASA_JASON = {
  id: 'casaJason', name: 'Casa · tu cuarto', w: 12, h: 8, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 12, y1: 8 },
  groundAt() { return 'moquetaAzul'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0),
    decals: [{ k: 'rug', x: 6.5, y: 4.2, w: 1.6, h: 0.9 }],
  },
  room: { W: 12, D: 8, H: 70, paintBack: paintJasonBack, paintLeft: paintLeftCasa('#5a7aa8') },
  props: jp,
  bounds: { x0: 0, y0: 0, x1: 12, y1: 8 },
  exit: { x0: 5.2, x1: 6.8, y: 7.62, to: 'casaPasillo', tx: 3.75, ty: 1.25, dir: 'S', label: 'Salir al pasillo' },
  edges: [],
  points: { entry: [6.0, 7.0] },
  ambAt: ambCasa([0.9, 0.9, 0.92], [0.34, 0.34, 0.52]),
  tick: primeraVez('jason', 'Mi cuarto. Una semana aquí y todavía tengo tres cajas sin abrir. Es una estrategia: si no las abro, no nos hemos mudado.'),
  lights: [
    { kind: 'day', x: 5.9, y: 1.2, z: 0, color: 0xfff2d8, r: 120, k: 0.45 },
    { kind: 'night', x: 5.9, y: 0.6, z: 40, color: 0xffb060, r: 40, glow: 0.4 },          // la farola de la calle por la ventana
    { kind: 'night', x: 9.3, y: 0.8, z: 32, color: 0xfff0c0, r: 90, glow: 0.7 },          // flexo
    { kind: 'power', x: 8.4, y: 0.9, z: 22, color: 0x8090ff, r: 50, glow: 0.5, flicker: 0.2 }, // tele portátil
    { kind: 'power', x: 2.4, y: 0.9, z: 16, color: 0xff3020, r: 22, glow: 0.4 },          // radiodespertador
    { kind: 'power', x: 10.3, y: 0.9, z: 36, color: 0xff3cac, r: 40, glow: 0.5 },         // lámpara de lava
  ],
  interact: [
    { id: 'crCamaJ', x: 1.0, y: 2.2, r: 1.0, label: 'Cama' },
    { id: 'crDiario', x: 1.9, y: 2.3, r: 0.5, label: 'Debajo del colchón' },
    { id: 'crRadio', x: 2.4, y: 0.9, r: 0.6, label: 'Radiodespertador' },
    { id: 'crWalkman', x: 2.7, y: 1.3, r: 0.5, label: 'Walkman y cintas' },
    { id: 'crArmarioJ', x: 3.5, y: 0.9, r: 0.7, label: 'Armario' },
    { id: 'crPosters', x: 3.6, y: 0.3, r: 0.6, label: 'Pósters' },
    { id: 'crVentanaJ', x: 5.9, y: 0.6, r: 0.8, label: 'Ventana a la calle' },
    { id: 'crCorcho', x: 7.9, y: 0.5, r: 0.6, label: 'Tablón de corcho' },
    { id: 'crConsola', x: 8.4, y: 1.2, r: 0.6, label: 'Consola PULSAR' },
    { id: 'crEscritorioJ', x: 9.5, y: 0.9, r: 0.7, label: 'Escritorio' },
    { id: 'crEstante', x: 10.5, y: 0.9, r: 0.7, label: 'Estantería' },
    { id: 'crCajasJ', x: 11.5, y: 1.8, r: 0.8, label: 'Cajas sin abrir' },
    { id: 'crPufJ', x: 6.5, y: 3.7, r: 0.8, label: 'Puf' },
    { id: 'crRopaJ', x: 4.5, y: 2.6, r: 0.7, label: 'Montón de ropa' },
    { id: 'crCajaAbierta', x: 10.5, y: 4.7, r: 0.8, label: 'Caja a medio abrir' },
  ],
  music: { day: 'casa', night: 'casaNoche' },
};
