// ===== Ashford Falls — arranque =====
// Arquitectura:
//   art/      pintores procedurales (personajes, edificios, props, FX). Sustituibles por spritesheets.
//   data/     escenarios, NPC, historia (datos y guion, sin lógica de motor)
//   engine/   render (PixiJS + luces + shader), mundo (capas, colisiones, A*), entidades (NPC, tráfico),
//             clima/tiempo, audio sintetizado, interfaz DOM, juego (bucle, estado, guardado)
//
// Sustituir arte: buildCharacter() acepta cualquier atlas con 5 filas (S, SE, E, NE, N)
// x 12 columnas de 20x32 px (ver art/characters.js -> atlasToFrames).
// Sustituir audio: game.audio.useFile('door', 'sfx/door.mp3'); game.audio.useMusicFile('streetDay', 'music/day.mp3');
import { Game } from './engine/game.js';
import { SHEET_URL, PORTRAIT_URL, NPC_SHEET_URL } from './art/characters.js';
import { NPC_SHEETS } from './data/npcs.js';

// Personajes con hoja dibujada (modelo 2)
export const SHEETS = {};
const loadImg = src => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ko(new Error('No se ha podido cargar ' + src)); i.src = src; });
async function loadSheets() {
  await Promise.all(['jason', 'kevin', 'carla', 'danny'].map(async n => { SHEETS[n] = { img: await loadImg(SHEET_URL(n)), portrait: await loadImg(PORTRAIT_URL(n)).catch(() => null) }; }));
  // NPC del modelo 2 (generados desde la base de Jason): sin retrato dibujado, se recorta la cabeza
  await Promise.all(NPC_SHEETS.map(async n => { if (!SHEETS[n]) SHEETS[n] = { img: await loadImg(NPC_SHEET_URL(n)), portrait: null }; }));
}

const boot = document.getElementById('boot');
function fail(e) { console.error(e); boot.innerHTML = '<p>No se ha podido iniciar el juego.</p><p class="small">' + String(e && e.message || e).replace(/</g, '&lt;') + '</p>'; boot.classList.add('err'); }
// Errores visibles en pantalla (para poder mandar captura)
const errBox = document.createElement('div'); errBox.id = 'errbox'; errBox.style.cssText = 'position:fixed;left:8px;bottom:8px;max-width:60vw;z-index:30;font:16px VT323,monospace;color:#ffb0b0;background:rgba(40,0,0,.85);padding:6px 10px;display:none;white-space:pre-wrap';
document.body.appendChild(errBox);
const oe = console.error.bind(console);
console.error = (...a) => { oe(...a); errBox.style.display = 'block'; errBox.textContent = (errBox.textContent + '\n' + a.map(String).join(' ')).slice(-900); };
window.addEventListener('error', e => { if (!window.game) fail(e.error || e.message); });
(async () => {
  try {
    if (!window.PIXI) throw new Error('No se ha cargado PixiJS (¿sin conexión?)');
    await (document.fonts && document.fonts.ready);
    await new Promise(r => setTimeout(r, 30));
    await loadSheets();
    window.game = new Game(document.getElementById('game'), SHEETS);
    boot.classList.add('gone'); setTimeout(() => boot.remove(), 800);
    window.game.ui.fade(0, 900);
  } catch (e) { fail(e); }
})();
