// ===== Interior de la Biblioteca municipal (Plaza del Condado) =====
// Recepción con la radio (x 0..5), sala de lectura con mesas largas y lámparas verdes (x 5..15),
// hemeroteca con lectores de microfichas (x 17..20) y la puerta del archivo del sótano (cerrada, en el fondo).
import { paintBibBack, paintLeftLisa } from '../../art/plaza_int.js';

const pp = [];
const q = (kind, x, y, p = {}) => pp.push({ kind, x, y, ...p });
// recepción
q('bibMostrador', 1, 6, { v: 'end' }); q('bibMostrador', 2, 6, { v: 'lamp', light: 'power' }); q('bibMostrador', 3, 6, { v: 'stamp' }); q('bibMostrador', 4, 6, { v: 'radio', light: 'power' });
q('fichero', 0, 3, { seed: 3 }); q('fichero', 1, 3, { seed: 5, open: true }); q('carroLibros', 4, 3);
// sala de lectura: mesa larga A (x 6..10, y 4) y mesa B (x 12..15, y 7)
q('mesaLectura', 6, 4, { end: 'L', libros: true, seed: 2 }); q('mesaLectura', 7, 4, { lamp: true, light: 'power' }); q('mesaLectura', 8, 4, { periodico: true });
q('mesaLectura', 9, 4, { lamp: true, light: 'power', libros: true, seed: 5 }); q('mesaLectura', 10, 4, { end: 'R' });
q('sillaBib', 6, 3, { dir: 'S', block: false }); q('sillaBib', 8, 3, { dir: 'S', block: false }); q('sillaBib', 10, 3, { dir: 'S', block: false });
q('sillaBib', 7, 5, { dir: 'N', block: false }); q('sillaBib', 9, 5, { dir: 'N', block: false });
q('mesaLectura', 12, 7, { end: 'L', lamp: true, light: 'power' }); q('mesaLectura', 13, 7, { libros: true, seed: 9 }); q('mesaLectura', 14, 7, { lamp: true, light: 'power' }); q('mesaLectura', 15, 7, { end: 'R', periodico: true });
q('sillaBib', 12, 6, { dir: 'S', block: false }); q('sillaBib', 14, 6, { dir: 'S', block: false });
q('sillaBib', 13, 8, { dir: 'N', block: false }); q('sillaBib', 15, 8, { dir: 'N', block: false });
// hemeroteca (tabique en x = 16, y 0..2)
[0, 1, 2].forEach(y => q('wally', 16, y, { color: '#8a6a48' }));
q('microlector', 17, 2, { seed: 4, light: 'power' }); q('microlector', 18, 2, { seed: 8, light: 'power' });
q('sillaBib', 17, 3, { dir: 'N', block: false }); q('sillaBib', 18, 3, { dir: 'N', block: false });
q('cajonMicro', 19, 5); q('periodiquero', 17, 6); q('globo', 15, 4);
q('plant', 0, 9); q('plant', 19, 9); q('trash', 5, 9);

export const BIBLIOTECA = {
  id: 'biblioteca', name: 'Biblioteca municipal', w: 20, h: 10, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 20, y1: 10 },
  groundAt() { return 'parquet'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.1 : 0),
    decals: [{ k: 'rug', x: 10.5, y: 9.5, w: 0.9, h: 0.45 }],
  },
  room: { W: 20, D: 10, H: 76, paintBack: paintBibBack, paintLeft: paintLeftLisa('#c8bc9c'), ventanas: [{ u: 100, v: 22, w: 24, h: 28, montantes: [12] }] },
  // la cristalera de la fachada deja entrar algo de luz por delante
  ambiente: { escaparate: { x0: 1, x1: 19, prof: 3 } },
  props: pp,
  bounds: { x0: 0, y0: 0, x1: 20, y1: 10 },
  exit: { x0: 9.7, x1: 11.3, y: 9.62, to: 'plaza', tx: 11.5, ty: 4.9, dir: 'S', label: 'Salir a la plaza' },
  edges: ['door'],
  points: {
    door: [10.5, 9.4], entry: [10.5, 8.9],
    bib1: [2.5, 5.3], bib2: [5.4, 2.2], bib3: [11.4, 5.6], bib4: [17.5, 4.6], bib5: [3.4, 5.3],
  },
  lights: [
    { kind: 'ceiling', x: 3.5, y: 4.5, z: 74, color: 0xfff0d0, r: 150, k: 0.4 }, { kind: 'ceiling', x: 9.5, y: 4.5, z: 74, color: 0xfff0d0, r: 150, k: 0.4 },
    { kind: 'ceiling', x: 15.5, y: 5.5, z: 74, color: 0xfff0d0, r: 150, k: 0.38 },
    // lámparas verdes de las mesas, la de recepción y la radio
    { kind: 'power', x: 7.5, y: 4.45, z: 30, color: 0xfff0b0, r: 46, glow: 0.5 }, { kind: 'power', x: 9.5, y: 4.45, z: 30, color: 0xfff0b0, r: 46, glow: 0.5 },
    { kind: 'power', x: 12.5, y: 7.45, z: 30, color: 0xfff0b0, r: 46, glow: 0.5 }, { kind: 'power', x: 14.5, y: 7.45, z: 30, color: 0xfff0b0, r: 46, glow: 0.5 },
    { kind: 'always', x: 2.35, y: 6.5, z: 28, color: 0xfff0b0, r: 50, glow: 0.6, id: 'bibLamp' },
    { kind: 'power', x: 4.5, y: 6.7, z: 26, color: 0xffb050, r: 24, glow: 0.4, id: 'bibRadio' },
    // pantallas de los lectores de microfichas
    { kind: 'power', x: 17.5, y: 2.6, z: 36, color: 0xd8f0d0, r: 40, glow: 0.5 }, { kind: 'power', x: 18.5, y: 2.6, z: 36, color: 0xd8f0d0, r: 40, glow: 0.5 },
    { kind: 'always', x: 11.7, y: 0.4, z: 48, color: 0xffe0a0, r: 26, glow: 0.4 },
    { kind: 'always', x: 10.5, y: 9.9, z: 10, color: 0xff3030, r: 34, glow: 0.3, id: 'exitSign' },
  ],
  interact: [
    { id: 'bibMostrador', x: 2.5, y: 7.1, r: 0.9, label: 'Mostrador' },
    { id: 'bibRadio', x: 4.5, y: 7.1, r: 0.8, label: 'Radio de recepción' },
    { id: 'bibFichero', x: 1.0, y: 4.2, r: 1.0, label: 'Fichero' },
    { id: 'bibCarro', x: 4.5, y: 4.2, r: 0.8, label: 'Carrito de devoluciones' },
    { id: 'bibEstantes', x: 3.0, y: 0.6, r: 1.6, label: 'Estanterías' },
    { id: 'bibVentana', x: 7.0, y: 0.6, r: 0.9, label: 'Ventanal' },
    { id: 'bibEstantes2', x: 9.5, y: 0.6, r: 1.1, label: 'Historia local' },
    { id: 'bibArchivo', x: 11.7, y: 0.6, r: 0.8, label: 'Puerta del archivo' },
    { id: 'bibRetrato', x: 13.3, y: 0.6, r: 0.8, label: 'Retrato' },
    { id: 'bibReloj', x: 15.0, y: 0.6, r: 0.7, label: 'Reloj' },
    { id: 'bibMesa', x: 8.5, y: 5.3, r: 0.9, label: 'Mesa de lectura' },
    { id: 'bibGlobo', x: 15.5, y: 5.2, r: 0.8, label: 'Globo terráqueo' },
    { id: 'bibMicro', x: 17.5, y: 3.3, r: 0.9, label: 'Lector de microfichas' },
    { id: 'bibMicro2', x: 18.5, y: 3.3, r: 0.9, label: 'Lector de microfichas' },
    { id: 'bibCajones', x: 19.5, y: 6.2, r: 0.9, label: 'Microfichas del Courier' },
    { id: 'bibPeriodicos', x: 17.5, y: 7.2, r: 0.9, label: 'Periódicos' },
    { id: 'bibPortada', x: 17.8, y: 0.6, r: 0.8, label: 'Primera plana de 1934' },
    { id: 'bibMapa', x: 19.4, y: 0.6, r: 0.7, label: 'Mapa del pueblo viejo' },
  ],
  music: { day: 'post', night: 'post' },
};
