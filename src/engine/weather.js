// ===== Tiempo, clima y color ambiente =====
import { clamp, lerp, smooth, lerpColor, rgbNum } from '../util.js';

const DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
export class Clock {
  constructor() { this.day = 1; this.t = 16 * 60; this.speed = 1; this.paused = false; this.cap = null; }
  update(dt) { if (this.paused) return; this.t += dt * this.speed; if (this.cap != null && this.t > this.cap) this.t = this.cap; }
  get hourAbs() { return this.t / 60; }
  get hour() { return (this.t / 60) % 24; }
  get label() { const m = Math.floor(this.t) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; }
  get dateLabel() {
    const extra = Math.floor(this.t / 1440); const d = 3 + extra + (this.day - 1);  // jueves 3 de abril de 1986
    return `Día ${this.day} · ${DAYS[(4 + extra + this.day - 1) % 7]} ${d} de abril de 1986`;
  }
}

// Curva de color ambiente por hora (r,g,b 0..1)
const AMB = [
  [0, [0.12, 0.13, 0.26]], [4.5, [0.13, 0.14, 0.27]], [6, [0.45, 0.38, 0.5]], [7, [0.85, 0.72, 0.62]], [8.5, [1, 0.97, 0.92]],
  [16, [1, 0.97, 0.9]], [18, [1, 0.88, 0.72]], [19.1, [0.98, 0.66, 0.5]], [19.8, [0.62, 0.45, 0.6]], [20.4, [0.32, 0.3, 0.5]], [21.2, [0.17, 0.18, 0.34]], [24, [0.12, 0.13, 0.26]],
];
const SKY = [
  [0, 0x070a1c, 0x141a3a], [5, 0x0a0e24, 0x2a2440], [6.3, 0x3a4a80, 0xf0a080], [8, 0x5aa0e8, 0xbfe0f8], [17.5, 0x5a9ae0, 0xc0e0f6],
  [19, 0x5a6ab8, 0xffb070], [19.8, 0x3a3a80, 0xff7a70], [20.5, 0x1a1c48, 0x6a4a78], [21.5, 0x0a0c22, 0x1a1e40], [24, 0x070a1c, 0x141a3a],
];
function sample(tab, h, lerpFn) {
  for (let i = 0; i < tab.length - 1; i++) { const a = tab[i], b = tab[i + 1]; if (h >= a[0] && h <= b[0]) { const t = (h - a[0]) / (b[0] - a[0]); return lerpFn(a, b, t); } }
  return lerpFn(tab[0], tab[0], 0);
}

export class Weather {
  constructor() { this.mode = 'auto'; this.rain = 0; this.storm = 0; this.fog = 0; this.cloud = 0; this.wet = 0; this.flash = 0; this.nextBolt = 8; this.target = { rain: 0, storm: 0, fog: 0, cloud: 0 }; }
  // Guion del clima del Día 1 (horas absolutas: 27 = 3:00 del día siguiente)
  scripted(h) {
    if (h < 19.4) return { rain: 0, storm: 0, fog: 0, cloud: 0.1 };
    if (h < 20.6) return { rain: 0, storm: 0, fog: 0.12, cloud: 0.25 };
    if (h < 21.4) return { rain: 0.75, storm: 0.1, fog: 0.1, cloud: 0.95 };
    if (h < 23.2) return { rain: 0.95, storm: 0.7, fog: 0.05, cloud: 1 };
    if (h < 25.5) return { rain: 0.6, storm: 0.15, fog: 0.15, cloud: 1 };
    if (h < 27.3) return { rain: 0.25, storm: 0, fog: 0.45, cloud: 0.9 };
    return { rain: 0.3, storm: 0.1, fog: 0.8, cloud: 1 };
  }
  update(dt, hourAbs, audio) {
    const T = this.mode === 'auto' ? this.scripted(hourAbs)
      : { clear: { rain: 0, storm: 0, fog: 0, cloud: 0 }, rain: { rain: 0.8, storm: 0.1, fog: 0.1, cloud: 1 }, storm: { rain: 1, storm: 0.9, fog: 0.05, cloud: 1 }, fog: { rain: 0, storm: 0, fog: 0.9, cloud: 0.6 } }[this.mode];
    const k = Math.min(1, dt * 0.25);
    this.rain = lerp(this.rain, T.rain, k); this.storm = lerp(this.storm, T.storm, k); this.fog = lerp(this.fog, T.fog, k * 0.6); this.cloud = lerp(this.cloud, T.cloud, k);
    this.wet = clamp(this.wet + (this.rain > 0.15 ? dt * 0.05 * this.rain : -dt * 0.006), 0, 1);
    this.flash = Math.max(0, this.flash - dt * 3.5);
    if (this.storm > 0.3) {
      this.nextBolt -= dt;
      if (this.nextBolt <= 0) { this.flash = 0.9; this.nextBolt = 6 + Math.random() * 14 / this.storm; setTimeout(() => audio && audio.play('thunder'), 300 + Math.random() * 1200); }
    }
  }
  get raining() { return this.rain > 0.2; }
  get label() { if (this.storm > 0.4) return 'Tormenta'; if (this.rain > 0.2) return 'Lluvia'; if (this.fog > 0.4) return 'Niebla'; if (this.cloud > 0.6) return 'Nublado'; return 'Despejado'; }
}

// Calcula todo el estado de iluminación/color para el renderizador
export function environment(clock, weather, scene, story) {
  const h = clock.hour;
  const a = sample(AMB, h, (A, B, t) => A[1].map((v, i) => lerp(v, B[1][i], t)));
  const dayF = clamp((a[0] + a[1] + a[2]) / 3, 0, 1);
  const night = clamp(1 - (dayF - 0.18) / 0.62, 0, 1);
  const wdim = 1 - weather.cloud * 0.18 - weather.rain * 0.12 - weather.storm * 0.08;
  let amb = a.map(v => v * wdim);
  amb[2] += weather.rain * 0.03;
  const out = scene.outdoor;
  if (!out) {
    const on = story.lightsOn && story.power;
    // de día, luz blanca; de noche, más oscuro y cálido (las lámparas y pantallas hacen el resto). scene.ambiente lo ajusta
    const A = scene.ambiente || {}, D = A.dia || [0.84, 0.82, 0.84], N = A.noche || [0.42, 0.36, 0.38];
    amb = on ? D.map((v, i) => lerp(v, N[i], night)) : [0.1 + dayF * 0.08, 0.1 + dayF * 0.08, 0.17 + dayF * 0.1];
  }
  if (!out && scene.ambAt) amb = scene.ambAt(dayF, story.lightsOn && story.power); // interiores con luz propia (casa de Jason)
  if (story.blackout && out) amb = amb.map(v => v * 0.75);
  const flash = out ? weather.flash : weather.flash * 0.25;
  amb = amb.map(v => clamp(v + flash * 0.9, 0, 1));
  const sk = sample(SKY, h, (A, B, t) => [lerpColor(A[1], B[1], t), lerpColor(A[2], B[2], t)]);
  const grey = 0x404650;
  const skyTop = lerpColor(sk[0], grey & 0x2a2e38, weather.cloud * 0.6), skyBottom = lerpColor(sk[1], 0x3a3e4a, weather.cloud * 0.65);
  const warm = h > 17.5 && h < 20.2 ? smooth(17.5, 19, h) * (1 - smooth(19.5, 20.2, h)) : 0;
  const tint = [1 + warm * 0.06, 1, 1 - warm * 0.08 + night * 0.04];
  return {
    ambient: rgbNum(...amb), dayF, night, outdoor: out, rain: weather.rain, storm: weather.storm, fog: weather.fog, cloud: weather.cloud, wet: weather.wet,
    skyTop, skyBottom, backdropTint: lerpColor(rgbNum(...amb.map(v => v * 0.9)), 0x8890a8, 0.15 * dayF), fogTint: lerpColor(0x6a7090, 0xe8eef8, dayF),
    flash: flash * 0.35, tint, sat: 1.05 - weather.rain * 0.12,
  };
}
