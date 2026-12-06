// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Windshields Crack But Never Fall Apart" — invented story, engine 9: The Ladder (SCRIPTS.md §000), second person.
// You build the first car in Rockbottom (its only road hugs a cliff). Duke the ram has headbutted 40 windshields: each one
// shows him another ram. No window (he steals the driver's seat) -> a sheet of glass ("Perfect.") -> sharp pieces on your
// seat -> twice as thick ("Much better.") -> running start, bigger pieces -> baked-hard glass crumbles into pebbles
// (perfect for side windows) -> on the cliff road it turns into a white cloud: where's the road? -> two sheets glued with a
// sticky clear layer: crack, a spiderweb, every piece stays stuck. Congratulations, you've built a windshield. Duke now
// fights your hubcap. Real why: laminated windshield glass holds together so you can still see and nothing flies in.
import { TOTAL, LINES, wf } from './ramglass_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, VAL, RIVER, YOU, DUKE, REFL, CAR, PANE = {}, CRACK, SHARDS = [], BIG = [], PEBS = [], SIDEW = [], WHEELS = [], HUB, OVEN, GLOW, LAYERS = {}, BIRDS = [], GOAT2, TRL, LAMPS = {};
const YARD = [-6, 0, -1.5];          // the car in the yard (front faces +x)
const ROADZ = 2.0;                   // cliff road lane (z); the drop is at z > 5
const PANEX = 0.42, PANEY = 1.5;     // windshield centre in car space

function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const webTex = () => canvasTex(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 3; const cx = w * 0.55, cy = h * 0.45;
  for (let k = 0; k < 16; k++) { const a = k / 16 * 6.28 + hash(k) * 0.3; g.beginPath(); g.moveTo(cx, cy); let x = cx, y = cy; for (let s = 0; s < 6; s++) { x += Math.cos(a + (hash(k * 7 + s) - 0.5) * 0.5) * 50; y += Math.sin(a + (hash(k * 5 + s) - 0.5) * 0.5) * 50; g.lineTo(x, y); } g.stroke(); }
  for (let r = 30; r < 300; r += 40 + r * 0.2) { g.beginPath(); for (let k = 0; k <= 16; k++) { const a = k / 16 * 6.28; const rr = r * (0.85 + hash(k + r) * 0.3); k ? g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : g.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(cx, cy, 10, 0, 7); g.fill(); });
const crazeTex = () => canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#eef2f4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8c4cc'; g.lineWidth = 1.5;
  for (let k = 0; k < 400; k++) { const x = hash(k) * w, y = hash(k + 3) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (hash(k + 5) - 0.5) * 30, y + (hash(k + 7) - 0.5) * 30); g.stroke(); } });

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { HEAD: W(0, 'headbutted'), N40: W(0, '40'), TODAY: W(0, 'today'), YOURS: W(0, 'yours'), SHOWS: W(1, 'shows'), ANOTHER: W(1, 'another'), WIN: W(1, 'win'),
      BUILD: W(2, 'building'), ROCKB: W(2, 'rockbottom'), CLIFF: W(2, 'cliff'), SKIP: W(3, 'skip'), FRESH: W(3, 'fresh'),
      HOPS: W(4, 'hops'), STEALS: W(4, 'steals'), SEAT4: W(4, 'seat'), SHEET: W(5, 'sheet'), WINDOW5: W(5, 'window'), PERFECT5: W(5, 'perfect'),
      SEES: W(6, 'sees'), REFLECT: W(6, 'reflection'), CRASH: W(6, 'crash'), SHARP: W(6, 'sharp'), SEAT6: W(6, 'seat'),
      TWICE: W(7, 'twice'), THICK: W(7, 'thick'), MUCH: W(7, 'much'), RUN: W(8, 'running'), HILL: W(8, 'hill'), BIGGER: W(8, 'bigger'),
      BAKE: W(9, 'bake'), HARD: W(9, 'hard'), CRUMBLES: W(9, 'crumbles'), PEBBLES: W(9, 'pebbles'),
      SIDE: W(10, 'side'), BUT10: W(10, 'but'), CLIFF10: W(10, 'cliff'), HITS: W(10, 'hits'), WHERES: W(10, 'wheres'),
      GLUE: W(11, 'glue'), SHEETS: W(11, 'sheets'), STICKY: W(11, 'sticky'), LAYER: W(11, 'layer'), INSIDE: W(11, 'inside'),
      CHARGES: W(12, 'charges'), DOWNHILL: W(12, 'downhill'), CRACK: W(12, 'crack'), WEB: W(12, 'spiderweb'), STUCK: W(12, 'stuck'),
      SEE13: W(13, 'see'), CONGRATS: W(13, 'congratulations'), WINDSH: W(13, 'windshield'), DUKE14: W(14, 'duke'), FIGHT: W(14, 'fighting'), HUBCAP: W(14, 'hubcap') };
    F.END = TOTAL - 6;

    // ================= Rockbottom: a mountain shelf with the garage yard and the cliff road; a valley far below =================
    TER = N.terrain({ w: 180, d: 70, z: -30, hills: 3.2, colors: ['#6a8a3a', '#5a7a34', '#8a7a52'], keep: [[-16, 100, -6, 6]], seed: 11 });
    VAL = N.terrain({ w: 360, d: 240, z: 128, y: -28, hills: 4, colors: ['#5f9440', '#4c8034', '#7a6a44'], seed: 12 });
    N.mountains({ radius: 150, count: 12, h: 60, arc: [Math.PI * 0.95, Math.PI * 2.05], seed: 7 });
    N.mountains({ cx: 40, cz: 150, radius: 60, count: 6, h: 40, arc: [Math.PI * 0.1, Math.PI * 0.9], seed: 9 });
    const rockM = K.mat('rock', '#8a7a64', { amt: 0.4 });
    K.slab(-90, 120, -30, 0.0, 5.0, 7.0, rockM, sc, false);                                         // the cliff face
    for (let i = 0; i < 30; i++) { const x = -40 + i * 5.2, z = 6.4 + hash(i) * 1.5, y = -4 - hash(i + 3) * 20; N.rock({ x, y, z, size: 1.4 + hash(i + 1) * 2.4, seed: i, color: '#8a7a64' }); }
    RIVER = N.water({ x: 40, z: 60, w: 300, d: 14, y: -27.4, waves: 0.08 });
    for (let k = 0; k < 30; k++) { const x = -60 + k * 6, z = 40 + (k % 5) * 12; const t = S.tree({ h: 5 + (k % 3), seed: k + 50 }); t.position.set(x, VAL.h(x, z), z); }
    // the road along the cliff: asphalt, a centre line, white guard posts with a rail, a sign
    const R = K.group(); const road = K.mat('grime', '#55525a', { amt: 0.25 }), wht = new THREE.MeshStandardMaterial({ color: '#f2efe4', roughness: 0.6 });
    K.slab(-16, 110, 0.0, 0.03, -1.2, 4.6, road, R, false); for (let x = -14; x < 108; x += 3) K.slab(x, x + 1.6, 0.03, 0.035, 1.66, 1.74, wht, R, false);
    for (let x = -12; x < 108; x += 2.5) { K.rbox(0.14, 0.8, 0.14, 0.03, wht, x, 0.4, 4.85, R); K.rbox(0.15, 0.1, 0.15, 0.02, K.paint('#d8322a'), x, 0.72, 4.85, R); }
    for (let x = -12; x < 106; x += 2.5) K.slab(x, x + 2.5, 0.55, 0.65, 4.82, 4.88, K.mat('metal', '#a8aeb4'), R);
    S.bake(R);
    { const s = S.sign('warn'); s.position.set(14, 0, 4.7); s.rotation.y = Math.PI; } { const b = S.board('ROCKBOTTOM|CLIFF ROAD', 2.6, 1.2, { frame: '#8a5a34' }); b.position.set(4, 0, -5.0); b.rotation.y = 0.3; }
    { const b = S.board('DROP: 900 FT|DRIVE NICE', 2.4, 1.0, { frame: '#d8322a', fg: '#d8322a' }); b.position.set(30, 0, -1.6); }
    // the garage yard: a shed, a workbench, tyres, oil drums, a glass crate, the glass oven, the glue barrel, a fence
    const G = K.group();
    { const b = S.building({ w: 7, d: 6, floors: 1, floorH: 3.4, kind: 'plaster', color: '#e8d8b8', gable: 'pitched', shop: "YOUR GARAGE", awning: ['#2a62c8', '#f4efe4'], seed: 41 }); b.position.set(-8, 0, -8.5); }
    const wd = K.mat('wood', '#8a5a34');
    K.rbox(2.2, 0.08, 0.8, 0.03, wd, -2.6, 0.9, -6.0, G); for (const [x, z] of [[-1, -0.3], [1, -0.3], [-1, 0.3], [1, 0.3]]) K.cyl(0.05, 0.05, 0.9, wd, -2.6 + x, 0, -6.0 + z, G, 8);
    for (let k = 0; k < 6; k++) K.cyl(0.04, 0.04, 0.25, K.paint(['#d8322a', '#2a62c8', '#f2c230'][k % 3]), -3.4 + k * 0.25, 0.94, -6.1, G, 8);
    for (let k = 0; k < 4; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.13, 10, 22), K.paint('#1d1d22', { rough: 0.7 })); t.rotation.x = Math.PI / 2; t.position.set(-12.5, 0.13 + k * 0.26, -4.5); G.add(t); }
    for (const [x, z, c] of [[-13, -2.0, '#2a62c8'], [-12.2, -1.5, '#d8322a'], [-13.4, -0.8, '#2a8a4a']]) { K.cyl(0.3, 0.3, 0.9, K.paint(c, { rough: 0.4 }), x, 0, z, G, 18); for (const y of [0.25, 0.65]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.305, 0.02, 6, 20), K.paint('#2a2a30')); r.rotation.x = Math.PI / 2; r.position.set(x, y, z); G.add(r); } }
    { const cr = K.group(G); cr.position.set(-4.4, 0, -6.6); K.rbox(1.6, 1.1, 0.5, 0.04, wd, 0, 0.55, 0, cr); for (let k = 0; k < 4; k++) K.rbox(1.3, 0.9, 0.02, 0.01, K.glass({ opacity: 0.5 }), 0, 0.9, -0.12 + k * 0.08, cr); const l = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.3), S.textMat('GLASS|FRAGILE', { bg: '#f4ead2', fg: '#d8322a', w: 300, h: 90 })); l.position.set(0, 0.5, 0.26); cr.add(l); }
    for (let x = -16; x <= 2; x += 2) { K.cyl(0.06, 0.07, 1.1, wd, x, 0, -10.5, G, 6); K.slab(x, x + 2, 0.75, 0.85, -10.53, -10.47, wd, G); K.slab(x, x + 2, 0.4, 0.5, -10.53, -10.47, wd, G); }
    S.bake(G);
    OVEN = K.group(sc); { K.rbox(1.6, 1.8, 1.3, 0.2, K.mat('brick', '#8a3a2a'), 0, 0.9, 0, OVEN); K.cyl(0.25, 0.3, 1.6, K.mat('brick', '#7a3428'), 0.3, 1.8, -0.2, OVEN, 12); const mouth = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff8a2a').multiplyScalar(1.6) })); mouth.position.set(0, 0.8, 0.66); OVEN.add(mouth);
      const l = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), S.textMat('GLASS OVEN', { bg: '#2a2a30', fg: '#f2c230', w: 400, h: 100, border: false })); l.position.set(0, 1.55, 0.66); OVEN.add(l); }
    OVEN.position.set(-13.5, 0, -6.2); OVEN.rotation.y = 0.6;
    { const b = K.group(sc); b.position.set(-1.4, 0, -6.6); K.cyl(0.35, 0.35, 0.9, K.paint('#f2c230', { rough: 0.4 }), 0, 0, 0, b, 18); const l = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.3), S.textMat('STICKY|CLEAR', { bg: '#f2c230', fg: '#2a2a30', w: 200, h: 100, border: false })); l.position.set(0, 0.5, 0.36); b.add(l); K.cyl(0.36, 0.36, 0.05, K.paint('#2a2a30'), 0, 0.9, 0, b, 18); }
    N.scatter({ x0: -40, x1: 100, z0: -50, z1: -2, h: TER.h, kinds: { grass: 9000, grass2: 5000, flower: 300, flowerW: 300, flowerP: 150, pebble: 900, stone: 120, twig: 200, fern: 120 }, avoid: [[-16, 110, -1.4, 4.8], [-14, 0, -8, 0.5]], clump: true, seed: 3 });
    N.scatter({ x0: -15, x1: 0, z0: -8, z1: 0.5, h: () => 0.01, kinds: { pebble: 500, twig: 80, stone: 20, leaf: 120 }, avoid: [[-8, -4, -2.4, -0.6]], clump: true, seed: 4 });
    N.scatter({ x0: -80, x1: 140, z0: 12, z1: 120, h: VAL.h, kinds: { grass: 6000, grass2: 4000, flower: 300 }, clump: true, seed: 5 });
    for (let i = 0; i < 18; i++) { const x = -30 + i * 7, z = -12 - (i % 4) * 5; N.rock({ x, y: TER.h(x, z), z, size: 0.6 + (i % 3) * 0.5, seed: i + 30 }); N.bush({ x: x + 2.5, y: TER.h(x + 2.5, z + 2), z: z + 2, size: 0.9 + (i % 3) * 0.3, seed: i, flowers: i % 2 ? '#f2c12e' : null }); }
    for (let k = 0; k < 14; k++) { const x = -30 + k * 9, z = -20 - (k % 3) * 6; const t = S.tree({ h: 5 + (k % 3), seed: k + 9, colors: ['#3f7a34', '#4f8a3a', '#2e6a2c'] }); t.position.set(x, TER.h(x, z), z); }
    N.rock({ x: 31, y: 0, z: -1.8, size: 0.9, seed: 77 });     // Duke's rock beside the cliff road
    // ================= the car (hero prop): a glossy red roadster, chrome, leather seats, big chrome hubcaps =================
    CAR = K.group(sc); { const red = K.paint('#d0302a', { rough: 0.22 }), ch = K.chrome(), blk = K.paint('#1d1d22', { rough: 0.6 }), lea = K.paint('#6a3a1e', { rough: 0.5 }), cream = K.paint('#f4ead2', { rough: 0.3 });
      K.rbox(3.3, 0.55, 1.5, 0.22, red, 0, 0.78, 0, CAR); K.rbox(1.3, 0.38, 1.25, 0.16, red, 1.0, 1.15, 0, CAR); K.rbox(0.9, 0.42, 1.4, 0.18, red, -1.25, 1.15, 0, CAR);
      for (let k = 0; k < 7; k++) K.rbox(0.03, 0.3, 1.0, 0.01, ch, 1.67, 0.92, -0.45 + k * 0.15 - 0.0, CAR).scale.set(1, 1, 0.12);
      K.rbox(0.06, 0.4, 1.1, 0.03, ch, 1.66, 0.92, 0, CAR); K.rbox(3.4, 0.05, 0.04, 0.02, cream, 0, 1.05, 0.76, CAR); K.rbox(3.4, 0.05, 0.04, 0.02, cream, 0, 1.05, -0.76, CAR);
      for (const z of [-0.5, 0.5]) { K.sphere(0.15, ch, 1.62, 1.12, z, CAR); const gl = new THREE.Mesh(new THREE.CircleGeometry(0.12, 18), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff4d0').multiplyScalar(1.4) })); gl.position.set(1.77, 1.12, z); gl.rotation.y = Math.PI / 2; CAR.add(gl); }
      K.rbox(0.8, 0.12, 1.2, 0.05, lea, -0.35, 1.05, 0, CAR); K.rbox(0.15, 0.6, 1.2, 0.06, lea, -0.78, 1.35, 0, CAR);
      const sw = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 8, 22), blk); sw.position.set(0.12, 1.42, 0.3); sw.rotation.y = Math.PI / 2; sw.rotation.x = 0.6; CAR.add(sw);
      for (const z of [-0.66, 0.66]) K.rbox(0.06, 0.95, 0.06, 0.02, ch, PANEX, 1.5, z, CAR); K.rbox(0.06, 0.06, 1.38, 0.02, ch, PANEX - 0.12, 1.97, 0, CAR);
      for (const [x, z] of [[1.08, 0.8], [1.08, -0.8], [-1.08, 0.8], [-1.08, -0.8]]) { const fd = K.sphere(0.46, red, x, 0.62, z * 0.97, CAR, 1.15, 0.55, 0.5); void fd;
        const w = K.group(CAR); w.position.set(x, 0.4, z); const t = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.12, 12, 26), blk); w.add(t);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 26), ch); hub.rotation.x = Math.PI / 2; hub.position.z = z > 0 ? 0.06 : -0.06; w.add(hub); K.sphere(0.06, ch, 0, 0, z > 0 ? 0.1 : -0.1, w); WHEELS.push(w); if (x < 0 && z > 0) HUB = hub; }
      K.cyl(0.36, 0.36, 0.14, blk, -1.76, 1.0, 0, CAR, 22).rotation.z = Math.PI / 2;
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.14), S.textMat('ROCK-1', { bg: '#f2c230', fg: '#1a1a1a', w: 256, h: 80, border: false })); pl.position.set(1.72, 0.66, 0); pl.rotation.y = Math.PI / 2; CAR.add(pl); }
    // windshield states: thin glass, thick glass, baked glass, crazed white, laminated (two sheets + a sticky middle), the spiderweb
    const paneG = (t) => new THREE.BoxGeometry(t, 0.82, 1.26);
    PANE.thin = new THREE.Mesh(paneG(0.02), K.glass({ opacity: 0.32 })); PANE.thick = new THREE.Mesh(paneG(0.08), K.glass({ color: '#9ad8e8', opacity: 0.45 }));
    PANE.baked = new THREE.Mesh(paneG(0.03), K.glass({ color: '#b8f0c8', opacity: 0.4 })); PANE.craze = new THREE.Mesh(paneG(0.03), new THREE.MeshStandardMaterial({ map: crazeTex(), roughness: 0.6 }));
    PANE.lam = K.group(); { const a = new THREE.Mesh(paneG(0.015), K.glass({ opacity: 0.3 })); a.position.x = -0.02; PANE.lam.add(a); const b = a.clone(); b.position.x = 0.02; PANE.lam.add(b); const m = new THREE.Mesh(paneG(0.008), new THREE.MeshStandardMaterial({ color: '#ffe8a0', transparent: true, opacity: 0.25 })); PANE.lam.add(m); }
    for (const k in PANE) { const p = PANE[k]; p.position.set(PANEX, PANEY, 0); p.rotation.z = 0.28; CAR.add(p); }
    CRACK = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 0.82), new THREE.MeshBasicMaterial({ map: webTex(), transparent: true, depthWrite: false })); CRACK.position.set(PANEX + 0.03, PANEY, 0); CRACK.rotation.set(0, Math.PI / 2, 0.28); CAR.add(CRACK);
    for (const z of [-0.77, 0.77]) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.35, 0.02), K.glass({ color: '#b8f0c8', opacity: 0.4 })); s.position.set(-0.3, 1.32, z); CAR.add(s); SIDEW.push(s); }
    const shardM = K.glass({ opacity: 0.55, color: '#d8f4ff' });
    for (let k = 0; k < 18; k++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.09 + hash(k) * 0.06, 3), shardM); m.material.side = THREE.DoubleSide; sc.add(m); SHARDS.push(m); }
    for (let k = 0; k < 8; k++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.22 + hash(k + 4) * 0.12, 3), shardM); sc.add(m); BIG.push(m); }
    const pebM = K.glass({ opacity: 0.6, color: '#c8f4d8' }); for (let k = 0; k < 70; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.05), pebM); sc.add(m); PEBS.push(m); }
    // explainer: two sheets + a glowing sticky layer come together in front of the car
    LAYERS.a = new THREE.Mesh(paneG(0.02), K.glass({ opacity: 0.4 })); LAYERS.b = LAYERS.a.clone(); LAYERS.m = new THREE.Mesh(paneG(0.01), K.holo('#ffd84a', { strength: 1.2 }));
    for (const k in LAYERS) sc.add(LAYERS[k]);
    TRL = K.holoBox(0.12, 0.84, 1.28, 0, 0, 0, sc, '#ffd84a');
    // ================= cast: you (the inventor), Duke the ram (+ his "reflection"), a goat friend, birds =================
    YOU = K.stick({ jacket: '#2a62c8', pants: '#3a2a1e', hat: 'pilot', hatColor: '#6a3a1e', scarf: '#f2c230', glasses: '#2a2a30', gloves: '#f6f3ec', vest: '#8a5a34', belt: '#3a2418' }, { key: 'you' });
    const ram = (name) => { const a = K.animal('sheep', { name, scale: 1.35, color: '#f4efe2' }); for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.035, 8, 16, Math.PI * 1.5), K.paint('#c8a878', { rough: 0.5 })); h.position.set(sx * 0.11, 0.06, -0.02); h.rotation.set(0, Math.PI / 2, 0.6); a.head.add(h); } return a; };
    DUKE = ram('duke'); REFL = ram('reflection');
    for (let k = 0; k < 5; k++) BIRDS.push(K.animal('pigeon', { name: 'bird' + k, scale: 1.2 }));
    // lamps: the oven's glow, a warm sun bounce on the yard
    LAMPS.oven = K.lamp(-13.0, 1.0, -5.4, { color: '#ff9040', intensity: 8, distance: 7, flicker: 0.12, glowS: 0.8 });
  },

  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s); RIVER.update(f);
    const H = (x, z) => (z < 5 ? Math.max(0, TER.h(x, z)) : 0);
    const ROAD = f >= 896 && f < 990 || f >= 1175 && f < 1274 || f >= 1274;
    // ---------- the car: in the yard, then driving the cliff road ----------
    let cx = YARD[0], cz = YARD[2], cyaw = 0, csp = 0;
    if (f >= 896 && f < 990) { const u = sm(F.BUT10 - 4, F.WHERES + 8, f); cx = lerp(12, 31.5, u); cz = ROADZ + 0.4 * sm(F.HITS, F.WHERES + 6, f) * 3.2; cyaw = -0.35 * sm(F.HITS, F.WHERES, f); csp = 1; }
    else if (f >= 1094 && f < 1175) { cx = 2; cz = ROADZ; }
    else if (f >= 1175 && f < 1274) { const u = sm(1175, 1274, f); cx = lerp(20, 44, u); cz = ROADZ; csp = 1; }
    else if (f >= 1274) { cx = 46; cz = 0.6; }
    CAR.position.set(cx, 0, cz); CAR.rotation.y = cyaw; WHEELS.forEach((w) => (w.rotation.z = -cx / 0.4));
    const stage = f < 294 ? 'thin' : f < F.SHEET ? 'none' : f < F.CRASH ? 'thin' : f < F.TWICE - 4 ? 'none' : f < F.BIGGER ? 'thick' : f < F.BAKE + 20 ? 'none' : f < F.CRUMBLES ? 'baked' : f < F.SIDE ? 'none' : f < F.HITS ? 'baked' : f < 990 ? 'craze' : f < F.INSIDE ? 'none' : 'lam';
    for (const k in PANE) PANE[k].visible = k === stage;
    if (stage === 'thin' && f >= F.SHEET && f < F.SHEET + 14) PANE.thin.position.y = PANEY + (1 - e3((f - F.SHEET) / 14)) * 1.2; else PANE.thin.position.y = PANEY;
    if (stage === 'thick') PANE.thick.position.y = PANEY + (1 - e3((f - F.TWICE + 4) / 12)) * 1.2;
    if (stage === 'lam') PANE.lam.position.y = PANEY + (1 - e3((f - F.INSIDE) / 10)) * 0.0;
    CRACK.visible = f >= F.CRACK && stage === 'lam'; CRACK.scale.setScalar(CRACK.visible ? 0.4 + 0.6 * e3((f - F.CRACK) / 6) : 1);
    SIDEW.forEach((s) => (s.visible = f >= F.SIDE - 2));
    // ---------- shards / pebbles ----------
    const toW = (lx, ly, lz) => new THREE.Vector3(lx, ly, lz).applyMatrix4(CAR.matrixWorld); CAR.updateMatrixWorld(true);
    const burst = (list, f0, big) => list.forEach((m, k) => { const a = (f - f0) / 14; m.visible = f >= f0 && f < F.TWICE - 4 + (big ? 140 : 0) && f < (big ? F.BAKE + 20 : F.TWICE - 4); if (!m.visible) return; const t = clamp(a, 0, 1);
      const s = toW(PANEX, PANEY + (hash(k) - 0.5) * 0.6, (hash(k + 1) - 0.5) * 1.1), e = toW(-0.4 + (hash(k + 2) - 0.5) * 0.7, 1.12, (hash(k + 3) - 0.5) * 1.0);
      m.position.set(lerp(s.x, e.x, t), lerp(s.y, e.y, t) + Math.sin(Math.PI * t) * 0.5, lerp(s.z, e.z, t)); m.rotation.set(t < 1 ? f * 0.4 + k : -Math.PI / 2, t < 1 ? f * 0.3 : 0, k); });
    burst(SHARDS, F.CRASH, false); burst(BIG, F.BIGGER - 2, true);
    PEBS.forEach((m, k) => { const f0 = f >= F.HITS ? F.HITS + 30 : F.CRUMBLES; const a = (f - f0 - (k % 10)) / 16; m.visible = (f >= F.CRUMBLES && f < F.SIDE) || (f >= F.WHERES + 10 && f < 990); if (!m.visible) return; const t = clamp(a, 0, 1);
      const s = toW(PANEX, PANEY + (hash(k) - 0.5) * 0.7, (hash(k + 1) - 0.5) * 1.1); const e = toW(PANEX + 0.2 + hash(k + 2) * 0.6, 0.03, (hash(k + 3) - 0.5) * 1.2); m.position.set(lerp(s.x, e.x, t), lerp(s.y, e.y, t), lerp(s.z, e.z, t)); m.rotation.set(k, k * 2, f * 0.1 * (1 - t)); });
    // ---------- Duke ----------
    { let x = 6, z = YARD[2], yaw = -Math.PI / 2, mode = 'stand', expr = 'neutral', y, look = 0, vis = true;
      const hitX = YARD[0] + 2.15, charge = (f0, f1, x0) => { const u = sm(f0, f1, f); x = lerp(x0, hitX, u * u); mode = u < 1 ? 'run' : 'stand'; expr = 'angry'; if (f >= f1 && f < f1 + 12) { x = hitX + 0.6 * Math.sin(Math.PI * (f - f1) / 12); mode = 'jump'; expr = 'shock'; } };
      if (f < 111) charge(0, F.YOURS - 2, 6.5);
      else if (f < 185) { x = hitX + 0.3; mode = 'stand'; expr = 'angry'; look = (f % 20) < 10 ? 0.15 : -0.1; }
      else if (f < 343) { x = 1.5; z = -4.0; yaw = 2.6; mode = (f % 60) < 40 ? 'eat' : 'stand'; expr = 'angry'; }
      else if (f < 415) { const u = sm(F.HOPS - 6, F.STEALS, f); x = lerp(YARD[0] + 0.6, YARD[0] - 0.35, u); z = lerp(YARD[2] - 1.8, YARD[2], u); y = Math.sin(Math.PI * u) * 1.2 + u * 0.75; mode = u > 0 && u < 1 ? 'jump' : u >= 1 ? 'sit' : 'stand'; yaw = u >= 1 ? -Math.PI / 2 + Math.PI : -0.2; expr = u >= 1 ? 'happy' : 'neutral'; if (u >= 1) yaw = Math.PI / 2; }
      else if (f < 597) { if (f < F.SEES - 10) { x = 2.0; z = -3.2; yaw = -2.2; mode = 'walk'; } else charge(F.REFLECT, F.CRASH, 1.2); }
      else if (f < 746) { if (f < F.RUN - 8) { x = 8; z = YARD[2]; mode = 'stand'; expr = 'angry'; } else { charge(F.RUN - 8, F.BIGGER - 2, 22); } }
      else if (f < 896) { if (f < F.CRUMBLES - 10) { x = 0.5; z = -3.6; yaw = -2.6; mode = 'stand'; expr = 'neutral'; } else charge(F.CRUMBLES - 10, F.CRUMBLES, hitX + 1.5); }
      else if (f < 990) { const u = sm(F.HITS - 16, F.HITS, f); x = lerp(32.4, CAR.position.x + 1.9, u); z = lerp(-1.8, CAR.position.z, u); y = (u < 1 ? Math.sin(Math.PI * u) * 1.4 + 0.9 * (1 - u) : 0); mode = u > 0 && u < 1 ? 'jump' : 'stand'; yaw = -Math.PI / 2 - 0.4; expr = f >= F.HITS ? 'happy' : 'angry'; if (f >= F.HITS) { x = CAR.position.x + 2.4; z = CAR.position.z - 0.8; y = 0; mode = 'sit'; } }
      else if (f < 1094) { x = 3.5; z = -3.4; yaw = -2.4; mode = 'stand'; expr = 'angry'; look = 0.2; }
      else if (f < 1175) { const u = sm(1094, F.CRACK, f); x = lerp(16, 2 + 2.15, u); z = lerp(-14, ROADZ, u); y = H(x, z); mode = u < 1 ? 'run' : 'stand'; yaw = Math.atan2(-(ROADZ + 14), -(16 - 4.15)) ; yaw = -Math.PI / 2 - 0.9 * (1 - u); expr = 'angry'; if (f >= F.CRACK) { const b = sm(F.CRACK, F.CRACK + 14, f); x = 4.15 + b * 1.6; y = Math.sin(Math.PI * b) * 0.6; mode = b < 1 ? 'jump' : 'sit'; expr = 'shock'; yaw = -Math.PI / 2; } }
      else if (f < 1274) { x = 30; z = -1.8; y = 0.8; yaw = 2.6; mode = 'stand'; expr = 'sad'; }
      else { const hb = (f - F.FIGHT) % 18; x = 45.0; z = 0.6 + 1.75 + (f >= F.FIGHT && hb < 5 ? -0.15 : 0); yaw = Math.PI; mode = f >= F.FIGHT && hb < 5 ? 'jump' : 'stand'; expr = 'angry'; if (f >= F.END - 4) { z = 0.6 + 1.75 - 0.2 * e3((f - F.END + 4) / 4); mode = 'jump'; } }
      if (y === undefined) y = H(x, z);
      DUKE.set(f, { mode, x, y, z, yaw, expr, look }); DUKE.root.visible = vis;
      // his "reflection": a mirrored ram behind the glass when he faces the windshield
      const glassOn = PANE.thin.visible || PANE.thick.visible || PANE.baked.visible; const near = Math.abs(z - CAR.position.z) < 0.5 && x > CAR.position.x && x < CAR.position.x + 4.2 && glassOn;
      REFL.root.visible = false && near; if (REFL.root.visible) REFL.set(f, { mode: mode === 'run' ? 'run' : mode, x: 2 * (CAR.position.x + PANEX + 0.12) - x, y, z, yaw: Math.PI / 2, expr: 'angry', look: -look }); }
    // ---------- you ----------
    { let x = YARD[0] - 0.6, z = YARD[2] - 1.7, yaw = 0.3, seat, k;
      if (f < 185) k = [[0, 'shock', { expr: 'shock' }], [F.SHOWS, 'facepalm', { expr: 'pained' }]];
      else if (f < 294) k = [[185, 'hammer', { expr: 'deadpan', R: [0.4, -0.1 + 0.2 * Math.sin(f * 0.6), 'hammer'] }], [F.CLIFF - 3, 'point', { expr: 'nervous' }]];
      else if (f < 343) k = [[294, 'reach', { expr: 'smile' }], [F.FRESH - 3, 'cheer', { expr: 'grin' }]];
      else if (f < 415) k = [[343, 'shock', { expr: 'shock' }], [F.STEALS, 'angry', { expr: 'angry' }]];
      else if (f < 493) k = [[415, 'push', { expr: 'neutral' }], [F.PERFECT5 - 3, 'cheer', { expr: 'proud' }]];
      else if (f < 597) k = [[493, 'hips', { expr: 'smug' }], [F.CRASH, 'scared', { expr: 'scared' }], [F.SHARP, 'facepalm', { expr: 'pained' }]];
      else if (f < 654) k = [[597, 'hammer', { expr: 'neutral', R: [0.5, 0.0 + 0.15 * Math.sin(f * 0.8), 'open'] }], [F.MUCH - 3, 'hips', { expr: 'proud' }]];
      else if (f < 746) k = [[654, 'hips', { expr: 'smug' }], [F.HILL, 'shock', { expr: 'shock' }], [F.BIGGER, 'facepalm', { expr: 'pained' }]];
      else if (f < 896) { x = f < 790 ? -12.2 : YARD[0] - 0.6; z = f < 790 ? -5.0 : YARD[2] - 1.7; yaw = f < 790 ? 2.4 : 0.3; k = [[746, 'reach', { expr: 'excited', R: [0.6, 0.3, 'open'] }], [790, 'carry', { expr: 'proud', item: 'box' }], [F.CRUMBLES, 'shock', { expr: 'shock' }], [F.SIDE, 'point', { expr: 'grin' }]]; }
      else if (f < 990) { seat = 0.75; const p = CAR.position; x = p.x - 0.4; z = p.z + 0.3; yaw = Math.PI / 2 + CAR.rotation.y; k = [[896, 'sit', { expr: 'grin', R: [0.5, 0.1, 'open'], L: [0.5, 0.1, 'open'] }], [F.HITS, 'sit', { expr: 'scared', R: [0.6, -0.3, 'open'], L: [0.6, -0.3, 'open'] }]]; }
      else if (f < 1094) { x = YARD[0] + 3.1; z = YARD[2] - 1.2; yaw = -0.6; k = [[990, 'carry', { expr: 'excited', item: 'box' }], [F.STICKY - 3, 'show', { expr: 'grin', R: [0.7, -0.1, 'open'] }]]; }
      else if (f < 1175) { x = 1.2; z = ROADZ - 1.8; yaw = 0.6; k = [[1094, 'scared', { expr: 'nervous' }], [F.CRACK, 'shock', { expr: 'shock' }], [F.STUCK, 'celebrate', { expr: 'laugh' }]]; }
      else if (f < 1274) { seat = 0.75; const p = CAR.position; x = p.x - 0.4; z = p.z + 0.3; yaw = Math.PI / 2; k = [[1175, 'sit', { expr: 'grin', R: [0.5, 0.1, 'open'], L: [0.5, 0.1, 'open'] }], [F.CONGRATS, 'sit', { expr: 'laugh', R: [0.5, 0.9, 'open'], L: [0.5, 0.9, 'open'] }]]; }
      else { x = 47.6; z = 3.2; yaw = -Math.PI / 2 - 0.4; k = [[1274, 'hips', { expr: 'deadpan' }], [F.HUBCAP, 'facepalm', { expr: 'pained' }]]; }
      YOU.set(T.act(f, k, { seed: 5, blink: blink(5) }), { x, y: seat ? 0 : 0, z, yaw, seat }); }
    // ---------- explainer layers: two sheets + the sticky middle slide together ----------
    { const on = f >= F.GLUE - 6 && f < F.INSIDE + 4; const u = sm(F.STICKY - 4, F.INSIDE, f); const base = new THREE.Vector3(YARD[0] + PANEX + 1.3, PANEY + 0.2, YARD[2]);
      const spread = (1 - u) * 0.6; LAYERS.a.position.set(base.x - spread, base.y, base.z); LAYERS.b.position.set(base.x + spread, base.y, base.z); LAYERS.m.position.copy(base);
      for (const k in LAYERS) { LAYERS[k].visible = on; LAYERS[k].rotation.set(0, 0, 0.28); } LAYERS.m.visible = on && f >= F.STICKY - 4;
      TRL.visible = f >= F.CRACK && f < F.STUCK + 20; if (TRL.visible) { const v = toW(PANEX, PANEY, 0); TRL.position.copy(v); TRL.rotation.set(0, CAR.rotation.y, 0.28); } }
    // ---------- background: birds circling over the valley, the oven glow ----------
    BIRDS.forEach((b, k) => { const a = f * 0.012 + k * 1.3; b.set(f + k * 9, { mode: 'jump', flap: true, x: 20 + Math.cos(a) * (12 + k * 2), y: 10 + k * 0.8 + Math.sin(f * 0.05 + k), z: 20 + Math.sin(a) * 8, yaw: -a }); });
    LAMPS.oven.base = 8;
    if (f >= F.CRASH && f < F.CRASH + 6) K.sparks(f, F.CRASH, F.CRASH + 6, () => toW(PANEX, PANEY, 0).toArray(), { rate: 14, speed: 2 });
    if (f >= F.CRACK && f < F.CRACK + 6) K.sparks(f, F.CRACK, F.CRACK + 6, () => toW(PANEX + 0.05, PANEY, 0.1).toArray(), { rate: 12, speed: 1.6 });
    K.puff(f, F.CRASH, YARD[0] + 2.2, YARD[2], 8, 0.5); K.puff(f, F.BIGGER - 2, YARD[0] + 2.2, YARD[2], 10, 0.6); K.puff(f, F.WHERES, CAR.position.x + 1.6, CAR.position.z + 1.0, 12, 0.8);
    K.puff(f, F.CRACK, CAR.position.x + 2.2, CAR.position.z, 9, 0.6); K.puff(f, F.END, 45, 1.9, 8, 0.4);
    if (f >= 896 && f < 990 || f >= 1175 && f < 1274) K.steam(f, () => toW(-1.9, 0.5, 0.3).toArray(), { rate: 4, size: 0.3, rise: 0.3, color: '#c8c0b8', seed: 2, alpha: 0.4 });
    if (f >= F.WHERES && f < 990) K.steam(f, [CAR.position.x + 1.5, 0.6, CAR.position.z + 1.6], { rate: 6, size: 0.6, rise: 0.4, color: '#c8b490', seed: 6 });

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P2 = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y - 0.4, p.z], [p.x, p.y + h, p.z]]; };
    const PD = () => { const p = DUKE.root.position; return [[p.x - 0.7, p.y - 0.3, p.z - 0.5], [p.x + 0.7, p.y + 1.3, p.z + 0.5]]; };
    const PC = () => { const p = CAR.position; return [[p.x - 1.8, -0.2, p.z - 0.9], [p.x + 1.8, 2.0, p.z + 0.9]]; };
    if (sh(0, 52)) {               // 1. hook: Duke charges the car from the side (low, the car big, Duke in motion)
      cam = { pos: [lerp(12.5, 12.0, u), 1.5, lerp(-0.9, -1.0, u)], look: [-4, 0.9, -1.6], fov: 36 }; cam.mb = 0.3; dof = { focus: 9, cinf: 4 };
    } else if (sh(52, 111)) {      // 2. "Today he meets yours" — nose to the glass (full, push, skid dust)
      cam = K.fit([...PC(), ...PD(), ...P2(YOU)], { yaw: lerp(64, 58, u), pitch: 10, fov: 40 * K.push(u, 0.06), margin: 1.15, maxDist: 9 });
    } else if (sh(111, 185)) {     // 3. each one shows him another ram — Duke vs his reflection (over his shoulder)
      cam = K.fit([...PD(), [YARD[0] + PANEX, PANEY + 0.5, YARD[2]], [YARD[0] + PANEX, 0.2, YARD[2]]], { yaw: lerp(104, 96, u), pitch: 6, fov: 40 * K.push(u, 0.08), margin: 1.2, maxDist: 5 }); dof = { focus: 3.2, cinf: 8 };
    } else if (sh(185, 240)) {     // 4. you're building the first car in Rockbottom (wide, the yard, the shed)
      cam = K.fit([...PC(), ...P2(YOU), [-13.5, 0, -6.2], [-8, 3.4, -8.5], ...PD()], { yaw: lerp(96, 86, e3(u)), pitch: 12, fov: 44, margin: 1.03, maxDist: 12 });
    } else if (sh(240, 294)) {     // 5. its only road hugs a cliff — crane over the edge to the valley 900 ft below
      cam = { pos: [lerp(0, 6, u), lerp(4, 7, e3(u)), lerp(-2, 1, u)], look: [lerp(4, 14, u), lerp(0.5, -12, e3(u)), 14], fov: 50 }; dof = { focus: 20, cinf: 2 };
    } else if (sh(294, 343)) {     // 6. you skip the window — fresh air (full, you cheering by the car)
      cam = K.fit([...PC(), ...P2(YOU)], { yaw: lerp(58, 66, u), pitch: 8, fov: 40, margin: 1.1, maxDist: 6 });
    } else if (sh(343, 415)) {     // 7. Duke hops in and steals the driver's seat (follow, then settle)
      cam = K.fit([...PC(), ...PD(), ...P2(YOU)], { yaw: lerp(-60, -50, u), pitch: 14, fov: 42, margin: 1.08, maxDist: 7 });
    } else if (sh(415, 493)) {     // 8. a sheet of glass slides down — "Perfect." (front three-quarter, push)
      cam = K.fit([...PC(), ...P2(YOU)], { yaw: lerp(28, 36, u), pitch: 8, fov: 40 * K.push(u, 0.06), margin: 1.08, maxDist: 6 });
    } else if (sh(493, 535)) {     // 9. he sees his reflection: charge (low, from behind Duke)
      cam = K.fit([...PC(), ...PD()], { yaw: lerp(14, 6, u), pitch: 4, fov: 42, margin: 1.05, maxDist: 7 }); cam.mb = 0.8;
    } else if (sh(535, 597)) {     // 10. CRASH — sharp pieces all over your seat (hard cut, high three-quarter, shake)
      cam = ofs(K.fit([...PC(), ...P2(YOU), ...PD()], { yaw: lerp(-36, -30, u), pitch: 26, fov: 42 * K.punch(f, F.CRASH, 0.14, 6), margin: 1.05, maxDist: 7 }), shk(F.CRASH, 0.05));
    } else if (sh(597, 654)) {     // 11. twice as thick — you knock on it, "Much better." (medium)
      cam = K.fit([...PC(), ...P2(YOU)], { yaw: lerp(70, 62, u), pitch: 6, fov: 40, margin: 1.12, maxDist: 5 });
    } else if (sh(654, 712)) {     // 12. a running start from the next hill (track Duke, telephoto, whip)
      const p = DUKE.root.position; cam = K.fit([...PD(), [p.x - 3, 0, p.z], [p.x + 2, 1.5, p.z]], { yaw: lerp(64, 76, u), pitch: 6, fov: 38, margin: 1.2, maxDist: 9 }); cam.mb = 1;
    } else if (sh(712, 746)) {     // 13. bigger pieces (hard cut, shake)
      cam = ofs(K.fit([...PC(), ...PD(), ...P2(YOU)], { yaw: lerp(50, 44, u), pitch: 14, fov: 42, margin: 1.05, maxDist: 7 }), shk(F.BIGGER - 2, 0.05));
    } else if (sh(746, 800)) {     // 14. bake the glass extra hard: the glowing oven (warm)
      cam = K.fit([[-13.5, 0, -6.2], [-13.5, 2.6, -6.2], ...P2(YOU)], { yaw: lerp(40, 50, u), pitch: 8, fov: 40, margin: 1.12, maxDist: 6 });
    } else if (sh(800, 865)) {     // 15. it crumbles into tiny pebbles (close on the pane, then pebbles pour)
      cam = K.fit([...PC(), ...PD()], { yaw: lerp(72, 80, u), pitch: 10, fov: 40 * K.punch(f, F.CRUMBLES, 0.1, 6), margin: 1.1, maxDist: 5 });
    } else if (sh(865, 896)) {     // 16. perfect for side windows (side insert, push)
      const p = CAR.position; cam = { pos: [p.x - 0.4, 1.5, p.z + lerp(3.4, 3.0, u)], look: [p.x - 0.3, 1.2, p.z], fov: 40 }; dof = { focus: 3.0, cinf: 10 };
    } else if (sh(896, 934)) {     // 17. MIST: the cliff road — you drive, Duke waits on his rock (wide, track)
      cam = K.fit([...PC(), [32, 0, -2], [32, 2.5, -2], [CAR.position.x + 6, 0, 5]], { yaw: lerp(60, 70, u), pitch: 14, fov: 46, margin: 1.03, maxDist: 16 });
    } else if (sh(934, 990)) {     // 18. Duke hits it — a white cloud — "Where's the road?" (front, the drop, punch + shake)
      cam = ofs(K.fit([...PC(), ...PD(), [CAR.position.x + 3, -2, 5.5]], { yaw: lerp(20, 12, u), pitch: 10, fov: 42 * K.punch(f, F.HITS, 0.14, 6), margin: 1.08, maxDist: 8 }), shk(F.HITS, 0.05));
    } else if (sh(990, 1040)) {    // 19. MIST: last idea — glue + the explainer layers (glow, push)
      cam = K.fit([...PC(), ...P2(YOU), [YARD[0] + PANEX + 2.2, PANEY, YARD[2]]], { yaw: lerp(56, 64, u), pitch: 8, fov: 40, margin: 1.1, maxDist: 6 });
    } else if (sh(1040, 1094)) {   // 20. the sticky clear layer squeezes between the sheets (close on the layers)
      const b = LAYERS.m.position; cam = { pos: [b.x + lerp(2.6, 2.3, u), b.y + 0.5, b.z + 2.6], look: [b.x, b.y, b.z], fov: 40 }; dof = { focus: 2.5, cinf: 12 };
    } else if (sh(1094, 1115)) {   // 21. Duke charges downhill (wide, high, follow)
      cam = K.fit([...PC(), ...PD(), [16, 3, -14]], { yaw: lerp(80, 74, u), pitch: 16, fov: 46, margin: 1.03, maxDist: 16 }); cam.mb = 1;
    } else if (sh(1115, 1145)) {   // 22. CRACK! (hard cut, punch + shake; the spiderweb)
      cam = ofs(K.fit([...PC(), ...PD(), ...P2(YOU)], { yaw: lerp(30, 26, u), pitch: 8, fov: 40 * K.punch(f, F.CRACK, 0.18, 6), margin: 1.08, maxDist: 6 }), shk(F.CRACK, 0.06));
    } else if (sh(1145, 1175)) {   // 23. every piece stays stuck (insert on the web, x-ray outline)
      const p = CAR.position; cam = { pos: [p.x + 3.0, 1.9, p.z + 1.6], look: [p.x + PANEX, PANEY, p.z], fov: 40 }; dof = { focus: 3.4, cinf: 12 };
    } else if (sh(1175, 1214)) {   // 24. you can still see the road — through the cracked glass (inside the car, over your shoulder)
      const p = CAR.position; cam = { pos: [p.x - 1.4, 2.2, p.z - 0.6], look: [p.x + 6, 1.2, p.z + 0.3], fov: 46 }; dof = { focus: 2.5, cinf: 6 };
    } else if (sh(1214, 1274)) {   // 25. congratulations — the car rolls down the cliff road, valley below (wide, glide)
      cam = K.fit([...PC(), [CAR.position.x + 8, -6, 8], ...PD()], { yaw: lerp(110, 96, u), pitch: lerp(18, 10, u), fov: 46, margin: 1.03, maxDist: 16 });
    } else {                       // 26. Duke fights your hubcap — ends on the headbutt (punch + shake)
      cam = ofs({ pos: [lerp(41.9, 42.2, u), 1.25, 4.3], look: [45.2, 0.75, 1.8], fov: 46 * K.punch(f, F.END, 0.14, 6) }, shk(F.END, 0.05)); dof = { focus: 3, cinf: 6 };
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- graphics ----------
    K.mist(f, 890, 12); K.mist(f, 984, 12); K.mist(f, 1169, 12);
    K.badge(f, F.N40, '40 WINDSHIELDS', { sx: 0.42, sy: 0.16 }, { icon: 'warn', f1: 111 });
    K.badge(f, F.SKIP, '1. NO GLASS', { sx: 0.42, sy: 0.16 }, { icon: 'x', f1: 415 });
    K.badge(f, F.SHEET, '2. THIN GLASS', { sx: 0.42, sy: 0.16 }, { icon: 'x', f1: 597 });
    K.badge(f, F.TWICE, '3. THICK GLASS', { sx: 0.42, sy: 0.16 }, { icon: 'x', f1: 746 });
    K.badge(f, F.BAKE, '4. BAKED GLASS', { sx: 0.42, sy: 0.16 }, { icon: 'x', f1: 990 });
    K.badge(f, F.SIDE, 'SIDE WINDOWS', [CAR.position.x - 0.3, 1.9, CAR.position.z + 0.8], { icon: 'check', f1: 896, size: 0.8 });
    K.badge(f, F.GLUE, '5. GLASS SANDWICH', { sx: 0.42, sy: 0.16 }, { icon: 'check', f1: 1175 });
    K.badge(f, F.STUCK, 'CRACKED, NOT BROKEN', { sx: 0.42, sy: 0.24 }, { style: 'stamp', icon: 'check', f1: 1214 });
    K.badge(f, F.CONGRATS, 'WINDSHIELD!', { sx: 0.42, sy: 0.24 }, { style: 'stamp', f1: 1274 });
    const dh = () => { const p = DUKE.root.position; return [p.x, p.y + 1.45, p.z]; };
    K.emote(f, F.ANOTHER, 'anger', dh, { dur: 28 }); K.emote(f, F.STEALS, 'heart', dh, { dur: 26 }); K.emote(f, F.SEES, 'qbang', dh, { dur: 22 });
    K.emote(f, F.WHERES, 'q', YOU, { dur: 26 }); K.emote(f, F.CRACK + 14, 'stars', dh, { dur: 28 }); K.emote(f, F.HUBCAP, 'anger', dh, { dur: 26 });
    // ---------- light: golden afternoon in the yard, lower sun on the cliff road, sunset for the last drive ----------
    const late = sm(860, 900, f) * 0.5 + sm(1160, 1200, f) * 0.5;
    const Lt = K.light('golden', { az: lerp(60, 80, late), el: lerp(32, 14, late), exposure: 1.0, sat: 0.95, con: 0.4, ink: 0.5, sun: late > 0.6 ? '#ffb070' : '#ffc88e', skyHor: late > 0.6 ? '#ffb88a' : '#ffd6a6' });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
