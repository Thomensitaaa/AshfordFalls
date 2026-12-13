# Cabezas de NPC dibujadas a mano, píxel a píxel, con las proporciones del modelo 2.
# Cada mapa ocupa las columnas 0..27 de la ventana (= columna 2..29 del fotograma) y las filas 8..29.
# Letras comunes:
#   . vacío   O contorno
#   H pelo    h pelo sombra   D pelo oscuro   L pelo brillo
#   S piel    s piel media    t piel sombra   T piel honda   E oreja
#   k ojo     w brillo del ojo   m boca   M bigote/barba   N bigote brillo   b barba de tres días
ROW0 = 8
COL0 = 2

RAY = {
 'pal': dict(O=(18, 10, 12), L=(140, 96, 60), H=(100, 64, 40), G=(82, 52, 33), h=(64, 40, 26), D=(42, 26, 18),
             S=(242, 200, 160), v=(228, 184, 146), s=(214, 166, 130), t=(192, 138, 108), T=(160, 104, 84), E=(206, 150, 118),
             k=(30, 18, 16), q=(96, 54, 44), w=(246, 238, 228), m=(124, 62, 54), M=(70, 42, 28), N=(104, 68, 44), b=(200, 158, 128)),
 'S': [
  "............................",  # 8
  "............................",  # 9
  "..........OOOOO.OO..........",  # 10
  "........OOGLLHHOGHOO........",  # 11
  ".......OGLLHHHGHHHHGO.......",  # 12
  "......OGHLHHGHHHHGHHhO......",  # 13
  "......OHHHDGHHHGHHHHHhO.....",  # 14
  ".....OGHHDHHHGHHHHGHHhhO....",  # 15
  ".....OhHGDhHHLHHGHHHHHhO....",  # 16
  ".....OhHHDhhHGHHHHGHHhhO....",  # 17
  ".....OhhDDvSShhGHHHHhhhO....",  # 18
  ".....OhhDtSSSShhhGHhhhDO....",  # 19
  ".....OhDtsSSSSSShhhhhhDO....",  # 20
  "....OEhtsSDDDSSSSDDDvShEO...",  # 21
  "....OEOtSSqkkSSSSqkSSsOEO...",  # 22
  "....OETsSSwkkvSSSwkSSstEO...",  # 23
  ".....OOtsSSSSSSvtSSSSstOO...",  # 24
  "......OtsSSSSSSStSSSSstO....",  # 25
  "......OtsSNMMMMMMMNSSsbO....",  # 26
  "......ObtsMtSSmmSStMSsbbO...",  # 27
  ".......ObtsSSSSSSSSsbbO.....",  # 28
  "........OObbbsSSsbbbOO......",  # 29
 ],
 'W': [
  "............................",
  "............................",
  "..............OOOOOO........",
  "............OOGLLHHHOO......",
  "...........OGLLHHHGHHHO.....",
  "..........OGHLHHGHHHHGHhO...",
  "..........OHHGHHHGHHHHHHhO..",
  ".........OGHHHHGHHHHGHHHhhO.",
  ".........OHHGHHHHGHHHHHHHhO.",
  ".........OhHHGHHhHHGHHHHhhO.",
  ".........OvShhhGHHHHHHHHhhO.",
  ".........OSSShhhhHHGHhhhhhO.",
  "........OtSSSSShhhhhhhDhhDO.",
  "........OSDDDSSSSDDvSShEEhO.",
  ".......OSSqkkSSSSqkSStEEEO..",
  ".......OSSwkkSSSSwkSSstETO..",
  "......OvSSSSSSSSSSSSsstEO...",
  ".......OtSSSSSSSSSSSsstO....",
  ".......ONMMMMMMNSSSSsbbO....",
  "........OMtSmmStMSSsbbO.....",
  ".........ObsSSSSSSsbbO......",
  "..........OObbbsSsbbOO......",
 ],
 'N': [
  "............................",
  "............................",
  "...........OOOOOOO..........",
  ".........OOGLLHHHGOO........",
  "........OGLLHHHGHHHHO.......",
  ".......OGHLHHGHHHHGHhO......",
  ".......OHHHGHHHGHHHHHhO.....",
  "......OGHHHHGHHHHGHHHhhO....",
  "......OHHGHHHHGHHHHHHHhO....",
  "......OhHHGHHhHHGHHHHhhO....",
  "......OhHGHHHHHGHHHHHhhO....",
  "......OhhHHGHHHHHHGHhhhO....",
  "......OhhhHHHGHHHHHhhhhO....",
  ".....OEhhhhHHHHHHHGhhhhEO...",
  ".....OEhhhhhhHHHHhhhhhhEO...",
  ".....OEDhhhhhhhhhhhhhhDEO...",
  "......OtDDhhhhhhhhhhhDDtO...",
  ".......OttDDhhhhhhhDDttO....",
  ".......OtssttDDDDDDttsstO...",
  "........OtssssssssssssO.....",
  ".........OtssssssssstO......",
  ".........OOttssssttOO.......",
 ],
}
