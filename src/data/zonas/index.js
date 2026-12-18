// ===== Zonas del pueblo (una por archivo) =====
// Cada zona exporta un escenario con el mismo formato que STREET (ver data/scenes.js).
// Para añadir una: crear data/zonas/<id>.js y registrarla aquí.
// Conexiones entre calles: sideExits.left / sideExits.right = { to, tx, ty, dir } (al salir andando por un lateral).
import { CASA_BRIGGS } from './casa_briggs.js';
import { TUNEL } from './tunel.js';
import { SENDERO } from './sendero.js'; import { ORILLA } from './orilla.js';
import { MAYOR_OESTE } from './mayor_oeste.js';
import { ELM } from './elm.js'; import { ELM_BAJA } from './elm_baja.js';
import { CINEMA } from './cine.js';
import { COMICS } from './comics.js';
import { POST } from './correos.js';
import { PLAZA } from './plaza.js';
import { BIBLIOTECA } from './biblioteca.js'; import { COMISARIA } from './comisaria.js'; import { JUZGADO } from './juzgado.js';
import { ESCUELA_PASILLO, GIMNASIO } from './escuela_int.js';
import { ESCUELA } from './escuela.js';
import { MAYOR_ESTE } from './mayor_este.js'; import { FAIRHAVEN } from './fairhaven.js'; import { COLINA } from './colina.js'; import { ARCADE } from './arcade.js'; import { ARCADE_SOTANO } from './arcade_sotano.js'; import { COLECTOR } from './colector.js'; import { DINER } from './diner.js'; import { FERRETERIA } from './ferreteria.js'; import { TVSHOP } from './tvshop.js'; import { PAWN } from './pawn.js'; import { SPILLWAY } from './spillway.js'; import { EMISORA } from './emisora.js'; import { FERIA } from './feria.js'; import { MUSEO } from './museo.js';
import { CALLEJON } from './callejon.js'; import { PATIOS } from './patios.js';
import { CASA_SALON } from './casa_salon.js'; import { CASA_PASILLO } from './casa_pasillo.js'; import { CASA_JASON } from './casa_jason.js'; import { CASA_MAMA } from './casa_mama.js'; import { CASA_SOTANO } from './casa_sotano.js';
export const ZONAS = {
  mayorOeste: MAYOR_OESTE,
  elm: ELM, elmBaja: ELM_BAJA, // Elm Street (alta) y Elm Street baja (Carla, Danny, los Briggs)
  cinema: CINEMA, comics: COMICS, post: POST,
  plaza: PLAZA, // Plaza del Condado (biblioteca, juzgado, comisaría)
  biblioteca: BIBLIOTECA, comisaria: COMISARIA, juzgado: JUZGADO, // interiores de la plaza
  escuelaPasillo: ESCUELA_PASILLO, gimnasio: GIMNASIO, // interiores de la escuela
  mayorEste: MAYOR_ESTE, // Calle Mayor este: el Arco
  fairhaven: FAIRHAVEN, // Parque Fairhaven (cerrado desde 1979)
  arcade: ARCADE, arcadeSotano: ARCADE_SOTANO, // Galaxy Arcade por dentro y su sótano
  colector: COLECTOR, // alcantarilla bajo la Calle Mayor (sótano del arcade ↔ socavón de las obras)
  diner: DINER, // Dot's Diner por dentro
  ferreteria: FERRETERIA, // Ferretería de Gus por dentro
  tvshop: TVSHOP, pawn: PAWN, spillway: SPILLWAY, // ACE TV & Radio, Pawn & Loan y The Spillway por dentro (Calle Mayor este)
  colina: COLINA, emisora: EMISORA, // Colina del Canal 9: la falda (casa de Whitaker) y la explanada de la emisora
  feria: FERIA, museo: MUSEO, // Museo de Ashford Falls y explanada de la Feria del Cometa
  escuela: ESCUELA, // Escuela del condado (fachada, parada y campo)
  callejon: CALLEJON, patios: PATIOS, // callejón de detrás de la Calle Mayor y patios traseros de Elm
  casaSalon: CASA_SALON, casaPasillo: CASA_PASILLO, casaJason: CASA_JASON, casaMama: CASA_MAMA, casaSotano: CASA_SOTANO, // casa de Jason (Elm 33)
  sendero: SENDERO, orilla: ORILLA, // sendero de la ladera y orilla del embalse (Día 2, tramo 4)
  tunel: TUNEL, // El Túnel de Fairhaven por dentro (Día 3, tramo 4)
  casaBriggs: CASA_BRIGGS, // cuarto de Tommy (Elm baja 45, solo en el tramo 3 del Día 2)
};
