// ===== Generador procedural de personajes pixel art =====
// Cada personaje se describe con una "ficha" (spec) y se pinta píxel a píxel
// en 5 vistas (S, SE, E, NE, N; el resto se refleja) y 12 poses.
// El resultado es un atlas: se puede sustituir por una spritesheet profesional
// con la misma disposición (ver ART_OVERRIDES en main.js).
import { mkCanvas, shade, outline, mixHex } from '../util.js';

export const CW = 20, CH = 32;
export const VIEWS = ['S', 'SE', 'E', 'NE', 'N'];
export const POSES = [['idle', 0], ['idle', 1], ['walk', 0], ['walk', 1], ['walk', 2], ['walk', 3], ['run', 0], ['run', 1], ['run', 2], ['run', 3], ['sit', 0], ['act', 0]];
export const POSE_INDEX = {};
POSES.forEach(([p, f], i) => (POSE_INDEX[p + f] = i));
const EYE = '#22142a';

function paint(S, view, pose, f) {
  const g = [...Array(CH)].map(() => Array(CW).fill(null));
  const P = (x, y, c) => { if (!c) return; x = Math.round(x); y = Math.round(y); if (x >= 0 && x < CW && y >= 0 && y < CH) g[y][x] = c; };
  const R = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(x + i, y + j, c); };
  const walk = pose === 'walk' || pose === 'run', run = pose === 'run', sit = pose === 'sit', act = pose === 'act';
  const side = view === 'E', back = view === 'N', bq = view === 'NE', fq = view === 'SE';
  const bob = walk && (f === 1 || f === 3) ? -1 : 0;
  const breath = pose === 'idle' && f === 1 ? 1 : 0;
  const oy = (sit ? 4 : 0) + bob;
  const skinS = shade(S.skin, -0.18);
  const pants = S.bottom || '#3a4a7a', pantsS = shade(pants, -0.25);
  const shoes = S.shoes || '#eeeeee';
  const ph = !walk ? 0 : f === 1 ? 1 : f === 3 ? -1 : 0;
  const lift = run ? 2 : 1;

  // ---------- Piernas ----------
  function leg(x, lf, front, w = 3) {
    const top = 21, shoeY = 29 - lf;
    const c = front ? pants : pantsS, sk = front ? S.skin : skinS;
    if (S.bottomStyle === 'shorts') {
      R(x, top, w, 3, c); R(x, 24, w, Math.max(0, shoeY - 26), sk);
      R(x, shoeY - 2, w, 2, S.socks || '#f2f2f2'); if (S.sockStripe) R(x, shoeY - 2, w, 1, S.sockStripe);
    } else if (S.bottomStyle === 'skirt') {
      R(x, top + 4, w, shoeY - top - 4, front ? S.legs || S.skin : shade(S.legs || S.skin, -0.2));
    } else R(x, top, w, shoeY - top, c);
    R(side ? x : x, shoeY, side ? w + 1 : w, 2, front ? shoes : shade(shoes, -0.25));
  }
  function legs() {
    if (sit) {
      if (side) { R(9, 23 + 1, 6, 3, pants); R(13, 27, 3, 2, S.bottomStyle === 'shorts' ? S.skin : pants); R(13, 29, 4, 2, shoes); }
      else { R(6, 24, 8, 3, pants); R(6, 27, 3, 2, S.bottomStyle === 'shorts' ? S.skin : pants); R(11, 27, 3, 2, S.bottomStyle === 'shorts' ? S.skin : pants); R(6, 29, 3, 2, shoes); R(11, 29, 3, 2, shoes); }
      return;
    }
    if (side) {
      const sp = walk ? (run ? 3 : 2) : 0;
      leg(9 - sp * ph, ph !== 0 ? lift : 0, false);
      leg(9 + sp * ph, 0, true);
    } else if (fq || bq) {
      const a = ph === 1 ? -1 : ph === -1 ? 1 : 0;
      leg(7 + a, ph === 1 ? lift : 0, true); leg(11 - a, ph === -1 ? lift : 0, true);
    } else {
      leg(6, ph === 1 ? lift : 0, true); leg(11, ph === -1 ? lift : 0, true);
    }
  }

  // ---------- Torso ----------
  const tx0 = side ? 7 : 6, tw = side ? 6 : 8, ty0 = 12 + oy + breath * 0, th = 9;
  const T = S.top || '#cc3344';
  function torso() {
    const long = S.outer === 'coat' || S.topStyle === 'dress';
    if (S.topStyle === 'dress') { for (let j = 0; j < 14; j++) { const e = j > 8 ? Math.floor((j - 7) / 2) : 0; R(tx0 - e, ty0 + j, tw + e * 2, 1, T); } }
    else R(tx0, ty0, tw, th, T);
    if (S.topStyle === 'stripes') for (let j = 2; j < th; j += 3) R(tx0, ty0 + j, tw, 1, S.top2 || '#ffffff');
    if (S.topStyle === 'uniform') {
      R(tx0, ty0 + th - 1, tw, 1, '#1b1b22');
      if (view === 'S' || fq) { P(tx0 + 1, ty0 + 2, '#f2c94c'); R(tx0 + 3 + (fq ? 1 : 0), ty0, 2, 4, shade(T, -0.45)); }
    }
    if (!long && S.topStyle !== 'uniform') R(tx0, ty0 + th - 1, tw, 1, shade(pants, -0.35));
    const oc = S.outerColor;
    if (S.outer === 'vest' || S.outer === 'jacket') {
      const q = j => (j % 3 === 2 ? shade(oc, -0.15) : oc);
      for (let j = 0; j < th - 1; j++) {
        if (back || bq) R(tx0, ty0 + j, tw, 1, q(j));
        else if (side) R(tx0, ty0 + j, tw - 1, 1, q(j));
        else if (fq) { R(tx0, ty0 + j, 4, 1, q(j)); R(tx0 + 6, ty0 + j, 2, 1, q(j)); }
        else { R(tx0, ty0 + j, 3, 1, q(j)); R(tx0 + 5, ty0 + j, 3, 1, q(j)); }
      }
      if (view === 'S') { P(tx0 + 2, ty0, shade(oc, 0.2)); P(tx0 + 5, ty0, shade(oc, 0.2)); }
    }
    if (S.outer === 'coat') {
      for (let j = 0; j < 15; j++) { const e = j > 9 ? 1 : 0; R(tx0 - e, ty0 + j, tw + e * 2, 1, oc); }
      if (view === 'S') { R(tx0 + 3, ty0, 2, 3, S.top || '#ddd'); R(tx0, ty0 + 7, tw, 1, shade(oc, -0.35)); R(tx0 + 3, ty0 + 8, 2, 7, shade(oc, -0.15)); }
      else if (!back) R(tx0, ty0 + 7, tw, 1, shade(oc, -0.35));
    }
    if (S.outer === 'apron' && !back && !bq) {
      if (side) R(tx0 + tw - 2, ty0 + 3, 2, th + 3, '#f4f1ea');
      else { R(tx0 + 1, ty0 + 3, tw - 2, th + 3, '#f4f1ea'); P(tx0 + 2, ty0 + 1, '#f4f1ea'); P(tx0 + 2, ty0 + 2, '#f4f1ea'); P(tx0 + tw - 3, ty0 + 1, '#f4f1ea'); P(tx0 + tw - 3, ty0 + 2, '#f4f1ea'); }
    }
  }

  // ---------- Brazos ----------
  const sleeveC = (S.outer === 'jacket' || S.outer === 'coat') ? S.outerColor : (S.sleeveColor || T);
  const longS = S.sleeves === 'long' || S.outer === 'jacket' || S.outer === 'coat';
  function arm(x, y, front) {
    const c = front ? sleeveC : shade(sleeveC, -0.2), sk = front ? S.skin : skinS;
    if (longS) { R(x, y, 2, 6, c); R(x, y + 6, 2, 2, sk); }
    else { R(x, y, 2, 3, c); R(x, y + 3, 2, 5, sk); }
  }
  const sw = walk ? (run ? 2 : 1) : 0;
  function armsBack() {
    if (fq) arm(5, 13 + oy - sw * ph, false);
    if (bq) arm(13, 13 + oy + sw * ph, false);
  }
  function armsFront() {
    if (side) {
      if (act) { R(11, 15 + oy, 5, 2, sleeveC); R(16, 15 + oy, 2, 2, S.skin); }
      else { const ax = 9 + (walk ? ph * (run ? 3 : 2) : 0); arm(ax, 13 + oy, true); }
    } else if (fq) {
      if (act) { R(13, 10 + oy, 2, 6, sleeveC); R(13, 8 + oy, 2, 2, S.skin); } else arm(13, 13 + oy + sw * ph, true);
    } else if (bq) {
      arm(5, 13 + oy - sw * ph, true);
    } else {
      arm(4, 13 + oy + sw * ph, true);
      if (act) { R(14, 9 + oy, 2, 6, sleeveC); R(14, 7 + oy, 2, 2, S.skin); }
      else arm(14, 13 + oy - sw * ph, true);
    }
  }

  // ---------- Cabeza ----------
  const hx = 5, hy = 2 + oy + breath;
  function head() {
    R(9, hy + 10, 2, 1, skinS);
    for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) { if ((j === 0 || j === 9) && (i === 0 || i === 9)) continue; P(hx + i, hy + j, S.skin); }
    const mouth = shade(S.skin, -0.32), blush = mixHex(S.skin, '#ff7a8a', 0.35);
    if (view === 'S') { R(7, hy + 5, 1, 2, EYE); R(12, hy + 5, 1, 2, EYE); R(9, hy + 8, 2, 1, mouth); P(6, hy + 7, blush); P(13, hy + 7, blush); }
    else if (fq) { R(9, hy + 5, 1, 2, EYE); R(13, hy + 5, 1, 2, EYE); R(11, hy + 8, 2, 1, mouth); R(6, hy + 5, 1, 2, skinS); P(14, hy + 7, blush); }
    else if (side) { R(12, hy + 5, 1, 2, EYE); P(15, hy + 6, S.skin); P(13, hy + 8, mouth); R(9, hy + 5, 1, 2, skinS); }
    else if (bq) { R(12, hy + 5, 1, 2, skinS); }
  }
  function hair() {
    const H = S.hair || '#5a3a22', st = S.hairStyle || 'short';
    const front = view === 'S' || fq;
    const nape = (n) => { if (back || bq) R(6, hy + 9, 8, 1, skinS); };
    switch (st) {
      case 'messy':
        if (front) { R(4, hy - 1, 12, 4, H); [6, 9, 10, 12].forEach(x => P(x, hy - 2, H)); R(4, hy + 3, 2, 7, H); R(14, hy + 3, 2, 7, H); R(6, hy + 3, 8, 1, H); [7, 10, 12].forEach(x => P(x, hy + 4, H)); if (fq) R(4, hy + 3, 3, 8, H); }
        else if (side) { R(4, hy - 1, 11, 4, H); P(7, hy - 2, H); P(10, hy - 2, H); R(4, hy + 3, 6, 9, H); R(13, hy + 3, 2, 1, H); P(14, hy + 4, H); }
        else { R(4, hy - 1, 12, 4, H); [6, 9, 12].forEach(x => P(x, hy - 2, H)); R(4, hy + 3, 12, 9, H); if (bq) { R(14, hy + 4, 1, 3, S.skin); R(13, hy + 5, 1, 2, skinS); } }
        break;
      case 'long':
        if (front) { R(4, hy - 1, 12, 4, H); R(3, hy + 3, 3, 11, H); R(14, hy + 3, 3, 11, H); R(6, hy + 3, 3, 1, H); R(11, hy + 3, 3, 1, H); if (fq) R(3, hy + 3, 4, 12, H); }
        else if (side) { R(4, hy - 1, 11, 4, H); R(3, hy + 3, 7, 12, H); P(14, hy + 3, H); }
        else { R(3, hy - 1, 14, 4, H); R(3, hy + 3, 14, 12, H); if (bq) R(14, hy + 4, 1, 3, S.skin); }
        break;
      case 'pony':
        if (front) { R(5, hy - 1, 10, 3, H); R(5, hy + 2, 1, 4, H); R(14, hy + 2, 1, 4, H); R(6, hy + 2, 8, 1, H); }
        else if (side) { R(5, hy - 1, 9, 3, H); R(5, hy + 2, 4, 5, H); R(3, hy + 2, 2, 8, H); }
        else { R(5, hy - 1, 10, 3, H); R(5, hy + 2, 10, 6, H); R(9, hy + 3, 2, 10, shade(H, -0.12)); nape(); }
        break;
      case 'curly':
        if (front) { R(3, hy - 2, 14, 5, H); R(3, hy + 3, 2, 5, H); R(15, hy + 3, 2, 5, H); [4, 8, 12].forEach(x => P(x, hy + 3, H)); }
        else if (side) { R(3, hy - 2, 13, 5, H); R(3, hy + 3, 7, 6, H); }
        else { R(3, hy - 2, 14, 12, H); }
        break;
      case 'bun':
        if (front) { R(5, hy - 1, 10, 3, H); R(7, hy - 3, 6, 2, H); R(5, hy + 2, 1, 3, H); R(14, hy + 2, 1, 3, H); }
        else if (side) { R(5, hy - 1, 9, 3, H); R(5, hy + 2, 4, 4, H); R(3, hy - 2, 4, 3, H); }
        else { R(5, hy - 1, 10, 7, H); R(7, hy - 3, 6, 3, H); nape(); }
        break;
      case 'cap': {
        const cap = S.hatColor || '#1f2a55', brim = shade(cap, -0.35);
        if (front) { R(4, hy - 1, 12, 3, cap); R(3, hy + 2, 14, 1, brim); P(9, hy, '#f2c94c'); P(10, hy, '#f2c94c'); R(5, hy + 3, 1, 2, H); R(14, hy + 3, 1, 2, H); }
        else if (side) { R(4, hy - 1, 11, 3, cap); R(10, hy + 2, 7, 1, brim); R(5, hy + 2, 4, 3, H); }
        else { R(4, hy - 1, 12, 3, cap); R(4, hy + 2, 12, 1, brim); R(5, hy + 3, 10, 4, H); nape(); }
        break; }
      case 'fedora': {
        const hat = S.hatColor || '#4a4038', brim = shade(hat, -0.3);
        R(5, hy - 3, 10, 3, hat); R(5, hy - 1, 10, 1, shade(hat, -0.45)); R(3, hy, 14, 1, brim);
        if (front) { R(5, hy + 1, 1, 3, H); R(14, hy + 1, 1, 3, H); } else if (side) R(5, hy + 1, 4, 4, H); else { R(5, hy + 1, 10, 5, H); nape(); }
        break; }
      case 'bald':
        if (front) { R(5, hy + 2, 1, 3, H); R(14, hy + 2, 1, 3, H); } else if (side) R(5, hy + 2, 3, 4, H); else R(5, hy + 3, 10, 4, H);
        break;
      default: // short
        if (front) { R(5, hy - 1, 10, 3, H); R(5, hy + 2, 1, 3, H); R(14, hy + 2, 1, 3, H); R(6, hy + 2, 7, 1, H); P(12, hy + 3, H); }
        else if (side) { R(5, hy - 1, 9, 3, H); R(5, hy + 2, 4, 6, H); }
        else { R(5, hy - 1, 10, 3, H); R(5, hy + 2, 10, 6, H); nape(); if (bq) R(14, hy + 4, 1, 3, S.skin); }
    }
  }
  function extras() {
    const acc = S.acc || [];
    const front = view === 'S' || fq;
    if (acc.includes('beard')) { const bc = S.beard || S.hair; if (view === 'S') { R(6, hy + 7, 8, 3, bc); R(9, hy + 8, 2, 1, shade(S.skin, -0.35)); } else if (fq) R(8, hy + 7, 7, 3, bc); else if (side) R(10, hy + 7, 5, 3, bc); }
    if (acc.includes('mustache') && front) R(view === 'S' ? 8 : 10, hy + 7, 4, 1, S.beard || S.hair);
    if (acc.includes('glasses')) { const gc = '#1d1d24'; if (view === 'S') { R(6, hy + 4, 3, 1, gc); R(11, hy + 4, 3, 1, gc); R(9, hy + 4, 2, 1, gc); } else if (fq) { R(8, hy + 4, 3, 1, gc); R(12, hy + 4, 3, 1, gc); } else if (side) R(11, hy + 4, 4, 1, gc); }
    if (acc.includes('walkman')) { const b = '#2b2b33', pad = '#e8792b'; if (front) { R(4, hy - 2, 12, 1, b); R(3, hy + 4, 2, 3, pad); R(15, hy + 4, 2, 3, pad); } else if (side) { R(8, hy - 2, 2, 7, b); R(8, hy + 4, 2, 3, pad); } else { R(4, hy - 2, 12, 1, b); } if (front) R(tx0 + 5, ty0 + th - 3, 3, 2, '#c8c8d0'); }
    if (acc.includes('camera') && front) { R(tx0 + 2, ty0 + 3, 4, 3, '#f1efe6'); P(tx0 + 3, ty0 + 4, '#222'); P(tx0 + 4, ty0 + 4, '#7fd3ff'); }
    if (acc.includes('backpack')) { const bp = S.packColor || '#2e7d5b'; if (back || bq) R(6, ty0 + 1, 8, 7, bp); else if (side) R(4, ty0 + 1, 3, 7, bp); else { R(7, ty0, 1, 5, bp); R(12, ty0, 1, 5, bp); } }
    if (acc.includes('badge') && front) P(tx0 + 1, ty0 + 2, '#f2c94c');
  }

  armsBack(); legs(); torso(); armsFront(); head(); hair(); extras();
  return g;
}

function drawGrid(x, g, ox, oy) {
  for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) if (g[j][i]) { x.fillStyle = g[j][i]; x.fillRect(ox + i, oy + j, 1, 1); }
}

// Devuelve { canvas atlas, frames: {S:[Texture x12],...}, portrait }
export function buildCharacter(spec) {
  const cols = POSES.length;
  const [atlas, ax] = mkCanvas(CW * cols, CH * VIEWS.length);
  VIEWS.forEach((v, r) => POSES.forEach(([p, f], c) => {
    const [cell, cx] = mkCanvas(CW, CH);
    drawGrid(cx, paint(spec, v, p, f), 0, 0);
    outline(cell);
    ax.drawImage(cell, c * CW, r * CH);
  }));
  return atlasToFrames(atlas, spec);
}
export function atlasToFrames(atlas, spec) {
  const base = PIXI.BaseTexture.from(atlas, { scaleMode: PIXI.SCALE_MODES.NEAREST });
  const frames = {};
  VIEWS.forEach((v, r) => { frames[v] = POSES.map((_, c) => new PIXI.Texture(base, new PIXI.Rectangle(c * CW, r * CH, CW, CH))); });
  const [pc, px] = mkCanvas(96, 96);
  px.fillStyle = spec.portraitBg || '#2a1f3d'; px.fillRect(0, 0, 96, 96);
  px.imageSmoothingEnabled = false;
  px.drawImage(atlas, 2, 0, 16, 18, 0, 6, 96, 108);
  return { atlas, frames, portrait: pc };
}

// Sombra suave bajo los pies
export function shadowTexture() {
  const [c, x] = mkCanvas(18, 7);
  x.fillStyle = 'rgba(10,6,20,0.38)';
  for (let j = 0; j < 7; j++) for (let i = 0; i < 18; i++) { const dx = (i - 8.5) / 9, dy = (j - 3) / 3.5; if (dx * dx + dy * dy < 1) x.fillRect(i, j, 1, 1); }
  return PIXI.Texture.from(c);
}

// El Rezagado: silueta alargada, sin rasgos salvo dos puntos pálidos
export function buildRezagado() {
  const tex = [];
  for (let f = 0; f < 3; f++) {
    const [c, x] = mkCanvas(18, 46);
    const B = '#040209';
    const R = (a, b, w, h) => { x.fillStyle = B; x.fillRect(a, b, w, h); };
    const j = f === 1 ? 1 : 0;
    R(6 + j, 1, 6, 8); R(7, 0, 4, 1); R(8, 9, 2, 3);            // cabeza y cuello largo
    R(4, 12, 10, 3); R(5, 15, 8, 12);                            // hombros caídos, torso estrecho
    R(2 - j, 13, 2, 22); R(14 + j, 13, 2, 23);                   // brazos demasiado largos
    R(1 - j, 35, 2, 4); R(15 + j, 36, 2, 4);                     // dedos
    R(6, 27, 2, 18); R(10, 27, 2, 18);                           // piernas finas
    for (let k = 0; k < 18; k++) { x.fillStyle = B; x.fillRect(Math.floor(Math.random() * 18), Math.floor(Math.random() * 46), 1, 1); }
    x.fillStyle = f === 2 ? '#3a3a48' : '#9a98b0'; x.fillRect(7 + j, 4, 1, 1); x.fillRect(10 + j, 4, 1, 1);
    tex.push(PIXI.Texture.from(c));
  }
  return tex;
}

// ---------------------------------------------------------------- modelo 2 (hojas dibujadas)
// Hoja de 25 columnas × 4 filas (S, N, E, W) de 34×52 px. Ver docs/arte/modelo2/animaciones/.
export const SHEET = { FW: 34, FH: 52, FOOT: 50, ROWS: ['S', 'N', 'E', 'W'] };
// pose -> [columna inicial, nº de fotogramas, fps, ¿se queda en el último?]
export const SHEET_ANIM = { idle: [0, 4, 3, false], walk: [4, 8, 11, false], run: [12, 8, 15, false], sit: [20, 2, 6, true], act: [22, 3, 10, true] };
export const SHEET_URL = name => `assets/sprites/${name}.png`;
export const PORTRAIT_URL = name => `assets/sprites/${name}_retrato.png`;
export const NPC_SHEET_URL = name => `assets/sprites/npc/${name}.png`;
// Recibe las imágenes ya cargadas (ver main.js) y devuelve el mismo formato que buildCharacter
export function buildSheet(img, portraitImg, spec) {
  // Alto de fotograma variable (adultos más altos, niños más bajos): 4 filas siempre
  const FH = Math.round(img.height / 4);
  const base = PIXI.BaseTexture.from(img, { scaleMode: PIXI.SCALE_MODES.NEAREST });
  const frames = {};
  SHEET.ROWS.forEach((v, r) => { frames[v] = Array.from({ length: 25 }, (_, c) => new PIXI.Texture(base, new PIXI.Rectangle(c * SHEET.FW, r * FH, SHEET.FW, FH))); });
  // fila de los pies: la última con píxeles del primer fotograma
  const [fc, fx] = mkCanvas(SHEET.FW, FH); fx.drawImage(img, 0, 0, SHEET.FW, FH, 0, 0, SHEET.FW, FH);
  const d = fx.getImageData(0, 0, SHEET.FW, FH).data; let foot = FH - 2, top = 0;
  for (let y = FH - 1; y >= 0; y--) { let any = false; for (let x = 0; x < SHEET.FW; x++) if (d[(y * SHEET.FW + x) * 4 + 3]) { any = true; break; } if (any) { foot = y; break; } }
  for (let y = 0; y < FH; y++) { let any = false; for (let x = 0; x < SHEET.FW; x++) if (d[(y * SHEET.FW + x) * 4 + 3]) { any = true; break; } if (any) { top = y; break; } }
  const [pc, px] = mkCanvas(96, 96);
  px.imageSmoothingEnabled = false;
  px.fillStyle = spec.portraitBg || '#2a1f3d'; px.fillRect(0, 0, 96, 96);
  if (portraitImg) px.drawImage(portraitImg, 0, 0, 96, 96);
  else {
    // retrato a partir de la cabeza del fotograma de frente
    const k = 4, hw = 24, hh = 24;
    px.drawImage(img, 5, Math.max(0, top - 1), hw, hh, (96 - hw * k) / 2, 4, hw * k, hh * k);
  }
  return { sheet: true, frames, portrait: pc, fh: FH, foot };
}
