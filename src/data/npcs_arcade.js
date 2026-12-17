// ===== Kevin y Danny dentro del Galaxy Arcade (16-19.30 h) =====
// Son los mismos de la calle: hablan con TALK.kevin y usan sus hojas. Fuera de esa franja no están.
export const NPCS_ARCADE = [
  { id: 'kevinArc', sheet: 'kevin', name: 'Kevin', scene: 'arcade', speed: 1.4, spec: { portraitBg: '#3a2010' },
    porDia: { 2: [], 3: [] }, schedule: [{ from: 16, to: 19.5, act: 'stand', at: 'kevArc', dir: 'N' }, { from: 19.5, to: 99, act: 'absent' }] },
  { id: 'dannyArc', sheet: 'danny', name: 'Danny', scene: 'arcade', speed: 1.2, spec: { portraitBg: '#1a2a3a' },
    porDia: { 2: [], 3: [] }, schedule: [{ from: 16, to: 19.5, act: 'wander', pts: ['danArc', 'danArc', 'danArc2', 'danArc3'], key: 'dannyArc' }, { from: 19.5, to: 99, act: 'absent' }] },
];
