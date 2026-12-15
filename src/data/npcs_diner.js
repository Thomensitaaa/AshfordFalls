// ===== Dentro de Dot's Diner =====
// Earl, el cocinero (inventado, ver docs/EN_EL_JUEGO.md), va de la plancha a la barra hasta el cierre (23 h).
// Vern, camionero de paso, se sienta en la barra por la tarde. Dot atiende la barra (npcs.js).
export const NPCS_DINER = [
  { id: 'earl', sheet: 'hombre4', name: 'Earl', scene: 'diner', talkR: 3.0, speed: 0.9, spec: { portraitBg: '#3a1a14' },
    schedule: [{ from: 0, to: 23, act: 'wander', pts: ['earl1', 'earl1', 'earl2', 'earl3'], key: 'earlWork' }, { from: 23, to: 99, act: 'absent' }] },
  { id: 'vern', sheet: 'hombre6', name: 'Vern', scene: 'diner', speed: 0.8, spec: { portraitBg: '#1a2a3a' },
    schedule: [{ from: 0, to: 21, act: 'sit', at: 'vernSeat', dir: 'N' }, { from: 21, to: 99, act: 'absent' }] },
];
