// ===== Renderizador: PixiJS (WebGL) + iluminación por lightmap + post-proceso =====
// Orden de composición por frame:
//   1. lightmap  = color ambiente + luces (blend ADD)            -> RT luz
//   2. fondo     = suelo + edificios, x lightmap, + emisivos ADD -> RT fondo
//   3. objetos   = props + personajes ordenados por profundidad, x lightmap -> RT objetos
//   4. escena    = cielo, RT fondo, reflejos, RT objetos, halos, lluvia/niebla
//   5. shader de post-proceso (grano, viñeta, terror, destellos)
import { lightTexture, softTexture, streakTexture, splashTexture, reflectTexture, fogTexture, backdropTexture, starsTexture, cometTexture, gradientTexture } from '../art/props.js';
import { clamp, lerp } from '../util.js';
import { WS } from '../iso.js';

const FRAG = `
precision highp float;
varying vec2 vTextureCoord;
uniform sampler2D uSampler;
uniform vec4 inputSize;
uniform vec4 outputFrame;
uniform vec4 inputClamp;
uniform float uTime;
uniform float uGrain;
uniform float uVig;
uniform float uTerror;
uniform float uFlash;
uniform float uSat;
uniform vec3 uTint;
float rnd(vec2 c){ return fract(sin(dot(c, vec2(12.9898,78.233))) * 43758.5453); }
vec4 tex(vec2 uv){ return texture2D(uSampler, clamp(uv, inputClamp.xy, inputClamp.zw)); }
void main(){
  vec2 px = inputSize.zw;
  vec2 uv = vTextureCoord;
  vec2 sc = uv * inputSize.xy / outputFrame.zw;
  float glitch = step(0.9, rnd(vec2(floor(uTime*9.0), 3.0)));
  float w = uTerror * (sin(sc.y*30.0 + uTime*5.0)*1.2 + (rnd(vec2(floor(sc.y*70.0), floor(uTime*14.0)))-0.5)*14.0*glitch);
  uv.x += w * px.x;
  float ca = 0.6 + uTerror * 3.0;
  vec4 c = tex(uv);
  float r = tex(uv + vec2(ca*px.x, 0.0)).r;
  float b = tex(uv - vec2(ca*px.x, 0.0)).b;
  vec3 col = vec3(r, c.g, b);
  float l = dot(col, vec3(0.299,0.587,0.114));
  col = mix(vec3(l), col, uSat);
  col *= uTint;
  col = mix(col, vec3(l*1.3, l*0.5, l*0.55), uTerror*0.4);
  float d = distance(sc, vec2(0.5));
  col *= 1.0 - uVig * smoothstep(0.32, 0.95, d);
  col *= 1.0 - (0.04 + uTerror*0.2) * step(0.5, fract(sc.y*outputFrame.w/3.0));
  col += (rnd(sc*outputFrame.zw + fract(uTime*7.0)*100.0) - 0.5) * uGrain;
  col = mix(col, vec3(1.0), uFlash);
  gl_FragColor = vec4(col, 1.0);
}`;

export class Renderer {
  constructor(host) {
    PIXI.BaseTexture.defaultOptions.scaleMode = PIXI.SCALE_MODES.NEAREST;
    const app = this.app = new PIXI.Application({ resizeTo: window, backgroundColor: 0x06050b, antialias: false, resolution: 1, autoDensity: false, powerPreference: 'high-performance' });
    host.appendChild(app.view);
    // MULTIPLY que conserva el alfa del destino (si no, las capas en RT quedan opacas y tapan el cielo)
    const gl = app.renderer.gl;
    app.renderer.state.blendModes[PIXI.BLEND_MODES.MULTIPLY] = [gl.DST_COLOR, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE];
    const T = c => PIXI.Texture.from(c);
    this.tex = { light: T(lightTexture()), soft: T(softTexture()), streak: T(streakTexture()), splash: T(splashTexture()), reflect: T(reflectTexture()), fog: T(fogTexture()), stars: T(starsTexture()), comet: T(cometTexture()), grad: T(gradientTexture()) };
    const bd = backdropTexture(); this.tex.backdrop = T(bd.canvas); this.tex.backdropE = T(bd.emissive); this.antenna = bd.antenna;

    // --- contenedores de mundo (se renderizan a mano en RT) ---
    this.worldBack = new PIXI.Container();
    this.worldObj = new PIXI.Container(); this.worldObj.sortableChildren = true;
    this.backEmit = new PIXI.Container();
    this.lightRoot = new PIXI.Container();
    this.ambient = new PIXI.Sprite(PIXI.Texture.WHITE); this.lightRoot.addChild(this.ambient);
    this.lightsWorld = new PIXI.Container(); this.lightRoot.addChild(this.lightsWorld);
    this.lightPool = new PIXI.Container(); this.emit = new PIXI.Container();
    // interiores: luz de la calle por el escaparate, zonas en penumbra (MULTIPLY) y las luces que hay dentro de ellas
    this.winLight = new PIXI.Container(); this.shade = new PIXI.Container(); this.lightTop = new PIXI.Container();
    this.lightsWorld.addChild(this.winLight, this.lightPool, this.shade, this.lightTop, this.emit);
    this.makeRTs();
    this.lightSprite = new PIXI.Sprite(this.rt.light); this.lightSprite.blendMode = PIXI.BLEND_MODES.MULTIPLY;

    // --- escena visible ---
    const st = app.stage;
    this.sky = new PIXI.Container();
    this.skyTop = new PIXI.Sprite(PIXI.Texture.WHITE); this.skyGrad = new PIXI.Sprite(this.tex.grad);
    this.stars = new PIXI.TilingSprite(this.tex.stars, 512, 200);
    this.comet = new PIXI.Sprite(this.tex.comet); this.comet.anchor.set(0.5);
    this.backdrop = new PIXI.TilingSprite(this.tex.backdrop, 640, 180);
    this.backdropE = new PIXI.TilingSprite(this.tex.backdropE, 640, 180); this.backdropE.blendMode = PIXI.BLEND_MODES.ADD;
    this.sky.addChild(this.skyTop, this.skyGrad, this.stars, this.comet, this.backdrop, this.backdropE);
    this.backSprite = new PIXI.Sprite(this.rt.back);
    this.groundFx = new PIXI.Container();
    this.objSprite = new PIXI.Sprite(this.rt.obj);
    this.glow = new PIXI.Container();
    this.fx = new PIXI.Container();
    st.addChild(this.sky, this.backSprite, this.groundFx, this.objSprite, this.glow, this.fx);
    this.initWeatherFx();

    this.post = new PIXI.Filter(undefined, FRAG, { uTime: 0, uGrain: 0.035, uVig: 0.35, uTerror: 0, uFlash: 0, uSat: 1.05, uTint: new Float32Array([1, 1, 1]) });
    this.post.resolution = 1;
    st.filters = [this.post]; st.filterArea = app.screen;
    this.cam = { x: 0, y: 0, z: 3, tx: 0, ty: 0 };
    this.time = 0;
  }
  makeRTs() {
    const r = this.app.renderer, w = r.width, h = r.height;
    if (!this.rt) this.rt = { light: PIXI.RenderTexture.create({ width: w, height: h }), back: PIXI.RenderTexture.create({ width: w, height: h }), obj: PIXI.RenderTexture.create({ width: w, height: h }) };
    else for (const k in this.rt) this.rt[k].resize(w, h);
    this.rtW = w; this.rtH = h;
  }
  initWeatherFx() {
    this.drops = []; this.dropLayer = new PIXI.Container(); this.splashLayer = new PIXI.Container();
    for (let i = 0; i < 420; i++) { const s = new PIXI.Sprite(this.tex.streak); s.visible = false; this.dropLayer.addChild(s); this.drops.push({ s, x: Math.random(), y: Math.random(), v: 0.8 + Math.random() * 0.6 }); }
    this.splashes = []; for (let i = 0; i < 60; i++) { const s = new PIXI.Sprite(this.tex.splash); s.anchor.set(0.5); s.visible = false; this.splashLayer.addChild(s); this.splashes.push({ s, t: 0 }); }
    this.fog1 = new PIXI.TilingSprite(this.tex.fog, 256, 256); this.fog2 = new PIXI.TilingSprite(this.tex.fog, 256, 256);
    this.fog1.alpha = 0; this.fog2.alpha = 0;
    this.fx.addChild(this.splashLayer, this.fog1, this.dropLayer, this.fog2);
  }
  get W() { return this.app.renderer.width; }
  get H() { return this.app.renderer.height; }
  // coordenadas de mundo (px isométricos) -> pantalla
  toScreen(wx, wy) { return [(wx - this.cam.x) * this.cam.z + this.W / 2, (wy - this.cam.y) * this.cam.z + this.H / 2]; }

  frame(st, dt) {
    const r = this.app.renderer, W = r.width, H = r.height;
    if (W !== this.rtW || H !== this.rtH) this.makeRTs();
    this.time += dt;
    const z = this.cam.z, ox = Math.round(W / 2 - this.cam.x * z), oy = Math.round(H / 2 - this.cam.y * z);
    for (const c of [this.worldBack, this.worldObj, this.lightsWorld, this.groundFx, this.glow, this.backEmit]) { c.position.set(ox, oy); c.scale.set(z); }
    this.ambient.width = W; this.ambient.height = H; this.ambient.tint = st.ambient;

    r.render(this.lightRoot, { renderTexture: this.rt.light, clear: true });
    r.render(this.worldBack, { renderTexture: this.rt.back, clear: true });
    r.render(this.lightSprite, { renderTexture: this.rt.back, clear: false });
    r.render(this.backEmit, { renderTexture: this.rt.back, clear: false });
    r.render(this.worldObj, { renderTexture: this.rt.obj, clear: true });
    r.render(this.lightSprite, { renderTexture: this.rt.obj, clear: false });

    this.updateSky(st, W, H);
    this.updateWeatherFx(st, dt, W, H);
    const u = this.post.uniforms;
    u.uTime = this.time; u.uTerror = st.terror || 0; u.uFlash = st.flash || 0; u.uSat = st.sat ?? 1.05;
    u.uGrain = 0.03 + (st.terror || 0) * 0.08; u.uVig = 0.3 + (1 - st.dayF) * 0.25 + (st.terror || 0) * 0.3;
    u.uTint[0] = st.tint[0]; u.uTint[1] = st.tint[1]; u.uTint[2] = st.tint[2];
  }
  updateSky(st, W, H) {
    this.sky.visible = !!st.outdoor;
    if (!st.outdoor) return;
    const z = this.cam.z;
    this.skyTop.width = W; this.skyTop.height = H; this.skyTop.tint = st.skyTop;
    this.skyGrad.width = W; this.skyGrad.height = H * 0.9; this.skyGrad.tint = st.skyBottom;
    // horizonte: detrás de la fila de edificios, a la altura de la cámara
    // horizonte: un poco por encima de los tejados (vista lateral)
    const hzWorldY = -58 * WS;
    const hz = (hzWorldY - this.cam.y) * z + H / 2;
    const bh = 180 * z * WS;
    this.backdrop.width = W; this.backdrop.height = bh; this.backdrop.tileScale.set(z * WS); this.backdrop.y = Math.round(hz - bh);
    this.backdrop.tilePosition.x = Math.round(-this.cam.x * z * 0.3); this.backdrop.tint = st.backdropTint;
    this.backdropE.width = W; this.backdropE.height = bh; this.backdropE.tileScale.set(z * WS); this.backdropE.y = this.backdrop.y; this.backdropE.tilePosition.x = this.backdrop.tilePosition.x;
    this.backdropE.alpha = (1 - st.dayF) * (0.5 + 0.5 * Math.sin(this.time * 3) > 0.5 ? 1 : 0.15) * (st.power ? 1 : 1);
    this.stars.width = W; this.stars.height = Math.max(1, hz); this.stars.tileScale.set(z * 0.5); this.stars.tilePosition.x = -this.cam.x * z * 0.05;
    this.stars.alpha = clamp(1 - st.dayF * 1.4, 0, 1) * (1 - st.cloud);
    this.comet.scale.set(z * 0.6 * WS); this.comet.x = W * 0.72 - this.cam.x * z * 0.08 % W; this.comet.y = Math.max(40, hz - bh * 0.85);
    this.comet.alpha = clamp(1.15 - st.dayF * 1.4, 0, 1) * (1 - st.cloud * 0.9);
  }
  updateWeatherFx(st, dt, W, H) {
    this.fx.visible = !!st.outdoor;
    const rain = st.outdoor ? st.rain : 0, z = this.cam.z;
    const n = Math.floor(rain * this.drops.length);
    const wind = 0.18 + st.storm * 0.25;
    for (let i = 0; i < this.drops.length; i++) {
      const d = this.drops[i], s = d.s;
      if (i >= n) { s.visible = false; continue; }
      d.y += dt * d.v * 1.6; d.x += dt * d.v * wind * 0.9 * (H / W);
      if (d.y > 1) { d.y -= 1; d.x = Math.random(); }
      if (d.x > 1) d.x -= 1;
      s.visible = true; s.x = Math.round(d.x * W); s.y = Math.round(d.y * H); s.scale.set(z * 0.6, z * (0.8 + d.v * 0.6)); s.skew.x = -wind * 0.9; s.alpha = 0.55;
    }
    for (const sp of this.splashes) {
      if (sp.t > 0) { sp.t -= dt; sp.s.alpha = sp.t * 4; sp.s.scale.set(z * (1.4 - sp.t * 2)); if (sp.t <= 0) sp.s.visible = false; }
      else if (Math.random() < rain * 0.25) { sp.t = 0.25; sp.s.visible = true; sp.s.x = Math.random() * W; sp.s.y = H * 0.15 + Math.random() * H * 0.85; }
    }
    const fog = st.outdoor ? st.fog : 0;
    this.fog1.width = W; this.fog1.height = H; this.fog2.width = W; this.fog2.height = H;
    this.fog1.tileScale.set(z * 1.6); this.fog2.tileScale.set(z * 2.4);
    this.fog1.tilePosition.set(-this.cam.x * z * 0.9 + this.time * 6 * z, -this.cam.y * z * 0.9);
    this.fog2.tilePosition.set(-this.cam.x * z * 1.1 - this.time * 10 * z, -this.cam.y * z * 1.1 + this.time * 2);
    this.fog1.alpha = fog * 0.55; this.fog2.alpha = fog * 0.35;
    this.fog1.tint = this.fog2.tint = st.fogTint;
  }
}
