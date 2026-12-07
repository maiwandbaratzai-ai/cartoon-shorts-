// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Soda Bottle Threads Have Slits" — invented story, engine 1: The Upgrade (SCRIPTS.md §000). 45 s, Channel B.
// Boardwalk soda king Barnaby ("No gaps, no leaks!") seals every "sloppy" little slit in his bottle threads with SEAL-O
// glue. Festival day on Gullhaven boardwalk: 400 bottles sunbathe on towels like tiny tourists; a tourist twists one and
// the cap clears the Ferris wheel; twice as tight = twice as far (one splashes by a sailboat); by two, caps rain on the
// beach and knock the lifeguard off his chair. Old Pearl from the lemonade stand opens her old bottle: it only hisses —
// the fizz sneaks out through the slits while the threads still hold the cap (x-ray). Small gaps, no rockets.
// Duchess the duck only wants one cap to wear as a crown: Barnaby's last rocket lands on her head.
// Real why: vent slots cut through the neck threads let the gas escape while the cap is still held by the threads,
// so a loosened cap can't be blown off like a cork ("anti-missiling" vents).
import { TOTAL, LINES, wf } from './capvent_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let STEP, THREE, F = {}, SAND, DUNE, SEA, BARN, PEARL, GUARD, TOUR, ICEMAN, BEACH = [], EXTRAS = [], DUCH, DUCKS = [], GULLS = [], WHEEL, GONDS = [], BOATS = [];
let BARNB, PEARLB, TOURB, CAPH, TUBE, WRENCH, FILE, SHELL, UMBS = [], FLY = [], TOWELIM, XBOX, TRACES = [], LYING;
const hS = (x, z) => (SAND ? SAND.h(x, z) : -1.15) - Math.max(0, z - 15) * 0.2;   // beach sand height (slopes into the sea)
const hD = (x, z) => (DUNE ? DUNE.h(x, z) : -0.35);
const SEAY = -1.55;
// ---- layout ----
const BST = [0, 0, -4.8];                 // Barnaby's stall (FIZZ & CO.) group origin; counter top y 1.11 at z -4.05
const PST = [-7, 0, -4.8];                // Pearl's lemonade stand
const CTOP = 1.11, CZ = -4.05;
const BB = [0.45, CTOP, CZ];              // Barnaby's hero bottle on his counter
const PB = [-6.65, CTOP, CZ];             // Pearl's old bottle on her counter
const BS = 1.4;                           // hero bottle scale (0.36 m * 1.4 = 0.5 m "jumbo")
const CHAIR = [7, 0, 11];                 // lifeguard chair (y from sand)
const SEATH = 2.0;                        // lifeguard seat height above the sand
const TOW = { x0: -2.9, x1: 2.95, z0: -2.55, z1: -1.2, nx: 40, nz: 10 };   // 400 sunbathing bottles
const towelPos = (i) => { const c = i % TOW.nx, r = Math.floor(i / TOW.nx); return [TOW.x0 + c * (TOW.x1 - TOW.x0) / (TOW.nx - 1), 0.02, TOW.z0 + r * (TOW.z1 - TOW.z0) / (TOW.nz - 1)]; };
const NECK = { y0: 0.316, y1: 0.342, r: 0.0228, turns: 1.6, gaps: 4 };   // thread band on the neck (unit bottle)

function canvasTex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4; return t; }
const stripeTex = (a, b, n = 8, rep = [1, 1]) => canvasTex(256, 64, (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * w / n, 0, w / n + 1, h); } }, rep);

// ---- the bottle: glass body, orange soda, label, neck ring, threads with 4 vent slits (or glued shut), ridged cap ----
const BODY = [[0, 0], [0.046, 0.0], [0.055, 0.008], [0.058, 0.03], [0.058, 0.2], [0.055, 0.232], [0.042, 0.268], [0.028, 0.292], [0.021, 0.302], [0.021, 0.346], [0.0185, 0.349]];
const LIQ = [[0, 0.006], [0.052, 0.01], [0.054, 0.03], [0.054, 0.2], [0.051, 0.23], [0.04, 0.255], [0.0, 0.255]];
function threadGeo(a0, a1) {   // a piece of the helical thread between angles a0..a1 (radians along the helix)
  const curve = new THREE.Curve(); const A = NECK.turns * Math.PI * 2;
  curve.getPoint = (t, out = new THREE.Vector3()) => { const a = a0 + (a1 - a0) * t; return out.set(Math.cos(a) * NECK.r, NECK.y0 + (NECK.y1 - NECK.y0) * (a / A), Math.sin(a) * NECK.r); };
  return new THREE.TubeGeometry(curve, 16, 0.0019, 6, false); }
function bottle(K, o = {}) {
  const S = K.set, g = K.group(o.parent || K.scene); const glass = K.glass({ color: o.glass || '#d8f2e8', opacity: 0.32 });
  const body = new THREE.Mesh(new THREE.LatheGeometry(BODY.map(([r, y]) => new THREE.Vector2(r, y)), 40), glass); body.renderOrder = 3; g.add(body);
  const lq = K.paint(o.soda || '#f0841c', { rough: 0.12 }); lq.transparent = true; lq.opacity = 0.88;
  const liq = new THREE.Mesh(new THREE.LatheGeometry(LIQ.map(([r, y]) => new THREE.Vector2(r, y)), 32), lq); g.add(liq);
  for (let k = 0; k < 14; k++) K.sphere(0.003 + hash(k + 3) * 0.004, K.paint('#fff4d8', { rough: 0.2 }), Math.cos(k * 2.4) * 0.035 * hash(k), 0.03 + hash(k + 9) * 0.2, Math.sin(k * 2.4) * 0.035 * hash(k), g);
  const lab = new THREE.Mesh(new THREE.CylinderGeometry(0.0596, 0.0596, 0.08, 40, 1, true), S.textMat(o.label || 'FIZZ & CO.', { bg: o.labelBg || '#d8322a', fg: '#fff6dc', w: 512, h: 96, border: false }));
  lab.position.y = 0.14; lab.rotation.y = -Math.PI / 2; g.add(lab);
  for (const y of [0.1, 0.18]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.0598, 0.0022, 6, 40), K.gold()); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.0255, 0.0034, 8, 32), K.paint('#e4f2ee', { rough: 0.2 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.306; g.add(ring);
  // threads: 4 gaps per turn line up into vertical slits
  const thrM = K.paint('#d8ece6', { rough: 0.25 }); const threads = [], A = NECK.turns * Math.PI * 2, gw = 0.32, per = Math.PI * 2 / NECK.gaps;
  for (let a = 0; a < A - 0.05; a += per) { const t = new THREE.Mesh(threadGeo(a + gw / 2, Math.min(A, a + per - gw / 2)), thrM); g.add(t); threads.push(t); }
  const glue = []; if (o.sealed) { const gm = K.paint('#f2c230', { rough: 0.3 }); for (let a = 0; a < A; a += per) { const y = NECK.y0 + (NECK.y1 - NECK.y0) * (a / A);
    const b = K.sphere(0.0042, gm, Math.cos(a) * NECK.r, y, Math.sin(a) * NECK.r, g, 1, 0.8, 1.6); b.rotation.y = -a; glue.push(b); } }
  // cap: ridged red plastic, printed top, tamper band
  const cap = K.group(g); cap.position.y = 0.33; const cm = K.paint(o.capColor || '#d8322a', { rough: 0.3 });
  const side = new THREE.Mesh(new THREE.CylinderGeometry(0.0262, 0.0268, 0.03, 36, 1, true), cm); side.material.side = THREE.DoubleSide; cap.add(side);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.0262, 0.0262, 0.003, 36), cm); top.position.y = 0.0155; cap.add(top);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.019, 28), S.textMat(o.capText || 'FIZZ', { bg: '#fff6dc', fg: '#d8322a', w: 128, h: 128, border: false })); disc.rotation.x = -Math.PI / 2; disc.position.y = 0.0172; cap.add(disc);
  const ridges = []; for (let k = 0; k < 30; k++) { const a = k / 30 * Math.PI * 2; const r = new THREE.Mesh(new THREE.BoxGeometry(0.0022, 0.026, 0.002), cm); r.position.set(Math.cos(a) * 0.0272, 0, Math.sin(a) * 0.0272); r.rotation.y = -a; cap.add(r); ridges.push(r); }
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.0258, 0.0022, 6, 32), cm); band.rotation.x = Math.PI / 2; band.position.y = 0.312; g.add(band);
  g.scale.setScalar(o.scale || 1);
  return { g, cap, side, top, ridges, threads, glue, thrM, cm, liq };
}
// a flying cap (bigger than life so it reads in wide shots), with a printed top
function flyCap(K) { const g = K.group(); const cm = K.paint('#d8322a', { rough: 0.3 });
  const s = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.062, 0.06, 24), cm); g.add(s);
  const d = new THREE.Mesh(new THREE.CircleGeometry(0.045, 20), K.set.textMat('FIZZ', { bg: '#fff6dc', fg: '#d8322a', w: 128, h: 128, border: false })); d.rotation.x = -Math.PI / 2; d.position.y = 0.031; g.add(d);
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, r = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.05, 0.005), cm); r.position.set(Math.cos(a) * 0.062, 0, Math.sin(a) * 0.062); r.rotation.y = -a; g.add(r); }
  g.scale.setScalar(1.8); g.visible = false; return g; }

// ---------- flying-cap events (pure functions of the frame) ----------
// each: { t0, dur, p0, p1, h, win:[a,b], hit?: frame it lands }; pos(f) = parabola, then lies still at p1 (until win end)
const EV = [];
const HOOKI = (k) => (k % 10) * 40 + 18 + ((k * 7) % 21);   // hook rockets come from the right half of the towels (in frame)
const parab = (e, f) => { const u = clamp((f - e.t0) / e.dur, 0, 1), k = e.ease ? e.ease(u) : u;
  return [lerp(e.p0[0], e.p1[0], k), lerp(e.p0[1], e.p1[1], k) + 4 * e.h * k * (1 - k), lerp(e.p0[2], e.p1[2], k), u]; };
function buildEvents() {
  EV.length = 0;
  // hook: 18 caps rocket off the sunbathing bottles (some already in the air on frame 0)
  for (let k = 0; k < 18; k++) { const i = HOOKI(k), p = towelPos(i); const t0 = -34 + k * 7, dur = 36 + (k % 4) * 5;
    EV.push({ id: 'h' + k, i, t0, dur, p0: [p[0], 0.4, p[2]], p1: [p[0] + (hash(k) - 0.4) * 7, 0.03, p[2] + 1.5 + hash(k + 5) * 3.5], h: 2.6 + hash(k + 2) * 2.0, win: [0, 134], spin: 0.5 + hash(k), big: 2.8 }); }
  // L1: one cap flies in and knocks the lifeguard off his chair
  const hd = [CHAIR[0], 0, CHAIR[2]]; hd[1] = hS(CHAIR[0], CHAIR[2]) + SEATH + 1.25;
  EV.push({ id: 'guard', t0: F.KNOCK - 16, dur: 16, p0: [CHAIR[0] - 5, hd[1] + 2.5, CHAIR[2] - 6], p1: [hd[0] - 0.05, hd[1], hd[2] - 0.1], h: 0.6, win: [134, 192], next: { dur: 24, p1: [CHAIR[0] + 1.6, hS(CHAIR[0] + 1.6, CHAIR[2] + 1.4) + 0.04, CHAIR[2] + 1.4], h: 1.2 } });
  // L6: the tourist's cap clears the Ferris wheel
  EV.push({ id: 'wheel', t0: F.CAP6, dur: 52, p0: [F.TB[0], F.TB[1] + 0.25, F.TB[2]], p1: [-25, 0.0, -32], h: 24, win: [F.CAP6 - 2, 718], big: 5 });
  // L7: twice as far: off the railing, out to sea next to a sailboat
  EV.push({ id: 'far', t0: F.FLEW - 2, dur: 22, p0: [-2.6, 1.45, 3.95], p1: [-4.5, SEAY, 44], h: 9, win: [F.FLEW - 4, 818], sea: true, big: 5 });
  // L8: caps rain on the beach and the boardwalk (three bonk Barnaby's hat)
  for (let k = 0; k < 44; k++) { const onB = k % 4 === 0, x = onB ? 1.5 + hash(k) * 5 : -11 + hash(k) * 22, z = onB ? -0.6 + hash(k + 3) * 3.4 : 5 + hash(k + 3) * 11;
    const y1 = onB ? 0.03 : hS(x, z) + 0.03, t0 = 790 + k * 2.2;
    EV.push({ id: 'r' + k, t0, dur: 24, p0: [x - 1.5, 15 + hash(k + 7) * 5, z - 1], p1: [x, y1, z], h: 0, ease: (u) => u * u, win: [800, 896], spin: 1 }); }
  for (let k = 0; k < 3; k++) { const hat = F.HAT(F.NOGAPS8 - 10 + k * 9); EV.push({ id: 'hat' + k, t0: F.NOGAPS8 - 30 + k * 9, dur: 20, p0: [hat[0] - 1, 12, hat[2] - 0.5], p1: hat, h: 0, ease: (u) => u * u, win: [860, 896], next: { dur: 16, p1: [hat[0] + 1.2 - k * 0.8, 0.03, hat[2] + 1.0], h: 0.9 } }); }
  // L12: Barnaby's last rocket comes down on Duchess
  EV.push({ id: 'last', t0: F.LAST - 50, dur: F.CROWN - (F.LAST - 50), p0: [F.DQ[0] + 1.5, 24, F.DQ[2] - 2], p1: [F.DQ[0], F.DQ[1], F.DQ[2]], h: 0, ease: (u) => 1 - Math.pow(1 - u, 1.6), win: [1196, TOTAL], spin: 0.6, stay: true });
}
const capAt = (e, f) => { if (f < e.t0) return null; const end = e.t0 + e.dur;
  if (f <= end || !e.next) { const p = parab(e, f); return { p, flying: p[3] < 1 }; }
  const n = { t0: end, dur: e.next.dur, p0: e.p1, p1: e.next.p1, h: e.next.h }; const p = parab(n, f); return { p, flying: p[3] < 1 }; };

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { SHOT: W(0, 'shot'), ROCK: W(0, 'rockets'), PROG: W(0, 'progress'), KNOCK: W(1, 'knocked'), CHAIRW: W(1, 'chair'),
      MORN: W(2, 'morning'), SEALED: W(2, 'sealed'), SLOPPY: W(2, 'sloppy'), SLIT: W(2, 'slit'), THREADS: W(2, 'threads'),
      NOGAPS3: W(3, 'no'), BUFF: W(3, 'buffing'), BOW: W(3, 'bow'), DUCHW: W(4, 'duchess'), WANTED: W(4, 'wanted'), CROWN4: W(4, 'crown'),
      NOON: W(5, 'noon'), N400: W(5, '400'), SUNB: W(5, 'sunbathing'), TOURISTS: W(5, 'tourists'), TWIST: W(6, 'twisted'), CAP6: W(6, 'cap'), CLEARED: W(6, 'cleared'), WHEELW: W(6, 'ferris'),
      SCREWED: W(7, 'screwed'), TIGHT: W(7, 'tight'), FLEW: W(7, 'flew'), FAR: W(7, 'far'), WORSE: W(8, 'worse'), RAINED: W(8, 'rained'), NOGAPS8: W(8, 'no'),
      PEARLW: W(9, 'pearl'), OPENED: W(9, 'opened'), HISSED: W(9, 'hissed'), SNEAK: W(10, 'sneaked'), SLITS10: W(10, 'slits'), THR10: W(10, 'threads'), HELD: W(10, 'held'),
      FIRST: W(11, 'first'), SMALL: W(11, 'small'), ROCKETS11: W(11, 'rockets'), LAST: W(12, 'last'), DOWN: W(12, 'down'), DUCH12: W(12, 'duchess'), CROWN: W(12, 'crown') };
    F.TB = [-0.2, 1.25, -0.55];               // the tourist's bottle (in her hands) when the cap pops
    F.BAR8 = [3.2, 0, 0.6];                   // Barnaby during the cap rain
    F.HAT = () => [F.BAR8[0] + 0.02, 2.32, F.BAR8[2] + 0.02];
    F.DQ = [1.9, 0, -0.5]; F.DQ[1] = 0.66;    // where Duchess's head ends up (crown landing point)
    F.END = TOTAL - 1;

    // ================= ground: beach sand (slopes into the sea), grassy dunes behind the stalls, the sea =================
    SAND = N.terrain({ x: 0, z: 13, w: 160, d: 34, hills: 0.35, scale: 0.08, colors: ['#d8bc84', '#c8a46e', '#a8865a'], y: -1.15, seed: 11 });
    { const P = SAND.mesh.geometry.attributes.position; for (let i = 0; i < P.count; i++) P.setY(i, P.getY(i) - Math.max(0, P.getZ(i) - 15) * 0.2); SAND.mesh.geometry.computeVertexNormals(); }
    DUNE = N.terrain({ x: 0, z: -36, w: 160, d: 56, hills: 1.6, colors: ['#7a9a4a', '#5f8a3e', '#c8b47a'], y: -0.35, keep: [[-34, 34, -12, -7.5]], seed: 4 });
    SEA = N.water({ x: 0, z: 98, w: 240, d: 160, y: SEAY, waves: 0.12, color: '#3cc0d0', deep: '#0d5a8a' });
    N.mountains({ radius: 150, count: 9, h: 46, arc: [Math.PI * 1.08, Math.PI * 1.92], snow: 2, base: '#6a8a4a', rock: '#8a8070', seed: 5 });
    K.addClouds(12, 700, 150);
    N.scatter({ x0: -45, x1: 45, z0: 4.2, z1: 19, h: hS, kinds: { shell: 1200, pebble: 1800, stone: 60, twig: 260, dry: 2600, hay: 500 }, avoid: [[-1.5, 1.5, 4, 7.5]], clump: true, seed: 12 });
    N.scatter({ x0: -50, x1: 50, z0: -46, z1: -7.6, h: hD, kinds: { grass: 9000, grass2: 6000, dry: 2500, flower: 400, flowerW: 300, flowerR: 200, pebble: 500, fern: 120, twig: 150, mushroom: 30 }, clump: true, seed: 13 });
    for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1, x = s * (11 + (i * 7 % 22)), z = 17 + (i % 4) * 1.2; N.rock({ x, y: hS(x, z) - 0.2, z, size: 0.5 + (i % 4) * 0.35, seed: i + 3, color: '#8a8478' }); }
    for (let i = 0; i < 10; i++) { const x = -40 + i * 9 + (i % 3) * 2, z = -11 - (i % 3) * 5; N.bush({ x, y: hD(x, z), z, size: 1.0 + (i % 3) * 0.4, seed: i + 30, flowers: i % 3 === 0 ? '#f08aa8' : i % 3 === 1 ? '#fff4d0' : null }); }
    for (let k = 0; k < 18; k++) { const x = -44 + k * 5.4 + (k % 3), z = -14 - (k % 4) * 5; if (x > -24 && x < -10 && z > -28) continue; const t = S.tree({ h: 4 + (k % 3), seed: k + 4 }); t.position.set(x, hD(x, z), z); }

    // ================= the boardwalk: planks, piles, fascia, railing with a gap for the beach stairs =================
    const G = K.group();
    const plank = K.toon({ color: '#ffffff', map: canvasTex(512, 64, (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = ['#b07a48', '#a06c3e', '#b8844e', '#9a6638'][k % 4]; g.fillRect(k * 32, 0, 32, h); g.fillStyle = 'rgba(40,20,10,.55)'; g.fillRect(k * 32, 0, 3, h); g.fillStyle = 'rgba(40,20,10,.4)'; g.fillRect(k * 32 + 8 + (k % 3) * 6, 10 + (k % 5) * 9, 3, 3); } }, [24, 6]), kind: 'wood', amt: 0.2 });
    K.slab(-34, 34, -0.16, 0, -7.4, 4.0, plank, G, false);
    const wood = K.mat('wood', '#7a5232'), wood2 = K.mat('wood', '#8a6038'), white = K.paint('#f4f0e6', { rough: 0.45 });
    K.slab(-34, 34, -0.45, 0, 3.98, 4.06, wood2, G);
    for (let x = -32; x <= 32; x += 2.5) { K.cyl(0.13, 0.15, 2.4, wood, x, -2.4, 3.8, G, 10); K.cyl(0.13, 0.15, 2.4, wood, x, -2.4, 1.0, G, 10); }
    for (let x = -32; x <= 32; x += 2) { if (x > 4.2 && x < 6.8) continue; K.rbox(0.12, 1.05, 0.12, 0.03, white, x, 0.52, 3.86, G); }
    for (const [a, b] of [[-32, 4.6], [6.6, 32]]) { K.rbox(b - a, 0.08, 0.1, 0.03, white, (a + b) / 2, 1.05, 3.86, G); K.rbox(b - a, 0.05, 0.06, 0.02, white, (a + b) / 2, 0.55, 3.86, G); }
    for (let k = 0; k < 7; k++) K.slab(4.6, 6.6, -0.16 - k * 0.17, -0.06 - k * 0.17, 4.0 + k * 0.5, 4.5 + k * 0.5, wood2, G);
    // benches facing the sea, bins, lifebuoy on a post
    for (const x of [-12, -3.5, 9, 16]) { const b = S.bench(G); b.position.set(x, 0, 3.15); }
    for (const x of [-9.5, 12.5]) { const b = S.bin(G); b.position.set(x, 0, 3.3); }
    { const p = K.group(G); p.position.set(-6.2, 0, 3.6); K.cyl(0.05, 0.05, 1.7, white, 0, 0, 0, p, 8); const lb = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.08, 10, 24), K.toon({ color: '#ffffff', map: stripeTex('#e8402a', '#f4f0e6', 8), kind: 'fabric' })); lb.position.set(0, 1.35, 0.1); p.add(lb); }
    // ================= stalls (FIZZ & CO. is the hero) =================
    const stall = (x, name, wallC, awnA, awnB, sign, opts = {}) => { const g = K.group(G); g.position.set(x, 0, -4.8); const w = opts.w || 3.4;
      const wm = K.paint(wallC, { rough: 0.55, coat: 0.2 }), trim = K.paint('#f4ead2', { rough: 0.5, coat: 0.2 });
      K.rbox(w, 2.7, 0.12, 0.03, wm, 0, 1.35, -0.9, g); for (const s of [-1, 1]) K.rbox(0.12, 2.7, 1.9, 0.03, wm, s * w / 2, 1.35, 0.0, g);
      K.rbox(w, 1.05, 0.5, 0.04, wm, 0, 0.525, 0.75, g); K.rbox(w + 0.14, 0.06, 0.62, 0.02, K.mat('wood', '#c08a50'), 0, 1.08, 0.75, g);
      for (let k = 0; k < 5; k++) K.rbox(0.04, 0.9, 0.02, 0.01, trim, -w / 2 + 0.3 + k * (w - 0.6) / 4, 0.5, 1.01, g);
      for (const s of [-1, 1]) K.cyl(0.05, 0.05, 2.75, trim, s * (w / 2 - 0.02), 0, 0.98, g, 10);
      const aw = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.5, 1.5), K.toon({ color: '#ffffff', map: stripeTex(awnA, awnB, 10), kind: 'fabric', amt: 0.1 })); aw.material.side = THREE.DoubleSide; aw.position.set(0, 2.62, 1.05); aw.rotation.x = -Math.PI / 2 + 0.42; aw.castShadow = true; g.add(aw);
      for (let k = 0; k < 10; k++) { const sc_ = new THREE.Mesh(new THREE.CircleGeometry(0.17, 12, 0, Math.PI), K.toon({ color: k % 2 ? awnB : awnA, kind: 'fabric' })); sc_.material.side = THREE.DoubleSide; sc_.rotation.z = Math.PI; sc_.position.set(-(w + 0.5) / 2 + 0.17 + k * (w + 0.5 - 0.34) / 9, 2.33, 1.74); g.add(sc_); }
      K.rbox(w + 0.3, 0.12, 2.1, 0.03, K.mat('wood', '#6a4428'), 0, 2.78, 0.0, g);
      K.rbox(w * 0.92, 0.86, 0.1, 0.04, trim, 0, 3.32, 0.55, g);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.86, 0.76), S.textMat(name, { bg: sign[0], fg: sign[1], w: 640, h: 180, border: false, outline: sign[2] })); sg.position.set(0, 3.32, 0.61); g.add(sg);
      if (opts.menu) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.95), S.textMat(opts.menu, { bg: '#2a3a30', fg: '#f4efe4', w: 256, h: 320, border: false })); m.position.set(w / 2 + 0.07, 1.25, 0.4); m.rotation.y = Math.PI / 2; g.add(m); }
      return g; };
    const BG = stall(BST[0], 'FIZZ & CO.', '#c83a2a', '#d8322a', '#fff6e4', ['#fff6e4', '#d8322a', '#5a1a10'], { w: 3.8, menu: 'SODA|$1|FIZZ|DAILY' });
    { const ban = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.42), S.textMat('NO GAPS! NO LEAKS!', { bg: '#f2c230', fg: '#5a1a10', w: 800, h: 130, border: false })); ban.position.set(0, 2.08, 1.02); BG.add(ban);
      // crates of bottles + a bottle pyramid on the counter
      const crate = (cx, cy, cz, p, n = 4) => { const c = K.group(p); c.position.set(cx, cy, cz); K.rbox(0.56, 0.3, 0.4, 0.02, K.mat('wood', '#b8844e'), 0, 0.15, 0, c);
        const l = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.14), S.textMat('FIZZ', { bg: '#b8844e', fg: '#7a1a10', w: 200, h: 80, border: false })); l.position.set(0, 0.16, 0.205); c.add(l);
        for (let i = 0; i < n * 3; i++) { const bx = -0.2 + (i % n) * 0.4 / (n - 1), bz = -0.12 + Math.floor(i / n) * 0.12; K.cyl(0.035, 0.035, 0.22, K.glass({ color: '#d8f2e8', opacity: 0.4 }), bx, 0.25, bz, c, 10); K.cyl(0.022, 0.022, 0.03, K.paint('#d8322a'), bx, 0.47, bz, c, 10); K.cyl(0.03, 0.03, 0.12, K.paint('#f0841c'), bx, 0.26, bz, c, 8); } };
      crate(-1.3, 1.11, 0.68, BG); crate(-2.4, 0, 1.4, BG); crate(-2.45, 0.3, 1.4, BG); crate(2.45, 0, 1.45, BG); crate(2.3, 0, 0.95, BG);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 3 - r; i++) { const px = 1.0 + (i - (2 - r) / 2) * 0.13, py = 1.11 + r * 0.3; K.cyl(0.055, 0.055, 0.28, K.glass({ color: '#d8f2e8', opacity: 0.35 }), px, py, 0.62, BG, 14); K.cyl(0.05, 0.05, 0.2, K.paint('#f0841c'), px, py + 0.01, 0.62, BG, 12); K.cyl(0.03, 0.03, 0.03, K.paint('#d8322a'), px, py + 0.28, 0.62, BG, 12); } }
    const PG = stall(PST[0], "PEARL'S|LEMONADE", '#f2d23a', '#f2c230', '#fff6e4', ['#fff6e4', '#c08a10', '#5a3a10'], { menu: 'LEMONADE|50¢|OLD|RECIPE' });
    for (let k = 0; k < 18; k++) K.sphere(0.06, K.paint('#f2d23a', { rough: 0.4 }), 0.9 + (k % 5) * 0.11 - (Math.floor(k / 5) % 2) * 0.05, 1.17 + Math.floor(k / 5) * 0.08, 0.6 + (k % 3) * 0.05, PG, 1, 0.85, 0.85);
    K.cyl(0.13, 0.11, 0.36, K.glass({ color: '#fff2a0', opacity: 0.45 }), -1.0, 1.11, 0.65, PG, 18); K.cyl(0.11, 0.1, 0.28, K.paint('#f8e870', { rough: 0.15 }), -1.0, 1.12, 0.65, PG, 16);
    for (let k = 0; k < 5; k++) K.cyl(0.045, 0.038, 0.12, K.paint('#f4f1ea'), -0.6 + k * 0.12, 1.11, 0.85, PG, 10);
    const IG = stall(7, 'ICE CREAM', '#6ab0e8', '#6ab0e8', '#fff6e4', ['#fff6e4', '#2a62c8', '#1a2a5a'], { menu: 'CONE|$2|SPLIT|$3' });
    for (let k = 0; k < 6; k++) { K.cyl(0.14, 0.13, 0.14, K.paint(['#f4b0c8', '#f4e8c8', '#8a5a34', '#b8e8a8', '#f2d23a', '#e88a8a'][k]), -1.2 + k * 0.48, 1.11, 0.72, IG, 16); K.sphere(0.12, K.paint(['#f4b0c8', '#f4e8c8', '#8a5a34', '#b8e8a8', '#f2d23a', '#e88a8a'][k], { rough: 0.5 }), -1.2 + k * 0.48, 1.27, 0.72, IG, 1, 0.6, 1); }
    const CG = stall(14, 'HOT CORN', '#7ac85a', '#3a8a4a', '#fff6e4', ['#fff6e4', '#3a7a2a', '#1a3a10'], { menu: 'CORN|$1|BUTTER|FREE' });
    for (let k = 0; k < 10; k++) { const c = K.cyl(0.04, 0.04, 0.24, K.paint('#f2c230', { rough: 0.5 }), -1.0 + k * 0.2, 1.13, 0.72, CG, 10); c.rotation.z = Math.PI / 2; }
    const SG = stall(-14, 'SHELLS & HATS', '#e88aa8', '#e86a8a', '#fff6e4', ['#fff6e4', '#c0396a', '#5a1030'], { menu: 'SUN|HATS|$4' });
    for (let k = 0; k < 6; k++) { const h = K.group(SG); h.position.set(-1.2 + k * 0.48, 1.12, 0.72); K.cyl(0.18, 0.18, 0.015, K.toon({ color: ['#e8d4a0', '#f2c230', '#e86a8a'][k % 3], kind: 'fabric' }), 0, 0, 0, h, 18); K.cyl(0.09, 0.1, 0.1, K.toon({ color: ['#e8d4a0', '#f2c230', '#e86a8a'][k % 3], kind: 'fabric' }), 0, 0.015, 0, h, 14); }
    stall(-21, 'FUDGE', '#a86a3a', '#8a4a24', '#fff6e4', ['#fff6e4', '#6a3a14', '#3a1a08'], { menu: 'FUDGE|$3' }); stall(21, 'BALLOONS', '#8a6ad8', '#8a6ad8', '#fff6e4', ['#fff6e4', '#5a3aa8', '#2a1a5a'], {});
    // festival banner across the boardwalk, lamp posts + bunting along the railing and from the stall roofs
    for (const bx of [-10.5, 10.5]) { for (const z of [-3.6, 3.75]) K.cyl(0.07, 0.08, 5.0, K.paint('#2a3a4a', { rough: 0.4 }), bx, 0, z, G, 10);
      const bn = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 0.9), S.textMat('GULLHAVEN SUMMER FEST', { bg: '#2a62c8', fg: '#fff6dc', w: 1400, h: 170, border: false })); bn.position.set(bx, 4.35, 0.07); bn.rotation.y = Math.PI / 2; bn.material = bn.material.clone(); bn.material.side = THREE.DoubleSide; G.add(bn); }
    const lampX = [-24, -16, -8, 8, 16, 24];
    for (const x of lampX) { const l = S.streetLamp(G); l.position.set(x + 0.6, 0, 3.75); }
    const BUNT = ['#e8402a', '#f2c230', '#2a9ae0', '#3aa84a', '#f4f0e6', '#e86a8a'];
    const bunting = (a, b, n, sag, seed = 0) => { for (let k = 0; k <= n; k++) { const u = k / n, x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) - sag * 4 * u * (1 - u), z = lerp(a[2], b[2], u);
        if (k < n) { const u2 = (k + 1) / n, x2 = lerp(a[0], b[0], u2), y2 = lerp(a[1], b[1], u2) - sag * 4 * u2 * (1 - u2), z2 = lerp(a[2], b[2], u2); const L = Math.hypot(x2 - x, y2 - y, z2 - z);
          const s = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, L, 4), K.paint('#3a2a1e')); s.position.set((x + x2) / 2, (y + y2) / 2, (z + z2) / 2); s.lookAt(x2, y2, z2); s.rotateX(Math.PI / 2); G.add(s);
          const tri = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.3, 3), K.toon({ color: BUNT[(k + seed) % BUNT.length], kind: 'fabric' })); tri.scale.z = 0.12; tri.rotation.x = Math.PI; tri.position.set((x + x2) / 2, (y + y2) / 2 - 0.16, (z + z2) / 2); tri.rotation.y = Math.atan2(x2 - x, z2 - z) + Math.PI / 2; G.add(tri); } } };
    for (let i = 0; i + 1 < lampX.length; i++) bunting([lampX[i] + 0.6, 3.9, 3.75], [lampX[i + 1] + 0.6, 3.9, 3.75], 16, 0.45, i);
    for (const x of [-17.5, -10.5, -3.5, 3.5, 10.5, 17.5]) bunting([x, 3.05, -3.6], [x + (x < 0 ? 3.5 : -3.5), 3.9, 3.75], 14, 0.35, Math.round(x));
    S.bake(G);
    // ================= the beach: lifeguard chair, umbrellas, towels, sandcastles, buckets =================
    const BEA = K.group(); const umb = (x, z, a, b, ht = 2.1) => { const y = hS(x, z); K.cyl(0.03, 0.03, ht, white, x, y - 0.2, z, BEA, 8); const c = new THREE.Mesh(new THREE.ConeGeometry(1.0, 0.45, 16, 1, true), K.toon({ color: '#ffffff', map: stripeTex(a, b, 16), kind: 'fabric' })); c.material.side = THREE.DoubleSide; c.position.set(x, y + ht - 0.2, z); c.castShadow = true; BEA.add(c); };
    [[-9, 8, '#e8402a', '#f4f0e6'], [-4.5, 9.5, '#2a9ae0', '#f4f0e6'], [1.8, 8.6, '#f2c230', '#e8402a'], [10.5, 8.2, '#3aa84a', '#f4f0e6'], [-13, 11.5, '#e86a8a', '#f4f0e6'], [14, 12, '#8a6ad8', '#f4f0e6'], [-1, 14.5, '#e8402a', '#f2c230']].forEach(([x, z, a, b]) => umb(x, z, a, b));
    const towel = (x, z, a, b, r) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.015, 1.8), K.toon({ color: '#ffffff', map: stripeTex(a, b, 6), kind: 'fabric' })); t.position.set(x, hS(x, z) + 0.01, z); t.rotation.y = r; t.receiveShadow = true; BEA.add(t); };
    [[-8.2, 9.2, '#2a9ae0', '#f4f0e6', 0.3], [-3.6, 10.6, '#e8402a', '#f2c230', -0.2], [2.8, 9.6, '#3aa84a', '#f4f0e6', 0.1], [9.6, 9.2, '#f2c230', '#e86a8a', -0.4], [-12, 12.6, '#8a6ad8', '#f4f0e6', 0.5], [13, 13.2, '#e86a8a', '#2a9ae0', 0.2]].forEach(([x, z, a, b, r]) => towel(x, z, a, b, r));
    const sandC = K.mat('dirt', '#d8bc84');
    for (const [x, z, s] of [[-1.6, 12.6, 1.1], [4.2, 13.5, 0.8], [-6.5, 14.8, 0.9]]) { const y = hS(x, z); K.cyl(0.4 * s, 0.5 * s, 0.4 * s, sandC, x, y - 0.05, z, BEA, 16); for (let k = 0; k < 4; k++) { const a = k * 1.57; K.cyl(0.12 * s, 0.14 * s, 0.4 * s, sandC, x + Math.cos(a) * 0.42 * s, y + 0.3 * s, z + Math.sin(a) * 0.42 * s, BEA, 10); const c = new THREE.Mesh(new THREE.ConeGeometry(0.16 * s, 0.22 * s, 10), sandC); c.position.set(x + Math.cos(a) * 0.42 * s, y + 0.81 * s, z + Math.sin(a) * 0.42 * s); BEA.add(c); }
      K.cyl(0.18 * s, 0.22 * s, 0.35 * s, sandC, x, y + 0.35 * s, z, BEA, 12); const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.12), K.toon({ color: '#e8402a', kind: 'fabric' })); fl.material.side = THREE.DoubleSide; fl.position.set(x + 0.1, y + 1.05 * s, z); BEA.add(fl); K.cyl(0.006, 0.006, 0.4, white, x, y + 0.7 * s, z, BEA, 4); }
    for (const [x, z, c] of [[-0.6, 12.0, '#2a9ae0'], [5.0, 13.0, '#e8402a'], [-5.6, 15.4, '#f2c230']]) { K.cyl(0.11, 0.08, 0.18, K.paint(c, { rough: 0.3 }), x, hS(x, z), z, BEA, 14); const sp = K.rbox(0.04, 0.4, 0.02, 0.01, K.paint(c), x + 0.2, hS(x, z) + 0.15, z, BEA); sp.rotation.z = 0.5; }
    { const ball = K.sphere(0.2, K.toon({ color: '#ffffff', map: stripeTex('#e8402a', '#f4f0e6', 6), kind: 'fabric' }), 6.2, hS(6.2, 15.5) + 0.2, 15.5, BEA); void ball; }
    // lifeguard chair
    { const x = CHAIR[0], z = CHAIR[2], y = hS(x, z); const c = K.group(BEA); c.position.set(x, y, z); const lw = K.paint('#f4f0e6', { rough: 0.45 }), red = K.paint('#d8322a', { rough: 0.4 });
      for (const [dx, dz] of [[-0.45, -0.5], [0.45, -0.5], [-0.45, 0.45], [0.45, 0.45]]) { const l = K.rbox(0.09, SEATH + 0.3, 0.09, 0.02, lw, dx * 0.85, (SEATH + 0.3) / 2 - 0.15, dz * 0.85, c); l.rotation.set(dz * 0.12, 0, -dx * 0.12); }
      for (let k = 0; k < 6; k++) K.rbox(0.9, 0.05, 0.06, 0.02, lw, 0, 0.3 + k * 0.32, 0.44, c);
      K.rbox(0.8, 0.08, 0.6, 0.02, red, 0, SEATH, -0.1, c); K.rbox(0.8, 0.7, 0.08, 0.02, red, 0, SEATH + 0.4, -0.42, c);
      for (const s of [-1, 1]) K.rbox(0.06, 0.06, 0.6, 0.02, lw, s * 0.38, SEATH + 0.3, -0.1, c);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.22), S.textMat('LIFEGUARD', { bg: '#d8322a', fg: '#ffffff', w: 400, h: 110, border: false })); sg.position.set(0, SEATH - 0.25, -0.07); c.add(sg);
      const pole = K.cyl(0.02, 0.02, 1.4, lw, 0.42, SEATH, -0.4, c, 6); void pole; const cn = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.3, 12, 1, true), K.toon({ color: '#ffffff', map: stripeTex('#d8322a', '#f4f0e6', 12), kind: 'fabric' })); cn.material.side = THREE.DoubleSide; cn.position.set(0.42, SEATH + 1.45, -0.4); c.add(cn);
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.25), K.toon({ color: '#f2c230', kind: 'fabric' })); fl.material.side = THREE.DoubleSide; fl.position.set(-0.6, 2.9, 0.3); c.add(fl); K.cyl(0.015, 0.015, 3.0, lw, -0.42, 0, 0.3, c, 6); }
    S.bake(BEA);
    // ================= the Ferris wheel (turns slowly), boats on the sea, ducks, gulls =================
    { const base = K.group(); base.position.set(-17, hD(-17, -22) - 0.1, -22); const steel = K.paint('#f4f0e6', { rough: 0.35, metal: 0.3 });
      for (const s of [-1, 1]) for (const zz of [-0.9, 0.9]) { const leg = K.cyl(0.14, 0.18, 11.5, steel, s * 3.2, 0, zz, base, 10); leg.rotation.z = s * 0.28; leg.position.x = s * 1.6; }
      K.rbox(1.0, 1.0, 2.2, 0.1, K.paint('#d8322a'), 0, 10.6, 0, base);
      const bs = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 0.9), S.textMat('BIG WHEEL', { bg: '#d8322a', fg: '#fff6dc', w: 600, h: 140, border: false })); bs.position.set(0, 1.4, 1.3); base.add(bs);
      K.rbox(5.0, 1.0, 2.4, 0.1, K.mat('wood', '#8a6038'), 0, 0.5, 0, base);
      WHEEL = K.group(base); WHEEL.position.set(0, 10.6, 0); const rimM = K.paint('#e8402a', { rough: 0.3 }), spokeM = K.paint('#f4f0e6', { rough: 0.35 }), bulbM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2b0').multiplyScalar(1.6) });
      for (const zz of [-0.7, 0.7]) { const r = new THREE.Mesh(new THREE.TorusGeometry(8, 0.13, 10, 72), rimM); r.position.z = zz; WHEEL.add(r); const r2 = new THREE.Mesh(new THREE.TorusGeometry(6.6, 0.07, 8, 64), spokeM); r2.position.z = zz; WHEEL.add(r2); }
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; for (const zz of [-0.7, 0.7]) { const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 8, 6), spokeM); sp.position.set(Math.cos(a) * 4, Math.sin(a) * 4, zz); sp.rotation.z = a - Math.PI / 2; WHEEL.add(sp); }
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), bulbM); b.position.set(Math.cos(a + 0.2) * 8, Math.sin(a + 0.2) * 8, 0.85); WHEEL.add(b); }
      const GC = ['#2a9ae0', '#f2c230', '#3aa84a', '#e86a8a', '#8a6ad8', '#f08a24'];
      for (let k = 0; k < 12; k++) { const gd = K.group(base); const gm = K.paint(GC[k % 6], { rough: 0.3 }); K.rbox(1.0, 0.8, 1.0, 0.12, gm, 0, -0.95, 0, gd); const roof = new THREE.Mesh(new THREE.ConeGeometry(0.8, 0.35, 4), gm); roof.position.y = -0.35; roof.rotation.y = Math.PI / 4; gd.add(roof); K.cyl(0.025, 0.025, 0.5, spokeM, 0, -0.55, 0, gd, 6); GONDS.push(gd); } }
    const boat = (x, z, hull, sail, s = 1) => { const b = K.group(); const hm = K.paint(hull, { rough: 0.35 }); K.sphere(1.0, hm, 0, 0.0, 0, b, 1.8, 0.45, 0.7); K.rbox(3.0, 0.08, 1.1, 0.04, K.mat('wood', '#b8844e'), 0, 0.3, 0, b);
      if (sail) { K.cyl(0.05, 0.05, 4.2, K.mat('wood', '#8a6038'), 0.2, 0.3, 0, b, 8); const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(2.0, 0); sh.lineTo(0, 3.6); const sl = new THREE.Mesh(new THREE.ShapeGeometry(sh), K.toon({ color: sail, kind: 'fabric' })); sl.material.side = THREE.DoubleSide; sl.position.set(0.25, 0.6, 0); b.add(sl);
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.25), K.toon({ color: '#e8402a', kind: 'fabric' })); fl.material.side = THREE.DoubleSide; fl.position.set(0.4, 4.4, 0); b.add(fl); }
      b.scale.setScalar(s); b.position.set(x, SEAY, z); BOATS.push({ b, x, z, ph: x * 0.3 }); return b; };
    boat(-4, 44, '#f4f0e6', '#f4f0e6', 1.2); boat(16, 58, '#2a62c8', '#f2c230', 1.4); boat(-26, 40, '#d8322a', '#f4f0e6', 1.1); boat(8, 30, '#3aa84a', null, 0.7); boat(32, 70, '#f4f0e6', '#e86a8a', 1.6);
    for (let k = 0; k < 6; k++) { const by = K.group(); by.position.set(-20 + k * 8, SEAY, 24 + (k % 2) * 4); K.sphere(0.25, K.paint(k % 2 ? '#e8402a' : '#f2c230'), 0, 0.1, 0, by); BOATS.push({ b: by, x: -20 + k * 8, z: 24 + (k % 2) * 4, ph: k }); }
    for (let k = 0; k < 3; k++) DUCKS.push(K.animal('duck', { name: 'sduck' + k, scale: 1.1, color: k === 1 ? '#8a6a4a' : '#f2f0e6' }));
    for (let k = 0; k < 3; k++) GULLS.push(K.animal('pigeon', { name: 'gull' + k, scale: 1.6, color: '#f4f4f0' }));
    // ================= hero props =================
    BARNB = bottle(K, { scale: BS, sealed: true }); BARNB.g.position.set(...BB);
    PEARLB = bottle(K, { scale: BS, label: "PEARL'S OLD FIZZ", labelBg: '#3a8a4a', glass: '#d8f0d8', soda: '#e86a1a', capColor: '#2a7a3a', capText: 'OLD' }); PEARLB.g.position.set(...PB); PEARLB.g.rotation.y = 0.4;
    TOURB = bottle(K, { scale: 1.05 }); TOURB.g.visible = false;
    CAPH = K.group(); { const c = bottle(K, { parent: CAPH }); c.g.children.forEach((m) => { if (m !== c.cap) m.visible = false; }); c.g.position.y = -0.33; CAPH.scale.setScalar(2.0); }
    TUBE = K.group(); { const tm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.026, 0.16, 16), K.paint('#f2c230', { rough: 0.3 })); tm.position.y = 0.08; TUBE.add(tm); const cr = K.rbox(0.07, 0.015, 0.02, 0.005, K.paint('#f2c230'), 0, 0.0, 0, TUBE); void cr;
      const nz = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.07, 10), K.paint('#f4f0e6')); nz.position.y = 0.195; TUBE.add(nz); const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.0305, 0.0305, 0.06, 16, 1, true), K.set.textMat('SEAL-O', { bg: '#f2c230', fg: '#c0392b', w: 256, h: 64, border: false })); lb.position.y = 0.09; lb.rotation.y = -Math.PI / 2; TUBE.add(lb); }
    TUBE.scale.setScalar(0.65);
    WRENCH = K.group(); { const ch = K.chrome(); K.rbox(0.07, 0.7, 0.03, 0.012, ch, 0, 0.3, 0, WRENCH); const j = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.035, 8, 20, Math.PI * 1.4), ch); j.position.y = 0.7; j.rotation.z = -Math.PI * 0.2; WRENCH.add(j); K.rbox(0.09, 0.25, 0.045, 0.02, K.paint('#d8322a'), 0, 0.05, 0, WRENCH); }
    FILE = K.group(); { K.rbox(0.025, 0.3, 0.008, 0.004, K.chrome({ rough: 0.4 }), 0, 0.22, 0, FILE); K.cyl(0.02, 0.025, 0.12, K.mat('wood', '#8a5a34'), 0, -0.02, 0, FILE, 10); }
    SHELL = K.group(); { const sh = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.paint('#f4b0c8', { rough: 0.3 })); sh.scale.set(1, 0.6, 1.2); SHELL.add(sh); for (let k = 0; k < 7; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.004, 4, 16, Math.PI), K.paint('#e88aa8')); r.rotation.set(0, (k - 3) * 0.3, 0); r.scale.set(1, 0.6, 1.2); SHELL.add(r); } }
    for (let k = 0; k < 3; k++) { const u = K.group(); K.cyl(0.015, 0.015, 1.1, white, 0, -0.9, 0, u, 6); const c = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.3, 14, 1, true), K.toon({ color: '#ffffff', map: stripeTex(['#2a9ae0', '#e86a8a', '#3aa84a'][k], '#f4f0e6', 14), kind: 'fabric' })); c.material.side = THREE.DoubleSide; c.position.y = 0.2; u.add(c); u.visible = false; UMBS.push(u); }
    for (let k = 0; k < 52; k++) FLY.push(flyCap(K));
    // 400 sunbathing bottles on five striped towels (instanced), tiny sunglasses + cocktail umbrellas on the front rows
    for (let k = 0; k < 5; k++) { const t = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.012, 1.6), K.toon({ color: '#ffffff', map: stripeTex(['#e8402a', '#2a9ae0', '#f2c230', '#3aa84a', '#e86a8a'][k], '#f4f0e6', 8), kind: 'fabric' })); t.position.set(-2.4 + k * 1.21, 0.007, -1.88); t.receiveShadow = true; sc.add(t); }
    { const mk = (geo, mat) => { const im = new THREE.InstancedMesh(geo, mat, 400); im.castShadow = true; im.receiveShadow = true; sc.add(im); return im; };
      const body = mk(new THREE.LatheGeometry(BODY.map(([r, y]) => new THREE.Vector2(r, y)), 14), K.glass({ color: '#d8f2e8', opacity: 0.4 })); body.renderOrder = 3;
      const liq = mk(new THREE.LatheGeometry(LIQ.map(([r, y]) => new THREE.Vector2(r, y)), 12), K.paint('#f0841c', { rough: 0.15 }));
      const lab = mk(new THREE.CylinderGeometry(0.06, 0.06, 0.07, 14, 1, true), K.paint('#d8322a', { rough: 0.35 }));
      const cap = mk(new THREE.CylinderGeometry(0.026, 0.027, 0.03, 12), K.paint('#d8322a', { rough: 0.3 }));
      const M = new THREE.Matrix4(); for (let i = 0; i < 400; i++) { const p = towelPos(i); M.makeTranslation(p[0], p[1], p[2]); body.setMatrixAt(i, M); liq.setMatrixAt(i, M); M.makeTranslation(p[0], p[1] + 0.14, p[2]); lab.setMatrixAt(i, M); M.makeTranslation(p[0], p[1] + 0.33, p[2]); cap.setMatrixAt(i, M); }
      TOWELIM = { cap, M, state: '' };
      const SG2 = K.group(); const blk = K.paint('#141418', { rough: 0.1 });
      for (let i = 360; i < 400; i += 1) { if (i % 2) continue; const p = towelPos(i); for (const s of [-1, 1]) K.sphere(0.017, blk, p[0] + s * 0.02, p[1] + 0.24, p[2] + 0.055, SG2, 1, 0.75, 0.35); K.rbox(0.016, 0.004, 0.004, 0.002, blk, p[0], p[1] + 0.245, p[2] + 0.057, SG2); }
      for (const i of [323, 331, 345, 352, 377, 389, 298, 306]) { const p = towelPos(i); K.cyl(0.003, 0.003, 0.22, white, p[0] + 0.05, p[1] + 0.2, p[2], SG2, 4); const c = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.04, 10, 1, true), K.toon({ color: '#ffffff', map: stripeTex(BUNT[i % 6], '#f4f0e6', 8), kind: 'fabric' })); c.material.side = THREE.DoubleSide; c.position.set(p[0] + 0.05, p[1] + 0.43, p[2]); SG2.add(c); }
      S.bake(SG2); }
    // caps lying around after the rain (shown from the rain on)
    STEP = K.rbox(0.8, 0.3, 0.6, 0.03, K.mat('wood', '#8a6038'), PB[0] - 0.62, 0.15, CZ - 0.6); STEP.visible = false;
    LYING = K.group(); for (let k = 0; k < 60; k++) { const onB = k % 3 === 0, x = onB ? -6 + hash(k) * 12 : -12 + hash(k) * 24, z = onB ? -0.8 + hash(k + 4) * 4.4 : 4.6 + hash(k + 4) * 12; const c = K.cyl(0.06, 0.062, 0.05, K.paint('#d8322a', { rough: 0.3 }), x, onB ? 0 : hS(x, z), z, LYING, 12); c.rotation.set(hash(k + 1) * 0.5, 0, hash(k + 2) * 0.5); }
    LYING.visible = false;
    // x-ray: glowing box around Pearl's bottle neck + glowing fizz paths up the neck, over the lip, down the slits, out under the cap
    XBOX = K.holoBox(1, 1, 1, PB[0], PB[1] + 0.33 * BS, PB[2], sc, '#36e2ff'); XBOX.scale.set(0.11, 0.09, 0.11); XBOX.visible = false;
    { const A = NECK.turns * Math.PI * 2, per = Math.PI * 2 / NECK.gaps; for (let s = 0; s < 4; s++) { const a = s * per + 0.4; const P = (r, y) => [PB[0] + (Math.cos(a) * r) * BS * Math.cos(0) , PB[1] + y * BS, PB[2] + Math.sin(a) * r * BS];
        const pts = [[PB[0], PB[1] + 0.25 * BS, PB[2]], [PB[0], PB[1] + 0.335 * BS, PB[2]], P(0.017, 0.347), P(0.024, 0.344), P(0.0245, 0.33), P(0.0245, 0.312), P(0.034, 0.3)];
        TRACES.push(K.trace(pts, { color: '#7affe8', r: 0.0032 })); void A; } }
    // ================= cast =================
    BARN = K.stick({ jacket: '#f4efe4', vest: '#d8322a', pants: '#2a3a6a', hat: 'tophat', hatColor: '#d8322a', bowtie: '#2a62c8', moustache: '#5a3a1e', belt: '#3a2418', collar: '#ffffff' }, { key: 'barnaby' });
    PEARL = K.stick({ jacket: '#f2c230', dress: '#f2c230', apron: '#f4efe4', hairStyle: 'bun', hair: '#e8e4dc', glasses: true, scarf: '#3a8a4a', collar: '#ffffff' }, { key: 'pearl' });
    GUARD = K.stick({ jacket: '#d8322a', pants: '#f2c230', hat: 'cap', cap: '#d8322a', glasses: '#1a1a1a', badge: true, belt: '#3a2418', hairStyle: 'spiky', hair: '#3a2a1e' }, { key: 'guard' });
    TOUR = K.stick({ jacket: '#2a9a8a', pants: '#c8a878', hat: 'cowboy', hatColor: '#e8d4a0', glasses: true, scarf: '#f08aa8', pockets: true, hairStyle: 'ponytail', hair: '#8a4a24' }, { key: 'tourist' });
    ICEMAN = K.stick({ jacket: '#f4f4f0', pants: '#2a62c8', hat: 'chef', bowtie: '#d8322a', apron: '#6ab0e8', moustache: '#3a2a1e' }, { key: 'iceman' });
    BEACH = [{ jacket: '#e86a8a', pants: '#2a2a30', hairStyle: 'curly', hair: '#3a2a1e', glasses: '#1a1a1a', scarf: '#f2c230' }, { jacket: '#3aa84a', pants: '#f4f0e6', hat: 'cap', cap: '#2a62c8', vest: '#f2e2c0', glasses: true },
      { jacket: '#8a6ad8', dress: '#8a6ad8', hairStyle: 'long', hair: '#c88a3a', glasses: '#1a1a1a', scarf: '#f4f0e6' }, { jacket: '#f08a24', pants: '#2a3a6a', hat: 'beanie', hatColor: '#2a9ae0', moustache: '#d8d4cc', bowtie: '#3aa84a' }].map((o, k) => K.stick(o, { key: 'b' + k }));
    EXTRAS = S.extras(4, { x0: -26, len: 21, z: 0.9, spread: 0.5, seed: 5, stillShare: 0.2 }).concat(S.extras(3, { x0: -24, len: 18, z: 2.6, spread: 0.4, seed: 41, stillShare: 0.3 }), S.extras(3, { x0: 9, len: 18, z: 1.4, spread: 0.6, seed: 77, stillShare: 0.3 }));
    DUCH = K.animal('duck', { name: 'duchess', scale: 2.0 });
    buildEvents();
  },

  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const hp = (api, side = 'R') => { const v = new THREE.Vector3(); api.root.updateMatrixWorld(true); api.hands[side].getWorldPosition(v); return v; };
    SEA.update(f);
    const DAY2 = f < 192 || (f >= 816 && f < 896);    // 2 p.m. (the hook is a flash-forward)
    const MORN = f >= 192 && f < 490, GOLD = f >= 896;
    // ---------- background life ----------
    WHEEL.rotation.z = f * 0.004; GONDS.forEach((g, k) => { const a = k / 12 * Math.PI * 2 + f * 0.004; g.position.set(Math.cos(a) * 8, 10.6 + Math.sin(a) * 8, 0); });
    BOATS.forEach((o) => { o.b.position.y = SEAY + 0.06 * Math.sin(f * 0.07 + o.ph); o.b.rotation.z = 0.04 * Math.sin(f * 0.05 + o.ph); o.b.position.x = o.x + Math.sin(f * 0.004 + o.ph) * 1.5; });
    DUCKS.forEach((d, k) => { const x = -5 + k * 1.3 + Math.sin(f * 0.01 + k) * 1.2, z = 21.5 + k * 0.9; d.set(f + k * 20, { mode: 'stand', x, z, y: SEAY - 0.06 + 0.03 * Math.sin(f * 0.1 + k), yaw: 1.2 + Math.sin(f * 0.01 + k) }); });
    GULLS.forEach((g, k) => { const a = f * 0.012 + k * 2.1, x = Math.cos(a) * (9 + k * 2), z = 6 + Math.sin(a) * 6; g.set(f + k * 9, { mode: 'stand', flap: true, x, z, y: 9 + k * 1.3 + Math.sin(f * 0.05 + k) * 0.4, yaw: -a }); });
    EXTRAS.forEach((e) => (e.r.root.visible = !MORN)); if (!MORN) K.set.extrasFrame(f, EXTRAS, T);
    ICEMAN.set(T.act(f, [[0, 'idle', { expr: 'smile' }], [300, 'wave', { expr: 'smile' }], [380, 'idle', { expr: 'neutral' }], [820, 'scared', {}], [900, 'cross', { expr: 'stern' }]], { seed: 50, blink: blink(50) }), { x: 7, z: -4.95, yaw: 0 });
    LYING.visible = f >= 860;
    // the towel bottles lose their caps: in the hook (18) and in the rain (most)
    { const st = f < 192 ? 'hook' : f < 816 ? 'full' : 'rain'; if (TOWELIM.state !== st) { TOWELIM.state = st; const { cap, M } = TOWELIM; const gone = new Set(); if (st === 'hook') for (let k = 0; k < 18; k++) gone.add(HOOKI(k)); if (st === 'rain') for (let i = 0; i < 400; i++) if (hash(i * 3) < 0.6) gone.add(i);
        for (let i = 0; i < 400; i++) { const p = towelPos(i); M.makeTranslation(p[0], gone.has(i) ? -5 : p[1] + 0.33, p[2]); cap.setMatrixAt(i, M); } cap.instanceMatrix.needsUpdate = true; } }
    // ---------- Duchess ----------
    { let x = -0.6, z = -0.2, y = 0, yaw = 0.3, mode = 'stand', expr = 'neutral', look = 0, nod = 0, vis = true;
      if (f < 134) { x = 2.3; z = -0.45; yaw = 0.5; mode = f < 60 ? 'stand' : 'jump'; expr = f < 60 ? 'shock' : 'happy'; nod = -0.5 + 0.2 * Math.sin(f * 0.15); look = 0.4 * Math.sin(f * 0.05); }
      else if (f < 192) vis = false;
      else if (f < 490) { x = -0.55; y = CTOP; z = CZ - 0.05; yaw = 0.5; mode = 'stand'; expr = f >= F.WANTED - 3 ? 'happy' : 'neutral'; look = f >= 330 ? 0.5 : 0; nod = f >= F.DUCHW && f < F.CROWN4 ? -0.2 : 0; if (f >= 440 && f < F.CROWN4 - 8) { mode = 'jump'; } }
      else if (f < 626) { x = 1.9; z = -0.75; yaw = -0.3; mode = 'sit'; expr = 'happy'; }
      else if (f < 816) { x = 1.0; z = -0.7; yaw = -0.5; mode = 'stand'; expr = f >= F.CAP6 ? 'shock' : 'neutral'; nod = f >= F.CAP6 ? -0.5 : 0; }
      else if (f < 896) { const W = K.walkPath(f, 816, [[-7, 8.0], [-3.5, 9.6], [-1.0, 11.2], [2.5, 12.0]], 3.1); x = W.x; z = W.z; y = hS(x, z); yaw = W.yaw; mode = W.moving ? 'run' : 'jump'; expr = 'happy'; nod = -0.4; }
      else if (f < 1196) { x = -7.65; y = CTOP; z = CZ - 0.05; yaw = 0.6; mode = 'stand'; expr = f >= F.HISSED ? 'shock' : 'neutral'; look = f >= 1016 ? 0.6 : 0.2; }
      else { x = F.DQ[0]; z = F.DQ[2]; yaw = 0.15; mode = f >= F.CROWN + 4 ? 'wag' : 'stand'; expr = f >= F.CROWN ? 'happy' : 'neutral'; nod = f < F.CROWN ? -0.55 : 0; }
      DUCH.set(f, { mode, x, y, z, yaw, expr, look, nod }); DUCH.root.visible = vis; }
    const duckHead = () => { const v = new THREE.Vector3(); DUCH.root.updateMatrixWorld(true); DUCH.head.getWorldPosition(v); return [v.x, v.y, v.z]; };
    // shell "crown" try-on (L4): it sits, wobbles, slides off on "crown"
    SHELL.visible = f >= 440 && f < F.CROWN4 + 16; if (SHELL.visible) { const h = duckHead(), u = sm(F.CROWN4 - 2, F.CROWN4 + 14, f); SHELL.position.set(h[0] + u * 0.25, h[1] + 0.13 - u * 0.7, h[2] + u * 0.1); SHELL.rotation.set(0, 0, 0.15 * Math.sin(f * 0.4) + u * 1.6); }
    // the last rocket lands on her head and stays there (a perfect crown)
    if (f >= 1196) { const h = duckHead(), e = EV[EV.length - 1]; e.p1 = [h[0], h[1] + 0.27, h[2]]; }

    // ---------- flying caps + fizz trails ----------
    let used = 0; const flyPos = {};
    for (const e of EV) { if (f < e.win[0] || f >= e.win[1]) continue; const r = capAt(e, f); if (!r) continue; if (e.sea && !r.flying) continue; const c = FLY[used++]; if (!c) break;
      c.visible = true; c.scale.setScalar(e.big || 1.8); c.position.set(r.p[0], r.p[1] + (r.flying ? 0 : 0.03), r.p[2]); const sp = (e.spin ?? 1) * (f - e.t0);
      c.rotation.set(r.flying ? sp * 0.35 : 0, sp * 0.2, r.flying ? sp * 0.22 : 0); if (e.id === 'last' && !r.flying) c.rotation.set(0.12, 0.3, 0.08); flyPos[e.id] = r.p;
      if (r.flying && e.id[0] !== 'r' && e.id !== 'last') K.steam(f, (s) => { const q = capAt(e, Math.max(e.t0, s)); return q ? [q.p[0], q.p[1] - 0.05, q.p[2]] : r.p; }, { rate: 18, life: 20, size: 0.16, rise: 0.05, drift: [0, 0], color: '#fff6e0', alpha: 0.75, seed: used }); }
    for (let k = used; k < FLY.length; k++) FLY[k].visible = false;
    // fizz fountains from opened bottles (hook) + the splash at sea
    if (f < 134) for (let k = 0; k < 18; k += 3) { const e = EV[k]; if (f >= e.t0 && f < e.t0 + 26) K.steam(f, [e.p0[0], 0.35, e.p0[2]], { rate: 14, life: 22, size: 0.22, rise: 1.4, drift: [0, 0.2], color: '#ffe8c0', alpha: 0.85, seed: 40 + k }); }
    if (f >= F.FAR - 2 && f < F.FAR + 30) K.steam(f, [-4.5, SEAY, 44], { rate: 30, life: 26, size: 1.1, rise: 2.4, drift: [0, 0], color: '#f4fbff', alpha: 0.9, seed: 7 });

    // ---------- Barnaby ----------
    [BARN, PEARL, GUARD, TOUR, ...BEACH].forEach((r) => (r.root.visible = false)); [TUBE, WRENCH, FILE, CAPH, TOURB.g, ...UMBS].forEach((m) => (m.visible = false));
    { let pos = null, k = null;
      if (f < 134) { pos = { x: 3.4, z: -0.6, yaw: -0.25 }; k = [[0, 'cheer', { expr: 'laugh' }], [F.PROG - 4, 'hips', { expr: 'smug' }]]; }
      else if (f < 192) pos = null;
      else if (f < 300) { pos = { x: -0.15, z: CZ - 0.75, yaw: 0.3 }; k = [[192, 'reach', { expr: 'deadpan', R: [0.35, 0.42, 'open', true], L: [0.3, 0.5, 'open', true] }], [F.SEALED - 3, 'reach', { expr: 'smug', R: [0.3, 0.46 + 0.03 * Math.sin(f * 0.6), 'fist', true], L: [0.36, 0.52, 'open', true] }], [F.THREADS - 3, 'show', { expr: 'proud', R: [0.4, -0.5, 'fist'] }]]; }
      else if (f < 395) { pos = { x: -0.1, z: CZ - 0.75, yaw: 0.1 }; k = [[300, 'hips', { expr: 'gloat', talk: true }], [F.NOGAPS3 + 26, 'hold', { expr: 'smug', R: [-0.18, 0.2 + 0.05 * Math.sin(f * 0.9), 'fist', true] }], [F.BOW, 'hold', { expr: 'proud', R: [-0.2, 0.15 + 0.05 * Math.sin(f * 0.9), 'fist', true] }]]; }
      else if (f < 490) { pos = { x: 0.6, z: CZ - 0.75, yaw: -0.2 }; k = [[395, 'cross', { expr: 'smug' }], [F.CROWN4 - 6, 'stop', { expr: 'stern' }]]; }
      else if (f < 626) { pos = { x: 3.6, z: -1.5, yaw: -0.5 }; k = [[490, 'hips', { expr: 'proud' }], [F.SUNB, 'wave', { expr: 'grin' }], [F.TOURISTS + 6, 'hips', { expr: 'smug' }]]; }
      else if (f < 716) { pos = { x: 2.4, z: -0.3, yaw: -0.7 }; k = [[626, 'hips', { expr: 'smug' }], [F.CAP6 + 2, 'pointUp', { expr: 'laugh' }], [F.CLEARED + 6, 'cheer', { expr: 'laugh' }]]; }
      else if (f < 772) { pos = { x: 0.15, z: CZ - 0.75, yaw: 0.25 }; k = [[716, 'hammer', { expr: 'stern', R: [0.55, -0.15 + 0.18 * Math.sin(f * 0.5), 'fist'] }], [F.TIGHT, 'hammer', { expr: 'gloat', R: [0.55, -0.15 + 0.25 * Math.sin(f * 0.7), 'fist'] }]]; }
      else if (f < 816) { pos = { x: -2.5, z: 3.35, yaw: Math.PI - 0.25 }; k = [[772, 'grab', { expr: 'gloat' }], [F.FLEW - 6, 'grab', { expr: 'stern', shake: 1 }], [F.FLEW, 'cheer', { expr: 'laugh' }]]; }
      else if (f < 896) { pos = { x: F.BAR8[0], z: F.BAR8[2], yaw: 0.2 }; k = [[816, 'cheer', { expr: 'laugh' }], [F.NOGAPS8 - 3, 'cheer', { expr: 'gloat', talk: true }]]; }
      else if (f < 1100) { pos = { x: -5.6, z: -3.0, yaw: -0.5 }; k = [[896, 'cross', { expr: 'smug' }], [F.OPENED - 4, 'panic', { expr: 'scared' }], [F.HISSED + 2, 'shrug', { expr: 'confused' }], [1016, 'think', { expr: 'confused' }]]; }
      else if (f < 1196) { pos = { x: -5.3, z: -2.9, yaw: -0.6 }; k = [[1100, 'facepalm', { expr: 'pained' }], [1150, 'hold', { expr: 'sad', R: [-0.05, 0.25 + 0.04 * Math.sin(f * 1.2), 'fist', true], L: [-0.1, 0.35, 'open', true] }]]; }
      else { pos = { x: 0.6, z: -0.7, yaw: 0.35 }; k = [[1196, 'pointUp', { expr: 'shock' }], [F.CROWN - 2, 'facepalm', { expr: 'pained' }]]; }
      if (pos) { BARN.set(T.act(f, k, { seed: 3, blink: blink(3) }), pos); BARN.root.visible = true;
        const v = hp(BARN);
        if (f >= 192 && f < 300) { TUBE.visible = true; if (f >= 242 && f < 282) { const a = Math.PI / 2 * Math.floor((f - 242) / 10), y = NECK.y0 + 0.01; TUBE.position.set(BB[0] + Math.cos(a) * 0.05 * BS + 0.04, BB[1] + y * BS + 0.02, BB[2] + 0.07); TUBE.rotation.set(-1.0, 0, -0.6); } else { TUBE.position.copy(v); TUBE.rotation.set(-0.6, 0, -0.5); } }
        if (f >= 300 && f < 395) { CAPH.visible = true; CAPH.position.set(v.x, v.y + 0.02, v.z + 0.05); CAPH.rotation.set(0.3, f * 0.2, 0); }
        if (f >= 716 && f < 772) { WRENCH.visible = true; WRENCH.position.copy(v); WRENCH.rotation.set(0, 0, -0.8 + 0.4 * Math.sin(f * 0.5)); }
        if (f >= 772 && f < 816) { TOURB.g.visible = true; TOURB.g.position.set(v.x, v.y - 0.2, v.z); TOURB.cap.visible = f < F.FLEW - 2; TOURB.g.rotation.set(0.5, 0, 0); }
        if (f >= 1150 && f < 1196) { FILE.visible = true; FILE.position.copy(v); FILE.rotation.set(0.2 * Math.sin(f * 1.2), 0, -0.9); } } }
    // hero bottles: Barnaby's (sealed) sits on his counter; in the explanation both sit on Pearl's counter side by side
    BARNB.g.position.set(...(f >= 1100 && f < 1196 ? [PB[0] - 0.32, PB[1], PB[2] + 0.02] : BB)); BARNB.g.visible = !(f >= 772 && f < 816);
    BARNB.cap.position.y = 0.33; BARNB.cap.visible = !(f >= 192 && f < 300); BARNB.cap.rotation.y = f >= 716 && f < 772 ? -f * 0.3 : 0;
    // Pearl's bottle: the cap turns a quarter and lifts a hair on "opened", fizz hisses out of the slits; x-ray in the explanation
    { const tw = sm(F.OPENED - 4, F.OPENED + 10, f); PEARLB.cap.rotation.y = -tw * 1.4; PEARLB.cap.position.y = 0.33 + tw * 0.003;
      const X = f >= 1016 && f < 1100; PEARLB.side.material = X ? (PEARLB._holo || (PEARLB._holo = K.holo('#36e2ff'))) : PEARLB.cm; PEARLB.top.visible = !X; PEARLB.ridges.forEach((r) => (r.visible = !X));
      PEARLB.threads.forEach((t) => (t.material = X ? (PEARLB._thr || (PEARLB._thr = K.holo('#ffd24a', { strength: 1.6 }))) : PEARLB.thrM));
      XBOX.visible = X; const tv = X ? sm(F.SNEAK - 10, F.SLITS10 + 6, f) : 0; TRACES.forEach((t) => t.show(tv));
      if ((f >= F.OPENED && f < F.HISSED + 30) || (f >= 1016 && f < 1150)) for (let s = 0; s < 4; s++) { const a = s * Math.PI / 2 + 0.4 + 0.4; K.steam(f, [PB[0] + Math.cos(a) * 0.04, PB[1] + 0.42, PB[2] + Math.sin(a) * 0.04], { rate: 10, life: 18, size: 0.07, rise: 0.25, drift: [Math.cos(a) * 0.25, Math.sin(a) * 0.25], color: '#ffffff', alpha: 0.7, seed: 60 + s }); } }
    // ---------- Pearl ----------
    if (f >= 896) { STEP.visible = f < 1196; const k = [[896, 'idle', { expr: 'deadpan' }], [F.OPENED - 8, 'reach', { expr: 'deadpan', R: [0.62, 0.38, 'fist', true] }], [F.HISSED + 6, 'hips', { expr: 'smile' }], [1100, 'point', { expr: 'smile' }], [1150, 'hips', { expr: 'smug' }], [F.CROWN, 'clap', { expr: 'laugh' }]];
      PEARL.set(T.act(f, k, { seed: 7, blink: blink(7) }), f < 1196 ? { x: PB[0] - 0.62, y: 0.3, z: CZ - 0.6, yaw: 0.45 } : { x: -2.6, z: -0.2, yaw: 0.6 }); PEARL.root.visible = true; }
    // ---------- lifeguard ----------
    if (f >= 134 && f < 192) { const fall = sm(F.KNOCK + 2, F.CHAIRW - 2, f), y0 = hS(CHAIR[0], CHAIR[2]);
      const k = [[134, 'sit', { expr: 'deadpan', R: [0.3, -0.3, 'open'] }], [F.KNOCK, 'fall', { expr: 'shock' }], [F.CHAIRW + 4, 'fall', { expr: 'dazed' }]];
      GUARD.set(T.act(f, k, { seed: 11, blink: blink(11) }), fall <= 0 ? { x: CHAIR[0], y: y0 + SEATH - 0.45 + 0.08, z: CHAIR[2] - 0.12, yaw: 0, seat: 0.45 } : { x: CHAIR[0] + fall * 0.4, y: lerp(y0 + SEATH - 0.2, hS(CHAIR[0] + 0.4, CHAIR[2] - 1.6) - 0.05, fall * fall) + Math.sin(Math.PI * fall) * 0.4, z: CHAIR[2] - 0.12 - fall * 1.5, yaw: 0 });
      GUARD.root.visible = true; }
    // ---------- tourist (L6) ----------
    if (f >= 626 && f < 716) { const W = K.walkPath(f, 600, [[-2.6, 1.0], [-0.45, -0.45]], 1.2);
      const k = [[626, 'walk', {}], [F.TWIST - 18, 'crouch', { expr: 'smile' }], [F.TWIST - 6, 'grab', { expr: 'grin', L: [0.3, 0.32, 'fist', true], R: [0.22, 0.12 + 0.03 * Math.sin(f * 1.4), 'fist', true] }], [F.CAP6, 'shock', { expr: 'shock' }], [F.CLEARED + 6, 'pointUp', { expr: 'shock' }]];
      TOUR.set(T.act(f, k, { seed: 13, blink: blink(13), phase: (f / 30 * 1.6) % 1 }), { x: W.x, z: W.z, yaw: W.moving ? W.yaw : -0.15 }); TOUR.root.visible = true;
      if (f >= F.TWIST - 14) { const v = hp(TOUR, 'L'); TOURB.g.visible = true; TOURB.g.position.set(v.x, v.y - 0.12, v.z + 0.02); TOURB.g.rotation.set(0, 0, 0); TOURB.cap.visible = f < F.CAP6; TOURB.cap.rotation.y = -f * 0.4; } }
    // ---------- beachgoers (and umbrellas up in the cap rain) ----------
    { const spots = [[-3.2, 10.6, 0.3], [-0.8, 12.9, -0.4], [2.6, 9.4, 0.2], [-7.6, 9.6, 0.6]];
      if ((f >= 134 && f < 192) || (f >= 816 && f < 896)) BEACH.forEach((b, i) => { const [x, z, yaw] = spots[i], rain = f >= 816; const up = rain && f >= F.RAINED - 6 + i * 3;
        const k = rain ? [[816, i % 2 ? 'sit' : 'idle', { expr: 'smile' }], [F.RAINED - 6 + i * 3, 'panic', { expr: 'scared', R: [0.25, -0.75, 'fist'] }]] : [[0, i === 0 ? 'read' : i === 1 ? 'idle' : 'sit', { expr: 'smile' }], [F.KNOCK + 4, i === 1 ? 'shock' : i === 0 ? 'read' : 'sit', { expr: 'shock' }]];
        b.set(T.act(f, k, { seed: 20 + i, blink: blink(20 + i) }), { x, y: hS(x, z), z, yaw: rain && up ? yaw : yaw + Math.PI, seat: 0.2 }); b.root.visible = true;
        if (up && i < 3) { const v = hp(b); UMBS[i].visible = true; UMBS[i].position.set(v.x, v.y + 0.95, v.z); } }); }

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P2 = (r, h = 2.3) => { const p = r.root.position; return [[p.x, p.y - 0.1, p.z], [p.x, p.y + h, p.z]]; };
    const PD = () => { const p = DUCH.root.position; return [[p.x - 0.5, p.y, p.z - 0.4], [p.x + 0.5, p.y + 0.8, p.z + 0.4]]; };
    const TWL = [[TOW.x0, 0, TOW.z0], [TOW.x1, 0.4, TOW.z1]];
    const CNT = (x) => [[x - 1.9, 0, -4.0], [x + 1.9, 3.7, -4.0]];
    const fp = (id, fb) => flyPos[id] || fb;
    if (sh(0, 60)) {               // 1. hook: caps rocket off 400 sunbathing bottles; Barnaby cheers, Duchess flinches (wide, from the beach side)
      cam = K.fit([[0.6, 0, -2.5], [2.9, 0.4, -1.2], ...P2(BARN), ...PD(), [4.7, 1.0, -0.4]], { yaw: lerp(62, 70, u), pitch: 8, fov: 44 * K.push(u, 0.05), margin: 1.12, maxDist: 6, lift: 0.4 });
    } else if (sh(60, 100)) {      // 2. follow one rocket up past the bunting, the Ferris wheel behind (glide up)
      const c = fp('h11', [0, 5, 2]); cam = { pos: [c[0] + lerp(2.6, 3.2, u), Math.max(1.2, c[1] - lerp(1.0, 2.2, u)), c[2] + 3.4], look: [c[0], c[1] - 0.3, c[2]], fov: 50 };
    } else if (sh(100, 134)) {     // 3. Barnaby: "progress" (medium-full, Duchess beside, caps landing)
      cam = K.fit([...P2(BARN), ...PD(), [1.2, 0, -2.4]], { yaw: lerp(58, 52, u), pitch: 5, fov: 40 * K.push(u, 0.08), margin: 1.12, maxDist: 6 });
    } else if (sh(134, 192)) {     // 4. the beach: a cap knocks the lifeguard off his chair (wide, punch on the hit, shake on the landing)
      const y0 = hS(CHAIR[0], CHAIR[2]);
      cam = ofs(K.fit([[CHAIR[0] - 0.8, y0, CHAIR[2] - 2.0], [CHAIR[0] + 0.8, y0 + SEATH + 2.1, CHAIR[2] + 0.4]], { yaw: lerp(44, 36, u), pitch: 4, fov: 40 * K.punch(f, F.KNOCK, 0.14, 6), margin: 1.0, maxDist: 6.5 }), shk(F.CHAIRW, 0.05));
    } else if (sh(192, 244)) {     // 5. MIST: that morning — Barnaby glues the slits shut at his stall (wide, empty boardwalk)
      cam = K.fit([...CNT(0), ...P2(BARN), ...PD(), [1.6, 0, -1.2]], { yaw: lerp(76, 84, u), pitch: 8, fov: 42 * K.push(u, 0.04), margin: 1.06, maxDist: 9 });
    } else if (sh(244, 284)) {     // 6. insert: glue fills every "sloppy" slit in the neck threads (macro, slow orbit)
      const n = [BB[0], BB[1] + 0.33 * BS, BB[2]]; const a = (lerp(70, 95, u)) * Math.PI / 180; cam = { pos: [n[0] + Math.cos(a) * 0.42, n[1] + 0.08, n[2] + Math.sin(a) * 0.42], look: n, fov: 38 }; dof = { focus: 0.42, cinf: 18 };
    } else if (sh(284, 330)) {     // 7. "No gaps, no leaks!" — Barnaby holds up the sealed bottle (medium, push)
      cam = K.fit([...P2(BARN), [BB[0], BB[1], BB[2]], ...PD()], { yaw: lerp(70, 62, u), pitch: 4, fov: 38 * K.push(u, 0.08), margin: 1.18, maxDist: 5 });
    } else if (sh(330, 395)) {     // 8. buffing a cap on his bow tie; Duchess stares at the shiny cap (full, glide)
      cam = K.fit([...P2(BARN), ...PD(), [-1.9, 0, -3.9], [1.9, 3.7, -3.9]], { yaw: lerp(104, 96, e3(u)), pitch: 8, fov: 42, margin: 1.06, maxDist: 8 });
    } else if (sh(395, 440)) {     // 9. Duchess the duck wants one cap (full on the duck on the counter, crates around)
      const d = DUCH.root.position; cam = K.fit([[d.x - 0.7, d.y - 0.6, d.z], [d.x + 1.2, d.y + 1.0, d.z], [BB[0], BB[1] + 0.5, BB[2]]], { yaw: lerp(66, 74, u), pitch: 10, fov: 38 * K.push(u, 0.08), margin: 1.2, maxDist: 4 });
    } else if (sh(440, 490)) {     // 10. she tries a seashell crown; it slides off on "crown" (wide counter, Barnaby pulls the bottle away)
      cam = K.fit([...P2(BARN), ...PD(), [-2.0, 0, -3.8], [2.0, 3.4, -3.8]], { yaw: lerp(82, 92, u), pitch: 6, fov: 42, margin: 1.06, maxDist: 8 });
    } else if (sh(490, 562)) {     // 11. MIST: by noon, 400 bottles sunbathe on the boardwalk (high crane over the whole festival)
      cam = K.fit([...TWL, ...P2(BARN), [-6, 0, 3.6], [6, 3.4, -4.8]], { yaw: lerp(100, 82, u), pitch: lerp(34, 26, e3(u)), fov: 44, margin: 1.0, maxDist: 14 });
    } else if (sh(562, 628)) {     // 12. low glide along the rows: sunglasses, tiny umbrellas — tiny tourists
      cam = { pos: [lerp(-2.4, 0.6, u), 0.42, -0.35], look: [lerp(-1.4, 1.6, u), 0.2, -2.1], fov: 46 }; dof = { focus: 1.6, cinf: 10 };
    } else if (sh(628, 668)) {     // 13. a tourist twists one open (full, Barnaby smug behind)
      cam = K.fit([...P2(TOUR), ...P2(BARN), [-1.6, 0, -2.6], ...PD()], { yaw: lerp(70, 62, u), pitch: 7, fov: 40, margin: 1.12, maxDist: 7 });
    } else if (sh(668, 716)) {     // 14. the cap clears the Ferris wheel (follow the cap up, wide on the wheel)
      const c = fp('wheel', [-17, 20, -20]); cam = { pos: [lerp(-1, -4, e3(u)), lerp(4, 6, e3(u)), lerp(12, 13, u)], look: [lerp(-6, -14, e3(u)), lerp(10, 15.5, e3(u)), lerp(-6, -18, e3(u))], fov: 62 };
    } else if (sh(716, 772)) {     // 15. twice as tight: Barnaby cranks the caps on with a giant wrench (full, push)
      cam = K.fit([...P2(BARN), [BB[0], BB[1], BB[2]], [-1.9, 0, -3.9], [1.9, 3.4, -3.9], ...PD()], { yaw: lerp(62, 70, u), pitch: 6, fov: 40 * K.push(u, 0.06), margin: 1.08, maxDist: 7 });
    } else if (sh(772, 792)) {     // 16a. he demonstrates at the railing (low, from the stairs)
      cam = K.fit([...P2(BARN), [-2.5, 1.0, 3.9], [-4, 0, 2.6]], { yaw: lerp(-18, -26, u), pitch: 4, fov: 40, margin: 1.2, maxDist: 6 });
    } else if (sh(792, 818)) {     // 16b. over his shoulder: the cap flies twice as far, splash by the sailboat (follow, punch on "far")
      const c = fp('far', [-4.5, SEAY, 44]); void c; cam = ofs({ pos: [lerp(10, 9.6, u), 3.2, lerp(17, 18, u)], look: [lerp(-1, -4, e3(u)), lerp(2.5, 0.2, e3(u)), lerp(14, 40, e3(u))], fov: 42 * K.punch(f, F.FAR, 0.16, 6), mb: 0.3 }, shk(F.FAR, 0.03)); dof = { focus: 25, cinf: 3 };
    } else if (sh(818, 860)) {     // 17. by two: caps rain on the beach, umbrellas up, Duchess runs to catch one (wide from the water's edge)
      cam = K.fit([...P2(BEACH[0]), ...P2(BEACH[1]), ...PD(), [-1, 3.2, 9]], { yaw: lerp(100, 90, u), pitch: 8, fov: 44, margin: 1.05, maxDist: 8 });
    } else if (sh(860, 896)) {     // 18. Barnaby in the cap rain: "No gaps, no leaks!" (full, caps bonk his hat)
      cam = ofs(K.fit([...P2(BARN, 2.4), [TOW.x1, 0, TOW.z1], [5.5, 0, 2.0]], { yaw: lerp(70, 64, u), pitch: 6, fov: 40, margin: 1.15, maxDist: 6 }), shk(F.NOGAPS8 - 1, 0.025));
    } else if (sh(896, 962)) {     // 19. MIST + golden: Pearl's lemonade stand — she opens her old bottle, everyone ducks (wide)
      cam = K.fit([...CNT(PST[0]), ...P2(BARN), ...P2(PEARL)], { yaw: lerp(70, 80, u), pitch: 8, fov: 42 * K.push(u, 0.04), margin: 1.05, maxDist: 9 });
    } else if (sh(962, 1016)) {    // 20. it only hisses (medium: Pearl, the bottle, Barnaby peeking)
      cam = K.fit([...P2(PEARL), [PB[0], PB[1] + 0.5, PB[2]], ...P2(BARN), ...PD(), [-4.6, 1, -2.6]], { yaw: lerp(88, 82, u), pitch: 6, fov: 38 * K.push(u, 0.06), margin: 1.12, maxDist: 5 });
    } else if (sh(1016, 1058)) {   // 21. x-ray macro: the fizz sneaks up, over the lip and out through the slits
      const n = [PB[0], PB[1] + 0.32 * BS, PB[2]]; const a = lerp(60, 90, u) * Math.PI / 180; cam = { pos: [n[0] + Math.cos(a) * 0.36, n[1] + 0.05, n[2] + Math.sin(a) * 0.36], look: n, fov: 40 }; dof = { focus: 0.36, cinf: 18 };
    } else if (sh(1058, 1100)) {   // 22. x-ray macro from below: the threads still hold the cap
      const n = [PB[0], PB[1] + 0.33 * BS, PB[2]]; const a = lerp(120, 100, u) * Math.PI / 180; cam = { pos: [n[0] + Math.cos(a) * 0.3, n[1] - 0.1, n[2] + Math.sin(a) * 0.3], look: [n[0], n[1] + 0.01, n[2]], fov: 42 }; dof = { focus: 0.32, cinf: 18 };
    } else if (sh(1100, 1150)) {   // 23. side by side: Pearl's hisses (fizz out first), Barnaby's sealed one (medium on the counter)
      cam = K.fit([[PB[0] - 0.6, PB[1], PB[2]], [PB[0] + 0.3, PB[1] + 0.6, PB[2]], ...P2(PEARL), ...P2(BARN)], { yaw: lerp(76, 70, u), pitch: 10, fov: 38 * K.push(u, 0.05), margin: 1.08, maxDist: 5 });
    } else if (sh(1150, 1198)) {   // 24. small gaps, no rockets: Barnaby files the slits back in, golden boardwalk (wide)
      cam = K.fit([...CNT(PST[0]), ...P2(BARN), [-3, 0, 1.0], [-11, 0, 1.0]], { yaw: lerp(56, 66, u), pitch: 10, fov: 44, margin: 1.02, maxDist: 12 });
    } else if (sh(1198, 1262)) {   // 25. the last rocket comes down from the sky (tilt down with it, everyone looks up)
      const c = fp('last', [F.DQ[0], 10, F.DQ[2]]); cam = { pos: [c[0] + 2.4, Math.max(1.0, c[1] - 1.2), c[2] + 3.4], look: [c[0], c[1] - 0.2, c[2]], fov: 48 };
    } else {                       // 26. it lands on Duchess: a perfect crown (full, punch + shake ON the landing; ends here)
      cam = ofs(K.fit([...PD(), ...P2(BARN), [F.DQ[0], 1.6, F.DQ[2]]], { yaw: lerp(62, 70, u), pitch: 12, fov: 40 * K.punch(f, F.CROWN, 0.16, 6) * K.push(sm(F.CROWN + 6, TOTAL, f), 0.06), margin: 1.08, maxDist: 5.5 }), shk(F.CROWN, 0.05));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects + graphics ----------
    K.mist(f, 184, 16); K.mist(f, 482, 16); K.mist(f, 888, 16);
    if (f >= 172 && f < 200) K.puff(f, F.CHAIRW, CHAIR[0] + 0.4, CHAIR[2] - 1.6, 9, 0.5, '#e8d4a8');
    if (f >= 1288) K.sparks(f, F.CROWN, F.CROWN + 10, () => { const h = duckHead(); return [h[0], h[1] + 0.2, h[2]]; }, { rate: 14, speed: 1.6, dir: [0, 1, 0], spread: 1.0, life: 14, seed: 5 });
    K.badge(f, F.ROCK - 4, '400 ROCKETS', { sx: 0.42, sy: 0.15 }, { icon: 'up', f1: 132 });
    K.badge(f, F.MORN, 'THAT MORNING', { sx: 0.42, sy: 0.15 }, { icon: 'clock', f1: 244 });
    K.badge(f, F.SLIT, 'SLITS: SEALED', { sx: 0.42, sy: 0.22 }, { icon: 'check', f1: 284 });
    K.badge(f, F.NOGAPS3, 'NO GAPS! NO LEAKS!', { sx: 0.42, sy: 0.16 }, { style: 'stamp', f1: 392 });
    K.badge(f, F.N400 + 2, '400 BOTTLES', { sx: 0.42, sy: 0.15 }, { icon: 'coin', f1: 626 });
    K.badge(f, F.CLEARED, 'OVER THE WHEEL', { sx: 0.42, sy: 0.15 }, { icon: 'up', f1: 716 });
    K.badge(f, F.TIGHT - 8, '2x TIGHT', { sx: 0.42, sy: 0.15 }, { icon: 'weight', f1: 772 });
    K.badge(f, F.FAR, '2x FAR', { sx: 0.42, sy: 0.15 }, { icon: 'up', f1: 818 });
    K.badge(f, F.HELD - 4, 'THREADS HOLD THE CAP', { sx: 0.42, sy: 0.15 }, { icon: 'check', f1: 1100 });
    K.badge(f, F.SLITS10, 'FIZZ OUT', [PB[0] + 0.12, PB[1] + 0.5, PB[2]], { icon: 'up', f1: 1058 });
    K.badge(f, F.FIRST - 6, 'FIZZ OUT FIRST', { sx: 0.42, sy: 0.15 }, { icon: 'check', f1: 1150 });
    K.badge(f, F.SMALL, 'SMALL GAPS, NO ROCKETS', { sx: 0.42, sy: 0.18 }, { style: 'stamp', icon: 'check', f1: 1198 });
    K.emote(f, 14, 'qbang', () => { const h = duckHead(); return [h[0] + 0.15, h[1] + 0.35, h[2]]; }, { dur: 30 });
    K.emote(f, F.CHAIRW + 2, 'stars', GUARD, { dur: 22 });
    K.emote(f, F.WANTED - 2, 'heart', () => { const h = duckHead(); return [h[0] + 0.15, h[1] + 0.35, h[2]]; }, { dur: 30 });
    K.emote(f, F.CAP6 + 1, 'bang', TOUR, { dur: 22 });
    K.emote(f, F.HISSED + 2, 'q', BARN, { dur: 28 });
    K.emote(f, F.CROWN + 2, 'heart', () => { const h = duckHead(); return [h[0] + 0.2, h[1] + 0.45, h[2]]; }, { dur: 40 });
    // ---------- light tells the story: 2 p.m. -> morning -> noon -> 2 p.m. -> golden explanation ----------
    let light;
    if (MORN) light = K.light('morning', { az: 72, el: 22, exposure: 1.12, hemi: 0.75, con: 0.32, sat: 0.88, vig: 0.42, ink: 0.55 });
    else if (GOLD) { const g = sm(896, 1150, f); light = K.light('golden', { az: 70, el: lerp(26, 13, g), exposure: 1.04, hemi: 0.9, con: 0.36, sat: 0.84, vig: 0.42, ink: 0.55, sun: '#ffc07a', skyHor: '#ffcf9a' }); }
    else light = K.light('day', { az: 64, el: 40, exposure: 0.98, hemi: 0.7, con: 0.36, sat: 0.88, vig: 0.42, ink: 0.55, shadowExt: 26 });
    if (f >= 1016 && f < 1100) light = K.light('night', { az: 70, el: 30, exposure: 0.95, ink: 0.5, bloom: 1.3 });   // x-ray mode: the world dims, the glow lines pop
    void DAY2;
    return { light, cam, dof, actors: [], fx: [] };
  },
};
