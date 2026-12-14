// ===== Zonas del pueblo (una por archivo) =====
// Cada zona exporta un escenario con el mismo formato que STREET (ver data/scenes.js).
// Para añadir una: crear data/zonas/<id>.js y registrarla aquí.
// Conexiones entre calles: sideExits.left / sideExits.right = { to, tx, ty, dir } (al salir andando por un lateral).
import { MAYOR_OESTE } from './mayor_oeste.js';
import { ELM } from './elm.js';
import { CINEMA } from './cine.js';
import { COMICS } from './comics.js';
import { POST } from './correos.js';
export const ZONAS = {
  mayorOeste: MAYOR_OESTE,
  elm: ELM,
  cinema: CINEMA, comics: COMICS, post: POST,
};
