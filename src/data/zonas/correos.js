// ===== Interior de la oficina de correos de Ashford Falls =====
// Mostrador con ventanillas y rejilla (x 0..7), trastienda de clasificación detrás, apartados de latón y tablón de SE BUSCA.
import { paintPostBack, paintLeftPlain } from '../../art/interiores.js';

const pp = [];
const q = (kind, x, y, p = {}) => pp.push({ kind, x, y, ...p });
// trastienda (y 0..2): casilleros, báscula de paquetes, sacas y carro
q('casilleros', 0, 0, { seed: 1 }); q('casilleros', 1, 0, { seed: 2 }); q('casilleros', 2, 0, { seed: 3 });
q('bascula', 4, 0, { parcel: true }); q('sacas', 5, 0, { seed: 4 }); q('carroCorreo', 6, 1); q('sacas', 0, 2, { seed: 7 });
// mostrador
const VENT = [{ v: 'end' }, { v: 'solid', label: 'IN' }, { v: 'win', n: 1 }, { v: 'scale' }, { v: 'win', n: 2 }, { v: 'stamps', light: 'power' }, { v: 'solid', label: 'OUT' }, { v: 'end' }];
VENT.forEach((p, x) => q('ventanilla', x, 3, { seed: x + 1, ...p }));
[0, 1, 2, 3].forEach(y => q('wally', 8, y, { color: '#7a5232' }));
// zona pública
q('pupitre', 4, 6); q('bascula', 9, 5); q('bench', 11, 6); q('bench', 12, 6); q('bandera', 14, 3);
q('sacas', 13, 8, { seed: 11 }); q('plant', 8, 8); q('trash', 10, 8);

export const POST = {
  id: 'post', name: 'Oficina de correos', w: 15, h: 9, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 15, y1: 9 },
  groundAt(x, y) { if (y <= 2 && x <= 7) return 'tarima'; return 'terrazo'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0),
    decals: [{ k: 'rug', x: 7.5, y: 8.5, w: 0.9, h: 0.45 }],
  },
  room: { W: 15, D: 9, H: 70, paintBack: paintPostBack, paintLeft: paintLeftPlain('#88a888') },
  props: pp,
  bounds: { x0: 0, y0: 0, x1: 15, y1: 9 },
  exit: { x0: 6.7, x1: 8.3, y: 8.62, to: 'street', tx: 69.5, ty: 5.0, dir: 'S', label: 'Salir a la calle' },
  edges: ['door'],
  points: { door: [7.5, 8.4], entry: [7.5, 7.9], del1: [2.5, 2.88], del2: [4.5, 2.88], del3: [3.5, 1.4], del4: [6.4, 2.6] },
  lights: [
    { kind: 'ceiling', x: 3.5, y: 4.5, z: 68, color: 0xfff0d0, r: 150, k: 0.42 }, { kind: 'ceiling', x: 11.0, y: 4.0, z: 68, color: 0xfff0d0, r: 150, k: 0.42 },
    { kind: 'ceiling', x: 7.0, y: 7.5, z: 68, color: 0xfff0d0, r: 140, k: 0.35 },
    { kind: 'bulb', x: 3.5, y: 1.2, z: 58, color: 0xffd090, r: 100 },
    { kind: 'power', x: 5.5, y: 3.9, z: 28, color: 0xfff4d0, r: 36, glow: 0.3 },
    { kind: 'always', x: 2.5, y: 3.6, z: 54, color: 0xffe0a0, r: 26, glow: 0.4 }, { kind: 'always', x: 4.5, y: 3.6, z: 54, color: 0xffe0a0, r: 26, glow: 0.4 },
    { kind: 'always', x: 7.5, y: 8.9, z: 10, color: 0xff3030, r: 34, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'pVentanilla', x: 2.5, y: 4.2, r: 0.9, label: 'Ventanilla 1' },
    { id: 'pVentanilla2', x: 4.5, y: 4.2, r: 0.9, label: 'Ventanilla 2' },
    { id: 'pBasculaCarta', x: 3.5, y: 4.2, r: 0.8, label: 'Báscula de cartas' },
    { id: 'pSellos', x: 5.5, y: 4.2, r: 0.8, label: 'Vitrina de sellos' },
    { id: 'pApartados', x: 10.5, y: 0.6, r: 1.6, label: 'Apartados postales' },
    { id: 'pTablon', x: 13.9, y: 0.6, r: 1.1, label: 'Tablón de anuncios' },
    { id: 'pBuzonPared', x: 14.4, y: 1.6, r: 0.7, label: 'Ranura para cartas' },
    { id: 'pPupitre', x: 4.5, y: 6.9, r: 1.0, label: 'Pupitre de impresos' },
    { id: 'pBascula', x: 9.5, y: 5.9, r: 0.9, label: 'Báscula' },
    { id: 'pBandera', x: 14.5, y: 3.9, r: 0.8, label: 'Bandera' },
    { id: 'pSacas', x: 13.5, y: 7.9, r: 0.8, label: 'Sacas de correo' },
    { id: 'pRotulo', x: 1.0, y: 4.2, r: 0.7, label: 'Rótulo dorado' },
    { id: 'pReloj', x: 6.9, y: 4.2, r: 0.6, label: 'Reloj' },
  ],
  music: { day: 'post', night: 'post' },
};
