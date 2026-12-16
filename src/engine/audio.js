// ===== Audio: música dinámica y efectos sintetizados con Web Audio =====
// Sistema híbrido: cualquier efecto o tema se puede sustituir por un archivo
// con audio.useFile('nombre', 'ruta.mp3') / audio.useMusicFile('tema', 'ruta.mp3').
import { clamp } from '../util.js';

const NOTE = n => 440 * Math.pow(2, (n - 69) / 12);
// Acordes: [raíz MIDI, tipo]
const CH = { maj: [0, 4, 7], min: [0, 3, 7], maj7: [0, 4, 7, 11], min7: [0, 3, 7, 10], sus: [0, 5, 7], dim: [0, 3, 6] };
const SONGS = {
  title: { bpm: 108, chords: [[57, 'min'], [53, 'maj'], [48, 'maj'], [55, 'maj']], drums: 'synthwave', arp: 'up', bass: 'eighths', pad: 0.9, arpVol: 0.5 },
  streetDay: { bpm: 104, chords: [[48, 'maj7'], [57, 'min7'], [53, 'maj7'], [55, 'sus']], drums: 'light', arp: 'updown', bass: 'groove', pad: 0.7, arpVol: 0.42 },
  streetNight: { bpm: 78, chords: [[52, 'min'], [48, 'maj'], [57, 'min'], [47, 'maj']], drums: 'none', arp: 'sparse', bass: 'whole', pad: 1, arpVol: 0.3 },
  video: { bpm: 92, chords: [[53, 'maj7'], [52, 'min7'], [50, 'min7'], [48, 'maj7']], drums: 'lofi', arp: 'sparse', bass: 'groove', pad: 0.6, arpVol: 0.35 },
  terror: { bpm: 60, chords: [[40, 'dim'], [41, 'min'], [40, 'dim'], [39, 'min']], drums: 'heart', arp: 'none', bass: 'drone', pad: 0.5, arpVol: 0 },
  cinema: { bpm: 72, chords: [[50, 'min7'], [55, 'maj7'], [48, 'maj7'], [45, 'min7']], drums: 'none', arp: 'sparse', bass: 'whole', pad: 0.9, arpVol: 0.4 },
  comics: { bpm: 116, chords: [[48, 'maj'], [53, 'maj'], [57, 'min'], [55, 'maj']], drums: 'light', arp: 'up', bass: 'eighths', pad: 0.5, arpVol: 0.35 },
  post: { bpm: 84, chords: [[53, 'maj7'], [50, 'min7'], [55, 'sus'], [48, 'maj7']], drums: 'lofi', arp: 'sparse', bass: 'whole', pad: 0.7, arpVol: 0.25 },
  casa: { bpm: 66, chords: [[48, 'maj7'], [45, 'min7'], [53, 'maj7'], [43, 'sus']], drums: 'none', arp: 'sparse', bass: 'whole', pad: 0.8, arpVol: 0.22 },
  casaNoche: { bpm: 60, chords: [[45, 'min7'], [41, 'maj7'], [48, 'maj7'], [44, 'dim']], drums: 'none', arp: 'sparse', bass: 'whole', pad: 0.9, arpVol: 0.18 },
  arcadeIn: { bpm: 132, chords: [[45, 'min'], [53, 'maj'], [48, 'maj'], [55, 'maj']], drums: 'synthwave', arp: 'up', bass: 'eighths', pad: 0.4, arpVol: 0.5 },
  tvshop: { bpm: 84, chords: [[45, 'min7'], [50, 'min7'], [43, 'maj7'], [48, 'maj7']], drums: 'lofi', arp: 'sparse', bass: 'whole', pad: 0.7, arpVol: 0.25 },
  spillway: { bpm: 96, chords: [[43, 'maj'], [48, 'maj'], [50, 'maj'], [43, 'maj']], drums: 'light', arp: 'updown', bass: 'groove', pad: 0.5, arpVol: 0.3 },
  pawn: { bpm: 72, chords: [[50, 'min'], [46, 'maj7'], [43, 'min7'], [45, 'sus']], drums: 'lofi', arp: 'sparse', bass: 'whole', pad: 0.8, arpVol: 0.22 },
  ferreteria: { bpm: 88, chords: [[43, 'maj'], [48, 'maj'], [50, 'maj'], [43, 'maj']], drums: 'lofi', arp: 'sparse', bass: 'groove', pad: 0.6, arpVol: 0.3 },
  colector: { bpm: 52, chords: [[38, 'min'], [37, 'dim'], [38, 'min'], [41, 'sus']], drums: 'none', arp: 'none', bass: 'drone', pad: 0.7, arpVol: 0 },
  diner: { bpm: 96, chords: [[48, 'maj'], [57, 'min'], [53, 'maj'], [55, 'maj']], drums: 'light', arp: 'updown', bass: 'groove', pad: 0.5, arpVol: 0.3 },
  silence: null,
};

export class Audio {
  constructor() { this.ready = false; this.files = {}; this.musicFiles = {}; this.song = null; this.nextSong = null; this.tension = 0; this.muffle = 0; this.vol = { music: 0.55, sfx: 0.8, amb: 0.7 }; }
  start() {
    if (this.ready) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const c = this.ctx = new AC();
    this.master = c.createGain(); this.master.gain.value = 0.9; this.master.connect(c.destination);
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 3; comp.connect(this.master);
    this.musicLP = c.createBiquadFilter(); this.musicLP.type = 'lowpass'; this.musicLP.frequency.value = 18000; this.musicLP.connect(comp);
    this.music = c.createGain(); this.music.gain.value = this.vol.music; this.music.connect(this.musicLP);
    this.sfx = c.createGain(); this.sfx.gain.value = this.vol.sfx; this.sfx.connect(comp);
    this.amb = c.createGain(); this.amb.gain.value = this.vol.amb; this.amb.connect(comp);
    // eco para arpegios y sustos
    this.delay = c.createDelay(1); this.delay.delayTime.value = 0.33; const fb = c.createGain(); fb.gain.value = 0.32;
    const dlp = c.createBiquadFilter(); dlp.frequency.value = 2400; this.delay.connect(dlp); dlp.connect(fb); fb.connect(this.delay); dlp.connect(this.music);
    this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.layers = { drums: this.gain(this.music, 1), arp: this.gain(this.music, 1), bass: this.gain(this.music, 1), pad: this.gain(this.music, 1), tension: this.gain(this.music, 0) };
    this.layers.arp.connect(this.delay);
    this.initAmbience();
    this.ready = true; this.step = 0; this.nextTime = c.currentTime + 0.1;
    this.timer = setInterval(() => this.schedule(), 25);
    for (const k in this.files) this.loadFile(k, this.files[k].url, false);
    for (const k in this.musicFiles) this.loadFile(k, this.musicFiles[k].url, true);
  }
  gain(dst, v) { const g = this.ctx.createGain(); g.gain.value = v; g.connect(dst); return g; }
  // ---------- archivos opcionales ----------
  useFile(name, url) { this.files[name] = { url }; if (this.ready) this.loadFile(name, url, false); }
  useMusicFile(song, url) { this.musicFiles[song] = { url }; if (this.ready) this.loadFile(song, url, true); }
  async loadFile(name, url, music) {
    try { const r = await fetch(url); const b = await this.ctx.decodeAudioData(await r.arrayBuffer()); (music ? this.musicFiles : this.files)[name].buf = b; } catch (e) { console.warn('audio file', name, e); }
  }
  playBuffer(buf, dst, vol = 1, loop = false) { const s = this.ctx.createBufferSource(); s.buffer = buf; s.loop = loop; const g = this.gain(dst, vol); s.connect(g); s.start(); return { s, g }; }

  // ---------- música ----------
  setSong(name) {
    if (!this.ready || this.song === name || this.nextSong === name) return;
    this.nextSong = name;
    const g = this.music.gain, t = this.ctx.currentTime;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.0001, t + 1.2);
    clearTimeout(this.swapT);
    this.swapT = setTimeout(() => {
      this.song = this.nextSong; this.nextSong = null; this.step = 0; this.nextTime = this.ctx.currentTime + 0.05;
      if (this.fileMusic) { try { this.fileMusic.s.stop(); } catch (e) { } this.fileMusic = null; }
      const mf = this.musicFiles[this.song]; if (mf && mf.buf) this.fileMusic = this.playBuffer(mf.buf, this.music, 1, true);
      const t2 = this.ctx.currentTime; g.cancelScheduledValues(t2); g.setValueAtTime(0.0001, t2); g.linearRampToValueAtTime(this.vol.music, t2 + 1.5);
    }, 1250);
  }
  setTension(v) { this.tension = clamp(v, 0, 1); if (this.ready) this.layers.tension.gain.setTargetAtTime(this.tension, this.ctx.currentTime, 0.5); }
  setMuffle(v) { this.muffle = v; if (this.ready) this.musicLP.frequency.setTargetAtTime(18000 - v * 16800, this.ctx.currentTime, 0.4); }
  schedule() {
    const c = this.ctx; const S = SONGS[this.song];
    while (this.nextTime < c.currentTime + 0.12) {
      if (S && !this.fileMusic) this.playStep(S, this.step, this.nextTime);
      if (this.tension > 0.05) this.tensionStep(this.step, this.nextTime);
      const bpm = S ? S.bpm : 80;
      this.nextTime += 60 / bpm / 4; this.step++;
    }
  }
  playStep(S, step, t) {
    const bar = Math.floor(step / 16) % S.chords.length, s = step % 16;
    const [root, type] = S.chords[bar], notes = CH[type].map(i => root + i);
    const L = this.layers, sp = 60 / S.bpm / 4;
    if (s === 0 && S.pad) this.pad(t, notes.map(n => n + 12), sp * 16, S.pad * 0.06, L.pad);
    if (S.bass === 'eighths' && s % 2 === 0) this.bass(t, root - 12, sp * 1.6, 0.16, L.bass);
    if (S.bass === 'groove' && [0, 3, 6, 8, 10, 14].includes(s)) this.bass(t, root - 12 + (s === 10 ? 7 : s === 14 ? 12 : 0), sp * 1.5, 0.15, L.bass);
    if (S.bass === 'whole' && s === 0) this.bass(t, root - 12, sp * 15, 0.13, L.bass, 400);
    if (S.bass === 'drone' && s === 0) this.bass(t, root - 12, sp * 16, 0.12, L.bass, 260);
    const ar = notes.concat(notes.map(n => n + 12));
    if (S.arp === 'up') this.blip(t, ar[s % ar.length] + 12, sp * 0.8, 0.05 * S.arpVol * 2, L.arp);
    if (S.arp === 'updown') { const seq = [0, 1, 2, 3, 4, 3, 2, 1]; if (s % 2 === 0) this.blip(t, ar[seq[(s / 2) % 8] % ar.length] + 12, sp * 1.4, 0.05 * S.arpVol * 2, L.arp); }
    if (S.arp === 'sparse' && [0, 6, 10].includes(s) && Math.random() > 0.3) this.blip(t, ar[Math.floor(Math.random() * ar.length)] + 24, sp * 3, 0.04 * S.arpVol * 2, L.arp, 'triangle');
    const D = S.drums;
    if (D === 'synthwave') { if (s % 4 === 0) this.kick(t, L.drums); if (s === 4 || s === 12) this.snare(t, L.drums, 0.22); if (s % 2 === 1) this.hat(t, L.drums, 0.05); }
    if (D === 'light') { if (s === 0 || s === 10) this.kick(t, L.drums, 0.5); if (s === 4 || s === 12) this.snare(t, L.drums, 0.12); if (s % 2 === 0) this.hat(t, L.drums, 0.03); }
    if (D === 'lofi') { if (s === 0 || s === 7 || s === 10) this.kick(t, L.drums, 0.45); if (s === 4 || s === 12) this.snare(t, L.drums, 0.09, 1400); if (s % 4 === 2) this.hat(t, L.drums, 0.025); }
    if (D === 'heart') { if (s === 0 || s === 3) this.kick(t, L.drums, 0.35, 60); }
  }
  tensionStep(step, t) {
    const s = step % 16, L = this.layers.tension;
    if (s === 0 && step % 32 === 0) this.pad(t, [37, 38, 49], 4, 0.05, L, 900);
    if (s % 8 === 0) this.kick(t, L, 0.25, 55);
    if (s === 6 && Math.random() < 0.3) this.blip(t, 85 + Math.floor(Math.random() * 3), 0.6, 0.02, L, 'sine');
  }
  // ---------- instrumentos ----------
  osc(type, f, t, dur, vol, dst, cut = 0) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f;
    let n = o; if (cut) { const lp = c.createBiquadFilter(); lp.frequency.value = cut; o.connect(lp); n = lp; }
    n.connect(g); g.connect(dst);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.start(t); o.stop(t + dur + 0.05); return o;
  }
  bass(t, n, dur, vol, dst, cut = 700) { const c = this.ctx, o = c.createOscillator(), lp = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.value = NOTE(n); lp.type = 'lowpass'; lp.Q.value = 6; lp.frequency.setValueAtTime(cut * 2.5, t); lp.frequency.exponentialRampToValueAtTime(cut * 0.5, t + dur); o.connect(lp); lp.connect(g); g.connect(dst); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.setTargetAtTime(0.0001, t + dur * 0.7, dur * 0.2); o.start(t); o.stop(t + dur + 0.3); }
  pad(t, notes, dur, vol, dst, cut = 1600) {
    const c = this.ctx, g = c.createGain(), lp = c.createBiquadFilter(); lp.frequency.value = cut; lp.connect(g); g.connect(dst);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.3); g.gain.linearRampToValueAtTime(0.0001, t + dur * 1.05);
    for (const n of notes) for (const det of [-7, 7]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = NOTE(n); o.detune.value = det; o.connect(lp); o.start(t); o.stop(t + dur * 1.1); }
  }
  blip(t, n, dur, vol, dst, type = 'square') { this.osc(type, NOTE(n), t, dur, vol, dst, 3200); }
  noiseHit(t, dur, vol, dst, type, f, q = 1) { const c = this.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; fl.type = type; fl.frequency.value = f; fl.Q.value = q; s.connect(fl); fl.connect(g); g.connect(dst); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.start(t, Math.random()); s.stop(t + dur + 0.05); return { s, fl, g }; }
  kick(t, dst, vol = 0.6, f0 = 120) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.15); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); o.connect(g); g.connect(dst); o.start(t); o.stop(t + 0.35); }
  snare(t, dst, vol = 0.2, f = 1800) { this.noiseHit(t, 0.18, vol, dst, 'bandpass', f, 0.8); this.osc('triangle', 190, t, 0.1, vol * 0.5, dst); }
  hat(t, dst, vol = 0.05) { this.noiseHit(t, 0.05, vol, dst, 'highpass', 7000); }

  // ---------- ambiente continuo ----------
  initAmbience() {
    const c = this.ctx;
    const loopNoise = (type, f, q) => { const s = c.createBufferSource(); s.buffer = this.noise; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = this.gain(this.amb, 0); s.connect(fl); fl.connect(g); s.start(); return g; };
    this.rainG = loopNoise('lowpass', 1600, 0.4);
    this.rain2 = loopNoise('highpass', 5000, 0.3);
    this.windG = loopNoise('lowpass', 380, 0.8);
    this.staticG = loopNoise('bandpass', 3200, 0.5);
    const hum = c.createOscillator(); hum.frequency.value = 60; hum.type = 'sawtooth'; const hl = c.createBiquadFilter(); hl.frequency.value = 180; this.humG = this.gain(this.amb, 0); hum.connect(hl); hl.connect(this.humG); hum.start();
    const eng = c.createOscillator(); eng.type = 'sawtooth'; eng.frequency.value = 48; const el = c.createBiquadFilter(); el.frequency.value = 300; this.engG = this.gain(this.amb, 0); eng.connect(el); el.connect(this.engG); eng.start(); this.engOsc = eng;
    this.ambT = 0;
  }
  // Llamado cada frame con el estado del mundo
  ambience(st, dt) {
    if (!this.ready) return;
    const t = this.ctx.currentTime, k = 0.3;
    const out = st.outdoor ? 1 : 0.35;
    this.rainG.gain.setTargetAtTime(st.rain * 0.5 * out, t, k);
    this.rain2.gain.setTargetAtTime(st.rain * 0.08 * out, t, k);
    this.windG.gain.setTargetAtTime((0.04 + st.storm * 0.25 + st.fog * 0.06) * out, t, k);
    this.humG.gain.setTargetAtTime(st.outdoor ? 0 : st.lightsOn ? 0.03 : 0.008, t, k);
    this.staticG.gain.setTargetAtTime(st.static || 0, t, 0.05);
    this.engG.gain.setTargetAtTime(st.engine || 0, t, 0.1); if (st.engine) this.engOsc.frequency.setTargetAtTime(44 + st.engine * 40, t, 0.2);
    this.ambT -= dt;
    if (this.ambT <= 0) {
      this.ambT = 0.4 + Math.random() * 1.6;
      if (st.outdoor && st.day > 0.5 && st.rain < 0.2 && Math.random() < 0.55) this.bird();
      if (st.outdoor && st.day < 0.3 && st.rain < 0.4 && Math.random() < 0.7) this.cricket();
    }
  }
  bird() { const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = this.gain(this.amb, 0); const f = 2400 + Math.random() * 1800; o.type = 'sine'; o.connect(g); const n = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) { const s = t + i * 0.11; o.frequency.setValueAtTime(f, s); o.frequency.exponentialRampToValueAtTime(f * 1.4, s + 0.06); g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(0.035, s + 0.02); g.gain.linearRampToValueAtTime(0.0001, s + 0.08); } o.start(t); o.stop(t + n * 0.11 + 0.1); }
  cricket() { const c = this.ctx, t = c.currentTime; for (let i = 0; i < 3; i++) this.osc('sine', 4300 + Math.random() * 300, t + i * 0.07, 0.04, 0.012, this.amb); }

  // ---------- efectos ----------
  play(name, opt = {}) {
    if (!this.ready) return;
    const f = this.files[name]; if (f && f.buf) { this.playBuffer(f.buf, this.sfx, opt.vol || 1); return; }
    const c = this.ctx, t = c.currentTime, S = this.sfx;
    switch (name) {
      case 'step': this.noiseHit(t, 0.05, opt.vol || 0.05, S, 'bandpass', opt.indoor ? 600 : opt.wet ? 2500 : 1200, 1.2); break;
      case 'blip': this.osc('square', 520 + Math.random() * 60 + (opt.pitch || 0), t, 0.03, 0.025, S, 2000); break;
      case 'select': this.osc('square', 660, t, 0.05, 0.04, S, 3000); break;
      case 'confirm': this.osc('square', 660, t, 0.06, 0.05, S, 3000); this.osc('square', 990, t + 0.06, 0.1, 0.05, S, 3000); break;
      case 'pickup': [784, 988, 1318].forEach((fq, i) => this.osc('square', fq, t + i * 0.07, 0.12, 0.05, S, 4000)); break;
      case 'quest': [523, 659, 784, 1046].forEach((fq, i) => this.osc('triangle', fq, t + i * 0.09, 0.3, 0.07, S)); break;
      case 'door': this.noiseHit(t, 0.25, 0.25, S, 'lowpass', 500); this.osc('triangle', 90, t, 0.2, 0.15, S); this.osc('sine', 1800, t + 0.02, 0.4, 0.03, S); this.osc('sine', 2400, t + 0.05, 0.4, 0.02, S); break;
      case 'gota': { const o = this.osc('sine', 1500, t, 0.09, opt.vol || 0.05, S); o.frequency.exponentialRampToValueAtTime(600, t + 0.08); break; } // gota de agua (casa de Jason)
      case 'switch': this.noiseHit(t, 0.03, 0.3, S, 'highpass', 3000); this.osc('square', 140, t, 0.03, 0.08, S); break;
      case 'thunder': { const n = this.noiseHit(t, 3.5, 0.7, S, 'lowpass', 300); n.fl.frequency.setValueAtTime(900, t); n.fl.frequency.exponentialRampToValueAtTime(80, t + 3); break; }
      case 'ring': for (let i = 0; i < 2; i++) for (let k = 0; k < 10; k++) { const s = t + i * 0.45 + k * 0.04; this.osc('square', 440, s, 0.03, 0.025, S, 2500); this.osc('square', 480, s + 0.02, 0.03, 0.025, S, 2500); } break;
      case 'static': this.noiseHit(t, opt.dur || 0.8, opt.vol || 0.3, S, 'bandpass', 2500, 0.4); break;
      case 'scare': { const o = c.createOscillator(), g = this.gain(S, 0.0001); o.type = 'sawtooth'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(1600, t + 0.5); g.gain.linearRampToValueAtTime(0.35, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4); o.connect(g); o.connect(this.delay); o.start(t); o.stop(t + 1.5); this.noiseHit(t, 1.2, 0.4, S, 'bandpass', 1800, 0.3); this.kick(t, S, 1, 90); break; }
      case 'sting': this.pad(t, [37, 38, 44, 50], 2.5, 0.12, S, 2400); this.kick(t, S, 0.8, 70); break;
      case 'horn': this.osc('square', 392, t, 0.35, 0.06, S, 1800); this.osc('square', 466, t, 0.35, 0.05, S, 1800); break;
      case 'tape': this.noiseHit(t, 0.08, 0.2, S, 'lowpass', 900); this.osc('square', 80, t + 0.08, 0.1, 0.1, S, 400); this.noiseHit(t + 0.3, 0.6, 0.05, S, 'bandpass', 3000); break;
      case 'coin': this.osc('square', 988, t, 0.08, 0.05, S); this.osc('square', 1318, t + 0.08, 0.25, 0.05, S); break;
      case 'arcade': [0, 4, 7, 12, 7, 4, 12, 16].forEach((n, i) => this.osc('square', NOTE(72 + n), t + i * 0.08, 0.07, 0.035, S, 5000)); break;
      case 'whisper': for (let i = 0; i < 5; i++) this.noiseHit(t + i * 0.18 + Math.random() * 0.1, 0.15, 0.06, S, 'bandpass', 900 + Math.random() * 1500, 4); break;
    }
  }
}
