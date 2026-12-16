// ===== Casa de los Briggs (Elm baja nº 45): el cuarto de Tommy =====
// Solo se entra el Día 2 por la noche (tramo 3), cuando la señora Briggs pide a la pandilla que se quede con Tommy.
// Tommy duerme boca arriba con los ojos medio abiertos. La radio de la mesilla va enchufada a un alargador que
// llega al enchufe del fondo, al otro lado del cuarto: ahí se corta la Estática (engine/estatica.js).
import { paintTommyBack } from '../../art/briggs.js';
import { paintLeftCasa } from '../../art/casa_jason.js';
import { ambCasa } from './casa_salon.js';

const tp = [];
const t = (kind, x, y, o = {}) => tp.push({ kind, x, y, ...o });
t('cjVentana', 4, -1, { a0: 0.1, w: 1.6, z0: 24, h: 26, view: 'calle', estilo: 'cortina', color: '#3a6aa8', seed: 21, light: 'day', block: false });
t('tbCama', 0, 1); t('cjBloque', 1, 1); t('cjBloque', 0, 2); t('cjBloque', 1, 2);
t('tbRadio', 2, 1, { light: 'power' });
for (const x of [3, 4, 5, 6, 7]) t('tbCable', x, 0, { block: false, fin: x === 7 });
t('tbEnchufe', 7, -1, { block: false });
t('tbComoda', 5, 0); t('cjArmario', 9, 0, { v: 'tommy' });

export const CASA_BRIGGS = {
  id: 'casaBriggs', name: 'Casa de los Briggs · cuarto de Tommy', w: 10, h: 7, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 10, y1: 7 },
  groundAt() { return 'tarimaCasa'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0),
    decals: [{ k: 'rug', x: 4.6, y: 4.0, w: 1.8, h: 0.9 }],
  },
  room: { W: 10, D: 7, H: 64, paintBack: paintTommyBack, paintLeft: paintLeftCasa('#c8d8e8') },
  props: tp,
  bounds: { x0: 0, y0: 0, x1: 10, y1: 7 },
  exit: { x0: 4.2, x1: 5.8, y: 6.62, to: 'elmBaja', tx: 25.6, ty: 5.2, dir: 'S', label: 'Salir a Elm baja' },
  edges: [],
  points: { entry: [5.0, 6.0], radio: [2.5, 1.6], enchufe: [7.5, 0.6] },
  ambAt: ambCasa([0.9, 0.9, 0.92], [0.3, 0.3, 0.46]),
  lights: [
    { kind: 'night', x: 4.8, y: 0.6, z: 40, color: 0xffb060, r: 40, glow: 0.4 },              // farola de la calle por la ventana
    { kind: 'night', x: 8.4, y: 0.4, z: 8, color: 0xfff0a0, r: 34, glow: 0.5 },               // lucecita quitamiedos junto al enchufe
    { kind: 'power', x: 2.5, y: 1.3, z: 16, color: 0x7affa0, r: 26, glow: 0.4, id: 'radioTommy' },
  ],
  interact: [
    { id: 'tbTommy', x: 1.0, y: 2.0, r: 1.3, label: 'Tommy' },
    { id: 'tbRadio', x: 2.5, y: 1.6, r: 0.8, label: 'Radio' },
    { id: 'tbEnchufe', x: 7.5, y: 0.6, r: 0.9, label: 'Enchufe del alargador', pri: -0.2 },
    { id: 'tbComoda', x: 5.5, y: 1.0, r: 0.8, label: 'Cómoda' },
    { id: 'tbVentana', x: 4.5, y: 0.5, r: 0.6, label: 'Ventana' },
    { id: 'tbDibujo', x: 6.8, y: 0.4, r: 0.6, label: 'Dibujo de Tommy' },
    { id: 'tbArmario', x: 9.5, y: 0.9, r: 0.7, label: 'Armario' },
  ],
  music: { day: 'casaNoche', night: 'casaNoche' },
};
