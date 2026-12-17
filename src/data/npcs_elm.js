// ===== Vecinos de Elm Street (hojas el_* generadas para esta calle) =====
export const NPCS_ELM = [
  { id: 'dempsey', sheet: 'el_dempsey', name: 'Señor Dempsey', scene: 'elm', home: 'dempseyDoor', rain: 'inside', speed: 0.8, spec: { portraitBg: '#1a2a1a' },
    schedule: [{ from: 0, to: 20, act: 'stand', at: 'dempseySpot', dir: 'E', wanderR: 0.4 }, { from: 20, to: 99, act: 'inside', door: 'dempseyDoor' }] },
  { id: 'becky', sheet: 'el_becky', name: 'Becky', scene: 'elm', home: 'beckerDoor', rain: 'inside', speed: 1.5, spec: { kid: true, portraitBg: '#3a2a10' },
    schedule: [{ from: 0, to: 19.5, act: 'wander', pts: ['becky1', 'becky2', 'becky3', 'becky4'], key: 'beckyPlay' }, { from: 19.5, to: 99, act: 'inside', door: 'beckerDoor' }] },
  { id: 'abernathy', sheet: 'el_abernathy', name: 'Señora Abernathy', scene: 'elm', home: 'aberDoor', rain: 'inside', speed: 0.7, spec: { portraitBg: '#3a1a2a' },
    schedule: [{ from: 0, to: 21.5, act: 'stand', at: 'aberSpot', dir: 'S', wanderR: 0.5 }, { from: 21.5, to: 99, act: 'inside', door: 'aberDoor' }] },
  // Elm baja: la madre de Tommy, en el porche (solo el Día 2; hoja compartida mujer2, provisional)
  { id: 'briggs', sheet: 'mujer2', name: 'Señora Briggs', scene: 'elmBaja', home: 'briggsDoor', rain: 'inside', speed: 0.8, spec: { portraitBg: '#1a2a2a' },
    schedule: [], porDia: { 2: [{ from: 0, to: 11, act: 'stand', at: 'briggsSpot', dir: 'S', wanderR: 0.3 }, { from: 11, to: 99, act: 'inside', door: 'briggsDoor' }] } }, // Día 3: lo decide data/dia3.js según el final
  // Casa de Jason: mamá (Karen), recién levantada, entre la cocina y el salón (solo el Día 2, de 15:00 a 19:30; hoja karen, provisional)
  { id: 'karen', sheet: 'karen', name: 'Mamá', scene: 'casaSalon', speed: 0.8, spec: { portraitBg: '#2a2230' },
    schedule: [], porDia: { 2: [{ from: 15, to: 19.5, act: 'wander', pts: ['karen1', 'karen1', 'karen2', 'karen3', 'karen4'], key: 'karenCasa' }] } }, // Día 3: abre la puerta a Mercer (data/dia3.js)
];
