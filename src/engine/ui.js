// ===== Interfaz (DOM): HUD, diálogos, bocadillos, inventario, menús, fundidos =====
import { toS } from '../iso.js';
import { fmt } from '../data/tiendas.js';
import { wait } from '../util.js';

const $ = id => document.getElementById(id);
export class UI {
  constructor(g) {
    this.g = g; this.bubbles = []; this.dlgOpen = false; this.invOpen = false; this.menuOpen = false;
    this.el = { clockDay: $('clk-day'), clockTime: $('clk-time'), clockW: $('clk-w'), clockM: $('clk-money'), fear: $('clk-fear'), fearBar: $('clk-fear-bar'), bat: $('clk-bat'), quest: $('quest'), qlist: $('qlist'), qtitle: $('qtitle'), prompt: $('prompt'), toasts: $('toasts'), bubbles: $('bubbles'), dlg: $('dlg'), face: $('dlg-face'), name: $('dlg-name'), text: $('dlg-text'), choices: $('dlg-choices'), next: $('dlg-next'), inv: $('inv'), menu: $('menu'), fade: $('fade'), card: $('card'), tv: $('tv'), hud: $('hud') };
    this.el.dlg.addEventListener('click', () => { this.clicked = true; });
    // el ratón solo elige en un menú si se mueve de verdad después de abrirlo (un cursor quieto encima no marca nada)
    this._mx = -1; this._my = -1; this._menuRaton = false;
    addEventListener('mousemove', e => { if (this.menuOpen && !this._menuRaton && (e.clientX !== this._mx || e.clientY !== this._my)) this._menuRaton = true; this._mx = e.clientX; this._my = e.clientY; });
  }
  hud(show) { this.el.hud.style.display = show ? '' : 'none'; }
  setClock(day, time, w, m, miedo = 0, bat = null) { if (this.el.fearBar) { const v = Math.round(miedo * 100) + '%'; if (this.el.fearBar.style.width !== v) { this.el.fearBar.style.width = v; this.el.fear.classList.toggle('alto', miedo > 0.7); } const bt = bat == null ? '' : '🔦 ' + Math.round(bat * 100) + '%'; if (this.el.bat.textContent !== bt) this.el.bat.textContent = bt; } if (m && this.el.clockM && this.el.clockM.textContent !== m) this.el.clockM.textContent = m; if (this.el.clockTime.textContent !== time) this.el.clockTime.textContent = time; if (this.el.clockDay.textContent !== day) this.el.clockDay.textContent = day; if (this.el.clockW.textContent !== w) this.el.clockW.textContent = w; }
  setQuest(title, items) {
    const html = items.map(i => `<li class="${i.done ? 'done' : ''}">${esc(i.text)}</li>`).join('');
    if (html !== this._q) { this._q = html; this.el.qlist.innerHTML = html; this.el.qtitle.textContent = title; this.el.quest.classList.remove('pulse'); void this.el.quest.offsetWidth; this.el.quest.classList.add('pulse'); }
  }
  prompt(text, key) {
    const t = text ? `<b>${this.g.input.usingPad ? 'A' : 'E'}</b> ${esc(text)}` : '';
    if (t !== this._p) { this._p = t; this.el.prompt.innerHTML = t; this.el.prompt.classList.toggle('show', !!text); }
  }
  toast(text, kind = '') {
    const d = document.createElement('div'); d.className = 'toast ' + kind; d.textContent = text; this.el.toasts.appendChild(d);
    setTimeout(() => d.classList.add('out'), 3200); setTimeout(() => d.remove(), 3800);
  }
  // ---------- bocadillos sobre personajes ----------
  bubble(ent, text, dur = 2.6, espera = 6) {
    // uno cada vez: si otro personaje cercano (menos de 4 casillas) ya tiene bocadillo, este espera su turno
    const cerca = this.bubbles.some(b => b.ent !== ent && Math.hypot(b.ent.x - ent.x, b.ent.y - ent.y) < 4);
    if (cerca) { this.cola = (this.cola || []).filter(q => q.ent !== ent); this.cola.push({ ent, text, dur, t: espera }); return; }
    this.bubbles = this.bubbles.filter(b => { if (b.ent === ent) { b.d.remove(); return false; } return true; });
    const d = document.createElement('div'); d.className = 'bubble'; d.textContent = text; this.el.bubbles.appendChild(d);
    this.bubbles.push({ ent, d, t: dur });
  }
  bubbleAt(x, y, text, dur) { this.bubble({ x, y, z: 30, fixed: true }, text, dur); }
  updateBubbles(dt) {
    const R = this.g.R;
    this.bubbles = this.bubbles.filter(b => {
      b.t -= dt;
      const e = b.ent;
      if (b.t <= 0 || (e.visible === false) || (!e.fixed && e.scene && e.scene !== this.g.sceneId)) { b.d.remove(); return false; }
      const [wx, wy] = toS(e.x, e.y, e.fixed ? e.z : 40);
      const [sx, sy] = R.toScreen(wx, wy);
      b.d.style.transform = `translate(${Math.round(sx)}px, ${Math.round(sy)}px) translate(-50%, -100%)`;
      b.d.style.opacity = Math.min(1, b.t * 3);
      return true;
    });
    // los que esperaban turno salen en cuanto no hay otro bocadillo cerca (y caducan si esperan demasiado)
    if (this.cola && this.cola.length) {
      const pend = this.cola; this.cola = [];
      for (const q of pend) { q.t -= dt; if (q.t > 0 && (q.ent.fixed || !q.ent.scene || q.ent.scene === this.g.sceneId)) this.bubble(q.ent, q.text, q.dur, q.t); }
    }
  }
  clearBubbles() { for (const b of this.bubbles) b.d.remove(); this.bubbles = []; this.cola = []; }
  // ---------- diálogo ----------
  async say(name, text, opt = {}) {
    const g = this.g, el = this.el;
    this.dlgOpen = true; el.dlg.hidden = false; el.dlg.classList.toggle('narr', !name);
    el.name.textContent = name || ''; el.choices.innerHTML = ''; el.next.style.visibility = 'hidden';
    const fx = el.face.getContext('2d'); fx.imageSmoothingEnabled = false; fx.clearRect(0, 0, 96, 96);
    if (opt.portrait) { el.face.style.display = ''; fx.drawImage(opt.portrait, 0, 0); } else el.face.style.display = 'none';
    el.text.textContent = '';
    let i = 0; this.clicked = false;
    while (i < text.length) {
      if (g.input.consume('act') || this.clicked) { this.clicked = false; break; }
      el.text.textContent = text.slice(0, ++i);
      if (i % 2 === 0 && text[i] !== ' ') g.audio.play('blip', { pitch: opt.pitch || 0 });
      await wait(text[i - 1] === '.' || text[i - 1] === '?' || text[i - 1] === '!' ? 90 : 18);
    }
    el.text.textContent = text;
    let res = 0;
    if (opt.choices) res = await this.choose(opt.choices);
    else { el.next.style.visibility = 'visible'; await this.waitAct(); }
    if (!opt.keep) { el.dlg.hidden = true; this.dlgOpen = false; }
    return res;
  }
  async waitAct() { this.clicked = false; while (true) { await wait(16); if (this.g.input.consume('act') || this.clicked) { this.clicked = false; this.g.audio.play('select'); return; } } }
  async choose(opts) {
    const g = this.g, el = this.el;
    let sel = 0, done = -1;
    el.choices.innerHTML = opts.map((o, i) => `<li data-i="${i}">${esc(o)}</li>`).join('');
    const lis = [...el.choices.children];
    const paint = () => lis.forEach((l, i) => l.classList.toggle('sel', i === sel));
    lis.forEach((l, i) => { l.onmouseenter = () => { sel = i; paint(); }; l.onclick = e => { e.stopPropagation(); done = i; }; });
    paint();
    while (done < 0) {
      await wait(16);
      if (g.input.consume('up')) { sel = (sel + opts.length - 1) % opts.length; paint(); g.audio.play('select'); }
      if (g.input.consume('down')) { sel = (sel + 1) % opts.length; paint(); g.audio.play('select'); }
      if (g.input.consume('act')) done = sel;
    }
    g.audio.play('confirm'); this.clicked = false;
    return done;
  }
  // ---------- inventario ----------
  toggleInv(force) {
    this.invOpen = force ?? !this.invOpen; this.el.inv.hidden = !this.invOpen;
    if (this.invOpen) { this.invTab = this.invTab || 'items'; this.renderInv(); }
  }
  renderInv() {
    const g = this.g, inv = g.inv, tab = this.invTab;
    const tabs = [['items', 'Objetos'], ['docs', 'Documentos'], ['col', 'Coleccionables'], ['notes', 'Cuaderno']];
    let body = '';
    const usables = ['linternaGus', 'linterna', 'pilas', 'cafe', 'tarta', 'batido', 'palomitas', 'velas', 'cinta'];
    if (tab === 'items') { this.invSel = Math.min(this.invSel || 0, Math.max(0, inv.items.length - 1)); body = `<p class="sub">Dinero: ${esc(fmt(g.money))}</p>` + (inv.items.length ? inv.items.map((id, i) => { const it = g.data.ITEMS[id], n = g.qty(id), u = usables.includes(id); return `<div class="card item${i === this.invSel ? ' sel' : ''}" data-i="${i}"><b>${esc(it.name)}${n > 1 ? ' ×' + n : ''}${u ? ' <small>· usar</small>' : ''}</b><span>${esc(it.desc)}</span></div>`; }).join('') : '<p class="empty">Bolsillos vacíos. Solo pelusa y un chicle.</p>'); }
    if (tab === 'docs') body = inv.docs.length ? inv.docs.map(id => { const d = g.data.DOCS[id]; return `<details class="card doc"><summary><b>${esc(d.title)}</b></summary><pre>${esc(d.text)}</pre></details>`; }).join('') : '<p class="empty">Aún no has encontrado documentos. Examina carteles, periódicos y papeles.</p>';
    if (tab === 'col') { const all = g.data.STICKERS; body = `<p class="sub">Pegatinas del cometa Halley: ${inv.col.length} / ${all.length}</p><div class="stickers">${all.map(s => `<div class="st ${inv.col.includes(s.id) ? 'got' : ''}"><i></i><span>${inv.col.includes(s.id) ? esc(s.name) : '???'}</span></div>`).join('')}</div>`; }
    if (tab === 'notes') body = inv.notes.length ? inv.notes.map(id => { const n = g.data.NOTES[id]; return `<div class="card note"><b>${esc(n.title)}</b><span>${esc(n.text)}</span><em>${esc(n.status)}</em></div>`; }).join('') : '<p class="empty">Cuaderno de criaturas. Las páginas están en blanco… por ahora.</p>';
    this.el.inv.innerHTML = `<div class="panel"><div class="tabs">${tabs.map(([k, n]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${n}</button>`).join('')}</div><div class="body">${body}</div><div class="hint">${g.input.usingPad ? 'LB/RB: pestañas · cruceta: elegir · A: usar · Y: cerrar' : 'A/D: pestañas · W/S: elegir · E: usar · F: linterna · I o Tab: cerrar'}</div></div>`;
    this.el.inv.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { this.invTab = b.dataset.t; this.renderInv(); });
    this.el.inv.querySelectorAll('.card.item').forEach(c => c.onclick = () => { this.invSel = +c.dataset.i; g.useItem(inv.items[this.invSel]); });
    const sel = this.el.inv.querySelector('.card.sel'); if (sel) sel.scrollIntoView({ block: 'nearest' });
  }
  invInput() {
    const g = this.g, order = ['items', 'docs', 'col', 'notes'];
    let i = order.indexOf(this.invTab);
    if (g.input.consume('left') || g.input.consume('zoomOut') || (g.input.padHeld.has('rueda') && g.input.consume('rueda'))) { this.invTab = order[(i + 3) % 4]; this.renderInv(); g.audio.play('select'); }
    if (g.input.consume('right') || g.input.consume('zoomIn')) { this.invTab = order[(i + 1) % 4]; this.renderInv(); g.audio.play('select'); }
    if (this.invTab === 'items' && g.inv.items.length) {
      if (g.input.consume('up')) { this.invSel = (this.invSel + g.inv.items.length - 1) % g.inv.items.length; this.renderInv(); g.audio.play('select'); }
      if (g.input.consume('down')) { this.invSel = (this.invSel + 1) % g.inv.items.length; this.renderInv(); g.audio.play('select'); }
      if (g.input.consume('act')) { g.useItem(g.inv.items[this.invSel]); return; }
    }
    if (g.input.consume('inv') || g.input.consume('menu') || g.input.consume('cancel')) this.toggleInv(false);
  }
  // ---------- menú de pausa ----------
  openMenu(items, title = 'Pausa') {
    this.menuOpen = true; this.menuItems = items; this.menuSel = 0; this.menuTitle = title; this._menuRaton = false;
    this.el.menu.hidden = false; this.renderMenu();
  }
  renderMenu() {
    const it = this.menuItems;
    this.el.menu.innerHTML = `<div class="panel"><h2>${esc(this.menuTitle)}</h2><ul>${it.map((m, i) => `<li data-i="${i}" class="${i === this.menuSel ? 'sel' : ''} ${m.info ? 'info' : ''}">${esc(typeof m.label === 'function' ? m.label() : m.label)}</li>`).join('')}</ul></div>`;
    this.el.menu.querySelectorAll('li').forEach(li => { const i = +li.dataset.i; li.onmouseenter = () => { if (this._menuRaton && !it[i].info) { this.menuSel = i; this.renderMenu(); } }; li.onclick = () => this.pickMenu(i); });
  }
  pickMenu(i) { const m = this.menuItems[i]; if (!m || m.info) return; this.g.audio.play('confirm'); m.fn && m.fn(); if (this.menuOpen) this.renderMenu(); }
  menuInput() {
    const g = this.g, n = this.menuItems.length;
    const move = d => { this._menuRaton = false; let s = this.menuSel; for (let k = 0; k < n; k++) { s = (s + d + n) % n; if (!this.menuItems[s].info) break; } this.menuSel = s; this.renderMenu(); g.audio.play('select'); };
    if (g.input.consume('up')) move(-1);
    if (g.input.consume('down')) move(1);
    if (g.input.consume('act')) this.pickMenu(this.menuSel);
    if (g.input.consume('menu') || g.input.consume('cancel')) this.closeMenu();
  }
  closeMenu() { this.menuOpen = false; this.el.menu.hidden = true; this.el.menu.classList.remove('title'); }
  // ---------- fundidos y tarjetas ----------
  async fade(to, ms = 600) { const f = this.el.fade; f.style.transition = `opacity ${ms}ms`; f.style.opacity = to; await wait(ms + 30); }
  async card(html, ms = 0) { const c = this.el.card; c.innerHTML = html; c.hidden = false; c.classList.add('show'); if (ms) await wait(ms); }
  hideCard() { this.el.card.hidden = true; this.el.card.classList.remove('show'); }
}
export function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
