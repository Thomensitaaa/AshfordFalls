// ===== Vecinos de la Plaza del Condado (reutilizan hojas de peatón del modelo 2) =====
// Horas absolutas como en npcs.js.
export const NPCS_PLAZA = [
  // dentro de la biblioteca (data/zonas/biblioteca.js), de 9 a 20 h
  { id: 'bibliotecaria', sheet: 'mujer5', name: 'Bibliotecaria', scene: 'biblioteca', speed: 0.8, spec: { portraitBg: '#2a1a14' },
    schedule: [{ from: 9, to: 20, act: 'wander', pts: ['bib1', 'bib1', 'bib5', 'bib1', 'bib2', 'bib3', 'bib4'], key: 'bibWork' }, { from: 20, to: 99, act: 'absent' }] },
  // de guardia en la Oficina del Sheriff (data/zonas/comisaria.js), a todas horas
  { id: 'ayudante', sheet: 'hombre5', name: 'Ayudante', scene: 'comisaria', speed: 1.0, spec: { portraitBg: '#14203a' },
    schedule: [{ from: 0, to: 99, act: 'wander', pts: ['dep2', 'dep1', 'dep2', 'dep4', 'dep3', 'dep5'], key: 'deputyWork' }] },
  // dentro del juzgado (data/zonas/juzgado.js), de 9 a 17 h
  { id: 'guardia', sheet: 'hombre4', name: 'Guardia del juzgado', scene: 'juzgado', speed: 0.8, spec: { portraitBg: '#1a1a2a' },
    schedule: [{ from: 9, to: 17, act: 'stand', at: 'guard', dir: 'S', wanderR: 0.5 }, { from: 17, to: 99, act: 'absent' }] },
  { id: 'secretaria', sheet: 'mujer6', name: 'Secretaria del Registro', scene: 'juzgado', speed: 0.8, spec: { portraitBg: '#2a1a2a' },
    schedule: [{ from: 9, to: 17, act: 'wander', pts: ['clerk', 'clerk', 'clerk2'], key: 'clerkWork' }, { from: 17, to: 99, act: 'absent' }] },
  { id: 'fitch', sheet: 'abuelo2', name: 'Señor Fitch', scene: 'plaza', rain: 'leave', speed: 0.6, spec: { portraitBg: '#2a2a1a' },
    schedule: [{ from: 0, to: 19.5, act: 'sit', at: 'fitchSeat', dir: 'S' }, { from: 19.5, to: 20, act: 'leave', edge: 'edgeS' }, { from: 20, to: 99, act: 'absent' }] },
];
