// ===== Trabajadores de la Calle Mayor oeste (hojas oe_* generadas con cast_oeste.py) =====
// Horas absolutas como en npcs.js: cada tienda cierra a una hora distinta.
export const NPCS_OESTE = [
  { id: 'wanda', sheet: 'oe_wanda', name: 'Wanda', scene: 'mayorOeste', home: 'laundryDoor', rain: 'inside', speed: 0.9, spec: { portraitBg: '#14303a' },
    schedule: [{ from: 0, to: 21, act: 'wander', pts: ['wandaSpot', 'wandaSpot', 'wandaSpot2', 'wandaSpot3'], door: 'laundryDoor', insideChance: 0.25, key: 'wandaWork' },
      { from: 21, to: 21.4, act: 'inside', door: 'laundryDoor' }, { from: 21.4, to: 21.8, act: 'leave', edge: 'edgeL1' }, { from: 21.8, to: 99, act: 'absent' }] },
  { id: 'darryl', sheet: 'oe_darryl', name: 'Darryl', scene: 'mayorOeste', home: 'marketDoor', rain: 'inside', speed: 1.2, spec: { portraitBg: '#14301e' },
    schedule: [{ from: 0, to: 22, act: 'wander', pts: ['darrylSpot', 'darrylSpot', 'darrylSpot2', 'darrylSpot3'], door: 'marketDoor', insideChance: 0.3, key: 'darrylWork' },
      { from: 22, to: 22.4, act: 'inside', door: 'marketDoor' }, { from: 22.4, to: 22.8, act: 'leave', edge: 'edgeR1' }, { from: 22.8, to: 99, act: 'absent' }] },
  { id: 'sal', sheet: 'oe_sal', name: 'Sal', scene: 'mayorOeste', home: 'barberDoor', rain: 'inside', speed: 1.0, spec: { portraitBg: '#3a1418' },
    schedule: [{ from: 0, to: 19, act: 'stand', at: 'salSpot', dir: 'W' }, { from: 19, to: 19.4, act: 'inside', door: 'barberDoor' },
      { from: 19.4, to: 19.8, act: 'leave', edge: 'edgeR1' }, { from: 19.8, to: 99, act: 'absent' }] },
  { id: 'otis', sheet: 'oe_cliente', name: 'Otis', scene: 'mayorOeste', rain: 'leave', speed: 0.8, spec: { portraitBg: '#2a2a18' },
    schedule: [{ from: 0, to: 18.6, act: 'sit', at: 'barberSeat', dir: 'S' }, { from: 18.6, to: 19.1, act: 'leave', edge: 'edgeL2' }, { from: 19.1, to: 99, act: 'absent' }] },
  { id: 'pruitt', sheet: 'oe_pruitt', name: 'Doc Pruitt', scene: 'mayorOeste', home: 'pharmacyDoor', rain: 'inside', speed: 0.8, spec: { portraitBg: '#3a1430' },
    schedule: [{ from: 0, to: 23, act: 'wander', pts: ['pruittSpot', 'pruittSpot', 'pruittSpot2'], door: 'pharmacyDoor', insideChance: 0.35, key: 'pruittWork' },
      { from: 23, to: 99, act: 'inside', door: 'pharmacyDoor' }] },
];
