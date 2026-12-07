import { useEffect, useRef } from 'react';
import FadeIn from './FadeIn';
import { useT } from '../i18n';

declare global {
  interface Window {
    __faceEngine?: boolean;
  }
}

type Extra = {
  jolt?: [number, number, number, number, number];
  lean?: [number, number];
  call?: (now: number) => void;
  wake?: number;
};
type Step = [string, number, number, Extra?] | [string, number, number];
type Grip = false | 'on' | 'pull' | 'off';
type Brush = { u: number; v: number; list: [number, number, number, number][]; px: number; py: number };

/**
 * The living portrait engine, ported from the original script.
 * Logic, constants and numbers are unchanged. Additions only: TypeScript types, a `dead` flag,
 * and tracking of every listener / observer / frame / timer / GL object so React can tear it down.
 * Returns a stop function, or null when WebGL is unavailable (the static <img> then stays visible).
 */
function startEngine(): (() => void) | null {
  const cleanups: (() => void)[] = [];
  let dead = false;
  let rafId = 0;
  const on = (t: EventTarget, type: string, fn: (e: any) => void, opts?: AddEventListenerOptions) => {
    t.addEventListener(type, fn, opts);
    cleanups.push(() => t.removeEventListener(type, fn, opts));
  };

  // ===== LIVING PORTRAIT =====
  // A photo-like head on a soft sheet. Every expression, gaze and blink is a separately generated
  // picture of the same face; the code only decides which one to show and makes the skin move.
  const SHEETW = innerWidth < 760 ? 640 : 1024;
  void SHEETW; // kept from the original engine, which does not read it
  const url = (id: string) => '/portrait/' + id + '.webp'; // Jay's own pictures, served from public/portrait/
  const IDS: Record<string, string> = {"left": "left", "closed": "closed", "shock": "shock", "tongue": "tongue", "right": "right", "downleft": "downleft", "upright": "upright", "up": "up", "downright": "downright", "down": "down", "half": "half", "cross": "cross", "angry": "angry", "scrunch": "scrunch", "winkr": "winkr", "winkl": "winkl", "raised": "raised", "puff": "puff", "laugh": "laugh", "yawn": "yawn", "grin": "grin", "kiss": "kiss", "cry": "cry", "smug": "smug", "scared": "scared", "fish": "fish", "blue": "blue", "dizzy": "dizzy", "blonde": "blonde", "pink": "pink", "wind": "wind", "sse": "sse", "nnw": "nnw", "ese": "ese", "ene": "ene", "wnw": "wnw", "ssw": "ssw", "wsw": "wsw", "ouch": "ouch", "deadpan": "deadpan", "yawn1": "yawn1", "yawn2": "yawn2", "whistle1": "whistle1", "nne": "nne", "yawn4": "yawn4", "sneeze1": "sneeze1", "gum1": "gum1", "gum2": "gum2", "whistle2": "whistle2", "sneeze2": "sneeze2", "gum3": "gum3", "gumpop": "gumpop", "hearts": "hearts", "stars": "stars", "snore": "snore", "shy": "shy", "sick": "sick", "rest": "rest"};

  // sixteen gaze directions plus half and closed lids: each is a whole picture of him, swapped like any other face
  const RING = ['e', 'ene', 'ne', 'nne', 'n', 'nnw', 'nw', 'wnw', 'w', 'wsw', 'sw', 'ssw', 's', 'sse', 'se', 'ese'];
  const EYEFILE: Record<string, string> = {e: 'right', ene: 'ene', ne: 'upright', nne: 'nne', n: 'up', nnw: 'nnw', nw: 'wnw', wnw: 'wnw', w: 'left', wsw: 'wsw', sw: 'downleft', ssw: 'ssw', s: 'down', sse: 'sse', se: 'downright', ese: 'ese', half: 'half', closed: 'closed'};
  const HAIRS = ['pink', 'blue', 'blonde'];

  const OVER = 1.7, N = 72, M = N + 1, SPAN = OVER / N, ORIGIN = .5 - OVER / 2;
  const WOBBLE = 2.3 * 2 * Math.PI, REACH = .085 / SPAN, C = REACH * WOBBLE, GAMMA = 2 * .14 * WOBBLE, NU = .2 * C;

  const wrapEl = document.getElementById('magnetWrap') as HTMLDivElement | null, canvasEl = document.getElementById('faceGl') as HTMLCanvasElement | null, layer = document.getElementById('faceProps');
  const flyEl = document.getElementById('faceFly') as unknown as SVGSVGElement | null, handEl = document.getElementById('faceHand') as unknown as SVGSVGElement | null;
  if (!wrapEl || !canvasEl || !layer || !flyEl || !handEl) return null;
  const glCtx = canvasEl.getContext('webgl', {alpha: true, premultipliedAlpha: true, antialias: true});
  if (!glCtx) return null;
  // non-null from here on (rebound so TypeScript keeps the narrowing inside closures)
  const wrap: HTMLDivElement = wrapEl, canvas: HTMLCanvasElement = canvasEl, fly: SVGSVGElement = flyEl, hand: SVGSVGElement = handEl;
  const gl: WebGLRenderingContext = glCtx;
  window.__faceEngine = true;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const glObjects: { shaders: WebGLShader[]; buffers: WebGLBuffer[]; textures: WebGLTexture[] } = { shaders: [], buffers: [], textures: [] };
  const newBuffer = () => { const b = gl.createBuffer()!; glObjects.buffers.push(b); return b; };

  const VS = `attribute vec2 a, d; attribute float s; varying vec2 vUv; varying float vS;
      uniform vec2 lean; uniform float overS;
      void main(){ vUv = a; vS = s; vec2 p = a + d + lean; gl_Position = vec4(vec2(p.x-.5, .5-p.y)*2./overS, 0., 1.); }`;
  const FS = `precision highp float; varying vec2 vUv; varying float vS;
      uniform sampler2D faceA, faceB;
      uniform float fade;
      void main(){
        if(vUv.x<0.||vUv.y<0.||vUv.x>1.||vUv.y>1.){ gl_FragColor = vec4(0.); return; }
        vec4 c = mix(texture2D(faceA,vUv), texture2D(faceB,vUv), fade);
        if(c.a<.004){ gl_FragColor = vec4(0.); return; }
        gl_FragColor = vec4(c.rgb*vS, c.a);
      }`;
  const sh = (t: number, s: string) => { const o = gl.createShader(t)!; glObjects.shaders.push(o); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(pr); gl.useProgram(pr);
  const U: Record<string, WebGLUniformLocation | null> = {over_: gl.getUniformLocation(pr, 'overS')};
  for (const n of ['lean', 'faceA', 'faceB', 'fade']) U[n] = gl.getUniformLocation(pr, n);
  gl.uniform1f(U.over_, OVER);
  gl.uniform1i(U.faceA, 0); gl.uniform1i(U.faceB, 1);

  // ---- the sheet: a damped wave equation on the displacement of each node ----
  const count = M * M, ux = new Float32Array(count), uy = new Float32Array(count), vx = new Float32Array(count), vy = new Float32Array(count);
  const rest = new Float32Array(count * 2), dyn = new Float32Array(count * 3);
  const sx = new Float32Array(count), sy = new Float32Array(count);
  for (let j = 0, k = 0; j < M; j++) for (let i = 0; i < M; i++) { rest[k++] = ORIGIN + i * SPAN; rest[k++] = ORIGIN + j * SPAN; }
  const idx = new Uint16Array(N * N * 6);
  for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * M + i, b = a + 1, c = a + M, d = c + 1; idx[k++] = a; idx[k++] = c; idx[k++] = b; idx[k++] = b; idx[k++] = c; idx[k++] = d; }
  gl.bindBuffer(gl.ARRAY_BUFFER, newBuffer()); gl.bufferData(gl.ARRAY_BUFFER, rest, gl.STATIC_DRAW);
  const aa = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(aa); gl.vertexAttribPointer(aa, 2, gl.FLOAT, false, 0, 0);
  const dynBuf = newBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf); gl.bufferData(gl.ARRAY_BUFFER, dyn, gl.DYNAMIC_DRAW);
  const ad = gl.getAttribLocation(pr, 'd'), as = gl.getAttribLocation(pr, 's');
  gl.enableVertexAttribArray(ad); gl.vertexAttribPointer(ad, 2, gl.FLOAT, false, 12, 0);
  gl.enableVertexAttribArray(as); gl.vertexAttribPointer(as, 1, gl.FLOAT, false, 12, 8);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, newBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);

  // state (declared before the functions that use it; values as in the original)
  let ready = false, alphaMap: Uint8ClampedArray | null = null, tStart = 0, last = performance.now();
  let mx = 0, my = 0, pu = .5, pv = .5, onHead = false, zone: string | null = null, zoneSince = 0;
  let lastInput = -1e9, awake = false, pressed = false, downAt = 0, downU = 0, downV = 0, lastX = 0, lastY = 0, speed = 0, shake = 0;
  let moodFace: string | null = null, moodUntil = 0, pulls: number[] = [], lookAt: (() => number[]) | null = null;
  let act: Step[] | null = null, actI = 0, actT = 0, rotation: string[] = [], nextIdle = 30000;
  let faceA = 'rest', faceB = 'rest', fadeT = 0, fadeMs = 1;
  let logical = 'rest', logicalMs = 70, eyeNow = 'rest', eyeNowMs = 40;
  let nextBlink = 0, blinkStep = -1, blinkT = 0;
  let leanX = 0, leanY = 0, lvX = 0, lvY = 0, wantLean: [number, number] = [0, 0];
  let hairI = -1;   // -1 is his own hair, then each colour in turn
  const pullNow = [0, 0];
  let wantEyes: string | null = null, handHeld = false, handFrom = [1.4, .9], handTo = [1.4, .9], flyFrom = [1.4, 0], flyTo = [1.4, 0], moveT = 0, moveMs = 1;
  let handGrip: Grip = false;
  let flyPos = [1.4, 0], visible = true;

  // a handful of skin: nodes near the point follow the hand, fully at the centre
  let brush: Brush | null = null;
  function takeHold(u: number, v: number, radius = .22) {
    const list: [number, number, number, number][] = [];
    for (let k = 0; k < count; k++) {
      const dx = rest[k * 2] + ux[k] - u, dy = rest[k * 2 + 1] + uy[k] - v, w = Math.exp(-(dx * dx + dy * dy) / (radius * radius));
      if (w > .02) list.push([k, w, ux[k], uy[k]]);
    }
    brush = {u, v, list, px: 0, py: 0};
  }
  // The sheet must never fold over itself: overlapping triangles draw as a comb of cuts.
  // Every frame, whatever the physics did, each row and column is forced back into order
  // with a minimum gap between neighbours, so the picture can squash but never cross.
  const GAP = SPAN * .34, lineA = new Float32Array(M), lineB = new Float32Array(M), lineP = new Float32Array(M);
  function order(start: number, stride: number, field: Float32Array, base: Float32Array) {
    for (let i = 0; i < M; i++) { const k = start + i * stride; lineP[i] = base[k] + field[k]; }
    lineA[0] = lineP[0]; for (let i = 1; i < M; i++) lineA[i] = Math.max(lineP[i], lineA[i - 1] + GAP);
    lineB[N] = lineP[N]; for (let i = N - 1; i >= 0; i--) lineB[i] = Math.min(lineP[i], lineB[i + 1] - GAP);
    for (let i = 0; i < M; i++) { const k = start + i * stride; field[k] = (lineA[i] + lineB[i]) / 2 - base[k]; }
  }
  const restX = new Float32Array(count), restY = new Float32Array(count);
  for (let k = 0; k < count; k++) { restX[k] = rest[k * 2]; restY[k] = rest[k * 2 + 1]; }
  function untangle() {
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 0; j < M; j++) order(j * M, 1, sx, restX);
      for (let i = 0; i < M; i++) order(i, M, sy, restY);
    }
  }

  const H = 1 / 240; let simLeft = 0;
  function step(dt: number) {
    const c2 = C * C, wo2 = WOBBLE * WOBBLE;
    for (let j = 1; j < N; j++) for (let i = 1; i < N; i++) {
      const k = j * M + i, l = k - 1, r = k + 1, t = k - M, b = k + M;
      const lx = ux[l] + ux[r] + ux[t] + ux[b] - 4 * ux[k], ly = uy[l] + uy[r] + uy[t] + uy[b] - 4 * uy[k];
      const lvx = vx[l] + vx[r] + vx[t] + vx[b] - 4 * vx[k], lvy = vy[l] + vy[r] + vy[t] + vy[b] - 4 * vy[k];
      vx[k] += (c2 * lx - wo2 * ux[k] - GAMMA * vx[k] + NU * lvx) * dt;
      vy[k] += (c2 * ly - wo2 * uy[k] - GAMMA * vy[k] + NU * lvy) * dt;
    }
    if (brush) for (const [k, w, u0, v0] of brush.list) {
      const K = 3000 * w, D = 90 * w;
      vx[k] += ((u0 + brush.px * w - ux[k]) * K - vx[k] * D) * dt;
      vy[k] += ((v0 + brush.py * w - uy[k]) * K - vy[k] * D) * dt;
    }
    for (let k = 0; k < count; k++) { ux[k] += vx[k] * dt; uy[k] += vy[k] * dt; }
  }
  // a shove from nowhere: sneezes, jolts, a fly landing
  function poke(u: number, v: number, dx: number, dy: number, radius = .09) {
    for (let k = 0; k < count; k++) {
      const ax = rest[k * 2] - u, ay = rest[k * 2 + 1] - v, w = Math.exp(-(ax * ax + ay * ay) / (radius * radius));
      vx[k] += dx * w; vy[k] += dy * w;
    }
  }

  // ---- pictures ----
  const tex: Record<string, WebGLTexture> = {};
  const param = () => { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); };
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  // speed pass: skip faces that have no picture yet (the original requested them and got a 404)
  const have = new Set(__PORTRAITS__);
  const exists = (name: string) => !have.size || have.has(IDS[name]);
  const load = (name: string) => !exists(name) ? Promise.resolve(null) : new Promise<HTMLImageElement | null>(res => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = () => res(null); i.src = url(IDS[name]); });
  // Chrome and Firefox decode and premultiply an ImageBitmap off the main thread, which makes the
  // upload a fast copy. WebGL ignores UNPACK_PREMULTIPLY for bitmaps, so it is asked for here instead.
  // Safari keeps the <img> path: it doesn't reliably honour premultiplyAlpha.
  const isSafari = /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);
  const useBitmap = typeof createImageBitmap === 'function' && !isSafari;
  const loadBitmap = async (name: string): Promise<ImageBitmap | null> => {
    if (!exists(name)) return null;
    try {
      const r = await fetch(url(IDS[name]));
      if (!r.ok) return null;
      return await createImageBitmap(await r.blob(), {premultiplyAlpha: 'premultiply', colorSpaceConversion: 'default'});
    } catch { return null; }
  };
  function upload(name: string, img: TexImageSource) { const t = gl.createTexture()!; glObjects.textures.push(t); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); param(); tex[name] = t; }

  function hitMap(img: HTMLImageElement) {
    const a = document.createElement('canvas'); a.width = a.height = 128;
    const ac = a.getContext('2d', {willReadFrequently: true})!; ac.drawImage(img, 0, 0, 128, 128);
    alphaMap = ac.getImageData(0, 0, 128, 128).data;
  }

  // ---- what he does ----
  const SPOT: Record<string, [number, number]> = {nose: [.5, .54], brow: [.5, .34], cheekR: [.66, .57], cheekL: [.34, .57], mouth: [.505, .645]};
  // [picture or eye cell, crossfade ms, hold ms, extras]
  const ACTS: Record<string, Step[] | 'fly' | 'tug' | 'hair'> = {
    yawn: [['yawn1', 140, 240], ['yawn2', 140, 200], ['yawn', 170, 900], ['yawn2', 150, 130], ['yawn4', 180, 700]],
    whistle: [['whistle1', 150, 700], ['whistle2', 100, 700], ['whistle1', 100, 620], ['whistle2', 100, 620]],
    shifty: [['eye:w', 60, 520], ['eye:e', 60, 600], ['eye:w', 60, 400], ['eye:rest', 60, 260]],
    roll: [['eye:w', 70, 200], ['eye:wnw', 50, 55], ['eye:nw', 50, 55], ['eye:nnw', 50, 60], ['eye:n', 50, 140], ['eye:nne', 50, 60], ['eye:ne', 50, 55], ['eye:ene', 50, 55], ['eye:e', 50, 240], ['eye:rest', 90, 200], ['deadpan', 120, 700]],
    sneeze: [['sneeze1', 130, 380], ['half', 90, 120], ['sneeze1', 90, 560], ['sneeze2', 50, 300, {jolt: [.5, .6, 0, 1.5, .34], lean: [0, .03]}], ['dizzy', 110, 620], ['shy', 140, 650]],
    gum: [['gum1', 130, 800], ['gum2', 180, 460], ['gum3', 200, 760], ['gumpop', 40, 1300, {jolt: [.5, .63, 0, -1.1, .3]}], ['deadpan', 200, 700], ['laugh', 130, 700]],
    doze: [['half', 450, 700, {lean: [.006, .006]}], ['closed', 320, 500, {lean: [.012, .012]}], ['half', 200, 340], ['closed', 400, 1100, {lean: [.02, .02]}], ['snore', 260, 3400, {lean: [.03, .03], wake: 1}], ['shock', 50, 650, {jolt: [.5, .5, 0, -.9, .3]}]],
    flirt: [['smug', 130, 520], ['winkr', 80, 420], ['kiss', 120, 560], ['hearts', 120, 900], ['shy', 160, 620]],
    cheeky: [['winkl', 90, 340], ['tongue', 110, 900], ['grin', 120, 620]],
    cross: [['cross', 140, 800], ['fish', 130, 800], ['puff', 120, 700, {jolt: [.5, .6, 0, -.25, .3]}], ['laugh', 90, 800]],
    sad: [['raised', 140, 500], ['cry', 240, 1500], ['shy', 200, 520]],
    wow: [['stars', 130, 1000], ['grin', 140, 640]],
    fly: 'fly', tug: 'tug', hair: 'hair'
  };
  const ROTATION = ['yawn', 'shifty', 'gum', 'fly', 'flirt', 'roll', 'sneeze', 'hair', 'tug', 'cross', 'whistle', 'doze', 'cheeky', 'wow', 'sad'];
  // what each part of him answers to
  const ZONES: { hover: Record<string, string>; tap: Record<string, string> } = {
    hover: {eyeL: 'winkl', eyeR: 'winkr', nose: 'cross', mouth: 'kiss'},
    tap: {brow: 'angry', eyeL: 'ouch', eyeR: 'ouch', nose: 'act:sneeze', mouth: 'tongue', cheek: 'puff', chin: 'laugh'}
  };
  const zoneAt = (u: number, v: number) => {
    const a = (u - .505) / .225, b = (v - .485) / .33;
    if (a * a + b * b > 1 || v < .23) return 'hair';
    if (v < .385) return 'brow';
    if (Math.abs(v - .455) < .05 && u > .33 && u < .455) return 'eyeL';
    if (Math.abs(v - .455) < .05 && u > .545 && u < .67) return 'eyeR';
    if (Math.abs(u - .5) < .055 && v < .6) return 'nose';
    if (v > .6 && v < .71 && Math.abs(u - .5) < .1) return 'mouth';
    return v > .71 ? 'chin' : 'cheek';
  };

  const fileOf = (cell: string) => cell === 'rest' ? 'rest' : EYEFILE[cell];
  const setFace = (n: string, ms: number, _now?: number) => { logical = n; logicalMs = ms; };
  const setEye = (cell: string, ms: number, _now?: number) => { if (tex[fileOf(cell)]) { eyeNow = cell; eyeNowMs = ms; } };
  // one picture on screen at a time, always
  function show(n: string, ms: number, now: number) {
    if (!tex[n] || n === faceB) return;
    faceA = (now - fadeT) / fadeMs > .5 ? faceB : faceA; faceB = n; fadeT = now; fadeMs = Math.min(70, Math.max(1, ms));
  }
  function compose(now: number) {
    if (logical !== 'rest') show(logical, logicalMs, now);
    else if (hairI >= 0) show(HAIRS[hairI], 70, now);   // no gaze pictures exist in colour, so he faces front
    else show(fileOf(eyeNow), eyeNowMs, now);
  }
  const ringFor = (dx: number, dy: number) => RING[Math.round(((Math.atan2(-dy, dx) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 8)) % 16];

  function startAct(name: string, now: number) {
    endAct();
    const a = ACTS[name];
    if (a === 'fly') act = flyAct(); else if (a === 'tug') act = tugAct(); else if (a === 'hair') act = hairAct(); else act = a;
    actI = -1; actT = now; advance(now);
  }
  function endAct() {
    act = null; fly.style.opacity = '0'; hand.style.opacity = '0'; lookAt = null;
    if (handHeld) { handHeld = false; brush = null; pullNow[0] = pullNow[1] = 0; }
  }
  function advance(now: number) {
    actI++;
    if (!act || actI >= act.length) { endAct(); return; }
    const [show, fade, , x] = act[actI]; actT = now;
    if (show.startsWith('eye:')) { setFace('rest', fade, now); setEye(show.slice(4), fade, now); wantEyes = show.slice(4); }
    else if (show === 'half' || show === 'closed') { setFace('rest', fade, now); setEye(show, fade, now); wantEyes = show; }
    else { wantEyes = null; setFace(show, fade, now); }
    if (x) {
      if (x.jolt) poke(...x.jolt);
      wantLean = x.lean || [0, 0];
      if (x.call) x.call(now);
    } else wantLean = [0, 0];
  }
  const place = (el: SVGSVGElement, u: number, v: number) => { el.style.left = ((u - .5) * 100 + 50) + '%'; el.style.top = ((v - .5) * 100 + 50) + '%'; };
  const moveHand = (u: number, v: number, ms: number) => (now: number) => { handFrom = handTo; handTo = [u, v]; moveT = now; moveMs = ms; };
  const moveFly = (u: number, v: number, ms: number) => (now: number) => { flyFrom = flyTo; flyTo = [u, v]; moveT = now; moveMs = ms; };

  function flyAct(): Step[] {
    flyTo = [1.35, .02]; fly.style.opacity = '1'; lookAt = () => flyPos;
    const hop = (u: number, v: number, ms: number): Step => ['rest', 40, ms, {call: moveFly(u, v, ms * .9)}];
    return [hop(.92, .2, 620), hop(.1, .32, 680), hop(.9, .66, 640), hop(.16, .62, 600), hop(...SPOT.nose, 520),
      ['cross', 110, 950, {jolt: [.5, .54, 0, .28, .05]}],
      ['whistle1', 90, 340, {call: moveFly(.5, .3, 280)}], ['deadpan', 110, 480, {call: moveFly(...SPOT.nose, 320)}],
      ['cross', 90, 560, {jolt: [.5, .54, 0, .28, .05]}],
      ['whistle2', 90, 620, {call: moveFly(1.5, -.35, 600)}], ['smug', 120, 600]];
  }
  function tugAct(): Step[] {
    handTo = [1.3, .86]; hand.style.opacity = '1'; hand.classList.remove('shut');
    const g = (u: number, v: number, ms: number, face: string, grip: Grip): Step => [face, 90, ms, {call: (now: number) => { moveHand(u, v, ms * .8)(now); handGrip = grip; }}];
    return [g(...SPOT.cheekR, 760, 'eye:se', false), g(...SPOT.cheekR, 240, 'shock', 'on'),
      g(.95, .5, 620, 'ouch', 'pull'), g(.86, .56, 240, 'ouch', 'pull'), g(.98, .48, 240, 'ouch', 'pull'), g(.9, .52, 260, 'ouch', 'pull'),
      g(1.4, .22, 1000, 'dizzy', 'off'), ['angry', 120, 620]];
  }
  function hairAct(): Step[] { return [['pink', 70, 950], ['blue', 70, 850], ['blonde', 70, 950], ['rest', 70, 200]]; }

  // ---- input ----
  const toUv = (x: number, y: number): [number, number] => { const r = canvas.getBoundingClientRect(); return [((x - r.left) / r.width - .5) * OVER + .5, ((y - r.top) / r.height - .5) * OVER + .5]; };
  const solid = (u: number, v: number) => !!alphaMap && u >= 0 && v >= 0 && u < 1 && v < 1 && alphaMap[((v * 128 | 0) * 128 + (u * 128 | 0)) * 4 + 3] > 40;
  let wakeTimer = 0;
  function wake(now: number) { lastInput = now; if (!awake) { awake = true; nextBlink = now + 1600; setEye('half', 90, now); wakeTimer = window.setTimeout(() => awake && setEye('rest', 100, performance.now()), 110); } nextIdle = 30000 + Math.random() * 15000; }
  cleanups.push(() => clearTimeout(wakeTimer));

  on(window, 'pointermove', (e: PointerEvent) => {
    const now = performance.now();
    const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY;
    mx = e.clientX; my = e.clientY; [pu, pv] = toUv(mx, my);
    speed += Math.hypot(dx, dy) * .004;
    wake(now);
    if (act && !pressed && act !== ACTS.doze) endAct(); else if (act === ACTS.doze) { actI = act.length - 2; advance(now); }
    onHead = solid(pu, pv);
    const z = onHead ? zoneAt(pu, pv) : null;
    if (z !== zone) { zone = z; zoneSince = now; }
    wrap.style.cursor = pressed ? 'grabbing' : onHead ? 'grab' : '';
    // a cursor on the skin rubs it along
    if (onHead && !pressed) poke(pu, pv, dx * .00035, dy * .00035, .07);
    if (pressed && brush) {
      let px = pu - brush.u, py = pv - brush.v; const L = Math.hypot(px, py), lim = .24;
      if (L > 0) { const k = lim * (1 - Math.exp(-L / lim)) / L; px *= k; py *= k; }
      brush.px = px; brush.py = py;
    }
  });
  on(wrap, 'pointerdown', (e: PointerEvent) => {
    const now = performance.now(), [u, v] = toUv(e.clientX, e.clientY);
    if (!solid(u, v)) return;
    wake(now); endAct(); pressed = true; downAt = now; downU = u; downV = v; takeHold(u, v);
    moodFace = null; wrap.setPointerCapture(e.pointerId); e.preventDefault();
  });
  function release() {
    if (!pressed) return;
    const b = brush!;
    const now = performance.now(), L = Math.hypot(b.px, b.py), z = zoneAt(downU, downV), held = now - downAt;
    pressed = false; brush = null; wrap.style.cursor = onHead ? 'grab' : '';
    pulls = pulls.filter(t => now - t < 14000);
    if (L < .03 && held < 380) {             // a tap
      if (z === 'hair') hairI = hairI + 1 >= HAIRS.length ? -1 : hairI + 1;
      else { const r = ZONES.tap[z]; if (r.startsWith('act:')) startAct(r.slice(4), now); else { moodFace = r; moodUntil = now + 1100; } poke(downU, downV, 0, .5, .06); }
      return;
    }
    pulls.push(now);
    const n = pulls.length;
    moodFace = n >= 8 ? 'cry' : n >= 5 ? 'angry' : L > .22 ? 'dizzy' : L > .1 ? 'scrunch' : 'deadpan';
    moodUntil = now + (n >= 5 ? 2600 : 700 + L * 2800);
  }
  on(window, 'pointerup', release); on(window, 'pointercancel', release);
  on(window, 'pointerleave', () => { zone = null; });
  // Contact buttons are React elements that may mount after this runs, so hover is caught by delegation
  // on document (pointerover / pointerout + closest('.contact-btn')) instead of querySelectorAll.
  const btnOf = (t: EventTarget | null) => (t instanceof Element ? t.closest('.contact-btn') : null);
  on(document, 'pointerover', (e: PointerEvent) => {
    const b = btnOf(e.target);
    if (b && btnOf(e.relatedTarget) !== b) { moodFace = 'hearts'; moodUntil = performance.now() + 1e7; }
  });
  on(document, 'pointerout', (e: PointerEvent) => {
    const b = btnOf(e.target);
    if (b && btnOf(e.relatedTarget) !== b) { moodFace = 'grin'; moodUntil = performance.now() + 700; }
  });
  // other parts of the site can ask for a face: dispatch 'jalil:mood' with { face, ms }
  on(window, 'jalil:mood', (e: CustomEvent<{ face: string; ms?: number }>) => {
    const n = performance.now();
    if (!e.detail?.face || !(e.detail.face in IDS)) return;
    moodFace = e.detail.face; moodUntil = n + (e.detail.ms ?? 1500); wake(n);
    poke(.5, .5, 0, .6, .25);
  });
  let scaredSeen = false;
  let lastScroll = scrollY, scrollUntil = 0;
  on(window, 'scroll', () => { const n = performance.now(); if (Math.abs(scrollY - lastScroll) > 2) { scrollUntil = n + 500; lastScroll = scrollY; } wake(n); }, {passive: true});

  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }, {threshold: 0});
  io.observe(canvas);
  const ro = new ResizeObserver(() => { const r = Math.min(devicePixelRatio || 1, 2), b = canvas.getBoundingClientRect(); canvas.width = b.width * r; canvas.height = b.height * r; gl.viewport(0, 0, canvas.width, canvas.height); });
  ro.observe(canvas);
  cleanups.push(() => { io.disconnect(); ro.disconnect(); });

  // ---- frame ----
  function frame(now: number) {
    if (dead) return;
    rafId = requestAnimationFrame(frame);
    const dt = Math.min(.04, (now - last) / 1000); last = now;
    if (!ready || !visible) return;
    const f = (r: number) => 1 - Math.exp(-dt * r);

    speed *= Math.exp(-dt * 6); shake += ((speed > 1.5 ? 1 : 0) - shake) * f(speed > 1.5 ? 1.2 : .9);

    // acts when the page goes quiet
    if (act) { if (now - actT > act[actI][2]) advance(now); }
    else if (!reduced && !pressed && tStart && now - Math.max(lastInput, tStart) > nextIdle) {
      if (!rotation.length) rotation = [...ROTATION];
      startAct(rotation.shift()!, now); lastInput = now; nextIdle = 30000 + Math.random() * 15000;
      if (!awake) wake(now);
    }

    // moving props
    const mk = Math.min(1, (now - moveT) / moveMs), me = mk * mk * (3 - 2 * mk);
    flyPos = [flyFrom[0] + (flyTo[0] - flyFrom[0]) * me + Math.sin(now * .02) * .012 * (1 - (mk >= 1 ? .85 : 0)), flyFrom[1] + (flyTo[1] - flyFrom[1]) * me + Math.cos(now * .027) * .012 * (1 - (mk >= 1 ? .85 : 0))];
    place(fly, flyPos[0], flyPos[1]);
    const hp = [handFrom[0] + (handTo[0] - handFrom[0]) * me, handFrom[1] + (handTo[1] - handFrom[1]) * me];
    place(hand, hp[0], hp[1]);
    if (handGrip === 'on' && !handHeld) { takeHold(hp[0], hp[1], .22); handHeld = true; hand.classList.add('shut'); handGrip = 'pull'; }
    if (handHeld && brush) { brush.px = hp[0] - brush.u; brush.py = hp[1] - brush.v; }
    if (handGrip === 'off' && handHeld) { handHeld = false; brush = null; hand.classList.remove('shut'); handGrip = false; }

    // which picture
    let want: string | null = 'rest';
    const pull = brush ? Math.hypot(brush.px, brush.py) : 0;
    if (act) want = null;
    else if (pressed) want = pull > .18 ? 'scared' : pull > .1 ? 'ouch' : pull > .02 || zoneAt(downU, downV) !== 'hair' ? 'shock' : 'rest';
    else if (moodFace && now < moodUntil) want = moodFace;
    else if (shake > .55) want = shake > .92 ? 'sick' : 'wind';
    else if (zone && now - zoneSince > 80 && ZONES.hover[zone]) want = ZONES.hover[zone];
    if (want) setFace(want, want === 'rest' ? 110 : 90, now);
    if (want === 'scared' && !scaredSeen) { scaredSeen = true; window.dispatchEvent(new CustomEvent('jalil:flag', { detail: { id: 'scared' } })); }

    // eyes: only over the resting face, and they go shut when he is left alone
    const neutral = logical === 'rest';
    if (neutral) {
      if (wantEyes) setEye(wantEyes, 60, now);
      else if (!awake) setEye('closed', 200, now);
      else if (blinkStep >= 0) {
        const s = (now - blinkT) / 62 | 0;
        if (s !== blinkStep) { blinkStep = s; if (s === 0) setEye('half', 20, now); else if (s === 1) setEye('closed', 20, now); else if (s === 2) setEye('half', 20, now); else blinkStep = -1; }
      } else {
        let target: number[];
        if (lookAt) { const p = lookAt(); target = [p[0] - .5, p[1] - .46]; }
        else if (now < scrollUntil) target = [0, 1];
        else target = [pu - .5, pv - .46];
        setEye(Math.hypot(target[0], target[1]) < .13 ? 'rest' : ringFor(target[0], target[1]), 50, now);
        if (now > nextBlink) { blinkStep = 0; blinkT = now; setEye('half', 20, now); nextBlink = now + 2200 + Math.random() * 3400; }
      }
    }

    compose(now);

    // the head leans toward the pull, the cursor, and whatever the act asks
    const tx = (pressed || handHeld ? (brush ? brush.px * .16 : 0) : awake ? (pu - .5) * .012 : 0) + wantLean[0] + Math.sin(now * .0009) * .0015;
    const ty = (pressed || handHeld ? (brush ? brush.py * .16 : 0) : awake ? (pv - .46) * .008 : 0) + wantLean[1] + Math.sin(now * .0013) * .0022;
    lvX += ((tx - leanX) * 70 - lvX * 8) * dt; lvY += ((ty - leanY) * 70 - lvY * 8) * dt;
    leanX += lvX * dt; leanY += lvY * dt;

    // skin
    simLeft += dt;
    let steps = 0;
    while (simLeft >= H && steps < 9) { step(H); simLeft -= H; steps++; }
    if (steps === 9) simLeft = 0;
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
      const k = j * M + i, edge = i === 0 || j === 0 || i === N || j === N;
      sx[k] = edge ? ux[k] : (ux[k] * 4 + ux[k - 1] + ux[k + 1] + ux[k - M] + ux[k + M]) / 8;
      sy[k] = edge ? uy[k] : (uy[k] * 4 + uy[k - 1] + uy[k + 1] + uy[k - M] + uy[k + M]) / 8;
    }
    untangle();
    for (let k = 0, o = 0; k < count; k++) {
      dyn[o++] = sx[k]; dyn[o++] = sy[k];
      const r = k % M, c = k / M | 0;
      let sh = 1;
      if (r > 0 && r < N && c > 0 && c < N) sh = Math.max(.86, Math.min(1.16, 1 - ((sx[k + 1] - sx[k - 1]) + (sy[k + M] - sy[k - M])) * 1.8));
      dyn[o++] = sh;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dyn);

    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[faceA] || tex.rest);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[faceB] || tex.rest);
    gl.uniform1f(U.fade, Math.min(1, (now - fadeT) / fadeMs));
    gl.uniform2f(U.lean, leanX, leanY);
    gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
  }

  const fallback = document.getElementById('faceFallback');
  let hidFallback = false;
  (async () => {
    const base = await load('rest');
    if (!base || dead) return;
    try { await base.decode(); } catch { /* decoded on first use instead */ }
    if (dead) return;
    upload('rest', base); hitMap(base);
    if (fallback) { fallback.style.visibility = 'hidden'; hidFallback = true; }
    ready = true; tStart = performance.now(); rafId = requestAnimationFrame(frame);
    // Speed pass (not in the original engine): pictures used to download six at a time and each
    // was decoded and uploaded on the main thread as it arrived, ~57 long tasks in a row. Now each
    // is decoded off the main thread (img.decode) and uploaded one at a time when the browser is
    // idle, in the order he needs them. A face that isn't loaded yet is simply skipped, as before.
    const idle = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(() => fn(), {timeout: 1500}) : setTimeout(fn, 30));
    let uploads = Promise.resolve();
    const take = async (n: string) => {
      let img: TexImageSource | null = useBitmap ? await loadBitmap(n) : null;
      if (!img) {
        const el = await load(n);
        if (el) { try { await el.decode(); } catch { /* decoded at upload instead */ } }
        img = el;
      }
      if (!img || dead) return;
      // queue uploads so at most one runs per idle slot
      const src = img;
      uploads = uploads.then(() => new Promise<void>(res => idle(() => { if (!dead) upload(n, src); if (src instanceof ImageBitmap) src.close(); res(); })));
      await uploads;
    };
    const pool = async (names: string[], width: number) => {
      let i = 0;
      await Promise.all(Array.from({length: width}, async () => { while (i < names.length && !dead) await take(names[i++]); }));
    };
    await take('closed'); await take('half');
    // the rest waits until the page itself (fonts, scripts, first pictures) has finished loading,
    // so ~2 MB of faces never compete with what the first screen needs
    if (document.readyState !== 'complete') await new Promise(res => window.addEventListener('load', res, {once: true}));
    // 1. gaze ring: his eyes follow the cursor
    const gaze = [...new Set(RING.map(c => EYEFILE[c]))];
    await pool(gaze, 3);
    // 2. faces for hover, tap, drag and shaking
    const touch = ['shock', 'ouch', 'scared', 'grin', ...Object.values(ZONES.hover), ...Object.values(ZONES.tap).filter(v => !v.startsWith('act:')), 'wind', 'sick'];
    const touchSet = [...new Set(touch)].filter(n => n in IDS);
    await pool(touchSet, 2);
    // 3. everything else (idle acts start after 30 s at the earliest)
    const done = new Set(['rest', 'closed', 'half', ...gaze, ...touchSet]);
    await pool(Object.keys(IDS).filter(n => !done.has(n)), 2);
  })();

  return () => {
    dead = true;
    cancelAnimationFrame(rafId);
    for (const c of cleanups) c();
    if (fallback && hidFallback) fallback.style.visibility = '';
    wrap.style.cursor = '';
    for (const t of glObjects.textures) gl.deleteTexture(t);
    for (const b of glObjects.buffers) gl.deleteBuffer(b);
    gl.deleteProgram(pr);
    for (const s of glObjects.shaders) gl.deleteShader(s);
    gl.clear(gl.COLOR_BUFFER_BIT);
    window.__faceEngine = false;
  };
}

/**
 * Jay's living portrait. Pictures load from /portrait/<name>.webp (see public/portrait/README.md).
 * The engine finds its elements by id, so the ids below must stay as they are.
 */
export default function LivingPortrait() {
  const t = useT();
  // StrictMode guard: never more than one engine alive. Dev mode runs start → stop → start;
  // each stop fully tears down, so the second start begins clean.
  const stopRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (stopRef.current) return;
    // Speed pass: start in a task of its own after the first paint. WebGL setup takes a few hundred
    // ms on a slow phone; the fallback <img> shows the same resting face until the engine takes over.
    let started = false;
    const timer = window.setTimeout(() => { started = true; stopRef.current = startEngine() ?? (() => {}); }, 0);
    stopRef.current = () => clearTimeout(timer);
    return () => {
      if (!started) clearTimeout(timer);
      stopRef.current?.();
      stopRef.current = null;
    };
  }, []);

  return (
    <div className="hero-portrait-wrap" id="magnetWrap">
      {/* FadeIn replaces the template's CSS fade-in (data-delay 600, --fade-y 30px) */}
      <FadeIn css delay={0.6} y={30}>
    <div className="hero-portrait-inner" id="magnetInner">
      <img
        id="faceFallback"
        src="/portrait/rest.webp"
        crossOrigin="anonymous" // same request mode as the preload and the engine, so it downloads once
        alt={t({ en: 'Portrait of Abdul Jalil Memon', de: 'Porträt von Abdul Jalil Memon' })}
        draggable={false}
        style={{ aspectRatio: '1 / 1' }}
        onError={e => {
          // no rest.webp yet: keep the square space but hide the broken-image icon
          e.currentTarget.style.visibility = 'hidden';
        }}
      />
      <canvas id="faceGl" aria-hidden="true" />
      <div id="faceProps" aria-hidden="true">
        <svg id="faceFly" viewBox="0 0 32 32">
          <path className="wing" d="M15 15C12 9.500 4.500 8.500 2 13c2.500 4.500 10 4.500 13 2z" />
          <path className="wing r" d="M17 15c3-5.500 10.500-6.500 13-2-2.500 4.500-10 4.500-13 2z" />
          <ellipse cx="16" cy="19.500" rx="4" ry="6.500" />
          <circle cx="16" cy="11.500" r="3.300" />
        </svg>
        <svg id="faceHand" viewBox="0 0 32 32">
          <path className="open" d="M10.500 16.500V8.200a1.800 1.800 0 0 1 3.600 0V14v-8a1.800 1.800 0 0 1 3.600 0V14 7a1.800 1.800 0 0 1 3.600 0v8-5a1.800 1.800 0 0 1 3.600 0v10.500c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-3.500-5.600c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.600 1z" />
          <path className="grab" d="M10.500 17v-3.300a1.800 1.800 0 0 1 3.600 0V14v-1.800a1.800 1.800 0 0 1 3.600 0V14v-1.300a1.800 1.800 0 0 1 3.600 0V14v-.3a1.800 1.800 0 0 1 3.600 0v6.800c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-2.300-3.700c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.700 1z" />
        </svg>
      </div>
    </div>
      </FadeIn>
    </div>
  );
}
