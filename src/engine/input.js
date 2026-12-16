// ===== Entrada: teclado, ratón y mando (Gamepad API) =====
const KEYMAP = {
  ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  ShiftLeft: 'run', ShiftRight: 'run', KeyE: 'act', Space: 'act', Enter: 'act', NumpadEnter: 'act',
  Escape: 'menu', KeyP: 'menu', KeyI: 'inv', Tab: 'inv', KeyQ: 'cancel', Backspace: 'cancel',
  KeyF: 'light', KeyL: 'light', Equal: 'zoomIn', NumpadAdd: 'zoomIn', Minus: 'zoomOut', NumpadSubtract: 'zoomOut', KeyX: 'cancel', KeyM: 'quest',
};
const KEYMAP2 = { KeyQ: 'rueda' }; // segunda acción de una tecla (Q: cancelar y, mantenida, rueda de personaje)
export class Input {
  constructor() {
    this.held = new Set(); this.pressed = new Set(); this.padHeld = new Set();
    this.axis = [0, 0]; this.usingPad = false; this.wheel = 0;
    addEventListener('keydown', e => {
      const a = KEYMAP[e.code]; if (!a) return;
      const a2 = KEYMAP2[e.code]; if (a2) { if (!this.held.has(a2)) this.pressed.add(a2); this.held.add(a2); }
      if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (!this.held.has(a)) this.pressed.add(a);
      this.held.add(a); this.usingPad = false;
    });
    addEventListener('keyup', e => { const a = KEYMAP[e.code]; if (a) this.held.delete(a); const a2 = KEYMAP2[e.code]; if (a2) this.held.delete(a2); });
    addEventListener('blur', () => this.held.clear());
    addEventListener('wheel', e => { this.wheel += Math.sign(e.deltaY); }, { passive: true });
  }
  // Mando estándar: stick izq / cruceta mover, A acción, B correr/cancelar, Y inventario, Start menú, LB rueda/zoom, RB zoom
  pollPad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const p = [...pads].find(Boolean);
    const now = new Set(); let ax = 0, ay = 0;
    if (p) {
      const b = i => p.buttons[i] && p.buttons[i].pressed;
      ax = Math.abs(p.axes[0]) > 0.25 ? p.axes[0] : 0; ay = Math.abs(p.axes[1]) > 0.25 ? p.axes[1] : 0;
      if (b(12)) ay = -1; if (b(13)) ay = 1; if (b(14)) ax = -1; if (b(15)) ax = 1;
      if (b(0)) now.add('act'); if (b(1)) { now.add('run'); now.add('cancel'); } if (b(3)) now.add('inv'); if (b(9)) now.add('menu'); if (b(8)) now.add('quest');
      if (b(6)) now.add('light'); if (b(4)) now.add('rueda'); /* LB: mantener = rueda; toque corto = zoom (engine/pandilla.js) */ if (b(5)) now.add('zoomIn'); if (b(2)) now.add('run');
      if (ay < -0.5) now.add('up'); if (ay > 0.5) now.add('down'); if (ax < -0.5) now.add('left'); if (ax > 0.5) now.add('right');
      if (now.size || ax || ay) this.usingPad = true;
    }
    for (const a of now) if (!this.padHeld.has(a)) this.pressed.add(a);
    this.padHeld = now; this.padAxis = [ax, ay];
  }
  update() {
    this.pollPad();
    let x = 0, y = 0;
    if (this.down('left')) x -= 1; if (this.down('right')) x += 1; if (this.down('up')) y -= 1; if (this.down('down')) y += 1;
    if (this.padAxis && (this.padAxis[0] || this.padAxis[1])) { x = this.padAxis[0]; y = this.padAxis[1]; }
    const l = Math.hypot(x, y); this.axis = l > 1 ? [x / l, y / l] : [x, y];
    if (this.wheel) { this.pressed.add(this.wheel > 0 ? 'zoomOut' : 'zoomIn'); this.wheel = 0; }
  }
  down(a) { return this.held.has(a) || this.padHeld.has(a); }
  hit(a) { return this.pressed.has(a); }
  consume(a) { const h = this.pressed.has(a); this.pressed.delete(a); return h; }
  endFrame() { this.pressed.clear(); }
}
