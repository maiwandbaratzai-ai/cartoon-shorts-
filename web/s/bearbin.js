// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "The Bear Who Robbed a Trash Can in a Mustache" — invented story, engine 6: The Heist (SCRIPTS.md §000).
// Waffles the bear (fake mustache), Rocky the raccoon (plan on a napkin, "Piece of pie") and one tiny squirrel try to rob the
// bear-proof bin at Pinecone Campground of twelve cold pancakes: a bite (teeth bounce like a spring), a maraca shake (it's
// bolted to a boulder), a rope pull (they skip across the lake like stones). Ranger Doris opens it with one finger: the handle
// hides in a slot one finger wide — a bear's paw is a frying pan, the lock wants a key. Rocky's five tiny fingers: click.
// Rocky eats the pancakes; Waffles gets the napkin.
import { TOTAL, LINES, wf } from './bearbin_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, WATER, BEAR, RACC, SQ, DORIS, CAMP = [], BIN = {}, ROPE, NAP, XR = {}, PAN = [], STASH;
const H = (x, z) => (TER ? TER.h(x, z) : 0);
const FIRE = [4.2, 0, 3.2], STUMP = [-2.6, 0, 2.6];

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { MUST: W(0, 'mustache'), ROB: W(0, 'rob'), CAN: W(0, 'trash'), TWELVE: W(1, 'twelve'), CAMPERS: W(1, 'campers'), FLED: W(1, 'fled'), PJ: W(1, 'pajamas'),
      ROCKY: W(2, 'rocky'), PLAN: W(2, 'plan'), NAPKIN: W(2, 'napkin'), PIE1: W(2, 'piece'), ONE: W(3, 'step'), BITES: W(3, 'bites'), BOUNCE: W(3, 'bounce'), SPRING: W(3, 'spring'),
      TWO: W(4, 'step'), SHAKES: W(4, 'shakes'), MARACA: W(4, 'maraca'), BOLTED: W(4, 'bolted'), BOULDER: W(4, 'boulder'), THREE: W(5, 'step'), PULLS: W(5, 'pulls'), ROPE: W(5, 'rope'), SQUIRREL: W(5, 'squirrel'),
      SNAPS: W(6, 'snaps'), SKIP: W(6, 'skip'), STONES: W(6, 'stones'), GURGLE: W(7, 'gurgles'), WEIRD: W(8, 'weird'), RANGER: W(8, 'ranger'), STROLLS: W(8, 'strolls'), OPENS: W(8, 'opens'), FINGER1: W(8, 'finger'),
      HOW: W(9, 'how'), HANDLE: W(9, 'handle'), SLOT: W(9, 'slot'), WIDE: W(9, 'wide'), PAW: W(10, 'paw'), FRYING: W(10, 'frying'), LOCK: W(10, 'lock'), KEY: W(10, 'key'),
      LOOKS1: W(11, 'looks'), HISPAW: W(11, 'paw'), THEN: W(11, 'then'), ATROCKY: W(11, 'rocky'), WIGGLES: W(12, 'wiggles'), FIVE: W(12, 'five'), CLICK: W(12, 'click'),
      EATS: W(13, 'eats'), TWELVE2: W(13, 'twelve'), PIE2: W(13, 'piece'), GETS: W(14, 'gets'), NAP: W(14, 'napkin') };
    // ================= the forest campground at night: terrain, lake, mountains, pines, scatter =================
    TER = N.terrain({ w: 160, d: 160, hills: 2.4, colors: ['#3f6a34', '#355a2c', '#5a5236'], keep: [[-13, 13, -6, 11], [-40, 40, -40, -6]], seed: 9 });
    N.mountains({ radius: 80, count: 10, h: 30, arc: [Math.PI * 1.15, Math.PI * 1.85], seed: 6 });
    WATER = N.water({ x: 0, z: -24, w: 90, d: 36, y: 0.06, waves: 0.08, color: '#3a7a9a', deep: '#0a2a4a' });
    const G = K.group();
    const pine = (x, z, h, s) => { const g = K.group(G); g.position.set(x, H(x, z), z); K.cyl(0.12, 0.2, h * 0.35, K.mat('wood', '#4a3020'), 0, 0, 0, g, 8);
      for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(h * (0.32 - k * 0.06), h * 0.4, 9), K.toon({ color: ['#2a4a2a', '#2f5530', '#355a32', '#3a6236'][(k + s) % 4], kind: 'grime', amt: 0.3 })); c.position.y = h * (0.35 + k * 0.17); c.rotation.y = s + k; c.castShadow = true; g.add(c); } };
    for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2 + hash(i) * 0.1, r = 15 + hash(i + 3) * 14; const x = Math.cos(a) * r, z = Math.sin(a) * r + 2; if (z < -6) continue; pine(x, z, 5 + hash(i + 7) * 4, i); }
    for (let i = 0; i < 26; i++) { const x = -38 + i * 3 + hash(i) * 2, z = -42 - hash(i + 9) * 6; pine(x, z, 6 + hash(i + 2) * 4, i + 3); }
    for (let i = 0; i < 18; i++) { const x = -12 + i * 1.4 + hash(i) * 0.6, z = -6.2 - hash(i + 4) * 0.5; if (Math.abs(x) < 1.5) continue; N.rock({ x, y: 0, z, size: 0.25 + hash(i + 1) * 0.35, seed: i }); }
    for (let i = 0; i < 9; i++) { const a = hash(i + 30) * 6.28, r = 9 + hash(i + 31) * 4; const x = Math.cos(a) * r, z = Math.sin(a) * r + 3; if (z < -5) continue; N.bush({ x, y: H(x, z), z, size: 0.7 + hash(i) * 0.5, seed: i, colors: ['#2f5530', '#3a6236', '#28482a'] }); }
    N.scatter({ x0: -26, x1: 26, z0: -6, z1: 22, h: H, kinds: { grass: 7000, grass2: 4000, fern: 260, mushroom: 90, twig: 500, leaf: 900, pebble: 900, stone: 80, flowerW: 120 }, avoid: [[-1.2, 1.2, -1.0, 1.0], [FIRE[0] - 1.2, FIRE[0] + 1.2, FIRE[2] - 1.2, FIRE[2] + 1.2]], clump: true, seed: 4 });
    N.scatter({ x0: -30, x1: 30, z0: -9, z1: -5.6, h: () => 0.02, kinds: { reed: 400, cattail: 120, lily: 70 }, seed: 6 });
    // campfire ring, logs to sit on, tents, a picnic table with a lantern, a sign, a canoe, a clothesline with pajamas
    for (let k = 0; k < 10; k++) N.rock({ x: FIRE[0] + Math.cos(k * 0.628) * 0.75, y: 0, z: FIRE[2] + Math.sin(k * 0.628) * 0.75, size: 0.16, seed: k + 40, moss: false, color: '#7a7470' });
    for (let k = 0; k < 4; k++) { const l = K.cyl(0.08, 0.08, 0.9, K.mat('wood', '#5a3a22'), 0, 0, 0, G, 8); l.rotation.set(Math.PI / 2 - 0.5, k * 1.57, 0); l.position.set(FIRE[0] + Math.cos(k * 1.57) * 0.18, 0.15, FIRE[2] + Math.sin(k * 1.57) * 0.18); }
    for (const [x, z, ry] of [[FIRE[0] + 1.8, FIRE[2] + 0.2, 0.2], [FIRE[0] - 0.2, FIRE[2] + 1.8, 1.4]]) { const l = K.cyl(0.2, 0.2, 1.6, K.mat('wood', '#6a4428'), 0, 0, 0, G, 12); l.rotation.set(0, ry, Math.PI / 2); l.position.set(x, 0.2, z); }
    const tent = (x, z, ry, c) => { const g = K.group(G); g.position.set(x, 0, z); g.rotation.y = ry; const m = K.toon({ color: c, kind: 'fabric', amt: 0.3 });
      const geo = new THREE.CylinderGeometry(1.3, 1.3, 2.4, 3, 1, false); const t = new THREE.Mesh(geo, m); t.rotation.z = Math.PI / 2; t.rotation.x = Math.PI / 6 * 0 ; t.position.y = 0.65; t.scale.set(1, 1, 1); t.rotation.y = 0; t.castShadow = true; g.add(t);
      const door = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.0), K.toon({ color: '#2a1a14', plain: true })); door.position.set(1.21, 0.5, 0); door.rotation.y = Math.PI / 2; g.add(door);
      for (const sx of [-1, 1]) K.cyl(0.02, 0.02, 2.2, K.chrome(), sx * 1.25, 0, 0, g, 6); };
    tent(7.0, -1.8, 0.3, '#e8742a'); tent(-7.2, 1.6, 2.6, '#2a6a9a'); tent(-4.5, -3.8, 1.9, '#c8a030');
    { const T2 = K.group(G); T2.position.set(1.6, 0, 6.4); T2.rotation.y = 0.2; const wd = K.mat('wood', '#8a5a34'); K.rbox(2.0, 0.08, 0.9, 0.02, wd, 0, 0.75, 0, T2); for (const z of [-0.75, 0.75]) K.rbox(2.0, 0.06, 0.3, 0.02, wd, 0, 0.45, z, T2); for (const x of [-0.8, 0.8]) for (const z of [-0.3, 0.3]) K.rbox(0.08, 0.75, 0.08, 0.02, wd, x, 0.37, z, T2);
      const cloth = K.rbox(1.0, 0.01, 0.9, 0.005, K.toon({ color: '#c0392b', kind: 'fabric' }), -0.4, 0.8, 0, T2); void cloth; for (let k = 0; k < 3; k++) K.cyl(0.13, 0.13, 0.02, K.paint('#f4efe4'), -0.6 + k * 0.4, 0.8, 0.1, T2, 16); K.cyl(0.05, 0.05, 0.18, K.paint('#8a4a1a', { rough: 0.2 }), 0.5, 0.8, -0.2, T2, 10); K.cyl(0.07, 0.07, 0.12, K.paint('#f2c230'), 0.2, 0.8, 0.25, T2, 12); }
    { const sg = S.board('PINECONE|CAMPGROUND', 2.0, 0.9, { frame: '#5a3a22', bg: '#2a4a2a', fg: '#f4e2b0' }); sg.position.set(-6.4, H(-6.4, 6.6) - 0.5, 6.6); sg.rotation.y = 0.5;
      const sb = S.board('BEAR|COUNTRY!', 1.0, 0.7, { frame: '#5a3a22', bg: '#f2c230', fg: '#2a1a14' }); sb.position.set(2.6, -0.7, -2.4); sb.rotation.y = -0.4; }
    { const C = K.group(G); C.position.set(-3.2, 0.05, -6.8); C.rotation.y = 0.3; const cm = K.paint('#c0392b', { rough: 0.3 }); const hull = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), cm); hull.scale.set(4.2, 0.6, 1); C.add(hull); K.rbox(0.05, 0.04, 0.9, 0.01, K.mat('wood', '#8a5a34'), 0, 0.0, 0, C); const pd = K.cyl(0.02, 0.02, 1.4, K.mat('wood', '#8a5a34'), 0, 0, 0, C, 6); pd.rotation.z = 1.2; pd.position.set(0.5, 0.1, 0.2); }
    { for (const x of [-9.5, -6.5]) K.cyl(0.04, 0.05, 1.8, K.mat('wood', '#5a3a22'), x, H(x, -0.5), -0.5, G, 8); const ln = K.cyl(0.006, 0.006, 3.0, K.paint('#e8e0d0'), 0, 0, 0, G, 4); ln.rotation.z = Math.PI / 2; ln.position.set(-8, 1.75, -0.5);
      for (const [x, c] of [[-8.9, '#a8c8e8'], [-8.2, '#a8c8e8'], [-7.4, '#f0b0c8']]) { const pj = K.rbox(0.45, 0.6, 0.03, 0.04, K.toon({ color: c, kind: 'fabric' }), x, 1.45, -0.5, G); void pj; } }
    for (const [x, z, c] of [[-3.0, 3.6, '#a8c8e8'], [-2.6, 3.9, '#f0b0c8']]) K.sphere(0.09, K.toon({ color: c, kind: 'fabric' }), x, 0.05, z, G, 1.6, 0.5, 0.9);   // abandoned slippers
    S.bake(G);
    // stump + napkin
    K.cyl(0.35, 0.42, 0.5, K.mat('wood', '#6a4428'), STUMP[0], 0, STUMP[2], sc, 18); K.cyl(0.34, 0.34, 0.02, K.mat('wood', '#c89a5a'), STUMP[0], 0.5, STUMP[2], sc, 18);
    NAP = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), S.textMat('PLAN:|1 BITE|2 SHAKE|3 PULL', { bg: '#fdf6e4', fg: '#2a4a8a', w: 220, h: 220 })); NAP.material.side = THREE.DoubleSide; sc.add(NAP);
    // lamps: the campfire, the table lantern, a lantern on a post by the bin = 3 (+ the moon)
    K.lamp(FIRE[0], 0.7, FIRE[2], { color: '#ff9a40', intensity: 18, distance: 13, flicker: 0.25, glowS: 0.6 });
    { K.cyl(0.07, 0.07, 0.16, K.paint('#2a2a30'), 1.75, 0.82, 6.4, sc, 10); K.lamp(1.75, 1.05, 6.4, { color: '#ffc070', intensity: 7, distance: 8, glowS: 0.5 }); }
    { K.cyl(0.05, 0.06, 2.4, K.mat('wood', '#5a3a22'), 1.7, 0, -0.6, sc, 8); K.rbox(0.6, 0.05, 0.05, 0.01, K.mat('wood', '#5a3a22'), 1.45, 2.35, -0.6, sc); K.cyl(0.08, 0.09, 0.22, K.paint('#2a2a30'), 1.2, 2.05, -0.6, sc, 10); K.lamp(1.2, 2.1, -0.6, { color: '#ffc880', intensity: 11, distance: 9, glowS: 0.55, flicker: 0.06 }); }
    // ================= hero prop: the bear-proof bin on its boulder =================
    BIN.g = K.group(sc); { const g = BIN.g, gr = K.paint('#2a5a3a', { rough: 0.32 }), dk = K.paint('#1e3a28', { rough: 0.4 }), gd = K.gold({ rough: 0.25 }), ch = K.chrome();
      N.rock({ x: 0, y: -0.25, z: 0, size: 0.95, seed: 77, moss: true, parent: g }); K.rbox(1.5, 0.2, 1.1, 0.06, K.mat('rock', '#8a8478'), 0, 0.25, 0, g);
      for (const [x, z] of [[-0.6, -0.42], [0.6, -0.42], [-0.6, 0.42], [0.6, 0.42]]) { K.cyl(0.05, 0.05, 0.05, gd, x, 0.35, z, g, 12); K.cyl(0.025, 0.025, 0.08, ch, x, 0.36, z, g, 8); }
      BIN.gr = gr; K.rbox(1.1, 0.95, 0.8, 0.07, gr, 0, 0.83, 0, g); for (const y of [0.45, 1.2]) K.rbox(1.14, 0.06, 0.84, 0.02, dk, 0, y, 0, g);
      for (let k = 0; k < 6; k++) for (const y of [0.45, 1.2]) K.sphere(0.018, ch, -0.5 + k * 0.2, y, 0.43, g);
      BIN.lid = K.group(g); BIN.lid.position.set(0, 1.3, -0.42); K.rbox(1.16, 0.09, 0.86, 0.04, gr, 0, 0.0, 0.43, BIN.lid); K.rbox(0.7, 0.04, 0.03, 0.01, gd, 0, 0.0, 0.87, BIN.lid);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.2), S.textMat('BEAR RESISTANT', { bg: '#1e3a28', fg: '#f2c230', w: 320, h: 100, border: false })); pl.position.set(0, 0.62, 0.41); g.add(pl);
      const nm = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.16), S.textMat('PINECONE PARK', { bg: '#2a5a3a', fg: '#f4efe4', w: 320, h: 70, border: false })); nm.position.set(0, 0.88, 0.41); g.add(nm);
      // the finger slot: a dark recess with a gold frame, the hidden handle inside
      K.rbox(0.26, 0.11, 0.04, 0.02, gd, 0, 1.08, 0.405, g); K.rbox(0.18, 0.05, 0.03, 0.01, K.paint('#0a0a0c', { rough: 0.9 }), 0, 1.08, 0.42, g); BIN.trig = K.rbox(0.12, 0.02, 0.02, 0.005, ch, 0, 1.08, 0.39, g);
      const bp = new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), S.textMat('🐾✗', { bg: '#f4efe4', fg: '#c0392b', w: 64, h: 64, border: false })); bp.position.set(0.38, 1.0, 0.41); g.add(bp);
      for (let k = 0; k < 12; k++) { const p = K.cyl(0.17, 0.17, 0.035, K.toon({ color: '#d89a4a', kind: 'grime', amt: 0.3 }), 0, 0, 0, g, 18); p.position.set(0.05 * Math.sin(k), 0.78 + k * 0.035, 0.02 * Math.cos(k * 2)); PAN.push(p); }
      STASH = K.cyl(0.04, 0.05, 0.2, K.paint('#8a4a1a', { rough: 0.15 }), 0.3, 0.76, 0.1, g, 10); }
    BIN.g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    ROPE = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 8), K.toon({ color: '#c8a060', kind: 'fabric' })); ROPE.castShadow = true; sc.add(ROPE);
    XR.box = K.holoBox(1.2, 1.0, 0.9, 0, 0.85, 0); XR.slot = K.holoBox(0.4, 0.2, 0.3, 0, 1.08, 0.38);
    XR.finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.12, 6, 10), K.holo('#5aff7a')); XR.finger.rotation.x = Math.PI / 2; sc.add(XR.finger);
    XR.paw = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), K.holo('#ff5a4a')); XR.paw.scale.set(1, 0.6, 1); sc.add(XR.paw);
    // ================= cast =================
    BEAR = K.animal('bear', { name: 'waffles', scale: 1.3 });
    { const m = K.group(BEAR.head); m.position.set(0, -0.085, 0.37); for (const sx of [-1, 1]) { const w = K.sphere(0.06, K.paint('#1a1210', { rough: 0.6 }), sx * 0.06, 0, 0, m, 1.4, 0.45, 0.5); w.rotation.z = sx * 0.35; const c = K.sphere(0.03, K.paint('#1a1210'), sx * 0.13, 0.03, -0.01, m); void c; } BEAR.must = m; }
    RACC = K.animal('cat', { name: 'rocky', color: '#7a7a84', belly: '#d8d4cc', stripes: '#3a3a40', tail: 'bushy', nose: '#1a1210', scale: 1.25 });
    { const mk = K.sphere(0.13, K.paint('#1a1a1e', { rough: 0.7 }), 0, 0.025, 0.02, RACC.head, 1.06, 0.32, 1.0); void mk; }
    SQ = K.animal('mouse', { name: 'squirrel', color: '#b8642a', belly: '#f4e2c8', tail: 'bushy', scale: 1.6 });
    DORIS = K.stick({ jacket: '#4a6a3a', pants: '#5a4a32', hat: 'cowboy', hatColor: '#8a6a3a', badge: true, scarf: '#c0392b', belt: '#3a2418', hairStyle: 'ponytail', hair: '#c86a2a', pockets: true }, { key: 'doris' });
    CAMP.push(K.stick({ jacket: '#a8c8e8', pants: '#a8c8e8', hat: 'beanie', hatColor: '#3a5a9a', hairStyle: 'short', hair: '#3a2a1e', collar: '#ffffff', glasses: true }, { key: 'pj1' }));
    CAMP.push(K.stick({ jacket: '#f0b0c8', pants: '#f0b0c8', hat: 'beanie', hatColor: '#c0392b', hairStyle: 'curly', hair: '#8a4a24', collar: '#ffffff', scarf: '#f2c230' }, { key: 'pj2' }));
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    WATER.update(f);
    // ---------- Waffles ----------
    const fly = (k, z0) => { const t = clamp((f - F.SNAPS - k * 2) / 70, 0, 1); const z = z0 - 13 * e3(t * 1.1); const hop = Math.abs(Math.sin(Math.PI * 4 * Math.pow(t, 0.8))) * 1.6 * Math.pow(1 - t, 1.3) + 0.2 * (1 - t); return { z, y: f < F.SNAPS ? 0 : t < 1 ? hop - 0.25 * t : -0.25, t }; };
    let bp = { x: -1.6, z: 0.1, yaw: Math.PI / 2, mode: 'stand', y: 0, nod: 0, lift: 0, look: 0 };
    if (f < F.TWELVE) { const u = sm(0, F.TWELVE - 6, f); bp = { ...bp, x: lerp(-3.4, -1.65, u), z: lerp(0.9, 0.2, u), mode: u < 1 ? 'walk' : 'stand', speed: 0.55 }; }
    else if (f < F.ONE) bp = { ...bp, x: -1.65, z: 0.2, mode: f >= F.ROCKY ? 'sit' : 'stand', yaw: f >= F.ROCKY ? 2.4 : Math.PI / 2 };
    else if (f < F.TWO) { const bo = sm(F.BOUNCE - 2, F.BOUNCE + 4, f); bp = { ...bp, x: lerp(-1.05, -2.6, bo) , z: 0.05, mode: f < F.BOUNCE - 2 ? 'beg' : f < F.BOUNCE + 14 ? 'jump' : 'sit', nod: f >= F.BITES - 3 && f < F.BOUNCE ? 0.6 : 0, expr: f >= F.BOUNCE ? 'shock' : 'angry' }; }
    else if (f < F.THREE) bp = { ...bp, x: -1.0, z: 0.05, mode: 'beg', nod: 0.2 * Math.sin(f * 0.9) };
    else if (f < F.SNAPS) bp = { ...bp, x: -0.15, z: -2.4, yaw: Math.PI, mode: 'walk', speed: 0.3 * Math.sin(f * 0.2) };
    else if (f < F.WEIRD) { const q = fly(0, -2.4); bp = { ...bp, x: -0.15, z: q.z, y: q.y, yaw: Math.PI + (q.t < 1 ? f * 0.15 : 0), mode: q.t < 1 ? 'jump' : 'stand' }; }
    else if (f < F.PAW) bp = { ...bp, x: -2.4, z: -3.6, yaw: 0.8, mode: 'stand', y: 0, look: 0.4 };
    else bp = { ...bp, x: -1.5, z: 0.55, yaw: Math.PI / 2 + 0.2, mode: f >= F.EATS ? 'sit' : 'stand', lift: f >= F.PAW - 4 && f < F.KEY + 6 || (f >= F.LOOKS1 - 3 && f < F.THEN) ? 1 : 0, nod: f >= F.LOOKS1 && f < F.THEN ? 0.5 : 0, look: f >= F.THEN ? 0.9 : 0 };
    const bexpr = f >= F.NAP ? 'sad' : f >= F.EATS ? 'sad' : f >= F.CLICK ? 'shock' : f >= F.THEN ? 'happy' : f >= F.LOOKS1 ? 'sad' : f >= F.SNAPS && f < F.WEIRD ? 'shock' : f >= F.WEIRD && f < F.PAW ? 'shock' : bp.expr || (f < F.TWELVE ? 'happy' : 'neutral');
    BEAR.set(f, { ...bp, y: bp.y || 0, expr: bexpr });
    // ---------- Rocky ----------
    let rp = { x: -3.6, z: 1.4, yaw: Math.PI / 2, mode: 'walk', y: 0 };
    if (f < F.TWELVE) { const u = sm(0, F.TWELVE - 6, f); rp = { ...rp, x: lerp(-6.8, -3.4, u), z: lerp(2.4, 1.8, u), mode: u < 1 ? 'walk' : 'stand', speed: 0.7 }; }
    else if (f < F.THREE) rp = { x: STUMP[0], z: STUMP[2] - 0.05, y: 0.5, yaw: 0.5, mode: f >= F.PLAN - 4 && f < F.PIE1 ? 'eat' : 'beg' };
    else if (f < F.SNAPS) rp = { x: -0.15, z: -3.45, yaw: Math.PI, mode: 'walk', speed: 0.3 };
    else if (f < F.WEIRD) { const q = fly(1, -3.45); rp = { x: 0.6, z: q.z, y: q.t < 1 ? q.y : -0.18, yaw: Math.PI + (q.t < 1 ? f * 0.2 : 0), mode: q.t < 1 ? 'jump' : 'stand' }; }
    else if (f < F.PAW) rp = { x: -1.3, z: -4.1, yaw: 0.6, mode: 'stand' };
    else if (f < F.CLICK + 6) rp = { x: -0.95, z: 1.4, yaw: Math.PI + 0.2, mode: f >= F.WIGGLES - 3 ? 'beg' : 'stand', lift: f >= F.WIGGLES - 3 && f < F.CLICK ? 0.6 + 0.4 * Math.sin(f * 1.2) : 0 };
    else { const j = sm(F.CLICK + 6, F.EATS - 2, f); rp = { x: lerp(-0.95, 0.0, j), z: lerp(1.4, 0.05, j), y: 1.3 * j + 0.5 * Math.sin(Math.PI * j), yaw: Math.PI / 2 + Math.PI * 0, mode: j < 1 ? 'jump' : 'eat' }; }
    RACC.set(f, { ...rp, expr: f >= F.SNAPS && f < F.WEIRD ? 'shock' : f >= F.CLICK ? 'happy' : f >= F.PIE1 - 2 && f < F.ONE ? 'happy' : 'neutral' });
    // ---------- the squirrel ----------
    let sp = { x: -4.4, z: 2.2, yaw: 1.2, mode: 'stand', y: 0 };
    if (f < F.TWELVE) { const u = sm(0, F.TWELVE - 6, f); sp = { ...sp, x: lerp(-7.6, -4.4, u), z: lerp(3, 2.6, u), mode: u < 1 ? 'run' : 'stand' }; }
    else if (f >= F.THREE - 30 && f < F.SNAPS) sp = { x: -0.15, z: -4.15, yaw: Math.PI, mode: 'walk', speed: 0.4 };
    else if (f >= F.SNAPS && f < F.WEIRD) { const q = fly(2, -4.15); sp = { x: -0.8, z: q.z, y: q.t < 1 ? q.y : -0.1, yaw: Math.PI + f * 0.3 * (q.t < 1 ? 1 : 0), mode: q.t < 1 ? 'jump' : 'stand' }; }
    else if (f >= F.WEIRD && f < F.PAW) sp = { x: -0.6, z: -4.4, yaw: 0.4, mode: 'stand' };
    else if (f >= F.PAW) sp = { x: -2.8, z: 1.5, yaw: 1.0, mode: 'beg' };
    SQ.set(f, { ...sp, expr: f >= F.SNAPS && f < F.WEIRD ? 'shock' : 'happy' });
    // ---------- campers fleeing in pajamas ----------
    CAMP.forEach((c, k) => { const u = clamp((f - F.CAMPERS + 8 + k * 6) / 70, 0, 1); const vis = f >= F.CAMPERS - 16 && f < F.ROCKY; c.set(T.act(f + k * 7, [[0, 'run', { expr: 'scared', sweat: true }]], { seed: 20 + k, blink: blink(20 + k) }), { x: lerp(-4.5 - k * 1.2, -13, u), z: lerp(3.2 + k * 0.8, 9, u), yaw: -1.0, y: 0 }); c.root.visible = vis; });
    // ---------- Ranger Doris ----------
    { const u = sm(F.WEIRD - 14, F.OPENS - 4, f), out = sm(F.HOW - 10, F.HOW + 40, f); const vis = f >= F.WEIRD - 16 && f < F.PAW;
      const x = lerp(3.4, 0.55, u) + out * 6, z = lerp(2.4, 0.95, u) + out * 2.6;
      DORIS.set(T.act(f, [[0, 'walk', { expr: 'deadpan', L: [0.25, 0.3, 'cup'] }], [F.OPENS - 3, 'reach', { expr: 'deadpan', L: [0.25, 0.3, 'cup'], R: [0.55, 0.05, 'open', true] }], [F.FINGER1 + 4, 'hold', { expr: 'smile', L: [0.25, 0.3, 'cup'] }], [F.HOW - 10, 'walk', { expr: 'smile', L: [0.25, 0.3, 'cup'] }]], { seed: 9, blink: blink(9) }),
        { x, z, y: 0, yaw: f < F.OPENS - 3 ? -2.2 : f < F.HOW - 10 ? Math.PI - 0.15 : 1.1 }); DORIS.root.visible = vis; }
    // ---------- the bin: wobble on the shake, rope, lid ----------
    const shake = f >= F.SHAKES - 2 && f < F.THREE - 6 ? Math.sin(f * 1.4) * 0.05 : 0; BIN.g.rotation.z = shake * 0.4; BIN.g.position.set(0, 0, 0);
    const lidOpen = Math.max(f >= F.OPENS && f < F.HOW ? 0.7 * sm(F.FINGER1 - 6, F.FINGER1 + 2, f) * (1 - sm(F.HOW - 12, F.HOW - 2, f)) : 0, f >= F.CLICK ? 1.35 * e3((f - F.CLICK) / 6) : 0);
    BIN.lid.rotation.x = -lidOpen + (f >= F.BITES && f < F.BOUNCE + 4 ? 0.04 * Math.sin(f * 3) : 0);
    BIN.trig.position.z = f >= F.FINGER1 - 2 && f < F.FINGER1 + 8 || (f >= F.CLICK - 2 && f < F.CLICK + 4) ? 0.37 : 0.39;
    const eaten = f < F.EATS ? 0 : Math.min(12, Math.floor((f - F.EATS) / 5)); PAN.forEach((p, k) => { p.visible = k < 12 - eaten; });
    { const on = f >= F.ROPE - 10 && f < F.SNAPS + 24; ROPE.visible = on; if (on) { const a = new THREE.Vector3(-0.15, 0.7, -0.42), sn = f >= F.SNAPS; const b = sn ? new THREE.Vector3(-0.15 + 0.3 * Math.sin(f), 0.15, -1.2 - (f - F.SNAPS) * 0.04) : new THREE.Vector3(-0.15, 0.75, -4.4 + 0.12 * (1 - sm(F.ROPE - 10, F.ROPE, f)) * 0); const d = b.clone().sub(a); ROPE.position.copy(a).addScaledVector(d, 0.5); ROPE.scale.set(1, d.length(), 1); ROPE.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); } }
    // ---------- the napkin: drawn on the stump, held by Rocky, floats onto Waffles at the end ----------
    if (f < F.NAP - 30) { NAP.position.set(STUMP[0] + 0.05, 0.52, STUMP[2] + 0.2); NAP.rotation.set(-Math.PI / 2, 0, 0.3); NAP.visible = f >= F.ROCKY - 10 && f < F.ONE + 40 || f >= F.EATS; if (f >= F.EATS) { NAP.position.set(0.25, 1.75, 0.15); NAP.rotation.set(-0.6, 0.4, 0.2 * Math.sin(f * 0.3)); } }
    else { const u = clamp((f - (F.NAP - 30)) / (TOTAL - 4 - (F.NAP - 30)), 0, 1); const hp = BEAR.head.getWorldPosition(new THREE.Vector3()); NAP.visible = true; NAP.position.set(lerp(0.25, hp.x + 0.25, u) + 0.2 * Math.sin(u * 9), lerp(1.75, hp.y + 0.05, e3(u)) + 0.25 * Math.sin(Math.PI * u), lerp(0.15, hp.z + 0.05, u)); NAP.rotation.set(lerp(-0.6, -0.2, u) + 0.4 * Math.sin(u * 7), Math.PI / 2 * u, 0.3 * Math.sin(u * 11)); }
    BEAR.must.visible = true;
    // ---------- x-ray ----------
    const xr1 = f >= F.TWELVE - 4 && f < F.CAMPERS - 6; XR.box.visible = false; BIN.gr.transparent = xr1; BIN.gr.opacity = xr1 ? 0.25 : 1; BIN.gr.depthWrite = !xr1;
    const xr2 = f >= F.HANDLE - 4 && f < F.LOOKS1 - 2; XR.slot.visible = xr2;
    XR.finger.visible = f >= F.WIDE - 14 && f < F.PAW - 2 || (f >= F.LOCK - 4 && f < F.LOOKS1 - 2); XR.finger.position.set(0, 1.08, 0.75 - 0.32 * sm(F.WIDE - 14, F.WIDE + 2, f) * (f < F.PAW ? 1 : 0) - 0.32 * sm(F.LOCK - 4, F.KEY, f) * (f >= F.LOCK - 4 ? 1 : 0));
    XR.paw.visible = f >= F.PAW - 4 && f < F.LOCK - 4; XR.paw.position.set(0, 1.08, 0.75 - 0.25 * sm(F.PAW, F.FRYING, f)); XR.paw.position.x = 0.02 * Math.sin(f * 2) * (f >= F.FRYING ? 1 : 0);

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const bw = () => BEAR.root.position, rw = () => RACC.root.position;
    const A = (p, h = 1.6, r = 0.9) => [[p.x - r, p.y, p.z - r], [p.x + r, p.y + h, p.z + r]];
    const BINP = [[-0.6, 0, -0.45], [0.6, 1.4, 0.45]];
    if (sh(0, 50)) {            // 1. hook: Waffles in a fake mustache tiptoes up to the bin, the crew behind; campfire in front
      cam = K.fit([...A(bw(), 1.7, 0.8), ...BINP], { yaw: lerp(32, 40, u), pitch: 8, fov: 42, margin: 1.05, maxDist: 8 }); dof = { focus: 5, cinf: 5 };
    } else if (sh(50, 99)) {    // 2. low glide alongside him (mustache readable)
      cam = K.fit([...A(bw(), 1.6, 0.8), ...BINP], { yaw: lerp(115, 100, e3(u)), pitch: 5, fov: 40, margin: 1.15, maxDist: 7 });
    } else if (sh(99, 150)) {   // 3. x-ray of the bin: twelve pancakes inside (bear sniffing)
      cam = K.fit([...A(bw(), 1.7, 0.8), ...BINP], { yaw: lerp(58, 64, u), pitch: 10, fov: 40 * K.push(u, 0.08), margin: 1.1, maxDist: 6 });
    } else if (sh(150, 214)) {  // 4. the campers flee in their pajamas past the tents (wide, follows them)
      cam = K.fit([...CAMP.flatMap((c) => A(c.root.position, 1.9, 0.4)), [-7.2, 0, 1.6]], { yaw: lerp(55, 65, u), pitch: 8, fov: 44, margin: 1.15, maxDist: 9 });
    } else if (sh(214, 262)) {  // 5. Rocky draws the plan on a napkin on the stump (full)
      cam = K.fit([...A(rw(), 1.0, 0.5), [STUMP[0] - 0.4, 0, STUMP[2]], ...A(bw())], { yaw: lerp(70, 80, u), pitch: 12, fov: 40, margin: 1.2, maxDist: 6 });
    } else if (sh(262, 292)) {  // 6. insert: the napkin plan
      cam = { pos: [STUMP[0] + 0.1, 1.15, STUMP[2] + 0.95 - 0.1 * u], look: [STUMP[0] + 0.05, 0.52, STUMP[2] + 0.2], fov: 40 }; dof = { focus: 1.0, cinf: 18 };
    } else if (sh(292, 321)) {  // 7. "Piece of pie," Rocky (medium)
      cam = K.fit([...A(rw(), 1.0, 0.45)], { yaw: lerp(40, 30, u), pitch: 8, fov: 36 * K.push(u, 0.08), margin: 1.5, maxDist: 4 }); dof = { focus: 2.5, cinf: 10 };
    } else if (sh(321, 372)) {  // 8. step one: Waffles bites the lid (full)
      cam = K.fit([...A(bw(), 2.2, 0.9), ...BINP], { yaw: lerp(75, 85, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 7 });
    } else if (sh(372, 424)) {  // 9. his teeth bounce off like a spring: he flies back (wide, shake)
      cam = ofs(K.fit([...A(bw(), 2.0), ...BINP, [-3.2, 0, 0]], { yaw: lerp(40, 50, u), pitch: 9, fov: 44 * K.punch(f, F.BOUNCE, 0.12, 6), margin: 1.12, maxDist: 8 }), [...K.shake(f, F.BOUNCE, 0.04, 7), 0]);
    } else if (sh(424, 482)) {  // 10. step two: the maraca shake (low, other side)
      cam = K.fit([...A(bw(), 2.3, 0.9), ...BINP], { yaw: lerp(92, 100, u), pitch: 12, fov: 42, margin: 1.15, maxDist: 7 });
    } else if (sh(482, 534)) {  // 11. insert: gold bolts in the boulder (then pull back)
      const a = e3(u); cam = { pos: [lerp(0.9, 2.6, a), lerp(0.55, 1.6, a), lerp(1.0, 2.8, a)], look: [lerp(0.55, 0, a), lerp(0.35, 0.8, a), lerp(0.42, 0, a)], fov: 40 }; dof = { focus: lerp(0.8, 3.5, a), cinf: 14 };
    } else if (sh(534, 590)) {  // 12. step three: the crew on the rope (side wide: bear, raccoon, squirrel)
      cam = K.fit([...BINP, [-0.6, 0, -4.6], [0.4, 2.2, -2.0]], { yaw: lerp(28, 36, u), pitch: 14, fov: 44, margin: 1.1, maxDist: 6.5 });
    } else if (sh(590, 640)) {  // 13. low behind the bin along the rope (tension creep)
      cam = { pos: [0.9, 0.7, 1.3], look: [-0.15, 0.8, -3.2], fov: 42 * K.push(u, 0.1) }; dof = { focus: 4.2, cinf: 7 };
    } else if (sh(640, 690)) {  // 14. SNAP: all three fly backwards over the lake (wide, shake, punch)
      cam = ofs(K.fit([...A(bw(), 1.8), ...A(rw(), 0.8, 0.4), ...BINP], { yaw: lerp(48, 58, u), pitch: 12, fov: 46 * K.punch(f, F.SNAPS, 0.12, 6), margin: 1.1, maxDist: 12 }), [...K.shake(f, F.SNAPS, 0.05, 7), 0]);
    } else if (sh(690, 732)) {  // 15. skipping across the lake like stones (high wide over the water)
      cam = { pos: [6, 4.2, -6 - 3 * u], look: [-0.2, 0.3, -14 - 1 * u], fov: 46 }; dof = { focus: 11, cinf: 4 };
    } else if (sh(732, 796)) {  // 16. Rocky floating, gurgling (medium on the water)
      cam = K.fit([...A(rw(), 0.6, 0.5), ...A(bw(), 1.2, 0.8)], { yaw: lerp(60, 70, u), pitch: 10, fov: 40 * K.push(u, 0.06), margin: 1.3, maxDist: 6 });
    } else if (sh(796, 852)) {  // 17. something weird: Ranger Doris strolls up with her coffee (wide from the shore)
      cam = { pos: [2.6 + 0.4 * u, 2.0, 6.8 - 0.4 * u], look: [1.2, 0.9, 0.6], fov: 46 }; dof = { focus: 6.5, cinf: 5 };
    } else if (sh(852, 919)) {  // 18. she opens it with one finger (full, the wet crew watching)
      cam = K.fit([...A(DORIS.root.position, 1.9, 0.3), ...BINP], { yaw: lerp(55, 65, u), pitch: 8, fov: 40 * K.punch(f, F.FINGER1, 0.1, 6), margin: 1.25, maxDist: 6 });
    } else if (sh(919, 965)) {  // 19. insert: the finger slot (x-ray, the hidden handle)
      cam = { pos: [0.35 - 0.2 * u, 1.25, 1.35], look: [0, 1.08, 0.4], fov: 40 }; dof = { focus: 1.0, cinf: 20 };
    } else if (sh(965, 1005)) { // 20. one finger wide: a glowing finger slides in (pull back to the bin)
      cam = { pos: [0.6 + 0.6 * u, 1.35 + 0.2 * u, 1.6 + 0.8 * u], look: [0, 1.0, 0.3], fov: 40 }; dof = { focus: 1.8, cinf: 14 };
    } else if (sh(1005, 1041)) {// 21. a bear's paw is a frying pan: Waffles lifts his paw beside the slot (full)
      cam = K.fit([...A(bw(), 1.8), ...BINP], { yaw: lerp(70, 62, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 7 });
    } else if (sh(1041, 1091)) {// 22. the lock wants a key: the finger clicks in (side medium)
      cam = { pos: [1.4, 1.3, 1.5 - 0.2 * u], look: [0, 1.05, 0.35], fov: 40 }; dof = { focus: 1.9, cinf: 12 };
    } else if (sh(1091, 1124)) {// 23. Waffles looks at his paw (reaction close)
      const hp = BEAR.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + 1.6, hp.y + 0.1, hp.z + 1.3], look: [hp.x, hp.y - 0.35, hp.z], fov: 38 * K.push(u, 0.08) }; dof = { focus: 2.0, cinf: 11 };
    } else if (sh(1124, 1165)) {// 24. then he looks at Rocky (over-the-shoulder full)
      cam = K.fit([...A(bw(), 1.6), ...A(rw(), 0.7, 0.4)], { yaw: lerp(150, 140, u), pitch: 10, fov: 40, margin: 1.2, maxDist: 6 });
    } else if (sh(1165, 1229)) {// 25. five tiny fingers: click, the lid pops (full, shake on click)
      cam = ofs(K.fit([...A(rw(), 0.8, 0.5), ...BINP, ...A(bw(), 1.6)], { yaw: lerp(80, 72, u), pitch: 8, fov: 40 * K.punch(f, F.CLICK, 0.1, 6), margin: 1.15, maxDist: 7 }), [...K.shake(f, F.CLICK, 0.03, 7), 0]);
    } else if (sh(1229, 1306)) {// 26. Rocky eats all twelve pancakes on top of the bin; Waffles watches (wide)
      cam = K.fit([...A(rw(), 0.8, 0.4), ...BINP, ...A(bw(), 1.6), [FIRE[0], 0, FIRE[2]]], { yaw: lerp(55, 65, u), pitch: 10, fov: 44, margin: 1.1, maxDist: 9 });
    } else {                    // 27. Waffles gets the napkin: it lands on his face (ends on the landing)
      cam = ofs(K.fit([...A(bw(), 1.8), ...BINP], { yaw: lerp(100, 92, u), pitch: 7, fov: 40 * K.punch(f, TOTAL - 4, 0.08, 4), margin: 1.25, maxDist: 6 }), [...K.shake(f, TOTAL - 4, 0.035, 7), 0]);
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    K.nature.fire(f, [FIRE[0], 0.15, FIRE[2]], { size: 0.8 });
    K.steam(f, [FIRE[0], 1.2, FIRE[2]], { rate: 1, size: 0.3, rise: 0.8, dark: 0.5, seed: 4 });
    const splashAt = (who, k) => { for (let j = 0; j < 4; j++) { const t0 = F.SNAPS + k * 2 + Math.round(70 * Math.pow((j + 1) / 4, 1 / 0.8) / 1.0) - 2; if (f >= t0 && f < t0 + 20 && who.z < -6.5) K.puff(f, t0, who.x, who.z, 7, 0.4, '#e8f4ff'); } };
    if (f >= F.SNAPS && f < F.WEIRD) { splashAt(BEAR.root.position, 0); splashAt(RACC.root.position, 1); }
    if (f >= F.BOUNCE && f < F.BOUNCE + 20) K.puff(f, F.BOUNCE + 6, -2.6, 0.05, 8, 0.4);
    if (f >= F.SNAPS && f < F.SNAPS + 20) K.sparks(f, F.SNAPS, F.SNAPS + 4, [-0.15, 0.7, -1.2], { dir: [0, 0.5, -1], spread: 1, rate: 8, speed: 2, life: 8, seed: 3 });
    if (f >= F.CLICK && f < F.CLICK + 20) K.puff(f, F.CLICK, 0, 0.3, 6, 0.3, '#f4efe4');
    if (f >= F.SHAKES && f < F.THREE - 6) K.leaves(f, [0, 2, 0], { count: 30, area: 4 });
    // ---------- graphics ----------
    K.badge(f, F.TWELVE, '12 PANCAKES', [0, 1.9, 0], { icon: 'check', f1: F.CAMPERS - 4 });
    K.badge(f, F.ONE + 2, 'STEP 1: BITE', { sx: 0.42, sy: 0.18 }, { f1: F.BOUNCE });
    K.badge(f, F.BOUNCE, 'STEP 1: FAIL', { sx: 0.42, sy: 0.18 }, { icon: 'x', f1: F.TWO - 2 });
    K.badge(f, F.TWO + 2, 'STEP 2: SHAKE', { sx: 0.42, sy: 0.18 }, { f1: F.BOLTED });
    K.badge(f, F.BOLTED, 'BOLTED TO A BOULDER', { sx: 0.42, sy: 0.18 }, { icon: 'x', f1: F.THREE - 2 });
    K.badge(f, F.THREE + 2, 'STEP 3: PULL', { sx: 0.42, sy: 0.18 }, { f1: F.SNAPS });
    K.badge(f, F.SNAPS + 2, 'STEP 3: SPLASH', { sx: 0.42, sy: 0.18 }, { icon: 'x', f1: 790 });
    K.badge(f, F.WIDE - 6, '1 FINGER WIDE', [0.0, 1.45, 0.45], { icon: 'check', f1: F.PAW - 2 });
    K.badge(f, F.FRYING, 'PAW: TOO BIG', { sx: 0.42, sy: 0.18 }, { icon: 'x', f1: F.LOCK - 2 });
    K.badge(f, F.KEY - 4, 'FINGER = KEY', { sx: 0.42, sy: 0.18 }, { style: 'stamp', f1: 1089 });
    K.emote(f, F.BOUNCE + 2, 'stars', () => { const p = BEAR.head.getWorldPosition(new THREE.Vector3()); return [p.x, p.y + 0.45, p.z]; }, { dur: 26 });
    K.emote(f, F.GURGLE, 'dots', () => [RACC.root.position.x, 0.7, RACC.root.position.z], { dur: 26 });
    K.emote(f, F.FINGER1, 'qbang', () => { const p = BEAR.head.getWorldPosition(new THREE.Vector3()); return [p.x, p.y + 0.5, p.z]; }, { dur: 26 });
    K.emote(f, F.ATROCKY, 'bulb', () => { const p = BEAR.head.getWorldPosition(new THREE.Vector3()); return [p.x, p.y + 0.5, p.z]; }, { dur: 24 });
    K.emote(f, F.EATS + 4, 'heart', () => [RACC.root.position.x, RACC.root.position.y + 0.9, RACC.root.position.z], { dur: 30 });
    // ---------- light: moonlit forest, warm campfire; bluer for the explanation ----------
    const xb = sm(F.HANDLE - 8, F.HANDLE + 4, f) * (1 - sm(F.LOOKS1 - 6, F.LOOKS1 + 4, f));
    const L = K.light('night', { az: 200, el: 30, hemi: 1.05, sunI: 1.5, sun: '#a8c0ff', exposure: lerp(2.3, 2.0, xb), sat: lerp(0.8, 0.68, xb), con: 0.42, bloom: 0.6, vig: 0.34, ink: 0.55, cardTint: '#fff0e0', fog: '#141a24', fogNear: 25, fogFar: 85 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
