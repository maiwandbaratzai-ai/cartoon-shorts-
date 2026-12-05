// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Power Lines Sag on Purpose" — invented story, engine 10: The Weird Choice That Was Right (SCRIPTS.md §000).
// In the desert town of Cactus Flats the youngest lineworker, Lottie, hangs forty miles of power line saggy as jump ropes
// (her hen Clucky swings on them). Boss Marlene: "A hammock for crows!" Big Buck strings his side guitar-string tight; the town
// calls her "Droopy Lottie". Something weird: in August her wire touches a cactus, by December it floats a cowboy hat above
// it ("Is the cactus shrinking?"). Buck's wires hum like a violin with a headache. On the coldest Christmas Eve, Lottie's wires
// pull tight like a belt after dinner and her side glows; Buck's have nowhere to go — ping, ping, PING — half the town goes
// dark. Clucky becomes the star on the tree; Buck's star lands in his hat (ends on the impact).
// Real why: metal wire shrinks in the cold; lines are hung with sag so a freezing night tightens them instead of snapping them.
import { TOTAL, LINES, wf } from './saggywire_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, LAMPS = [], F = {}, TER, LOT, MAR, BUCK, HEN, CROWD = [], LW = [], BW = [], CACT, HAT, TREE, TREEL = [], TSTAR, BSTAR, LEVER, BUCKWIN, LOTWIN, STRL = [], STRB = [], LADDER, WINCH, SPARKS = [];
const PZ = -4.6, PY = 5.75, DZ = [-0.62, 0, 0.62];       // pole line z, wire height, wire offsets (crossarm)
const LP = [0, 8, 16, 24, 32], BP = [-32, -24, -16, -8, 0];  // Lottie's poles (x > 0) and Buck's poles (x < 0)
const SAGS = []; for (let s = 0.3; s <= 2.81; s += 0.1) SAGS.push(+s.toFixed(2));
const TREEP = [5.0, 0, -6.4], BHOUSE = -12, STAGE = [2.2, 0, -2.2];
const H = (x, z) => (TER ? TER.h(x, z) : 0);

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { SAGGED: W(0, 'sagged'), JUMP: W(0, 'jump'), HEN0: W(0, 'hen'), SWUNG: W(0, 'swung'), HAMMOCK: W(1, 'hammock'), CROWS: W(1, 'crows'), ROARED: W(1, 'roared'), FORTY: W(1, 'forty'),
      YOUNGEST: W(2, 'youngest'), LEFT: W(2, 'left'), DROOPY2: W(2, 'droopy'), BUCK3: W(3, 'buck'), PULLED: W(3, 'pulled'), TIGHT3: W(3, 'tight'), GUITAR: W(3, 'guitar'), PERFECT: W(3, 'perfect'),
      LAUGHED: W(4, 'laughed'), DROOPY4: W(4, 'droopy'), CLUCKY: W(5, 'clucky'), DREAM: W(5, 'dream'), STAR5: W(5, 'star'), TREE5: W(5, 'tree'),
      WEIRD: W(6, 'weird'), AUGUST: W(6, 'august'), TOUCHED: W(6, 'touched'), CACTUS6: W(6, 'cactus'), DECEMBER: W(7, 'december'), COWBOY: W(7, 'cowboy'), HAT7: W(7, 'hat'),
      SHRINK: W(8, 'shrinking'), MEANWHILE: W(9, 'meanwhile'), HUM: W(9, 'hum'), VIOLIN: W(9, 'violin'), HEADACHE: W(9, 'headache'),
      CHRISTMAS: W(10, 'christmas'), COLDEST: W(10, 'coldest'), FLIPPED: W(10, 'flipped'), SWITCH: W(10, 'switch'),
      PULLED11: W(11, 'pulled'), TIGHT11: W(11, 'tight'), BELT: W(11, 'belt'), GLOWED: W(11, 'glowed'),
      NOWHERE: W(12, 'nowhere'), PING1: W(12, 'ping'), DARK: W(12, 'dark'), CHEER: W(13, 'cheered'), NICER: W(13, 'nicer'),
      CLUCKY14: W(14, 'clucky'), DREAM14: W(14, 'dream'), BSTAR: W(14, 'star'), LANDED: W(14, 'landed') };
    F.PINGS = [F.PING1, F.PING1 + 6, F.PING1 + 15];   // ping, ping, PING
    F.LAND = TOTAL - 6;
    // ================= Cactus Flats: a desert main street =================
    TER = N.terrain({ w: 260, d: 220, hills: 2.6, colors: ['#c89a62', '#b8844e', '#9a6a40'], keep: [[-60, 60, -9, 9]], seed: 11, z: -40 });
    N.mountains({ radius: 120, count: 12, h: 38, arc: [Math.PI * 1.08, Math.PI * 1.92], seed: 5, snow: 2, rock: '#b8603e', rock2: '#8a4a32', base: '#c08a54' });
    const G = K.group();
    S.street({ len: 110, width: 7, sidewalk: 4, x0: 0, crossings: [-20, 14] }, G);
    // adobe + brick shops on the north side (fronts face +z at z = -7.5), with alleys onto the desert
    const shops = [['GENERAL STORE', '#d8a070', -40], [null, '#c87a58', -30], ["BUCK'S", '#a85a44', BHOUSE], ['SALOON', '#c0684a', -21], ['BARBER', '#e0b080', -4], [null, '#d0906a', 13], ['DINER', '#c87a58', 21.5], ['HARDWARE', '#d8a070', 30], ['POST', '#b8603e', 39]];
    shops.forEach(([nm, c, x], k) => { const b = S.building({ w: 7, d: 7, floors: nm === "BUCK'S" ? 2 : 1 + (k % 2), floorH: 3.2, color: c, kind: k % 2 ? 'plaster' : 'brick', gable: nm === "BUCK'S" ? 'pitched' : ['flat', 'step', 'bell', 'flat'][k % 4], shop: nm === "BUCK'S" ? null : nm, shutters: '#2a6a7a', flowers: k % 2 === 0, awning: nm && nm !== "BUCK'S" ? [['#c0392b', '#2a6a3a', '#2a62c8', '#f08a24'][k % 4], '#f4efe4'] : null, seed: k + 70 }, G);
      b.position.set(x, 0, -7.6); if (nm === "BUCK'S") BUCKWIN = b; });
    { const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.8), S.textMat("BIG BUCK'S HOUSE", { bg: '#2a1a12', fg: '#f2c230', w: 700, h: 130 })); sg.position.set(BHOUSE, 3.3, -7.45); G.add(sg); }
    // south side (behind the usual camera): a few low adobe buildings facing -z
    [-36, -20, -6, 8, 22, 36].forEach((x, k) => { const b = S.building({ w: 8, d: 6, floors: 1, color: ['#d8a070', '#c87a58', '#e0b080'][k % 3], kind: 'plaster', gable: 'flat', shutters: '#2a6a7a', seed: k + 90 }, G); b.position.set(x, 0, 7.6); b.rotation.y = Math.PI; });
    // the town sign, barrels, benches, a water trough, hitching posts, signs with words
    { const s1 = S.board('CACTUS FLATS|POP. 312', 2.6, 1.3, { frame: '#7a4a2a', bg: '#f4ead2', fg: '#7a2a1a' }, G); s1.position.set(-6.5, 0, -3.4); s1.rotation.y = 0.2; }
    { const s2 = S.board('CHRISTMAS EVE|LIGHTS ON!', 2.2, 1.1, { frame: '#2a6a3a', bg: '#c0392b', fg: '#f4ead2' }, G); s2.position.set(11.5, 0, -3.6); s2.rotation.y = -0.2; }
    const wood = K.mat('wood', '#8a5a34');
    for (const [x, z] of [[-17, -5.6], [-15.8, -5.4], [9.5, -5.6], [26.5, -5.7], [27.3, -5.4]]) { K.cyl(0.32, 0.32, 0.9, K.mat('wood', '#7a4a2a'), x, 0.15, z, G, 16); for (const y of [0.3, 0.85]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.025, 6, 20), K.mat('metal', '#3a3a40')); r.rotation.x = Math.PI / 2; r.position.set(x, y, z); G.add(r); } }
    for (const x of [-26, 17.5, 35]) { const bn = S.bench(G); bn.position.set(x, 0.15, -5.9); }
    for (const x of [-28.5, -2]) { for (const dx of [-0.8, 0.8]) K.cyl(0.07, 0.07, 1.1, wood, x + dx, 0.15, -5.8, G, 8); K.slab(x - 1, x + 1, 1.05, 1.15, -5.84, -5.76, wood, G); }
    { K.rbox(2.0, 0.5, 0.7, 0.05, K.mat('wood', '#6a4a2a'), -33, 0.4, -5.8, G); K.slab(-33.9, -32.1, 0.6, 0.62, -6.1, -5.5, K.paint('#4a8aa8', { rough: 0.1 }), G); }
    for (const x of [-37, -9, 18.5, 33.5]) { const l = S.streetLamp(G, false); l.position.set(x, 0.15, -5.5); }
    S.bake(G);
    // cacti everywhere (saguaros with arms, barrel cacti, prickly pears) + the proof cactus under Lottie's wire at x = 20
    const cactM = K.mat('grime', '#4a7a3a', { amt: 0.3 }), cact2 = K.mat('grime', '#5a8a42', { amt: 0.3 });
    const saguaro = (x, z, h, s, P = sc) => { const g = K.group(P); g.position.set(x, H(x, z), z); const r = 0.22 * (h / 3);
      K.cyl(r, r * 1.08, h, cactM, 0, 0, 0, g, 14); K.sphere(r, cactM, 0, h, 0, g);
      for (const side of [-1, 1]) if (hash(s + side) > 0.25) { const ay = h * (0.35 + hash(s * 3 + side) * 0.25), al = h * 0.3; const a1 = K.cyl(r * 0.7, r * 0.7, r * 2.2, cact2, side * r, ay, 0, g, 10); a1.rotation.z = -side * Math.PI / 2; a1.position.set(side * r * 2.1, ay, 0);
        K.cyl(r * 0.7, r * 0.7, al, cact2, side * r * 3.1, ay, 0, g, 10); K.sphere(r * 0.7, cact2, side * r * 3.1, ay + al, 0, g); }
      for (let k = 0; k < 8; k++) { const sp = K.cyl(0.006, 0.0, 0.08, K.paint('#f4ead2'), Math.cos(k) * r, h * (0.2 + 0.1 * k), Math.sin(k) * r, g, 4); sp.rotation.z = Math.cos(k) * 1.2; }
      if (hash(s + 9) > 0.6) K.sphere(r * 0.45, K.paint('#f08aa8', { rough: 0.5 }), 0, h + r * 0.8, 0, g); return g; };
    for (let i = 0; i < 46; i++) { const x = -70 + hash(i) * 140, z = -12 - hash(i + 5) * 40; saguaro(x, z, 2.2 + hash(i + 2) * 3.2, i); }
    for (let i = 0; i < 18; i++) { const x = -60 + hash(i + 40) * 120, z = 11 + hash(i + 41) * 20; saguaro(x, z, 2 + hash(i + 42) * 2.5, i + 60); }
    for (let i = 0; i < 40; i++) { const x = -70 + hash(i + 100) * 140, z = -10 - hash(i + 101) * 36; K.sphere(0.35 + hash(i) * 0.2, cact2, x, H(x, z) + 0.2, z, sc, 1, 0.8, 1); }
    for (let i = 0; i < 26; i++) { const x = -70 + hash(i + 200) * 140, z = -10 - hash(i + 201) * 36; N.rock({ x, y: H(x, z), z, size: 0.5 + hash(i + 3) * 1.4, seed: i, moss: false, color: '#b07850' }); }
    for (let i = 0; i < 14; i++) { const x = -60 + hash(i + 300) * 120, z = -14 - hash(i + 301) * 30; N.bush({ x, y: H(x, z), z, size: 0.8 + hash(i) * 0.5, seed: i, colors: ['#7a8a4a', '#6a7a3a', '#8a9a5a'] }); }
    N.scatter({ x0: -75, x1: 75, z0: -60, z1: -9.6, h: H, kinds: { dry: 9000, grass2: 2500, hay: 1200, pebble: 1800, stone: 220, twig: 400, flowerW: 160, flowerR: 120 }, avoid: shops.map(([, , x]) => [x - 3.7, x + 3.7, -15, -7.4]), clump: true, seed: 4 });
    N.scatter({ x0: -75, x1: 75, z0: 9.6, z1: 40, h: H, kinds: { dry: 4000, pebble: 900, stone: 80, twig: 200 }, clump: true, seed: 6 });
    // a water tower on the hill behind town
    { const wt = K.group(sc); wt.position.set(-3, H(-3, -24), -24); for (const [x, z] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) K.cyl(0.12, 0.12, 7, wood, x, 0, z, wt, 8);
      K.cyl(2.4, 2.4, 3.2, K.mat('wood', '#9a6a3a', { detail: 0.4 }), 0, 7, 0, wt, 28); K.cyl(0.1, 2.6, 1.2, K.paint('#7a3a2a', { rough: 0.6 }), 0, 10.2, 0, wt, 28);
      const tl = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.9), S.textMat('CACTUS FLATS', { bg: '#9a6a3a', fg: '#fbf6ea', w: 600, h: 160, border: false })); tl.position.set(0, 8.6, 2.42); wt.add(tl); }
    // ================= poles + wires =================
    const poleM = K.mat('wood', '#6a4a30', { detail: 0.3 }), insM = K.paint('#7ab8a8', { rough: 0.2 }), wireM = K.paint('#1a1612', { rough: 0.5 });
    for (const x of [...new Set([...LP, ...BP])]) { const g = K.group(sc); g.position.set(x, 0.15, PZ); K.cyl(0.13, 0.17, PY + 0.6, poleM, 0, 0, 0, g, 12);
      K.rbox(0.16, 0.16, 1.7, 0.03, poleM, 0, PY - 0.15, 0, g); for (const dz of DZ) { K.cyl(0.06, 0.08, 0.22, insM, 0, PY - 0.07, dz, g, 10); }
      for (let k = 0; k < 4; k++) K.cyl(0.02, 0.02, 0.02, K.chrome(), 0.14, 1.2 + k * 0.4, 0, g, 6).rotation.z = Math.PI / 2;
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.12), S.textMat(x >= 0 && x !== 0 ? 'L-' + (x / 8) : 'B-' + (-x / 8), { bg: x > 0 ? '#f2c230' : '#c0c4cc', fg: '#1a1a1a', w: 120, h: 64 })); tag.position.set(0, 2.2, 0.175); g.add(tag); }
    // a wire span = a parabola between two attachment points; precomputed at many sags (switch levels per frame)
    const span = (x0, x1, z, sag) => { const pts = []; for (let i = 0; i <= 18; i++) { const t = i / 18; pts.push(new THREE.Vector3(lerp(x0, x1, t) - (x0 + x1) / 2, -4 * sag * t * (1 - t), 0)); }
      return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, 0.028, 6), wireM); };
    for (let i = 0; i < LP.length - 1; i++) for (const dz of DZ) { const g = K.group(sc); g.position.set((LP[i] + LP[i + 1]) / 2, PY + 0.15, PZ + dz); const lv = SAGS.map((s) => { const m = span(LP[i], LP[i + 1], 0, s); m.visible = false; g.add(m); return m; }); LW.push({ g, lv, i, dz }); }
    for (let i = 0; i < BP.length - 1; i++) for (const dz of DZ) { const g = K.group(sc); g.position.set((BP[i] + BP[i + 1]) / 2, PY + 0.15, PZ + dz); const m = span(BP[i], BP[i + 1], 0, 0.1); g.add(m);
      const halves = [-1, 1].map((sd) => { const hg = K.group(sc); hg.position.set(sd < 0 ? BP[i] : BP[i + 1], PY + 0.15, PZ + dz); const c = K.cyl(0.028, 0.028, 3.6, wireM, 0, -3.6, 0, hg, 6); void c; hg.visible = false; return hg; });
      BW.push({ g, m, halves, i, dz }); }
    // the proof cactus (directly under Lottie's middle wire, span 16-24) + the cowboy hat (December)
    CACT = saguaro(20, PZ, 2.85, 7); CACT.position.y = 0.15;
    HAT = K.group(sc); { const hm = K.toon({ color: '#8a5a34', kind: 'fabric', amt: 0.2 }); K.cyl(0.36, 0.36, 0.03, hm, 0, 0, 0, HAT, 24); K.cyl(0.17, 0.2, 0.22, hm, 0, 0.02, 0, HAT, 18); K.cyl(0.205, 0.205, 0.04, K.paint('#2a1a12'), 0, 0.03, 0, HAT, 18); }
    // the town Christmas tree (lights switch on), a star on top; Buck's star on his roof
    TREE = K.group(sc); TREE.position.set(...TREEP); { const tm = K.toon({ color: '#2a6a3a', kind: 'fabric', amt: 0.35 });
      K.cyl(0.25, 0.3, 0.7, K.mat('wood', '#5a3a22'), 0, 0, 0, TREE, 10); K.cyl(0.6, 0.5, 0.5, K.paint('#c0392b', { rough: 0.4 }), 0, 0, 0, TREE, 16);
      for (let k = 0; k < 5; k++) K.cyl(0, 1.55 - k * 0.27, 1.2, tm, 0, 0.55 + k * 0.72, 0, TREE, 18);
      for (let k = 0; k < 70; k++) { const y = 0.7 + (k / 70) * 3.7, r = (1.5 - (y - 0.6) * 0.34) * 0.98, a = k * 2.4; K.sphere(0.07, K.paint(['#f2c230', '#e84a4a', '#4ab0f0', '#f4f4f0'][k % 4], { rough: 0.3 }), Math.cos(a) * r, y, Math.sin(a) * r, TREE); const gb = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(['#ffd27a', '#ff6a5a', '#7ad8ff', '#ffffff'][k % 4]).multiplyScalar(1.8), toneMapped: false })); gb.position.set(Math.cos(a) * r, y, Math.sin(a) * r); gb.userData.ndSkip = true; gb.visible = false; TREE.add(gb); TREEL.push(gb); }
      for (let k = 0; k < 12; k++) { const a = k * 0.9; K.rbox(0.3, 0.25, 0.3, 0.04, K.paint(['#c0392b', '#2a62c8', '#f2c230', '#2a8a4a'][k % 4], { rough: 0.4 }), Math.cos(a) * 1.3, 0.12, Math.sin(a) * 1.3, TREE); } }
    const starShape = () => { const s = new THREE.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 0.14 : 0.34, a = Math.PI / 2 + k * Math.PI / 5; k ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 }); };
    TSTAR = new THREE.Mesh(starShape(), K.gold({ rough: 0.25 })); sc.add(TSTAR);
    BSTAR = new THREE.Mesh(starShape(), K.gold({ rough: 0.25 })); BSTAR.scale.setScalar(1.6); sc.add(BSTAR);
    // string lights along the shop fronts (Lottie's side vs Buck's side), turned on at the switch
    const bulb = (c) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.6), toneMapped: false });
    for (let x = -44; x <= 44; x += 0.5) { if (Math.abs(x) < 0.3) continue; const y = 3.0 + 0.18 * Math.sin((x % 3.5) / 3.5 * Math.PI); const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), bulb(['#ffd27a', '#ff6a5a', '#7ad8ff', '#a8ff7a'][Math.abs(Math.round(x * 2)) % 4])); m.position.set(x, y, -7.35); m.userData.ndSkip = true; m.visible = false; sc.add(m); (x > 0 ? STRL : STRB).push(m); }
    // glowing windows: one warm pane per shop per side (behind the glass)
    LOTWIN = []; BUCKWIN = [];
    shops.forEach(([, , x]) => { for (const dx of [-1.8, 1.8]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.3), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc870').multiplyScalar(1.3), toneMapped: false })); m.position.set(x + dx, 1.7, -7.52); m.userData.ndSkip = true; m.visible = false; sc.add(m); (x > 0 ? LOTWIN : BUCKWIN).push(m); } });
    // the switch-on stage with a giant lever
    { const st = K.group(sc); st.position.set(...STAGE); K.rbox(2.6, 0.5, 1.8, 0.05, K.mat('wood', '#8a5a34'), 0, 0.25, 0, st); K.rbox(0.6, 1.0, 0.4, 0.06, K.paint('#c0392b', { rough: 0.35 }), 0.7, 1.0, -0.4, st);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), S.textMat('ON|OFF', { bg: '#f2c230', fg: '#1a1a1a', w: 120, h: 60 })); lb.position.set(0.7, 1.2, -0.19); st.add(lb);
      LEVER = K.group(st); LEVER.position.set(0.7, 1.45, -0.2); K.cyl(0.03, 0.03, 0.6, K.chrome(), 0, 0, 0, LEVER, 8); K.sphere(0.07, K.paint('#1a1a1a'), 0, 0.6, 0, LEVER); }
    // Lottie's ladder + Buck's winch
    LADDER = K.group(sc); { for (const s of [-0.25, 0.25]) K.cyl(0.03, 0.03, 4.2, K.mat('wood', '#c89a5a'), s, 0, 0, LADDER, 6); for (let k = 0; k < 12; k++) { const r = K.cyl(0.02, 0.02, 0.5, K.mat('wood', '#c89a5a'), 0, 0.3 + k * 0.33, 0, LADDER, 6); r.rotation.z = Math.PI / 2; r.position.set(0, 0.3 + k * 0.33, 0); } }
    LADDER.position.set(8.0, 0.15, PZ + 0.75); LADDER.rotation.x = -0.18;
    WINCH = K.group(sc); { K.rbox(0.8, 0.7, 0.6, 0.06, K.paint('#2a62c8', { rough: 0.3 }), 0, 0.35, 0, WINCH); const dr = K.cyl(0.22, 0.22, 0.5, K.chrome(), 0, 0.85, 0, WINCH, 18); dr.rotation.x = Math.PI / 2; dr.position.set(0, 0.85, 0.25);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.2), S.textMat('TIGHT-O', { bg: '#f2c230', fg: '#2a62c8', w: 200, h: 64 })); lb.position.set(0, 0.4, 0.31); WINCH.add(lb); WINCH.userData.drum = dr; }
    WINCH.position.set(-7.0, 0.15, -3.4);
    // lamps (3): town tree glow, warm lamps along the street (used at night)
    LAMPS = [K.lamp(TREEP[0], 3.0, TREEP[2] + 1.6, { color: '#ffc070', intensity: 16, distance: 14, glowS: 0.01 }), K.lamp(18.5, 4.3, -5.0, { color: '#ffc880', intensity: 9, distance: 12, glowS: 0.6 }), K.lamp(-9, 4.3, -5.0, { color: '#ffc880', intensity: 9, distance: 12, glowS: 0.6 }), K.lamp(33.5, 4.3, -5.0, { color: '#ffc880', intensity: 9, distance: 12, glowS: 0.6 })];
    // ================= cast =================
    LOT = K.stick({ jacket: '#f08a24', pants: '#2a4a7a', hat: 'hardhat', hatColor: '#f2c230', vest: '#d8e830', belt: '#3a2418', gloves: '#c8a050', hairStyle: 'ponytail', hair: '#8a3a1e', build: 'kid' }, { key: 'lottie' });
    MAR = K.stick({ jacket: '#2a6a7a', pants: '#2a2a30', hat: 'hardhat', hatColor: '#f4f4f0', tie: '#c0392b', glasses: true, hairStyle: 'bun', hair: '#c8c0b8', badge: true, collar: '#ffffff' }, { key: 'marlene' });
    BUCK = K.stick({ jacket: '#a83a3a', pants: '#3a2a1e', hat: 'cowboy', hatColor: '#2a1a12', moustache: '#5a3a1e', scarf: '#f2c230', belt: '#2a1a12', vest: '#4a3a2a', build: 'stout' }, { key: 'buck' });
    HEN = K.animal('chicken', { name: 'clucky', scale: 2.1 });
    CROWD = S.extras(7, { x0: 0, len: 12, z: 1.2, spread: 3, seed: 30, stillShare: 1 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const night = f >= 894, dec = f >= 654, aug = f >= 555 && f < 654;
    // ---------- wire sag (Lottie) + swing (hook) ----------
    let sagL = 2.6; if (dec) sagL = 2.25; if (f >= F.PULLED11 - 6) sagL = lerp(2.25, 1.55, sm(F.PULLED11 - 6, F.TIGHT11 + 4, f));
    const lvl = SAGS.reduce((b, s, i) => (Math.abs(s - sagL) < Math.abs(SAGS[b] - sagL) ? i : b), 0);
    const swing = f < 555 ? 0.45 * Math.sin(f * 0.16) * (f < 120 ? 1 : 0.6) : 0;
    LW.forEach((w) => { w.lv.forEach((m, k) => { m.visible = k === lvl; }); w.g.rotation.x = w.i === 1 && w.dz === 0 ? swing : swing * 0.15 * (w.i === 1 ? 1 : 0); });
    // Buck: tight, humming from "meanwhile", snapping on the three pings
    BW.forEach((w, k) => { const snapF = F.PINGS[k % 3] + Math.floor(k / 3) * 2; const snapped = f >= snapF; w.m.visible = !snapped;
      const hum = f >= F.HUM - 10 && !snapped ? 0.05 * Math.sin(f * 2.7 + k) : 0; w.m.position.y = hum; w.m.scale.y = 1 + hum * 6;
      w.halves.forEach((h, s) => { h.visible = snapped; if (!snapped) return; const t = (f - snapF) / 30; const ang = (Math.PI / 2) * (1 - Math.exp(-t * 4) * Math.cos(t * 12)); h.rotation.set(0, 0, (s ? 1 : -1) * (Math.PI / 2 - ang)); });
      if (snapped && f < snapF + 10) K.sparks(f, snapF, snapF + 9, [(BP[w.i] + BP[w.i + 1]) / 2, PY, PZ + w.dz], { dir: [0, -1, 0.3], rate: 8, speed: 4 }); });
    // ---------- the hen ----------
    { let x = 12, y = 0, z = PZ, yaw = Math.PI / 2, mode = 'sit', expr = 'happy', flap = false, look = 0, vis = true;
      if (f < 555) { const p = new THREE.Vector3(0, -sagL * 1.0 + 0.15, 0).applyAxisAngle(new THREE.Vector3(1, 0, 0), swing); x = 12; y = PY + 0.15 + p.y - 0.02; z = PZ + p.z; mode = 'sit'; expr = f >= F.HAMMOCK && f < 300 ? 'shock' : 'happy'; flap = Math.abs(Math.cos(f * 0.16)) > 0.9;
        if (f >= F.CLUCKY - 6) { look = -0.5; expr = 'happy'; } }
      else if (f < 894) { x = 18.6; y = 0.15; z = PZ + 1.2; yaw = 0.4; mode = f < 654 ? 'stand' : 'beg'; expr = f >= 654 ? 'sad' : 'neutral'; }
      else if (f < F.CLUCKY14 - 10) { x = TREEP[0] - 1.9; y = 0.15; z = TREEP[2] + 2.0; yaw = -2.6; mode = f >= F.FLIPPED ? 'jump' : 'stand'; expr = 'happy'; flap = f >= F.FLIPPED; }
      else { const u = sm(F.CLUCKY14 - 10, F.CLUCKY14 + 8, f); x = lerp(TREEP[0] - 1.9, TREEP[0], u); z = lerp(TREEP[2] + 2.0, TREEP[2], u); y = lerp(0.15, 4.75, u) + Math.sin(Math.PI * u) * 0.8; mode = u < 1 ? 'jump' : 'sit'; flap = u < 1; yaw = 0; expr = 'happy'; }
      HEN.set(f, { mode, x, y, z, yaw, expr, flap, look }); HEN.root.visible = vis; }
    TSTAR.visible = f < F.CLUCKY14 - 4; TSTAR.position.set(TREEP[0] - 0.34 * 0, TREEP[1] + 4.55, TREEP[2]); TSTAR.position.x = TREEP[0]; TSTAR.rotation.y = 0;
    { const fall = sm(F.LAND - 22, F.LAND, f); const g = (f - (F.LAND - 22)) / 22; const yy = f < F.LAND - 22 ? 8.15 : f < F.LAND ? lerp(8.15, 2.2, g * g) : 2.2;
      BSTAR.position.set(BHOUSE - 0.15 + fall * 0.3, yy, f < F.LAND - 22 ? -7.55 : lerp(-7.55, -5.2, Math.min(1, g * 1.2))); BSTAR.rotation.set(0, 0, f >= F.LAND - 22 && f < F.LAND ? g * 5 : f >= F.LAND ? 0.3 : 0); }
    // ---------- cactus hat (December proof) ----------
    HAT.visible = f >= F.HAT7 - 6 && f < 894; { const u = e3((f - F.HAT7 + 6) / 10); HAT.position.set(20, 0.15 + 2.85 + 0.24 + (1 - u) * 1.2, PZ); HAT.rotation.y = 0.4; }
    // ---------- lights on / off ----------
    const on = night && f >= F.SWITCH; const buckOff = f >= F.PINGS[2] + 2;
    STRL.forEach((m) => { m.visible = on; }); STRB.forEach((m, k) => { m.visible = on && !buckOff && !(f >= F.PINGS[0] && k % 3 === 0) && !(f >= F.PINGS[1] && k % 3 === 1); });
    LOTWIN.forEach((m) => { m.visible = night; }); BUCKWIN.forEach((m) => { m.visible = night && !buckOff; });
    TREEL.forEach((b) => { b.visible = on; });
    LAMPS[0].base = on ? 16 : 0.0; LAMPS[1].base = night ? 9 : 0; LAMPS[2].base = night && !buckOff ? 9 : 0; LAMPS[3].base = night ? 9 : 0; LAMPS.forEach((l) => { l.light.intensity = l.base; if (l.glow) l.glow.visible = l.base > 0; });
    LEVER.rotation.z = on ? -0.9 : 0.6; if (f >= F.FLIPPED - 4 && f < F.SWITCH) LEVER.rotation.z = lerp(0.6, -0.9, sm(F.FLIPPED - 4, F.SWITCH, f));
    WINCH.visible = f >= 300 && f < 555; WINCH.userData.drum.rotation.y = f * 0.4;
    LADDER.visible = f < 555;
    // ---------- Lottie ----------
    { let x = 8.6, z = PZ + 1.6, yaw = -0.3, k, vis = true, y = 0.15;
      if (f < 213) k = [[0, 'cheer', { expr: 'grin' }], [F.HAMMOCK - 3, 'idle', { expr: 'deadpan' }], [F.FORTY, 'shrug', { expr: 'deadpan' }]];
      else if (f < 300) { x = 7.6; z = PZ + 1.3; yaw = 2.6; k = [[213, 'reach', { expr: 'deadpan', R: [0.6, -0.4, 'open'], L: [0.5, -0.3, 'open'] }], [F.LEFT - 3, 'hips', { expr: 'smile' }]]; }
      else if (f < 462) { x = 9.4; z = PZ + 2.2; yaw = -0.9; k = [[300, 'idle', { expr: 'neutral' }], [F.LAUGHED - 2, 'idle', { expr: 'deadpan' }], [F.DROOPY4 + 4, 'shrug', { expr: 'deadpan' }]]; }
      else if (f < 894) { x = 19.0; z = PZ + 2.0; yaw = -0.6; k = [[462, 'think', { expr: 'neutral' }], [F.SHRINK - 4, 'hips', { expr: 'smug' }]]; if (f < 555) { x = 13.2; z = PZ + 1.8; } }
      else { x = TREEP[0] + 3.4; z = 0.4; yaw = -0.4; k = [[894, 'idle', { expr: 'neutral' }], [F.GLOWED - 3, 'cheer', { expr: 'grin' }], [F.CHEER - 3, 'celebrate', { expr: 'laugh' }], [F.NICER, 'hips', { expr: 'proud' }]]; }
      LOT.set(T.act(f, k, { seed: 3, blink: blink(3) }), { x, y, z, yaw }); LOT.root.visible = vis; }
    // ---------- Marlene ----------
    { let x = 10.6, z = PZ + 3.0, yaw = -1.2, k, y = 0.15, vis = f < 462 || (f >= 728 && f < 794) || f >= 894;
      if (f < 462) k = [[0, 'idle', { expr: 'stern' }], [F.HAMMOCK - 4, 'angry', { expr: 'yell', talk: true }], [F.FORTY - 3, 'point', { expr: 'angry' }], [F.LAUGHED, 'laugh', { expr: 'laugh' }]];
      else if (f < 894) { x = 21.2; z = PZ + 1.5; yaw = -1.8; k = [[728, 'think', { expr: 'confused', talk: true }]]; }
      else { x = STAGE[0] + 0.1; z = STAGE[2] + 0.2; y = 0.65; yaw = 0.1; k = [[894, 'idle', { expr: 'smile' }], [F.FLIPPED - 4, 'reach', { expr: 'excited', R: [0.7, -0.5, 'open'] }], [F.SWITCH, 'cheer', { expr: 'grin' }], [F.PING1, 'shock', { expr: 'shock' }], [F.CHEER - 2, 'clap', { expr: 'grin' }]]; }
      MAR.set(T.act(f, k, { seed: 5, blink: blink(5) }), { x, y, z, yaw }); MAR.root.visible = vis; }
    // ---------- Buck ----------
    { let x = -7.8, z = -2.6, yaw = -2.4, k, y = 0.15, vis = (f >= 300 && f < 462) || (f >= 794 && f < 894) || f >= 894;
      if (f < 462) k = [[300, 'push', { expr: 'gloat', R: [0.6, 0.05 + 0.15 * Math.sin(f * 0.4), 'open'] }], [F.PERFECT - 3, 'hips', { expr: 'smug' }], [F.LAUGHED, 'laugh', { expr: 'laugh' }]];
      else if (f < 894) { x = -10.4; z = PZ + 1.4; yaw = 0.4; k = [[794, 'hips', { expr: 'smug' }], [F.HEADACHE - 3, 'point', { expr: 'proud' }]]; }
      else { x = BHOUSE + 0.15; z = -5.2; yaw = 0.3; k = [[894, 'hips', { expr: 'proud' }], [F.PING1, 'shock', { expr: 'shock' }], [F.DARK, 'scared', { expr: 'scared' }], [F.CHEER, 'facepalm', { expr: 'pained' }], [F.BSTAR - 3, 'shock', { expr: 'shock' }], [F.LAND, 'shock', { expr: 'dazed' }]]; }
      BUCK.set(T.act(f, k, { seed: 7, blink: blink(7) }), { x, y, z, yaw }); BUCK.root.visible = vis; }
    // ---------- crowd ----------
    CROWD.forEach((e, k) => { const r = e.r; const vis = (f >= 407 && f < 462) || f >= 894; const x = 1.5 + (k % 4) * 2.2 + (k > 3 ? 1.1 : 0), z = 0.2 + (k > 3 ? 2.2 : 0) + (k % 2) * 0.5;
      const keys = f < 894 ? [[0, 'laugh', { expr: 'laugh' }], [430 + k * 3, 'point', { expr: 'laugh' }]] : [[0, 'idle', { expr: 'smile' }], [F.SWITCH, 'cheer', { expr: 'excited' }], [F.PING1 + k, 'shock', { expr: 'shock' }], [F.CHEER - 2 + k, 'celebrate', { expr: 'laugh' }]]; const fl = f >= F.CHEER - 4;
      r.set(T.act(f, keys, { seed: 30 + k, blink: blink(30 + k) }), { x: f < 894 ? 6 + (k % 4) * 1.4 : x, y: 0.0, z: f < 894 ? PZ + 3.2 + (k > 3 ? 1.3 : 0) : z, yaw: f < 894 ? -0.4 + (k % 3) * 0.3 : fl ? Math.PI / 2 + 0.3 : Math.PI - 0.3 + (k % 3) * 0.3 }); r.root.visible = vis; });
    // breath clouds on the coldest night
    if (night) for (const c of [LOT, MAR, BUCK]) { if (!c.root.visible) continue; const p = c.root.position; K.steam(f, [p.x + 0.15, p.y + 1.65, p.z + 0.2], { rate: 1.5, life: 30, size: 0.25, rise: 0.3, color: '#e8f0ff', seed: Math.round(p.x * 7), alpha: 0.5 }); }

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.05) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P2 = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y, p.z], [p.x, p.y + h, p.z]]; };
    const hp = HEN.root.position, HENP = [[hp.x - 0.5, hp.y - 0.1, hp.z - 0.4], [hp.x + 0.5, hp.y + 0.8, hp.z + 0.4]];
    if (sh(0, 56)) {              // 1. hook: the droopy wires + Clucky swinging, Lottie cheering below (wide, push)
      cam = K.fit([...HENP, ...P2(LOT), [10.5, PY - 0.5, PZ], [13.5, PY - 0.5, PZ]], { yaw: lerp(74, 82, u), pitch: 4, fov: 42 * K.push(u, 0.05), margin: 1.08, maxDist: 8 });
    } else if (sh(56, 111)) {     // 2. glide along with the swinging hen (full, follows her arc)
      cam = K.fit([...HENP, [11, PY - 0.6, PZ], [13, PY - 0.6, PZ]], { yaw: lerp(62, 72, u), pitch: 8, fov: 40, margin: 1.35, maxDist: 6 });
    } else if (sh(111, 172)) {    // 3. "A hammock for crows!" Marlene roars (full, punch on crows)
      cam = ofs(K.fit([...P2(MAR), ...P2(LOT)], { yaw: lerp(60, 68, u), pitch: 6, fov: 40 * K.punch(f, F.CROWS, 0.16, 6), margin: 1.2, maxDist: 6 }), shk(F.CROWS, 0.02));
    } else if (sh(172, 213)) {    // 4. forty miles, all droopy: high glide along the whole line (wide crane)
      cam = { pos: [lerp(36, 24, e3(u)), lerp(9, 10.5, u), 10], look: [lerp(16, 8, e3(u)), 3.6, PZ], fov: 46 }; dof = { focus: 16, cinf: 3 };
    } else if (sh(213, 300)) {    // 5. the youngest on the crew leaves them droopy (full, push)
      cam = K.fit([...P2(LOT), [8, 0.15, PZ], [8, 3.6, PZ]], { yaw: lerp(56, 64, u), pitch: 6, fov: 42 * K.push(u, 0.06), margin: 1.15, maxDist: 7 });
    } else if (sh(300, 360)) {    // 6. Big Buck cranks his wires tight (full, track)
      cam = K.fit([...P2(BUCK), [-7.0, 0.15, -3.4], [-8, 4.5, PZ]], { yaw: lerp(70, 80, u), pitch: 8, fov: 42, margin: 1.12, maxDist: 7 });
    } else if (sh(360, 407)) {    // 7. low along the guitar-string wires: "Perfect." (low angle glide)
      cam = { pos: [lerp(-1, -4, e3(u)), 1.0, 2.2], look: [lerp(-12, -16, u), PY - 0.6, PZ], fov: 44 }; dof = { focus: 10, cinf: 4 };
    } else if (sh(407, 462)) {    // 8. the town laughs: "Droopy Lottie!" (wide)
      cam = K.fit([...P2(LOT), ...CROWD.flatMap((e) => P2(e.r)), ...P2(MAR)], { yaw: lerp(70, 78, u), pitch: 8, fov: 44, margin: 1.05, maxDist: 8.5 });
    } else if (sh(462, 556)) {    // 9. Clucky dreams of being the star: glide from the hen on the wire to the tree (follow)
      const a = HENP[0], b = [TREEP[0], 4.6, TREEP[2]]; cam = K.fit([HENP[0], HENP[1], [lerp(a[0], b[0], e3(u)), lerp(3, 4.4, u), PZ], [TREEP[0] - 1.4, 0.2, TREEP[2]], b], { yaw: lerp(60, 84, e3(u)), pitch: 4, fov: 44, margin: 1.1, maxDist: 9 });
    } else if (sh(556, 600)) {    // 10. then something weird happened (wide on the proof span, hot August)
      cam = K.fit([[17, PY, PZ], [23, PY, PZ], [20, 0.15, PZ], ...P2(LOT)], { yaw: lerp(84, 78, u), pitch: 6, fov: 44, margin: 1.06, maxDist: 9 });
    } else if (sh(600, 654)) {    // 11. August: the wire touches the cactus (insert-full, push)
      cam = { pos: [20.4, 3.3, PZ + 5.0 - u * 0.3], look: [20, 2.6, PZ], fov: 36 }; dof = { focus: 5, cinf: 7 };
    } else if (sh(654, 728)) {    // 12. MIST: December — a whole cowboy hat between wire and cactus (same angle, wider)
      cam = { pos: [20.6, 3.5, PZ + 5.2 - u * 0.3], look: [20, 2.8, PZ], fov: 36 }; dof = { focus: 5.2, cinf: 7 };
    } else if (sh(728, 794)) {    // 13. "Is the cactus shrinking?" Marlene measures it (full, two-shot)
      cam = K.fit([...P2(MAR), [20, 0.15, PZ], [20, 3.6, PZ], ...P2(LOT)], { yaw: lerp(60, 52, u), pitch: 6, fov: 40, margin: 1.12, maxDist: 8 });
    } else if (sh(794, 850)) {    // 14. meanwhile: Buck's wires hum (low, looking up the line at dusk)
      cam = { pos: [-12, 1.0, -1.6], look: [lerp(-17, -20, u), PY - 0.3, PZ], fov: 42 }; dof = { focus: 7, cinf: 5 };
    } else if (sh(850, 894)) {    // 15. Buck admires his humming wires (full, push)
      cam = K.fit([...P2(BUCK), [-8, PY, PZ], [-12, PY, PZ]], { yaw: lerp(76, 70, u), pitch: 8, fov: 42 * K.push(u, 0.06), margin: 1.15, maxDist: 9 });
    } else if (sh(894, 963)) {    // 16. MIST: Christmas Eve, the coldest night — everyone at the tree (wide)
      cam = K.fit([...P2(MAR, 2.5), ...CROWD.flatMap((e) => P2(e.r)), [TREEP[0], 5, TREEP[2]], ...P2(LOT)], { yaw: lerp(96, 88, u), pitch: 10, fov: 46, margin: 1.03, maxDist: 9 });
    } else if (sh(963, 1013)) {   // 17. Marlene flips the switch (full on the stage, punch on "switch")
      cam = ofs(K.fit([...P2(MAR, 2.6), [STAGE[0] + 0.9, 1.5, STAGE[2] - 0.4], [STAGE[0] - 1, 0.6, STAGE[2] + 0.6]], { yaw: lerp(160, 168, u), pitch: 10, fov: 40 * K.punch(f, F.SWITCH, 0.12, 6), margin: 1.2, maxDist: 6 }), shk(F.SWITCH, 0.02));
    } else if (sh(1013, 1070)) {  // 18. Lottie's wires pull tight like a belt (glide along the line)
      cam = { pos: [lerp(26, 18, e3(u)), 2.4, 3.8], look: [lerp(16, 10, e3(u)), 4.3, PZ], fov: 44 }; dof = { focus: 10, cinf: 4 };
    } else if (sh(1070, 1134)) {  // 19. her side glows (wide, crane down onto Lottie)
      cam = K.fit([...P2(LOT), [TREEP[0], 5, TREEP[2]], [16, 3, -7.4]], { yaw: lerp(80, 90, u), pitch: lerp(14, 8, u), fov: 46, margin: 1.03, maxDist: 9 });
    } else if (sh(1134, 1182)) {  // 20. Buck's wires: nowhere left to go (low on the pole, shaking)
      cam = ofs({ pos: [-14, 3.8, -1.6], look: [-16, PY - 0.2, PZ], fov: 40 }, [0.01 * Math.sin(f * 3), 0.01 * Math.cos(f * 3.3), 0]); dof = { focus: 4, cinf: 6 };
    } else if (sh(1182, 1212)) {  // 21. PING PING PING (wide on Buck's line, shake on each ping, punch on the last)
      cam = ofs({ pos: [-14, 4.0, 6], look: [-18, 4.6, PZ], fov: 50 * K.punch(f, F.PINGS[2], 0.16, 6) }, shk(f >= F.PINGS[2] ? F.PINGS[2] : f >= F.PINGS[1] ? F.PINGS[1] : F.PINGS[0], 0.06));
    } else if (sh(1212, 1253)) {  // 22. half the town goes dark: whip across the street from Buck's side to Lottie's
      cam = { pos: [lerp(-8, 4, e3(u)), 3.0, 7.5], look: [lerp(-14, 4, e3(u)), 2.6, -6], fov: 50, mb: u < 0.4 ? 1 : 0.4 }; dof = { focus: 12, cinf: 3 };
    } else if (sh(1253, 1329)) {  // 23. "Droopy Lottie!" — much nicer this time (full, crowd)
      cam = K.fit([...P2(LOT), ...CROWD.slice(0, 4).flatMap((e) => P2(e.r))], { yaw: lerp(56, 66, u), pitch: 8, fov: 42, margin: 1.08, maxDist: 7.5 });
    } else if (sh(1329, 1378)) {  // 24. Clucky flies up and becomes the star on the tree (follow up)
      cam = K.fit([...HENP, [TREEP[0], 1.6, TREEP[2]], [TREEP[0], 5.4, TREEP[2]]], { yaw: lerp(70, 80, u), pitch: lerp(4, 10, u), fov: 42, margin: 1.12, maxDist: 8 });
    } else {                      // 25. Buck's star falls into his hat — ends on the impact
      cam = ofs(K.fit([...P2(BUCK, 2.1), [BSTAR.position.x, Math.min(BSTAR.position.y, 6.5) + 0.4, BSTAR.position.z]], { yaw: lerp(76, 82, u), pitch: 4, fov: 40 * K.punch(f, F.LAND, 0.14, 6), margin: 1.1, maxDist: 6 }), shk(F.LAND, 0.05));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 4 };
    K.mist(f, 549, 12); K.mist(f, 648, 12); K.mist(f, 888, 12);
    // ---------- graphics ----------
    K.badge(f, F.FORTY, '40 MILES · ALL DROOPY', { sx: 0.42, sy: 0.17 }, { icon: 'down', f1: 300 });
    K.badge(f, F.PERFECT, 'TIGHT ✓', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: 407 });
    K.badge(f, F.AUGUST, 'AUGUST · 104°F', [20, 3.9, PZ], { icon: 'up', f1: 654 });
    K.badge(f, F.DECEMBER, 'DECEMBER · 30°F', [20, 4.5, PZ], { icon: 'down', f1: 728 });
    K.badge(f, F.COLDEST, 'COLDEST NIGHT · 9°F', { sx: 0.42, sy: 0.17 }, { style: 'stamp', icon: 'warn', f1: 1013 });
    K.badge(f, F.GLOWED - 4, 'ROOM TO SHRINK', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: 1134 });
    K.badge(f, F.NOWHERE, 'NO ROOM', { sx: 0.42, sy: 0.17 }, { style: 'stamp', icon: 'x', f1: 1212 });
    K.emote(f, F.HAMMOCK, 'anger', MAR, { dur: 30 });
    K.emote(f, F.DREAM, 'heart', () => [HEN.root.position.x, HEN.root.position.y + 0.9, HEN.root.position.z], { dur: 30 });
    K.emote(f, F.SHRINK - 6, 'q', MAR, { dur: 30 });
    K.emote(f, F.PING1, 'bang', BUCK, { dur: 26 });
    K.emote(f, F.LAND, 'stars', BUCK, { dur: 12, size: 1.1 });
    // ---------- light: golden July, cooler December afternoon, dusk, deep blue Christmas night ----------
    let Lt;
    if (!dec) Lt = K.light('golden', { az: 70, el: 34, exposure: 1.1, sat: 0.9, ink: 0.5 });
    else if (f < 794) Lt = K.light('golden', { az: 75, el: 20, exposure: 1.05, sat: 0.8, ink: 0.5, sun: '#ffd8b0', skyHor: '#f4d0b0' });
    else if (!night) Lt = K.light('golden', { az: 80, el: 7, exposure: 1.0, sat: 0.85, ink: 0.5, sun: '#ff9a60', skyHor: '#ff9a7a', skyTop: '#5a5a9a' });
    else Lt = K.light('night', { az: 80, el: 35, exposure: on ? 1.25 : 1.1, ink: 0.55, cardTint: '#ffe8d0' });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
