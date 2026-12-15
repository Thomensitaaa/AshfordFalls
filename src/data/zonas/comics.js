// ===== Interior de Kapow Comics =====
// Estanterías de cara, cajas de números atrasados, vitrina de muñecos, mostrador y el rincón de rol.
import { paintComicsBack, paintLeftPlain } from '../../art/interiores.js';

const kp = [];
const k = (kind, x, y, p = {}) => kp.push({ kind, x, y, ...p });
// pared del fondo: estanterías (el póster de Cosmic Cop queda a la izquierda, en lo alto)
k('estanteCom', 2, 0, { seed: 1, label: 'SUPER', labelBg: '#c8283c' }); k('estanteCom', 3, 0, { seed: 2 }); k('estanteCom', 4, 0, { seed: 3, label: 'TERROR', labelBg: '#5a2a8a' });
k('vitrinaFig', 5, 0, { seed: 4, light: 'power' }); k('vitrinaFig', 9, 0, { seed: 6, light: 'power' });
k('estanteCom', 10, 0, { seed: 7, label: 'CI-FI', labelBg: '#20a080' }); k('estanteCom', 11, 0, { seed: 8 }); k('cajasK', 13, 0, { text: 'NEW' }); k('cajasK', 13, 1, { text: 'LAGO' });
// centro: cajas largas y expositores giratorios
k('cajasCom', 2, 4, { seed: 11, label: 'A-F' }); k('cajasCom', 3, 4, { seed: 12, label: 'G-M' }); k('cajasCom', 4, 4, { seed: 13, label: 'N-Z' });
k('giratorio', 6, 3, { seed: 21 }); k('giratorio', 8, 4, { seed: 22 });
// mostrador (Kip atiende detrás)
k('mostradorK', 10, 4, { v: 'cards', light: 'power' }); k('mostradorK', 11, 4, { v: 'register', light: 'power' }); k('mostradorK', 12, 4, { v: 'burst' }); k('mostradorK', 13, 4, { v: 'end' });
// rincón de rol
k('pizarra', 0, 6); k('silla', 1, 6); k('silla', 2, 6);
k('mesaRol', 1, 7, { part: 'L' }); k('mesaRol', 2, 7, { part: 'R' }); k('silla', 3, 7, { back: true, color: '#3a6ab0' });
k('standee', 5, 7, { block: false }); k('plant', 13, 8);

export const COMICS = {
  id: 'comics', name: 'Kapow Comics', w: 14, h: 9, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 14, y1: 9 },
  groundAt() { return 'linoleo'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0),
    decals: [{ k: 'rug', x: 1.8, y: 7.4, w: 1.7, h: 1.0 }, { k: 'rug', x: 7.0, y: 8.5, w: 0.9, h: 0.45 }],
  },
  room: { W: 14, D: 9, H: 70, paintBack: paintComicsBack, paintLeft: paintLeftPlain('#c8a030') },
  props: kp,
  bounds: { x0: 0, y0: 0, x1: 14, y1: 9 },
  exit: { x0: 6.2, x1: 7.8, y: 8.62, to: 'street', tx: 58.5, ty: 5.0, dir: 'S', label: 'Salir a la calle' },
  edges: ['door'],
  points: { door: [7.0, 8.4], entry: [7.0, 7.9], spikeIn: [11.0, 5.4], kip1: [12.5, 3.85], kip2: [10.4, 3.8], kip3: [10.6, 2.4], kip4: [12.5, 2.0] },
  lights: [
    { kind: 'ceiling', x: 3.5, y: 4.0, z: 68, color: 0xf0f4ff, r: 150, k: 0.4 }, { kind: 'ceiling', x: 9.5, y: 4.0, z: 68, color: 0xf0f4ff, r: 150, k: 0.4 },
    { kind: 'ceiling', x: 6.5, y: 7.5, z: 68, color: 0xf0f4ff, r: 140, k: 0.35 },
    { kind: 'bulb', x: 1.8, y: 7.0, z: 50, color: 0xffc070, r: 90 },
    { kind: 'power', x: 5.5, y: 0.9, z: 34, color: 0xc0e0ff, r: 50, glow: 0.5 }, { kind: 'power', x: 9.5, y: 0.9, z: 34, color: 0xc0e0ff, r: 50, glow: 0.5 },
    { kind: 'power', x: 11.5, y: 4.9, z: 30, color: 0x80ff90, r: 24, glow: 0.3 },
    { kind: 'always', x: 7.0, y: 0.4, z: 56, color: 0xffe0a0, r: 50, glow: 0.3 },
    { kind: 'always', x: 7.0, y: 8.9, z: 10, color: 0xff3030, r: 34, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'kCosmicPoster', x: 1.0, y: 0.6, r: 1.0, label: 'Póster de Cosmic Cop' },
    { id: 'kEstante', x: 3.5, y: 0.9, r: 0.9, label: 'Estantería' },
    { id: 'kEstanteCifi', x: 10.5, y: 0.9, r: 1.0, label: 'Estantería CI-FI' },
    { id: 'kFiguras', x: 5.5, y: 0.9, r: 0.9, label: 'Vitrina de muñecos' },
    { id: 'kFiguras2', x: 9.5, y: 0.9, r: 0.9, label: 'Vitrina de muñecos' },
    { id: 'kLogo', x: 7.0, y: 0.4, r: 0.8, label: 'Letrero de KAPOW!' },
    { id: 'kCajas', x: 2.5, y: 4.9, r: 0.9, label: 'Cajas de números atrasados' },
    { id: 'kCajaRara', x: 4.5, y: 4.9, r: 0.9, label: 'Cajas de números atrasados (N-Z)' },
    { id: 'kGiratorio', x: 6.5, y: 3.9, r: 0.9, label: 'Expositor giratorio' },
    { id: 'kGiratorio2', x: 8.5, y: 4.9, r: 0.9, label: 'Expositor giratorio' },
    { id: 'kCaja', x: 11.5, y: 4.9, r: 0.9, label: 'Caja registradora' },
    { id: 'kCartas', x: 10.5, y: 4.9, r: 0.9, label: 'Vitrina de cromos' },
    { id: 'kMesaRol', x: 2.0, y: 7.9, r: 1.2, label: 'Mesa de rol' },
    { id: 'kPizarra', x: 0.5, y: 6.9, r: 0.9, label: 'Pizarra' },
    { id: 'kNoSeFia', x: 12.8, y: 2.4, r: 0.8, label: 'Cartel de normas' },
    { id: 'kStandee', x: 5.5, y: 7.6, r: 0.8, label: 'Figura de cartón' },
    { id: 'kCajasLago', x: 13.5, y: 2.2, r: 0.9, label: 'Cajas de cartón' },
  ],
  music: { day: 'comics', night: 'comics' },
};
