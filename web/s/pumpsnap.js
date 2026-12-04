// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Gas Pump Hoses Snap Off on Purpose" — invented story, engine 5: The Complaint Desk (SCRIPTS.md §000).
// Flash-forward: Pump Four chases Mr. Pinch's car down Main Street with Diesel the cat asleep on top (Pinch is busy with a
// donut). One hour earlier at the Gulp-N-Go complaint window, clerk Marvin ("Consider it welded!") answers Mrs. Oakley's
// snapped hose by chaining every hose on — so Pinch drives off with the nozzle in and the pump follows like a dog on a
// leash. Complaint two: he bolts every pump down with forty bolts — an ice cream truck drives off, the hose stretches like
// bubblegum and slingshots the truck into the car wash. Granny Pearl hands him a little silver ring: it snaps in half on
// purpose and both halves slam shut like a clam. Ending: Pinch forgets the nozzle again — snap — Diesel sleeps on.
// Real why: fuel hoses have a breakaway coupling that parts under a strong pull and seals both ends, so a drive-off doesn't
// rip out the dispenser or spill fuel.
import { TOTAL, LINES, wf } from './pumpsnap_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, MARVIN, PINCH, OAKLEY, PEARL, DIESEL, EXTRAS, PUMP, NOZ, RINGP, RINGC, HA, HB, CHAINS = [], BOLTS = [], CARP, CARO, TRUCK, XR = {}, BRUSHES = [], RING_HAND, HOSEM;
const P4 = [4.5, 0, 0.0];       // Pump Four's spot on the island
const LZ = 1.75;                 // lane beside the island (cars head +x)
const BOOTH = [-9, 0, -3.2];     // complaint window booth
const WASHX = -15;               // car wash entrance x
const H = (x, z) => (TER ? TER.h(x, z) : 0);
const PARK = P4[0] + 1.15;       // car centre x when its fuel door lines up with Pump Four

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { CHASED: W(0, 'chased'), CAT0: W(0, 'cat'), RODE: W(0, 'rode'), FORTY: W(1, 'forty'), SLOSH: W(1, 'sloshed'), BUSY: W(1, 'busy'), DONUT: W(1, 'donut'),
      HOUR: W(2, 'hour'), MARVIN: W(2, 'marvin'), WINDOW: W(2, 'window'), C1: W(3, 'complaint'), OAKLEY: W(3, 'oakley'), DROVE3: W(3, 'drove'), SNAP3: W(3, 'snapped'),
      BROKEN: W(4, 'broken'), CHAINED: W(4, 'chained'), WELD4: W(4, 'welded'), DIESEL: W(5, 'diesel'), NAP: W(5, 'nap'), WARM: W(5, 'warm'), FOUR5: W(5, 'four'),
      DROVE6: W(6, 'drove'), PUMP6: W(6, 'pump'), LEASH: W(6, 'leash'), C2: W(7, 'complaint'), HOME: W(7, 'home'), BOLTED: W(8, 'bolted'), FORTY8: W(8, 'forty'), WELD8: W(8, 'welded'),
      WORSE: W(9, 'worse'), ICE: W(9, 'ice'), DROVE9: W(9, 'drove'), STRETCH: W(10, 'stretched'), BUBBLE: W(10, 'bubblegum'), SLING: W(10, 'slingshot'), WASH: W(10, 'wash'),
      PEARL: W(11, 'pearl'), HANDED: W(11, 'handed'), RING: W(11, 'ring'), SNAPS: W(12, 'snaps'), HALF: W(12, 'half'), SLAM: W(12, 'slam'), CLAM: W(12, 'clam'),
      FORGET: W(13, 'forget'), LOSE: W(13, 'lose'), NOTP: W(13, 'not'), TRUCK13: W(13, 'truck'), SLEPT: W(14, 'slept'), DROVE14: W(14, 'drove'), SNAP14: W(14, 'snap') };
    const hang = (t, w, h, x, y, z, ry, o, P) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), S.textMat(t, o)); p.position.set(x, y, z); p.rotation.y = ry; P.add(p); return p; };
    const glowM = (c, k = 1.3) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) });
    // ================= ground: forecourt + Main Street + grassy verges =================
    TER = N.terrain({ x: 25, w: 150, d: 110, hills: 1.8, colors: ['#3e5230', '#4a5c34', '#5a5236'], keep: [[-22, 82, -15, 15]], seed: 12 });
    const G = K.group();
    const conc = K.mat('grime', '#8a8884', { detail: 0.8, amt: 0.25, grime: 0.6 });
    K.slab(-22, 12, -0.08, 0.01, -12, 7, conc, G, false);
    for (let k = 0; k < 14; k++) { const s = new THREE.Mesh(new THREE.CircleGeometry(0.3 + hash(k) * 0.5, 18), new THREE.MeshStandardMaterial({ color: '#4a4a48', roughness: 0.4, transparent: true, opacity: 0.5 })); s.rotation.x = -Math.PI / 2; s.position.set(-14 + hash(k + 1) * 24, 0.015, -3 + hash(k + 2) * 8); G.add(s); }
    for (let x = -12; x < 11; x += 2.4) K.slab(x, x + 1.4, 0.012, 0.02, 3.6, 3.75, K.paint('#f2c230', { rough: 0.6 }), G, false);
    { const g2 = K.group(G); S.street({ len: 76, width: 7, sidewalk: 4, x0: 50, crossings: [30, 62] }, g2); g2.position.z = 0; }
    // ================= canopy (glowing underside, red fascia with words) =================
    const red = K.paint('#c8302a', { rough: 0.3 }), white = K.paint('#f4efe4', { rough: 0.35 });
    K.rbox(15, 0.6, 7.4, 0.1, white, 0, 4.7, 0.5, G); K.rbox(15.1, 0.42, 7.5, 0.08, red, 0, 4.72, 0.5, G);
    for (const z of [4.27, -3.27]) { hang('GULP-N-GO  ·  OPEN 24 HRS', 7, 0.36, 0, 4.72, z, z > 0 ? 0 : Math.PI, { bg: '#c8302a', fg: '#fff6e0', w: 1024, h: 52, border: false }, G); }
    for (let x = -6; x <= 6; x += 3) for (const z of [-1.8, 2.6]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.5), glowM('#fff4d8', 1.5)); p.rotation.x = Math.PI / 2; p.position.set(x, 4.39, z); p.userData.ndSkip = true; G.add(p); }
    for (const [x, z] of [[-6.6, -2.6], [6.6, -2.6]]) { K.rbox(0.45, 4.4, 0.45, 0.06, white, x, 2.2, z, G); K.rbox(0.5, 0.5, 0.5, 0.06, red, x, 0.25, z, G); }
    // island + three other pumps + bollards + bins + squeegee bucket
    K.rbox(13, 0.22, 1.1, 0.08, K.mat('grime', '#b8b4ac', { detail: 0.5 }), 0, 0.11, 0, G);
    const pumpBody = (P, num, col) => { K.rbox(0.9, 0.18, 0.6, 0.05, K.paint('#2a2a2a'), 0, 0.31, 0, P); K.rbox(0.82, 1.6, 0.52, 0.08, K.paint(col, { rough: 0.22 }), 0, 1.2, 0, P);
      K.rbox(0.86, 0.38, 0.56, 0.08, white, 0, 2.1, 0, P); hang('PUMP ' + num, 0.7, 0.26, 0, 2.1, 0.285, 0, { bg: '#f4efe4', fg: '#c8302a', w: 256, h: 96, border: false }, P);
      K.rbox(0.56, 0.3, 0.02, 0.03, K.paint('#1a2430', { rough: 0.05, metal: 0.3 }), 0, 1.62, 0.265, P); hang('$00.00', 0.48, 0.2, 0, 1.62, 0.28, 0, { bg: '#1a2430', fg: '#7aff9a', w: 200, h: 84, border: false }, P);
      for (let k = 0; k < 3; k++) K.rbox(0.14, 0.08, 0.02, 0.02, K.paint(['#f2c230', '#2a8ac8', '#5aaa42'][k], { rough: 0.3 }), -0.18 + k * 0.18, 1.36, 0.27, P);
      K.rbox(0.82, 0.06, 0.53, 0.02, K.chrome(), 0, 0.95, 0, P); K.rbox(0.82, 0.06, 0.53, 0.02, K.chrome(), 0, 1.86, 0, P);
      K.rbox(0.16, 0.24, 0.12, 0.04, K.chrome(), 0.28, 1.05, 0.3, P); hang('GAS', 0.3, 0.1, -0.15, 1.08, 0.27, 0, { bg: '#f2c230', fg: '#2a1a12', w: 120, h: 40, border: false }, P); };
    [[-4.5, 1, '#2a62c8'], [-1.5, 2, '#3a8a4a'], [1.5, 3, '#e8a030']].forEach(([x, n, c]) => { const P = K.group(G); P.position.set(x, 0, 0); pumpBody(P, n, c);
      const pts = [[0.28, 1.25, 0.34], [0.5, 0.6, 0.45], [0.45, 1.0, 0.36]]; const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 16, 0.03, 6), K.paint('#1a1a1a', { rough: 0.6 })); P.add(tb); });
    for (const x of [-6.9, 6.9]) { const b = S.bollard(G); b.position.set(x, 0, 0); }
    { const b = S.bin(G); b.position.set(-3.0, 0.22, -0.2); const b2 = S.bin(G); b2.position.set(3.0, 0.22, -0.2); }
    { K.cyl(0.18, 0.15, 0.4, K.paint('#2a62c8', { rough: 0.3 }), 0, 0.22, 0.3, G, 14); const sq = K.cyl(0.015, 0.015, 0.9, K.mat('wood', '#a8703a'), 0, 0.3, 0.3, G, 6); sq.rotation.z = 0.25; }
    // price board, air machine, ice chest
    { const b = S.board('REGULAR $3.49|PREMIUM $3.99', 2.2, 1.2, { frame: '#c8302a', bg: '#1a1a1a', fg: '#ffd84a' }, G); b.position.set(10.5, 0, -3.4); b.rotation.y = -0.4; }
    K.rbox(0.6, 1.3, 0.5, 0.06, K.paint('#2a8ac8', { rough: 0.3 }), 9.0, 0.65, -6.0, G); hang('AIR 50¢', 0.5, 0.2, 9.0, 1.1, -5.74, 0, { bg: '#f4efe4', fg: '#2a62c8', w: 160, h: 64, border: false }, G);
    K.rbox(1.4, 0.9, 0.7, 0.06, K.paint('#f4efe4', { rough: 0.3 }), -3.0, 0.45, -6.6, G); hang('ICE', 0.8, 0.3, -3.0, 0.6, -6.24, 0, { bg: '#2a8ac8', fg: '#ffffff', w: 160, h: 60, border: false }, G);
    // the mart behind
    const mart = S.building({ w: 10, d: 6, floors: 1, color: '#e8d8b8', kind: 'plaster', gable: 'flat', shop: 'GULP-N-GO MART', awning: ['#c8302a', '#f4efe4'], shutters: '#2a4a6a', seed: 5 }, G); mart.position.set(1, 0, -7.2);
    { const gl = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.6), glowM('#ffd890', 1.0)); gl.position.set(1, 1.4, -7.15); G.add(gl); }
    // the complaint booth: little hut with a window, sign, awning, bell, NEXT! card
    { const B = K.group(G); B.position.set(...BOOTH); const wl = K.mat('wood', '#8a5a34', { detail: 0.4 });
      K.slab(-1.3, -0.65, 0, 2.8, 0.9, 1.0, wl, B); K.slab(0.65, 1.3, 0, 2.8, 0.9, 1.0, wl, B); K.slab(-0.65, 0.65, 0, 1.05, 0.9, 1.0, wl, B); K.slab(-0.65, 0.65, 2.1, 2.8, 0.9, 1.0, wl, B);
      K.slab(-1.3, -1.2, 0, 2.8, -1.0, 1.0, wl, B); K.slab(1.2, 1.3, 0, 2.8, -1.0, 1.0, wl, B); K.slab(-1.3, 1.3, 0, 2.8, -1.05, -0.95, wl, B); K.slab(-1.45, 1.45, 2.8, 2.95, -1.15, 1.15, K.paint('#c8302a'), B);
      K.slab(-0.75, 0.75, 1.0, 1.06, 0.85, 1.25, K.paint('#f4efe4'), B); hang('COMPLAINTS', 2.4, 0.42, 0, 2.45, 1.02, 0, { bg: '#f2c230', fg: '#c8302a', w: 512, h: 90 }, B);
      hang('NEXT!', 0.5, 0.25, 0.95, 1.7, 1.02, 0, { bg: '#f4efe4', fg: '#2a1a12', w: 128, h: 64 }, B); K.sphere(0.06, K.gold(), -0.5, 1.12, 1.1, B, 1, 0.7, 1);
      for (let k = 0; k < 6; k++) K.rbox(0.42, 0.06, 0.5, 0.02, K.paint(k % 2 ? '#c8302a' : '#f4efe4'), -1.05 + k * 0.42, 2.95, 1.35, B).rotation.x = 0.35;
      hang('WE FIX|EVERYTHING', 0.8, 0.5, 0, 1.6, -0.94, 0, { bg: '#f4ead2', fg: '#2a62c8', w: 200, h: 124 }, B); }
    // the car wash
    { const C = K.group(G); C.position.set(WASHX - 3, 0, LZ); const wl = K.mat('brick', '#5a8ac8', { detail: 0.5 });
      K.slab(-3, 3, 0, 3.6, -2.4, -2.0, wl, C); K.slab(-3, 3, 0, 3.6, 2.0, 2.4, wl, C); K.slab(-3, 3, 3.6, 4.0, -2.4, 2.4, K.paint('#2a62c8'), C); K.slab(-3.2, -3.0, 0, 3.6, -2.4, 2.4, wl, C);
      hang('SUDZ CAR WASH', 4.2, 0.6, 2.9, 3.2, 0, Math.PI / 2, { bg: '#2a62c8', fg: '#ffffff', w: 700, h: 100 }, C);
      for (const z of [-1.4, 1.4]) { const br = K.group(C); br.position.set(1.0, 0, z); for (let k = 0; k < 14; k++) { const b = K.cyl(0.42, 0.42, 0.2, K.toon({ color: k % 2 ? '#2a8ac8' : '#f2c230', kind: 'fabric' }), 0, k * 0.22, 0, br, 14); void b; } BRUSHES.push(br); } }
    // ================= Main Street: shops, lamps, trees, parked cars =================
    const shops = [['DINER', '#d88a6a'], ['BAKERY', '#e8c88a'], ['TOYS', '#e8b07a'], ['BARBER', '#a8c0d0'], ['BOOKS', '#c8a8d8'], ['HATS', '#c8b8a0'], ['FLOWERS', '#b8c8a0'], ['BANK', '#e8d8b8']];
    shops.forEach(([nm, c], k) => { const side = k % 2 ? 1 : -1, x = 22 + Math.floor(k / 2) * 12 + (side > 0 ? 6 : 0); const b = S.building({ w: 9, d: 7, floors: 2 + (k % 2), color: c, gable: ['step', 'flat', 'bell', 'pitched'][k % 4], shop: nm, shutters: '#2a4a6a', flowers: true, awning: [['#c0392b', '#2a6a3a', '#2a62c8', '#f08a24'][k % 4], '#f4efe4'], seed: k + 70 }, G);
      b.position.set(x, 0, side * 7.6); b.rotation.y = side > 0 ? Math.PI : 0; const gl = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.6), glowM('#ffd890', 0.95)); gl.position.set(x, 1.4, side * 7.66); gl.rotation.y = side > 0 ? Math.PI : 0; G.add(gl); });
    for (let x = 18; x < 80; x += 10) for (const z of [-4.2, 4.2]) { const l = S.streetLamp(G, true); l.position.set(x + (z > 0 ? 5 : 0), 0, z); if (z > 0) l.rotation.y = Math.PI; }
    for (const [x, z] of [[16, -5.6], [40, 5.6], [64, -5.6], [14, 9], [-18, -8], [12, -10]]) { const t = S.tree({ h: 4.4, seed: x + 3, colors: ['#3a6a2a', '#4a7a30', '#2f5a26'] }, G); t.position.set(x, 0, z); }
    for (const [x, c] of [[72, '#2a9ab8'], [78, '#7a4a9a']]) { const c2 = S.car({ kind: 'hatch', color: c, seed: x }); c2.g.position.set(x, 0, -2.4); }
    S.bake(G);
    N.scatter({ x0: -40, x1: 90, z0: -45, z1: 45, h: H, kinds: { grass: 14000, grass2: 6000, flower: 500, pebble: 900, twig: 260, leaf: 600, fern: 120, mushroom: 40, stone: 80 }, avoid: [[-23, 13, -13, 8], [12, 84, -11.6, 11.6]], clump: true, seed: 13 });
    for (let i = 0; i < 12; i++) { const x = -30 + hash(i + 3) * 110, z = (i % 2 ? 1 : -1) * (16 + hash(i) * 14); N.bush({ x, y: H(x, z), z, size: 1 + hash(i + 1) * 0.6, seed: i + 30 }); }
    for (let i = 0; i < 14; i++) { const x = -30 + hash(i + 13) * 110, z = (i % 2 ? 1 : -1) * (18 + hash(i + 5) * 16); const t = S.tree({ h: 4 + hash(i) * 2, seed: i + 90, colors: ['#2f5a26', '#3a6a2a', '#26482a'] }); t.position.set(x, H(x, z), z); }
    N.mountains({ radius: 110, count: 12, h: 22, arc: [Math.PI * 0.55, Math.PI * 1.45], seed: 4 });
    // ================= hero prop: Pump Four (glossy red) + its hose, ring, nozzle, chains, bolts =================
    PUMP = K.group(sc); pumpBody(PUMP, 4, '#d0302a'); PUMP.traverse((m) => { if (m.isMesh) m.castShadow = true; });
    for (let k = 0; k < 5; k++) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.016, 6, 12), K.chrome()); l.position.set(0.28 + k * 0.0, 1.25 - k * 0.09, 0.32); l.rotation.y = k % 2 ? Math.PI / 2 : 0; PUMP.add(l); CHAINS.push(l); }
    { const lock = K.rbox(0.1, 0.12, 0.05, 0.02, K.gold(), 0.28, 0.78, 0.34, PUMP); CHAINS.push(lock); }
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; const b = K.cyl(0.045, 0.045, 0.06, K.chrome(), Math.cos(a) * 0.55, 0.22, Math.sin(a) * 0.4, sc, 6); BOLTS.push(b); }
    HOSEM = K.paint('#1a1a1a', { rough: 0.55 });
    HA = new THREE.Mesh(new THREE.BufferGeometry(), HOSEM); HB = new THREE.Mesh(new THREE.BufferGeometry(), HOSEM); HA.castShadow = HB.castShadow = true; sc.add(HA); sc.add(HB);
    NOZ = K.group(sc); { const ch = K.chrome(); K.rbox(0.08, 0.2, 0.06, 0.03, K.paint('#1a1a1a'), 0, 0, 0, NOZ); K.rbox(0.22, 0.06, 0.06, 0.02, ch, 0.12, 0.08, 0, NOZ); const sp = K.cyl(0.018, 0.018, 0.22, ch, 0, 0, 0, NOZ, 8); sp.rotation.z = Math.PI / 2; sp.position.set(0.3, 0.09, 0); K.rbox(0.12, 0.03, 0.05, 0.01, K.paint('#f2c230'), 0.04, -0.06, 0, NOZ); }
    RINGP = K.group(sc); RINGC = K.group(sc); for (const R of [RINGP, RINGC]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.09, 18), K.chrome()); r.rotation.z = Math.PI / 2; R.add(r); const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 8, 18), K.gold()); r2.rotation.y = Math.PI / 2; R.add(r2); }
    RING_HAND = K.group(sc); { const r = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.03, 12, 28), K.chrome()); RING_HAND.add(r); }
    // ================= cars: Mr. Pinch (red hatch), Mrs. Oakley (blue), the ice cream truck (pink van with a cone) =================
    CARP = S.car({ kind: 'hatch', color: '#d84a2a', seed: 3, plate: 'PINCH 1' }); { const hide = []; CARP.g.updateMatrixWorld(true); CARP.g.traverse((m) => { if (m.isMesh) { const b = new THREE.Box3().setFromObject(m); if ((b.min.y + b.max.y) / 2 > 1.15) hide.push(m); } }); hide.forEach((m) => { m.visible = false; }); } CARO = S.car({ kind: 'hatch', color: '#2a62c8', seed: 7, plate: 'OAKLEY' });
    TRUCK = S.car({ kind: 'van', color: '#f4c8d8', seed: 9, plate: 'SCOOP' });
    { const cone = K.cyl(0.0, 0.32, 0.9, K.mat('wood', '#e0a85a', { detail: 0.1 }), 0, 0, 0, TRUCK.g, 14); cone.rotation.x = Math.PI; cone.position.set(0, 3.0, 0); K.sphere(0.36, K.paint('#f08aa8', { rough: 0.5 }), 0, 3.05, 0, TRUCK.g); K.sphere(0.1, K.paint('#c0392b'), 0.05, 3.45, 0, TRUCK.g);
      for (const z of [-0.9, 0.9]) hang('SCOOPS', 1.8, 0.4, -0.2, 1.4, z * 1.01, z > 0 ? 0 : Math.PI, { bg: '#f4c8d8', fg: '#c0392b', w: 400, h: 90, border: false }, TRUCK.g); }
    // ================= x-ray: the breakaway ring snaps and both halves slam shut like a clam =================
    XR.g = K.group(sc); XR.g.position.set(0, 0, 70); XR.g.scale.setScalar(0.5);
    { const bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.MeshBasicMaterial({ color: '#081226', fog: false })); bg.position.set(0, 2, -6); bg.userData.ndSkip = true; XR.g.add(bg); const gr = new THREE.GridHelper(20, 40, '#1e4a7a', '#12304e'); XR.g.add(gr); }
    const holoM = K.holo('#7ae8ff');
    XR.L = K.group(XR.g); XR.R = K.group(XR.g);
    for (const [P, s] of [[XR.L, -1], [XR.R, 1]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.6, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#7ae8ff', transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })); p.rotation.z = Math.PI / 2; p.position.set(s * 0.85, 0, 0); p.userData.ndSkip = true; P.add(p);
      const fuel = K.cyl(0.18, 0.18, 1.5, new THREE.MeshBasicMaterial({ color: '#ffc840' }), 0, 0, 0, P, 18); fuel.rotation.z = Math.PI / 2; fuel.position.set(s * 0.85, 0, 0);
      const v = K.group(P); v.position.set(s * 0.06, 0, 0); const disc = K.cyl(0.25, 0.25, 0.06, new THREE.MeshBasicMaterial({ color: '#ff4a3a' }), 0, 0, 0, v, 24); disc.rotation.z = Math.PI / 2; P.userData.valve = v; }
    XR.L.position.set(0, 1.4, 0); XR.R.position.set(0, 1.4, 0);
    // lamps (4): under the canopy x2, the booth, the car wash
    K.lamp(-2, 4.1, 1.0, { color: '#fff0d0', intensity: 12, distance: 13, glowS: 0.5 });
    K.lamp(4.5, 4.1, 1.0, { color: '#fff0d0', intensity: 12, distance: 13, glowS: 0.5 });
    K.lamp(BOOTH[0], 2.4, BOOTH[2] + 0.2, { color: '#ffc070', intensity: 8, distance: 7, glowS: 0.5 });
    K.lamp(WASHX - 1, 3.0, LZ + 1.5, { color: '#a8d0ff', intensity: 7, distance: 9, glowS: 0.5 });
    // ================= cast =================
    MARVIN = K.stick({ jacket: '#c8302a', pants: '#2a2a30', hat: 'cap', cap: '#c8302a', vest: '#f2c230', bowtie: '#1a1a1a', badge: true, belt: '#2a1a12', hairStyle: 'short', hair: '#3a2a1e' }, { key: 'marvin' });
    PINCH = K.stick({ jacket: '#3a7a4a', pants: '#3a2a1e', glasses: true, moustache: '#5a3a22', tie: '#f2c230', hairStyle: 'spiky', hair: '#8a5a34', collar: '#ffffff' }, { key: 'pinch' });
    OAKLEY = K.stick({ jacket: '#7a4a9a', pants: '#2c3e5a', hairStyle: 'bun', hair: '#c8c0b8', scarf: '#f08a24', glasses: '#2a2a2a', belt: '#3a2418', collar: '#ffffff' }, { key: 'oakley' });
    PEARL = K.stick({ jacket: '#5a8ac8', pants: '#5a4a3a', build: 'stout', hairStyle: 'curly', hair: '#e8e4dc', glasses: true, apron: '#f4efe4', scarf: '#c0392b' }, { key: 'pearl' });
    DIESEL = K.animal('cat', { name: 'diesel', color: '#e8902a', scale: 1.2 });
    EXTRAS = S.extras(7, { x0: 16, len: 56, z: -5.2, spread: 0.6, seed: 31 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s), V3 = (x, y, z) => new THREE.Vector3(x, y, z);
    // ---------- cars ----------
    const drive = (t0, a = 0.012) => (f < t0 ? 0 : a * (f - t0) * (f - t0) * 0.5 + 0.02 * (f - t0));
    // Pinch: flash-forward on Main Street (0..188), event 2 (598..720), complaint two parked by the booth (720..783), event 4 (1354..)
    let px = -100, pyaw = 0;
    if (f < 188) px = 22 + f * 0.2;
    else if (f >= 598 && f < 724) px = PARK + Math.min(drive(F.DROVE6, 0.003), 30);
    else if (f >= 1354) px = PARK + Math.min(drive(F.DROVE14, 0.01), 30);
    CARP.g.position.set(px, 0, LZ); CARP.g.rotation.y = pyaw; CARP.g.visible = px > -50; CARP.wheels.forEach((w) => { w.rotation.z = -px * 2.6; });
    let ox = -100; if (f >= 278 && f < 392) ox = PARK + Math.min(drive(F.DROVE3, 0.01), 30);
    CARO.g.position.set(ox, 0, LZ); CARO.g.visible = ox > -50; CARO.wheels.forEach((w) => { w.rotation.z = -ox * 2.6; });
    // ice cream truck: parked 898.., drives off, stretches to the bubblegum peak, slingshots back into the car wash
    let tx = -100; const tMax = PARK + 8.5;
    if (f >= 898 && f < 1172) { if (f < F.DROVE9) tx = PARK; else if (f < F.SLING) tx = PARK + (tMax - PARK) * e3((f - F.DROVE9) / (F.SLING - F.DROVE9)) + Math.sin(f * 0.8) * 0.05 * sm(F.BUBBLE - 10, F.SLING, f); else tx = lerp(tMax, WASHX + 0.8, e3((f - F.SLING) / Math.max(6, F.WASH - F.SLING))); }
    TRUCK.g.position.set(tx, 0, LZ); TRUCK.g.visible = tx > -50; TRUCK.wheels.forEach((w) => { w.rotation.z = -tx * 2.6; });
    BRUSHES.forEach((b, k) => { b.rotation.y = f * 0.25 * (k ? 1 : -1); });
    // ---------- Pump Four: where it stands ----------
    let pp = [...P4], tilt = 0, roll = 0;
    if (f < 188) { pp = [px - 4.4, Math.abs(Math.sin(f * 0.45)) * 0.22, LZ - 0.2]; tilt = -0.25 + Math.sin(f * 0.45) * 0.12; roll = Math.sin(f * 0.3) * 0.1; }
    else if (f >= F.PUMP6 - 2 && f < 724) { const u = sm(F.PUMP6 - 2, F.PUMP6 + 8, f); const fx = Math.max(P4[0], px - 4.4); pp = [lerp(P4[0], fx, u), Math.abs(Math.sin(f * 0.45)) * 0.22 * u + (u < 1 ? Math.sin(Math.PI * u) * 0.5 : 0), lerp(P4[2], LZ - 0.2, u)]; tilt = (-0.25 + Math.sin(f * 0.45) * 0.12) * u; roll = Math.sin(f * 0.3) * 0.1 * u; }
    else if (f >= 724 && f < 783) { pp = [BOOTH[0] + 2.0, 0, BOOTH[2] + 2.2]; tilt = 0.12; roll = -0.08; }
    PUMP.position.set(pp[0], pp[1], pp[2]); PUMP.rotation.set(roll, 0, tilt); PUMP.updateMatrixWorld(true);
    const bolted = f >= F.BOLTED - 6 && f < 1500; BOLTS.forEach((b, k) => { const on = bolted && f >= F.BOLTED - 6 + k * 3; b.visible = on && (f < 724 || f >= 783); b.position.set(P4[0] + Math.cos(k / 10 * 6.28) * 0.52, 0.22 + (on ? 0 : 0.3) - sm(F.BOLTED - 6 + k * 3, F.BOLTED + k * 3, f) * 0, P4[2] + Math.sin(k / 10 * 6.28) * 0.36); });
    const chained = f >= F.CHAINED - 4 && f < F.RING + 20; CHAINS.forEach((c, k) => { c.visible = chained && f >= F.CHAINED - 4 + k * 2; });
    // ---------- the hose: outlet -> ring -> nozzle ----------
    const outlet = PUMP.localToWorld(V3(0.28, 1.25, 0.34)), holster = PUMP.localToWorld(V3(0.36, 1.02, 0.4));
    const door = (car) => V3(car.g.position.x - 1.15, 0.82, LZ - 0.92);
    // which car is plugged in, and is the hose snapped?
    let plug = null, snapped = false, stretch = 0;
    if (f < 188) plug = CARP; else if (f >= 278 && f < 392) { plug = CARO; snapped = f >= F.SNAP3 - 1; } else if (f >= 598 && f < 724) plug = CARP;
    else if (f >= 898 && f < F.SLING + 2) { plug = TRUCK; stretch = sm(F.DROVE9, F.SLING, f); } else if (f >= 1354) { plug = CARP; snapped = f >= F.SNAP14 - 1; }
    const tube = (m, pts, r) => { m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, r, 8, false); };
    let nozP = holster, ringP;
    if (plug) nozP = door(plug);
    const dvec = nozP.clone().sub(outlet), dist = dvec.length();
    const ringOnHose = outlet.clone().add(dvec.clone().multiplyScalar(Math.min(0.6, 0.6 / Math.max(dist, 0.6))));
    if (!snapped) {
      ringP = plug ? ringOnHose : outlet.clone().add(V3(0.1, -0.35, 0.1));
      const sag = Math.max(0, 3.4 - dist) * 0.25 + 0.1, mid = outlet.clone().lerp(nozP, 0.5).add(V3(0, -sag, 0));
      tube(HA, [outlet, outlet.clone().lerp(ringP, 0.5).add(V3(0, -0.05, 0)), ringP], 0.035);
      tube(HB, [ringP, mid.clone().lerp(ringP, 0.3), mid, nozP], 0.035 * (1 - stretch * 0.7));
      RINGP.position.copy(ringP); RINGC.position.copy(ringP).add(V3(0.08, 0, 0)); RINGP.visible = RINGC.visible = f >= F.RING + 20 || f < 188 ? true : false;
    } else {
      const hangP = outlet.clone().add(V3(0.05, -0.75, 0.15)); tube(HA, [outlet, outlet.clone().add(V3(0.08, -0.4, 0.12)), hangP], 0.035);
      const tail = nozP.clone().add(V3(-1.0, -0.55, 0.1)); tube(HB, [nozP, nozP.clone().add(V3(-0.5, -0.4, 0.05)), tail], 0.035);
      RINGP.position.copy(hangP); RINGC.position.copy(tail); RINGP.visible = RINGC.visible = true;
    }
    NOZ.position.copy(nozP); NOZ.rotation.set(0, plug ? Math.PI / 2 : 0, plug ? -0.5 : 0.3);
    // ---------- Diesel the cat ----------
    { const top = PUMP.localToWorld(V3(0, 2.32, 0)); let x = top.x, y = top.y, z = top.z, mode = 'sleep', yaw = 0.4, expr = 'sleepy';
      if (f >= 188 && f < F.WARM - 4) { const u = sm(F.DIESEL - 30, F.WARM - 6, f); x = lerp(7.5, P4[0] + 0.3, u); z = lerp(2.8, 0.6, u); y = 0; mode = u > 0 && u < 1 ? 'walk' : 'sit'; yaw = -1.9; expr = 'happy'; if (f < F.DIESEL - 30) { x = -6.6; z = 4.4; mode = 'sit'; yaw = 0.6; } }
      else if (f >= F.WARM - 4 && f < F.NAP + 30 && f < F.FOUR5 + 10) { const u = sm(F.WARM - 4, F.WARM + 8, f); x = lerp(P4[0] + 0.3, top.x, u); y = lerp(0, top.y, u) + Math.sin(Math.PI * u) * 0.5; z = lerp(0.6, top.z, u); mode = u < 1 ? 'jump' : 'sit'; expr = 'happy'; }
      DIESEL.set(f, { mode, x, y, z, yaw, expr, speed: 0.8 }); DIESEL.root.rotation.z = (f < 188 || (f >= F.PUMP6 && f < 724)) ? tilt * 0.8 : 0; }
    // ---------- people ----------
    const inCar = (R, car, A) => { const p = car.g.position; R.set(A, { x: p.x + 0.15, y: 0.3, z: LZ - 0.33, yaw: Math.PI / 2, seat: 0.42 }); R.root.visible = car.g.visible; };
    // Pinch
    { const A = (k) => T.act(f, k, { seed: 5, blink: blink(5) });
      if (f < 188) inCar(PINCH, CARP, A([[0, 'sit', { expr: 'smile', R: [0.4, 0.35, 'donut'] }], [F.BUSY, 'eat', { expr: 'lick', item: 'donut' }], [F.DONUT, 'sit', { expr: 'grin', R: [0.4, 0.1, 'donut'] }]]));
      else if (f >= 598 && f < 724) inCar(PINCH, CARP, A([[598, 'sit', { expr: 'whistle', R: [0.4, 0.35, 'donut'] }], [F.LEASH, 'sit', { expr: 'neutral', R: [0.4, 0.2, 'donut'] }]]));
      else if (f >= 724 && f < 783) { PINCH.set(A([[724, 'point', { expr: 'yell', talk: true }], [F.HOME - 4, 'angry', { expr: 'angry', talk: true }]]), { x: BOOTH[0] + 0.7, z: BOOTH[2] + 1.9, yaw: -2.6 }); PINCH.root.visible = true; }
      else if (f >= 1354) inCar(PINCH, CARP, A([[1354, 'sit', { expr: 'whistle', R: [0.4, 0.35, 'donut'] }], [F.SNAP14, 'sit', { expr: 'shock', R: [0.4, 0.35, 'donut'] }]]));
      else PINCH.root.visible = false; }
    // Oakley
    { const A = (k) => T.act(f, k, { seed: 8, blink: blink(8) });
      if (f >= 278 && f < 392) inCar(OAKLEY, CARO, A([[278, 'sit', { expr: 'smile' }], [F.SNAP3, 'sit', { expr: 'shock' }]]));
      else if (f >= 392 && f < 440) { OAKLEY.set(A([[392, 'angry', { expr: 'yell', talk: true, R: [0.5, 0.2, 'open'] }], [F.BROKEN - 3, 'show', { expr: 'angry', talk: true }]]), { x: BOOTH[0] + 0.2, z: BOOTH[2] + 1.9, yaw: Math.PI - 0.3 }); OAKLEY.root.visible = true; }
      else OAKLEY.root.visible = false; }
    // Marvin
    { let x = BOOTH[0], z = BOOTH[2] + 0.2, yaw = 0, k, vis = true;
      if (f < 188) vis = false;
      else if (f < 278) k = [[188, 'idle', { expr: 'smile' }], [F.MARVIN - 3, 'wave', { expr: 'grin' }], [F.WINDOW, 'hips', { expr: 'proud' }]];
      else if (f < 440) k = [[278, 'idle', { expr: 'neutral' }], [F.SNAP3, 'shock', { expr: 'shock' }], [392, 'idle', { expr: 'nervous' }], [F.BROKEN, 'shrug', { expr: 'nervous' }]];
      else if (f < 724) { x = P4[0] - 1.0; z = 1.1; yaw = 0.9; k = [[440, 'hammer', { expr: 'stern' }], [F.CHAINED, 'reach', { expr: 'grin', R: [0.6, 0.3, 'open'] }], [F.WELD4 - 4, 'cheer', { expr: 'proud', talk: true }], [F.DROVE6, 'shock', { expr: 'shock' }], [F.LEASH, 'panic', { expr: 'scared' }]]; if (f >= 598) { x = P4[0] - 2.0; z = -1.2; yaw = 0.6; } }
      else if (f < 783) k = [[724, 'idle', { expr: 'nervous' }], [F.HOME, 'facepalm', { expr: 'pained' }]];
      else if (f < 1092) { x = P4[0] - 1.2; z = 0.9; yaw = 0.8; k = [[783, 'hammer', { expr: 'stern' }], [F.FORTY8, 'hammer', { expr: 'grin' }], [F.WELD8 - 4, 'cheer', { expr: 'proud', talk: true }], [898, 'idle', { expr: 'smug' }], [F.STRETCH - 3, 'shock', { expr: 'shock' }], [F.SLING, 'panic', { expr: 'scared' }]]; if (f >= 898) { x = P4[0] - 2.2; z = -1.3; } }
      else if (f < 1354) { x = 2.6; z = 1.2; yaw = -1.1; k = [[1092, 'idle', { expr: 'dazed' }], [F.HANDED, 'reach', { expr: 'confused', R: [0.5, 0.35, 'open'] }], [F.RING + 6, 'idea', { expr: 'excited' }], [F.FORGET, 'hammer', { expr: 'grin' }], [F.NOTP, 'cheer', { expr: 'proud' }]]; }
      else { x = P4[0] - 2.2; z = -1.2; yaw = 0.7; k = [[1354, 'idle', { expr: 'neutral' }], [F.DROVE14, 'shock', { expr: 'nervous' }], [F.SNAP14, 'celebrate', { expr: 'laugh' }]]; }
      if (vis) MARVIN.set(T.act(f, k, { seed: 2, blink: blink(2) }), { x, z, yaw }); MARVIN.root.visible = vis; }
    // Granny Pearl walks in and hands him the ring
    { const vis = f >= 1092 && f < 1354; PEARL.root.visible = vis;
      if (vis) { const u = sm(1092, F.HANDED - 6, f); const x = lerp(-1.6, 1.6, u), z = lerp(3.4, 2.0, u); PEARL.set(T.act(f, [[1092, u < 1 ? 'walk' : 'idle', { expr: 'deadpan' }], [F.HANDED - 6, 'reach', { expr: 'smug', R: [0.55, 0.3, 'open'] }], [F.SNAPS, 'hips', { expr: 'smug' }]], { seed: 9, blink: blink(9), phase: (f / 30 * 1.6) % 1 }), { x, z, yaw: 0.9 + (u >= 1 ? 0.6 : 0) }); }
      const hp = (vis && f < F.RING + 6 ? PEARL : MARVIN).hands.R.getWorldPosition(V3(0, 0, 0)); RING_HAND.visible = vis && f >= F.HANDED - 6 && f < 1172; RING_HAND.position.copy(hp).add(V3(0, 0.08, 0)); RING_HAND.rotation.set(0.3, f * 0.05, 0); }
    K.set.extrasFrame(f, EXTRAS, K.T);
    // ---------- x-ray clam ----------
    { const xr = f >= 1172 && f < 1273; XR.g.visible = xr; const sp = sm(F.SNAPS - 2, F.HALF + 4, f) * 0.7; XR.L.position.x = -sp; XR.R.position.x = sp;
      const sh = sm(F.SLAM - 4, F.SLAM + 2, f); XR.L.userData.valve.rotation.y = (1 - sh) * 1.4; XR.R.userData.valve.rotation.y = -(1 - sh) * 1.4; }
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y, p.z], [p.x, p.y + h, p.z]]; };
    const pumpPts = [[PUMP.position.x - 0.5, 0, PUMP.position.z], [PUMP.position.x + 0.5, 2.6, PUMP.position.z]];
    const carPts = (c) => [[c.g.position.x - 2, 0, LZ - 1], [c.g.position.x + 2, 1.6, LZ + 1]];
    if (sh(0, 46)) {            // 1. hook: Pump Four bouncing behind Pinch's car down Main Street, Diesel asleep on top (tracking 3/4)
      const c = CARP.g.position; cam = { pos: [c.x + 4.5 - u * 0.5, 1.7, -2.6], look: [c.x - 2.2, 0.9, LZ - 0.2], fov: 44 }; dof = { focus: 6, cinf: 5 };
    } else if (sh(46, 88)) {    // 2. telephoto head-on: the car comes at us, the pump hops behind it
      const c = CARP.g.position; cam = { pos: [c.x + 13, 1.4, LZ + 0.6], look: [c.x - 2.2, 1.1, LZ - 0.1], fov: 24 }; dof = { focus: 14, cinf: 4 };
    } else if (sh(88, 136)) {   // 3. Mr. Pinch busy with a donut (through the side window, tracking)
      const c = CARP.g.position; cam = { pos: [c.x + 3.0, 1.55, LZ - 0.6], look: [c.x + 0.1, 1.15, LZ - 0.33], fov: 40 }; dof = { focus: 3.0, cinf: 9 };
    } else if (sh(136, 188)) {  // 4. forty gallons sloshing, Diesel snoring on top (tracking low behind)
      const q = PUMP.position; cam = { pos: [q.x - 3.4, 1.5, LZ + 2.6], look: [q.x + 0.6, 1.4, LZ - 0.2], fov: 42 }; dof = { focus: 4.5, cinf: 7 };
    } else if (sh(188, 236)) {  // 5. ONE HOUR EARLIER: the Gulp-N-Go at night (wide crane down)
      cam = K.fit([[-11, 0, -4], [8, 0, 3], [0, 5.2, 0.5], [BOOTH[0], 3, BOOTH[2]]], { yaw: lerp(70, 80, e3(u)), pitch: lerp(22, 12, e3(u)), fov: 46, margin: 1.02, maxDist: 20 });
    } else if (sh(236, 278)) {  // 6. Marvin at his complaint window (full, push)
      cam = K.fit([[BOOTH[0] - 1.4, 0, BOOTH[2] + 1], [BOOTH[0] + 1.4, 3.0, BOOTH[2] + 1]], { yaw: lerp(84, 92, u), pitch: 6, fov: 40 * K.push(u, 0.06), margin: 1.1, maxDist: 7 });
    } else if (sh(278, 336)) {  // 7. complaint one: Mrs. Oakley fills up (wide island)
      cam = K.fit([...pumpPts, ...carPts(CARO), ...P(MARVIN)], { yaw: lerp(64, 72, u), pitch: 12, fov: 44, margin: 1.05, maxDist: 16 });
    } else if (sh(336, 392)) {  // 8. she drives off — the hose snaps right off (follow the car, shake on the snap)
      const c = CARO.g.position; cam = ofs(K.fit([...pumpPts, [Math.min(c.x, P4[0] + 7), 0, LZ], [Math.min(c.x, P4[0] + 7), 1.6, LZ + 1]], { yaw: lerp(110, 100, u), pitch: 8, fov: 40, margin: 1.15, maxDist: 10 }), shk(F.SNAP3, 0.04));
    } else if (sh(392, 440)) {  // 9. "Your hoses are broken!" (Oakley at the window, Marvin nervous)
      cam = K.fit([...P(OAKLEY), [BOOTH[0], 2.6, BOOTH[2] + 0.9]], { yaw: lerp(58, 66, u), pitch: 6, fov: 40, margin: 1.25, maxDist: 6 });
    } else if (sh(440, 480)) {  // 10. Marvin chains every hose on (full on him at Pump Four)
      cam = K.fit([...P(MARVIN), ...pumpPts], { yaw: lerp(96, 86, u), pitch: 8, fov: 40, margin: 1.2, maxDist: 6 });
    } else if (sh(480, 518)) {  // 11. "Consider it welded!" (medium, low)
      const m = MARVIN.root.position; cam = K.fit([[m.x, 0.6, m.z], [m.x, 2.1, m.z], [P4[0], 1.4, 0.3]], { yaw: lerp(50, 44, u), pitch: -2, fov: 38, margin: 1.2, maxDist: 4 }); dof = { focus: 3, cinf: 9 };
    } else if (sh(518, 560)) {  // 12. Diesel wants a nap on warm Pump Four (follow the cat)
      const d = DIESEL.root.position; cam = K.fit([[d.x - 0.6, 0, d.z], [d.x + 0.6, 0.8, d.z], ...pumpPts], { yaw: lerp(70, 80, u), pitch: 10, fov: 40, margin: 1.25, maxDist: 6 });
    } else if (sh(560, 598)) {  // 13. he curls up on top: zzz (medium, crane)
      cam = K.fit([[P4[0] - 0.6, 1.0, 0], [P4[0] + 0.6, 2.7, 0]], { yaw: lerp(80, 66, u), pitch: lerp(14, 22, u), fov: 40, margin: 1.4, maxDist: 4 }); dof = { focus: 3, cinf: 9 };
    } else if (sh(598, 648)) {  // 14. Mr. Pinch drives off, nozzle in (wide)
      cam = K.fit([...pumpPts, ...carPts(CARP), ...P(MARVIN)], { yaw: lerp(60, 66, u), pitch: 12, fov: 44, margin: 1.05, maxDist: 16 });
    } else if (sh(648, 690)) {  // 15. the pump rips out (shake, punch)
      cam = ofs(K.fit([[P4[0] - 1, 0, 0], [P4[0] + 4, 2.6, LZ], ...pumpPts], { yaw: lerp(92, 86, u), pitch: 8, fov: 42 * K.punch(f, F.PUMP6, 0.14, 6), margin: 1.15, maxDist: 10 }), shk(F.PUMP6, 0.05));
    } else if (sh(690, 724)) {  // 16. like a dog on a leash (tracking out of the station)
      const q = PUMP.position; cam = { pos: [q.x - 2.0, 1.8, LZ + 5.2], look: [q.x + 2.2, 1.0, LZ], fov: 44 }; dof = { focus: 6, cinf: 5 };
    } else if (sh(724, 783)) {  // 17. complaint two: "A gas pump followed me home!" (Pinch at the window, the pump behind him)
      cam = K.fit([...P(PINCH), ...pumpPts, [BOOTH[0], 2.8, BOOTH[2] + 1]], { yaw: lerp(70, 62, u), pitch: 6, fov: 40, margin: 1.15, maxDist: 7 });
    } else if (sh(783, 832)) {  // 18. Marvin bolts every pump down (full, sparks)
      cam = K.fit([...P(MARVIN), ...pumpPts], { yaw: lerp(40, 52, u), pitch: 14, fov: 40, margin: 1.2, maxDist: 6 });
    } else if (sh(832, 866)) {  // 19. insert: forty bolts round the base (top-down-ish)
      cam = { pos: [P4[0] + 0.3, 1.9, P4[2] + 1.6 - 0.2 * u], look: [P4[0], 0.25, P4[2]], fov: 40 }; dof = { focus: 2.2, cinf: 14 };
    } else if (sh(866, 898)) {  // 20. "Consider it welded!" again (medium, other side)
      const m = MARVIN.root.position; cam = K.fit([[m.x, 0, m.z], [m.x, 2.1, m.z], ...pumpPts], { yaw: lerp(110, 118, u), pitch: 4, fov: 38, margin: 1.25, maxDist: 5 });
    } else if (sh(898, 948)) {  // 21. it gets worse: the ice cream truck at Pump Four (wide)
      cam = K.fit([...pumpPts, ...carPts(TRUCK), [TRUCK.g.position.x, 3.5, LZ]], { yaw: lerp(70, 76, u), pitch: 10, fov: 44, margin: 1.05, maxDist: 16 });
    } else if (sh(948, F.SLING)) { // 22. it drives off; the hose stretches like bubblegum (long side view following the truck)
      const tx = TRUCK.g.position.x; cam = K.fit([...pumpPts, [tx + 2, 0, LZ], [tx + 2, 3.5, LZ]], { yaw: lerp(92, 86, u), pitch: 10, fov: 44, margin: 1.04, maxDist: 16 });
    } else if (sh(F.SLING, 1092)) {// 23. slingshot into the car wash (hard cut, shake + punch)
      cam = ofs(K.fit([[WASHX - 5, 0, LZ - 2.4], [WASHX + 3, 4.2, LZ + 2.4]], { yaw: lerp(40, 46, u), pitch: 10, fov: 44 * K.punch(f, F.WASH, 0.16, 6), margin: 1.08, maxDist: 12 }), shk(F.WASH, 0.05));
    } else if (sh(1092, 1136)) {// 24. Granny Pearl hands Marvin a little silver ring (full two-shot)
      cam = K.fit([...P(PEARL, 1.8), ...P(MARVIN)], { yaw: lerp(96, 88, u), pitch: 6, fov: 40, margin: 1.25, maxDist: 6 });
    } else if (sh(1136, 1172)) {// 25. insert: the ring
      const r = RING_HAND.position; cam = { pos: [r.x + lerp(1.0, 0.85, u), r.y + 0.15, r.z + 0.35], look: [r.x, r.y, r.z], fov: 40 }; dof = { focus: 1.0, cinf: 18 };
    } else if (sh(1172, 1222)) {// 26. x-ray: it snaps in half on purpose (orbit)
      const g = XR.g.position, a = lerp(-0.7, -0.45, u); cam = { pos: [g.x + Math.sin(a) * 5.2, 0.9, g.z + Math.cos(a) * 5.2], look: [g.x, 0.7, g.z], fov: 40 }; dof = { focus: 5.2, cinf: 7 };
    } else if (sh(1222, 1273)) {// 27. both halves slam shut like a clam (closer, shake on slam)
      const g = XR.g.position; cam = ofs({ pos: [g.x + 0.5, 0.95, g.z + lerp(3.6, 3.2, u)], look: [g.x, 0.7, g.z], fov: 40 }, shk(F.SLAM, 0.03)); dof = { focus: 3.4, cinf: 9 };
    } else if (sh(1273, 1312)) {// 28. you lose a hose — not a pump, not a truck (wide island, Marvin fitting rings)
      cam = K.fit([...pumpPts, ...P(MARVIN), [-4.5, 0, 0], [-4.5, 2.6, 0]], { yaw: lerp(80, 72, u), pitch: 14, fov: 44, margin: 1.05, maxDist: 14 });
    } else if (sh(1312, 1354)) {// 29. the truck pulls out of the car wash covered in suds (wide)
      cam = K.fit([[WASHX - 6, 0, LZ - 2.6], [WASHX + 3, 4.2, LZ + 2.6], ...P(MARVIN)], { yaw: lerp(56, 62, u), pitch: 10, fov: 44, margin: 1.03, maxDist: 20 });
    } else if (sh(1354, 1420)) {// 30. Diesel asleep on Pump Four; Pinch pulls in again (full)
      cam = K.fit([...pumpPts, ...carPts(CARP)], { yaw: lerp(70, 78, u), pitch: 12, fov: 42, margin: 1.08, maxDist: 12 });
    } else {                    // 31. he drives off, nozzle in — SNAP: the ring parts, the pump stays (ends on the snap)
      cam = ofs(K.fit([...pumpPts, [P4[0] + 3.4, 0, LZ], [P4[0] + 3.4, 1.6, LZ]], { yaw: lerp(96, 90, u), pitch: 8, fov: 40 * K.punch(f, F.SNAP14, 0.14, 6), margin: 1.2, maxDist: 8 }), shk(F.SNAP14, 0.04));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // the truck: in the car wash from the slingshot on, then rolls out sudsy
    if (f >= 1312 && f < 1354) { TRUCK.g.visible = true; TRUCK.g.position.set(WASHX + 0.8 + sm(1312, 1354, f) * 2.5, 0, LZ); }
    // ---------- effects ----------
    if (f >= F.WASH && f < 1354) K.steam(f, [WASHX + 0.5, 1.0, LZ], { rate: 12, life: 60, size: 1.4, rise: 1.2, color: '#ffffff', seed: 4, alpha: 0.85 });
    if (f >= F.BOLTED && f < 866) K.sparks(f, F.BOLTED, 860, [P4[0] + 0.5, 0.25, P4[2] + 0.3], { dir: [0, 1, 0.4], rate: 4, speed: 2 });
    if (f >= F.CHAINED && f < 480) K.sparks(f, F.CHAINED, 476, () => [P4[0] + 0.28, 1.0, 0.4], { dir: [0, 1, 0.6], rate: 3, speed: 2 });
    if (f >= F.PUMP6 - 2 && f < F.PUMP6 + 20) K.puff(f, F.PUMP6 - 1, P4[0], P4[2], 8, 0.35, '#c8c0b0');
    if (f < 188 && f % 9 === 0) void 0;
    if (f < 188) K.puff(f, Math.floor(f / 12) * 12, PUMP.position.x, PUMP.position.z, 3, 0.2, '#b8b0a0');
    if (f >= F.SNAP3 - 1 && f < F.SNAP3 + 14) K.sparks(f, F.SNAP3 - 1, F.SNAP3 + 3, () => [RINGC.position.x, RINGC.position.y, RINGC.position.z], { dir: [0, 1, 0], rate: 4, speed: 1.6 });
    if (f >= F.SNAP14 - 1) K.sparks(f, F.SNAP14 - 1, F.SNAP14 + 3, () => [RINGC.position.x, RINGC.position.y, RINGC.position.z], { dir: [0, 1, 0], rate: 4, speed: 1.6 });
    K.mist(f, 182, 12); K.mist(f, 1166, 12); K.mist(f, 1267, 12);
    // ---------- graphics ----------
    K.badge(f, F.FORTY, '40 GALLONS', { sx: 0.42, sy: 0.2 }, { icon: 'drop', f1: 188 });
    K.badge(f, 194, '1 HOUR EARLIER', { sx: 0.42, sy: 0.18 }, { icon: 'clock', f1: 278 });
    K.badge(f, F.C1, 'COMPLAINT #1', { sx: 0.42, sy: 0.18 }, { icon: 'warn', f1: 440 });
    K.badge(f, F.WELD4, 'HOSES: CHAINED', { sx: 0.42, sy: 0.24 }, { style: 'stamp', icon: 'check', f1: 518 });
    K.badge(f, F.C2, 'COMPLAINT #2', { sx: 0.42, sy: 0.18 }, { icon: 'warn', f1: 783 });
    K.badge(f, F.FORTY8, '40 BOLTS', { sx: 0.42, sy: 0.2 }, { icon: 'weight', f1: 898 });
    K.badge(f, F.LOSE, 'LOSE: 1 HOSE', { sx: 0.42, sy: 0.16 }, { icon: 'x', f1: 1354 });
    K.badge(f, F.NOTP, 'PUMP ✓  TRUCK ✓', { sx: 0.42, sy: 0.22 }, { style: 'stamp', icon: 'check', f1: 1354 });
    K.emote(f, 120, 'zzz', () => [DIESEL.root.position.x, DIESEL.root.position.y + 0.6, DIESEL.root.position.z], { dur: 60 });
    K.emote(f, F.BROKEN - 2, 'anger', OAKLEY, { dur: 28 });
    K.emote(f, F.WARM, 'heart', () => [DIESEL.root.position.x, DIESEL.root.position.y + 0.7, DIESEL.root.position.z], { dur: 30 });
    K.emote(f, F.LEASH - 4, 'qbang', MARVIN, { dur: 28 });
    K.emote(f, F.SLING, 'bang', MARVIN, { dur: 26 });
    K.emote(f, F.RING + 6, 'bulb', MARVIN, { dur: 28 });
    K.emote(f, F.SNAP14 + 2, 'zzz', () => [DIESEL.root.position.x, DIESEL.root.position.y + 0.6, DIESEL.root.position.z], { dur: 40 });
    // ---------- light: night forecourt under the glowing canopy; cool x-ray ----------
    let Lt;
    if (XR.g.visible) Lt = K.light('interior', { az: 110, el: 55, hemi: 0.3, sunI: 0.4, sun: '#9ab8ff', exposure: 0.9, sat: 0.5, bloom: 0.6, vig: 0.4, ink: 0.4, cardTint: '#e0e8ff', fog: '#0a1428', fogNear: 6, fogFar: 18 });
    else Lt = K.light('night', { az: 150, el: 40, sunI: 1.8, sun: '#b8c4ff', exposure: 3.1, hemi: 1.7, sat: 0.8, bloom: 0.7, con: 0.42, vig: 0.36, ink: 0.55, cardTint: '#fff0e0', fog: '#141a2a', fogNear: 35, fogFar: 120 });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
