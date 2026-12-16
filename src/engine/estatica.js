// ===== La Estática (REGLAS): Pip asomándose por un aparato =====
// Del aparato salen manos de nieve que agarran a quien está cerca. Una habitación con el aparato encendido es una
// zona de peligro hasta que se desenchufa. Jason, por su sangre Dalton, ve antes dónde va a salir cada mano: una
// marca de nieve en el suelo (con Jason en el grupo se ve siempre; si lo llevas a él, antes y más clara).
// Si una mano te agarra: el miedo sube, el personaje se queda aturdido un momento y la mano lo suelta.
// No hay game over. Uso: empezarEstatica(g, { x, y, alFin }) · updateEstatica(g, dt) · pararEstatica(g)
// · estaticaAturde(g) (mientras es true no se controla al personaje).
import { toS, WS } from '../iso.js';

let E = null;          // estado de la Estática activa
const U = WS * 2;      // tamaño de cada «píxel» de nieve en el mundo (las manos y la cara se ven bien grandes)
const AVISO = 1.0, AVISO_JASON = 1.35, SUBE = 0.45, ARRIBA = 0.6, RADIO_AGARRE = 0.62;

export const estaticaActiva = () => !!E;
export const estaticaAturde = g => !!E && E.aturdido > 0;
export function empezarEstatica(g, o) {
  pararEstatica(g);
  E = { scene: g.sceneId, x: o.x, y: o.y, t: 0, prox: 1.6, manos: [], aturdido: 0, agarres: 0, cara: null, alFin: o.alFin };
  g.audio.play('static', { dur: 1.2, vol: 0.3 });
}
export function pararEstatica(g) {
  if (!E) return;
  for (const m of E.manos) quitar(m);
  if (E.cara && !E.cara.destroyed) { E.cara.parent && E.cara.parent.removeChild(E.cara); E.cara.destroy(); }
  E = null;
}
function quitar(m) { for (const v of [m.g, m.marca]) if (v && !v.destroyed) { v.parent && v.parent.removeChild(v); v.destroy(); } }
const jasonEnGrupo = g => g.player.id === 'jason' || (g.st.pandilla && g.st.pandilla.ids.includes('jason'));

// Mano de nieve: palma y cinco dedos que se abren, hecha de píxeles que parpadean como la tele sin señal
function dibujarMano(gr, k, abierta) {
  gr.clear();
  const px = (x, y, a) => { gr.beginFill(Math.random() > 0.5 ? 0xffffff : 0x9aa8c8, a); gr.drawRect(x * U, y * U, U, U); gr.endFill(); };
  const alto = Math.round(14 * k);
  for (let y = 0; y < alto; y++) {                       // antebrazo saliendo del suelo
    for (let x = -2; x <= 2; x++) if (Math.random() > 0.25) px(x, -y, 0.55 + Math.random() * 0.4);
  }
  if (k < 0.6) return;
  const top = -alto;
  for (let y = 0; y < 5; y++) for (let x = -3; x <= 3; x++) if (Math.random() > 0.2) px(x, top - y, 0.7 + Math.random() * 0.3); // palma
  const abre = abierta ? 1.6 : 0.6;
  for (let d = -2; d <= 2; d++) for (let y = 0; y < 5 - Math.abs(d); y++) if (Math.random() > 0.2) px(Math.round(d * abre + d), top - 5 - y, 0.75); // dedos
}
// Cara de nieve sobre el aparato: dos ojos y una sonrisa demasiado grande
function dibujarCara(gr, t) {
  gr.clear();
  const a = 0.35 + 0.25 * Math.sin(t * 3);
  for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) {
    if (x * x + y * y > 50 || Math.random() < 0.45) continue;
    const ojo = (y === -2 || y === -3) && (Math.abs(x + 3) < 1.5 || Math.abs(x - 3) < 1.5);
    const boca = y >= 2 && y <= 3 && Math.abs(x) <= 5 && !(y === 2 && Math.abs(x) < 4);
    gr.beginFill(ojo || boca ? 0x101018 : 0xe8f0ff, ojo || boca ? 0.9 : a); gr.drawRect(x * U, y * U, U, U); gr.endFill();
  }
}

export function updateEstatica(g, dt) {
  if (!E) return;
  if (g.sceneId !== E.scene) { pararEstatica(g); return; }
  E.t += dt; E.aturdido = Math.max(0, E.aturdido - dt);
  const R = g.R, p = g.player;
  // cara sobre la radio
  if (!E.cara || E.cara.destroyed) { E.cara = new PIXI.Graphics(); E.cara.blendMode = PIXI.BLEND_MODES.ADD; R.glow.addChild(E.cara); }
  const [cx, cy] = toS(E.x, E.y, 34); E.cara.position.set(cx, cy); if (Math.random() < 0.5) dibujarCara(E.cara, E.t);
  if (Math.random() < dt * 1.5) g.audio.play('static', { dur: 0.25, vol: 0.12 });
  // nueva mano: apunta a donde está (o va a estar) el personaje que llevas
  E.prox -= dt;
  if (E.prox <= 0 && !g.ui.dlgOpen) {
    E.prox = Math.max(1.1, 2.0 - E.t * 0.03) + Math.random() * 0.5;
    const ox = (Math.random() - 0.5) * 1.2, oy = (Math.random() - 0.5) * 0.8;
    const b = g.scene.bounds, mx = Math.min(b.x1 - 0.4, Math.max(b.x0 + 0.4, p.x + ox)), my = Math.min(b.y1 - 0.4, Math.max(b.y0 + 0.6, p.y + oy));
    const jas = jasonEnGrupo(g), aviso = jas && p.id === 'jason' ? AVISO_JASON : AVISO;
    const m = { x: mx, y: my, t: -aviso, aviso, ve: jas, agarro: false, g: new PIXI.Graphics(), marca: new PIXI.Graphics() };
    m.g.blendMode = PIXI.BLEND_MODES.ADD; m.marca.blendMode = PIXI.BLEND_MODES.ADD;
    const [sx, sy] = toS(mx, my); m.g.position.set(sx, sy); m.marca.position.set(sx, sy);
    R.glow.addChild(m.marca); R.glow.addChild(m.g);
    E.manos.push(m);
  }
  for (const m of E.manos) {
    m.t += dt;
    // aviso: solo lo ve Jason (más claro si lo llevas a él)
    m.marca.clear();
    if (m.t < 0 && m.ve) {
      const k = 1 + m.t / m.aviso, fuerte = p.id === 'jason' ? 1 : 0.55;
      for (let i = 0; i < 46; i++) {
        const a = Math.random() * Math.PI * 2, r = 0.3 + Math.random() * 0.7;
        m.marca.beginFill(0xc8e0ff, (0.35 + 0.6 * k) * fuerte); m.marca.drawRect(Math.cos(a) * r * 11 * WS, Math.sin(a) * r * 4 * WS, U, U * 0.5); m.marca.endFill();
      }
    }
    // la mano sube, agarra y se hunde
    if (m.t >= 0) {
      const k = m.t < SUBE ? m.t / SUBE : m.t < SUBE + ARRIBA ? 1 : Math.max(0, 1 - (m.t - SUBE - ARRIBA) / 0.35);
      dibujarMano(m.g, k, m.t < SUBE + ARRIBA * 0.5);
      if (!m.agarro && m.t > SUBE * 0.6 && m.t < SUBE + ARRIBA && E.aturdido <= 0 && Math.hypot(p.x - m.x, (p.y - m.y) * 1.4) < RADIO_AGARRE) agarrar(g, m);
    }
  }
  for (const m of E.manos.filter(m => m.t > SUBE + ARRIBA + 0.4)) quitar(m);
  E.manos = E.manos.filter(m => m.t <= SUBE + ARRIBA + 0.4);
  if (E.aturdido > 0 && p.pose !== 'idle') p.setPose('idle');
}
function agarrar(g, m) {
  m.agarro = true; E.agarres++; E.aturdido = 1.2;
  g.st.miedo = Math.min(1, (g.st.miedo || 0) + 0.3);
  g.st.terror = Math.max(g.st.terror || 0, 0.6); setTimeout(() => { if (g.st.terror === 0.6) g.st.terror = 0; }, 1500);
  g.audio.play('static', { dur: 0.8, vol: 0.4 });
  const frases = { jason: '¡Está helada! ¡Suelta!', kevin: '¡AAAH! ¡Me ha cogido! ¡Me ha cogido!', danny: '¡Fría, fría, fría, FRÍA!', carla: '¡Quita! ¡Quita esa cosa!' };
  g.ui.bubble(g.player, frases[g.player.id] || '¡Suelta!', 1.6);
  if (E.agarres === 1) g.ui.toast('Una mano de nieve te ha agarrado: el miedo sube. ¡Llega al enchufe!', 'help');
}
// Desenchufar: se acaba la Estática
export async function desenchufar(g) {
  if (!E) return false;
  const fin = E.alFin; pararEstatica(g);
  g.audio.play('switch');
  if (fin) await fin(g);
  return true;
}
export const estadoEstatica = () => (E ? { manos: E.manos.length, agarres: E.agarres, aturdido: +E.aturdido.toFixed(2), t: +E.t.toFixed(1) } : null);
