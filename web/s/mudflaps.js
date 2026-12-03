// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Mud Flaps Off: 40 Trucks Turned Into Slingshots" — invented story, engine 2: Remove It and See (SCRIPTS.md §000).
// Gravel boss Mr. Gloss ("Flaps are for pancakes!") saws the rubber flaps off forty trucks and kisses the shiny tires, then
// follows in his golden car to admire the shine. Three hundred cars head to the car show behind them: mile one a tick on the
// mayor's windshield, mile two popcorn, mile three angry slingshots; the ice cream truck loses its sprinkles, the wedding
// limo gets a sunroof; a tarp over every load fixes nothing. Every groove grabs a pebble and the spinning tire flicks it
// backward like a pea off a spoon; a flap catches it. Gloss's golden car arrives dimpled like a golf ball; he bolts the
// flaps back on; Gravel the sheepdog gets forty thousand balls to fetch.
// Real why: mud flaps stop tires flinging stones (and spray) back at the vehicles behind.
import { TOTAL, LINES, wf } from './mudflaps_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, GLOSS, MAYOR, GROOM, DOG, TRUCKS = [], CARS = {}, PEB = [], SPR = [], XR = {}, SAW, HEAP, DIMPLES, ROOFHOLE, CRACKS = [];
const V = 0.18, X0 = -55, F_GO = 101;   // convoy speed (m/frame), start x, start frame
const GAP = 10;                            // spacing between trucks
const H = (x, z) => (TER ? TER.h(x, z) : 0);
let F_STOP = 1064, XSTOP = 110;
// distance travelled by the head of the convoy (eases to a stop at the car show)
const travel = (f) => { if (f < F_GO) return 0; const d = (Math.min(f, F_STOP - 30) - F_GO) * V; if (f < F_STOP - 30) return d; const u = clamp((f - (F_STOP - 30)) / 40, 0, 1); return d + V * 40 * (u - u * u / 2); };
const headX = (f) => X0 + travel(f);
// order behind the head: 5 trucks, then Gloss (gold), mayor (convertible), ice cream, limo, two hatches
const SLOT = { gold: 5 * GAP + 2, mayor: 5 * GAP + 9, ice: 5 * GAP + 16, limo: 5 * GAP + 24, c1: 5 * GAP + 32, c2: 5 * GAP + 39 };

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { SAWED: W(0, 'sawed'), FLAPS: W(0, 'flaps'), KISSED: W(0, 'kissed'), BEHIND: W(1, 'behind'), THREE: W(1, 'three'), SHOW: W(1, 'show'),
      PANCAKES: W(2, 'pancakes'), FOLLOWED: W(2, 'followed'), GOLDEN: W(2, 'golden'), SHINE: W(2, 'shine'), GRAVEL: W(3, 'gravel'), FETCH: W(3, 'fetch'),
      MILE1: W(4, 'mile'), TICK: W(4, 'tick'), MAYOR: W(4, 'mayors'), MILE2: W(5, 'mile'), PING: W(5, 'ping'), POPCORN: W(5, 'popcorn'), MILE3: W(6, 'mile'), FIRING: W(6, 'firing'), SLING: W(6, 'slingshots'),
      ICE: W(7, 'ice'), SPRINKLES: W(7, 'sprinkles'), LIMO: W(7, 'limo'), SUNROOF: W(7, 'sunroof'), TARP: W(8, 'tarp'), STILL: W(8, 'still'), WHERE: W(9, 'where'),
      TIRES: W(10, 'tires'), GROOVE: W(10, 'groove'), PEBBLE: W(10, 'pebble'), FLICKS: W(11, 'flicks'), SPOON: W(11, 'spoon'), FLAP12: W(12, 'flap'), THUNK: W(12, 'thunk'), ROAD12: W(12, 'road'),
      SHOW13: W(13, 'show'), GOLF: W(13, 'golf'), WHISPERED: W(14, 'whispered'), BOLTED: W(14, 'bolted'), FETCH15: W(15, 'fetch'), THOUSAND: W(15, 'thousand'), BALLS: W(15, 'balls') };
    F_STOP = F.SHOW13 - 10; XSTOP = headX(F_STOP + 60);
    F.XR0 = 828; F.XR1 = 1058;
    // ================= the country highway: rolling hills, thousands of blades, trees, fences, mountains =================
    TER = N.terrain({ w: 380, d: 140, hills: 2.4, colors: ['#7a9a44', '#8aa04a', '#9a8a4a'], keep: [[-175, 175, -6, 6], [-165, -128, -18, 10], [XSTOP - 20, XSTOP + 30, -20, 10]], seed: 41 });
    const G = K.group();
    const asph = K.mat('rock', '#4a4a50', { detail: 1.0, amt: 0.2, grime: 0.4 }), yel = K.paint('#f2c230', { rough: 0.6 }), wht = K.paint('#efe8d8', { rough: 0.7 }), grav = K.mat('dirt', '#8a7a62', { detail: 0.3 });
    K.slab(-175, 175, -0.1, 0.02, -3.8, 3.8, asph, G, false);
    for (let x = -174; x < 175; x += 6) K.slab(x, x + 3, 0.021, 0.028, -0.08, 0.08, yel, G, false);
    for (const z of [-3.5, 3.5]) K.slab(-175, 175, 0.021, 0.028, z - 0.06, z + 0.06, wht, G, false);
    for (const s of [-1, 1]) K.slab(-175, 175, -0.1, 0.0, s > 0 ? 3.8 : -5.2, s > 0 ? 5.2 : -3.8, grav, G, false);
    N.scatter({ x0: -175, x1: 175, z0: -4.6, z1: 4.6, h: () => 0.02, kinds: { pebble: 2500, stone: 200 }, avoid: [[-175, 175, -3.75, 3.75]], seed: 44 });
    N.scatter({ x0: -175, x1: 175, z0: -60, z1: 60, h: H, kinds: { grass: 30000, grass2: 16000, flower: 1600, flowerW: 900, flowerR: 500, pebble: 2500, stone: 260, twig: 600, fern: 500, mushroom: 120, leaf: 800 }, avoid: [[-176, 176, -5.4, 5.4], [-165, -128, -18, 10]], clump: true, seed: 45 });
    for (let k = 0; k < 46; k++) { const x = -170 + k * 7.6 + hash(k) * 3, z = (k % 2 ? 1 : -1) * (9 + hash(k + 5) * 14); const t = S.tree({ h: 4 + hash(k + 2) * 2.5, seed: k + 90, colors: ['#4a7a2a', '#5a8a30', '#3a6a28'] }, G); t.position.set(x, H(x, z), z); }
    for (let i = 0; i < 40; i++) { const x = -170 + hash(i + 3) * 340, z = (i % 2 ? 1 : -1) * (7 + hash(i + 4) * 30); N.rock({ x, y: H(x, z), z, size: 0.4 + hash(i) * 0.8, seed: i + 30 }); }
    for (let i = 0; i < 30; i++) { const x = -170 + hash(i + 13) * 340, z = (i % 2 ? 1 : -1) * (6.5 + hash(i + 14) * 10); N.bush({ x, y: H(x, z), z, size: 0.8 + hash(i + 2) * 0.5, seed: i + 50, colors: ['#4a7a30', '#5a8a34', '#3a6a2a'] }); }
    for (let x = -170; x < 170; x += 2.2) { const z = -6.6; if (x > XSTOP - 25 && x < XSTOP + 35) continue; K.cyl(0.05, 0.06, 1.0, K.mat('wood', '#7a5a3a'), x, H(x, z), z, G, 6); K.slab(x, x + 2.2, H(x, z) + 0.6, H(x, z) + 0.68, z - 0.03, z + 0.03, K.mat('wood', '#7a5a3a'), G); }
    N.mountains({ radius: 160, count: 14, h: 26, arc: [Math.PI * 0.05, Math.PI * 1.95], seed: 12 });
    // mile signs (placed where the head truck is when each mile is said)
    for (const [w, t] of [[F.MILE1, 'MILE 1'], [F.MILE2, 'MILE 2'], [F.MILE3, 'MILE 3']]) { const x = headX(w) + 4; const sg = S.board(t, 1.2, 0.5, { frame: '#1f7a3a', bg: '#1f7a3a', fg: '#ffffff' }, G); sg.position.set(x, -0.5, -5.6); }
    { const sg = S.board('PEBBLETON|CAR SHOW  →', 2.2, 0.9, { frame: '#1f5fc8', bg: '#fdf6e4', fg: '#1f3a6a' }, G); sg.position.set(-60, -0.3, 5.8); sg.rotation.y = Math.PI; }
    // the quarry yard: gravel mountains, a conveyor, a sign
    for (let k = 0; k < 4; k++) { const r = N.rock({ x: -162 + k * 7, y: -1.8, z: -24 + (k % 2) * 3, size: 3.2 + hash(k) * 1.2, seed: k + 200, moss: false, color: '#a89a82' }); void r; }
    N.scatter({ x0: -166, x1: -128, z0: -17, z1: 9, h: () => 0.0, kinds: { pebble: 4000, stone: 300 }, avoid: [[-166, -128, -3.8, 3.8]], seed: 46 });
    { const sg = S.board('GLOSS GRAVEL CO.|SHINE IS MONEY', 3.0, 1.1, { frame: '#c8a030', bg: '#2a1a12', fg: '#f2c230' }, G); sg.position.set(-140, 0, -9); sg.rotation.y = 0.3; }
    { const cv = K.rbox(14, 0.3, 1.2, 0.1, K.paint('#3a3a40', { metal: 0.5 }), -150, 4.5, -9, G); cv.rotation.z = 0.35; }
    // the car show at the end: arch banner, flags, parked shiny cars, a stage
    { const x = XSTOP + 14; for (const z of [-5, 5]) K.cyl(0.12, 0.12, 5, K.paint('#d0302a'), x, 0, z, G, 10); K.rbox(0.3, 1.0, 10.4, 0.1, K.paint('#d0302a'), x, 5.0, 0, G);
      const b = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 0.8), S.textMat('PEBBLETON CAR SHOW', { bg: '#f2c230', fg: '#2a1a12', w: 960, h: 80 })); b.position.set(x - 0.16, 5.0, 0); b.rotation.y = -Math.PI / 2; G.add(b);
      for (let k = 0; k < 10; k++) { const fz = -18 + k * 2.6; K.cyl(0.03, 0.03, 3, K.chrome(), x + 6, 0, fz, G, 6); const fl = K.rbox(0.02, 0.4, 0.6, 0.01, K.paint(['#d0302a', '#2a62c8', '#f2c230', '#3a9a4a'][k % 4]), x + 6, 2.7, fz + 0.3, G); void fl; }
      for (let k = 0; k < 6; k++) { const c = S.car({ kind: k % 3 === 2 ? 'van' : 'hatch', color: ['#d0302a', '#2a9ab8', '#f2c230', '#3a7a4a', '#e8e8ec', '#7a4a9a'][k], seed: k + 70 }, G); c.g.position.set(x + 2 + (k % 3) * 4.5, 0, -12 - Math.floor(k / 3) * 4); } }
    N.scatter({ x0: XSTOP + 4, x1: XSTOP + 17, z0: -14, z1: -5.5, h: () => 0.0, kinds: { pebble: 4000, stone: 400 }, seed: 47 });
    S.bake(G);
    // ================= the dump truck (hero prop): glossy cab, chrome grille, dump bed of gravel, six wheels with deep treads, flaps =================
    const blk = K.paint('#1a1a1a', { rough: 0.7 }), ch = K.chrome();
    const wheel = (parent, x, z, r = 0.5) => { const w = K.group(parent); w.position.set(x, r, z); const t = new THREE.Mesh(new THREE.TorusGeometry(r * 0.72, r * 0.3, 10, 26), blk); w.add(t);
      for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; const g = K.rbox(0.05, 0.1, r * 0.55, 0.01, K.paint('#0a0a0a'), Math.cos(a) * r, Math.sin(a) * r, 0, w); g.rotation.z = a; }
      const hb = K.cyl(r * 0.45, r * 0.45, 0.42, ch, 0, 0, 0, w, 20); hb.rotation.x = Math.PI / 2; return w; };
    const makeTruck = (k) => { const g = K.group(sc), cab = K.paint(['#f2a030', '#e8742a', '#f2c230', '#e8742a', '#f2a030'][k % 5], { rough: 0.2 }), wheels = [];
      K.rbox(2.2, 1.5, 2.3, 0.2, cab, 2.3, 1.55, 0, g); K.rbox(1.0, 0.9, 2.2, 0.15, cab, 3.7, 1.15, 0, g);
      K.rbox(0.08, 0.7, 2.0, 0.03, K.paint('#1f2a36', { rough: 0.05, metal: 0.4 }), 3.42, 1.95, 0, g);
      for (const z of [-1.16, 1.16]) K.rbox(1.2, 0.6, 0.04, 0.03, K.paint('#1f2a36', { rough: 0.05, metal: 0.4 }), 2.5, 1.95, z, g);
      K.rbox(0.1, 0.7, 1.6, 0.03, ch, 4.22, 1.05, 0, g); for (let j = 0; j < 6; j++) K.rbox(0.12, 0.04, 1.5, 0.01, K.paint('#2a2a2a'), 4.25, 0.78 + j * 0.1, 0, g);
      for (const z of [-0.85, 0.85]) { const hl = K.sphere(0.14, K.paint('#fff6d0', { rough: 0.1 }), 4.22, 1.2, z, g); hl.scale.x = 0.4; }
      K.rbox(0.25, 0.25, 2.4, 0.06, ch, 4.3, 0.55, 0, g);
      K.rbox(5.2, 1.3, 2.4, 0.08, K.paint('#8a8a90', { metal: 0.5, rough: 0.35 }), -1.6, 1.65, 0, g); K.rbox(5.3, 0.12, 2.5, 0.04, ch, -1.6, 2.3, 0, g);
      for (let j = 0; j < 5; j++) K.rbox(0.08, 1.2, 2.45, 0.02, K.paint('#6a6a70', { metal: 0.6 }), -3.8 + j * 1.1, 1.65, 0, g);
      const mound = K.sphere(1.2, K.mat('rock', '#a8987a', { detail: 0.12, bump: 0.03 }), -1.6, 2.2, 0, g); mound.scale.set(2.0, 0.55, 0.95);
      const tp = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), S.textMat('GLOSS GRAVEL', { bg: '#2a1a12', fg: '#f2c230', w: 520, h: 100, border: false })); tp.position.set(-1.6, 1.65, 1.23); g.add(tp); const tp2 = tp.clone(); tp2.position.z = -1.23; tp2.rotation.y = Math.PI; g.add(tp2);
      const tarp = K.rbox(5.3, 0.5, 2.55, 0.25, K.toon({ color: '#3a7a4a', kind: 'fabric' }), -1.6, 2.45, 0, g);
      for (const [x, z] of [[3.3, -1.05], [3.3, 1.05], [-1.2, -1.05], [-1.2, 1.05], [-2.6, -1.05], [-2.6, 1.05]]) wheels.push(wheel(g, x, z));
      const flaps = K.group(g); for (const z of [-1.05, 1.05]) { K.rbox(0.06, 0.8, 0.6, 0.02, K.paint('#1a1a1a', { rough: 0.8 }), -3.35, 0.55, z, flaps); const l = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.2), S.textMat('GLOSS', { bg: '#1a1a1a', fg: '#c8c8c8', w: 120, h: 48, border: false })); l.position.set(-3.39, 0.65, z); l.rotation.y = -Math.PI / 2; flaps.add(l); }
      g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return { g, wheels, tarp, flaps }; };
    for (let k = 0; k < 5; k++) TRUCKS.push(makeTruck(k));
    // the cars behind: Gloss's golden car, the mayor's convertible, the ice cream truck, the wedding limo, two hatches
    const mkCar = (o, key) => { const c = S.car(o); c.key = key; c.crack = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.55), new THREE.MeshBasicMaterial({ map: crackTex, transparent: true, depthWrite: false })); c.crack.position.set(o.kind === 'van' ? 1.25 : 0.9, o.kind === 'van' ? 1.55 : 1.4, 0); c.crack.rotation.y = Math.PI / 2; c.crack.rotation.z = 0; c.crack.rotation.x = 0; c.g.add(c.crack); CRACKS.push(c.crack); return c; };
    var crackTex = (() => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const g = cv.getContext('2d'); g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 2.5;
      for (let s = 0; s < 4; s++) { const cx = 40 + s * 58, cy = 40 + (s % 2) * 50; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(cx, cy); let x = cx, y = cy; const a = k / 9 * Math.PI * 2; for (let j = 0; j < 4; j++) { x += Math.cos(a + (hash(k + j + s) - 0.5)) * 9; y += Math.sin(a + (hash(k * 3 + j) - 0.5)) * 9; g.lineTo(x, y); } g.stroke(); } g.beginPath(); g.arc(cx, cy, 4, 0, 7); g.stroke(); }
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    CARS.gold = mkCar({ kind: 'hatch', color: '#e8b830', seed: 3 }, 'gold'); CARS.gold.g.traverse((o) => { if (o.isMesh && o.material?.color && o.material.color.getHexString() === 'e8b830') o.material = K.gold({ rough: 0.15 }); });
    const convert = (c) => { const rm = []; c.g.children.forEach((m) => { if (m.isMesh && m.position.y > 1.08 && m !== c.crack) rm.push(m); }); rm.forEach((m) => c.g.remove(m)); K.rbox(0.06, 0.42, 1.4, 0.02, K.paint('#cfe8f4', { rough: 0.05, metal: 0.3 }), 0.55, 1.28, 0, c.g); c.crack.position.set(0.59, 1.3, 0); c.crack.scale.setScalar(0.8); };
    convert(CARS.gold);
    CARS.mayor = mkCar({ kind: 'hatch', color: '#2a62c8', seed: 4, plate: 'MAYOR' }, 'mayor');
    convert(CARS.mayor);
    CARS.ice = mkCar({ kind: 'van', color: '#f4b0c8', seed: 5 }, 'ice');
    CARS.limo = mkCar({ kind: 'hatch', color: '#f4f4f0', seed: 6, plate: 'I DO' }, 'limo'); CARS.limo.g.scale.set(1.6, 1, 1);
    CARS.c1 = mkCar({ kind: 'hatch', color: '#3a9a4a', seed: 7 }, 'c1'); CARS.c2 = mkCar({ kind: 'hatch', color: '#7a4a9a', seed: 8 }, 'c2');
    // ice cream cone on the van roof + sprinkles
    { const cone = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.0, 16), K.mat('wood', '#d8a050', { detail: 0.08 })); cone.rotation.z = Math.PI; cone.position.set(0, 2.4, 0); CARS.ice.g.add(cone); K.sphere(0.48, K.paint('#f4c8d8', { rough: 0.3 }), 0, 3.0, 0, CARS.ice.g);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), S.textMat('ICE CREAM', { bg: '#f4b0c8', fg: '#a83a6a', w: 320, h: 80, border: false })); sg.position.set(-0.3, 1.3, 0.87); CARS.ice.g.add(sg); }
    for (let k = 0; k < 40; k++) { const s = K.rbox(0.08, 0.025, 0.025, 0.01, K.paint(['#d0302a', '#2a62c8', '#f2c230', '#3a9a4a', '#ffffff'][k % 5]), 0, 0, 0, sc); SPR.push(s); }
    { const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.3), S.textMat('JUST MARRIED', { bg: '#ffffff', fg: '#c0392b', w: 300, h: 90, border: false })); sg.position.set(-1.92, 0.85, 0); sg.rotation.y = -Math.PI / 2; CARS.limo.g.add(sg); }
    ROOFHOLE = new THREE.Mesh(new THREE.CircleGeometry(0.35, 20), K.paint('#1a1a1a')); ROOFHOLE.rotation.x = -Math.PI / 2; ROOFHOLE.position.set(-0.1, 1.68, 0); CARS.limo.g.add(ROOFHOLE);
    // golf-ball dimples for Gloss's car (appear at the car show)
    DIMPLES = K.group(CARS.gold.g); for (let k = 0; k < 90; k++) { const d = new THREE.Mesh(new THREE.CircleGeometry(0.05 + hash(k) * 0.03, 10), K.paint('#8a6a20', { rough: 0.5 })); const side = k % 3; if (side === 0) { d.position.set(-1.7 + hash(k + 1) * 3.4, 0.62 + hash(k + 2) * 0.4, 0.86); } else if (side === 1) { d.position.set(-1.7 + hash(k + 1) * 3.4, 0.62 + hash(k + 2) * 0.4, -0.86); d.rotation.y = Math.PI; } else { d.position.set(0.8 + hash(k + 1) * 1.0, 1.06, -0.7 + hash(k + 2) * 1.4); d.rotation.x = -Math.PI / 2; } DIMPLES.add(d); }
    // pebbles (flung from the rear wheels)
    for (let k = 0; k < 90; k++) { const p = K.sphere(0.09 + hash(k) * 0.04, K.mat('rock', '#9a8a72'), 0, 0, 0, sc); PEB.push(p); }
    // the saw
    SAW = K.group(sc); { K.rbox(0.6, 0.14, 0.01, 0.005, K.chrome(), 0.3, 0, 0, SAW); for (let k = 0; k < 12; k++) K.rbox(0.03, 0.03, 0.012, 0.002, K.chrome(), 0.03 + k * 0.05, -0.075, 0, SAW); K.rbox(0.14, 0.12, 0.04, 0.03, K.paint('#c0392b'), -0.05, 0.02, 0, SAW); }
    // the gravel heap at the car show + x-ray tire
    HEAP = K.group(sc); { const r = N.rock({ x: 0, y: -1.2, z: 0, size: 3.2, seed: 77, moss: false, color: '#a89a82' }); HEAP.add(r.mesh || r); }
    XR.g = K.group(sc); XR.tire = wheel(XR.g, 0, 0, 0.9); XR.box = K.holoBox(1.2, 1.2, 0.8, 0, 0.9, 0, XR.g); XR.flap = K.rbox(0.08, 1.2, 0.9, 0.02, K.paint('#1a1a1a', { rough: 0.8 }), -1.6, 0.7, 0, XR.g); XR.peb = K.sphere(0.11, K.paint('#f2c230', { rough: 0.3 }), 0, 0, 0, XR.g);
    XR.path = K.trace([[0.05, 0.02, 0.0], [-0.6, 0.15, 0], [-0.95, 0.55, 0], [-1.2, 1.0, 0], [-1.55, 1.15, 0]], { parent: XR.g, color: '#ffd84a', r: 0.02 });
    XR.g.position.set(-40, 0, 30);
    // ================= cast =================
    GLOSS = K.stick({ jacket: '#f4efe4', pants: '#f4efe4', hat: 'tophat', hatColor: '#c8a030', vest: '#c8a030', bowtie: '#d0302a', moustache: '#3a2418', glasses: '#1a1a1a', belt: '#3a2418', collar: '#ffffff' }, { key: 'gloss' });
    MAYOR = K.stick({ jacket: '#2a3a6a', pants: '#2a2a3a', hat: 'tophat', hatColor: '#1a1a1a', tie: '#c0392b', badge: true, moustache: '#8a8a8a', glasses: true, build: 'stout' }, { key: 'mayor' });
    GROOM = K.stick({ jacket: '#1a1a1a', pants: '#1a1a1a', bowtie: '#ffffff', hairStyle: 'short', hair: '#5a3420', collar: '#ffffff', vest: '#e8e8ec' }, { key: 'groom' });
    DOG = K.animal('dog', { name: 'gravel', color: '#e8e4dc', spots: '#6a6a72', scale: 1.0 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const hx = headX(f), moving = f >= F_GO && f < F_STOP + 10;
    const flapsOn = f < F.SAWED + 10 || f >= F.BOLTED;
    // ---------- trucks ----------
    TRUCKS.forEach((t, k) => { let x = hx - k * GAP, z = -1.7; if (f < F_GO) { x = -150; z = -1.7 - k * 3.4; } t.g.visible = true;
      if (f >= F.SHOW13 - 10) { t.g.visible = k < 2; }
      t.g.position.set(x, 0.02 + (moving ? 0.01 * Math.sin(f * 0.8 + k) : 0), z); t.g.rotation.y = 0; t.wheels.forEach((w) => { w.rotation.z = -travel(f) / 0.5; });
      t.tarp.visible = f >= F.TARP - 4; t.tarp.scale.y = f >= F.TARP - 4 ? Math.max(0.05, e3((f - F.TARP + 4) / 10)) : 0.05;
      t.flaps.visible = k === 0 ? (f < F.SAWED + 6 || f >= F.BOLTED) : flapsOn; if (k === 0 && f >= F.SAWED - 4 && f < F.SAWED + 12) t.flaps.children.forEach((c, j) => { if (j === 0) { c.rotation.x = sm(F.SAWED, F.SAWED + 10, f) * 0.6; c.position.y = 0.55 - sm(F.SAWED + 4, F.SAWED + 12, f) * 0.3; } }); });
    // ---------- cars behind ----------
    for (const k in CARS) { const c = CARS[k], x = hx - SLOT[k]; c.g.visible = f >= F_GO; c.g.position.set(x, 0, -1.7 + (k === 'limo' ? 0 : 0)); c.wheels?.forEach((w) => { w.rotation.z = -travel(f) / 0.36; }); }
    if (f >= F.SHOW13 - 10) { CARS.gold.g.position.set(XSTOP + 9, 0, 2.4); CARS.gold.g.rotation.y = 0.3; for (const k of ['ice', 'limo', 'c1', 'c2', 'mayor']) CARS[k].g.visible = false; }
    // cracks grow mile by mile
    const dmg = (start) => sm(start, start + 20, f);
    CARS.mayor.crack.scale.setScalar(Math.max(0.01, 0.25 * dmg(F.TICK) + 0.75 * dmg(F.MILE3)));
    CARS.gold.crack.scale.setScalar(Math.max(0.01, dmg(F.PING)));
    CARS.ice.crack.scale.setScalar(Math.max(0.01, dmg(F.FIRING))); CARS.limo.crack.scale.setScalar(Math.max(0.01, dmg(F.FIRING + 10))); CARS.c1.crack.scale.setScalar(Math.max(0.01, dmg(F.SLING))); CARS.c2.crack.scale.setScalar(Math.max(0.01, dmg(F.SLING + 8)));
    ROOFHOLE.visible = f >= F.SUNROOF; ROOFHOLE.scale.setScalar(Math.max(0.01, e3((f - F.SUNROOF) / 6)));
    DIMPLES.visible = f >= F.GOLF - 3; DIMPLES.scale.setScalar(1);
    // sprinkles fly off the ice cream cone
    SPR.forEach((s, k) => { const t = f - F.SPRINKLES - (k % 10) * 1.5; const top = CARS.ice.g.position; s.visible = f >= F.SPRINKLES - 2 && t < 60 && t > -2;
      if (t <= 0) { s.position.set(top.x + Math.cos(k) * 0.4, 3.1 + Math.sin(k * 3) * 0.2, top.z + Math.sin(k) * 0.4); } else { s.position.set(top.x + Math.cos(k) * 0.4 - t * (0.08 + hash(k) * 0.05) + V * t, Math.max(0.03, 3.1 + t * 0.06 - t * t * 0.004), top.z + Math.sin(k) * 0.4 + (hash(k + 3) - 0.5) * t * 0.06); } s.rotation.set(t * 0.3, k, t * 0.2); });
    // pebbles: flung back from the rear wheels of each truck while the flaps are off and the convoy moves
    PEB.forEach((p, k) => { const tr = k % 5, period = 18, life = 26, ph = (k * 7) % period; const t = ((f - ph) % period + period) % period + Math.floor(k / 5) % 3 * period;
      const on = !flapsOn && moving && f >= F.MILE1 - 30 && t < life; p.visible = on; if (!on) return;
      const b = TRUCKS[tr].g.position, z = b.z + (k % 2 ? -1.05 : 1.05); const s = t / life; p.position.set(b.x - 2.6 - 0.15 - s * 8.5 + V * t, 0.25 + 1.6 * s - 1.3 * s * s, z + (hash(k) - 0.5) * s * 0.8); });
    // ---------- the saw ----------
    SAW.visible = f < F.KISSED - 2; SAW.position.set(-150 - 2.95 - 0.35, 0.65 + 0.03 * Math.sin(f * 1.2), -1.7 + 1.5 + 0.1 * Math.sin(f * 1.1)); SAW.rotation.set(0, Math.PI / 2, -0.2);
    // ---------- x-ray tire ----------
    const xr = f >= F.XR0 && f < F.XR1; XR.g.visible = xr;
    if (xr) { XR.g.position.set(hx - 12, 3.0, 5.0); XR.tire.rotation.z = -f * 0.12; const fl = f >= F.FLAP12 - 4;
      XR.flap.visible = fl; XR.flap.scale.y = fl ? Math.max(0.05, e3((f - F.FLAP12 + 4) / 8)) : 0.05;
      const cyc = (f - F.GROOVE) % 46, ang = Math.min(cyc, 20) * 0.12;
      if (f < F.GROOVE) XR.peb.position.set(0.05, 0.02, 0.0); else if (cyc < 20) { XR.peb.position.set(Math.sin(-ang) * 0.9, 0.9 - Math.cos(ang) * 0.9, 0.3); }
      else { const s = (cyc - 20) / 26; const stopX = fl ? -1.55 : -3.0; XR.peb.position.set(lerp(-0.9, stopX, Math.min(1, s * 1.4)), fl && s > 0.7 ? 1.0 - (s - 0.7) * 3 : 0.9 + 0.5 * s - 0.6 * s * s, 0.3); }
      XR.path.show(sm(F.FLICKS - 4, F.FLICKS + 14, f)); }
    // ---------- Gloss ----------
    { let x = -150 - 3.1, z = -1.7 + 1.2, yaw = -Math.PI / 2 + 0.3, y = 0, gk = [[0, 'crouch', { expr: 'grin', R: [0.4, -0.2, 'open'] }], [F.KISSED - 4, 'crouch', { expr: 'lick' }], [F.KISSED + 8, 'cheer', { expr: 'laugh' }]], vis = true, seat = 0;
      if (f >= F_GO && f < F.SHOW13 - 10) { const c = CARS.gold.g.position; x = c.x + 0.2; z = c.z + 0.35; y = 0.05; yaw = Math.PI / 2; seat = 0.55;
        gk = [[F_GO, 'sit', { expr: 'gloat' }], [F.PANCAKES - 6, 'sit', { expr: 'smug', talk: true, R: [0.4, 0.5, 'open'] }], [F.SHINE, 'sit', { expr: 'gloat' }], [F.PING, 'sit', { expr: 'nervous', sweat: true }], [F.SLING, 'sit', { expr: 'scared' }], [F.TARP, 'sit', { expr: 'nervous', R: [0.5, 0.5, 'open'] }], [F.STILL, 'sit', { expr: 'pained', sweat: true }], [F.WHERE, 'sit', { expr: 'confused' }]]; }
      else if (f >= F.SHOW13 - 10) { const c = CARS.gold.g.position; x = c.x + 1.6; z = c.z + 1.8; yaw = 0.5;
        gk = [[F.SHOW13 - 10, 'shock', { expr: 'shock' }], [F.GOLF, 'facepalm', { expr: 'pained' }], [F.WHISPERED - 3, 'idle', { expr: 'sad', talk: true }], [F.BOLTED - 4, 'hammer', { expr: 'pained' }], [F.THOUSAND, 'shrug', { expr: 'dazed' }]];
        if (f >= F.WHISPERED - 12) { const tq = TRUCKS[0].g.position; x = tq.x - 3.7; z = tq.z + 1.7; yaw = -Math.PI / 2 + 0.6; } }
      GLOSS.root.visible = vis; GLOSS.set(T.act(f, gk, { seed: 3, blink: blink(3) }), { x, z, y, yaw, seat }); if (seat) GLOSS.root.position.y = 0.05; }
    // ---------- the mayor and the groom (sitting in their cars) ----------
    { const c = CARS.mayor.g.position; MAYOR.root.visible = f >= F_GO && f < F.SHOW13 - 10; MAYOR.set(T.act(f, [[0, 'sit', { expr: 'smile' }], [F.TICK, 'sit', { expr: 'confused' }], [F.MILE3, 'sit', { expr: 'angry' }]], { seed: 5, blink: blink(5) }), { x: c.x + 0.2, z: c.z + 0.35, y: 0.05, yaw: Math.PI / 2, seat: 0.55 }); }
    { const c = CARS.limo.g.position; GROOM.root.visible = f >= F.SUNROOF - 2 && f < F.SHOW13 - 10; GROOM.set(T.act(f, [[0, 'sit', { expr: 'smile' }], [F.SUNROOF, 'sit', { expr: 'shock' }]], { seed: 7, blink: blink(7) }), { x: c.x + 0.0, z: c.z, y: f >= F.SUNROOF ? 0.55 : 0.05, yaw: Math.PI / 2, seat: 0.55 }); }
    // ---------- Gravel the sheepdog ----------
    { let x = -150 - 1.8, z = 0.6, y = 0, yaw = -Math.PI / 2, mode = 'wag', expr = 'happy';
      if (f >= F_GO && f < F.SHOW13 - 10) { const t = TRUCKS[0].g.position; x = t.x + 2.4; z = t.z + 0.2; y = 2.32; yaw = Math.PI / 2 + 0.5; mode = 'sit'; expr = f >= F.PING && f < F.TARP ? 'happy' : 'neutral'; if (f >= F.FETCH - 6 && f < F.FETCH + 30) mode = 'beg'; }
      else if (f >= F.SHOW13 - 10) { const hp = HEAP.position; const a = (f - F.SHOW13) * 0.12; x = hp.x + Math.cos(a) * 1.6 + 2.0; z = hp.z + Math.sin(a) * 0.6 + 3.3; mode = f >= F.FETCH15 - 6 ? 'run' : 'wag'; yaw = -a + Math.PI; if (f >= TOTAL - 14) { mode = 'jump'; } }
      DOG.set(f, { mode, x, z, y, yaw, expr }); }
    HEAP.visible = f >= F.SHOW13 - 10; HEAP.position.set(XSTOP + 10, 0, -9.5);
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (fs, amp = 0.04) => { let d = [0, 0]; for (const q of fs) { const v = K.shake(f, q, amp, 7); d = [d[0] + v[0], d[1] + v[1]]; } return [d[0], d[1], 0]; };
    const gp = GLOSS.root.position, t0 = TRUCKS[0].g.position, dp = DOG.root.position;
    const B2 = (p, h = 1.95) => [[p.x, p.y, p.z], [p.x, p.y + h, p.z]];
    const car = (k) => { const p = CARS[k].g.position; return [[p.x - 2.2, 0, p.z], [p.x + 2.2, 1.8, p.z]]; };
    const trk = (k) => { const p = TRUCKS[k].g.position; return [[p.x - 4.2, 0, p.z], [p.x + 4.3, 2.6, p.z]]; };
    if (sh(0, 52)) {            // 1. hook: Gloss sawing the flap off at the rear wheel (full, low, slow push)
      cam = K.fit([...B2(gp, 1.2), [t0.x - 3.6, 0, t0.z + 1.1], [t0.x - 1.0, 1.9, t0.z + 1.1], [dp.x, 0.8, dp.z]], { yaw: lerp(52, 60, u), pitch: 6, fov: 40 * K.push(u, 0.06), margin: 1.12, maxDist: 6 });
    } else if (sh(52, 101)) {   // 2. he kisses the shiny tire; pull back to the quarry and the trucks (glide out)
      cam = K.fit([...B2(gp), ...trk(0), ...trk(1)], { yaw: lerp(70, 80, e3(u)), pitch: lerp(6, 14, e3(u)), fov: 44, margin: 1.05, maxDist: 12 });
    } else if (sh(101, 188)) {  // 3. high wide: the convoy rolls out, three hundred cars behind (crane, follows the head)
      cam = K.fit([...trk(0), ...trk(4), ...car('c2')], { yaw: lerp(70, 84, u), pitch: lerp(20, 14, u), fov: 46, margin: 1.03, maxDist: 30 });
    } else if (sh(188, 250)) {  // 4. Gloss in his golden car, admiring the shine (tracking alongside)
      cam = K.fit([...car('gold'), ...B2(gp, 1.6)], { yaw: lerp(58, 68, u), pitch: 8, fov: 40, margin: 1.02, maxDist: 6 });
    } else if (sh(250, 306)) {  // 5. low on the bare spinning wheels, the shine (insert-ish, tracking)
      const p = TRUCKS[4].g.position; cam = { pos: [p.x - 4.6, 0.7, p.z + 3.2], look: [p.x - 2.2, 0.6, p.z + 1.05], fov: 42 }; dof = { focus: 3.6, cinf: 10 };
    } else if (sh(306, 399)) {  // 6. Gravel the sheepdog in the first truck's window, begging for fetch (glide along the cab)
      cam = K.fit([[t0.x + 1.0, 0.8, t0.z], [t0.x + 4.3, 2.6, t0.z], [dp.x, dp.y + 0.9, dp.z]], { yaw: lerp(40, 55, u), pitch: 8, fov: 40, margin: 1.15, maxDist: 7 });
    } else if (sh(399, 467)) {  // 7. mile one: a tiny tick on the mayor's windshield (follow the pebble back)
      cam = K.fit([...car('mayor'), ...car('gold'), ...B2(MAYOR.root.position, 1.5)], { yaw: lerp(20, 34, u), pitch: 7, fov: 40 * K.punch(f, F.TICK, 0.08, 6), margin: 1.12, maxDist: 9 });
    } else if (sh(467, 530)) {  // 8. mile two: ping ping ping, popcorn (low from the road behind the trucks)
      const p = TRUCKS[4].g.position; cam = ofs({ pos: [p.x - 14, 1.0, p.z + 2.8], look: [p.x - 5, 1.0, p.z], fov: 44 }, shk([F.PING, F.PING + 6, F.PING + 12], 0.025)); dof = { focus: 8, cinf: 5 };
    } else if (sh(530, 603)) {  // 9. mile three: forty trucks firing like slingshots (high wide, slow orbit)
      cam = K.fit([...trk(1), ...trk(4), ...car('limo')], { yaw: lerp(140, 120, u), pitch: lerp(18, 14, u), fov: 46, margin: 1.03, maxDist: 30 });
    } else if (sh(603, 655)) {  // 10. the ice cream truck loses its sprinkles (tracking)
      cam = K.fit([...car('ice'), [CARS.ice.g.position.x, 3.5, CARS.ice.g.position.z]], { yaw: lerp(64, 72, u), pitch: 8, fov: 40, margin: 1.15, maxDist: 8 });
    } else if (sh(655, 714)) {  // 11. the wedding limo gets a sunroof (punch on 'sunroof')
      cam = ofs(K.fit([...car('limo'), [CARS.limo.g.position.x - 3, 0, -1.7], ...B2(GROOM.root.position, 1.7)], { yaw: lerp(55, 45, u), pitch: 14, fov: 42 * K.punch(f, F.SUNROOF, 0.12, 6), margin: 1.12, maxDist: 9 }), shk([F.SUNROOF], 0.04));
    } else if (sh(714, 790)) {  // 12. Gloss's fix: a tarp over every load — still pinging (wide side)
      cam = K.fit([...trk(4), ...car('gold'), ...B2(gp, 1.6)], { yaw: lerp(58, 68, u), pitch: 8, fov: 42, margin: 1.05, maxDist: 10 });
    } else if (sh(790, 837)) {  // 13. "So where were the rocks coming from?" — Gloss puzzled (close reaction)
      cam = K.fit([...B2(gp, 1.5), ...car('gold')], { yaw: lerp(70, 62, u), pitch: 8, fov: 38 * K.push(u, 0.08), margin: 1.05, maxDist: 6 });
    } else if (sh(837, 993)) {  // 14. x-ray tire: the groove grabs a pebble, the spin flicks it back (orbit around the holo tire)
      const g = XR.g.position, a = lerp(-0.25, 0.25, u); cam = { pos: [g.x - 0.7 + Math.sin(a) * 6.6, g.y + 1.0, g.z + Math.cos(a) * 6.6], look: [g.x - 0.5, g.y + 0.8, g.z], fov: 40 }; dof = { focus: 6.6, cinf: 6 };
    } else if (sh(993, 1064)) { // 15. with a flap: thunk, back on the road (same x-ray, closer, punch on thunk)
      const g = XR.g.position; cam = ofs({ pos: [g.x - 0.9, g.y + 1.0, g.z + 5.6 - 0.4 * u], look: [g.x - 0.8, g.y + 0.8, g.z], fov: 40 * K.punch(f, F.THUNK, 0.1, 6) }, shk([F.THUNK], 0.03)); dof = { focus: 4.4, cinf: 8 };
    } else if (sh(1064, 1157)) {// 16. the car show: Gloss's golden car dimpled like a golf ball (full, push in)
      cam = K.fit([...car('gold'), ...B2(gp)], { yaw: lerp(40, 52, u), pitch: 10, fov: 40 * K.push(u, 0.08), margin: 1.12, maxDist: 8 });
    } else if (sh(1157, 1249)) {// 17. he bolts the flaps back on, whispering (full on the rear wheel)
      cam = K.fit([...B2(gp), [t0.x - 3.6, 0, t0.z + 1.1], [t0.x - 1.0, 1.6, t0.z + 1.1]], { yaw: lerp(118, 128, u), pitch: 7, fov: 40, margin: 1.2, maxDist: 6 });
    } else {                    // 18. Gravel fetches on a mountain of gravel — ends on the jump
      { const hp = HEAP.position; cam = ofs({ pos: [hp.x + 2.4, 1.7, hp.z + lerp(9.0, 8.2, u)], look: [hp.x + 1.6, 0.9, hp.z + 1.4], fov: 44 * K.punch(f, TOTAL - 8, 0.12, 6) }, shk([TOTAL - 8], 0.04)); }
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (moving) for (let k = 0; k < 5; k++) { const p = TRUCKS[k].g.position; K.steam(f, [p.x - 2.6, 0.2, p.z], { rate: 3, size: 0.5, rise: 0.15, drift: [-0.2, 0, 0], color: '#c8b8a0', seed: k + 3 }); }
    if (f >= F.SUNROOF && f < F.SUNROOF + 24) { const c = CARS.limo.g.position; K.puff(f, F.SUNROOF, c.x, c.z, 8, 0.4, '#e8e0d0'); }
    if (f >= F.TICK && f < F.TICK + 12) { const c = CARS.mayor.g.position; K.sparks(f, F.TICK, F.TICK + 4, [c.x + 0.9, 1.4, c.z], { dir: [1, 1, 0], rate: 8, speed: 0.5 }); }
    if (f >= F.BOLTED && f < F.BOLTED + 14) K.sparks(f, F.BOLTED, F.BOLTED + 8, [t0.x - 3.35, 0.6, t0.z + 1.05], { dir: [0, 1, 0], rate: 8, speed: 0.6 });
    if (f >= TOTAL - 8) K.puff(f, TOTAL - 8, dp.x, dp.z, 8, 0.4, '#c8b8a0');
    K.leaves(f, cam.look, { count: 30 });
    K.mist(f, 95, 12); K.mist(f, 831, 12); K.mist(f, 1058, 12);
    // ---------- graphics ----------
    K.badge(f, F.FLAPS + 4, '40 TRUCKS · 0 FLAPS', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: 101 });
    K.badge(f, F.THREE, '300 CARS BEHIND', { sx: 0.42, sy: 0.2 }, { icon: 'warn', f1: 188 });
    K.badge(f, F.MILE1, 'MILE 1', { sx: 0.42, sy: 0.18 }, { icon: 'warn', f1: F.MILE2 });
    K.badge(f, F.MILE2, 'MILE 2', { sx: 0.42, sy: 0.18 }, { icon: 'warn', f1: F.MILE3 });
    K.badge(f, F.MILE3, 'MILE 3', { sx: 0.42, sy: 0.18 }, { icon: 'warn', f1: 714 });
    K.badge(f, F.TARP, 'TARP ✓  STILL PINGING', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: 790 });
    K.badge(f, F.GROOVE, 'GROOVE GRABS A PEBBLE', { sx: 0.42, sy: 0.18 }, { icon: 'down', f1: 993 });
    K.badge(f, F.FLAP12, 'FLAP CATCHES IT', { sx: 0.42, sy: 0.18 }, { style: 'stamp', icon: 'check', f1: 1064 });
    K.emote(f, F.TICK, 'q', MAYOR, { dur: 24 });
    K.emote(f, F.FETCH, 'heart', () => [dp.x, dp.y + 0.9, dp.z], { dur: 30 });
    K.emote(f, F.SUNROOF + 2, 'bang', GROOM, { dur: 24 });
    K.emote(f, F.STILL, 'anger', GLOSS, { dur: 26 });
    K.emote(f, F.GOLF, 'sweat', GLOSS, { dur: 28 });
    K.emote(f, F.THOUSAND, 'stars', () => [dp.x, dp.y + 0.9, dp.z], { dur: 30 });
    // ---------- light: golden afternoon -> blue for the x-ray -> sunset at the car show ----------
    const xb = sm(F.XR0 - 6, F.XR0 + 4, f) * (1 - sm(F.XR1 - 6, F.XR1 + 2, f)), late = sm(F.SHOW13 - 20, F.SHOW13, f);
    const L = K.light('golden', { az: lerp(150, 120, late), el: lerp(32, 16, late), exposure: lerp(1.1, 0.8, xb), sat: lerp(0.85, 0.6, xb), ink: 0.5, shadowExt: 40, sun: xb > 0.5 ? '#9ab8ff' : late > 0.5 ? '#ffb070' : '#ffd6a0', skyHor: late > 0.5 ? '#ffb88a' : '#ffe0b0', fogFar: 220 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
