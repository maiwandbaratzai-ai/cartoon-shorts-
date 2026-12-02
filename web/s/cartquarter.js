// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Shopping Carts Started Eating Quarters" — invented story, engine 11: The Loophole (SCRIPTS.md §000).
// Schemer Gino wheels 40 shopping carts home from Bean's Market every night (Nugget the hen rides in the first one) and sells
// them across town as $10 wheelbarrows: gold chain, velvet hat, a rolling hot tub. Cousin Paulie tows 200 like a metal snake;
// the store drops to 4 carts; the guard buys one. One snowy morning every cart is chained to the next: forty stay, Gino flies
// into a snowbank, a quiet granny slides in a quarter — click — and points at the slot. Gino has gold, velvet, zero quarters.
// Real why: the coin deposit lock (no coin, no cart; return it and the coin comes back), so carts stop wandering off.
import { TOTAL, LINES, WORDS, wf } from './cartquarter_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, GINO, GINO2, PAUL, BEAN, GUARD, GRAN, NUG, EXTRAS, TRAIN = [], ROW = [], YARD = [], TUB, TRUCK, SNOW, CHAINS = [], LOCKS = [], XR = {}, SIGNS = {}, CLUMP, CHAIN;
const ST = 14.5, YX = 60, ROWZ = -6.3, ROWX0 = 2.0, BANK = [5.2, -2.4];
const H = (x, z) => (TER ? TER.h(x, z) : 0);

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { PUSHED: W(0, 'pushed'), HEN: W(0, 'hen'), RODE: W(0, 'rode'), SOLD: W(1, 'sold'), WHEEL: W(1, 'wheelbarrows'), TEN: W(1, 'ten'), NOTHING: W(2, 'nothing'), FREE: W(2, 'free'), MONEY: W(2, 'money'),
      FW1: W(3, 'free'), GOLD: W(3, 'gold'), VELVET: W(3, 'velvet'), ROLLING: W(3, 'rolling'), TUB: W(3, 'tub'), NUGGET: W(4, 'nugget'), KIDDIE: W(4, 'kiddie'), BUT4: W(4, 'but'), SAT: W(4, 'sat'),
      PAULIE: W(5, 'paulie'), TOWED: W(5, 'towed'), SNAKE: W(5, 'snake'), THREE: W(6, 'three'), FOUR: W(6, 'four'), BEAN: W(7, 'bean'), GUARD: W(7, 'guard'), SOLD2: W(7, 'sold'), CART7: W(7, 'cart'),
      CARTS8: W(8, 'carts'), RIGHT: W(8, 'right'), SNOWY: W(9, 'snowy'), HOLDING: W(9, 'holding'), HANDS: W(9, 'hands'), FW2: W(10, 'free'), GRABBED: W(10, 'grabbed'), PULLED: W(10, 'pulled'),
      STAYED: W(11, 'stayed'), DIDNT: W(11, 'didnt'), GRANNY: W(12, 'granny'), SLID: W(12, 'slid'), QUARTER: W(12, 'quarter'), CLICK: W(12, 'click'), ROLLED: W(12, 'rolled'),
      POINTED: W(13, 'pointed'), SLOT: W(13, 'slot'), GOLD2: W(13, 'gold'), ZERO: W(13, 'zero'), NOQ: W(14, 'no'), RETURN: W(14, 'return'), BACK: W(14, 'back'),
      HOW: W(15, 'how'), EATING: W(15, 'eating'), NUG2: W(16, 'nugget'), RODE2: W(16, 'rode'), SEAT: W(16, 'seat') };
    F.SNOWF = 716; F.XR0 = 1143; F.XR1 = 1220;
    // ================= ground: the lot, the street, grass verges with thousands of blades =================
    TER = N.terrain({ w: 220, d: 160, hills: 1.4, colors: ['#3e5230', '#4a5c34', '#5a5236'], keep: [[-17, 17, -12, 19], [YX - 12, YX + 12, -8, 8]], seed: 21 });
    const G = K.group();
    const asph = K.mat('rock', '#3a3a40', { detail: 1.0, amt: 0.22, grime: 0.5 }), side = K.mat('rock', '#a39a8c', { detail: 0.5, grime: 0.4 }), wht = K.paint('#efe8d8', { rough: 0.7 }), yel = K.paint('#f2c230', { rough: 0.6 });
    K.slab(-16, 16, -0.1, 0.0, -9, 11.2, asph, G, false);
    for (let x = -14; x <= 14; x += 2.6) for (const z of [-1, 4.5]) K.slab(x - 0.05, x + 0.05, 0.002, 0.01, z - 2.4, z + 2.4, wht, G, false);
    for (const z of [-3.6, 7.0]) K.slab(-14, 14, 0.002, 0.01, z - 0.05, z + 0.05, wht, G, false);
    for (let k = 0; k < 12; k++) { const st = new THREE.Mesh(new THREE.CircleGeometry(0.3 + hash(k) * 0.4, 16), new THREE.MeshStandardMaterial({ color: '#22201e', roughness: 0.2, transparent: true, opacity: 0.5 })); st.rotation.x = -Math.PI / 2; st.position.set(-13 + hash(k + 3) * 26, 0.006, -7 + hash(k + 5) * 16); G.add(st); }
    K.slab(-60, 90, -0.1, 0.14, 11.2, 12.6, side, G, false); K.slab(-60, 90, 0.12, 0.17, 12.55, 12.7, K.paint('#d8cdb4'), G);
    K.slab(-60, 90, -0.1, 0.0, 12.7, 19.5, asph, G, false); for (let x = -58; x < 90; x += 4) K.slab(x, x + 2, 0.002, 0.01, 16.0, 16.2, yel, G, false);
    K.slab(-60, 90, -0.1, 0.14, 19.5, 21, side, G, false);
    K.slab(-16, -16 + 4, 0.0, 0.012, 11.2, 12.7, asph, G, false);
    // ================= Bean's Market: big shop front, glowing windows, signs with words =================
    const store = S.building({ w: 18, d: 10, floors: 2, color: '#b8603e', gable: 'flat', shop: "BEAN'S MARKET", signBg: '#2a6a3a', signFg: '#ffe8a0', awning: ['#2a6a3a', '#f4efe4'], shutters: '#2a4a3a', seed: 3 }, G); store.position.set(0, 0, -9);
    for (const x of [-6, -2, 2, 6]) { const g = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.7), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd890').multiplyScalar(1.05) })); g.position.set(x, 1.35, -9.07); G.add(g); }
    for (const [x, t, bg] of [[-6, 'APPLES|2 FOR $1', '#c0392b'], [-2, 'FRESH|BREAD', '#d88a3a'], [6, 'MILK|SALE', '#2a62c8']]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.8), S.textMat(t, { bg: '#fdf6e4', fg: bg, w: 220, h: 160 })); p.position.set(x + 0.8, 1.15, -9.0); G.add(p); }
    for (let k = 0; k < 6; k++) for (let j = 0; j < 3; j++) K.rbox(0.4, 0.3, 0.3, 0.04, K.paint(['#e0482a', '#f2c12e', '#5aaa42', '#f08a24'][(k + j) % 4], { rough: 0.5 }), -7.4 + k * 0.5, 0.4 + j * 0.32, -9.3, G);
    { const cs = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.6), S.textMat('CARTS HERE', { bg: '#2a6a3a', fg: '#ffffff', w: 440, h: 120 })); cs.position.set(5.0, 2.3, -8.98); G.add(cs); }
    // cart corral: railings + roof
    const ch = K.chrome();
    for (const z of [ROWZ - 0.7, ROWZ + 0.7]) { K.cyl(0.03, 0.03, 7.6, ch, ROWX0 + 3.0, 0.85, z, G, 8).rotation.z = Math.PI / 2; }
    for (const x of [ROWX0 - 0.8, ROWX0 + 6.8]) for (const z of [ROWZ - 0.7, ROWZ + 0.7]) K.cyl(0.04, 0.04, 1.0, ch, x, 0, z, G, 8);
    // lamp posts, parked cars, bins, planters, trees, a bus stop
    for (const [x, z] of [[-1, 12.1], [7, 3.5], [-12, 8]]) { const l = S.streetLamp(G, true); l.position?.set?.(x, 0, z); }
    const cc = ['#c0392b', '#2a6a9a', '#e8e8ec', '#3a7a4a', '#f2c230', '#7a4a9a'];
    for (let k = 0; k < 6; k++) { const c = S.car({ kind: k % 3 === 2 ? 'van' : 'hatch', color: cc[k], seed: k + 3 }, G); c.g.position.set(-13.5 + k * 1.9, 0, k % 2 ? 2.3 : -1.0); c.g.rotation.y = Math.PI / 2; }
    { const b = S.bin(G); b.position?.set?.(-3, 0, -8.2); const p1 = S.planter(G); p1.position?.set?.(-9, 0, -8.3); const p2 = S.planter(G); p2.position?.set?.(9.5, 0, -8.3); const bn = S.bench(G); bn.position?.set?.(-6, 0, -8.2); }
    for (const x of [-18, -24, 20, 26]) { const t = S.tree({ h: 4.4, seed: x + 60, colors: ['#3a5a2a', '#2f4a26', '#4a6a30'] }, G); t.position.set(x, H(x, 4), 4); }
    const far = [['HATS', '#e8c88a'], [null, '#a8c0d0'], ['BOOKS', '#c8a8d8'], ['PIZZA', '#d88a6a'], [null, '#b8c8a0'], ['TOYS', '#e8b07a'], [null, '#c8b8a0']];
    far.forEach(([s, c], k) => { const b = S.building({ w: 7, d: 6, floors: 2 + (k % 2), color: c, gable: k % 2 ? 'pitched' : 'flat', shop: s, shutters: '#2a4a6a', flowers: true, seed: k + 50 }, G); b.position.set(-24 + k * 8, 0.14, 27); b.rotation.y = Math.PI; });
    far.forEach(([s], k) => { const x0 = -24 + k * 8; const gm = new THREE.MeshBasicMaterial({ color: new THREE.Color(k % 2 ? '#ffc070' : '#ffd090').multiplyScalar(1.1) }); if (s) { const g = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 1.7), gm); g.position.set(x0, 1.5, 26.96); g.rotation.y = Math.PI; G.add(g); } for (let c = 0; c < 4; c++) if (hash(k * 5 + c) > 0.4) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.55), gm); w.position.set(x0 - 2.6 + c * 1.75, 3.0 + 1.6 + 0.14, 26.97); w.rotation.y = Math.PI; G.add(w); } });
    for (const x of [-30, 15, 50]) { const l = S.streetLamp(G, true); l.position?.set?.(x, 0.14, 12.1); }
    N.scatter({ x0: -40, x1: 40, z0: -30, z1: -10, h: H, kinds: { grass: 6000, dry: 2500, leaf: 900, twig: 160, pebble: 500, flowerW: 120 }, avoid: [[-10, 10, -20, -8.8]], clump: true, seed: 6 });
    N.scatter({ x0: -16, x1: 16, z0: -9, z1: 11, h: () => 0, kinds: { leaf: 500, pebble: 900, twig: 80 }, seed: 7 });
    N.scatter({ x0: -50, x1: 50, z0: 11.2, z1: 21, h: (x, z) => (z < 12.7 || z > 19.5 ? 0.14 : 0), kinds: { leaf: 1200, pebble: 700, twig: 120 }, avoid: [[-60, 90, 12.8, 19.4]], seed: 9 });
    for (const [x, z] of [[-17, -6], [-17, 0], [17, -4], [17, 3]]) N.bush({ x, y: H(x, z), z, size: 1.1, seed: x * 3 + z | 0, colors: ['#2f5a30', '#3a6a34', '#26482a'] });
    N.mountains({ radius: 110, count: 9, h: 16, arc: [Math.PI * 1.15, Math.PI * 1.85], seed: 6, rock: '#4a4a5a', rock2: '#3a3a48' });
    // ================= Gino's yard across town: a little house, hedges, sign, carts full of pumpkins and dirt =================
    const Y = K.group();
    N.scatter({ x0: YX - 12, x1: YX + 12, z0: -8, z1: 8, h: H, kinds: { grass: 9000, grass2: 5000, flower: 300, flowerR: 150, pebble: 600, twig: 200, leaf: 700, mushroom: 40, stone: 40 }, avoid: [[YX - 3, YX + 5, -2.5, 3.5], [YX - 6, YX + 6, -9, -3.2]], clump: true, seed: 12 });
    { const hb = S.building({ w: 8, d: 6, floors: 1, kind: 'plaster', color: '#c8a87a', gable: 'pitched', shutters: '#7a2a2a', flowers: true, seed: 22 }, Y); hb.position.set(YX, H(YX, -3.5), -3.5); }
    for (const [x, z, s] of [[YX - 7, 1, 1.2], [YX + 8, 2, 1.3], [YX - 8, 5, 1.0], [YX + 9, -3, 1.1]]) N.bush({ x, y: H(x, z), z, size: s, seed: x + z | 0, colors: ['#3f8a3a', '#4f9a3a', '#2f7a34'] });
    for (const x of [YX - 11, YX + 11]) { const t = S.tree({ h: 4.6, seed: x }, Y); t.position.set(x, H(x, -1), -1); }
    SIGNS.yard = S.board('WHEELBARROWS|$10 · NO QUESTIONS', 2.4, 1.3, { frame: '#7a2a2a', bg: '#f4ead2', fg: '#7a1e2a' }, Y); SIGNS.yard.position.set(YX - 3.2, H(YX - 3.2, 2.8) - 0.4, 2.8); SIGNS.yard.rotation.y = 0.35;
    S.bake(G); S.bake(Y);
    // ================= hero prop: the shopping cart (chrome wire basket, red handle, kiddie seat, casters) =================
    const red = K.paint('#d0302a', { rough: 0.3 }), blk = K.paint('#1a1a1a', { rough: 0.6 });
    const makeCart = (lock) => { const g = K.group(sc), b = K.group(g);
      for (let k = 0; k <= 7; k++) { const x = -0.42 + k * 0.12; for (const z of [-0.27, 0.27]) K.cyl(0.006, 0.006, 0.5, ch, x, 0.42, z, b, 4); }
      for (let k = 0; k <= 4; k++) { const z = -0.27 + k * 0.135; K.cyl(0.006, 0.006, 0.5, ch, 0.42, 0.42, z, b, 4); }
      for (const y of [0.42, 0.67, 0.92]) for (const z of [-0.27, 0.27]) { const r = K.cyl(0.009, 0.009, 0.86, ch, 0, y, z, b, 5); r.rotation.z = Math.PI / 2; r.position.set(0, y, z); }
      for (const y of [0.42, 0.92]) { const r = K.cyl(0.009, 0.009, 0.56, ch, 0.42, y, 0, b, 5); r.rotation.x = Math.PI / 2; r.position.set(0.42, y, 0); const r2 = K.cyl(0.009, 0.009, 0.56, ch, -0.42, y, 0, b, 5); r2.rotation.x = Math.PI / 2; r2.position.set(-0.42, y, 0); }
      for (let k = 0; k < 6; k++) { const r = K.cyl(0.005, 0.005, 0.84, ch, 0, 0.42, -0.25 + k * 0.1, b, 4); r.rotation.z = Math.PI / 2; r.position.set(0, 0.42, -0.25 + k * 0.1); }
      for (const z of [-0.25, 0.25]) { const h = K.cyl(0.012, 0.012, 0.3, ch, -0.5, 0.95, z, b, 6); h.rotation.z = 0.9; h.position.set(-0.5, 0.97, z); }
      K.rbox(0.07, 0.07, 0.6, 0.03, red, -0.6, 1.08, 0, b); K.rbox(0.03, 0.14, 0.5, 0.01, red, -0.36, 0.86, 0, b);
      for (const z of [-0.2, 0.2]) { const r = K.cyl(0.01, 0.01, 0.9, ch, 0, 0.2, z, b, 5); r.rotation.z = Math.PI / 2 - 0.1; r.position.set(0, 0.25, z); }
      for (const x of [-0.36, 0.36]) for (const z of [-0.2, 0.2]) { K.cyl(0.008, 0.008, 0.2, ch, x, 0.06, z, b, 4); const w = K.cyl(0.055, 0.055, 0.035, blk, x, 0.055, z, b, 10); w.rotation.x = Math.PI / 2; w.position.set(x, 0.055, z); }
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.12), S.textMat("BEAN'S", { bg: '#2a6a3a', fg: '#ffffff', w: 170, h: 60, border: false })); plate.position.set(-0.36, 0.86, 0.0); plate.rotation.y = -Math.PI / 2; b.add(plate);
      S.bake(b);
      if (lock) { const L = K.group(g); L.position.set(-0.6, 1.08, 0.22); K.rbox(0.16, 0.18, 0.12, 0.02, K.paint('#f2c230', { rough: 0.25 }), 0, 0.02, 0.05, L); K.rbox(0.07, 0.02, 0.012, 0.004, K.paint('#1a1a1a'), 0, 0.095, 0.05, L); const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.05), S.textMat('25¢', { bg: '#f2c230', fg: '#1a1a1a', w: 90, h: 50, border: false })); tag.position.set(0, 0.03, 0.102); L.add(tag); g.lock = L; }
      g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g; };
    for (let k = 0; k < 44; k++) TRAIN.push(makeCart(false));
    for (let k = 0; k < 10; k++) { const c = makeCart(true); ROW.push(c); }
    for (let k = 0; k < 5; k++) YARD.push(makeCart(false));
    // carts as wheelbarrows: dirt + pumpkins + a potted plant inside
    YARD.forEach((c, k) => { const d = K.rbox(0.8, 0.2, 0.5, 0.06, K.mat('dirt', '#5a3a24'), 0, 0.78, 0, c); void d; if (k % 2 === 0) for (let j = 0; j < 3; j++) { const p = K.sphere(0.13, K.paint('#e0782a', { rough: 0.5 }), -0.2 + j * 0.2, 0.95, (j % 2 - 0.5) * 0.15, c); p.scale.y = 0.8; } else { K.cyl(0.12, 0.09, 0.2, K.paint('#a8502a'), 0, 0.88, 0, c, 10); K.sphere(0.2, K.toon({ color: '#3f8a3a', kind: 'fabric' }), 0, 1.15, 0, c); } });
    // the rolling hot tub: a cart carrying a tub of steaming water + a rubber duck
    TUB = makeCart(false); { const t = K.cyl(0.36, 0.33, 0.42, K.paint('#f4f4f0', { rough: 0.2 }), 0, 0.62, 0, TUB, 22); void t; const w = K.cyl(0.33, 0.33, 0.02, K.paint('#4ab0d8', { rough: 0.05 }), 0, 0.98, 0, TUB, 22); void w; const rd = K.sphere(0.06, K.paint('#f2c230', { rough: 0.3 }), 0.12, 1.03, 0.08, TUB); void rd; K.sphere(0.035, K.paint('#f2c230', { rough: 0.3 }), 0.16, 1.1, 0.08, TUB); }
    // Paulie's tow truck with a hook boom
    TRUCK = S.car({ kind: 'van', color: '#e8742a', seed: 9 }); { const b = K.rbox(0.12, 1.2, 0.12, 0.03, K.paint('#2a2a30', { metal: 0.5 }), -2.0, 1.6, 0, TRUCK.g); b.rotation.z = 0.7; const tp = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.32), S.textMat("PAULIE'S TOWING", { bg: '#1a1a1a', fg: '#f2c230', w: 400, h: 90, border: false })); tp.position.set(0, 1.1, 0.93); TRUCK.g.add(tp); const tp2 = tp.clone(); tp2.position.z = -0.93; tp2.rotation.y = Math.PI; TRUCK.g.add(tp2); }
    // chains between the locked carts (holding hands) + the chain Gino's train trailing
    for (let k = 0; k < 9; k++) { const c = K.group(sc); for (let j = 0; j < 6; j++) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 6, 12), K.chrome()); l.position.x = j * 0.065 + 0.03; l.rotation.x = j % 2 ? Math.PI / 2 : 0; c.add(l); } CHAINS.push(c); }
    // snow: a white blanket over the lot + snowbank + a snow clump on the lamp
    SNOW = K.group(sc); { const sm2 = K.mat('plaster', '#eef2f6', { detail: 0.6, amt: 0.08 }); K.slab(-16, 16, 0.0, 0.03, -9, 11.2, sm2, SNOW, false); K.slab(-60, 90, 0.14, 0.17, 11.2, 12.6, sm2, SNOW, false); K.slab(-60, 90, 0.14, 0.17, 19.5, 21, sm2, SNOW, false);
      for (let k = 0; k < 9; k++) { const r = N.rock({ x: BANK[0] - 2 + k * 0.5 + hash(k) * 0.3, y: 0, z: BANK[1] + hash(k + 4) * 0.6, size: 0.5 + hash(k + 2) * 0.35, seed: k + 3, moss: false, color: '#f2f4f8' }); SNOW.add(r.mesh || r); }
      for (let k = 0; k < 6; k++) { const r = N.rock({ x: -15 + k * 1.2, y: 0, z: 10.5, size: 0.6, seed: k + 20, moss: false, color: '#eef2f6' }); SNOW.add(r.mesh || r); }
      for (let k = 0; k < 6; k++) { const c = K.slab(-13.5 + k * 1.9 - 0.8, -13.5 + k * 1.9 + 0.8, 1.42, 1.5, (k % 2 ? 2.3 : -1.0) - 1.6, (k % 2 ? 2.3 : -1.0) + 1.6, sm2, SNOW, false); void c; } }
    CLUMP = K.sphere(0.22, K.mat('plaster', '#f4f6fa', { detail: 0.3 }), 0, 0, 0, sc); CLUMP.scale.y = 0.7;
    // x-ray: big ghost lock + coin + key
    XR.g = K.group(sc); XR.box = K.holoBox(0.5, 0.5, 0.35, 0, 0, 0, XR.g); XR.coin = K.cyl(0.11, 0.11, 0.025, K.gold({ rough: 0.15 }), 0, 0, 0, XR.g, 24); XR.coin.rotation.x = Math.PI / 2;
    XR.key = K.group(XR.g); { K.rbox(0.28, 0.05, 0.03, 0.01, K.chrome(), 0.14, 0, 0, XR.key); for (let j = 0; j < 4; j++) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.01, 6, 12), K.chrome()); l.position.x = 0.32 + j * 0.08; l.rotation.x = j % 2 ? Math.PI / 2 : 0; XR.key.add(l); } }
    { const o = [ROWX0 - 0.2, 1.35, ROWZ + 1.9], P = (p) => [p[0] + o[0], p[1] + o[1], p[2] + o[2]]; XR.tIn = K.trace([[0, 0.55, 0.06], [0, 0.05, 0.06]].map(P), { color: '#ffd84a', r: 0.014 }); XR.tOut = K.trace([[0.03, 0.05, 0.07], [0.03, 0.55, 0.07]].map(P), { color: '#5aff8a', r: 0.014 }); }
    // lamps (max 4): store entrance, lamp pool in the lot, the yard porch, a warm lamp near the corral
    K.lamp(0, 3.2, -7.8, { color: '#ffd090', intensity: 16, distance: 16, glowS: 1.1 });
    K.lamp(-1, 4.1, 12.1, { color: '#ffb860', intensity: 26, distance: 16, glowS: 1.0 });
    K.lamp(15, 4.1, 12.1, { color: '#ffb860', intensity: 22, distance: 14, glowS: 1.0 });
    K.lamp(YX + 0.5, 2.6, -2.8, { color: '#ffc070', intensity: 10, distance: 10, glowS: 0.6 });
    // ================= cast =================
    GINO = K.stick({ jacket: '#6a1a3a', pants: '#2a2030', hat: 'cap', cap: '#2a2a30', hairStyle: 'short', hair: '#1a1a1a', moustache: '#1a1a1a', vest: '#c8a030', belt: '#3a2418', collar: '#ffffff' }, { key: 'gino' });
    GINO2 = K.stick({ jacket: '#6a1a3a', pants: '#2a2030', hat: 'tophat', hatColor: '#5a1a7a', hairStyle: 'short', hair: '#1a1a1a', moustache: '#1a1a1a', vest: '#c8a030', belt: '#3a2418', collar: '#ffffff', bowtie: '#f2c230' }, { key: 'gino2' });
    for (const g of [GINO2]) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 28), K.gold({ rough: 0.15 })); c.rotation.x = Math.PI / 2 - 0.5; c.position.set(0, 0.32, 0.08); (g.body || g.root).add(c); g.chain = c; }
    PAUL = K.stick({ jacket: '#e8742a', pants: '#3a2a1e', hat: 'cap', cap: '#2a7a4a', hairStyle: 'spiky', hair: '#5a3420', scarf: '#f2c230', pockets: true, belt: '#3a2418' }, { key: 'paul' });
    BEAN = K.stick({ jacket: '#2a6a3a', pants: '#2a2a30', apron: '#f4efe4', hairStyle: 'ponytail', hair: '#a8502a', glasses: true, badge: true, collar: '#ffffff' }, { key: 'bean' });
    GUARD = K.stick({ jacket: '#2a3a5a', pants: '#2a2a3a', hat: 'police', hatColor: '#2a3a5a', tie: '#c0392b', badge: true, belt: '#1a1a1a', build: 'stout' }, { key: 'guard' });
    GRAN = K.stick({ jacket: '#7a5a9a', dress: '#3a5a7a', hairStyle: 'bun', hair: '#d8d4d0', glasses: '#c8a030', scarf: '#c0392b', collar: '#ffffff' }, { key: 'gran' });
    NUG = K.animal('chicken', { name: 'nugget', scale: 1.15 });
    EXTRAS = S.extras(5, { x0: -14, len: 28, z: 20.2, spread: 0.6, seed: 13 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const snowy = f >= F.SNOWF, yard = (f >= 118 && f < 212) || (f >= 283 && f < 448);
    SNOW.visible = snowy; CLUMP.visible = snowy;
    // ---------- the train of carts (street, night): head position s along x ----------
    const trainOn = f < 118 || (f >= 448 && f < 541);
    let headX = 0, snake = false;
    if (f < 118) headX = 14 + f * 0.055;
    else if (f >= 448 && f < 541) { headX = -8 + (f - 448) * 0.075; snake = true; }
    const tp = (s) => { const x = s, z = ST + (snake ? 1.4 * Math.sin(x * 0.45 - f * 0.12) : 0); const dz = snake ? 1.4 * 0.45 * Math.cos(x * 0.45 - f * 0.12) : 0; return { x, z, yaw: -Math.atan2(dz, 1) }; };
    const nTrain = f < 118 ? 40 : 44;
    TRAIN.forEach((c, k) => { const vis = trainOn && k < nTrain; c.visible = vis; if (!vis) return; const p = tp(headX - k * (snake ? 0.62 : 0.4)); c.position.set(p.x, 0, p.z); c.rotation.y = p.yaw; c.rotation.z = 0.01 * Math.sin(f * 0.8 + k); });
    const lastP = tp(headX - (nTrain - 1) * (snake ? 0.62 : 0.4)), firstP = tp(headX);
    TRUCK.g.visible = snake; if (snake) { TRUCK.g.position.set(headX + 3.2, 0, tp(headX + 3.2).z); TRUCK.g.rotation.y = tp(headX + 3.2).yaw; TRUCK.wheels?.forEach((w) => { w.rotation.z = -headX * 2; }); }
    // ---------- yard carts + the hot tub ----------
    YARD.forEach((c, k) => { c.visible = yard; c.position.set(YX - 6 + k * 1.3, H(YX - 6 + k * 1.3, 1.5 + (k % 2) * 0.6), 1.5 + (k % 2) * 0.6); c.rotation.y = 0.3 + k * 0.2; });
    if (f >= 118 && f < 212) { YARD[0].position.x = YX - 6 + Math.max(0, f - 150) * 0.03; YARD[0].position.z = 1.5 + Math.max(0, f - 150) * 0.02; }
    TUB.visible = f >= 283 && f < 448; { const u = e3((f - F.ROLLING + 4) / 18); TUB.position.set(YX + 2.6 - 5 * (1 - u), H(YX + 2.6, 1.6), 1.6); TUB.rotation.y = Math.PI * 0.1; }
    // ---------- the corral: 10 locked carts holding hands (snowy), or 4 plain ones (store emptied), or many free ones (night) ----------
    const free = sm(F.CLICK, F.ROLLED + 6, f);
    ROW.forEach((c, k) => { let vis = false, x = ROWX0 + k * 0.62, z = ROWZ, yaw = Math.PI / 2; c.lock.visible = snowy;
      if (f >= 212 && f < 283) { vis = k < 7; x = -9 + hash(k) * 16; z = -6 + hash(k + 7) * 14; yaw = hash(k + 3) * 6.28; if (k === 0) { x = -2 + (f - 212) * 0.04; z = 1.5; yaw = 0; } }
      else if (f >= 541 && f < 716) { vis = k < 4 || (k === 4 && f < F.CART7 + 30); if (k === 4 && f >= F.CART7 - 8) { x = lerp(ROWX0 + 4 * 0.62, ROWX0 + 1.5, sm(F.CART7, F.CART7 + 30, f)); z = lerp(ROWZ, ROWZ + 3.5, sm(F.CART7, F.CART7 + 30, f)); } }
      else if (snowy) { vis = true; if (k === 0 && f >= F.CLICK) { x = lerp(ROWX0, ROWX0 - 0.4, free); z = ROWZ + 1.6 * free; yaw = Math.PI / 2 + 0.3 * free; } if (k === 0 && f >= 1294) { const u = sm(1294, TOTAL, f); x = lerp(ROWX0 - 0.4, ROWX0 + 6.5, u); z = lerp(ROWZ + 1.6, BANK[1] + 1.6, u); yaw = Math.PI / 2 - Math.PI / 2 * sm(1294, 1310, f); } }
      c.visible = vis; c.position.set(x, 0.03 * (snowy ? 1 : 0), z); c.rotation.y = yaw;
      if (snowy && k < 9) { const ch = CHAINS[k]; ch.visible = !(k === 0 && f >= F.CLICK); const sag = f >= F.PULLED && f < F.STAYED + 6 ? 0.05 * Math.sin(f * 1.3) : 0; ch.position.set(x - 0.6 * Math.sin(yaw) * 0 + 0.0, 1.07 + sag, ROWZ + 0.6 + 0.0); ch.position.x = ROWX0 + k * 0.62 + 0.25; ch.rotation.z = 0; } });
    CHAINS.forEach((c, k) => { if (!snowy) c.visible = false; });
    // ---------- x-ray lock (beside the first cart's handle) ----------
    const xr = f >= F.XR0 - 4 && f < F.XR1; XR.g.visible = xr; XR.g.position.set(ROWX0 - 0.2, 1.35, ROWZ + 1.9);
    { const inn = sm(F.NOQ - 4, F.CART7 > 0 ? F.NOQ + 14 : 0, f), back = sm(F.RETURN, F.BACK, f); XR.coin.position.set(0, lerp(0.5, 0.06, inn) + 0.44 * back, 0); XR.key.position.x = lerp(0.0, 0.25, inn) - 0.25 * back; }
    XR.tIn.show(xr ? sm(F.NOQ - 4, F.NOQ + 14, f) * (1 - sm(F.RETURN, F.RETURN + 6, f)) : 0); 
    XR.tOut.show(xr ? sm(F.RETURN + 4, F.BACK + 4, f) : 0);
    // ---------- Gino ----------
    const ginoV = f >= F.VELVET - 2;
    const G1 = ginoV ? GINO2 : GINO; (ginoV ? GINO : GINO2).root.visible = false; G1.root.visible = true;
    if (GINO2.chain) GINO2.chain.scale.setScalar(f >= F.GOLD - 2 ? Math.max(0.01, e3((f - F.GOLD + 2) / 6)) : 0.01);
    let gx = lastP.x - 0.95, gz = lastP.z, gyaw = Math.PI / 2, gy = 0, gk;
    const base = [[0, 'push', { expr: 'gloat' }], [F.HEN - 2, 'push', { expr: 'grin' }]];
    if (f < 118) gk = base;
    else if (f < 212) { gx = YX - 2.0; gz = 2.4; gyaw = 0.4; gk = [[118, 'wave', { expr: 'grin' }], [F.WHEEL - 2, 'point', { expr: 'smug' }], [F.TEN - 3, 'show', { expr: 'gloat', R: [0.5, -0.3, 'money'] }]]; }
    else if (f < 283) { gx = -2.3 + (f - 212) * 0.04; gz = 2.4; gyaw = Math.PI / 2; gk = [[212, 'stroll', { expr: 'smug' }], [F.FREE - 2, 'cheer', { expr: 'laugh', R: [0.6, 0.6, 'money'] }]]; }
    else if (f < 365) { gx = YX + 0.6; gz = 2.6; gyaw = 0.2; gk = [[283, 'cheer', { expr: 'laugh', talk: true }], [F.GOLD - 3, 'celebrate', { expr: 'excited' }], [F.VELVET - 2, 'hips', { expr: 'gloat' }], [F.ROLLING - 2, 'point', { expr: 'smug' }]]; }
    else if (f < 448) { gx = YX + 2.6 + 0.0; gz = 1.6; gk = [[365, 'hips', { expr: 'smug' }], [F.SAT - 3, 'sit', { expr: 'gloat' }]]; if (f >= F.SAT - 3) { gy = 0.72; gyaw = Math.PI / 2 + 0.31; gx = YX + 2.3; } else { gyaw = -0.4; gx = YX + 3.4; gz = 2.4; } }
    else if (f < 541) { gx = headX + 5.6; gz = tp(headX + 3.2).z + 1.6; gyaw = Math.PI / 2; gy = 0; gk = [[448, 'cheer', { expr: 'laugh' }]]; G1.root.visible = false; }
    else if (f < 681) { gx = ROWX0 + 2.0; gz = ROWZ + 3.0; gyaw = -0.6; gk = [[541, 'idle', { expr: 'smug' }], [F.SOLD2 - 3, 'show', { expr: 'gloat', R: [0.6, -0.2, 'open'] }], [F.CART7, 'cheer', { expr: 'laugh', R: [0.6, 0.5, 'money'] }]]; G1.root.visible = f >= F.SOLD2 - 20; }
    else if (f < 716) { gx = ROWX0 + 2.0; gz = ROWZ + 3.0; gyaw = -0.2; gk = [[681, 'shrug', { expr: 'smug' }], [F.RIGHT - 2, 'hips', { expr: 'gloat' }]]; }
    else if (f < F.STAYED) { gx = ROWX0 + 2.5; gz = ROWZ + 1.15; gyaw = Math.PI; gk = [[716, 'stroll', { expr: 'smug' }], [F.FW2 - 3, 'cheer', { expr: 'grin', talk: true }], [F.GRABBED - 3, 'grab', { expr: 'gloat' }], [F.PULLED - 4, 'push', { expr: 'pained' }], [F.PULLED, 'push', { expr: 'pained', sweat: true }]]; if (f < 800) { gz = ROWZ + 1.15 + (800 - f) * 0.04; gyaw = Math.PI; } }
    else { const u = sm(F.STAYED, F.DIDNT + 4, f); gx = ROWX0 + 2.5 + 0.6 * u; gz = lerp(ROWZ + 1.15, BANK[1] + 0.3, u); gy = 0.6 * Math.sin(Math.PI * u) * (u < 1 ? 1 : 0); gyaw = Math.PI;
      gk = [[F.STAYED, 'fall', { expr: 'shock' }], [F.DIDNT + 6, 'sit', { expr: 'dazed' }], [F.POINTED + 4, 'sit', { expr: 'confused' }], [F.GOLD2 - 3, 'sit', { expr: 'nervous', R: [0.5, -0.6, 'open'], L: [0.5, -0.6, 'open'] }], [F.ZERO - 2, 'sit', { expr: 'pained', sweat: true, R: [0.6, -0.7, 'open'], L: [0.6, -0.7, 'open'] }], [F.HOW, 'sit', { expr: 'sad' }], [TOTAL - 5, 'sit', { expr: 'shock' }]];
      if (u >= 1) { gyaw = 0.2; gy = 0.25; } }
    { const A = T.act(f, gk, { seed: 3, blink: blink(3) }); if (A.opts && (gk[gk.length - 1][1] === 'sit' && f >= (F.SAT - 3) && f < 448 || f >= F.DIDNT + 6)) A.opts.mode = 'sit'; G1.set(A, { x: gx, z: gz, y: gy + (yard ? H(gx, gz) : 0), yaw: gyaw, seat: f >= F.DIDNT + 6 ? 0.3 : 0.5 }); }
    // ---------- Paulie (driving: only his head shows in the cab) ----------
    PAUL.root.visible = snake; if (snake) PAUL.set(T.act(f, [[0, 'cheer', { expr: 'laugh' }]], { seed: 5, blink: blink(5) }), { x: headX + 3.6, z: tp(headX + 3.2).z + 1.3, y: 0, yaw: Math.PI / 2 + 0.3 });
    // ---------- Mrs. Bean + the guard ----------
    const bv = f >= 541 && f < 716 || f >= 1220; BEAN.root.visible = bv; GUARD.root.visible = f >= F.GUARD - 6 && f < 716;
    BEAN.set(T.act(f, [[541, 'facepalm', { expr: 'sad' }], [F.FOUR - 2, 'shock', { expr: 'shock' }], [F.BEAN - 2, 'point', { expr: 'stern' }], [F.SOLD2, 'shock', { expr: 'shock' }], [F.CART7 + 4, 'facepalm', { expr: 'pained' }], [1220, 'clap', { expr: 'grin' }], [F.EATING, 'cheer', { expr: 'laugh' }]], { seed: 7, blink: blink(7) }), { x: ROWX0 - 1.8, z: ROWZ + 1.6, y: 0.03 * (snowy ? 1 : 0), yaw: 0.6 });
    GUARD.set(T.act(f, [[F.GUARD - 6, 'salute', { expr: 'stern' }], [F.SOLD2 - 2, 'reach', { expr: 'smile', R: [0.6, -0.2, 'money'] }], [F.CART7 + 4, 'push', { expr: 'grin' }]], { seed: 9, blink: blink(9) }), { x: f < F.CART7 ? ROWX0 + 0.4 : lerp(ROWX0 + 4 * 0.62 - 0.8, ROWX0 + 0.7, sm(F.CART7, F.CART7 + 30, f)), z: f < F.CART7 ? ROWZ + 2.6 : lerp(ROWZ, ROWZ + 3.5, sm(F.CART7, F.CART7 + 30, f)) - 0.0, yaw: f < F.CART7 ? 0.9 : Math.PI / 2 + 0.6 });
    // ---------- the quiet granny ----------
    GRAN.root.visible = f >= 945;
    { const gr = [[945, 'idle', { expr: 'deadpan' }], [F.SLID - 3, 'reach', { expr: 'deadpan', R: [0.55, -0.1, 'coin'] }], [F.CLICK, 'idle', { expr: 'deadpan' }], [F.ROLLED - 4, 'push', { expr: 'deadpan' }], [F.POINTED - 3, 'point', { expr: 'deadpan' }], [F.SLOT + 20, 'idle', { expr: 'smile' }], [1294, 'push', { expr: 'smile' }]];
      let x = ROWX0 - 1.0, z = ROWZ + 0.9 + 1.6 * free, yaw = 0.9 + 0.6 * free; if (f >= 1294) { const c = ROW[0].position; x = c.x - 0.95 * Math.cos(ROW[0].rotation.y - Math.PI / 2) ; z = c.z + 0.95 * Math.sin(ROW[0].rotation.y - Math.PI / 2) * 0 + 0.0; x = c.x - 0.95; z = c.z; yaw = Math.PI / 2; }
      GRAN.set(T.act(f, gr, { seed: 11, blink: blink(11) }), { x, z, y: 0.03, yaw }); }
    // ---------- Nugget ----------
    { let x = firstP.x - 0.25, z = firstP.z, y = 0.72, yaw = Math.PI / 2, mode = 'sit', expr = 'happy', vis = true;
      if (f >= 118 && f < 283) { vis = false; }
      else if (f >= 283 && f < 448) { x = YX + 1.4; z = 2.8; y = H(x, z); yaw = -0.8; mode = f >= F.KIDDIE - 6 && f < F.SAT ? 'jump' : f >= F.SAT ? 'stand' : 'walk'; expr = f >= F.SAT ? 'angry' : 'happy'; if (f < F.KIDDIE - 6) x = YX + 1.4 + (f - 283) * 0.004; }
      else if (f >= 448 && f < 541) { const p = TRUCK.g.position; x = p.x; z = p.z; y = 1.95; yaw = Math.PI / 2; mode = 'sit'; }
      else if (f >= 541 && f < 716) { vis = false; }
      else if (f >= 716 && f < 1294) { x = ROWX0 + 1.6; z = ROWZ + 1.9; y = 0.03; yaw = 0.3; mode = f >= F.STAYED && f < F.STAYED + 20 ? 'jump' : 'stand'; expr = f >= F.STAYED ? 'shock' : 'neutral'; if (f >= F.POINTED) { expr = 'happy'; mode = 'eat'; } }
      else { const c = ROW[0].position; x = c.x - 0.3 * Math.cos(ROW[0].rotation.y) * 0 - 0.32; z = c.z; y = lerp(0.03, 0.9, sm(F.RODE2 - 6, F.RODE2 + 4, f)); yaw = Math.PI / 2; mode = 'sit'; expr = 'happy'; x = c.x - 0.3; }
      NUG.set(f, { mode, x, z, y, yaw, expr, visible: vis, flap: mode === 'jump' }); }
    K.set.extrasFrame(f, EXTRAS, K.T);
    G1.root.visible = !(f >= 448 && f < 541) && !(f >= 541 && f < F.SOLD2 - 20); (ginoV ? GINO : GINO2).root.visible = false; PAUL.root.visible = snake; BEAN.root.visible = bv; GUARD.root.visible = f >= F.GUARD - 6 && f < 716; GRAN.root.visible = f >= 945;
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (fs, amp = 0.04) => { let d = [0, 0]; for (const q of fs) { const v = K.shake(f, q, amp, 7); d = [d[0] + v[0], d[1] + v[1]]; } return [d[0], d[1], 0]; };
    const B2 = (x, z, h = 1.95, y0 = 0) => [[x, y0, z], [x, y0 + h, z]];
    const gp = [G1.root.position.x, G1.root.position.y, G1.root.position.z];
    if (sh(0, 55)) {            // 1. hook: tracking alongside the cart train at night, Gino pushing at the back
      cam = K.fit([[lastP.x - 1.2, 0, lastP.z], [lastP.x - 1.2, 1.95, lastP.z], [lastP.x + 3.2, 0.9, lastP.z]], { yaw: lerp(-48, -56, u), pitch: 9, fov: 42, margin: 1.15, maxDist: 6 });
    } else if (sh(55, 82)) {    // 2. high wide: the whole 40-cart train under the street lamps
      cam = K.fit([[lastP.x - 1.2, 0, lastP.z], [firstP.x + 0.6, 0, firstP.z], [lastP.x, 2, lastP.z]], { yaw: lerp(-105, -98, e3(u)), pitch: lerp(24, 18, u), fov: 46, margin: 1.08, maxDist: 16 });
    } else if (sh(82, 118)) {   // 3. the front cart: Nugget rides first (follows it)
      cam = K.fit([[firstP.x - 0.6, 0, firstP.z], [firstP.x + 0.6, 1.4, firstP.z], [firstP.x - 2.5, 1.0, firstP.z]], { yaw: lerp(-40, -50, u), pitch: 10, fov: 40, margin: 1.25, maxDist: 6 }); dof = { focus: 3.5, cinf: 8 };
    } else if (sh(118, 170)) {  // 4. Gino's yard at sunset: WHEELBARROWS $10, a buyer pushes one off full of pumpkins
      cam = K.fit([...B2(YX - 2, 2.4), [YX - 6.5, 0, 1.5], [YX - 3.2, 1.8, 2.8], [YX + 0.5, 3.5, -3.5]], { yaw: lerp(75, 85, u), pitch: 15, fov: 44, margin: 1.08, maxDist: 12 });
    } else if (sh(170, 212)) {  // 5. Gino shows the cash: TEN DOLLARS (full)
      cam = K.fit([...B2(YX - 2, 2.4), [YX - 3.2, 1.6, 2.8]], { yaw: lerp(60, 52, u), pitch: 7, fov: 40 * K.punch(f, F.TEN, 0.1, 6), margin: 1.35, maxDist: 6 });
    } else if (sh(212, 283)) {  // 6. the lot at night: no gate, no fence, carts everywhere; Gino strolls off with one (crane down)
      cam = K.fit([[-10, 0, -6], [10, 0, 8], ...B2(gp[0], gp[2]), [0, 4, -9]], { yaw: lerp(95, 82, e3(u)), pitch: lerp(30, 16, e3(u)), fov: 46, margin: 1.02, maxDist: 18 });
    } else if (sh(283, 330)) {  // 7. "Free wheels!" gold chain, velvet hat (full, yard)
      cam = K.fit([...B2(YX + 0.6, 2.6, 2.1), [YX + 0.6, 0, 3.6]], { yaw: lerp(80, 70, u), pitch: 13, fov: 40, margin: 1.35, maxDist: 6 });
    } else if (sh(330, 365)) {  // 8. the rolling hot tub glides in (follow the tub)
      cam = K.fit([[TUB.position.x - 0.6, 0, 1.6], [TUB.position.x + 0.6, 1.3, 1.6], ...B2(YX + 0.6, 2.6, 2.1)], { yaw: lerp(70, 78, u), pitch: 14, fov: 42, margin: 1.2, maxDist: 7 });
    } else if (sh(365, 418)) {  // 9. Nugget wants the kiddie seat (low, on the hen + tub cart)
      cam = K.fit([[YX + 1.2, 0, 2.8], [YX + 2.6, 1.2, 1.6], ...B2(YX + 3.4, 2.4)], { yaw: lerp(60, 52, u), pitch: 12, fov: 40, margin: 1.25, maxDist: 6 });
    } else if (sh(418, 448)) {  // 10. Gino squeezes into the kiddie seat himself (full, punch)
      cam = K.fit([[YX + 2.3, 0, 1.6], [YX + 2.3, 2.5, 1.6], [YX + 1.4, 0, 2.8]], { yaw: lerp(90, 84, u), pitch: 12, fov: 40 * K.punch(f, F.SAT, 0.12, 6), margin: 1.3, maxDist: 6 });
    } else if (sh(448, 495)) {  // 11. Paulie's tow truck drags the snake of carts (tracking low)
      const p = TRUCK.g.position; cam = K.fit([[p.x - 7, 0, ST], [p.x + 2.4, 2.2, p.z], [p.x, 0, p.z]], { yaw: lerp(-70, -62, u), pitch: 9, fov: 44, margin: 1.1, maxDist: 11 });
    } else if (sh(495, 541)) {  // 12. high: the metal snake slithers down the street
      const p = TRUCK.g.position; cam = K.fit([[p.x - 26, 0, ST - 2], [p.x + 2.5, 0, ST + 2], [p.x, 2, p.z]], { yaw: lerp(-100, -94, u), pitch: lerp(32, 26, u), fov: 48, margin: 1.02, maxDist: 22 });
    } else if (sh(541, 597)) {  // 13. Bean's Market: four carts left, Mrs. Bean in shock (wide)
      cam = K.fit([[ROWX0 - 2.5, 0, ROWZ], [ROWX0 + 3, 0, ROWZ], ...B2(ROWX0 - 1.8, ROWZ + 1.6), [-6, 3.6, -9]], { yaw: lerp(78, 70, u), pitch: 8, fov: 44, margin: 1.06, maxDist: 12 });
    } else if (sh(597, 640)) {  // 14. the guard salutes (full)
      cam = K.fit([...B2(ROWX0 - 1.8, ROWZ + 1.6), ...B2(ROWX0 + 0.4, ROWZ + 2.6), [ROWX0 + 2, 0, ROWZ]], { yaw: lerp(60, 66, u), pitch: 7, fov: 40, margin: 1.25, maxDist: 8 });
    } else if (sh(640, 681)) {  // 15. Gino sells the guard a cart (full, glide)
      cam = K.fit([...B2(ROWX0 + 2, ROWZ + 3), ...B2(ROWX0 + 0.4, ROWZ + 2.6), [ROWX0 + 2.5, 0, ROWZ]], { yaw: lerp(100, 92, e3(u)), pitch: 8, fov: 40, margin: 1.25, maxDist: 8 });
    } else if (sh(681, 716)) {  // 16. reaction: Gino smug — "carts can't say no, right?" (close)
      const hp = G1.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + 0.4, hp.y - 0.05, hp.z + 1.9 - 0.15 * u], look: [hp.x, hp.y - 0.35, hp.z], fov: 40 }; dof = { focus: 1.9, cinf: 12 };
    } else if (sh(716, 790)) {  // 17. snowy morning: every cart holding hands (wide crane)
      cam = K.fit([[ROWX0 - 0.8, 0, ROWZ], [ROWX0 + 6.4, 1.1, ROWZ], ...B2(gp[0], gp[2]), [0, 4, -9]], { yaw: lerp(80, 90, u), pitch: lerp(18, 12, u), fov: 46, margin: 1.05, maxDist: 14 });
    } else if (sh(790, 830)) {  // 18. glide along the chains (follows them hand to hand)
      const x = lerp(ROWX0 + 5.5, ROWX0 + 0.5, e3(u)); cam = { pos: [x + 0.8, 1.9, ROWZ + 3.4], look: [x - 0.4, 1.0, ROWZ + 0.6], fov: 40 }; dof = { focus: 3.2, cinf: 10 };
    } else if (sh(830, 900)) {  // 19. "Free wheels!" Gino grabs forty and pulls (full)
      cam = K.fit([...B2(gp[0], gp[2]), [ROWX0, 0, ROWZ], [ROWX0 + 5.6, 1, ROWZ], [ROWX0 + 1.6, 0, ROWZ + 1.9]], { yaw: lerp(70, 62, u), pitch: 8, fov: 42, margin: 1.12, maxDist: 9 });
    } else if (sh(900, 951)) {  // 20. forty carts stay, Gino flies into the snowbank (wide, shake + punch)
      cam = ofs(K.fit([[ROWX0, 0, ROWZ], [ROWX0 + 5.6, 1, ROWZ], [BANK[0], 1.6, BANK[1]], [BANK[0] - 2, 0, BANK[1] + 0.6]], { yaw: lerp(30, 38, u), pitch: 10, fov: 44 * K.punch(f, F.DIDNT, 0.12, 6), margin: 1.1, maxDist: 10 }), shk([F.DIDNT + 2], 0.05));
    } else if (sh(951, 997)) {  // 21. insert: the granny slides a quarter into the slot
      const lp = ROW[0].lock.getWorldPosition(new THREE.Vector3()); cam = { pos: [lp.x - 0.55, lp.y + 0.35, lp.z + 0.9 - 0.15 * u], look: [lp.x, lp.y, lp.z], fov: 40 }; dof = { focus: 1.1, cinf: 18 };
    } else if (sh(997, 1044)) { // 22. click — her cart rolls free (full)
      cam = K.fit([...B2(GRAN.root.position.x, GRAN.root.position.z), [ROWX0 + 2.0, 0, ROWZ], [ROWX0 - 0.4, 1.1, ROWZ + 1.6]], { yaw: lerp(110, 100, u), pitch: 8, fov: 40, margin: 1.25, maxDist: 7 });
    } else if (sh(1044, 1094)) {// 23. she points at the slot; Gino in the snowbank (wide two-shot)
      cam = K.fit([...B2(GRAN.root.position.x, GRAN.root.position.z), [BANK[0], 0, BANK[1]], [BANK[0], 1.4, BANK[1]], [ROWX0, 1.1, ROWZ]], { yaw: lerp(64, 72, u), pitch: 9, fov: 42, margin: 1.12, maxDist: 10 });
    } else if (sh(1094, 1143)) {// 24. reaction: Gino's pockets — gold, velvet, zero quarters (close)
      const hp = G1.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + 0.5, hp.y + 0.1, hp.z + 2.3 - 0.2 * u], look: [hp.x, hp.y - 0.45, hp.z], fov: 42 * K.push(u, 0.08) }; dof = { focus: 2.3, cinf: 11 };
    } else if (sh(1143, 1220)) {// 25. x-ray lock: coin in, chain key out; return it, coin back (orbit)
      const g = XR.g.position, a = lerp(-0.5, 0.4, u); cam = { pos: [g.x + Math.sin(a) * 1.6, g.y + 0.2, g.z + Math.cos(a) * 1.6], look: [g.x, g.y, g.z], fov: 40 }; dof = { focus: 1.6, cinf: 14 };
    } else if (sh(1220, 1294)) {// 26. wide: shoppers bring carts back, Mrs. Bean cheers, Gino in the snow
      cam = K.fit([[ROWX0 - 2.5, 0, ROWZ], [ROWX0 + 6.4, 1.1, ROWZ], [BANK[0], 1.4, BANK[1]], [-6, 3.5, -9]], { yaw: lerp(84, 94, u), pitch: lerp(12, 18, u), fov: 46, margin: 1.05, maxDist: 15 });
    } else {                    // 27. the granny rolls Nugget past in the kiddie seat; a snow clump lands on Gino (last frame)
      cam = ofs(K.fit([[ROW[0].position.x - 1.2, 0, ROW[0].position.z], [ROW[0].position.x + 0.6, 1.95, ROW[0].position.z], [BANK[0], 0, BANK[1]], [BANK[0], 1.5, BANK[1]]], { yaw: lerp(70, 64, u), pitch: 8, fov: 42 * K.punch(f, TOTAL - 4, 0.12, 6), margin: 1.15, maxDist: 9 }), shk([TOTAL - 4], 0.045));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (snowy) K.rain(f, [cam.look[0], 1.5, cam.look[2]], { area: 10, count: 420, speed: 1.4, len: 0.05, slant: 0.25, alpha: 0.8 });
    if (TUB.visible) K.steam(f, [TUB.position.x, TUB.position.y + 1.05, TUB.position.z], { rate: 5, size: 0.4, rise: 0.4, seed: 3 });
    { const gh = GINO2.head ? GINO2.head.getWorldPosition(new THREE.Vector3()) : [0, 0, 0]; const u2 = clamp((f - (TOTAL - 16)) / 12, 0, 1); CLUMP.position.set(gh.x, gh.y + 0.25 + 3.5 * (1 - u2 * u2), gh.z); CLUMP.visible = f >= TOTAL - 16; if (f >= TOTAL - 4) CLUMP.position.y = gh.y + 0.22; }
    if (f >= F.DIDNT + 2 && f < F.DIDNT + 26) K.puff(f, F.DIDNT + 2, BANK[0] + 0.6, BANK[1] + 0.3, 12, 0.6, '#f4f6fa');
    if (f >= TOTAL - 4) K.puff(f, TOTAL - 4, GINO2.root.position.x, GINO2.root.position.z, 8, 0.4, '#f4f6fa');
    if (f >= F.CLICK && f < F.CLICK + 10) { const lp = ROW[0].lock.getWorldPosition(new THREE.Vector3()); K.sparks(f, F.CLICK, F.CLICK + 4, [lp.x, lp.y + 0.1, lp.z], { dir: [0, 1, 0], rate: 10, speed: 0.6 }); }
    K.steam(f, [3, 8.3, -12], { rate: 2, size: 0.8, rise: 0.5, dark: 0.3, seed: 6 });
    K.mist(f, 110, 14); K.mist(f, 206, 12); K.mist(f, 277, 12); K.mist(f, 442, 12); K.mist(f, 535, 12); K.mist(f, 708, 16);
    // ---------- graphics ----------
    K.badge(f, F.PUSHED + 10, '40 CARTS', { sx: 0.42, sy: 0.2 }, { icon: 'up', f1: 82 });
    K.badge(f, F.TEN, '$10 EACH', [YX - 3.2, 2.6, 2.8], { icon: 'coin', f1: 212 });
    K.badge(f, F.NOTHING, 'NO LOCK · NO FENCE', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: 283 });
    K.badge(f, F.TOWED, '200 CARTS', { sx: 0.42, sy: 0.2 }, { icon: 'up', f1: 541 });
    K.badge(f, F.THREE, '300 → 4', { sx: 0.42, sy: 0.2 }, { icon: 'down', f1: 640 });
    K.badge(f, F.QUARTER, '25¢', { sx: 0.42, sy: 0.22 }, { icon: 'coin', f1: 1044 });
    K.badge(f, F.ZERO - 2, '0 QUARTERS', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: 1143 });
    K.badge(f, F.NOQ, 'NO QUARTER = NO CART', { sx: 0.42, sy: 0.17 }, { icon: 'warn', f1: 1220 });
    K.badge(f, F.BACK - 4, 'RETURN IT = 25¢ BACK', { sx: 0.42, sy: 0.23 }, { icon: 'check', f1: 1220 });
    K.emote(f, F.SAT + 2, 'anger', () => [NUG.root.position.x, NUG.root.position.y + 0.85, NUG.root.position.z], { dur: 26 });
    K.emote(f, F.FOUR, 'bang', BEAN, { dur: 22 });
    K.emote(f, F.STAYED + 4, 'stars', G1, { dur: 30 });
    K.emote(f, F.ZERO, 'sweat', G1, { dur: 28 });
    K.emote(f, F.RODE2 + 4, 'heart', () => [NUG.root.position.x, NUG.root.position.y + 0.85, NUG.root.position.z], { dur: 30 });
    // ---------- light: night lot (warm store + lamps), golden yard, cold snowy morning, blue x-ray ----------
    let L; const xb = sm(F.XR0 - 6, F.XR0 + 4, f) * (1 - sm(F.XR1 - 6, F.XR1 + 2, f));
    if (yard) L = K.light('golden', { az: 100, el: 18, exposure: 1.1, sat: 0.9, ink: 0.5, shadowExt: 20 });
    else if (snowy) L = K.light('morning', { az: 60, el: 22, sunI: 2.2, hemi: 0.75, exposure: lerp(0.78, 0.9, xb), sat: 1.05, con: 0.45, skyTop: '#7a8ab0', skyHor: '#e8c8b0', fog: '#b8c0d0', fogNear: 25, fogFar: 120, ink: 0.55, shadowExt: 20 });
    else L = K.light('night', { az: 150, el: 34, hemi: 1.25, sunI: 1.6, sun: '#a8b8ff', exposure: 2.6, sat: 0.8, bloom: 0.65, con: 0.42, vig: 0.36, ink: 0.55, cardTint: '#fff0e0', fog: '#141a26', fogNear: 25, fogFar: 85 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
