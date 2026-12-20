// ===== Vecinos fijos de la Calle Mayor centro (Rewind Video) y de la calle del Arco =====
// Reutilizan hojas de peatón. Horas absolutas como en npcs.js. Textos en data/textos_calles.js.
export const NPCS_CALLES = [
  // Calle Mayor centro
  { id: 'lindqvist', sheet: 'hombre1', name: 'Señor Lindqvist', scene: 'street', rain: 'shelter', speed: 0.8, spec: { portraitBg: '#2a1430' },
    schedule: [{ from: 10, to: 19, act: 'wander', pts: ['videoEscaparate', 'videoEscaparate', 'videoEscaparate2'], key: 'lindqVideo' },
      { from: 19, to: 19.5, act: 'leave', edge: 'edgeL1' }, { from: 19.5, to: 99, act: 'absent' }] },
  { id: 'tasha', sheet: 'mujer6', name: 'Tasha', scene: 'street', rain: 'leave', speed: 1.0, spec: { portraitBg: '#301428', acc: ['walkman'] },
    schedule: [{ from: 15, to: 21, act: 'sit', at: 'benchP3', dir: 'S' }, { from: 21, to: 21.5, act: 'leave', edge: 'edgeR2' }, { from: 21.5, to: 99, act: 'absent' }] },
  { id: 'dunphy', sheet: 'hombre2', name: 'Señor Dunphy', scene: 'street', rain: 'leave', speed: 0.7, spec: { portraitBg: '#1a2430' },
    schedule: [{ from: 8, to: 13, act: 'sit', at: 'benchP1', dir: 'S' }, { from: 13, to: 13.5, act: 'leave', edge: 'edgeL2' }, { from: 13.5, to: 99, act: 'absent' }] },
  // Calle Mayor este (el Arco)
  { id: 'nell', sheet: 'mujer4', name: 'Nell', scene: 'mayorEste', rain: 'shelter', speed: 0.8, spec: { portraitBg: '#14243a' },
    schedule: [{ from: 11, to: 18, act: 'stand', at: 'nellTv', dir: 'N', wanderR: 0.6 }, { from: 18, to: 18.5, act: 'leave', edge: 'edgeL1' }, { from: 18.5, to: 99, act: 'absent' }] },
  { id: 'lyle', sheet: 'gordo1', name: 'Lyle', scene: 'mayorEste', rain: 'shelter', speed: 0.6, spec: { portraitBg: '#2a2414' },
    schedule: [{ from: 9, to: 20, act: 'sit', at: 'lyleBanco', dir: 'S' }, { from: 20, to: 20.6, act: 'leave', edge: 'edgeR1' }, { from: 20.6, to: 99, act: 'absent' }] },
  { id: 'deke', sheet: 'hombre3', name: 'Deke', scene: 'mayorEste', rain: 'shelter', speed: 0.9, spec: { portraitBg: '#0a1a24' },
    schedule: [{ from: 17, to: 25, act: 'wander', pts: ['dekeFuma', 'dekeFuma', 'dekeFuma2'], key: 'dekeFuma' }, { from: 25, to: 25.4, act: 'leave', edge: 'edgeR2' }, { from: 25.4, to: 99, act: 'absent' }] },
];
