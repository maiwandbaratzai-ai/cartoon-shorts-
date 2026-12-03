// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Shoe Stores Only Show One Shoe" — invented story, engine 11: The Loophole (SCRIPTS.md §000).
// Thief Dex ("Grab and go!") empties every shop window of both shoes, forty pairs a night; Bonbon the dachshund wears four
// sneakers and only wants one slipper to chew. Gold sneakers, a shoe-shaped car, a bowling-alley closet; the boot, ballet and
// clown shops (honk, honk); cousin Ricky's truck, two hundred pairs; boots in the bath; the sheriff's bells, Dex in socks.
// One rainy night he robs quiet old Mr. Pell: every buyer comes back hopping — every shoe is a left shoe. Mr. Pell points at
// his window: one shoe each, rights in the back. Dex walks home in circles; Bonbon gets forty shoes to chew, all left.
// Real why: stores display only one shoe of each pair (the mate stays in the stockroom) so a thief grabs a useless single.
import { TOTAL, LINES, wf } from './leftshoe_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, DEX, DEXG, DEXS, PELL, SHER, RICK, BUY = [], DOG, EXTRAS, STACK, CAR, TRUCK, TUB, BELL, PILE, SHOPS = {}, DISP = [], SINGLE = [], RIGHTS, DOGSHOES = [];
const SZ = -7.3;                 // shop window display line (z)
const SHOPX = { palace: -6, boots: 2, ballet: 10, clown: 18, pell: -14 };
const CX = 60;                   // Dex's bowling-alley closet (interior)
const STAND = [-4, 5.2];         // the sunrise sale stand (south sidewalk)

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { STOLE: W(0, 'stole'), FORTY: W(0, 'forty'), DOG: W(0, 'dog'), FOUR: W(0, 'four'), BOTH: W(1, 'both'), GRAB1: W(1, 'grab'), RUN: W(1, 'run'),
      GRAB2: W(2, 'grab'), GOLD: W(2, 'gold'), CAR: W(2, 'shoeshaped'), CLOSET: W(2, 'bowlingalley'), BONBON: W(3, 'bonbon'), SLIPPER: W(3, 'slipper'), NO: W(3, 'no'),
      BOOT: W(4, 'boot'), BALLET: W(4, 'ballet'), CLOWN: W(4, 'clown'), HONK: W(4, 'honk'), RICKY: W(5, 'ricky'), TRUCK: W(5, 'truck'), TWO: W(5, 'two'),
      PAIR6: W(6, 'pair'), HOUR: W(6, 'hour'), BATH: W(6, 'bath'), SHERIFF: W(7, 'sheriff'), BELLS: W(7, 'bells'), TIPTOED: W(7, 'tiptoed'), SOCKS: W(7, 'socks'),
      HIDE: W(8, 'hide'), RIGHT8: W(8, 'right'), RAINY: W(9, 'rainy'), ROBBED: W(9, 'robbed'), PELL: W(9, 'pell'), GRAB3: W(9, 'grab'),
      SOLD: W(10, 'sold'), SUNRISE: W(10, 'sunrise'), BUYER: W(10, 'buyer'), HOPPING: W(10, 'hopping'), LEFT11: W(11, 'left'),
      POINTED: W(12, 'pointed'), ONE12: W(12, 'one'), RIGHTS: W(12, 'rights'), BACK: W(12, 'back'), WALKED: W(13, 'walked'), LEFT13: W(13, 'left'), CIRCLES: W(13, 'circles'),
      HOW: W(14, 'how'), ONE14: W(14, 'one'), BONBON2: W(15, 'bonbon'), CHEW: W(15, 'chew'), ALL: W(15, 'all') };
    F.RAIN0 = 768; F.SUN0 = 884;
    // ---------- a shoe (left or right: the toe bulges to the big-toe side) ----------
    const sole = K.paint('#f4efe4', { rough: 0.5 }), lace = K.paint('#ffffff', { rough: 0.6 });
    const makeShoe = (col, left, parent, s = 1) => { const g = K.group(parent || sc), up = K.paint(col, { rough: 0.35 }), sd = left ? 1 : -1;
      K.rbox(0.3, 0.04, 0.12, 0.02, sole, 0, 0.02, 0, g); const toe = K.sphere(0.065, up, 0.1, 0.06, 0.015 * sd, g, 1.1, 0.7, 1.0); void toe;
      K.rbox(0.2, 0.11, 0.105, 0.04, up, -0.03, 0.09, 0, g); K.rbox(0.07, 0.08, 0.11, 0.03, up, -0.1, 0.17, 0, g);
      for (let k = 0; k < 3; k++) K.rbox(0.012, 0.008, 0.08, 0.003, lace, 0.0 + k * 0.035, 0.15 - k * 0.012, 0, g);
      K.sphere(0.02, K.paint('#1a1a1a'), 0.04, 0.09, 0.055 * sd, g, 1, 1, 0.3);
      g.scale.setScalar(s); g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g; };
    const COLS = ['#d0302a', '#2a62c8', '#f2c230', '#3a9a4a', '#e86aa8', '#f08a24', '#7a4a2a', '#1a1a1a'];
    // ================= Main Street at night: shops with glowing windows, signs, displays =================
    const G = K.group();
    S.street({ len: 90, width: 7, sidewalk: 4, x0: 0, crossings: [6] }, G);
    const shopDefs = [['pell', "PELL'S SHOES", '#7a6a9a', '#2a3a5a'], ['palace', 'SHOE PALACE', '#c86a4a', '#7a1e2a'], ['boots', 'BOOTS', '#a8603e', '#3a2418'], ['ballet', 'BALLET', '#e8b0c8', '#a83a6a'], ['clown', 'CLOWN SHOES', '#f2c230', '#d0302a']];
    for (const [k, name, col, sig] of shopDefs) { const x = SHOPX[k]; const b = S.building({ w: 7.6, d: 7, floors: 2, color: col, gable: k === 'pell' ? 'step' : k === 'ballet' ? 'bell' : 'flat', shop: name, signBg: sig, signFg: '#fff4d0', awning: [sig, '#f4efe4'], shutters: '#2a3a4a', flowers: true, seed: x + 40 }, G); b.position.set(x, 0.15, -7.5);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd890').multiplyScalar(1.05) })); gl.position.set(x, 1.3, -7.56); G.add(gl);
      // display case: wooden plinth + two glass shelves
      K.rbox(5.0, 0.5, 0.5, 0.04, K.mat('wood', '#5a3420'), x, 0.4, SZ, G); for (const y of [0.67, 1.27]) K.rbox(5.0, 0.04, 0.46, 0.01, K.glass ? K.glass() : K.paint('#cfe8f4', { rough: 0.05 }), x, y, SZ, G);
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.3), S.textMat(k === 'pell' ? 'ONE OF|EACH' : 'NEW|IN!', { bg: '#fdf6e4', fg: sig, w: 180, h: 60 })); tag.position.set(x + 2.0, 1.8, SZ + 0.24); G.add(tag); }
    // displays (pairs on the shelves): DISP[k] = { shop, shoes: [L, R], vis }
    for (const k of ['palace', 'boots', 'ballet', 'clown', 'pell']) for (let r = 0; r < 2; r++) for (let j = 0; j < 4; j++) { const x = SHOPX[k] - 1.8 + j * 1.2, y = r ? 1.29 : 0.69, col = k === 'clown' ? '#d0302a' : k === 'ballet' ? '#f4b0c8' : k === 'boots' ? '#6a3a1e' : k === 'pell' ? '#c0392b' : COLS[(j + r * 3) % 8];
      const s = k === 'clown' ? 1.5 : 1; const L = makeShoe(col, true, sc, s), R = makeShoe(col, false, sc, s); L.position.set(x - 0.12, y, SZ); R.position.set(x + 0.12, y, SZ); L.rotation.y = R.rotation.y = -0.4; DISP.push({ k, L, R, x, y, r, j }); }
    // street furniture: lamps, bins, benches, planters, trees, parked cars, a hydrant-free curb, a bus stop sign
    for (const x of [-18, -2, 14]) { const l = S.streetLamp(G, true); l.position?.set?.(x, 0.15, -4.0); }
    for (const x of [-10, 6, 22]) { const l = S.streetLamp(G, true); l.position?.set?.(x, 0.15, 4.0); }
    { const b = S.bin(G); b.position?.set?.(-9.8, 0.15, -4.5); const p = S.planter(G); p.position?.set?.(6, 0.15, -4.6); const bn = S.bench(G); bn.position?.set?.(14.5, 0.15, -4.6); const p2 = S.planter(G); p2.position?.set?.(-17.5, 0.15, -4.6); }
    const cc = ['#2a6a9a', '#e8e8ec', '#3a7a4a', '#7a4a9a'];
    for (let k = 0; k < 4; k++) { const c = S.car({ kind: k === 2 ? 'van' : 'hatch', color: cc[k], seed: k + 7 }, G); c.g.position.set([-30, -24, 26, 32][k], 0, 2.3); }
    const far = [['BAKERY', '#e8c88a'], [null, '#a8c0d0'], ['HATS', '#c8a8d8'], ['PIZZA', '#d88a6a'], [null, '#b8c8a0'], ['TOYS', '#e8b07a'], ['BANK', '#c8b8a0']];
    far.forEach(([s2, c], k) => { const b = S.building({ w: 7.6, d: 6, floors: 2 + (k % 2), color: c, gable: k % 2 ? 'pitched' : 'flat', shop: s2, shutters: '#2a4a6a', flowers: true, seed: k + 50 }, G); b.position.set(-24 + k * 8, 0.15, 7.5); b.rotation.y = Math.PI;
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(k % 2 ? '#ffc070' : '#ffd090').multiplyScalar(1.05) })); gl.position.set(-24 + k * 8, 1.4, 7.56); gl.rotation.y = Math.PI; G.add(gl); });
    for (const x of [-28, 28]) { const t = S.tree({ h: 4.4, seed: x + 60, colors: ['#3a5a2a', '#2f4a26', '#4a6a30'] }, G); t.position.set(x, 0.15, -5); }
    N.scatter({ x0: -40, x1: 40, z0: -7.4, z1: 7.4, h: (x, z) => (Math.abs(z) > 3.5 ? 0.15 : 0.01), kinds: { leaf: 1500, pebble: 900, twig: 120 }, seed: 9 });
    N.mountains({ radius: 120, count: 9, h: 18, arc: [Math.PI * 1.15, Math.PI * 1.85], seed: 6, rock: '#4a4a5a', rock2: '#3a3a48' });
    // the sale stand (sunrise)
    K.rbox(2.2, 0.08, 0.8, 0.03, K.mat('wood', '#8a5a34'), STAND[0], 0.95, STAND[1], G); for (const [a, b] of [[-1, -0.3], [1, -0.3], [-1, 0.3], [1, 0.3]]) K.cyl(0.04, 0.04, 0.8, K.mat('wood', '#5a3420'), STAND[0] + a, 0.15, STAND[1] + b, G, 6);
    { const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.5), S.textMat('SHOES $5|NO RETURNS', { bg: '#f4ead2', fg: '#c0392b', w: 320, h: 100 })); sg.position.set(STAND[0], 1.3, STAND[1] - 0.42); sg.rotation.y = Math.PI; G.add(sg); }
    // Mr. Pell's stockroom boxes (RIGHTS) beside his door
    RIGHTS = K.group(G); for (let k = 0; k < 9; k++) { const b = K.rbox(0.5, 0.3, 0.4, 0.03, K.paint('#c8a070', { rough: 0.7 }), SHOPX.pell + 2.6 + (k % 3) * 0.52, 0.3 + Math.floor(k / 3) * 0.31, SZ + 0.05, RIGHTS); void b; const l = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.16), S.textMat('RIGHT', { bg: '#c8a070', fg: '#2a1a12', w: 120, h: 48, border: false })); l.position.set(SHOPX.pell + 2.6 + (k % 3) * 0.52, 0.32 + Math.floor(k / 3) * 0.31, SZ + 0.26); RIGHTS.add(l); }
    S.bake(G);
    // ================= Dex's bowling-alley closet (x = CX): long room, shoe walls, a bathtub, the shoe car =================
    const C = K.group();
    const woodF = K.mat('wood', '#a8703a', { detail: 0.4 }), wallC = K.mat('plaster', '#3a5a7a', { detail: 0.6 });
    K.slab(CX - 3.5, CX + 3.5, -0.1, 0, -16, 5, woodF, C, false);
    for (let z = -15.5; z < 5; z += 1.1) K.slab(CX - 0.6, CX + 0.6, 0.001, 0.006, z, z + 0.05, K.paint('#5a3420'), C, false);
    K.slab(CX - 3.7, CX - 3.5, 0, 4, -16, 5, wallC, C); K.slab(CX + 3.5, CX + 3.7, 0, 4, -16, 5, wallC, C); K.slab(CX - 3.7, CX + 3.7, 0, 4, -16.2, -16, wallC, C); K.slab(CX - 3.7, CX + 3.7, 4, 4.15, -16.2, 5, K.mat('wood', '#2a1a10'), C, false);
    for (const sx of [-1, 1]) for (let r = 0; r < 5; r++) { const x = CX + sx * 3.2; K.slab(x - 0.3, x + 0.3, 0.25 + r * 0.7, 0.3 + r * 0.7, -15, 3, K.mat('wood', '#6a4028'), C);
      for (let z = -14.7; z < 2.8; z += 0.32) { const col = COLS[Math.floor(hash(z * 7 + r + sx) * 8)]; const sh = makeShoe(col, hash(z + r) > 0.5, C, 0.8); sh.position.set(x, 0.3 + r * 0.7, z); sh.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2; } }
    for (let z = -14; z < 3; z += 3.5) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.35), S.textMat(['SNEAKERS', 'BOOTS', 'GOLD ONLY', 'MONDAYS', 'TUESDAYS'][Math.floor((z + 14) / 3.5)], { bg: '#f2c230', fg: '#2a1a12', w: 280, h: 70 })); p.position.set(CX - 3.45, 3.65, z); p.rotation.y = Math.PI / 2; C.add(p); }
    { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), S.textMat("DEX'S CLOSET", { bg: '#2a1a12', fg: '#f2c230', w: 480, h: 120 })); p.position.set(CX, 3.3, -15.95); C.add(p); }
    K.cyl(1.2, 1.2, 0.02, K.toon({ color: '#8a2a2e', kind: 'fabric', amt: 0.3 }), CX, 0, -5, C, 32); K.cyl(0.9, 0.9, 0.025, K.toon({ color: '#f2c230', kind: 'fabric' }), CX, 0, -5, C, 32);
    // a gold chandelier
    { K.cyl(0.02, 0.02, 0.6, K.gold(), CX, 3.4, -5, C, 6); const r = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.04, 8, 24), K.gold()); r.rotation.x = Math.PI / 2; r.position.set(CX, 3.4, -5); C.add(r); }
    S.bake(C);
    TUB = K.group(sc); TUB.position.set(CX + 0.9, 0, -7.5); { const w = K.paint('#f6f2ea', { rough: 0.15 }); K.rbox(1.7, 0.6, 0.85, 0.25, w, 0, 0.42, 0, TUB); K.rbox(1.5, 0.05, 0.65, 0.2, K.paint('#8ad0f0', { rough: 0.05 }), 0, 0.68, 0, TUB); for (const [a, b] of [[-0.7, -0.3], [0.7, -0.3], [-0.7, 0.3], [0.7, 0.3]]) K.sphere(0.07, K.gold(), a, 0.08, b, TUB); for (let k = 0; k < 8; k++) K.sphere(0.07 + hash(k) * 0.05, K.paint('#ffffff', { rough: 0.3 }), -0.6 + hash(k + 3) * 1.2, 0.72, -0.25 + hash(k + 5) * 0.5, TUB); }
    // the shoe-shaped car (glossy red high-top on wheels, gold laces, chrome headlights)
    CAR = K.group(sc); { const red = K.paint('#d0302a', { rough: 0.2 }), ch = K.chrome();
      K.rbox(3.0, 0.3, 1.4, 0.12, K.paint('#f4efe4', { rough: 0.3 }), 0, 0.45, 0, CAR); K.sphere(0.75, red, 0.8, 0.75, 0, CAR, 1.1, 0.55, 0.9); K.rbox(1.7, 0.9, 1.3, 0.3, red, -0.5, 1.05, 0, CAR); K.rbox(0.9, 0.5, 1.25, 0.2, red, -1.0, 1.7, 0, CAR);
      for (let k = 0; k < 4; k++) K.rbox(0.07, 0.05, 1.1, 0.02, K.gold({ rough: 0.2 }), 0.15 - k * 0.3, 1.45 - k * 0.07, 0, CAR);
      K.rbox(0.6, 0.35, 1.32, 0.05, K.paint('#1f2a36', { rough: 0.05, metal: 0.4 }), 0.1, 1.2, 0, CAR); for (const z of [-0.45, 0.45]) K.sphere(0.1, ch, 1.55, 0.7, z, CAR, 0.5, 1, 1);
      for (const x of [-1.0, 1.0]) for (const z of [-0.72, 0.72]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.12, 10, 24), K.paint('#1a1a1a', { rough: 0.6 })); w.position.set(x, 0.36, z); CAR.add(w); const hb = K.cyl(0.2, 0.2, 0.1, ch, 0, 0, 0, CAR, 18); hb.rotation.x = Math.PI / 2; hb.position.set(x, 0.36, z); }
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.14), S.textMat('GRAB-N-GO', { bg: '#f2c230', fg: '#1a1a1a', w: 200, h: 56, border: false })); pl.position.set(1.62, 0.5, 0); pl.rotation.y = Math.PI / 2; CAR.add(pl);
      CAR.traverse((o) => { if (o.isMesh) o.castShadow = true; }); }
    // Dex's carried stack: shoe boxes + loose shoes on top
    STACK = K.group(sc); for (let k = 0; k < 6; k++) { K.rbox(0.42, 0.16, 0.3, 0.02, K.paint(['#e8742a', '#2a62c8', '#d0302a', '#3a9a4a', '#f2c230', '#7a4a9a'][k], { rough: 0.6 }), (hash(k) - 0.5) * 0.08, k * 0.165, 0, STACK); }
    for (let k = 0; k < 4; k++) { const s = makeShoe(COLS[k + 2], k % 2 === 0, STACK, 0.9); s.position.set(-0.12 + (k % 2) * 0.22, 1.0 + Math.floor(k / 2) * 0.12, 0); s.rotation.y = 0.4 * k; }
    // Ricky's truck: an orange van with a pile of shoe boxes on the roof rack
    TRUCK = S.car({ kind: 'van', color: '#e8742a', seed: 9 }); { for (let k = 0; k < 14; k++) K.rbox(0.45, 0.2, 0.32, 0.02, K.paint(COLS[k % 8], { rough: 0.6 }), -1.6 + (k % 7) * 0.5, 1.75 + Math.floor(k / 7) * 0.21, (hash(k) - 0.5) * 0.4, TRUCK.g);
      const tp = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.32), S.textMat("RICKY'S HAULING", { bg: '#1a1a1a', fg: '#f2c230', w: 400, h: 90, border: false })); tp.position.set(0, 1.1, 0.93); TRUCK.g.add(tp); }
    // the sheriff's brass bell over the boots shop door
    BELL = K.group(sc); { const b = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.24, 20, 1, true), K.gold({ rough: 0.2 })); b.position.y = -0.12; BELL.add(b); K.sphere(0.04, K.gold(), 0, -0.25, 0, BELL); K.rbox(0.03, 0.2, 0.03, 0.01, K.paint('#2a2a2a'), 0, 0.05, 0, BELL); }
    BELL.position.set(SHOPX.boots + 2.6, 2.45, -7.25);
    // the final pile of forty left shoes (Bonbon's dinner) + the stolen forty for the sale
    PILE = K.group(sc); for (let k = 0; k < 28; k++) { const s = makeShoe('#c0392b', true, PILE, 1.0); s.position.set((hash(k) - 0.5) * 1.4, 0.02 + Math.floor(k / 9) * 0.1, (hash(k + 7) - 0.5) * 0.9); s.rotation.set(hash(k + 1) * 0.6 - 0.3, hash(k + 2) * 6.28, hash(k + 3) * 0.6 - 0.3); }
    for (let k = 0; k < 6; k++) { const s = makeShoe('#c0392b', true, sc, 1.0); SINGLE.push(s); }
    // lamps (max 4): two street pools, the closet chandelier, Pell's doorway
    K.lamp(-2, 4.3, -4.0, { color: '#ffb860', intensity: 22, distance: 15, glowS: 0.9 });
    K.lamp(SHOPX.pell, 3.0, -5.6, { color: '#ffd090', intensity: 14, distance: 12, glowS: 0.6 });
    K.lamp(14, 4.3, -4.0, { color: '#ffb860', intensity: 18, distance: 14, glowS: 0.9 });
    K.lamp(CX, 3.1, -4, { color: '#ffd8a0', intensity: 16, distance: 18, glowS: 0.8 });
    // ================= cast =================
    const dexO = { jacket: '#2a2a3a', pants: '#3a3a4a', hat: 'beanie', hatColor: '#1a1a1a', hairStyle: 'short', hair: '#1a1a1a', scarf: '#c0392b', gloves: '#1a1a1a', belt: '#3a2418', moustache: '#1a1a1a' };
    DEX = K.stick({ ...dexO, boots: '#2a2018' }, { key: 'dex' });
    DEXG = K.stick({ ...dexO, boots: '#f2c230', bowtie: '#f2c230', vest: '#c8a030' }, { key: 'dexg' });
    DEXS = K.stick({ ...dexO, boots: '#f4f4f0' }, { key: 'dexs' });
    PELL = K.stick({ jacket: '#7a5a3a', pants: '#3a3a4a', vest: '#2a4a6a', bowtie: '#c0392b', glasses: true, moustache: '#e8e4e0', hairStyle: 'short', hair: '#e8e4e0', apron: '#e8dcc0', collar: '#ffffff', build: 'stout' }, { key: 'pell' });
    SHER = K.stick({ jacket: '#c8a060', pants: '#3a2a1e', hat: 'cowboy', hatColor: '#5a3a22', badge: true, tie: '#2a2a3a', moustache: '#5a3420', belt: '#2a1a12' }, { key: 'sher' });
    RICK = K.stick({ jacket: '#e8742a', pants: '#2a3a5a', hat: 'cap', cap: '#2a7a4a', hairStyle: 'spiky', hair: '#5a3420', scarf: '#f2c230', pockets: true, belt: '#3a2418' }, { key: 'rick' });
    for (let k = 0; k < 3; k++) BUY.push(K.stick({ jacket: ['#7a4a9a', '#3a7a4a', '#2a6a9a'][k], pants: '#2c3e5a', hat: ['beanie', 'cap', null][k], hatColor: '#f2c230', cap: '#c0392b', hairStyle: ['bun', 'short', 'curly'][k], hair: ['#8a5a34', '#1a1a1a', '#c8c0b8'][k], scarf: ['#f08a24', null, '#c0392b'][k], glasses: k === 2, boots: '#c0392b' }, { key: 'buy' + k }));
    DOG = K.animal('dog', { name: 'bonbon', color: '#8a4a24', scale: 0.85 });
    { const balls = DOG.root.children.filter((m) => m.isMesh && m.geometry.type === 'SphereGeometry').sort((a, b) => b.geometry.parameters.radius - a.geometry.parameters.radius); const feet = balls.filter((m) => m.geometry.parameters.radius < 0.12).slice(0, 4);
      const sn = K.paint('#d0302a', { rough: 0.3 }); for (const m of feet) { m.material = sn; m.scale.set(1.5, 1.2, 2.2); DOGSHOES.push(m); } }
    EXTRAS = S.extras(5, { x0: -26, len: 52, z: 5.6, spread: 0.8, seed: 21 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const closet = (f >= 184 && f < 379) || (f >= 570 && f < 634);
    const rainy = f >= F.RAIN0 && f < F.SUN0, sunrise = f >= F.SUN0;
    // ---------- shop displays: all pairs until the morning; Pell's window only ever has ONE shoe each; robbed windows empty ----------
    DISP.forEach((d) => { let vis = true;
      if (d.k === 'palace' && f >= F.GRAB1 - 2 && f < F.SUN0) vis = !(d.j <= Math.floor((f - F.GRAB1 + 2) / 6));
      if (d.k === 'palace' && f >= 184 && f < F.SUN0) vis = false;
      if (['boots', 'ballet', 'clown'].includes(d.k) && f >= ({ boots: F.BOOT, ballet: F.BALLET, clown: F.CLOWN })[d.k] + 6 && f < F.SUN0) vis = false;
      const single = d.k === 'pell' || f >= F.HOW - 6;
      d.L.visible = vis; d.R.visible = vis && !single; if (single && vis) d.L.position.x = d.x; else d.L.position.x = d.x - 0.12;
      if (d.k === 'pell' && f >= F.ROBBED && f < F.POINTED - 30) d.L.visible = false; });
    // ---------- Dex: which rig ----------
    const rig = f < 184 ? DEX : (f >= 634 && f < 772) ? DEXS : DEXG; for (const r of [DEX, DEXG, DEXS]) r.root.visible = r === rig;
    let dx = 0, dz = 0, dy = 0, dyaw = 0, dk = [[0, 'idle', {}]], carry = false;
    if (f < 101) { dx = SHOPX.palace - 1.5 + f * 0.065; dz = -3.0; dyaw = Math.PI / 2 - 0.3; carry = true; dk = [[0, 'run', { expr: 'gloat', item: 'box' }]]; }
    else if (f < 184) { const u = sm(F.GRAB1 - 10, F.RUN, f); dx = SHOPX.palace - 1.2 + u * 1.8; dz = SZ + 1.0 + (f > F.RUN ? (f - F.RUN) * 0.06 : 0); dyaw = f < F.RUN ? Math.PI : Math.PI / 2; carry = f >= F.RUN - 4;
      dk = [[101, 'sneak', { expr: 'smug' }], [F.BOTH - 3, 'point', { expr: 'grin' }], [F.GRAB1 - 3, 'grab', { expr: 'gloat' }], [F.RUN - 3, 'run', { expr: 'gloat', item: 'box' }]]; if (f >= F.RUN) dx = SHOPX.palace + 0.6 + (f - F.RUN) * 0.08; }
    else if (f < 379) { dx = CX - 0.6; dz = 0.8; dyaw = 0.4; dk = [[184, 'cheer', { expr: 'laugh', talk: true }], [F.GOLD - 3, 'point', { expr: 'smug', look: [0.3, -0.6] }], [F.CAR - 3, 'hips', { expr: 'gloat' }], [F.CLOSET - 3, 'celebrate', { expr: 'excited' }], [F.BONBON, 'cross', { expr: 'smug' }], [F.NO - 3, 'stop', { expr: 'stern' }]]; }
    else if (f < 488) { const seg = f < F.BALLET - 4 ? 'boots' : f < F.CLOWN - 4 ? 'ballet' : 'clown', f0 = { boots: 379, ballet: F.BALLET - 4, clown: F.CLOWN - 4 }[seg]; const uu = f - f0;
      dx = SHOPX[seg] - 1.0 + Math.max(0, uu - 10) * 0.09; dz = SZ + 1.1 + Math.max(0, uu - 10) * 0.04; dyaw = uu < 10 ? Math.PI : Math.PI / 2; carry = uu >= 10; dk = [[f0, 'grab', { expr: 'gloat' }], [f0 + 10, 'run', { expr: 'laugh', item: 'box' }]]; }
    else if (f < 570) { dx = 8.6; dz = 1.2; dyaw = -0.6; dk = [[488, 'cheer', { expr: 'laugh' }], [F.TWO - 3, 'point', { expr: 'gloat' }]]; }
    else if (f < 634) { dx = CX + 0.9; dz = -7.5; dy = 0.28; dyaw = Math.PI / 2; dk = [[570, 'sit', { expr: 'smug' }], [F.BATH - 4, 'sit', { expr: 'gloat', R: [0.5, 0.4, 'open'] }]]; }
    else if (f < 733) { const u = sm(F.TIPTOED - 6, 733, f); dx = SHOPX.boots - 2.4 + u * 2.0; dz = SZ + 1.3; dyaw = Math.PI / 2; dk = [[634, 'idle', { expr: 'smug' }], [F.TIPTOED - 4, 'sneak', { expr: 'gloat' }]]; }
    else if (f < 772) { dx = SHOPX.boots - 0.2; dz = SZ + 1.6; dyaw = 0.2; dk = [[733, 'shrug', { expr: 'smug' }]]; }
    else if (f < F.SUN0) { const u = sm(F.GRAB3 - 3, F.SUN0, f); dx = SHOPX.pell - 0.8 + u * 4; dz = SZ + 1.0 + u * 3; dyaw = f < F.GRAB3 ? Math.PI : Math.PI / 2; carry = f >= F.GRAB3;
      dk = [[772, 'sneak', { expr: 'smug' }], [F.ROBBED - 3, 'grab', { expr: 'gloat' }], [F.GRAB3 - 3, 'run', { expr: 'laugh', item: 'box', talk: true }]]; }
    else if (f < 1001) { dx = STAND[0]; dz = STAND[1] + 0.8; dyaw = Math.PI; dk = [[F.SUN0, 'show', { expr: 'grin', R: [0.5, 0.0, 'money'] }], [F.SUNRISE, 'cheer', { expr: 'laugh', R: [0.5, 0.4, 'money'] }], [F.HOPPING - 3, 'shock', { expr: 'shock' }]]; }
    else if (f < 1147) { dx = SHOPX.pell + 0.8; dz = SZ + 2.4; dyaw = Math.PI - 0.4; dk = [[1001, 'shock', { expr: 'shock' }], [F.POINTED + 6, 'facepalm', { expr: 'pained', sweat: true }]]; }
    else if (f < 1219) { const a = (f - 1147) * 0.09; dx = -1.0 + Math.cos(a) * 1.1; dz = 0.4 + Math.sin(a) * 1.1; dyaw = -a; dk = [[1147, 'walk', { expr: 'dazed' }]]; }
    else { dx = SHOPX.pell + 3.0; dz = -2.0; dyaw = 0.2; dk = [[1219, 'facepalm', { expr: 'sad' }], [F.BONBON2, 'shock', { expr: 'shock' }]]; }
    rig.set(T.act(f, dk, { seed: 3, blink: blink(3) }), { x: dx, z: dz, y: dy, yaw: dyaw, seat: 0.5 });
    STACK.visible = carry; if (carry) { STACK.position.set(dx + Math.sin(dyaw) * 0.42, 1.02 + 0.04 * Math.abs(Math.sin(f * 0.6)), dz + Math.cos(dyaw) * 0.42); STACK.rotation.y = dyaw; }
    // ---------- Bonbon (four red sneakers) ----------
    { let x = dx - 1.0, z = dz + 0.3, yaw = dyaw, mode = 'run', expr = 'happy', y = 0.15, vis = true;
      if (f < 101) { x = dx - 1.3; z = -2.4; yaw = Math.PI / 2; y = 0.0; }
      else if (f < 184) { x = SHOPX.palace + 1.6; z = SZ + 1.6; mode = f >= F.RUN ? 'run' : 'wag'; yaw = f >= F.RUN ? Math.PI / 2 : -2.6; if (f >= F.RUN) x += (f - F.RUN) * 0.08; }
      else if (f < 379) { x = CX + 0.6; z = 1.4; y = 0; yaw = -0.6; mode = f >= F.SLIPPER - 6 && f < F.NO + 10 ? 'beg' : 'sit'; expr = f >= F.NO ? 'sad' : 'happy'; }
      else if (f < 488) { x = dx - 0.9; z = dz + 0.4; yaw = Math.PI / 2; mode = 'run'; }
      else if (f < 570) { x = 7.0; z = 1.9; y = 0.0; mode = 'wag'; yaw = 0.4; }
      else if (f < 634) { x = CX + 0.2; z = -6.4; y = 0; mode = 'sleep'; }
      else if (f < 772) { x = dx - 0.8; z = dz + 0.4; mode = f >= F.TIPTOED - 4 ? 'walk' : 'sit'; yaw = Math.PI / 2; }
      else if (f < F.SUN0) { x = dx - 0.9; z = dz + 0.5; mode = f >= F.GRAB3 ? 'run' : 'sit'; yaw = Math.PI / 2; expr = 'neutral'; }
      else if (f < 1001) { x = STAND[0] + 1.6; z = STAND[1] + 0.6; mode = 'sit'; yaw = -2.6; }
      else if (f < 1147) { x = SHOPX.pell + 1.8; z = SZ + 2.0; mode = 'sit'; yaw = 2.6; expr = 'neutral'; }
      else if (f < 1219) { x = -1.0; z = 0.4; y = 0.0; mode = 'sit'; yaw = Math.PI; expr = 'happy'; }
      else { x = SHOPX.pell + 3.0 + 0.0; z = -3.2; mode = f >= F.CHEW - 4 ? 'eat' : 'wag'; yaw = Math.PI / 2 + 0.5; expr = 'happy'; }
      if (closet) y = 0;
      DOG.set(f, { mode, x, z, y, yaw, expr, visible: vis, wag: true }); }
    PILE.visible = f >= 1219; PILE.position.set(SHOPX.pell + 3.8, 0.15, -3.0);
    // ---------- the stolen forty at the stand (sunrise) ----------
    SINGLE.forEach((s, k) => { s.visible = f >= F.SUN0 && f < 1147; s.position.set(STAND[0] - 0.8 + k * 0.3, 1.0, STAND[1] + (k % 2) * 0.15); s.rotation.set(0, -Math.PI / 2 + 0.2, 0); if (f >= F.LEFT11 - 40 && f < 1147) s.rotation.y = Math.PI + 0.1 * k; });
    // ---------- the car, the tub, the truck, the bell ----------
    CAR.visible = f >= 184 && f < 379; { const u = e3((f - F.CAR + 12) / 20); CAR.position.set(CX - 1.5, 0, -4.5 - (1 - u) * 7); CAR.rotation.y = -Math.PI / 2 + 0.2; }
    TUB.visible = closet;
    TRUCK.g.visible = f >= 488 && f < 570; { const u = e3((f - F.TRUCK + 18) / 20); TRUCK.g.position.set(10.5 + (1 - u) * 8, 0, 0.8); TRUCK.g.rotation.y = Math.PI; TRUCK.wheels?.forEach((w) => { w.rotation.z = u * 6; }); }
    BELL.rotation.z = f >= F.BELLS - 4 ? 0.4 * Math.sin((f - F.BELLS) * 0.5) * Math.exp(-Math.max(0, f - F.BELLS) * 0.04) : 0; BELL.visible = f >= F.BELLS - 6 || f < 0;
    { const u = e3((f - F.BELLS + 6) / 8); BELL.scale.setScalar(Math.max(0.01, f >= F.BELLS - 6 ? u : 0.01)); }
    // ---------- Ricky, the sheriff, Mr. Pell, buyers ----------
    RICK.root.visible = f >= 488 && f < 570; RICK.set(T.act(f, [[488, 'wave', { expr: 'grin' }], [F.TWO - 3, 'cheer', { expr: 'laugh' }]], { seed: 5, blink: blink(5) }), { x: 7.9, z: 2.2, y: 0, yaw: -0.3 });
    SHER.root.visible = f >= 634 && f < 772; SHER.set(T.act(f, [[634, 'reach', { expr: 'stern', R: [0.4, 0.8, 'open'] }], [F.BELLS, 'hips', { expr: 'proud' }], [F.SOCKS, 'think', { expr: 'confused' }], [733, 'cross', { expr: 'stern' }]], { seed: 9, blink: blink(9) }), { x: SHOPX.boots + 2.0, z: SZ + 1.4, y: 0.15, yaw: -0.3 });
    PELL.root.visible = f >= 772 && f < 1219;
    PELL.set(T.act(f, [[772, 'idle', { expr: 'deadpan' }], [F.GRAB3, 'idle', { expr: 'deadpan' }], [F.POINTED - 3, 'point', { expr: 'deadpan' }], [F.RIGHTS - 3, 'pointL', { expr: 'deadpan' }], [F.BACK + 10, 'hips', { expr: 'smile' }]], { seed: 11, blink: blink(11) }),
      { x: SHOPX.pell + 1.6, z: SZ + 0.9, y: 0.15, yaw: f >= F.POINTED - 3 && f < F.RIGHTS - 3 ? -1.4 : f >= F.RIGHTS - 3 && f < 1147 ? 1.1 : 0.3 });
    BUY.forEach((b, k) => { const on = f >= F.SUN0 && f < 1001; b.root.visible = on; if (!on) return; const hop = f >= F.HOPPING - 4;
      const bx = STAND[0] - 1.6 + k * 1.6 + (hop ? 0 : 0), bz = STAND[1] - 1.2 - (hop ? 0 : 0) + (hop ? Math.max(0, 30 - (f - F.HOPPING)) * 0.06 : 0);
      b.set(T.act(f, [[F.SUN0, 'reach', { expr: 'smile', R: [0.5, 0, 'money'] }], [F.BUYER - 3, 'stroll', { expr: 'neutral' }], [F.HOPPING - 4, 'jump', { expr: 'angry' }]], { seed: 20 + k, blink: blink(20 + k) }), { x: bx, z: bz, y: 0.15 + (hop ? Math.abs(Math.sin((f + k * 7) * 0.35)) * 0.3 : 0), yaw: Math.PI * (hop ? 1 : 0) + (k - 1) * 0.3 }); });
    K.set.extrasFrame(f, EXTRAS, K.T); EXTRAS.forEach((e) => { e.r.root.visible = f >= F.SUN0; });
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (fs, amp = 0.04) => { let d = [0, 0]; for (const q of fs) { const v = K.shake(f, q, amp, 7); d = [d[0] + v[0], d[1] + v[1]]; } return [d[0], d[1], 0]; };
    const B2 = (p, h = 1.95) => [[p.x, p.y, p.z], [p.x, p.y + h, p.z]];
    const rp = rig.root.position, dp = DOG.root.position, pp = PELL.root.position;
    const DG = [[dp.x - 0.5, dp.y, dp.z], [dp.x + 0.5, dp.y + 0.7, dp.z]];
    if (sh(0, 52)) {            // 1. hook: tracking alongside Dex running with the stack, Bonbon in four sneakers (frame 0 mid-run)
      cam = K.fit([...B2(rp), ...DG, [rp.x + 0.6, 1.2, rp.z]], { yaw: lerp(64, 72, u), pitch: 7, fov: 40, margin: 1.0, maxDist: 5 });
    } else if (sh(52, 101)) {   // 2. low on the four red sneakers, then up to the shop windows behind (crane)
      cam = K.fit([...DG, ...B2(rp)], { yaw: lerp(112, 98, e3(u)), pitch: lerp(4, 10, u), fov: 42, margin: 1.1, maxDist: 6 });
    } else if (sh(101, 184)) {  // 3. the window display: both shoes of every pair — grab two, run (full, push)
      cam = K.fit([...B2(rp), [SHOPX.palace - 1.8, 0.6, SZ], [SHOPX.palace + 1.8, 1.4, SZ], ...DG], { yaw: lerp(84, 92, u), pitch: 7, fov: 40 * K.push(u, 0.06), margin: 1.0, maxDist: 6 });
    } else if (sh(184, 240)) {  // 4. Dex's closet: gold sneakers, the shoe car rolls in (wide down the alley)
      cam = K.fit([...B2(rp), [CAR.position.x, 0, CAR.position.z - 1.4], [CAR.position.x, 1.9, CAR.position.z + 1.4], ...DG], { yaw: lerp(80, 88, u), pitch: 9, fov: 44, margin: 1.05, maxDist: 8 });
    } else if (sh(240, 289)) {  // 5. the bowling-alley closet: glide back down the long room
      cam = { pos: [CX + 0.3, 1.7, lerp(4.4, 3.4, e3(u))], look: [CX, 1.4, -10], fov: 50 }; dof = { focus: 4, cinf: 4 };
    } else if (sh(289, 379)) {  // 6. Bonbon begs for a slipper; Dex says no (two-shot)
      cam = K.fit([...B2(rp), ...DG], { yaw: lerp(55, 65, u), pitch: 7, fov: 40, margin: 1.25, maxDist: 6 });
    } else if (sh(379, F.BALLET - 4)) { // 7. boot shop: grab and run (tracking)
      cam = K.fit([...B2(rp), [SHOPX.boots, 1.4, SZ], ...DG], { yaw: lerp(80, 72, u), pitch: 8, fov: 42, margin: 1.0, maxDist: 6 }); cam.mb = 0.6;
    } else if (sh(F.BALLET - 4, F.CLOWN - 4)) { // 8. ballet shop (whip along the street)
      cam = K.fit([...B2(rp), [SHOPX.ballet, 1.4, SZ], ...DG], { yaw: lerp(96, 88, u), pitch: 8, fov: 42, margin: 1.0, maxDist: 6 }); cam.mb = 0.6;
    } else if (sh(F.CLOWN - 4, 488)) { // 9. clown shop: giant honking shoes (punch on honk)
      cam = K.fit([...B2(rp), [SHOPX.clown, 1.4, SZ], ...DG], { yaw: lerp(70, 62, u), pitch: 8, fov: 42 * K.punch(f, F.HONK, 0.1, 6), margin: 1.0, maxDist: 6 });
    } else if (sh(488, 570)) {  // 10. Ricky's truck backs up with two hundred pairs (wide, glide)
      cam = K.fit([[TRUCK.g.position.x - 2.4, 0, 0.8], [TRUCK.g.position.x + 2.4, 2.3, 0.8], ...B2(rp), ...B2(RICK.root.position), ...DG, [SHOPX.ballet, 1.2, SZ]], { yaw: lerp(96, 104, e3(u)), pitch: 11, fov: 44, margin: 1.05, maxDist: 12 });
    } else if (sh(570, 634)) {  // 11. Dex in the bathtub in his boots (full on the tub, push)
      cam = K.fit([[TUB.position.x - 1.0, 0, TUB.position.z], [TUB.position.x + 1.0, 0.8, TUB.position.z], ...B2(rp, 1.4), ...DG], { yaw: lerp(70, 62, u), pitch: 12, fov: 40 * K.push(u, 0.06), margin: 1.2, maxDist: 6 });
    } else if (sh(634, 690)) {  // 12. the sheriff hangs a bell on the door (full)
      cam = K.fit([...B2(SHER.root.position), [BELL.position.x, 2.6, BELL.position.z], ...B2(rp), [SHOPX.boots - 2, 0.6, SZ]], { yaw: lerp(64, 74, u), pitch: 8, fov: 40, margin: 1.05, maxDist: 7 });
    } else if (sh(690, 733)) {  // 13. Dex tiptoes past in socks (low tracking on the socks)
      cam = K.fit([...B2(rp), ...DG, [rp.x + 1, 0, rp.z]], { yaw: lerp(110, 100, u), pitch: 4, fov: 40, margin: 1.2, maxDist: 6 });
    } else if (sh(733, 772)) {  // 14. "Shops can't hide shoes, right?" smug close-up
      const hp = rig.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + 0.35, hp.y + 0.05, hp.z + 1.9 - 0.15 * u], look: [hp.x, hp.y - 0.3, hp.z], fov: 40 }; dof = { focus: 1.9, cinf: 12 };
    } else if (sh(772, 830)) {  // 15. rainy night: quiet Mr. Pell's window (wide, slow push)
      cam = K.fit([...B2(rp), ...B2(pp), [SHOPX.pell - 2, 0, SZ], [SHOPX.pell + 2, 2.2, SZ]], { yaw: lerp(88, 82, u), pitch: 8, fov: 44, margin: 1.0, maxDist: 7 });
    } else if (sh(830, F.SUN0)) { // 16. grab and go — Mr. Pell doesn't even look up (follow Dex running out)
      cam = K.fit([...B2(rp), ...B2(pp), ...DG], { yaw: lerp(64, 52, e3(u)), pitch: 8, fov: 42, margin: 1.12, maxDist: 9 }); cam.mb = 0.6;
    } else if (sh(F.SUN0, 940)) { // 17. sunrise: Dex sells all forty at the stand (wide)
      cam = K.fit([...B2(rp), ...BUY.flatMap((b) => B2(b.root.position)), [STAND[0], 1.3, STAND[1]]], { yaw: lerp(-80, -90, u), pitch: 9, fov: 44, margin: 1.08, maxDist: 9 });
    } else if (sh(940, 1001)) { // 18. every buyer comes back hopping (full, punch)
      cam = K.fit([...BUY.flatMap((b) => B2(b.root.position)), ...B2(rp)], { yaw: lerp(-100, -92, u), pitch: 7, fov: 42 * K.punch(f, F.HOPPING, 0.1, 6), margin: 1.12, maxDist: 8 });
    } else if (sh(1001, 1046)) { // 19. insert: the forty shoes — every single one a LEFT shoe
      cam = { pos: [STAND[0] - 0.1, 2.3, STAND[1] + 2.1 - 0.15 * u], look: [STAND[0], 1.0, STAND[1]], fov: 40 }; dof = { focus: 2.4, cinf: 14 };
    } else if (sh(1046, 1100)) { // 20. Mr. Pell points at his window: one shoe each (two-shot)
      cam = K.fit([...B2(pp), ...B2(rp), [SHOPX.pell - 2.4, 0.4, SZ], [SHOPX.pell + 2.4, 1.6, SZ]], { yaw: lerp(76, 84, u), pitch: 8, fov: 42, margin: 1.08, maxDist: 8 });
    } else if (sh(1100, 1147)) { // 21. ...rights in the back (glide to the RIGHT boxes)
      cam = K.fit([...B2(pp), [SHOPX.pell + 2.4, 0, SZ], [SHOPX.pell + 3.8, 1.3, SZ], ...B2(rp)], { yaw: lerp(70, 58, e3(u)), pitch: 8, fov: 40, margin: 1.15, maxDist: 7 });
    } else if (sh(1147, 1219)) { // 22. Dex walks in circles in two left shoes (high, orbiting)
      cam = K.fit([[-2.2, 0, -0.8], [0.2, 0, 1.6], ...B2(rp), ...DG], { yaw: lerp(70, 100, u), pitch: lerp(26, 20, u), fov: 42, margin: 1.0, maxDist: 6 });
    } else if (sh(1219, 1287)) { // 23. morning street: every window shows one shoe (crane down the street)
      cam = K.fit([[SHOPX.pell - 3, 0, SZ], [SHOPX.boots + 3, 3, -7.5], ...B2(rp)], { yaw: lerp(70, 80, u), pitch: lerp(16, 10, u), fov: 46, margin: 1.04, maxDist: 14 });
    } else {                     // 24. Bonbon chewing forty left shoes — ends on the chomp
      cam = ofs(K.fit([...DG, [PILE.position.x - 0.8, 0.15, PILE.position.z], [PILE.position.x + 0.8, 0.6, PILE.position.z], ...B2(rp)], { yaw: lerp(80, 72, u), pitch: 9, fov: 40 * K.punch(f, TOTAL - 6, 0.14, 6), margin: 1.15, maxDist: 7 }), shk([TOTAL - 6], 0.04));
    }
    if (closet) { cam.pos[0] = clamp(cam.pos[0], CX - 2.5, CX + 2.5); cam.pos[1] = Math.min(cam.pos[1], 3.7); cam.pos[2] = Math.min(cam.pos[2], 4.8); }
    else { cam.pos[2] = clamp(cam.pos[2], -6.6, 7.0); }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (rainy) K.rain(f, [cam.look[0], 1.5, cam.look[2]], { area: 10, count: 500, speed: 1.2, len: 0.3, slant: 0.1, alpha: 0.5 });
    if (TUB.visible) K.steam(f, [TUB.position.x, 0.9, TUB.position.z], { rate: 4, size: 0.4, rise: 0.4, seed: 3 });
    if (f < 184 || (f >= 379 && f < 488)) K.puff(f, Math.floor(f / 9) * 9, rp.x - 0.3, rp.z, 4, 0.25, '#b8a890');
    if (f >= F.HOPPING && f < 1001) for (const b of BUY) K.puff(f, F.HOPPING + 8 * Math.floor((f - F.HOPPING) / 8), b.root.position.x, b.root.position.z, 4, 0.25, '#d8c8a8');
    if (f >= TOTAL - 6) K.puff(f, TOTAL - 6, dp.x + 0.3, dp.z, 6, 0.3, '#d8c8a8');
    if (f >= F.SUN0 + 30 && f < F.SUN0 + 60) K.sparks(f, F.SUN0 + 30, F.SUN0 + 40, [STAND[0], 1.6, STAND[1]], { dir: [0, 1, 0], rate: 4, speed: 0.4 });
    K.mist(f, 178, 12); K.mist(f, 373, 12); K.mist(f, 564, 12); K.mist(f, 628, 12); K.mist(f, 766, 14); K.mist(f, 878, 14); K.mist(f, 1141, 12);
    // ---------- graphics ----------
    K.badge(f, F.FORTY, '40 PAIRS A NIGHT', { sx: 0.42, sy: 0.2 }, { icon: 'up', f1: 101 });
    K.badge(f, F.BOTH, 'BOTH SHOES ON SHOW', { sx: 0.42, sy: 0.2 }, { icon: 'warn', f1: 184 });
    K.badge(f, F.CLOSET, 'BOWLING-ALLEY CLOSET', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: 289 });
    K.badge(f, F.TWO, '200 PAIRS', { sx: 0.42, sy: 0.2 }, { icon: 'up', f1: 570 });
    K.badge(f, F.LEFT11, 'ALL LEFT SHOES', { sx: 0.42, sy: 0.22 }, { style: 'stamp', icon: 'x', f1: 1046 });
    K.badge(f, F.ONE12, 'ONE SHOE EACH', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: 1147 });
    K.badge(f, F.ONE14, 'ONE SHOE ON SHOW', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'check', f1: 1287 });
    K.emote(f, F.NO, 'anger', () => [dp.x, dp.y + 0.8, dp.z], { dur: 26 });
    K.emote(f, F.SOCKS, 'q', SHER, { dur: 24 });
    K.emote(f, F.HOPPING, 'anger', BUY[1], { dur: 26 });
    K.emote(f, F.LEFT11, 'bang', rig, { dur: 24 });
    K.emote(f, F.CIRCLES, 'stars', rig, { dur: 30 });
    K.emote(f, F.CHEW, 'heart', () => [dp.x, dp.y + 0.8, dp.z], { dur: 30 });
    // ---------- light: night street, warm closet, rainy night, sunrise ----------
    let L;
    if (closet) L = K.light('interior', { az: 110, el: 55, hemi: 0.4, sunI: 1.0, exposure: 1.2, sat: 0.75, bloom: 0.55, vig: 0.36, ink: 0.55, cardTint: '#fff0e0', fog: '#2a2018', fogNear: 14, fogFar: 40 });
    else if (sunrise) L = K.light('morning', { az: 60, el: 16, sunI: 2.4, hemi: 0.8, exposure: 1.0, sat: 0.85, con: 0.42, ink: 0.55, shadowExt: 24 });
    else L = K.light('night', { az: 150, el: 34, hemi: rainy ? 1.0 : 1.25, sunI: 1.6, sun: '#a8b8ff', exposure: rainy ? 2.3 : 2.6, sat: 0.78, bloom: 0.65, con: 0.42, vig: 0.36, ink: 0.55, cardTint: '#fff0e0', fog: '#141a26', fogNear: 25, fogFar: 85 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
