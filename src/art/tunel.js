// ===== El Túnel de Fairhaven por dentro («A BOAT RIDE TO DREAMLAND») =====
// Atracción de barcas cerrada en 1979. Pared del fondo: cielo de noche pintado, la luna dormida con gorro (pintura que
// aún brilla un poco a oscuras), nubes y castillos de madera recortada. Al oeste, la puerta de servicio que viene de la
// casa del generador. En medio, el decorado de la nube con ocho nombres de niños grabados (uno rayado). Al este, una
// puerta de hierro que no es de la atracción, con un símbolo y aire húmedo (la sala del ritual: Día 4).
// Suelos: 'tnAnden' (pasarela de tablas junto a la pared) y 'tnCauce' (canal de hormigón seco, con barro).
import { rect, shade, hash2, rng, pixelText, pixelTextW } from '../util.js';

const ctext = (f, t, X, w, Y, c) => pixelText(f, t, X + Math.max(0, Math.round((w - pixelTextW(t)) / 2)), Y, c);
// posiciones (px nativos de la pared, 16 px por casilla) que usa también data/zonas/tunel.js
export const TN = { servicio: 8, cartel: 64, luna: 150, nube: 262, castillo: 360, puerta: 470 };

export function paintTunelBack(x, ex, W, H) {
  // cielo pintado, desconchado
  for (let j = 0; j < H; j++) rect(x, 0, j, W, 1, shade('#16204a', -0.25 + j / H * 0.3));
  const r = rng(331);
  for (let k = 0; k < 140; k++) { const sx = Math.floor(r() * W), sy = Math.floor(r() * (H - 20)); rect(x, sx, sy, 1, 1, r() > 0.7 ? '#e8e0a0' : '#8a8ab0'); if (r() > 0.85) rect(ex, sx, sy, 1, 1, '#4a5a30'); }
  for (let k = 0; k < 30; k++) { const cx = Math.floor(r() * W), cy = Math.floor(r() * H), w = 3 + Math.floor(r() * 8), h = 2 + Math.floor(r() * 4); rect(x, cx, cy, w, h, '#4a4a50'); rect(x, cx, cy + h, w, 1, '#2a2a30'); }   // desconchones
  // tuberías y vigas del techo
  rect(x, 0, 0, W, 5, '#1a1a22'); for (let i = 0; i < W; i += 40) rect(x, i, 0, 4, 9, '#2a2a34');
  // zócalo de hormigón con la marca del agua de 1979 (una raya oscura a media altura)
  rect(x, 0, H - 14, W, 14, '#3a3a3e'); rect(x, 0, H - 14, W, 1, '#5a5a60');
  for (let i = 0; i < W; i++) if (hash2(i, 3, 41) > 0.3) rect(x, i, H - 22 + Math.round(Math.sin(i / 9)), 1, 2, '#2a3a3a');

  // --- oeste: puerta de servicio (de la casa del generador), entreabierta, con luz amarilla del motor
  { const px = TN.servicio, py = H - 40;
    rect(x, px - 2, py - 2, 24, 40, '#2a2a30'); rect(x, px, py, 20, 38, '#5a6068'); rect(x, px + 14, py, 6, 38, '#0a0a0c');
    rect(ex, px + 15, py + 2, 4, 34, 'rgba(255,200,90,0.55)');
    rect(x, px + 2, py + 4, 10, 6, '#c8a030'); pixelText(x, 'STAFF', px + 2, py + 5, '#1a1a1a'); }
  // --- cartel de la atracción
  { const px = TN.cartel, py = 10, w = 70;
    rect(x, px - 2, py - 2, w + 4, 18, '#3a2a40'); rect(x, px, py, w, 14, '#c8283c');
    ctext(x, 'DREAMLAND', px, w, py + 2, '#f4efe0'); ctext(x, 'BOAT RIDE', px, w, py + 8, '#ffd860');
    for (let i = 2; i < w; i += 6) { rect(x, px + i, py - 4, 2, 2, '#8a7a40'); if (hash2(i, 1, 5) > 0.8) rect(ex, px + i, py - 4, 2, 2, '#ffd860'); } }
  // --- la luna dormida con gorro de dormir (pintura fosforescente: brilla un poco en la oscuridad)
  { const cx = TN.luna, cy = 30, R = 20;
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
      const d = i * i + j * j, cut = (i - 9) * (i - 9) + (j + 3) * (j + 3);
      if (d <= R * R && cut > 15 * 15) { const c = d > (R - 2) * (R - 2) ? '#a89a50' : hash2(i, j, 9) > 0.93 ? '#c8b870' : '#e8d880'; rect(x, cx + i, cy + j, 1, 1, c); if (hash2(i, j, 11) > 0.5) rect(ex, cx + i, cy + j, 1, 1, 'rgba(120,200,120,0.35)'); }
    }
    for (let i = -6; i <= -2; i++) rect(x, cx + i, cy - 2 + Math.round(Math.abs(i + 4) * 0.4), 1, 1, '#4a3a20');   // ojo cerrado
    rect(x, cx - 9, cy + 6, 4, 1, '#c87070');                                                                   // boca
    for (let k = 0; k < 16; k++) rect(x, cx - 14 + k, cy - 22 + Math.round(k * 0.5), 3, 3 + Math.round(k * 0.15), k % 4 < 2 ? '#3a6ab0' : '#f4efe0');   // gorro
    rect(x, cx + 3, cy - 13, 4, 4, '#f4efe0');
    pixelText(x, 'Z', cx + 16, cy - 16, '#c8c8f0'); pixelText(x, 'Z', cx + 22, cy - 22, '#a8a8d0'); }
  // nubes de madera recortada colgando de cables
  for (const [cx, cy] of [[110, 22], [205, 14], [320, 24], [420, 16]]) {
    rect(x, cx, 0, 1, cy - 4, '#6a6a76');
    for (let j = -5; j <= 5; j++) for (let i = -14; i <= 14; i++) if ((i * i) / 196 + (j * j) / 25 <= 1 || ((i + 7) * (i + 7) + (j + 4) * (j + 4) < 30)) rect(x, cx + i, cy + j, 1, 1, j > 2 ? '#a8a8b8' : '#d8d8e0');
  }
  // --- el decorado de la nube grande, a la altura de las barcas: ocho nombres grabados a navaja, el último rayado
  { const px = TN.nube, py = H - 46, w = 64, h = 26;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = (i - w / 2) ** 2 / (w * w / 4) + (j - h / 2) ** 2 / (h * h / 4); if (e <= 1) rect(x, px + i, py + j, 1, 1, e > 0.85 ? '#8a8a98' : hash2(i, j, 13) > 0.9 ? '#b8b8c8' : '#c8c8d4'); }
    const scr = (X, Y, n) => { for (let k = 0; k < n; k++) rect(x, X + k * 2, Y + (k % 2), 1, 2, '#4a4a58'); };
    [[10, 6, 5], [24, 5, 4], [38, 6, 5], [12, 11, 3], [24, 11, 6], [40, 11, 4], [14, 16, 5]].forEach(([a, b, n]) => scr(px + a, py + b, n));
    for (let k = 0; k < 7; k++) rect(x, px + 30 + k * 2, py + 17 + (k % 2), 1, 2, '#4a4a58');                    // el octavo…
    for (let k = 0; k < 16; k++) rect(x, px + 28 + k, py + 16 + Math.round(Math.sin(k * 1.7) * 1.5), 1, 1, '#2a2a34');   // …rayado con saña
  }
  // castillo de cartón piedra
  { const px = TN.castillo, by = H - 14;
    rect(x, px, by - 34, 40, 34, '#5a4a7a'); for (let i = 0; i < 40; i += 6) rect(x, px + i, by - 38, 4, 4, '#5a4a7a');
    rect(x, px + 6, by - 50, 10, 50, '#6a5a8a'); rect(x, px + 24, by - 46, 10, 46, '#6a5a8a');
    rect(x, px + 4, by - 56, 14, 6, '#c8283c'); rect(x, px + 22, by - 52, 14, 6, '#c8283c');
    rect(x, px + 16, by - 16, 8, 16, '#1a1424'); rect(x, px + 9, by - 40, 3, 5, '#ffd860'); rect(ex, px + 9, by - 40, 3, 5, 'rgba(255,216,96,0.25)');
    for (let k = 0; k < 12; k++) rect(x, px + Math.floor(hash2(k, 7, 3) * 40), by - Math.floor(hash2(k, 8, 3) * 30), 3, 2, '#3a2a4a'); }
  // --- este: la puerta de hierro que no es de la atracción. Remaches, verdín, un símbolo y humedad que baja
  { const px = TN.puerta, py = H - 50, w = 32, h = 50;
    rect(x, px - 3, py - 3, w + 6, h + 3, '#1a1a1e'); rect(x, px, py, w, h, '#3a4440');
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (hash2(i, j, 71) > 0.88) rect(x, px + i, py + j, 1, 1, '#4a6a54');
    for (const [a, b] of [[2, 2], [w - 4, 2], [2, h - 4], [w - 4, h - 4], [2, h / 2], [w - 4, h / 2]]) rect(x, px + a, py + b, 2, 2, '#6a7470');
    const cx = px + w / 2, cy = py + 18;   // el símbolo: un círculo con trece muescas y una cola de cometa que lo atraviesa
    for (let a = 0; a < 360; a += 4) { const t = a * Math.PI / 180; rect(x, cx + Math.round(Math.cos(t) * 9), cy + Math.round(Math.sin(t) * 9), 1, 1, '#b8a060'); }
    for (let k = 0; k < 13; k++) { const t = k * 2 * Math.PI / 13; rect(x, cx + Math.round(Math.cos(t) * 11), cy + Math.round(Math.sin(t) * 11), 1, 1, '#b8a060'); }
    for (let k = 0; k < 16; k++) rect(x, cx - 10 + k, cy + 6 - Math.round(k * 0.75), 1, 1, '#d8c070');
    rect(ex, cx - 1, cy - 1, 3, 3, 'rgba(160,220,255,0.35)');
    for (let k = 0; k < 9; k++) { const X = px + 3 + Math.floor(hash2(k, 4, 77) * (w - 6)); for (let j = py + h - 14; j < py + h; j++) if (hash2(k, j, 79) > 0.3) rect(x, X, j, 1, 1, '#2a4a50'); }
    rect(x, px + w - 8, py + 26, 4, 6, '#5a5a5e'); }
}

export function sueloTunel(t, fx, fy, px, py, n) {
  if (t === 'tnAnden') {
    const plank = Math.floor(fx * 3);
    let c = [92, 70, 52].map(k => k + n * 10 + (hash2(plank, 1, 5) - 0.5) * 14);
    if ((fx * 3) % 1 < 0.08) c = [40, 30, 24];
    if (fy % 1 > 0.92) c = [60, 60, 64];                                   // bordillo de hormigón
    return c;
  }
  if (t === 'tnCauce') {
    let c = [70, 66, 62].map(k => k + n * 10);
    const crack = Math.abs(Math.sin(fx * 3.1 + Math.sin(fy * 4) * 1.5)) < 0.05 || Math.abs(Math.sin(fy * 5.3 + fx * 0.7)) < 0.04;
    if (crack) c = [38, 34, 30];
    else if (hash2(Math.floor(fx * 3), Math.floor(fy * 3), 17) > 0.75) c = [58, 52, 44].map(k => k + n * 6);   // barro seco
    if (fy > 3.5 && hash2(Math.floor(fx * 4), Math.floor(fy * 4), 23) > 0.85) c = [40, 52, 56];                  // charcos que no estaban
    return c;
  }
  return null;
}

export const TUNEL_PAINTERS = {};
