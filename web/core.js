// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// Shared engine for cartoon shorts: plain three.js r160 in headless Chrome.
// index.html?s=<story> loads ./s/<story>.js, whose default export is
//   { TOTAL, build(K), frame(f, K) -> { light, cam, dof, actors, fx } }
// renderFrame(f): colour pass -> normal/depth pass -> ink + grade -> thin-lens DOF.
import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import * as MO from './motion.js';
import * as LK from './look.js';
import * as R3 from './rig3d.js';
import * as AN from './animals3d.js';
import { initFX } from './fx.js';
import { initSet } from './set3d.js';
import { initNature } from './nature3d.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = new URLSearchParams(location.search).get('sm') === 'pcf' ? THREE.PCFSoftShadowMap : THREE.VSMShadowMap;   // soft, blurred shadows (movie look, 2026-11-21)
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 2500);
const rx = (a) => a * Math.PI / 180;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- materials ----------
const grad = (() => { const d = new Uint8Array([96, 96, 96, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
let LOOK = 'rich'; // 'rich' (textured, lit) or 'toon' (old flat look); a story can set `look: 'toon'`
const toon = (opts = {}) => LOOK === 'rich' ? LK.rich(opts) : (({ kind, detail, amt, bump, grime, plain, glow, ...o }) => new THREE.MeshToonMaterial({ gradientMap: grad, ...o }))(opts);
const mat = (kind, color, o = {}) => toon({ kind, color, ...o }); // e.g. K.mat('wood', '#8a5a34')
const col = (c) => toon({ color: c });
const texM = (c, a = 1, b = 1, color = '#ffffff') => toon({ map: P.tex(c, a, b), color });
const ndMat = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vD; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*.5+.5, vD); }`,
  side: THREE.DoubleSide,
});
const cardNd = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }`,
  side: THREE.DoubleSide,
});
const flatNd = new THREE.ShaderMaterial({
  vertexShader: `varying float vD; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying float vD; void main(){ gl_FragColor=vec4(.5,1.,.5,vD); }`, side: THREE.DoubleSide,
});

// ---------- helpers ----------
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, opts = {}) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = opts.cast ?? true; m.receiveShadow = true; parent.add(m); return m;
};
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const slab = (x0, x1, y0, y1, z0, z1, mat, parent = scene, cast = true) => add(box(x1 - x0, y1 - y0, z1 - z0), mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, parent, { cast });
const beam = (a, b, th, mat, parent = scene) => {
  const m = add(box(th, a.distanceTo(b), th), mat, 0, 0, 0, parent);
  m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return m;
};
const cyl = (rt, rb, h, mat, x, y, z, parent = scene, seg = 32) => add(new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y + h / 2, z, parent);
const sphere = (r, mat, x, y, z, parent = scene, sx = 1, sy = 1, sz = 1) => { const m = add(new THREE.SphereGeometry(r, 32, 20), mat, x, y, z, parent); m.scale.set(sx, sy, sz); return m; };
const group = (parent = scene) => { const g = new THREE.Group(); parent.add(g); return g; };
const smoothstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---------- sky + lights ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(2000, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vP; void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(hor, top, pow(smoothstep(0.,.45,h), .7)); gl_FragColor = vec4(c,1.); }`,
}));
sky.userData.ndSkip = true; scene.add(sky);
const hemi = new THREE.HemisphereLight('#ffffff', '#ffffff', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04; sun.shadow.radius = 7; sun.shadow.blurSamples = 12;
scene.add(sun); scene.add(sun.target);
scene.fog = new THREE.Fog('#ffffff', 100, 1000);

const clouds = [];
const addClouds = (n = 12, dist = 900, h0 = 160, seed = 90) => {
  const r = P.rng(seed);
  for (let i = 0; i < n; i++) {
    const c = document.createElement('canvas'); c.width = 600; c.height = 400; const pen = new T.Pen(c.getContext('2d')); pen.ol = 0;
    pen.g.translate(300, 200); pen.g.scale(1.4, 1.2); pen.g.translate(-300, -200); T.fxCloud(pen, i + 1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.667), new THREE.MeshBasicMaterial({ map: P.tex(c), transparent: true, fog: false, depthWrite: false }));
    const a = r() * Math.PI * 2, d = dist + r() * dist / 3; m.position.set(Math.cos(a) * d, h0 + r() * h0 * 1.4, Math.sin(a) * d); m.scale.setScalar(dist / 4 + r() * dist / 5);
    m.userData.ndSkip = true; m.renderOrder = -1; scene.add(m); clouds.push(m);
  }
};


// ---------- atmosphere: lamps, light shafts, dust (rich look) ----------
const glowTex = P.tex(P.radial('255,214,150', 0.5));
const lamps = [];
/** K.lamp(x,y,z,{color,intensity,distance,flicker,glow,shadow}) -> warm point light with a soft glow sprite */
const lamp = (x, y, z, o = {}) => {
  const L = new THREE.PointLight(o.color || '#ffb060', o.intensity ?? 12, o.distance ?? 14, 2); L.position.set(x, y, z);
  if (o.shadow) { L.castShadow = true; L.shadow.mapSize.set(512, 512); L.shadow.bias = -0.002; L.shadow.radius = 3; }
  (o.parent || scene).add(L);
  let g = null;
  if (o.glow !== false) { g = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: o.color || '#ffb060', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: o.glowA ?? 0.8 })); g.position.set(x, y, z); g.scale.setScalar(o.glowS ?? 0.9); g.userData.ndSkip = true; (o.parent || scene).add(g); }
  const rec = { light: L, glow: g, base: L.intensity, flicker: o.flicker ?? 0.08, seed: lamps.length * 7.3 }; lamps.push(rec); return rec;
};
const shaftMat = (color, alpha) => new THREE.ShaderMaterial({
  uniforms: { c: { value: new THREE.Color(color) }, a: { value: alpha } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
  vertexShader: `varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `uniform vec3 c; uniform float a; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float e = pow(abs(dot(normalize(vN), vV)), 2.); float f = smoothstep(0., .5, vY) * (1. - smoothstep(.85, 1., vY)) * .35 + smoothstep(.3, 1., vY)*.65; gl_FragColor = vec4(c * a * e * f, 1.); }`,
});
/** K.shaft([x,y,z] top, [x,y,z] bottom, rTop, rBottom, color, alpha) -> soft volumetric light beam */
const shaft = (top, bot, r0 = 0.3, r1 = 1.2, color = '#ffd9a0', alpha = 0.18, parent = scene) => {
  const a = V(...top), b = V(...bot), len = a.distanceTo(b);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, len, 32, 1, true), shaftMat(color, alpha));
  m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), a.clone().sub(b).normalize());
  m.userData.ndSkip = true; m.renderOrder = 5; m.castShadow = false; m.receiveShadow = false; parent.add(m); return m;
};
const dustU = { t: { value: 0 }, ps: { value: 1000 } };
/** K.dust([cx,cy,cz], [sx,sy,sz], n, color, size) -> slowly drifting glowing specks */
const dust = (c, sz, n = 120, color = '#ffd29a', size = 0.012, parent = scene) => {
  const r = P.rng(n * 13 + (c[0] * 7 | 0)), pos = new Float32Array(n * 3), ph = new Float32Array(n);
  for (let i = 0; i < n; i++) { pos[i * 3] = c[0] + (r() - 0.5) * sz[0]; pos[i * 3 + 1] = c[1] + (r() - 0.5) * sz[1]; pos[i * 3 + 2] = c[2] + (r() - 0.5) * sz[2]; ph[i] = r() * 100; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('ph', new THREE.BufferAttribute(ph, 1));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { ...dustU, col: { value: new THREE.Color(color) }, s: { value: size } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float t, ps, s; attribute float ph; varying float vA; void main(){ vec3 p = position + vec3(sin(t*.31+ph)*.25, sin(t*.23+ph*1.7)*.18 + mod(t*.02+ph*.1, .4)-.2, cos(t*.27+ph*.9)*.25); vec4 mv = modelViewMatrix*vec4(p,1.); gl_PointSize = max(1.5, s*ps/-mv.z); vA = .5+.5*sin(t*1.3+ph*3.); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 col; varying float vA; void main(){ vec2 q = gl_PointCoord-.5; float d = 1.-smoothstep(.1,.5,length(q)); gl_FragColor = vec4(col*d*vA*.45, 1.); }` }));
  m.userData.ndSkip = true; m.frustumCulled = false; m.renderOrder = 6; parent.add(m); return m;
};


// ---------- paths, obstacles, camera punch-ins ----------
const solids = [];
/** K.solid(obj, pad=0.25): register an object characters must walk around (its x/z footprint). Returns obj. */
const solid = (obj, pad = 0.25) => { obj.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(obj); solids.push({ b, pad, name: obj.name || 'object' }); return obj; };
const checked = new Set();
/** K.walkPath(f, f0, path, speed=1.2, opts) -> { x, z, yaw, moving, done }.  path = [[x,z], ...]; speed m/s.
 *  Characters turn smoothly to face where they walk. Warns "PATH COLLISION" in the render log if the path goes through a K.solid. */
const walkPath = (f, f0, path, speed = 1.2, o = {}) => {
  const key = JSON.stringify(path);
  if (!checked.has(key)) { checked.add(key);
    for (let i = 0; i + 1 < path.length; i++) for (let t = 0; t <= 1; t += 0.05) { const x = path[i][0] + (path[i + 1][0] - path[i][0]) * t, z = path[i][1] + (path[i + 1][1] - path[i][1]) * t;
      for (const s of solids) if (x > s.b.min.x - s.pad && x < s.b.max.x + s.pad && z > s.b.min.z - s.pad && z < s.b.max.z + s.pad) { console.warn(`PATH COLLISION: path ${key} goes through ${s.name} near (${x.toFixed(2)}, ${z.toFixed(2)})`); t = 2; i = path.length; break; } } }
  const segs = []; let tot = 0; for (let i = 0; i + 1 < path.length; i++) { const L = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); segs.push(L); tot += L; }
  let d = Math.max(0, (f - f0) / 30 * speed); const done = d >= tot; d = Math.min(d, tot);
  let i = 0; while (i < segs.length - 1 && d > segs[i]) { d -= segs[i]; i++; }
  const a = path[i], b = path[Math.min(i + 1, path.length - 1)], t = segs[i] ? d / segs[i] : 0;
  const x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t;
  // smooth turning: look a little ahead along the path
  const ahead = Math.min(tot, (f - f0) / 30 * speed + 0.35); let d2 = ahead, j = 0; while (j < segs.length - 1 && d2 > segs[j]) { d2 -= segs[j]; j++; }
  const a2 = path[j], b2 = path[Math.min(j + 1, path.length - 1)], t2 = segs[j] ? Math.min(1, d2 / segs[j]) : 0;
  const ax = a2[0] + (b2[0] - a2[0]) * t2 - x, az = a2[1] + (b2[1] - a2[1]) * t2 - z;
  const yaw = done || Math.hypot(ax, az) < 1e-4 ? (o.endYaw ?? Math.atan2(b[0] - a[0], b[1] - a[1])) : Math.atan2(ax, az);
  return { x, z, yaw, moving: !done && f >= f0, done };
};
/** K.punch(f, f0, amount=0.25, dur=8): quick camera zoom-in on a dramatic beat -> multiply your fov by the result. */
/** K.shake(f, f0, amp=0.04, dur=10) -> [dx, dy] metres to add to the camera position on an impact/creak/collapse. */
const shake = (f, f0, amp = 0.04, dur = 10) => { const t = (f - f0) / dur; if (t < 0 || t > 1) return [0, 0]; const k = amp * (1 - t); return [k * Math.sin(f * 2.7), k * Math.cos(f * 3.3)]; };
/** K.push(u, amount=0.11): slow push-in over a shot (u = 0..1 through the shot) -> multiply fov (100% -> ~112% framing). */
const push = (u, amount = 0.11) => 1 - amount * Math.min(1, Math.max(0, u));
// dust puffs: K.puff(f, f0, x, z, n) shows a little dust burst for 0.8 s after frame f0 (footsteps, landings, impacts)
const puffTex = P.tex(P.radial('225,205,175', 0.5)); const puffPool = []; let puffUsed = 0;
const puff = (f, f0, x, z, n = 7, size = 0.35, color = '#d8c8a8') => {
  const t = (f - f0) / 24; if (t < 0 || t > 1) return;
  for (let i = 0; i < n; i++) { if (puffUsed >= puffPool.length) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, transparent: true, depthWrite: false })); sp.userData.ndSkip = true; scene.add(sp); puffPool.push(sp); }
    const sp = puffPool[puffUsed++], a = i / n * Math.PI * 2 + f0, r = 0.15 + t * 0.55;
    sp.visible = true; sp.material.color.set(color); sp.material.opacity = 0.55 * (1 - t);
    sp.position.set(x + Math.cos(a) * r, 0.08 + t * 0.25 + (i % 3) * 0.05, z + Math.sin(a) * r * 0.6); sp.scale.setScalar(size * (0.6 + t)); } };
/** K.track(f, at, o): a camera that follows a moving subject like a real operator — it eases in behind the subject (lag),
 *  frames a little ahead of where it is going (lead) and drifts slightly by hand. at(f) -> [x, y, z] is the subject's position.
 *  o = { off: [x, y, z] camera offset from the subject, lag: frames of follow delay (6), lead: seconds to look ahead (0.25),
 *        drift: handheld drift (0.02), lookY: aim height above the subject (1.1) }  ->  { pos, look } for the frame's cam. */
const track = (f, at, o = {}) => {
  const off = o.off || [0, 1.6, 5], lag = o.lag ?? 6, lead = o.lead ?? 0.25, dr = o.drift ?? 0.02, ly = o.lookY ?? 1.1;
  const sm = [0, 0, 0]; let wsum = 0;
  for (let i = 0; i <= lag * 2; i++) { const w = Math.exp(-i / Math.max(1, lag)), p = at(f - i); sm[0] += p[0] * w; sm[1] += p[1] * w; sm[2] += p[2] * w; wsum += w; }
  for (let k = 0; k < 3; k++) sm[k] /= wsum;
  const a = at(f), b = at(f - 3), v = [(a[0] - b[0]) * 10, (a[1] - b[1]) * 10, (a[2] - b[2]) * 10];
  const look = [sm[0] + v[0] * lead, sm[1] + ly + v[1] * lead, sm[2] + v[2] * lead];
  const d = [dr * Math.sin(f * 0.043) + dr * 0.5 * Math.sin(f * 0.11), dr * 0.6 * Math.sin(f * 0.057 + 1), dr * Math.cos(f * 0.039)];
  return { pos: [sm[0] + off[0] + d[0], sm[1] + off[1] + d[1], sm[2] + off[2] + d[2]], look };
};
const punch = (f, f0, amount = 0.25, dur = 8) => { const t = (f - f0) / dur; if (t < 0) return 1; const e = t < 1 ? 1 - Math.pow(1 - t, 3) : 1; return 1 - amount * e; };

// ---------- cards (2D characters / effects on billboards) ----------
const CW = 1200, CH = 2000, CM = 2.25;
const cardGeo = new THREE.PlaneGeometry(CM * 0.6, CM); cardGeo.translate(0, CM / 2 - CM * 0.025, 0);
const blobTex = P.tex(P.radial('20,14,30', 0.55));
class Card {
  constructor() {
    this.c = document.createElement('canvas'); this.c.width = CW; this.c.height = CH; this.g = this.c.getContext('2d');
    this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4;
    this.mat = new THREE.MeshBasicMaterial({ map: this.t, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.userData.nd = cardNd(this.t); this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.t, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, fog: true }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.userData.ndSkip = true; this.blob.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.blob); this.key = ''; this.mesh.visible = this.blob.visible = false;
  }
  draw(key, fn) {
    if (key === this.key) return; this.key = key;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH); g.setTransform(CW / 600, 0, 0, CH / 1000, 0, 0);
    fn(new T.Pen(g)); g.setTransform(1, 0, 0, 1, 0, 0); this.t.needsUpdate = true;
  }
}
let cardTint = '#ffffff';
const cards = []; const getCard = (i) => cards[i] || (cards[i] = new Card());

// ---------- post ----------
const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const rtNd = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtInk = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsGeo = new THREE.PlaneGeometry(2, 2);
const fs = (mat) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(fsGeo, mat)); return s; };
const rtB1 = new THREE.WebGLRenderTarget(W / 4, H / 4, { type: THREE.HalfFloatType }), rtB2 = rtB1.clone();
const vsFS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
const brightU = { src: { value: rtColor.texture }, thr: { value: 0.9 } };
const brightScene = fs(new THREE.ShaderMaterial({ uniforms: brightU, vertexShader: vsFS,
  fragmentShader: `uniform sampler2D src; uniform float thr; varying vec2 vUv; void main(){ vec3 c = vec3(0.); for(int i=0;i<4;i++){ vec2 o = vec2(float(i-(i/2)*2)-.5, float(i/2)-.5)*1.5/vec2(270.,480.); c += max(texture2D(src, vUv+o).rgb - thr, 0.); } gl_FragColor = vec4(c*.25, 1.); }` }));
const blurU = { src: { value: null }, dir: { value: new THREE.Vector2() } };
const blurScene = fs(new THREE.ShaderMaterial({ uniforms: blurU, vertexShader: vsFS,
  fragmentShader: `uniform sampler2D src; uniform vec2 dir; varying vec2 vUv; void main(){ vec3 c = texture2D(src, vUv).rgb*.2; float w[4]; w[0]=.18; w[1]=.13; w[2]=.08; w[3]=.04; for(int i=0;i<4;i++){ vec2 o = dir*float(i+1)*1.6; c += (texture2D(src, vUv+o).rgb + texture2D(src, vUv-o).rgb)*w[i]; } gl_FragColor = vec4(c, 1.); }` }));
const inkU = { col: { value: rtColor.texture }, nd: { value: rtNd.texture }, bl: { value: rtB1.texture }, res: { value: new THREE.Vector2(W, H) }, px: { value: 2.5 },
  sat: { value: 1.08 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) }, vig: { value: 0.22 }, flash: { value: 0 }, fade: { value: 0 },
  ink: { value: 1 }, ao: { value: 0 }, shT: { value: new THREE.Color(1, 1, 1) }, hiT: { value: new THREE.Color(1, 1, 1) }, tone: { value: 0 }, con: { value: 0 }, bloom: { value: 0 }, expo: { value: 1 }, tm: { value: 0 }, tanH: { value: new THREE.Vector2(1, 1) }, projS: { value: 1000 } };
const inkScene = fs(new THREE.ShaderMaterial({ uniforms: inkU, vertexShader: vsFS,
  fragmentShader: `uniform sampler2D col, nd, bl; uniform vec2 res, tanH; uniform float px, sat, vig, flash, fade, ink, ao, bloom, expo, tm, projS, tone, con; uniform vec3 lift, gain, shT, hiT; varying vec2 vUv;
  float edgeAt(vec2 uv, float r){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; vec3 n = c.rgb*2.-1.;
    float e = 0.; float rr = r * clamp(7./d, .62, 1.25);
    for (int i=0;i<16;i++){ float a = float(i)*.785398 + (i>7 ? .39 : 0.); float k = i>7 ? .5 : 1.;
      vec2 o = vec2(cos(a), sin(a))*rr*k/res; vec4 s = texture2D(nd, uv+o);
      float ds = s.a; bool card = dot(s.rgb,s.rgb) < .01;
      if (card && ds > 0.) continue;
      if (card) ds = 1e4;
      vec3 ns = s.rgb*2.-1.;
      float rel = (ds - d)/d; float same = card ? 0. : smoothstep(.97, .995, dot(n, ns));
      e = max(e, smoothstep(mix(.006, .07, same), mix(.02, .22, same), rel));
      if (!card && abs(ds-d)/d < .06) e = max(e, smoothstep(.88, .72, dot(n, ns)) * .9);
    }
    return e * (1. - smoothstep(180., 700., d)*.8);
  }
  vec3 vpos(vec2 uv, float d){ return vec3((uv*2.-1.)*tanH*d, -d); }
  float aoAt(vec2 uv){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; vec3 n = normalize(c.rgb*2.-1.); vec3 P = vpos(uv, d);
    float rad = .5, rpx = clamp(rad*projS/d, 3., 110.), occ = 0., rot = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))))*6.283;
    for (int i=0;i<10;i++){ float fi = float(i); float r = (fi+.5)/10.; float a = fi*2.39996 + rot;
      vec2 u2 = uv + vec2(cos(a), sin(a))*rpx*r/res; vec4 s = texture2D(nd, u2); if (dot(s.rgb,s.rgb) < .01 || s.a <= 0.) continue;
      vec3 v = vpos(u2, s.a) - P; float L = length(v); occ += max(0., dot(n, v/L) - .12) * (1. - smoothstep(rad*.7, rad*2., L)); }
    return clamp(occ/10.*1.8, 0., 1.);
  }
  vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
  void main(){
    vec3 c = texture2D(col, vUv).rgb;
    vec4 q0 = texture2D(nd, vUv); bool isCard = dot(q0.rgb,q0.rgb) < .01 && q0.a > 0.;
    if (!isCard && ao > 0.) c *= 1. - ao*aoAt(vUv);
    c += texture2D(bl, vUv).rgb * bloom;
    if (tm > .5 && !isCard) c = aces(c*expo);
    float e = edgeAt(vUv, px) * ink;
    c = mix(c, vec3(.012,.01,.014), e);
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
    c = c*gain + lift;
    { float l2 = dot(c, vec3(.299,.587,.114)); c = mix(c, c * shT, (1. - smoothstep(.05, .5, l2)) * tone); c = mix(c, c * hiT, smoothstep(.45, 1., l2) * tone);
      vec3 cc = clamp(c, 0., 1.); c = mix(c, cc*cc*(3.-2.*cc), con); }   // split-tone (cool shadows, warm highlights) + gentle S-curve
    vec2 q = vUv-.5; c *= 1. - vig*dot(q*vec2(1.,.75), q*vec2(1.,.75))*2.2;
    c = mix(c, vec3(1.), flash); c = mix(c, vec3(0.), fade);
    gl_FragColor = vec4(c,1.); }` }));
const dofU = { src: { value: rtInk.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, focus: { value: 5 }, cinf: { value: 0 }, near: { value: 1 } };
const dofScene = fs(new THREE.ShaderMaterial({ uniforms: dofU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D src, nd; uniform vec2 res; uniform float focus, cinf, near; varying vec2 vUv;
  float coc(vec2 uv){ float d = texture2D(nd, uv).a; if (d <= 0.) d = 2000.; float k = 1. - focus/d; return k > 0. ? cinf*k : min(-k*cinf*near, cinf*1.4); }
  void main(){
    float c0 = coc(vUv);
    if (cinf < .5 || c0 < .6) { gl_FragColor = linearToOutputTexel(vec4(texture2D(src, vUv).rgb, 1.)); return; }
    vec3 acc = vec3(0.); float wsum = 0.;
    for (int i=0;i<48;i++){ float fi = float(i); float r = sqrt((fi+.5)/48.); float a = fi*2.39996;
      vec2 o = vec2(cos(a), sin(a))*r*c0/res; float cs = coc(vUv+o);
      float w = smoothstep(r*c0-1.5, r*c0+.5, cs + .5);
      acc += texture2D(src, vUv+o).rgb*w; wsum += w; }
    gl_FragColor = linearToOutputTexel(vec4(acc/max(wsum,1e-3), 1.)); }` }));

// ---------- motion blur (reference study 2026-11-21: fast moves smear like a real camera) ----------
// A velocity pass stores how far every pixel moved since the previous frame (camera AND objects, e.g. spinning wheels);
// the blur pass smears along it with a 180-degree shutter. Hard cuts are detected and never blurred.
const rtVel = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtMB = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const rtDof = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const prevVP = new THREE.Matrix4(), curVP = new THREE.Matrix4();
const velVS = `uniform mat4 prevVP, prevModel; varying vec4 vC; varying vec4 vP;
  void main(){ vec4 p = vec4(position, 1.);
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
  #endif
  vC = projectionMatrix * modelViewMatrix * p; vP = prevVP * prevModel * p; gl_Position = vC; }`;
const velFS = `varying vec4 vC; varying vec4 vP; void main(){ vec2 v = (vC.xy/vC.w - vP.xy/vP.w) * .5; gl_FragColor = vec4(v, 0., 1.); }`;
const velMatFor = (o) => { let m = o.userData.velMat; if (!m) { m = new THREE.ShaderMaterial({ uniforms: { prevVP: { value: prevVP }, prevModel: { value: new THREE.Matrix4() } }, vertexShader: velVS, fragmentShader: velFS, side: THREE.DoubleSide }); o.userData.velMat = m; }
  m.uniforms.prevModel.value.copy(o.userData.pmw || o.matrixWorld); return m; };
const swapForVel = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh && !o.isPoints && !o.isSprite && !o.isLine) return;
    if (on) { o.userData.mat0 = o.material; o.userData.vis0 = o.visible;
      if (o.userData.ndSkip || !o.isMesh || (o.material && o.material.transparent && o.material.depthWrite === false && o !== sky)) { o.visible = false; return; }
      o.material = velMatFor(o); }
    else { o.material = o.userData.mat0; o.visible = o.userData.vis0; delete o.userData.vis0; }
  });
};
const mbU = { src: { value: rtInk.texture }, vel: { value: rtVel.texture }, k: { value: 0 }, maxL: { value: 0.05 } };
const mbScene = fs(new THREE.ShaderMaterial({ uniforms: mbU, vertexShader: vsFS,
  fragmentShader: `uniform sampler2D src, vel; uniform float k, maxL; varying vec2 vUv;
  void main(){ vec3 c0 = texture2D(src, vUv).rgb; if (k <= 0.) { gl_FragColor = vec4(c0, 1.); return; }
    vec2 v = texture2D(vel, vUv).xy * k; float L = length(v); if (L > maxL) v *= maxL / L; if (length(v * vec2(1080., 1920.)) < 1.2) { gl_FragColor = vec4(c0, 1.); return; }
    vec3 acc = vec3(0.); float n = 0.;
    for (int i = 0; i < 14; i++) { float t = (float(i) + .5) / 14. - .5; vec2 u = vUv + v * t; vec2 vs = texture2D(vel, u).xy * k;
      float w = 1.; if (length(vs) < length(v) * .25) w = .35; acc += texture2D(src, u).rgb * w; n += w; }
    gl_FragColor = vec4(acc / n, 1.); }` }));
let FX = null;
const compU = { src: { value: rtDof.texture }, ov: { value: null }, mist: { value: 0 }, t: { value: 0 } };
const compScene = fs(new THREE.ShaderMaterial({ uniforms: compU, vertexShader: vsFS,
  fragmentShader: `uniform sampler2D src, ov; uniform float mist, t; varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += n(p) * a; p *= 2.03; a *= .5; } return s; }
  void main(){ vec3 c = texture2D(src, vUv).rgb;
    if (mist > 0.) { float m = fbm(vUv * vec2(3., 5.) + vec2(t * .15, t * .05)); float a = smoothstep(1. - mist * 1.35, 1.12 - mist * 1.35, 1. - m); c = mix(c, vec3(.97, .96, .94), clamp(a * 1.05, 0., 1.) * min(1., mist * 1.6)); }
    vec4 o = texture2D(ov, vUv); c = mix(c, o.rgb, o.a);
    gl_FragColor = linearToOutputTexel(vec4(c, 1.)); }` }));
const camFrom = (Cm) => { camera.position.set(...Cm.pos); camera.up.set(0, 1, 0); camera.lookAt(...Cm.look); camera.rotateZ(rx(Cm.roll || 0)); camera.fov = Cm.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); };

// ---------- per-frame ----------
const tmpV = new THREE.Vector3();
function applyLight(L) {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  scene.fog.color.set(L.fog); scene.fog.near = L.fogNear; scene.fog.far = L.fogFar;
  skyU.top.value.set(L.skyTop); skyU.hor.value.set(L.skyHor);
  const R_ = LOOK === 'rich'; inkU.ink.value = L.ink ?? (R_ ? 0.3 : 1); inkU.ao.value = L.ao ?? (R_ ? 0.7 : 0); inkU.bloom.value = L.bloom ?? (R_ ? 0.75 : 0); inkU.expo.value = L.exposure ?? 1.45; inkU.tm.value = R_ ? 1 : 0; brightU.thr.value = L.bloomThr ?? 0.8;
  inkU.sat.value = L.sat ?? (R_ ? 1.14 : 1.08); inkU.gain.value.set(L.gain || '#ffffff'); inkU.lift.value.set(L.lift || '#000000'); inkU.vig.value = L.vig ?? 0.22;
  inkU.shT.value.set(L.shadowT || '#ffffff'); inkU.hiT.value.set(L.highT || '#ffffff'); inkU.tone.value = L.tone ?? 0; inkU.con.value = L.con ?? 0;
}
function placeSun(L, focus) {
  const az = rx(L.az), el = rx(L.el); tmpV.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  sun.position.copy(focus).addScaledVector(tmpV, 150); sun.target.position.copy(focus);
  const ext = L.shadowExt || 30, sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 400; sc.updateProjectionMatrix();
}
function drawActors(list, cam) {
  cards.forEach((c) => { c.mesh.visible = c.blob.visible = false; });
  list.forEach((a, i) => {
    const c = getCard(i);
    c.draw(a.key, a.draw);
    c.mesh.visible = true; c.mesh.position.set(a.x, a.y, a.z);
    const s = a.s || 1; c.mesh.scale.set(s * (a.flip ? -1 : 1) * (a.sx || 1), s * (a.sy || 1), s);
    c.mesh.rotation.set(0, Math.atan2(cam.position.x - a.x, cam.position.z - a.z) + (a.yaw || 0), a.roll || 0);
    c.mat.opacity = a.alpha ?? 1; c.mat.color.set(a.tint || cardTint); c.mesh.castShadow = a.shadow !== false; c.mesh.renderOrder = a.order || 2;
    if (a.blob !== false) { c.blob.visible = true; c.blob.position.set(a.x, (a.ground ?? a.y) + 0.03, a.z); c.blob.scale.set(0.95 * s, 0.6 * s, 1); }
  });
}
const swapForNd = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh && !o.isPoints && !o.isSprite) return;
    if (on) {
      o.userData.mat0 = o.material;
      if (o.userData.ndSkip) { o.userData.vis0 = o.visible; o.visible = false; return; }
      o.material = o.userData.nd || ndMat;
    } else {
      o.material = o.userData.mat0; if (o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; }
    }
  });
};

// ---------- cinematic light presets (2026-11-21): K.light('golden', { overrides }) -> a light object for frame() ----------
const LIGHTS = {
  golden: { az: 112, el: 30, sky: '#b4ccee', ground: '#d09a70', hemi: 1.4, sun: '#ffc88e', sunI: 3.3, skyTop: '#4a84d4', skyHor: '#ffd6a6', fog: '#f2c9a2', fogNear: 35, fogFar: 260,
    exposure: 1.22, bloom: 0.85, bloomThr: 0.72, sat: 1.08, shadowT: '#8a90d0', highT: '#ffdcb0', tone: 0.4, con: 0.3, vig: 0.3, ink: 0.24, ao: 0.55, shadowExt: 24 },
  day: { az: 160, el: 38, sky: '#bcd8f4', ground: '#b89a78', hemi: 1.05, sun: '#fff0d6', sunI: 3.3, skyTop: '#3f7ad0', skyHor: '#f2e2c8', fog: '#e8e0d4', fogNear: 40, fogFar: 260,
    exposure: 1.28, bloom: 0.85, bloomThr: 0.75, sat: 1.1, shadowT: '#8090d0', highT: '#fff0da', tone: 0.36, con: 0.26, vig: 0.26, ink: 0.26, ao: 0.6, shadowExt: 24 },
  morning: { az: 100, el: 14, sky: '#c8d8f0', ground: '#a8987a', hemi: 1.1, sun: '#ffd8b0', sunI: 3.0, skyTop: '#6a98d8', skyHor: '#ffe0c8', fog: '#f0dcd0', fogNear: 20, fogFar: 180,
    exposure: 1.42, bloom: 1.0, bloomThr: 0.7, sat: 1.12, shadowT: '#8a9ad8', highT: '#ffe6cc', tone: 0.35, con: 0.18, vig: 0.28, ink: 0.24, ao: 0.6, shadowExt: 24 },
  overcast: { az: 150, el: 45, sky: '#b8c4d0', ground: '#8a8a7a', hemi: 1.3, sun: '#eef2f8', sunI: 1.4, skyTop: '#7a8aa0', skyHor: '#d4d8dc', fog: '#bcc4cc', fogNear: 30, fogFar: 180,
    exposure: 1.45, bloom: 0.7, bloomThr: 0.8, sat: 1.15, shadowT: '#8a9ac8', highT: '#fff4e6', tone: 0.3, con: 0.2, vig: 0.3, ink: 0.26, ao: 0.7, shadowExt: 20 },
  night: { az: 200, el: 30, sky: '#2a3a6a', ground: '#1a1a24', hemi: 0.55, sun: '#9ab0ff', sunI: 0.9, skyTop: '#0a1028', skyHor: '#2a3460', fog: '#1a2040', fogNear: 15, fogFar: 120,
    exposure: 1.5, bloom: 1.2, bloomThr: 0.6, sat: 1.15, shadowT: '#6a7ad8', highT: '#ffd8a0', tone: 0.45, con: 0.25, vig: 0.38, ink: 0.24, ao: 0.6, shadowExt: 20 },
  underwater: { az: 150, el: 70, sky: '#2aa8c8', ground: '#1a5a6a', hemi: 1.3, sun: '#d8fbff', sunI: 2.2, skyTop: '#0a5a80', skyHor: '#2aa8c8', fog: '#1f8aa8', fogNear: 2, fogFar: 32,
    exposure: 1.45, bloom: 1.0, bloomThr: 0.65, sat: 1.15, shadowT: '#5a8ad8', highT: '#e0fff8', tone: 0.35, con: 0.18, vig: 0.4, ink: 0.22, ao: 0.6, shadowExt: 16 },
  interior: { az: 120, el: 50, sky: '#f4e0c8', ground: '#8a6a50', hemi: 1.0, sun: '#ffd6a8', sunI: 2.4, skyTop: '#f4e0c8', skyHor: '#f4e0c8', fog: '#2a2018', fogNear: 30, fogFar: 90,
    exposure: 1.4, bloom: 0.95, bloomThr: 0.7, sat: 1.15, shadowT: '#8a8ad0', highT: '#ffe2c0', tone: 0.35, con: 0.2, vig: 0.34, ink: 0.24, ao: 0.75, shadowExt: 16 },
};
/** K.fit(points, o): a camera that shows ALL the given points (characters, key props) with room around them.
 *  points: [[x,y,z], ...] (put a character's feet AND head in, e.g. [x,0,z] and [x,1.9,z]).
 *  o = { yaw: deg (0 = camera on +x side, 90 = on +z side), pitch: deg (8), fov (40), margin (1.35 = 35% air), lift (0) }
 *  -> { pos, look, fov }. Default framing for every shot that isn't a reaction close-up (LOOK.md "See everything"). */
const fit = (pts, o = {}) => {
  const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  for (const p of pts) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], p[k]); mx[k] = Math.max(mx[k], p[k]); }
  const c = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2 + (o.lift || 0), (mn[2] + mx[2]) / 2];
  let r = 0.5; for (const p of pts) r = Math.max(r, Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]));
  // portrait frames are narrow: if the group is too wide for maxDist (default 13 m, so the camera stays inside the set),
  // widen the lens instead of backing into a wall (up to 72 degrees)
  let fov = o.fov ?? 40, vf = rx(fov) / 2, hf = Math.atan(Math.tan(vf) * (W / H)), d = r * (o.margin ?? 1.35) / Math.sin(Math.min(vf, hf));
  const maxD = o.maxDist ?? 13;
  while (d > maxD && fov < 72) { fov += 2; vf = rx(fov) / 2; hf = Math.atan(Math.tan(vf) * (W / H)); d = r * (o.margin ?? 1.35) / Math.sin(Math.min(vf, hf)); }
  d = Math.min(d, maxD);
  const a = rx(o.yaw ?? 0), pt = rx(o.pitch ?? 8);
  return { pos: [c[0] + Math.cos(a) * Math.cos(pt) * d, c[1] + Math.sin(pt) * d, c[2] + Math.sin(a) * Math.cos(pt) * d], look: c, fov };
};
const light = (name = 'golden', over = {}) => ({ ...(LIGHTS[name] || LIGHTS.golden), ...over });

// ---------- kit context handed to stories ----------
const K = { fx: null, light, LIGHTS, fit, stick: (o, opts) => R3.stick(K, o, opts), animal: (type, opts) => AN.animal(K, type, opts), solid, walkPath, punch, shake, push, puff, track, lamp, shaft, dust, mat, kinds: ['grime', 'wood', 'rock', 'dirt', 'metal', 'fabric', 'brick', 'plaster'], THREE, T, P, MO, scene, camera, renderer, V, rx, toon, col, texM, grad, ndMat, flatNd, cardNd, add, box, slab, beam, cyl, sphere, group, smoothstep, addClouds, CM, W, H };

const QS = new URLSearchParams(location.search), story = QS.get('s'), DBG = QS.get('dbg');
const S = (await import(`./s/${story}.js`)).default;
LOOK = QS.get('look') || S.look || 'rich';
FX = initFX(K); K.fx = FX;
K.set = initSet(K);
K.nature = initNature(K);   // terrain, mountains, rocks, bushes, scatter, water, seabed, fire (web/nature3d.js)   // detailed set dressing: K.set.building/street/car/tree/trafficLight/sign/... (web/set3d.js)
for (const n of ['paint', 'gold', 'chrome', 'glass', 'rbox', 'sparks', 'rain', 'steam', 'leaves', 'leafLitter', 'holo', 'holoBox', 'trace', 'badge', 'emote', 'hud', 'mist']) K[n] = FX[n];
await S.build(K);

/** Detail meter (Maiwand 2026-11-28 "very very detailed"): how many distinct visible things are in this frame.
 *  Meshes in view count 1 each (character parts and outlines excluded), instanced ground cover counts 1 per 25. */
if (new URLSearchParams(location.search).get('detail')) window.__DETAIL = 1;
if (new URLSearchParams(location.search).get('fcdbg')) window.__FCDBG = 1;
window.detailCount = () => {
  const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  let n = 0; const sp = new THREE.Sphere();
  scene.traverseVisible((o) => { if (!(o.isMesh || o.isSprite) || o.userData.outline || o.userData.rigPart || o === sky) return;
    if (!o.geometry) return; if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
    sp.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld); if (o.isInstancedMesh) { sp.radius = 1e6; } if (!fr.intersectsSphere(sp)) return;
    n += o.isInstancedMesh ? o.count / 25 : 1; });
  return Math.round(n);
};
/** Frame check (2026-11-28, idea from fahniazz/claude-shorts-skills frame_check): for every character/animal in view,
 *  is it cut by the frame edge, or under the Shorts UI (right 16 % buttons, bottom 25 % title, top 8 % bar)?
 *  Also labels the shot size from the tallest actor's screen height: WIDE < 30 %, MEDIUM < 60 %, CLOSE above. */
window.frameCheck = () => {
  const out = []; let tallest = 0; const b = new THREE.Box3(), bb = new THREE.Box3(), v = new THREE.Vector3();
  scene.traverseVisible((o) => { if (!o.userData.actor) return;
    b.makeEmpty(); o.traverseVisible((m) => { if (!m.isMesh || m.isInstancedMesh || m.userData.outline || !m.geometry) return;
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); const g = m.geometry.boundingBox; if (!g || !isFinite(g.min.x + g.max.y)) return;
      bb.copy(g).applyMatrix4(m.matrixWorld); if (isFinite(bb.min.x + bb.max.y + bb.min.z)) b.union(bb); });
    if (b.isEmpty()) return;
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9, behind = 0;
    for (let i = 0; i < 8; i++) { v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(camera);
      if (v.z > 1) behind++; x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
    if (behind > 0) return;                                                   // straddles the camera: not framed
    if (behind === 8 || x1 < -1 || x0 > 1 || y1 < -1 || y0 > 1) return;          // not in this shot
    const L = (x0 + 1) / 2, R = (x1 + 1) / 2, T = (1 - y1) / 2, B = (1 - y0) / 2; // 0..1 screen, T/B from the top
    tallest = Math.max(tallest, B - T);
    if (B - T < 0.05) return;                                                    // tiny background figure: ignore
    const n = o.userData.actor; const p = []; if (window.__FCDBG) console.log('FC', n, behind, L.toFixed(2), R.toFixed(2), T.toFixed(2), B.toFixed(2), JSON.stringify(b.min), JSON.stringify(b.max));
    if (L < 0 || R > 1 || T < 0) p.push('CUT');
    else if (R > 0.84 || L < 0.04 || T < 0.08) p.push('EDGE');
    if (B > 1.0 && B - T < 0.6) p.push('FEET-CUT');
    if (p.length) out.push(n + ':' + p.join('+'));
  });
  const size = tallest === 0 ? 'NO-ACTOR' : tallest < 0.3 ? 'WIDE' : tallest < 0.6 ? 'MEDIUM' : 'CLOSE';
  return size + (out.length ? ' ' + out.join(' ') : '');
};
window.renderFrame = (f) => {
  const PT = [performance.now()]; const tick = () => PT.push(performance.now());
  // previous frame first (for motion blur): where the camera and every object were 1 frame ago
  let mbK = 0; const pPos = new THREE.Vector3(), pDir = new THREE.Vector3(); let pFov = 0;
  if (f > 0 && QS.get('mb') !== '0') {
    for (const sp of puffPool) sp.visible = false; puffUsed = 0; FX.resetFrame(); K.nature.resetFrame();
    const Rp = S.frame(f - 1, K); camFrom(Rp.cam); prevVP.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    pPos.copy(camera.position); camera.getWorldDirection(pDir); pFov = camera.fov;
    scene.updateMatrixWorld(true); scene.traverse((o) => { if (o.isMesh) (o.userData.pmw || (o.userData.pmw = new THREE.Matrix4())).copy(o.matrixWorld); });
    mbK = Rp.cam.mb ?? 0.5;
  }
  tick();
  for (const sp of puffPool) sp.visible = false; puffUsed = 0; FX.resetFrame(); K.nature.resetFrame();
  const R = S.frame(f, K), L = R.light, Cm = R.cam;
  applyLight(L); cardTint = L.cardTint || '#ffffff'; FX.envUpdate(L);
  camFrom(Cm); FX.flush(camera);
  if (mbK > 0) { const d = new THREE.Vector3(); camera.getWorldDirection(d);   // a hard cut between shots: no blur this frame
    if (camera.position.distanceTo(pPos) > 2.5 || d.angleTo(pDir) > 0.6 || Math.abs(camera.fov / pFov - 1) > 0.35) mbK = 0; }
  mbK = Cm.mb ?? mbK;
  placeSun(L, new THREE.Vector3(...(Cm.shadowAt || Cm.look)));
  drawActors([...(R.actors || []), ...(R.fx || [])], camera);
  for (const l of lamps) { const k = 1 + l.flicker * (Math.sin(f * 0.37 + l.seed) * 0.6 + Math.sin(f * 1.13 + l.seed * 2) * 0.4); l.light.intensity = l.base * k * (R.lampK ?? 1); if (l.glow) l.glow.material.opacity = 0.8 * k * (R.lampK ?? 1); }
  dustU.t.value = f / 30; const th = Math.tan(rx(camera.fov) / 2); dustU.ps.value = (H / 2) / th;
  inkU.tanH.value.set(th * W / H, th); inkU.projS.value = (H / 2) / th;
  sky.position.copy(camera.position);
  for (const c of clouds) c.quaternion.copy(camera.quaternion);
  if (DBG === 'col') { renderer.setRenderTarget(null); renderer.setClearColor(0xff00ff, 1); renderer.clear(); renderer.render(scene, camera); return true; }
  tick(); renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera); tick();
  const fog = scene.fog; scene.fog = null; const sm = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.shadowMap.autoUpdate = false;
  swapForNd(true); renderer.setRenderTarget(rtNd); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); swapForNd(false);
  scene.fog = fog; renderer.shadowMap.enabled = sm; renderer.shadowMap.autoUpdate = true;
  const D = R.dof || { focus: 10, cinf: 0 };
  inkU.flash.value = Cm.flash || 0; inkU.fade.value = Cm.fade || 0;
  if (inkU.bloom.value > 0) {
    renderer.setRenderTarget(rtB1); renderer.render(brightScene, fsCam);
    for (let i = 0; i < 2; i++) { blurU.src.value = rtB1.texture; blurU.dir.value.set(1 / 270, 0); renderer.setRenderTarget(rtB2); renderer.render(blurScene, fsCam);
      blurU.src.value = rtB2.texture; blurU.dir.value.set(0, 1 / 480); renderer.setRenderTarget(rtB1); renderer.render(blurScene, fsCam); }
  }
  tick(); renderer.setRenderTarget(rtInk); renderer.render(inkScene, fsCam); tick();
  dofU.src.value = rtInk.texture;
  if (mbK > 0) {
    const fog2 = scene.fog; scene.fog = null; const sm2 = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.shadowMap.autoUpdate = false;
    swapForVel(true); renderer.setRenderTarget(rtVel); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); swapForVel(false);
    scene.fog = fog2; renderer.shadowMap.enabled = sm2; renderer.shadowMap.autoUpdate = true;
    mbU.k.value = mbK; renderer.setRenderTarget(rtMB); renderer.render(mbScene, fsCam); dofU.src.value = rtMB.texture;
  }
  tick(); dofU.focus.value = D.focus; dofU.cinf.value = D.cinf; dofU.near.value = D.near ?? 1;
  renderer.setRenderTarget(rtDof); renderer.render(dofScene, fsCam);
  FX.drawOverlay(camera); compU.ov.value = FX.overlayTex; compU.mist.value = Math.max(FX.getMist(), Cm.mist || 0); compU.t.value = f / 30;
  renderer.setRenderTarget(null); renderer.render(compScene, fsCam); tick();
  if (QS.get('prof')) { renderer.getContext().finish(); tick(); console.log('PROF ' + PT.slice(1).map((t, i) => (t - PT[i]).toFixed(0)).join(' ')); }
  return true;
};
window.TOTAL = S.TOTAL;
window.ready = true;
