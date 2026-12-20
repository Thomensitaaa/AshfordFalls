import { NPCS_CALLES } from './npcs_calles.js';
// ===== Personajes: fichas visuales, rutinas y comportamiento =====
// Horas absolutas: 16 = 16:00 del Día 1; 27.5 = 3:30 de la madrugada siguiente.
import { rng, pick } from '../util.js';
import { NPCS_OESTE } from './npcs_oeste.js';
import { NPCS_PLAZA } from './npcs_plaza.js';
import { NPCS_ESCUELA } from './npcs_escuela.js';
import { NPCS_TRASERAS } from './npcs_traseras.js';
import { NPCS_ELM } from './npcs_elm.js';
import { NPCS_INTERIORES } from './npcs_interiores.js';
import { NPCS_FERIA } from './npcs_feria.js';
import { NPCS_ARCADE } from './npcs_arcade.js';
import { NPCS_DINER } from './npcs_diner.js';
import { NPCS_TVSHOP } from './textos_tvshop.js';
import { NPCS_PAWN } from './textos_pawn.js';
import { NPCS_SPILLWAY } from './textos_spillway.js';

export const JASON = {
  id: 'jason', name: 'Jason',
  spec: { skin: '#f1c7a0', hair: '#b98a56', hairStyle: 'messy', top: '#f4f0e6', topStyle: 'stripes', top2: '#2a4a9a', outer: 'vest', outerColor: '#c8283c',
    bottom: '#c2a46a', bottomStyle: 'shorts', socks: '#f4f4f4', sockStripe: '#c8283c', shoes: '#f2f2f2', portraitBg: '#3a1f2d' },
};

export const NPCS = [
  { id: 'ray', sheet: 'ray', name: 'Tío Ray', scene: 'video', speed: 1.3,
    spec: { skin: '#e8b890', hair: '#4a2e1e', hairStyle: 'short', top: '#2f8a6a', bottom: '#2e4a7a', shoes: '#5a3a2a', acc: ['mustache'], beard: '#3a2418', portraitBg: '#1f3a33' },
    schedule: [{ from: 0, to: 99, act: 'wander', pts: ['rayCounter', 'rayCounter', 'rayCounter', 'rayShelf1', 'rayCounter', 'rayShelf2'], key: 'rayWork' }] },
  { id: 'dot', sheet: 'dot', name: 'Dot', scene: 'diner', talkR: 3.0, speed: 1.2,
    spec: { skin: '#f0c8a8', hair: '#c8502a', hairStyle: 'bun', top: '#e88aa8', topStyle: 'dress', outer: 'apron', bottomStyle: 'skirt', legs: '#e8c0a0', shoes: '#f4f4f4', portraitBg: '#3a1f28' },
    schedule: [{ from: 0, to: 23, act: 'wander', pts: ['dotBar2', 'dotBar2', 'dotBar1', 'dotBar3', 'dotBar4'], key: 'dotWork' }, { from: 23, to: 99, act: 'absent' }] }, // delante de la barra del diner
  { id: 'hank', sheet: 'mercer', name: 'Agente Mercer', home: 'edgeR2', rain: null, speed: 1.2,
    spec: { skin: '#d8a07a', hair: '#3a2a1a', hairStyle: 'cap', hatColor: '#1f2a55', top: '#7a9ac8', topStyle: 'uniform', bottom: '#1f2a45', shoes: '#141414', acc: ['mustache'], beard: '#3a2a1a', portraitBg: '#1a2340' },
    schedule: [{ from: 16, to: 24.5, act: 'patrol' }, { from: 24.5, to: 99, act: 'absent' }] },
  { id: 'edna', sheet: 'holloway', name: 'Señora Holloway', rain: 'leave', speed: 0.8,
    spec: { skin: '#f2d2b8', hair: '#dcdcdc', hairStyle: 'bun', top: '#6a8ac0', topStyle: 'dress', outer: 'jacket', outerColor: '#9a6a8a', bottomStyle: 'skirt', legs: '#c8a890', shoes: '#4a3a30', acc: ['glasses'], portraitBg: '#2a2340' },
    schedule: [{ from: 16, to: 18.6, act: 'sit', at: 'benchP2', dir: 'S' }, { from: 18.6, to: 19.2, act: 'leave', edge: 'edgeL2' }, { from: 19.2, to: 99, act: 'absent' }] },
  { id: 'gus', sheet: 'gus', name: 'Gus', scene: 'ferreteria', talkR: 3.0, speed: 1.1,
    spec: { skin: '#c88a60', hair: '#8a8a8a', hairStyle: 'bald', top: '#a83a2a', outer: 'apron', bottom: '#4a4a3a', shoes: '#3a2a1a', acc: ['beard'], beard: '#9a9a9a', portraitBg: '#2f2a1a' },
    schedule: [{ from: 0, to: 19, act: 'stand', at: 'gusIn', dir: 'S', wanderR: 0.4 }, { from: 19, to: 99, act: 'absent' }], // delante del mostrador de la ferretería
    porDia: { 2: [{ from: 0, to: 21, act: 'stand', at: 'gusIn', dir: 'S', wanderR: 0.4 }, { from: 21, to: 99, act: 'absent' }] } }, // los viernes cierra a las nueve
  { id: 'kevin', name: 'Kevin', home: 'arcadeDoor', rain: 'inside', speed: 1.8,
    spec: { skin: '#8a5a3a', hair: '#1a1010', hairStyle: 'curly', top: '#ffe23c', bottom: '#3a5ab0', bottomStyle: 'shorts', socks: '#f4f4f4', sockStripe: '#c8283c', shoes: '#f2f2f2', portraitBg: '#3a3010' },
    porDia: { 2: [], 3: [] }, // Días 2 y 3: va con la pandilla (engine/pandilla.js)
    schedule: [{ from: 16, to: 19.5, act: 'visit', door: 'arcadeDoor', pts: ['arcade1', 'arcade2', 'arcade3'], inMin: 14, outMin: 9 }, { from: 19.5, to: 20, act: 'leave', edge: 'edgeR1', run: true }, { from: 20, to: 99, act: 'absent' }] },
  { id: 'danny', sheet: 'danny', name: 'Danny', home: 'arcadeDoor', rain: 'inside', speed: 1.7,
    spec: { kid: true, skin: '#f0c8a0', hair: '#d8a040', hairStyle: 'short', top: '#28a0e0', topStyle: 'stripes', top2: '#f4f0e6', bottom: '#4a6aa0', shoes: '#e0e0e0', acc: ['glasses'], portraitBg: '#1a2a3a' },
    porDia: { 2: [], 3: [] }, // Días 2 y 3: va con la pandilla (engine/pandilla.js)
    schedule: [{ from: 16, to: 19.5, act: 'visit', door: 'arcadeDoor', pts: ['arcade1', 'arcade2', 'arcade3'], inMin: 12, outMin: 10 }, { from: 19.5, to: 20, act: 'leave', edge: 'edgeR1', run: true }, { from: 20, to: 99, act: 'absent' }] },
  { id: 'carla', name: 'Carla', rain: 'shelter', speed: 1.4,
    spec: { skin: '#d8a880', hair: '#2a1810', hairStyle: 'long', top: '#ff6ab0', outer: 'jacket', outerColor: '#4a6aa0', bottom: '#1a1a24', shoes: '#f2f2f2', acc: ['walkman'], portraitBg: '#3a1a33' },
    porDia: { 2: [], 3: [] }, // Días 2 y 3: va con la pandilla (engine/pandilla.js)
    schedule: [{ from: 16.8, to: 18, act: 'wander', pts: ['dot4', 'benchS', 'arcade3', 'dot3'] }, { from: 18, to: 19.6, act: 'sit', at: 'tableA', dir: 'E' }, { from: 19.6, to: 20.1, act: 'leave', edge: 'edgeL1' }, { from: 20.1, to: 99, act: 'absent' }] },
  { id: 'whit', sheet: 'whitaker', name: 'Señor Whitaker', rain: null, speed: 0.9,
    spec: { skin: '#e0c0a8', hair: '#c8c8c8', hairStyle: 'fedora', hatColor: '#5a4a3a', top: '#d8d0c0', outer: 'coat', outerColor: '#8a7a5a', bottom: '#3a3a3a', shoes: '#2a2020', portraitBg: '#2a2a2a' },
    schedule: [{ from: 20, to: 22.6, act: 'stand', at: 'whit', dir: 'N', spawn: 'edgeR2' }, { from: 22.6, to: 23.2, act: 'leave', edge: 'edgeR2' }, { from: 23.2, to: 99, act: 'absent' }] },
];

// Trabajadores y vecinos fijos de la Calle Mayor centro (hojas del modelo 2)
NPCS.push(
  { id: 'marge', sheet: 'mujer3', name: 'Marge', scene: 'cinema', talkR: 3.0, speed: 1.0, spec: { portraitBg: '#3a1a1a' },
    schedule: [{ from: 0, to: 24, act: 'stand', at: 'margeIn', dir: 'S', wanderR: 0.6 }, { from: 24, to: 99, act: 'absent' }] }, // delante del mostrador del Rialto
  { id: 'spike', sheet: 'hombre7', name: 'Spike', scene: 'comics', talkR: 3.0, speed: 1.1, spec: { portraitBg: '#1a2a3a' },
    schedule: [{ from: 0, to: 20, act: 'stand', at: 'spikeIn', dir: 'S', wanderR: 0.5 }, { from: 20, to: 99, act: 'absent' }] }, // delante del mostrador de Kapow Comics
  { id: 'pratt', sheet: 'mujer4', name: 'Señora Pratt', home: 'postDoor', rain: 'inside', speed: 0.9, spec: { portraitBg: '#2a2a3a' },
    schedule: [{ from: 0, to: 17, act: 'stand', at: 'postSpot', dir: 'S', wanderR: 1.0 }, { from: 17, to: 17.5, act: 'inside', door: 'postDoor' }, { from: 17.5, to: 18, act: 'leave', edge: 'edgeR1' }, { from: 18, to: 99, act: 'absent' }] },
  { id: 'lou', sheet: 'gordo2', name: 'Lou', scene: 'arcade', talkR: 3.0, speed: 0.9, spec: { portraitBg: '#1a1030' },
    schedule: [{ from: 0, to: 22, act: 'stand', at: 'louIn', dir: 'S', wanderR: 0.6 }, { from: 22, to: 99, act: 'absent' }] }, // delante del mostrador de premios del arcade
  { id: 'bud', sheet: 'hombre6', name: 'Bud', rain: 'shelter', speed: 0.8, spec: { portraitBg: '#1a2a1a' },
    schedule: [{ from: 0, to: 20.5, act: 'wander', pts: ['sweep1', 'sweep2', 'sweep3', 'sweep4'], key: 'budWork' }, { from: 20.5, to: 21, act: 'leave', edge: 'edgeL2' }, { from: 21, to: 99, act: 'absent' }] },
  { id: 'kowalski', sheet: 'abuela', name: 'Señora Kowalski', rain: 'leave', speed: 0.7, spec: { portraitBg: '#2a1a2a' },
    schedule: [{ from: 16, to: 19, act: 'sit', at: 'benchS2', dir: 'S' }, { from: 19, to: 19.6, act: 'leave', edge: 'edgeR2' }, { from: 19.6, to: 99, act: 'absent' }] },
  { id: 'lucy', sheet: 'nina3', name: 'Lucy', rain: 'leave', speed: 1.6, spec: { kid: true, portraitBg: '#2a2a10' },
    schedule: [{ from: 16, to: 19, act: 'wander', pts: ['kids1', 'kids2', 'kids3'], key: 'kidsPlay' }, { from: 19, to: 19.5, act: 'leave', edge: 'edgeR1', run: true }, { from: 19.5, to: 99, act: 'absent' }] },
  { id: 'tommy', sheet: 'nino3', name: 'Tommy', rain: 'leave', speed: 1.7, spec: { kid: true, portraitBg: '#10202a' }, porDia: { 2: [] }, // Día 2: en la cama, sin despertar
    schedule: [{ from: 16, to: 19, act: 'wander', pts: ['kids2', 'kids3', 'kids1'], key: 'kidsPlay2' }, { from: 19, to: 19.5, act: 'leave', edge: 'edgeR1', run: true }, { from: 19.5, to: 99, act: 'absent' }] },
);

NPCS.push(...NPCS_INTERIORES); // dependientes de cine, cómics y correos

// Peatones: hoja + nombres que le pegan
export const PEDS = [
  ['hombre1', ['Señor Jackson', 'Vecino']], ['hombre2', ['Señor Brennan', 'Contable']], ['hombre3', ['Señor Ortiz', 'Jubilado']],
  ['hombre4', ['Señor Novak', 'Vendedor']], ['hombre5', ['Estudiante', 'Repartidor']], ['gordo1', ['Camionero', 'Señor Hoyt']],
  ['mujer1', ['Señorita Lane', 'Vecina']], ['mujer2', ['Señora Ortiz', 'Enfermera']], ['mujer5', ['Estudiante', 'Vecina']],
  ['mujer6', ['Señora Reyes', 'Vecina']], ['gorda1', ['Señora Bishop', 'Vecina']], ['abuelo2', ['Abuelo Hendricks', 'Jubilado']],
  ['nina1', ['Niña']], ['nina2', ['Niña']], ['nino1', ['Niño']], ['nino2', ['Niño']], ['nino4', ['Niño']],
];
NPCS.push(...NPCS_OESTE);
NPCS.push(...NPCS_CALLES); // vecinos fijos de la Calle Mayor centro y del Arco
NPCS.push(...NPCS_PLAZA); // Plaza del Condado
NPCS.push(...NPCS_ESCUELA); // Escuela
NPCS.push(...NPCS_TRASERAS); // callejón
NPCS.push(...NPCS_ELM);
NPCS.push(...NPCS_FERIA); // museo y explanada de la Feria
NPCS.push(...NPCS_ARCADE); // Kevin y Danny dentro del Galaxy Arcade
NPCS.push(...NPCS_DINER); // Earl y Vern dentro de Dot's Diner
NPCS.push(...NPCS_TVSHOP); // Ace dentro de ACE TV & Radio
NPCS.push(...NPCS_PAWN); // Mort dentro de Pawn & Loan
NPCS.push(...NPCS_SPILLWAY); // Roz y Clem dentro de The Spillway
export const NPC_SHEETS = [...new Set([...NPCS.map(n => n.sheet).filter(Boolean), ...PEDS.map(p => p[0])])];

// Generador de peatones con ropa de la época
const SKINS = ['#f2d0b0', '#e8b890', '#c88a60', '#8a5a3a', '#f0c8a0', '#d8a07a', '#6a4028'];
const HAIRS = ['#2a1810', '#4a2e1e', '#b98a56', '#d8a040', '#1a1010', '#8a3a1a', '#9a9a9a'];
const TOPS = ['#e8792b', '#28a0e0', '#7a3ad8', '#2f8a6a', '#e0c040', '#c8283c', '#f4f0e6', '#ff6ab0', '#3a3a4a'];
const BOTS = ['#2e4a7a', '#4a6aa0', '#3a3a3a', '#8a7050', '#1a1a24', '#c2a46a'];
export function pedSpec(seed) {
  const r = rng(seed);
  const female = r() < 0.5, old = r() < 0.25;
  return {
    skin: pick(SKINS, r), hair: old ? '#c8c8c8' : pick(HAIRS, r),
    hairStyle: female ? pick(['long', 'pony', 'curly', 'bun'], r) : pick(['short', 'short', 'curly', 'bald', 'messy'], r),
    top: pick(TOPS, r), topStyle: r() < 0.3 ? 'stripes' : female && r() < 0.3 ? 'dress' : 'tee', top2: pick(TOPS, r),
    outer: r() < 0.3 ? 'jacket' : null, outerColor: pick(['#4a6aa0', '#3a3a4a', '#8a5a3a', '#c8283c'], r),
    bottom: pick(BOTS, r), bottomStyle: r() < 0.2 ? 'shorts' : 'pants', shoes: pick(['#f2f2f2', '#3a2a1a', '#141414'], r),
    acc: [r() < 0.2 ? 'glasses' : null, r() < 0.12 ? 'walkman' : null, !female && r() < 0.2 ? 'mustache' : null].filter(Boolean),
    legs: SKINS[0],
  };
}
