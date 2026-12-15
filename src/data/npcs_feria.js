// ===== Gente del Museo y de la explanada de la Feria (hojas de peatón del modelo 2) =====
// Horas absolutas como en npcs.js. El museo abre de 10 a 18 h.
export const NPCS_FERIA = [
  // la guía, en la taquilla del vestíbulo (data/zonas/museo.js)
  { id: 'guia', sheet: 'mujer1', name: 'Guía del museo', scene: 'museo', speed: 0.8, spec: { portraitBg: '#1a2a3a' },
    schedule: [{ from: 10, to: 18, act: 'stand', at: 'guia', dir: 'S', wanderR: 0.4 }, { from: 18, to: 99, act: 'absent' }] },
  // el director, paseando por la sala del cometa y asomándose a la maqueta
  { id: 'ashby', sheet: 'hombre1', name: 'Dr. Ashby', scene: 'museo', speed: 0.7, spec: { portraitBg: '#1a1a2a' },
    schedule: [{ from: 10, to: 18, act: 'wander', pts: ['ash1', 'ash2', 'ash3', 'ash1', 'ash4', 'ash5'], key: 'ashbyWork' }, { from: 18, to: 99, act: 'absent' }] },
  // la voluntaria del Comité, montando casetas en la explanada (data/zonas/feria.js)
  { id: 'voluntaria', sheet: 'mujer2', name: 'Voluntaria de la Feria', scene: 'feria', rain: 'leave', speed: 1.0, spec: { portraitBg: '#2a1a2a' },
    schedule: [{ from: 9, to: 19, act: 'wander', pts: ['op1', 'op2', 'op5', 'op3', 'op4'], key: 'voluntariaWork' }, { from: 19, to: 19.4, act: 'leave', edge: 'edgeL1' }, { from: 19.4, to: 99, act: 'absent' }] },
];
