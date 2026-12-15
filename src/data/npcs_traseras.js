// ===== Gente del callejón (hoja de peatón del modelo 2) =====
export const NPCS_TRASERAS = [
  { id: 'vince', sheet: 'hombre2', name: 'Vince', scene: 'callejon', home: 'rialtoDoor', rain: 'inside', speed: 0.9, spec: { portraitBg: '#2a1014' },
    schedule: [{ from: 14, to: 24, act: 'wander', pts: ['vince1', 'vince1', 'vince2', 'vince3'], door: 'rialtoDoor', insideChance: 0.5, key: 'vinceSmoke' }, { from: 24, to: 99, act: 'inside', door: 'rialtoDoor' }] },
];
