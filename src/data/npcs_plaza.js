// ===== Vecinos de la Plaza del Condado (reutilizan hojas de peatón del modelo 2) =====
// Horas absolutas como en npcs.js.
export const NPCS_PLAZA = [
  { id: 'bibliotecaria', sheet: 'mujer5', name: 'Bibliotecaria', scene: 'plaza', home: 'libraryDoor', rain: 'inside', speed: 0.8, spec: { portraitBg: '#2a1a14' },
    schedule: [{ from: 9, to: 20, act: 'wander', pts: ['bibSpot', 'bibSpot', 'bibSpot2', 'bibSpot3'], door: 'libraryDoor', insideChance: 0.45, key: 'bibWork' },
      { from: 20, to: 20.4, act: 'inside', door: 'libraryDoor' }, { from: 20.4, to: 20.8, act: 'leave', edge: 'edgeS' }, { from: 20.8, to: 99, act: 'absent' }] },
  { id: 'ayudante', sheet: 'hombre5', name: 'Ayudante', scene: 'plaza', home: 'sheriffDoor', rain: 'inside', speed: 1.0, spec: { portraitBg: '#14203a' },
    schedule: [{ from: 0, to: 99, act: 'wander', pts: ['deputySpot', 'deputySpot', 'deputySpot2'], door: 'sheriffDoor', insideChance: 0.35, key: 'deputyWork' }] },
  { id: 'fitch', sheet: 'abuelo2', name: 'Señor Fitch', scene: 'plaza', rain: 'leave', speed: 0.6, spec: { portraitBg: '#2a2a1a' },
    schedule: [{ from: 0, to: 19.5, act: 'sit', at: 'fitchSeat', dir: 'S' }, { from: 19.5, to: 20, act: 'leave', edge: 'edgeS' }, { from: 20, to: 99, act: 'absent' }] },
];
