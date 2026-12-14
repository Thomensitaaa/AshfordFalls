// ===== Casa de Jason: el sótano =====
// Escalera de tablas que baja desde la cocina, calentador, lavadora, estantería de trastos, banco de trabajo
// con la caja de herramientas, la bici vieja de mamá… y una grieta que rezuma agua que huele a lago.
import { paintSotanoBack, paintLeftCasa } from '../../art/casa_jason.js';
import { primeraVez } from './casa_salon.js';

const op = [];
const s = (kind, x, y, o = {}) => op.push({ kind, x, y, ...o });
s('cjEscalera', 2, -1, { style: 'sotano', block: false }); [0, 1, 2].forEach(x => s('cjBloque', x, 0));
s('cjVentana', 6, -1, { a0: 0.05, w: 1.4, z0: 52, h: 14, view: 'sotano', estilo: 'none', trim: '#8a8478', seed: 15, light: 'day', block: false });
s('cjCalentador', 4, 0, { light: 'power' }); s('cjLavadora', 5, 0); s('cjEstanteMetal', 6, 0);
s('cjCubo', 8, 0, { frames: 8, fps: 5 });
s('cjBanco', 10, 0, { part: 'L' }); s('cjBanco', 11, 0, { part: 'R', light: 'interior' });
s('cjTrastos', 13, 0); s('cjBiciVieja', 12, 2); s('cjBloque', 13, 2);
s('cjCajas', 13, 4, { text: 'RAY|NO!' }); s('cjBombilla', 7, 3, { light: 'interior', block: false });

const BIENVENIDA = primeraVez('sotano', 'El sótano. Huele a humedad, a gasolina vieja y… a lago. Como cuando abres el bañador al volver de la playa. Pero peor.');

export const CASA_SOTANO = {
  id: 'casaSotano', name: 'Casa · sótano', w: 14, h: 8, outdoor: false,
  ext: { x0: 0, y0: 0, x1: 14, y1: 8 },
  groundAt() { return 'cementoCasa'; },
  groundDeco: {
    ao: (fx, fy) => Math.max(fx < 0.4 ? (0.4 - fx) * 1.1 : 0, fy < 0.4 ? (0.4 - fy) * 1.2 : 0),
    decals: [{ k: 'stain', x: 8.5, y: 1.4, r: 0.9 }, { k: 'stain', x: 9.4, y: 2.6, r: 0.5 }, { k: 'stain', x: 4.6, y: 1.3, r: 0.4 }, { k: 'drain', x: 7.5, y: 5.0 }],
  },
  room: { W: 14, D: 8, H: 70, paintBack: paintSotanoBack, paintLeft: paintLeftCasa('#8a8a84') },
  props: op,
  bounds: { x0: 0, y0: 0, x1: 14, y1: 8 },
  doors: [{ id: 'casaSubirCocina', x: 3.4, y: 0.6, r: 0.7, to: 'casaSalon', tx: 11.6, ty: 1.4, dir: 'S', label: 'Subir a la cocina' }],
  edges: [],
  points: { entry: [3.4, 1.2] },
  // el sótano siempre está en penumbra: manda la bombilla
  ambAt: (dayF, on) => { const a = [0.34 + dayF * 0.08, 0.35 + dayF * 0.08, 0.42 + dayF * 0.06]; return on ? a : a.map(v => v * 0.4); },
  tick: (g, dt) => {
    BIENVENIDA(g);
    // goteo: de vez en cuando se oye caer una gota en el cubo
    g._casaGota = (g._casaGota || 0) - dt;
    if (g._casaGota <= 0) { g._casaGota = 1.6; if (g.audio && g.audio.ready) g.audio.play('gota', { vol: 0.04 }); }
  },
  lights: [
    { kind: 'interior', x: 7.5, y: 3.5, z: 52, color: 0xffd890, r: 160, glow: 1, k: 0.8, flicker: 0.12, id: 'sotanoBombilla' },
    { kind: 'interior', x: 11.3, y: 0.9, z: 32, color: 0xfff0c0, r: 80, glow: 0.6 },
    { kind: 'power', x: 4.5, y: 1.0, z: 6, color: 0x4a8aff, r: 26, glow: 0.6, flicker: 0.3 },
    { kind: 'day', x: 6.7, y: 0.5, z: 56, color: 0xd8e8ff, r: 70, glow: 0.4, k: 0.5 },
    { kind: 'always', x: 8.5, y: 0.6, z: 20, color: 0x40a080, r: 30, k: 0.3 },
  ],
  interact: [
    { id: 'coCalentador', x: 4.5, y: 0.9, r: 0.7, label: 'Calentador' },
    { id: 'coLavadora', x: 5.5, y: 0.9, r: 0.6, label: 'Lavadora' },
    { id: 'coEstante', x: 6.5, y: 0.9, r: 0.7, label: 'Estantería de trastos' },
    { id: 'coGrieta', x: 8.5, y: 0.4, r: 0.6, label: 'Grieta húmeda' },
    { id: 'coCubo', x: 8.5, y: 1.2, r: 0.7, label: 'Cubo' },
    { id: 'coHerramientas', x: 10.5, y: 0.9, r: 0.7, label: 'Caja de herramientas' },
    { id: 'coBanco', x: 11.5, y: 0.9, r: 0.7, label: 'Banco de trabajo' },
    { id: 'coBici', x: 12.5, y: 2.9, r: 0.9, label: 'Bici vieja' },
    { id: 'coTrastos', x: 13.5, y: 1.0, r: 0.7, label: 'Algo tapado con una sábana' },
    { id: 'coCajaRay', x: 13.5, y: 4.7, r: 0.8, label: 'Caja «RAY»' },
    { id: 'coFusibles', x: 4.0, y: 0.3, r: 0.4, label: 'Cuadro de fusibles' },
    { id: 'coCalendario', x: 13.8, y: 0.3, r: 0.4, label: 'Calendario viejo' },
  ],
  music: { day: 'casaNoche', night: 'casaNoche' },
};
