// ===== Gente de la escuela (hojas de peatón del modelo 2) =====
// Horas absolutas como en npcs.js. Día 1 empieza a las 16:00: las clases ya han acabado.
export const NPCS_ESCUELA = [
  { id: 'conserje', sheet: 'hombre3', name: 'Conserje', scene: 'escuela', home: 'schoolDoor', rain: 'inside', speed: 0.8, spec: { portraitBg: '#1a2a24' },
    schedule: [{ from: 7, to: 21, act: 'wander', pts: ['conserje1', 'conserje2', 'conserje3', 'conserje4'], door: 'schoolDoor', insideChance: 0.3, key: 'conserjeWork' },
      { from: 21, to: 21.4, act: 'inside', door: 'gymDoor' }, { from: 21.4, to: 21.8, act: 'leave', edge: 'edgeS' }, { from: 21.8, to: 99, act: 'absent' }] },
  { id: 'coach', sheet: 'gordo1', name: 'Entrenador Boyle', scene: 'escuela', rain: 'leave', speed: 1.0, spec: { portraitBg: '#2a1a10' },
    schedule: [{ from: 15, to: 18.5, act: 'stand', at: 'coachSpot', dir: 'E', wanderR: 0.8 }, { from: 18.5, to: 19, act: 'leave', edge: 'edgeS' }, { from: 19, to: 99, act: 'absent' }] },
  { id: 'petey', sheet: 'nino1', name: 'Petey', scene: 'escuela', rain: 'leave', speed: 1.6, spec: { kid: true, portraitBg: '#10202a' },
    schedule: [{ from: 15, to: 18.5, act: 'stand', at: 'batter', dir: 'N', wanderR: 0.4 }, { from: 18.5, to: 19, act: 'leave', edge: 'edgeS', run: true }, { from: 19, to: 99, act: 'absent' }] },
  { id: 'ruthie', sheet: 'nina1', name: 'Ruthie', scene: 'escuela', rain: 'leave', speed: 1.6, spec: { kid: true, portraitBg: '#2a1020' },
    schedule: [{ from: 15, to: 18.5, act: 'wander', pts: ['fielder', 'fielder2'], key: 'ruthiePlay' }, { from: 18.5, to: 19, act: 'leave', edge: 'edgeS', run: true }, { from: 19, to: 99, act: 'absent' }] },
  // castigado en el aula 4 hasta las cinco, copiando frases (data/zonas/escuela_int.js)
  { id: 'castigado', sheet: 'nino2', name: 'Chico castigado', scene: 'escuelaPasillo', speed: 1.2, spec: { kid: true, portraitBg: '#1a2a3a' },
    schedule: [{ from: 7, to: 17, act: 'sit', at: 'castigado', dir: 'N' }, { from: 17, to: 99, act: 'absent' }] },
];
