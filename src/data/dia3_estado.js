// ===== Día 3 · estado compartido (sin imports: lo usan las zonas y data/dia3.js) =====
// Cómo acabó el Día 2 (flag d2Final): salvado · perdida (Tommy muere en la orilla) · perdido / perdidoInfo (desaparece en el agua)
export const finalD2 = g => g.st.flags.d2Final || 'salvado';
export const esDia3 = g => g.clock.day >= 3;
export const tommyMuerto = g => esDia3(g) && finalD2(g) === 'perdida';
export const tommyDesaparecido = g => esDia3(g) && (finalD2(g) === 'perdido' || finalD2(g) === 'perdidoInfo');
export const tommyEnCasa = g => esDia3(g) && finalD2(g) === 'salvado';
// La Feria abierta (casetas terminadas, gente): desde el sábado a las 12:00
export const feriaAbierta = g => g.clock.day > 3 || (g.clock.day === 3 && g.clock.hourAbs >= 12);
// Fairhaven en obras (excavadora, aviso de demolición): desde el sábado
export const fhObras = g => g.clock.day >= 3;
