// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "He Filled Every Chip Bag to the Top" — invented story, engine 5: The Complaint Desk (SCRIPTS.md §000).
// Clerk Barry at Crunchley's complaint booth answers every complaint with "Fixed and fried!": half air -> he stuffs every bag
// to the top; "your chips are crumbs!" -> he squeezes out every bubble (bricks; Mr. Ruiz's doorstop). The truck bounces down
// Pothole Hill like a popcorn machine and 200 Big Game fans get dusty faces — until Crumbs the factory dog sits on one old,
// puffy bag: it bounces like a pillow, every chip whole. The air is a pillow. Barry pumps the air back; Crumbs gets his chip.
import { TOTAL, LINES, WORDS, wf } from './chipair_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, BARRY, PICK, TUES, RUIZ, FANS = [], DOG, EXTRAS, TRUCK, LOAD = [], COUNTER = {}, BRICK, OLD, PUMP, CHIPS = [], XR = {}, TV, HOOKBAG = [], ONECHIP;
const BX = 80, BOOTH = [-3, -5.6], PARTY = [BX, 7];
const hill = (x, z) => { const lx = x - BX; const up = z < 0 ? 9 * (1 - Math.cos(Math.PI * clamp(-z / 42, 0, 1))) / 2 : 0; return up + 0.012 * lx * lx + 0.25 * Math.sin(x * 0.7) * Math.sin(z * 0.5) * (Math.abs(lx - roadX(z)) > 2 ? 1 : 0.15); };
function roadX(z) { return 2.2 * Math.sin(z * 0.14); }
const H = (x, z) => (x > 50 ? hill(x, z) : TER ? TER.h(x, z) : 0);
const TRUCKZ = (f) => f < 676 ? -38 : f < 778 ? lerp(-38, 1.0, sm(676, 772, f)) : 1.0;

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { DELIV: W(0, 'delivered'), TEN: W(0, 'ten'), DUST: W(0, 'dust'), PARTY: W(1, 'party'), HOUR: W(1, 'hour'), MONDAY: W(2, 'monday'), SLAMS: W(2, 'slams'), HALF: W(2, 'half'), AIR: W(2, 'air'),
      FIX1: W(3, 'fixed'), STUFFS: W(3, 'stuffs'), TOP: W(3, 'top'), CRUMBS: W(4, 'crumbs'), DOG: W(4, 'dog'), WANTS: W(4, 'wants'), ONE: W(4, 'one'), CHIP4: W(4, 'chip'),
      TUES: W(5, 'tuesday'), CRUMBS5: W(5, 'crumbs'), FIX2: W(6, 'fixed'), SQUEEZES: W(6, 'squeezes'), BUBBLE: W(6, 'bubble'), BRICK: W(6, 'brick'), RUIZ: W(7, 'ruiz'), DOORSTOP: W(7, 'doorstop'),
      TRUCK: W(8, 'truck'), BOUNCES: W(8, 'bounces'), POTHOLE: W(8, 'pothole'), POPCORN: W(8, 'popcorn'), LEFT: W(9, 'left'), PARTY9: W(9, 'party'),
      RIP: W(10, 'rip'), POOF: W(10, 'poof'), DUSTY: W(10, 'dusty'), DRAGS: W(11, 'drags'), PUFFY: W(11, 'puffy'), SITS: W(11, 'sits'), BOUNCES2: W(12, 'bounces'), PILLOW: W(12, 'pillow'), INSIDE: W(12, 'inside'), WHOLE: W(12, 'whole'),
      AIR13: W(13, 'air'), PILLOW2: W(13, 'pillow'), NO: W(13, 'no'), CRUSH: W(13, 'crush'), FIX3: W(14, 'fixed'), PUTS: W(14, 'puts'), BACK: W(14, 'back'), FINALLY: W(15, 'finally'), WHOLE2: W(15, 'whole'), CRUNCH: W(15, 'crunch') };
    // ================= set A: Crunchley's factory street (complaint booth, loading dock) =================
    TER = N.terrain({ w: 130, d: 130, hills: 2, colors: ['#4a6a34', '#5a7a3a', '#6a6a3a'], keep: [[-16, 16, -14, 12]], seed: 31 });
    const G = K.group(); const asph = K.mat('rock', '#3c3c42', { detail: 1.0, amt: 0.22 }), side = K.mat('rock', '#a8a094', { detail: 0.5, grime: 0.4 }), wht = K.paint('#efe8d8', { rough: 0.7 });
    K.slab(-30, 30, -0.1, 0.12, -8, -1.6, side, G, false); K.slab(-30, 30, 0.1, 0.16, -1.65, -1.5, K.paint('#d8cdb4'), G);
    K.slab(-30, 30, -0.1, 0.0, -1.5, 6, asph, G, false); for (let x = -28; x < 30; x += 4) K.slab(x, x + 2, 0.002, 0.01, 2.15, 2.3, K.paint('#f2c230'), G, false);
    K.slab(-30, 30, -0.1, 0.12, 6, 8, side, G, false);
    const fac = S.building({ w: 20, d: 10, floors: 2, color: '#c8743e', gable: 'flat', shop: "CRUNCHLEY'S CHIPS", signBg: '#e8742a', signFg: '#fff4d0', awning: ['#e8742a', '#f4efe4'], shutters: '#2a4a6a', seed: 7 }, G); fac.position.set(0, 0.12, -8);
    for (const x of [-7, 0, 7]) { const g = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.7), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd890').multiplyScalar(0.95) })); g.position.set(x, 1.5, -8.07); G.add(g); }
    { const pos = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0), S.textMat('NEW!|EXTRA FULL', { bg: '#fdf6e4', fg: '#c0392b', w: 320, h: 200 })); pos.position.set(4.2, 1.4, -7.95); G.add(pos);
      const p2 = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.4), S.textMat('BIG GAME|TONIGHT', { bg: '#2a4a8a', fg: '#ffffff', w: 240, h: 280 })); p2.position.set(-8.5, 1.6, -7.95); G.add(p2); }
    // pallets of chip-bag boxes at the dock, crates, a forklift-ish cart, bins, a hydrant, lamp posts, trees, houses across
    for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) { const lab = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.6), S.textMat("CRUNCHLEY'S", { bg: '#c8a070', fg: '#7a2a1a', w: 200, h: 140 })); lab.position.set(6.5 + (k % 2) * 0.8, 0.4 + j * 0.52, -5.6 + Math.floor(k / 2) * 0.7); G.add(lab); }
    K.rbox(1.6, 0.14, 1.4, 0.03, K.mat('wood', '#8a6a40'), 6.9, 0.19, -5.25, G);
    for (const [x, z] of [[-11, -1], [10, -1]]) { const l = S.streetLamp(G, true); l.position?.set?.(x, 0.12, z); }
    { const b = S.bin(G); b.position?.set?.(-6.5, 0.12, -2.2); const bn = S.bench(G); bn.position?.set?.(-9, 0.12, -2.4); }
    K.cyl(0.14, 0.16, 0.6, K.paint('#c0392b', { rough: 0.3 }), 2.8, 0.12, -2.0, G, 14); K.sphere(0.15, K.paint('#c0392b', { rough: 0.3 }), 2.8, 0.75, -2.0, G);
    for (const x of [-16, 16]) { const t = S.tree({ h: 4.4, seed: x + 8 }, G); t.position.set(x, 0.12, -3); }
    const across = [['BAKERY', '#e8c88a'], [null, '#a8c0d0'], ['SHOES', '#c8a8d8'], [null, '#d88a6a'], ['DINER', '#b8c8a0']];
    across.forEach(([s, c], k) => { const b = S.building({ w: 7, d: 6, floors: 2 + (k % 2), color: c, gable: k % 2 ? 'pitched' : 'flat', shop: s, shutters: '#7a2a2a', flowers: true, seed: k + 70 }, G); b.position.set(-16 + k * 8, 0.12, 14); b.rotation.y = Math.PI; });
    N.scatter({ x0: -30, x1: 30, z0: -8, z1: 8, h: (x, z) => (z < -1.5 || z > 6 ? 0.12 : 0), kinds: { leaf: 900, pebble: 700, twig: 100 }, avoid: [[-30, 30, -1.4, 5.9]], seed: 3 });
    N.scatter({ x0: -50, x1: 50, z0: -40, z1: -14, h: H, kinds: { grass: 7000, grass2: 3000, flower: 200, pebble: 400, twig: 150 }, clump: true, seed: 4 });
    // the complaint booth: posts, counter, roof, striped awning, signs, a bell, a stack of bags
    { const B = K.group(G); B.position.set(BOOTH[0], 0.12, BOOTH[1]); const wd = K.mat('wood', '#a8683a'), cr = K.paint('#f4efe4', { rough: 0.5 });
      K.slab(-1.3, 1.3, 0, 1.0, 0.6, 0.75, wd, B); K.slab(-1.4, 1.4, 1.0, 1.08, 0.5, 0.95, cr, B);
      for (const x of [-1.3, 1.3]) K.slab(x - 0.08, x + 0.08, 0, 2.7, -0.6, 0.75, wd, B);
      K.slab(-1.3, 1.3, 0, 2.7, -0.7, -0.6, K.mat('plaster', '#e8d8b8'), B); K.slab(-1.5, 1.5, 2.7, 2.85, -0.8, 0.9, K.paint('#c0392b'), B);
      const aw = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.7), S.textMat('', { bg: '#e8742a', fg: '#e8742a', w: 64, h: 16, border: false })); aw.position.set(0, 2.45, 1.05); aw.rotation.x = -0.9; B.add(aw);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.45), S.textMat('COMPLAINTS', { bg: '#2a4a8a', fg: '#ffd870', w: 600, h: 110 })); sg.position.set(0, 3.1, 0.9); B.add(sg);
      const sg2 = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.5), S.textMat('BARRY|HAPPY TO HELP', { bg: '#fdf6e4', fg: '#7a2a1a', w: 220, h: 120 })); sg2.position.set(0.85, 1.4, 0.77); B.add(sg2);
      K.cyl(0.08, 0.1, 0.06, K.gold(), -0.9, 1.08, 0.75, B, 16); K.sphere(0.04, K.gold(), -0.9, 1.16, 0.75, B);
      for (let k = 0; k < 4; k++) { const sh = K.slab(-1.2, 1.2, 0.6 + k * 0.45, 0.63 + k * 0.45, -0.6, -0.35, wd, B); void sh; } }
    S.bake(G);
    // ================= set B: Pothole Hill + the Big Game party at the bottom =================
    { const geo = new THREE.PlaneGeometry(56, 80, 112, 160); geo.rotateX(-Math.PI / 2); const P = geo.attributes.position, col = new Float32Array(P.count * 3), c = new THREE.Color();
      for (let i = 0; i < P.count; i++) { const x = P.getX(i) + BX, z = P.getZ(i) - 20; P.setY(i, hill(x, z)); const rd = Math.abs(x - BX - roadX(z)) < 1.6 && z < 1.5; c.set(rd ? '#8a6a4a' : (hash(i) > 0.5 ? '#4f7a34' : '#5a8a3a')); if (!rd) c.multiplyScalar(0.85 + 0.25 * hash(i * 3)); col.set([c.r, c.g, c.b], i * 3); }
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals(); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })); m.position.set(BX, 0, -20); m.receiveShadow = true; sc.add(m); }
    N.scatter({ x0: BX - 26, x1: BX + 26, z0: -58, z1: 18, h: hill, kinds: { grass: 12000, grass2: 6000, dry: 2000, flower: 500, flowerW: 300, pebble: 800, stone: 70, twig: 300, mushroom: 50, fern: 150 }, avoid: [[BX - 7, BX + 7, 2, 13]], clump: true, seed: 8 });
    for (let z = -40; z < 1; z += 2.6) { const x = BX + roadX(z) + (hash(z) - 0.5) * 1.6; const ph = new THREE.Mesh(new THREE.CircleGeometry(0.3 + hash(z + 1) * 0.25, 14), new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: 0.6 })); ph.rotation.x = -Math.PI / 2 + Math.atan(0.2); ph.position.set(x, hill(x, z) + 0.03, z); sc.add(ph); }
    { const ps = S.board('POTHOLE HILL|DRIVE SLOW', 1.7, 1.0, { frame: '#7a4a2a', bg: '#f2c230', fg: '#1a1a1a' }); ps.position.set(BX - 3.2, hill(BX - 3.2, -6) - 0.4, -6); ps.rotation.y = 0.3; }
    for (let k = 0; k < 18; k++) { const z = -50 + k * 3, x = BX + (k % 2 ? -1 : 1) * (6 + hash(k) * 10); const t = S.tree({ h: 3.5 + hash(k + 2) * 2, seed: k + 30, colors: ['#3a6a2a', '#4a7a30', '#2f5a26'] }); t.position.set(x, hill(x, z), z); }
    for (let k = 0; k < 14; k++) { const z = -45 + k * 4, x = BX + (k % 2 ? -1 : 1) * (3.5 + hash(k + 9) * 4); N.rock({ x, y: hill(x, z), z, size: 0.4 + hash(k) * 0.5, seed: k }); N.bush({ x: x + 1, y: hill(x + 1, z + 1), z: z + 1, size: 0.8, seed: k + 3 }); }
    N.mountains({ cx: BX, cz: -20, radius: 90, count: 10, h: 22, arc: [Math.PI * 1.1, Math.PI * 1.9], seed: 9 });
    // the party: striped tent, picnic tables, a big TV, a banner, pennants, coolers
    const PG = K.group();
    { const tent = K.group(PG); tent.position.set(BX - 6.5, 0, 12.5); const roof = new THREE.Mesh(new THREE.ConeGeometry(3.0, 1.6, 8), K.toon({ color: '#c0392b', kind: 'fabric', amt: 0.3 })); roof.position.y = 3.2; tent.add(roof); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; K.cyl(0.05, 0.05, 2.5, K.paint('#f4efe4'), Math.cos(a) * 2.6, 0, Math.sin(a) * 2.6, tent, 6); }
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.0, 0.3, 16, 1, true), K.toon({ color: '#f4efe4', kind: 'fabric', amt: 0.3, side: 2 })); cap.position.y = 2.3; tent.add(cap); }
    for (const [x, z] of [[BX - 1.5, 7.6], [BX + 2.5, 8.6], [BX + 1.0, 4.5]]) { const T2 = K.group(PG); T2.position.set(x, 0, z); const wd = K.mat('wood', '#a8783a'); K.rbox(2.0, 0.08, 0.8, 0.02, wd, 0, 0.75, 0, T2); for (const sz of [-0.65, 0.65]) K.rbox(2.0, 0.06, 0.28, 0.02, wd, 0, 0.45, sz, T2); for (const sx of [-0.8, 0.8]) K.rbox(0.08, 0.75, 0.9, 0.02, wd, sx, 0.37, 0, T2);
      K.cyl(0.18, 0.18, 0.3, K.paint('#2a62c8', { rough: 0.3 }), 0.6, 0.79, 0.1, T2, 12); K.cyl(0.05, 0.05, 0.2, K.paint('#c0392b'), -0.4, 0.79, -0.1, T2, 10); }
    { const tv = K.group(sc); tv.position.set(BX - 3.2, 0, 13.4); tv.rotation.y = Math.PI; K.rbox(3.2, 1.9, 0.15, 0.05, K.paint('#1a1a1e', { rough: 0.3 }), 0, 2.2, 0, tv); for (const sx of [-1.2, 1.2]) K.cyl(0.05, 0.05, 1.3, K.chrome(), sx, 0, 0, tv, 8);
      TV = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.7), new THREE.MeshBasicMaterial({ map: S.textMat('KICKOFF|IN 1 HOUR', { bg: '#1a6a3a', fg: '#ffffff', w: 600, h: 340 }).map })); TV.position.set(0, 2.2, 0.08); tv.add(TV);
      TV.m2 = new THREE.MeshBasicMaterial({ map: S.textMat('GO TEAM!', { bg: '#1a6a3a', fg: '#ffd870', w: 600, h: 340 }).map }); }
    { const ban = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.75), S.textMat('BIG GAME PARTY', { bg: '#2a4a8a', fg: '#ffd870', w: 920, h: 150 })); ban.position.set(BX - 0.5, 3.2, 13.2); ban.rotation.y = Math.PI; PG.add(ban); for (const sx of [-2.4, 1.4]) K.cyl(0.06, 0.06, 3.4, K.mat('wood', '#7a5434'), BX + sx, 0, 13.2, PG, 8);
      const ban2 = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.6), S.textMat('BIG GAME PARTY', { bg: '#2a4a8a', fg: '#ffd870', w: 680, h: 120 })); ban2.position.set(BX - 4.5, 2.7, 6.9); PG.add(ban2); }
    for (let k = 0; k < 16; k++) { const t = k / 15; const p = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.25, 3), K.toon({ color: ['#c0392b', '#f2c230', '#2a62c8', '#3a8a4a'][k % 4], kind: 'fabric' })); p.rotation.x = Math.PI; p.position.set(BX - 7 + t * 14, 2.6 - 0.3 * Math.sin(t * Math.PI), 5.2); PG.add(p); }
    for (let k = 0; k < 5; k++) { const c = K.rbox(0.6, 0.45, 0.4, 0.05, K.paint(['#c0392b', '#2a62c8', '#f2c230'][k % 3], { rough: 0.3 }), BX - 6 + k * 3.1, 0.23, 12.6, PG); void c; }
    for (let k = 0; k < 10; k++) { const x = BX - 12 + k * 2.6, z = 16 + hash(k) * 3; const t = S.tree({ h: 3.8 + hash(k) * 1.5, seed: k + 90 }, PG); t.position.set(x, hill(x, z), z); }
    S.bake(PG);
    // ================= hero prop: the chip bag (glossy foil pillow, crimped ends, label) =================
    const foil = K.paint('#e8742a', { rough: 0.16, metal: 0.25 }), silver = K.chrome();
    const labM = S.textMat("CRUNCHLEY'S|SEA SALT", { bg: '#f2c230', fg: '#7a1e1a', w: 220, h: 160 });
    const makeBag = (puff = 1, parent = sc) => { const g = K.group(parent); const b = K.sphere(0.5, foil, 0, 0, 0, g); b.scale.set(0.3, 0.42, 0.06 + 0.1 * puff); g.body = b;
      for (const sy of [-1, 1]) { const c = K.rbox(0.32, 0.05, 0.03, 0.01, silver, 0, sy * 0.39, 0, g); void c; for (let k = 0; k < 6; k++) K.rbox(0.025, 0.05, 0.035, 0.005, silver, -0.13 + k * 0.052, sy * 0.39, 0, g); }
      const l = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.17), labM); l.position.set(0, 0.02, 0.06 + 0.1 * puff + 0.005); g.add(l); g.lab = l; g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g; };
    // counter bags (Mrs. Pickett's, the filled ones, the brick)
    COUNTER.pick = makeBag(1); COUNTER.row = []; for (let k = 0; k < 5; k++) COUNTER.row.push(makeBag(1));
    BRICK = K.group(sc); { K.rbox(0.5, 0.72, 0.16, 0.015, foil, 0, 0, 0, BRICK); const l = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.2), labM); l.position.z = 0.085; BRICK.add(l); }
    OLD = makeBag(1.4); PUMP = K.group(sc); { K.cyl(0.05, 0.05, 0.7, K.paint('#2a62c8', { rough: 0.3 }), 0, 0, 0, PUMP, 12); K.rbox(0.3, 0.04, 0.06, 0.02, K.paint('#1a1a1a'), 0, 0.85, 0, PUMP); const tube = K.cyl(0.012, 0.012, 0.6, K.paint('#1a1a1a'), 0.05, 0.05, 0, PUMP, 6); tube.rotation.z = 1.2; }
    // the truck: an open flatbed piled with bags that hop like popcorn
    TRUCK = S.car({ kind: 'van', color: '#e8742a', seed: 5 }); { const tp = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.4), S.textMat("CRUNCHLEY'S", { bg: '#f2c230', fg: '#7a1e1a', w: 400, h: 96, border: false })); tp.position.set(0, 1.15, 0.93); TRUCK.g.add(tp); const t2 = tp.clone(); t2.position.z = -0.93; t2.rotation.y = Math.PI; TRUCK.g.add(t2); }
    for (let k = 0; k < 26; k++) { const b = makeBag(0.3, TRUCK.g); b.home = [-0.4 + (k % 4) * 0.4 - 0.6, 2.05 + Math.floor(k / 8) * 0.25, -0.55 + (Math.floor(k / 4) % 2) * 0.55 + hash(k) * 0.2]; b.rotation.set(-1.2 + hash(k) * 0.6, hash(k + 2) * 3, 0); b.scale.setScalar(0.85); LOAD.push(b); }
    // hook pile: bags dumped at the party
    for (let k = 0; k < 90; k++) { const b = makeBag(0.3); const a = hash(k) * 6.28, r = Math.sqrt(hash(k + 3)) * 1.7; b.position.set(BX + 4.4 + Math.cos(a) * r, 0.12 + hash(k + 5) * 0.6 * (1.7 - r), 6.9 + Math.sin(a) * r * 0.7); b.rotation.set(-1.4 + hash(k + 7) * 0.8, hash(k + 9) * 6, hash(k + 11)); HOOKBAG.push(b); }
    // chips (falling into bags / whole in the x-ray / the one whole chip)
    const chipM = K.paint('#f2c45a', { rough: 0.5 }); const chipG = new THREE.SphereGeometry(0.06, 12, 6, 0, Math.PI * 2, 0, 0.7); chipG.scale(1, 0.35, 1.2);
    for (let k = 0; k < 30; k++) { const c = new THREE.Mesh(chipG, chipM); sc.add(c); c.visible = false; CHIPS.push(c); }
    ONECHIP = new THREE.Mesh(chipG, chipM); ONECHIP.scale.setScalar(1.6); sc.add(ONECHIP);
    // x-ray: two ghost bags side by side — puffy (chips floating whole) vs packed (chips touching, cracking)
    XR.g = K.group(sc); XR.g.position.set(BX - 0.3, 1.9, 2.8); XR.a = K.holoBox(0.62, 0.9, 0.42, -0.45, 0, 0, XR.g); XR.b = K.holoBox(0.62, 0.9, 0.18, 0.45, 0, 0, XR.g); XR.ca = []; XR.cb = []; const xchip = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd060').multiplyScalar(1.2) });
    for (let k = 0; k < 7; k++) { const c = new THREE.Mesh(chipG, xchip); c.position.set(-0.45 + (hash(k) - 0.5) * 0.4, -0.3 + k * 0.09, (hash(k + 1) - 0.5) * 0.2); c.rotation.set(hash(k + 2), hash(k + 3) * 3, 0); XR.g.add(c); XR.ca.push(c); }
    for (let k = 0; k < 12; k++) { const c = new THREE.Mesh(chipG, xchip); c.position.set(0.45 + (hash(k + 20) - 0.5) * 0.45, -0.38 + k * 0.065, (hash(k + 21) - 0.5) * 0.08); c.rotation.set(1.4 + hash(k + 22) * 0.3, hash(k + 23) * 3, 0); XR.g.add(c); XR.cb.push(c); }
    XR.air = K.trace([[-0.7, -0.4, -0.25], [-0.7, 0.4, -0.25], [-0.2, 0.4, -0.25], [-0.2, -0.4, -0.25], [-0.7, -0.4, -0.25]].map((p) => [p[0] + BX - 0.3, p[1] + 1.9, p[2] + 2.8]), { color: '#7ae8ff', r: 0.012 });
    // lamps (max 4): booth, party tent, TV glow, a lamp on the hill road
    K.lamp(BOOTH[0], 2.4, BOOTH[1] + 0.4, { color: '#ffd090', intensity: 7, distance: 7, glowS: 0.4 });
    K.lamp(BX - 1.5, 2.8, 5.6, { color: '#ffc070', intensity: 14, distance: 12, glowS: 0.9 });
    K.lamp(BX - 3.2, 2.2, 12.6, { color: '#a0ffb0', intensity: 5, distance: 7, glowS: 0.01, glowA: 0 });
    K.lamp(BX + 0.5, 3.4, 4.5, { color: '#ffb860', intensity: 12, distance: 12, glowS: 0.7 });
    // ================= cast =================
    BARRY = K.stick({ jacket: '#e8742a', pants: '#2a3048', hat: 'cap', cap: '#c0392b', bowtie: '#2a6a3a', apron: '#f4efe4', glasses: true, hairStyle: 'curly', hair: '#5a3420' }, { key: 'barry' });
    PICK = K.stick({ jacket: '#7a4a9a', dress: '#c8a0d0', hairStyle: 'bun', hair: '#8a8480', glasses: '#c0392b', scarf: '#2a7a6a', collar: '#ffffff' }, { key: 'pick' });
    TUES = K.stick({ jacket: '#3a7a4a', pants: '#3a2a1e', hat: 'cowboy', hatColor: '#8a5a34', moustache: '#c8c0b8', vest: '#8a5a34', belt: '#3a2418' }, { key: 'tues' });
    RUIZ = K.stick({ jacket: '#2a62c8', pants: '#2a2a30', hat: 'beanie', hatColor: '#f2c230', tie: '#c0392b', pockets: true, hairStyle: 'short', hair: '#1a1a1a', build: 'stout' }, { key: 'ruiz' });
    const fo = [['#c0392b', 'cap', '#2a62c8'], ['#2a62c8', 'beanie', '#c0392b'], ['#f2c230', null, null], ['#3a8a4a', 'cap', '#f2c230'], ['#7a4a9a', 'beanie', '#3a8a4a'], ['#e8742a', null, null], ['#c0392b', 'cowboy', '#8a5a34'], ['#2a6a9a', 'cap', '#c0392b']];
    fo.forEach(([j, h, hc], k) => FANS.push(K.stick({ jacket: j, pants: ['#2a3048', '#3a2a1e', '#2a2a30'][k % 3], hat: h || undefined, cap: hc, hatColor: hc, scarf: ['#f2c230', '#c0392b', '#2a62c8'][k % 3], hairStyle: ['short', 'bun', 'curly', 'ponytail', 'spiky'][k % 5], hair: ['#3a2a1e', '#8a5a34', '#1a1a1a'][k % 3], glasses: k % 3 === 1, collar: '#ffffff' }, { key: 'fan' + k })));
    DOG = K.animal('dog', { name: 'crumbs', color: '#d8a86a', belly: '#f4ead8', scale: 1.0 });
    { const col = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 20), K.paint('#c0392b')); col.rotation.x = Math.PI / 2; col.position.set(0, -0.12, -0.05); DOG.head.add(col); }
    EXTRAS = S.extras(4, { x0: -14, len: 28, z: 7.0, spread: 0.6, seed: 21 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const atB = f < 168 || f >= 676;   // set B (hill + party) for the hook, the drive and the ending
    // ---------- truck ----------
    const tz = TRUCKZ(f), tx = BX + roadX(tz), ty = hill(tx, tz); const slope = (hill(tx, tz + 0.5) - hill(tx, tz - 0.5));
    const driving = f >= 676 && f < 778; const bump = driving ? Math.abs(Math.sin(f * 0.9)) * 0.12 : 0;
    TRUCK.g.visible = atB; TRUCK.g.rotation.order = 'YXZ'; if (f < 676 || f >= 778) { TRUCK.g.position.set(BX + 5.4, 0, 5.2); TRUCK.g.rotation.set(0, -Math.PI / 2 + 0.4, 0); } else { TRUCK.g.position.set(tx, ty + bump, tz); TRUCK.g.rotation.set(0, -Math.PI / 2 - Math.atan(roadX(tz + 0.5) - roadX(tz)), Math.atan(slope) + 0.04 * Math.sin(f * 0.9)); }
    TRUCK.wheels?.forEach((w) => { w.rotation.z = -tz * 2; });
    LOAD.forEach((b, k) => { const hop = driving ? Math.max(0, Math.sin(f * 0.55 + k * 1.7)) * 0.7 : 0; b.position.set(b.home[0], b.home[1] + hop - (f < 676 ? 0 : 0), b.home[2]); b.rotation.z = driving ? f * 0.2 + k : hash(k) * 3; b.visible = !(f >= 778 && f < 819) || true; });
    HOOKBAG.forEach((b) => { b.visible = f < 168 || f >= 778; });
    // ---------- counter bags ----------
    const atA = !atB; COUNTER.pick.visible = atA && f < 263 + 30; COUNTER.pick.position.set(BOOTH[0] - 0.4, 1.32 + 0.12, BOOTH[1] + 0.95); COUNTER.pick.position.y += f >= F.SLAMS && f < F.SLAMS + 8 ? 0.25 * (1 - (f - F.SLAMS) / 8) : 0;
    COUNTER.row.forEach((b, k) => { b.visible = atA && f >= 290 && f < 451; b.position.set(BOOTH[0] - 1.0 + k * 0.5, 1.32 + 0.12, BOOTH[1] + 0.8); const fill = sm(F.STUFFS + k * 6, F.TOP + k * 4, f); b.body.scale.z = lerp(0.16, 0.08, fill); b.body.scale.y = 0.42 + 0.03 * Math.sin(f * 0.5 + k) * fill; b.lab.position.z = b.body.scale.z * 0.5 + 0.005; });
    { const v = atA && f >= 451 && f < 676; const sq = sm(F.SQUEEZES, F.BRICK, f); COUNTER.pick.visible ||= false; BRICK.visible = v && sq > 0.5; BRICK.position.set(BOOTH[0] + 0.1, 1.32 + 0.12 + 0.36, BOOTH[1] + 0.95); BRICK.rotation.set(0, 0, 0);
      if (f >= 451 && f < F.BRICK) { COUNTER.row[0].visible = v; COUNTER.row[0].position.set(BOOTH[0] + 0.1, 1.44, BOOTH[1] + 0.95); COUNTER.row[0].body.scale.z = lerp(0.08, 0.05, sq); COUNTER.row[0].body.scale.x = lerp(0.3, 0.26, sq); }
      if (f >= 609) { BRICK.visible = f < 676; BRICK.position.set(4.35, 0.12 + 0.36, -7.4); BRICK.rotation.set(0, 0.3, 0); } }
    // chips pouring into the bags (on "stuffs")
    CHIPS.forEach((c, k) => { const t0 = F.STUFFS - 4 + (k % 10) * 3; const a = (f - t0) / 14; c.visible = atA && a > 0 && a < 1 && f < F.TOP + 10; if (c.visible) c.position.set(BOOTH[0] - 1.0 + (k % 5) * 0.5 + (hash(k) - 0.5) * 0.1, 2.1 - a * 0.6, BOOTH[1] + 0.8); c.rotation.set(f * 0.3 + k, k, 0); });
    // Tuesday crumbs: chips pour as crumbs out of the slammed bag — reuse chips, smaller
    if (atA && f >= F.CRUMBS5 && f < F.CRUMBS5 + 26) CHIPS.forEach((c, k) => { const a = (f - F.CRUMBS5 - (k % 8)) / 16; if (a < 0 || a > 1) return; c.visible = true; c.position.set(BOOTH[0] + 0.5 + (hash(k) - 0.5) * 0.5, 1.5 - a * a * 0.4, BOOTH[1] + 0.95 + (hash(k + 4) - 0.5) * 0.2); c.scale.setScalar(0.4); });
    else CHIPS.forEach((c) => c.scale.setScalar(1));
    // the old puffy bag + the pump + the one whole chip
    OLD.visible = f >= 926; { const dr = sm(F.DRAGS - 4, F.SITS - 6, f); OLD.position.set(lerp(BX - 2.1, BX - 0.6, dr), 0.18 + (f >= F.SITS ? 0.02 : 0), 6.1); OLD.rotation.set(-Math.PI / 2, 0, 0.3);
      const pump = f >= F.PUTS - 6 && f < 1243 ? sm(F.PUTS, F.BACK + 6, f) : 0; const sq = f >= F.SITS && f < 1096 ? 0.5 + 0.5 * Math.abs(Math.cos((f - F.SITS) * 0.3)) : 1; OLD.body.scale.z = 0.2 * sq; if (f >= 1178) { OLD.position.set(BX + 1.0, 0.98, 4.5); OLD.rotation.set(-Math.PI / 2, 0, 0); OLD.body.scale.z = 0.08 + 0.12 * pump; } }
    PUMP.visible = f >= 1178 && f < 1243; PUMP.position.set(BX + 1.45, 0.82 + 0.25 * Math.abs(Math.sin(f * 0.35)), 4.5);
    ONECHIP.visible = f >= F.WHOLE2 - 20; { const u = sm(F.WHOLE2 - 20, F.CRUNCH, f); const hp = DOG.head.getWorldPosition(new THREE.Vector3()); ONECHIP.position.set(lerp(BX + 1.0, hp.x, u), lerp(1.4, hp.y, u) + 0.4 * Math.sin(Math.PI * u), lerp(4.5, hp.z, u)); ONECHIP.rotation.set(f * 0.2, f * 0.3, 0); if (f >= F.CRUNCH) ONECHIP.visible = false; }
    // TV changes to GO TEAM at the end
    TV.material = f >= 1178 ? TV.m2 : TV.material;
    // ---------- x-ray ----------
    const xr = f >= 1050 && f < 1178; XR.g.visible = xr;
    if (xr) { const shake = Math.sin(f * 0.8) * 0.03 * (f >= F.NO ? 1 : 0.4); XR.ca.forEach((c, k) => { c.position.y = -0.3 + k * 0.09 + 0.02 * Math.sin(f * 0.3 + k) + shake; }); XR.cb.forEach((c, k) => { c.position.y = -0.38 + k * 0.065 + shake * 0.5; c.scale.set(1, 1, f >= F.CRUSH && k % 2 ? 0.5 : 1); c.rotation.z = f >= F.CRUSH ? (hash(k) - 0.5) * 1.2 : 0; }); XR.b.visible = f >= F.NO - 6; XR.cb.forEach((c) => { c.visible = f >= F.NO - 6; }); }
    XR.air.show(xr ? sm(F.PILLOW2 - 8, F.PILLOW2 + 10, f) : 0);
    // ---------- Barry ----------
    const bk = [[0, 'idle', { expr: 'deadpan' }], [F.SLAMS, 'shock', { expr: 'shock' }], [F.FIX1 - 3, 'cheer', { expr: 'grin', talk: true }], [F.STUFFS - 3, 'dig', { expr: 'excited' }], [F.TOP - 2, 'hips', { expr: 'proud' }],
      [F.CRUMBS - 4, 'idle', { expr: 'smile' }], [F.TUES, 'shock', { expr: 'shock' }], [F.FIX2 - 3, 'cheer', { expr: 'grin', talk: true }], [F.SQUEEZES - 3, 'push', { expr: 'pained', sweat: true }], [F.BRICK - 2, 'celebrate', { expr: 'proud' }], [F.RUIZ, 'clap', { expr: 'grin' }],
      [F.LEFT - 4, 'shock', { expr: 'nervous', sweat: true }], [F.POOF, 'facepalm', { expr: 'pained' }], [F.SITS + 4, 'shock', { expr: 'shock' }], [F.INSIDE, 'think', { expr: 'confused' }], [F.AIR13, 'idea', { expr: 'excited' }],
      [F.FIX3 - 3, 'cheer', { expr: 'grin', talk: true }], [F.PUTS - 2, 'hammer', { expr: 'excited' }], [F.FINALLY, 'point', { expr: 'grin' }], [F.CRUNCH, 'celebrate', { expr: 'laugh' }]];
    { let x = BOOTH[0], z = BOOTH[1] + 0.2, yaw = 0, y = 0.12; if (f >= 609 && f < 676) { x = BOOTH[0]; } if (atB && f >= 778) { x = BX + 1.0; z = 7.9; yaw = Math.PI - 0.3; y = 0; if (f >= 1178) { x = BX + 1.9; z = 4.6; yaw = Math.PI + 0.9; } } BARRY.set(T.act(f, bk, { seed: 3, blink: blink(3) }), { x, z, y, yaw }); BARRY.root.visible = !(f < 168) && !(f >= 676 && f < 778) && !xr; }
    // ---------- customers ----------
    PICK.set(T.act(f, [[0, 'idle', { expr: 'stern' }], [F.SLAMS - 4, 'hammer', { expr: 'angry' }], [F.HALF - 2, 'point', { expr: 'yell', talk: true }], [F.FIX1, 'cross', { expr: 'stern' }], [F.TOP, 'shrug', { expr: 'confused' }]], { seed: 5, blink: blink(5) }), { x: BOOTH[0] - 0.6, z: BOOTH[1] + 1.75, y: 0.12, yaw: Math.PI });
    PICK.root.visible = f >= 168 && f < 355;
    TUES.set(T.act(f, [[0, 'idle', { expr: 'stern' }], [F.TUES - 2, 'hammer', { expr: 'angry' }], [F.CRUMBS5 - 2, 'point', { expr: 'yell', talk: true }], [F.FIX2, 'cross', { expr: 'stern' }], [F.BRICK - 2, 'shock', { expr: 'shock' }]], { seed: 7, blink: blink(7) }), { x: BOOTH[0] + 0.5, z: BOOTH[1] + 1.75, y: 0.12, yaw: Math.PI });
    TUES.root.visible = f >= 451 && f < 609;
    { const u = sm(F.RUIZ - 6, F.DOORSTOP, f); RUIZ.set(T.act(f, [[0, 'walk', { expr: 'neutral' }], [F.RUIZ - 6, 'carry', { expr: 'smile', item: 'box' }], [F.DOORSTOP - 4, 'crouch', { expr: 'grin' }], [F.DOORSTOP + 10, 'hips', { expr: 'proud' }]], { seed: 9, blink: blink(9) }), { x: lerp(3.0, 4.0, u), z: -6.9, y: 0.12, yaw: lerp(Math.PI / 2, Math.PI * 0.85, u) }); RUIZ.root.visible = f >= 609 && f < 676; }
    // ---------- fans at the party ----------
    const FP = [[BX - 2.2, 6.6], [BX - 0.8, 6.9], [BX + 0.5, 6.5], [BX - 1.6, 8.6], [BX + 1.9, 9.6], [BX + 3.2, 9.0], [BX - 3.4, 10.2], [BX + 2.8, 6.4]];
    FANS.forEach((r, k) => { const [x, z] = FP[k]; const fk = [[0, k === 2 ? 'grab' : 'cheer', { expr: 'excited', R: [0.4, -0.3, 'open'] }], [20, 'shock', { expr: 'dazed' }], [60, 'facepalm', { expr: 'pained' }],
      [778, 'cheer', { expr: 'excited' }], [F.RIP - 3, 'grab', { expr: 'excited' }], [F.POOF, 'shock', { expr: 'dazed' }], [F.DUSTY + 6, 'facepalm', { expr: 'pained' }], [F.SITS + 4, 'point', { expr: 'confused' }], [F.WHOLE - 2, 'shock', { expr: 'shock' }], [1178, 'cheer', { expr: 'laugh' }], [F.CRUNCH, 'celebrate', { expr: 'laugh' }]];
      r.set(T.act(f + k * 2, fk, { seed: 20 + k, blink: blink(20 + k) }), { x, z, y: 0, yaw: Math.PI + (hash(k) - 0.5) * 0.9 }); r.root.visible = atB && !(f >= 676 && f < 778) && !xr; });
    // ---------- Crumbs ----------
    { let x = BOOTH[0] + 1.0, z = BOOTH[1] + 1.5, yaw = Math.PI * 0.85, mode = 'sit', expr = 'neutral', y = 0.12, vis = true;
      if (f < 168) { x = BX + 3.6; z = 6.2; yaw = -2.6; mode = 'stand'; expr = 'sad'; y = 0; }
      else if (f < 676) { mode = f >= F.WANTS - 4 && f < 451 ? 'beg' : f >= F.CRUMBS5 && f < F.CRUMBS5 + 40 ? 'eat' : 'sit'; expr = f >= F.WANTS ? 'happy' : 'neutral'; if (f >= 609) { x = 3.5; z = -6.2; mode = 'sit'; } }
      else if (f < 778) { vis = false; }
      else if (f < 926) { x = BX + 1.2; z = 6.0; yaw = Math.PI; mode = f >= F.POOF ? 'sit' : 'wag'; expr = f >= F.POOF ? 'sad' : 'happy'; y = 0; }
      else if (f < 1050) { const dr = sm(F.DRAGS - 4, F.SITS - 6, f); x = lerp(BX - 2.5, BX - 0.6, dr) + (f < F.SITS - 6 ? 0.45 : 0); z = 6.1 + (f >= F.SITS - 6 ? 0.0 : 0); yaw = f < F.SITS - 6 ? -Math.PI / 2 : Math.PI; mode = f < F.SITS - 6 ? 'walk' : 'sit'; expr = 'happy'; y = f >= F.SITS ? 0.12 + 0.18 * Math.abs(Math.sin((f - F.SITS) * 0.3)) : 0; if (f < F.SITS - 6) { x = lerp(BX - 2.1, BX - 0.6, dr) + 0.5; } }
      else if (f < 1178) { vis = !xr; }
      else { x = BX - 0.2; z = 4.2; yaw = 1.9; mode = f >= F.WHOLE2 - 10 ? 'beg' : 'sit'; expr = 'happy'; y = 0; if (f >= F.CRUNCH) mode = 'eat'; }
      DOG.set(f, { mode, x, z, yaw, y, expr, visible: vis, wag: true }); }
    if (atA) K.set.extrasFrame(f, EXTRAS, K.T); EXTRAS.forEach((e) => { e.r.root.visible = atA; });
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (fs, amp = 0.04) => { let d = [0, 0]; for (const q of fs) { const v = K.shake(f, q, amp, 7); d = [d[0] + v[0], d[1] + v[1]]; } return [d[0], d[1], 0]; };
    const B2 = (x, z, h = 1.95, y0 = 0) => [[x, y0, z], [x, y0 + h, z]]; const BA = [BOOTH[0], BOOTH[1]];
    const tp = [TRUCK.g.position.x, TRUCK.g.position.y, TRUCK.g.position.z];
    if (sh(0, 55)) {            // 1. hook: a fan rips a bag — POOF, a face full of dust; the truck and the mountain of bags behind
      cam = ofs(K.fit([...B2(BX + 0.5, 6.5), ...B2(BX - 0.8, 6.9), [BX + 3.6, 1.5, 4.2], [BX + 2.6, 0, 5.2]], { yaw: lerp(-78, -86, u), pitch: 9, fov: 42, margin: 1.12, maxDist: 8 }), shk([20], 0.03));
    } else if (sh(55, 110)) {   // 2. crane up: ten thousand bags, every fan dusty, the dog sad
      cam = K.fit([...B2(BX - 2.2, 6.6), ...B2(BX + 3.2, 9.0), [BX + 2.6, 0, 3], [BX - 4.5, 3, 9.5]], { yaw: lerp(-100, -86, e3(u)), pitch: lerp(10, 24, e3(u)), fov: 46, margin: 1.06, maxDist: 15 });
    } else if (sh(110, 168)) {  // 3. the TV: kickoff in one hour (full shot, glide)
      cam = K.fit([[BX - 4.8, 0, 13.4], [BX - 1.6, 3.3, 13.4], ...B2(BX - 2.2, 6.6), ...B2(BX - 3.4, 10.2)], { yaw: lerp(-70, -78, u), pitch: 7, fov: 42, margin: 1.1, maxDist: 12 });
    } else if (sh(168, 222)) {  // 4. Monday: the complaint booth; Mrs. Pickett slams down a bag (full, shake)
      cam = ofs(K.fit([[BA[0] - 1.5, 0, BA[1]], [BA[0] + 1.5, 3.3, BA[1] + 1], ...B2(BA[0] - 0.6, BA[1] + 1.75, 1.95, 0.12)], { yaw: lerp(70, 78, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 8 }), shk([F.SLAMS], 0.03));
    } else if (sh(222, 263)) {  // 5. insert: "Half of this is air!" — the puffy bag on the counter
      cam = { pos: [BA[0] - 0.1, 1.75, BA[1] + 2.2 - 0.2 * u], look: [BA[0] - 0.4, 1.45, BA[1] + 0.95], fov: 38 }; dof = { focus: 1.3, cinf: 18 };
    } else if (sh(263, 300)) {  // 6. "Fixed and fried!" Barry (medium on the booth window)
      cam = K.fit([...B2(BA[0], BA[1] + 0.2, 1.95, 0.12), [BA[0] - 1.2, 1.1, BA[1] + 0.9], [BA[0] + 1.2, 1.1, BA[1] + 0.9]], { yaw: lerp(92, 86, u), pitch: 6, fov: 40 * K.punch(f, F.FIX1, 0.1, 6), margin: 1.2, maxDist: 6 });
    } else if (sh(300, 355)) {  // 7. chips pour; every bag stuffed to the top (glide along the row)
      const x = lerp(BA[0] - 1.2, BA[0] + 1.0, e3(u)); cam = { pos: [x + 0.5, 1.8, BA[1] + 2.3], look: [x, 1.5, BA[1] + 0.8], fov: 40 }; dof = { focus: 1.6, cinf: 14 };
    } else if (sh(355, 405)) {  // 8. Crumbs the factory dog (low, full) wants one unbroken chip
      cam = K.fit([[BA[0] + 0.6, 0, BA[1] + 1.2], [BA[0] + 1.4, 1.0, BA[1] + 1.8], ...B2(BA[0], BA[1] + 0.2, 1.95, 0.12)], { yaw: lerp(60, 52, u), pitch: 4, fov: 40, margin: 1.25, maxDist: 6 });
    } else if (sh(405, 451)) {  // 9. reaction close: the dog begs — ONE (holds up a paw)
      const hp = DOG.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + 1.5, hp.y + 0.1, hp.z - 0.1 - 0.15 * u], look: [hp.x, hp.y - 0.15, hp.z], fov: 42 }; dof = { focus: 1.6, cinf: 12 };
    } else if (sh(451, 495)) {  // 10. Tuesday: "Your chips are crumbs!" (full, crumbs pour)
      cam = K.fit([[BA[0] - 1.5, 0, BA[1]], [BA[0] + 1.5, 3.3, BA[1] + 1], ...B2(BA[0] + 0.5, BA[1] + 1.75, 1.95, 0.12)], { yaw: lerp(110, 102, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 8 });
    } else if (sh(495, 560)) {  // 11. "Fixed and fried!" Barry squeezes out every bubble (medium)
      cam = K.fit([...B2(BA[0], BA[1] + 0.2, 1.95, 0.12), [BA[0] + 0.1, 1.4, BA[1] + 0.95], ...B2(BA[0] + 0.5, BA[1] + 1.75, 1.95, 0.12)], { yaw: lerp(70, 64, u), pitch: 9, fov: 40, margin: 1.2, maxDist: 6 });
    } else if (sh(560, 609)) {  // 12. insert: the bag becomes a brick (thunk)
      cam = ofs({ pos: [BA[0] + 1.0, 2.0, BA[1] + 2.9 - 0.15 * u], look: [BA[0] + 0.1, 1.6, BA[1] + 0.95], fov: 40 }, shk([F.BRICK + 2], 0.02)); dof = { focus: 2.2, cinf: 16 };
    } else if (sh(609, 676)) {  // 13. Mr. Ruiz props the factory door with it (full)
      cam = K.fit([...B2(4.0, -6.9, 1.95, 0.12), [4.35, 0.2, -7.4], [3.5, 0, -6.2], [5.2, 2.6, -8]], { yaw: lerp(66, 74, u), pitch: 8, fov: 40, margin: 1.2, maxDist: 7 });
    } else if (sh(676, 725)) {  // 14. the truck bounces down Pothole Hill (tracking alongside, bags hopping)
      cam = K.fit([[tp[0] - 2.3, tp[1], tp[2]], [tp[0] + 2.3, tp[1] + 2.9, tp[2]], [tp[0], tp[1], tp[2] - 2.5]], { yaw: lerp(30, 18, u), pitch: 10, fov: 44, margin: 1.15, maxDist: 9 });
    } else if (sh(725, 778)) {  // 15. high wide: down the whole hill toward the party (follows the truck)
      cam = K.fit([[tp[0], tp[1], tp[2]], [tp[0], tp[1] + 2.5, tp[2]], [BX, 0, 8], [BX - 4.5, 3, 9.5]], { yaw: lerp(-60, -72, u), pitch: lerp(24, 18, u), fov: 46, margin: 1.06, maxDist: 20 });
    } else if (sh(778, 819)) {  // 16. what's left for the party? fans cheer as the truck arrives (wide)
      cam = K.fit([...B2(BX - 2.2, 6.6), ...B2(BX + 3.2, 9.0), [BX + 2.6, 0, 3.0], ...B2(BX + 1.0, 7.9)], { yaw: lerp(-96, -88, u), pitch: 10, fov: 44, margin: 1.08, maxDist: 12 });
    } else if (sh(819, 868)) {  // 17. two hundred fans rip open their bags (full group, glide)
      cam = K.fit([...B2(BX - 2.2, 6.6), ...B2(BX - 0.8, 6.9), ...B2(BX + 0.5, 6.5), ...B2(BX - 1.6, 8.6)], { yaw: lerp(-70, -80, u), pitch: 7, fov: 42, margin: 1.12, maxDist: 8 });
    } else if (sh(868, 926)) {  // 18. POOF: dusty faces (medium on three fans, punch)
      cam = ofs(K.fit([[BX - 2.2, 1.0, 6.6], [BX + 0.5, 2.0, 6.5], [BX - 0.8, 2.0, 6.9]], { yaw: lerp(-92, -98, u), pitch: 6, fov: 40 * K.punch(f, F.POOF, 0.12, 6), margin: 1.25, maxDist: 5 }), shk([F.POOF], 0.03));
    } else if (sh(926, 970)) {  // 19. Crumbs drags out an old, puffy bag (low, follows the dog)
      const dp = DOG.root.position; cam = K.fit([[dp.x - 0.8, 0, dp.z], [dp.x + 0.8, 0.9, dp.z], [BX - 1.5, 0.8, 7.5]], { yaw: lerp(-100, -88, u), pitch: 6, fov: 40, margin: 1.35, maxDist: 5 });
    } else if (sh(970, 1050)) { // 20. he sits on it: it bounces like a pillow (full, fans watching)
      cam = K.fit([[BX - 0.6, 0, 6.1], [BX - 0.6, 1.1, 6.1], ...B2(BX - 2.2, 6.6), ...B2(BX + 0.5, 6.5)], { yaw: lerp(-110, -100, u), pitch: 7, fov: 42, margin: 1.2, maxDist: 7 });
    } else if (sh(1050, 1100)) {// 21. x-ray: inside the puffy bag every chip is whole (blue)
      const g = XR.g.position; cam = { pos: [g.x - 0.45 + 0.2 * u, g.y + 0.1, g.z - 2.5 + 0.2 * u], look: [g.x - 0.45, g.y, g.z], fov: 40 }; dof = { focus: 2.4, cinf: 12 };
    } else if (sh(1100, 1178)) {// 22. the air is a pillow; no pillow — the packed chips crush each other (two bags, orbit)
      const g = XR.g.position, a = lerp(-0.2, 0.25, u); cam = ofs({ pos: [g.x + Math.sin(a) * 3.2, g.y + 0.25, g.z - Math.cos(a) * 3.2], look: [g.x, g.y, g.z], fov: 40 }, shk([F.CRUSH], 0.015)); dof = { focus: 3.2, cinf: 10 };
    } else if (sh(1178, 1243)) {// 23. "Fixed and fried!" Barry pumps the air back in (full)
      cam = K.fit([...B2(BX + 1.9, 4.6), [BX + 1.0, 1.0, 4.5], [BX - 0.2, 0, 4.2]], { yaw: lerp(-70, -80, u), pitch: 8, fov: 40 * K.punch(f, F.FIX3, 0.1, 6), margin: 1.25, maxDist: 6 });
    } else {                    // 24. Crumbs gets his one whole chip — CRUNCH (full; ends on the second crunch)
      cam = ofs(K.fit([[BX - 0.2, 0, 4.2], [BX - 0.2, 1.0, 4.2], ...B2(BX + 1.9, 4.6), ...B2(BX - 0.8, 6.9)], { yaw: lerp(-60, -50, u), pitch: 7, fov: 42 * K.punch(f, TOTAL - 4, 0.12, 6), margin: 1.2, maxDist: 7 }), shk([F.CRUNCH, TOTAL - 4], 0.035));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    const dust = (f0, pts) => { for (const [x, y, z] of pts) K.steam(f, [x, y, z], { rate: f >= f0 && f < f0 + 12 ? 14 : 0, size: 0.5, rise: 0.25, drift: 0.2, color: '#e8c890', seed: Math.floor(x * 7 + z) }); };
    for (const [q, x, z] of [[20, BX + 0.5, 6.6], [24, BX - 0.8, 7.0]]) K.steam(f, [x, 1.65, z + 0.2], { rate: f >= q && f < q + 14 ? 26 : 0, size: 0.9, rise: 0.3, drift: 0.25, color: '#e8c890', seed: q }); dust(F.POOF, [[BX - 2.2, 1.6, 6.7], [BX - 0.8, 1.6, 7.0], [BX + 0.5, 1.6, 6.6], [BX - 1.6, 1.6, 8.7], [BX + 1.9, 1.6, 9.7], [BX + 3.2, 1.6, 9.1]]);
    if (driving) K.steam(f, () => [tp[0], tp[1] + 0.2, tp[2] - 2.2], { rate: 6, size: 0.6, rise: 0.3, color: '#c8a880', seed: 5 });
    if (f >= F.SITS && f < F.SITS + 20) K.puff(f, F.SITS, BX - 0.6, 6.1, 6, 0.3);
    if (f >= F.CRUNCH && f < F.CRUNCH + 10) { const hp = DOG.head.getWorldPosition(new THREE.Vector3()); K.sparks(f, F.CRUNCH, F.CRUNCH + 4, [hp.x, hp.y, hp.z + 0.2], { dir: [0, 1, 0.5], rate: 10, speed: 1.2 }); }
    K.mist(f, 160, 16); K.mist(f, 444, 12); K.mist(f, 668, 16);
    // ---------- graphics ----------
    K.badge(f, F.TEN, '10,000 BAGS', { sx: 0.42, sy: 0.2 }, { icon: 'up', f1: 110 });
    K.badge(f, F.HOUR, 'KICKOFF: 1 HOUR', { sx: 0.42, sy: 0.2 }, { icon: 'clock', f1: 168 });
    K.badge(f, F.HALF, '50% AIR?!', { sx: 0.42, sy: 0.2 }, { icon: 'warn', f1: 263 });
    K.badge(f, F.TOP - 2, 'FIX 1: FULL TO THE TOP', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: 355 });
    K.badge(f, F.BRICK - 2, 'FIX 2: NO AIR AT ALL', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: 609 });
    K.badge(f, F.POTHOLE, 'POTHOLE HILL', { sx: 0.42, sy: 0.2 }, { icon: 'warn', f1: 778 });
    K.badge(f, F.WHOLE, 'EVERY CHIP WHOLE', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: 1096 });
    K.badge(f, F.PILLOW2, 'AIR = PILLOW', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: 1178 });
    K.badge(f, F.CRUSH - 4, 'NO AIR = CRUMBS', { sx: 0.42, sy: 0.23 }, { icon: 'x', f1: 1178 });
    K.emote(f, F.SLAMS + 2, 'anger', PICK, { dur: 26 });
    K.emote(f, F.WANTS + 4, 'heart', () => { const p = DOG.head.getWorldPosition(new THREE.Vector3()); return [p.x, p.y + 0.4, p.z]; }, { dur: 30 });
    K.emote(f, F.BRICK, 'bang', TUES, { dur: 22 });
    K.emote(f, F.POOF + 4, 'stars', FANS[2], { dur: 28 });
    K.emote(f, F.WHOLE, 'bulb', BARRY, { dur: 26 });
    K.emote(f, F.CRUNCH + 2, 'heart', () => { const p = DOG.head.getWorldPosition(new THREE.Vector3()); return [p.x, p.y + 0.4, p.z]; }, { dur: 30 });
    // ---------- light: sunny factory street, golden hill, dusk party, blue x-ray ----------
    let L; const xb = xr ? 1 : 0;
    if (atA) L = K.light('day', { az: 120, el: 38, exposure: 1.05, sat: 0.9, ink: 0.5, shadowExt: 18 });
    else if (xb) L = K.light('night', { az: 120, el: 40, hemi: 1.0, sunI: 1.6, sun: '#9ab0ff', exposure: 1.9, sat: 0.7, ink: 0.5 });
    else if (f >= 676 && f < 778) L = K.light('golden', { az: 200, el: 22, exposure: 1.05, sat: 0.92, ink: 0.5, shadowExt: 26 });
    else L = K.light('golden', { az: 160, el: 9, exposure: 1.0, sat: 0.9, ink: 0.52, sun: '#ff9a5a', skyHor: '#ff9a6a', skyTop: '#4a5a8a', shadowExt: 22, cardTint: '#fff0e0' });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
