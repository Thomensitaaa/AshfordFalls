// ===== Dependientes de los interiores de la Calle Mayor centro (cine, cómics, correos) =====
// Hojas nuevas generadas con cast_interiores.py (modelo 2): fenwick, kip, delgado.
export const NPCS_INTERIORES = [
  { id: 'walt', sheet: 'fenwick', name: 'Walt Fenwick', scene: 'cinema', speed: 0.8, spec: { portraitBg: '#3a1018' },
    schedule: [{ from: 0, to: 99, act: 'wander', pts: ['walt1', 'walt2', 'walt2', 'walt3', 'walt4', 'walt5'], key: 'waltWork' }] },
  { id: 'kip', sheet: 'kip', name: 'Kip', scene: 'comics', speed: 1.3, spec: { portraitBg: '#2a1a40' },
    schedule: [{ from: 0, to: 99, act: 'wander', pts: ['kip1', 'kip1', 'kip2', 'kip3', 'kip4'], key: 'kipWork' }] },
  { id: 'delgado', sheet: 'delgado', name: 'Señora Delgado', scene: 'post', speed: 0.9, spec: { portraitBg: '#1a2a3a' },
    schedule: [{ from: 0, to: 99, act: 'wander', pts: ['del1', 'del1', 'del2', 'del3', 'del4'], key: 'delWork' }] },
];
