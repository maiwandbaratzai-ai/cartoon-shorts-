// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "She Froze 400 Orange Trees on Purpose" — invented story, engine 10: The Weird Choice That Was Right (SCRIPTS.md §000).
// Young Rosa sprays her 400 orange trees into giant popsicles before the coldest night in forty years. Uncle Gus ("You're
// drowning them!") tucks his trees into wool blankets like sleepy grandmas; the town calls her Popsicle Rosa. Her under-ice
// thermometer says zero; the air says minus six; Gus: "Broken." Frost crawls under his blankets. Freezing water gives off a
// little heat, so the ice never drops below zero: cold oranges, not frozen ones. Noodle the pig licks his icicle; Gus's frozen
// oranges drop like bowling balls onto his truck (ends on the impact).
import { TOTAL, LINES, wf } from './icegrove_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, ROSA, GUS, FOLK = [], PIG, TRUCK, ROSAT = [], GUST = [], BLANK = [], FALL = [], THERM = {}, AIRT = {}, CART, HOSE, XR = {}, CRATES, SOLD;
const H = (x, z) => (TER ? TER.h(x, z) : 0);
const RT = [];   // Rosa's tree positions
const GT = [];   // Gus's tree positions
for (const z of [-1.5, -5.5, -9.5, -13.5, -17.5]) for (const x of [-11, -7.5, -4]) RT.push([x, z]);
for (const z of [-1.5, -5.5, -9.5, -13.5, -17.5]) for (const x of [4, 7.5, 11]) GT.push([x, z]);
const HERO = RT[2];            // Rosa's front tree (-4, -1.5) with the thermometer
const TRK = [5.6, 2.2];        // Gus's truck under his front tree (4, -1.5)

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { TURNED: W(0, 'turned'), HUNDRED: W(0, 'hundred'), POPS: W(0, 'popsicles'), PURPOSE: W(0, 'purpose'), COLDEST: W(1, 'coldest'), FORTY: W(1, 'forty'), COMING: W(1, 'coming'), RENT: W(1, 'rent'),
      DROWN: W(2, 'drowning'), YELLED: W(2, 'yelled'), KEPT: W(2, 'kept'), TUCKED: W(3, 'tucked'), BLANKETS: W(3, 'blankets'), GRANDMAS: W(3, 'grandmas'),
      CALLED: W(4, 'called'), POPROSA: W(4, 'popsicle'), NOODLE: W(4, 'noodle'), LICK: W(4, 'lick'), ICICLE: W(4, 'icicle'),
      WEIRD: W(5, 'weird'), UNDER: W(5, 'under'), THERMO: W(5, 'thermometer'), ZERO: W(5, 'zero'), MIDNIGHT: W(6, 'midnight'), MINUS: W(6, 'minus'), SIX: W(6, 'six'), THERMO2: W(6, 'thermometer'), STILL: W(6, 'still'),
      BROKEN: LINES[7][0], SNORTED: W(7, 'snorted'), CHEAP: W(7, 'cheap'), MEANWHILE: W(8, 'meanwhile'), FROST: W(8, 'frost'), CREPT: W(8, 'crept'), CRACK: W(8, 'crackling'), HUNGRY: W(8, 'hungry'),
      TRICK: W(9, 'trick'), FREEZING: W(9, 'freezing'), HEAT: W(9, 'heat'), KEEP: W(10, 'keep'), NEVER: W(10, 'never'), ZERO2: W(10, 'zero'), COLD: W(10, 'cold'), FROZEN: W(10, 'frozen'),
      LICKED: W(11, 'licked'), ICICLE2: W(11, 'icicle'), SOLD: W(11, 'sold'), DROPPED: W(12, 'dropped'), BOWLING: W(12, 'bowling'), RIGHT: W(12, 'right'), TRUCK: W(12, 'truck') };
    // ================= the valley: rolling ground, mountains, two groves, a fence, farmhouses =================
    TER = N.terrain({ w: 160, d: 160, hills: 2.4, colors: ['#5a7a3a', '#4a6a30', '#7a6a44'], keep: [[-16, 16, -22, 8]], seed: 11 });
    N.mountains({ radius: 95, count: 12, h: 40, arc: [Math.PI * 1.05, Math.PI * 1.95], seed: 6 });
    N.scatter({ x0: -40, x1: 40, z0: -40, z1: 14, h: H, kinds: { grass: 9000, grass2: 5000, dry: 2500, leaf: 1600, pebble: 900, stone: 90, twig: 400, flowerW: 300, flowerR: 120, mushroom: 50, fern: 120 }, avoid: [[-1.2, 1.2, -22, 8]], clump: true, seed: 4 });
    for (let i = 0; i < 14; i++) { const x = -38 + (i * 31 % 76), z = -38 + (i * 17 % 20); if (Math.abs(x) < 17) continue; N.rock({ x, y: H(x, z), z, size: 0.5 + (i % 4) * 0.4, seed: i }); }
    for (let i = 0; i < 12; i++) { const x = (i % 2 ? 1 : -1) * (17 + (i * 7 % 12)), z = -20 + (i * 13 % 30); N.bush({ x, y: H(x, z), z, size: 0.9 + (i % 3) * 0.3, seed: i + 3 }); }
    for (let k = 0; k < 14; k++) { const x = -45 + k * 7, z = -34 - (k % 3) * 4; const t = S.tree({ h: 5 + (k % 3), seed: k + 40, colors: ['#2a4a2a', '#345a30', '#24402a'] }); t.position.set(x, H(x, z), z); }
    const G = K.group();
    // orange trees: trunk, layered leafy canopy, oranges; dirt ring + irrigation pipe along each row
    const trunkM = K.mat('wood', '#5a3a22', { detail: 0.3 }), leafA = K.mat('grime', '#2f6a2a', { amt: 0.35 }), leafB = K.mat('grime', '#3a7a30', { amt: 0.35 }), orM = K.paint('#f08a1a', { rough: 0.45, coat: 0.6 }), dirt = K.mat('dirt', '#6a4a30');
    const iceLeaf = K.paint('#a8d8d8', { rough: 0.12, coat: 1 }), iceLeaf2 = K.paint('#c8ecf0', { rough: 0.12, coat: 1 });
    const tree = (x, z, seed, list, icy) => { const y = H(x, z), g = K.group(G); g.position.set(x, y, z);
      K.cyl(0.12, 0.17, 1.2, trunkM, 0, 0, 0, g, 10); for (const a of [0.6, 2.5, 4.4]) { const b = K.cyl(0.05, 0.07, 0.8, trunkM, 0, 0.9, 0, g, 8); b.rotation.set(Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6); b.position.set(Math.sin(a) * 0.15, 1.1, Math.cos(a) * 0.15); }
      for (let k = 0; k < 6; k++) { const a = k * 1.05 + seed, r = k < 5 ? 0.55 : 0; K.sphere(0.75 - (k === 5 ? 0 : 0.1), icy ? (k % 2 ? iceLeaf : iceLeaf2) : (k % 2 ? leafA : leafB), Math.cos(a) * r, 1.9 + (k === 5 ? 0.45 : 0.1 * (k % 2)), Math.sin(a) * r, g, 1, 0.85, 1); }
      const ors = []; for (let k = 0; k < 14; k++) { const a = k * 2.4 + seed, h = 1.5 + hash(k + seed * 7) * 1.1, r = 1.22 - Math.abs(h - 2.0) * 0.45; ors.push([Math.cos(a) * r, h, Math.sin(a) * r]); K.sphere(0.11, orM, Math.cos(a) * r, h, Math.sin(a) * r, g); }
      K.cyl(0.85, 0.85, 0.02, dirt, 0, 0.0, 0, g, 20); list.push({ x, z, y, ors }); return g; };
    RT.forEach(([x, z], k) => tree(x, z, k * 1.7, ROSAT, true)); GT.forEach(([x, z], k) => tree(x, z, k * 2.3 + 5, GUST));
    for (const x of [-11, -7.5, -4]) { K.cyl(0.04, 0.04, 20, K.paint('#3a3a40', { metal: 0.6 }), x + 0.9, 0.05, -19, G, 8).rotation.x = Math.PI / 2; }
    // fence between the groves (x = 0) + gate + sign
    const fw = K.mat('wood', '#8a6a4a', { detail: 0.4 });
    for (let z = -20; z <= 7; z += 1.5) { K.cyl(0.06, 0.07, 1.2, fw, 0, H(0, z), z, G, 8); }
    for (const y of [0.45, 0.95]) K.slab(-0.03, 0.03, y, y + 0.1, -20, 7, fw, G);
    const gs = S.board("GUS'S|GROVE", 1.4, 0.8, { frame: '#5a3a22', bg: '#f4ead2', fg: '#3a2418' }); gs.position.set(1.3, H(1.3, 9.5) - 0.2, 9.5); gs.rotation.y = -0.3;
    const rs = S.board("ROSA'S|ORANGES", 1.4, 0.8, { frame: '#c0392b', bg: '#f2c230', fg: '#3a2418' }); rs.position.set(-1.6, H(-1.6, 9.8) - 0.2, 9.8); rs.rotation.y = 0.3;
    // farmhouses with glowing windows, a barn, a water tower
    const fh = S.building({ w: 7, d: 6, floors: 2, color: '#e8d8b8', gable: 'pitched', shutters: '#2a6a8a', flowers: true, seed: 3 }); fh.position.set(-9, H(-9, -27), -27);
    const bn = S.building({ w: 8, d: 7, floors: 1, color: '#a8452e', gable: 'pitched', shutters: '#f4efe4', seed: 8 }); bn.position.set(9, H(9, -27), -27);
    { const wt = K.group(); wt.position.set(-16, H(-16, -24), -24); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) K.cyl(0.1, 0.1, 5, fw, a, 0, b, wt, 8); K.cyl(1.6, 1.6, 2.2, K.mat('wood', '#7a5a3a'), 0, 5, 0, wt, 24); const cone = new THREE.Mesh(new THREE.ConeGeometry(1.8, 1.0, 24), K.mat('metal', '#5a5a60')); cone.position.y = 7.7; wt.add(cone); }
    for (const [x, z] of [[-6.5, -26.5], [-11.5, -26.5], [-9, -23.9]]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.2), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc870').multiplyScalar(1.3), toneMapped: false })); w.position.set(x, H(x, z) + 1.6, -23.9 - (z === -23.9 ? 0 : 0)); w.userData.ndSkip = true; G.add(w); }
    // crates of oranges by the gate (for the sell-out) + a little market stand
    CRATES = K.group(); CRATES.position.set(-2.2, H(-2.2, 5.5), 5.0); for (let k = 0; k < 6; k++) { const c = K.rbox(0.7, 0.4, 0.5, 0.03, K.mat('wood', '#b88a5a'), (k % 3) * 0.75 - 0.75, 0.2 + Math.floor(k / 3) * 0.42, 0, CRATES); void c; for (let j = 0; j < 6; j++) K.sphere(0.1, orM, (k % 3) * 0.75 - 0.95 + (j % 3) * 0.2, 0.42 + Math.floor(k / 3) * 0.42, -0.1 + Math.floor(j / 3) * 0.2, CRATES); }
    SOLD = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.5), S.textMat('SOLD OUT', { bg: '#c0392b', fg: '#ffffff', w: 280, h: 100 })); sc.add(SOLD);
    // lanterns on posts (warm pools at night) + the farmhouse porch light
    for (const [x, z] of [[-3.6, 2.4], [0.6, 3.6], [-6.2, 1.4]]) { const y = H(x, z); K.cyl(0.05, 0.06, 2.0, fw, x, y, z, G, 8); K.rbox(0.5, 0.05, 0.05, 0.02, fw, x + 0.22, y + 2.0, z, G); K.rbox(0.22, 0.3, 0.22, 0.04, K.paint('#2a2a2a', { metal: 0.5 }), x + 0.42, y + 1.75, z, G);
      K.lamp(x + 0.42, y + 1.72, z, { color: '#ffb060', intensity: 7, distance: 11, flicker: 0.12, glowS: 0.9 }); }
    K.lamp(-9, H(-9, -23) + 2.6, -23.2, { color: '#ffc070', intensity: 9, distance: 12, glowS: 1.2 });
    S.bake(G);
    // Rosa's ice: a glossy ice shell and icicles on every one of her trees (transparent, not baked)
    const ice = K.glass({ color: '#e8f8ff', opacity: 0.18 }), icic = K.glass({ color: '#e8faff', opacity: 0.6 });
    ROSAT.forEach((t, k) => { t.ice = K.group(); t.ice.position.set(t.x, t.y, t.z); void ice;
      for (let j = 0; j < 12; j++) { const a = j * 0.52 + k, ic = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.3 + hash(j + k * 13) * 0.35, 6), icic); ic.rotation.x = Math.PI; ic.position.set(Math.cos(a) * 1.05, 1.15 - 0.1 * hash(j), Math.sin(a) * 1.05); t.ice.add(ic); } });
    // Gus's blankets: plaid wool over each canopy, tied at the bottom with a bow
    const plaid = (c1, c2) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = c1; g.fillRect(0, 0, 128, 128); g.fillStyle = c2; g.globalAlpha = 0.55; for (let k = 0; k < 128; k += 32) { g.fillRect(k, 0, 12, 128); g.fillRect(0, k, 128, 12); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); return t; };
    const plaids = [plaid('#c0392b', '#f2e2c0'), plaid('#2a5a9a', '#f2c230'), plaid('#3a7a4a', '#c0392b'), plaid('#8a4a9a', '#f4efe4')];
    GUST.forEach((t, k) => { const g = K.group(); g.position.set(t.x, t.y, t.z); const m = K.toon({ color: '#ffffff', map: plaids[k % 4], kind: 'fabric', amt: 0.2 }); t.mat = m;
      const b = K.sphere(1.22, m, 0, 2.05, 0, g, 1, 1.0, 1); void b; const skirt = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.55, 0.7, 20, 1, true), m); skirt.position.y = 0.95; skirt.material.side = THREE.DoubleSide; g.add(skirt);
      const bow = K.sphere(0.12, K.paint('#f2c230'), 0, 1.25, 0.6, g, 1.6, 0.8, 0.6); void bow; const fr = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.05, 6, 24), K.toon({ color: '#f4efe4', kind: 'fabric' })); fr.rotation.x = Math.PI / 2; fr.position.y = 0.62; g.add(fr);
      g.scale.setScalar(0.001); BLANK.push({ g, t }); });
    // frozen oranges that drop (from Gus's front trees) onto the truck
    for (let k = 0; k < 26; k++) { const o = K.sphere(0.24, K.paint('#ffc890', { rough: 0.2 }), 0, -50, 0, sc); FALL.push(o); }
    // the truck
    TRUCK = S.car({ kind: 'van', color: '#2a6a9a' }); TRUCK.g.position.set(TRK[0], H(TRK[0], TRK[1]), TRK[1]); TRUCK.g.rotation.y = 0.15;
    const tl = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.4), S.textMat("GUS'S ORANGES", { bg: '#f2c230', fg: '#2a1a12', w: 360, h: 80 })); tl.position.set(0, 1.2, 0.87); TRUCK.g.add(tl);
    // ================= hero props: the thermometer under the ice, Gus's air thermometer, Rosa's red sprayer cart =================
    const mkTherm = (label, col) => { const g = K.group(); K.rbox(0.22, 0.9, 0.06, 0.03, K.paint('#f4efe4', { rough: 0.3 }), 0, 0.45, 0, g); K.rbox(0.26, 0.94, 0.04, 0.02, K.gold(), 0, 0.45, -0.03, g);
      K.cyl(0.025, 0.025, 0.72, K.glass({ opacity: 0.5 }), 0, 0.1, 0.045, g, 10); K.sphere(0.05, K.paint('#d0202a', { rough: 0.2 }), 0, 0.1, 0.045, g);
      const liq = K.cyl(0.016, 0.016, 1, K.paint('#d0202a', { rough: 0.2 }), 0, 0, 0.045, g, 8); liq.geometry.translate(0, 0, 0); liq.position.y = 0.12;
      for (let k = 0; k < 10; k++) K.rbox(k % 5 ? 0.04 : 0.07, 0.008, 0.01, 0.002, K.paint('#2a1a12'), -0.06, 0.2 + k * 0.06, 0.04, g);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.07), S.textMat(label, { bg: col, fg: '#ffffff', w: 120, h: 42, border: false })); lb.position.set(0, 0.86, 0.035); g.add(lb);
      const rd = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.1), S.textMat('0', { bg: '#fbf6ea', fg: '#d0202a', w: 120, h: 56, border: false })); rd.position.set(0.0, 0.03, 0.04); g.add(rd); g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return { g, liq, rd }; };
    THERM = mkTherm('ROSA', '#c0392b'); THERM.g.position.set(HERO[0] + 0.35, H(HERO[0], HERO[1]) + 0.95, HERO[1] + 0.85); THERM.g.rotation.y = 0.25; THERM.g.scale.setScalar(1.3);
    AIRT = mkTherm('AIR', '#2a5a9a'); AIRT.g.position.set(0.12, H(0, 3.0) + 1.25, 3.0); AIRT.g.rotation.y = 0.9; AIRT.g.scale.setScalar(1.3);
    AIRT.rd.material = S.textMat('-6', { bg: '#fbf6ea', fg: '#2a5a9a', w: 120, h: 56, border: false });
    CART = K.group(); { const red = K.paint('#d0302a'), br = K.gold(), ch = K.chrome(); K.rbox(1.1, 0.6, 0.6, 0.15, red, 0, 0.6, 0, CART); for (const s of [-1, 1]) { const w = K.cyl(0.3, 0.3, 0.08, K.paint('#1d1d22', { rough: 0.7 }), 0, 0, 0, CART, 20); w.rotation.x = Math.PI / 2; w.position.set(-0.3, 0.3, s * 0.36); const hub = K.cyl(0.08, 0.08, 0.1, br, 0, 0, 0, CART, 12); hub.rotation.x = Math.PI / 2; hub.position.set(-0.3, 0.3, s * 0.37); }
      K.cyl(0.05, 0.05, 0.6, br, 0.3, 0.9, 0, CART, 10); const hdl = K.rbox(0.5, 0.05, 0.05, 0.02, ch, 0.45, 1.5, 0, CART); hdl.rotation.z = 0.3; for (const x of [-0.45, 0.45]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.02, 6, 24), br); r.rotation.y = Math.PI / 2; r.position.set(x, 0.6, 0); r.scale.set(1, 1, 1.0); CART.add(r); }
      const lbl = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.18), S.textMat('ROSA No.1', { bg: '#f2c230', fg: '#2a1a12', w: 240, h: 72, border: false })); lbl.position.set(0, 0.62, 0.31); CART.add(lbl); for (let k = 0; k < 6; k++) K.sphere(0.02, br, -0.4 + k * 0.16, 0.86, 0.3, CART); }
    CART.position.set(-3.2, H(-3.2, 2.2), 2.2); CART.rotation.y = 0.4;
    HOSE = K.trace([[-3.0, 0.9, 2.0], [-2.9, 0.1, 1.7], [-2.6, 0.1, 1.3], [-2.4, 0.9, 1.0]], { color: '#2a8a4a', r: 0.03 });
    // x-ray: the ice shell glows, little heat waves leave the freezing drops
    XR.shell = new THREE.Mesh(new THREE.SphereGeometry(1.32, 32, 20), K.holo('#ffb050')); XR.shell.position.set(HERO[0], H(HERO[0], HERO[1]) + 2.05, HERO[1]); sc.add(XR.shell);
    XR.lines = []; for (let k = 0; k < 6; k++) { const a = k * 1.05, pts = []; for (let s = 0; s <= 8; s++) { const r = 1.35 - s * 0.09; pts.push([HERO[0] + Math.cos(a + s * 0.2) * r, H(HERO[0], HERO[1]) + 2.05 + (s - 4) * 0.08 * (k % 2 ? 1 : -1), HERO[1] + Math.sin(a + s * 0.2) * r]); } XR.lines.push(K.trace(pts, { color: '#ffb050', r: 0.025 })); }
    XR.frost = new THREE.Mesh(new THREE.SphereGeometry(1.3, 32, 20), K.holo('#7ad8ff')); XR.frost.position.set(GT[0][0], H(GT[0][0], GT[0][1]) + 2.05, GT[0][1]); sc.add(XR.frost);
    // ================= cast =================
    ROSA = K.stick({ jacket: '#f2c230', hat: 'beanie', hatColor: '#c0392b', scarf: '#2a62c8', boots: '#2a6a4a', pockets: true, hairStyle: 'ponytail', hair: '#5a2a18', belt: '#3a2418' }, { key: 'rosa' });
    GUS = K.stick({ jacket: '#5a7a3a', build: 'stout', hat: 'cowboy', hatColor: '#8a5a34', moustache: '#6a4a2a', vest: '#8a5a34', belt: '#3a2418', scarf: '#c0392b', boots: '#3a2418' }, { key: 'gus' });
    const fo = [{ jacket: '#7a4a9a', hat: 'beanie', hatColor: '#f2c230', scarf: '#3a7a4a', glasses: true }, { jacket: '#c0632a', hairStyle: 'bun', hair: '#2a1a12', scarf: '#f4efe4', collar: '#fff' }, { jacket: '#2a6a9a', hat: 'cap', cap: '#c0392b', vest: '#f2e2c0', tie: '#2a2a40' }];
    fo.forEach((o, k) => FOLK.push(K.stick(o, { key: 'folk' + k })));
    PIG = K.animal('pig', { name: 'noodle', scale: 1.1 });
    K.addClouds(8, 400, 120);
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const dusk = f < 556, night = f >= 556 && f < 1199, dawn = f >= 1199;
    // ---------- ice + blankets + frost ----------
    const iceU = 0.75 + 0.25 * sm(0, 130, f);
    ROSAT.forEach((t, k) => { t.ice.scale.set(iceU, iceU, iceU); t.ice.position.y = t.y + (1 - iceU) * 1.5; });
    BLANK.forEach((b, k) => { const t0 = F.TUCKED + (k % 3) * 5 + Math.floor(k / 3) * 3; const u = e3((f - t0) / 12); const s = f < t0 ? 0.001 : u * (1 + 0.08 * Math.sin(Math.PI * clamp((f - t0) / 14, 0, 1)));
      b.g.scale.setScalar(Math.max(0.001, s)); b.g.position.y = b.t.y + (1 - u) * 2.5;
      const fr = sm(F.FROST - 10, F.HUNGRY + 20, f); b.t.mat.color.setRGB(1 - 0 * fr, 1 - 0.05 * fr, 1).lerp(new THREE.Color('#dcecff'), fr * 0.75); });
    // ---------- falling frozen oranges ----------
    FALL.forEach((o, k) => { const t0 = F.DROPPED - 10 + k * 3.2; const src = GUST[k % 2 === 0 ? 0 : 1], or = src.ors[k % 14]; const g = 22; const u = (f - t0);
      if (f < F.DROPPED - 20) { o.visible = false; return; } o.visible = true;
      const sx = src.x + or[0], sy = src.y + or[1], sz = src.z + or[2]; const tx = TRK[0] - 1.2 + hash(k) * 2.4, tz = TRK[1] - 0.4 + hash(k + 3) * 0.8, ty = H(TRK[0], TRK[1]) + 1.75;
      if (u < 0) { o.position.set(sx, sy, sz); o.scale.setScalar(1); return; }
      const v = clamp(u / g, 0, 1); o.position.set(lerp(sx, tx, v), lerp(sy + 0.6, ty, v * v) + 0.6 * Math.sin(Math.PI * v) * (1 - v), lerp(sz, tz, v));
      if (u > g) { const w = (u - g); o.position.set(tx + w * 0.02 * (hash(k) - 0.5), ty + Math.max(0, 0.4 * Math.sin(w * 0.35) * Math.exp(-w / 8)), tz); } o.rotation.set(f * 0.2 + k, k, 0); });
    const dent = sm(F.TRUCK - 2, F.TRUCK + 3, f); TRUCK.g.position.y = H(TRK[0], TRK[1]) - 0.08 * dent * Math.exp(-Math.max(0, f - F.TRUCK) / 10) * Math.cos((f - F.TRUCK) * 0.8);
    // ---------- thermometers ----------
    THERM.liq.scale.y = 0.38; AIRT.liq.scale.y = lerp(0.38, 0.12, sm(F.MINUS - 10, F.SIX, f));
    AIRT.g.visible = f >= 600;
    // ---------- Rosa: sprays her trees with the hose nozzle ----------
    let rp = { x: -2.4, z: 0.9, yaw: -2.5 };
    if (f >= 429 && f < 556) rp = { x: -1.6, z: 0.4, yaw: -2.2 };
    if (night) rp = { x: -3.0, z: 0.9, yaw: -2.5 };
    if (f >= 779 && f < 871) rp = { x: -2.2, z: 1.8, yaw: 1.3 };
    if (dawn) rp = { x: -1.4, z: 5.3, yaw: Math.PI };
    if (f >= F.DROPPED - 6) rp = { x: -1.4, z: 5.3, yaw: 1.3 };
    const rk = [[0, 'hold', { expr: 'deadpan', R: [0.95, -0.3, 'point'] }], [F.DROWN - 3, 'hold', { expr: 'deadpan', R: [0.95, -0.35, 'point'] }], [F.KEPT, 'hold', { expr: 'smile', R: [0.95, -0.4, 'point'] }],
      [F.POPROSA - 3, 'hold', { expr: 'deadpan', R: [0.95, -0.3, 'point'] }], [F.UNDER - 4, 'crouch', { expr: 'confused', R: [0.7, 0.1, 'point'] }], [F.ZERO - 3, 'crouch', { expr: 'smile', R: [0.7, -0.1, 'point'] }],
      [F.STILL - 3, 'pointL', { expr: 'grin' }], [F.SNORTED, 'cross', { expr: 'deadpan' }], [F.CHEAP + 6, 'shrug', { expr: 'deadpan' }], [F.KEEP - 3, 'hold', { expr: 'proud', R: [0.95, -0.3, 'point'] }],
      [1199, 'show', { expr: 'grin', R: [0.4, -0.3, 'food'] }], [F.SOLD - 3, 'cheer', { expr: 'laugh' }], [F.DROPPED - 6, 'shock', { expr: 'shock' }], [F.TRUCK + 2, 'facepalm', { expr: 'grin' }]];
    ROSA.set(T.act(f, rk, { seed: 3, blink: blink(3) }), { ...rp, y: H(rp.x, rp.z) });
    // ---------- Gus ----------
    let gp = { x: 1.0, z: 1.8, yaw: -1.4 }, gmode = 'stand';
    if (f >= F.TUCKED - 6 && f < 429) { const u = sm(F.TUCKED - 6, F.GRANDMAS, f); gp = { x: lerp(3.0, 5.6, u), z: lerp(0.2, -3.6, u), yaw: 2.6 }; gmode = 'walk'; }
    if (f >= 429 && f < 680) gp = { x: 1.2, z: 2.4, yaw: -1.3 };
    if (f >= 680 && f < 871) gp = { x: 0.7, z: 2.6, yaw: -1.2 };
    if (f >= 871 && f < 1199) gp = { x: 2.6, z: -0.2, yaw: 0.3 };
    if (dawn) gp = { x: 7.4, z: 2.8, yaw: -1.9 };
    const gk = [[0, 'angry', { expr: 'yell', talk: true }], [F.YELLED - 3, 'point', { expr: 'yell', talk: true }], [F.KEPT, 'hips', { expr: 'angry' }], [F.TUCKED - 6, 'carry', { expr: 'smug', item: 'box' }], [F.GRANDMAS - 3, 'hips', { expr: 'proud' }],
      [429, 'pointL', { expr: 'laugh' }], [F.ICICLE, 'hips', { expr: 'smug' }], [680, 'hold', { expr: 'nervous', R: [0.3, -0.2, 'open'] }], [F.SIX - 2, 'shock', { expr: 'shock' }], [F.SNORTED - 3, 'point', { expr: 'laugh', talk: true }], [F.CHEAP - 3, 'hips', { expr: 'gloat', talk: true }],
      [871, 'sit', { expr: 'sleepy' }], [F.CRACK - 3, 'sit', { expr: 'scared', sweat: true }], [1199, 'hips', { expr: 'smug' }], [F.DROPPED - 3, 'shock', { expr: 'shock' }], [F.BOWLING - 2, 'panic', { expr: 'scared', sweat: true }], [F.TRUCK - 2, 'facepalm', { expr: 'pained' }]];
    const gA = T.act(f, gk, { seed: 9, blink: blink(9), phase: ((f / 30) * 1.4) % 1 }); if (gmode === 'walk' && gA.opts) gA.opts.mode = gA.opts.mode === 'carry' ? 'carry' : 'stroll';
    GUS.set(gA, { ...gp, y: H(gp.x, gp.z) + (f >= 871 && f < 1199 ? 0 : 0), seat: 0.45 });
    // ---------- townsfolk: laugh at the fence, then buy oranges at dawn ----------
    FOLK.forEach((c, k) => { const lp = [{ x: 1.4 + k * 0.7, z: 4.0 + k * 0.6, yaw: -1.9 }, { x: -1.0 + k * 0.6, z: 7.2 - k * 0.1, yaw: Math.PI + 0.2 }][dawn ? 1 : 0];
      const A = T.act(f, [[0, 'idle', { expr: 'neutral' }], [F.CALLED - 3 + k * 3, k === 1 ? 'clap' : 'pointL', { expr: 'laugh' }], [F.ICICLE, 'idle', { expr: 'grin' }], [1199, 'idle', { expr: 'smile' }], [F.SOLD - 2 + k * 2, 'cheer', { expr: 'excited', R: [0.5, -0.5, 'food'] }], [F.DROPPED, 'shock', { expr: 'shock' }]], { seed: 30 + k, blink: blink(30 + k) });
      c.set(A, { ...lp, y: H(lp.x, lp.z), visible: (f >= 420 && f < 560) || dawn }); });
    // ---------- Noodle the pig: wants to lick an icicle ----------
    let pp = { x: -3.6, z: 0.4, yaw: -2.6, mode: 'stand', expr: 'happy', look: 0.4 };
    if (f < 60) pp = { x: -3.4, z: 0.2, yaw: -2.8, mode: 'beg', expr: 'happy', look: 0.5 };
    if (f >= F.NOODLE - 4 && f < 562) pp = { x: -2.75, z: -1.3, yaw: -Math.PI / 2, mode: f % 40 < 26 ? 'beg' : 'jump', expr: f > F.ICICLE ? 'sad' : 'happy', look: 0.6 };
    if (night) pp = { x: -4.6, z: 1.4, yaw: -1.0, mode: 'sleep', expr: 'sleepy' };
    if (dawn) pp = { x: -2.75, z: -1.3, yaw: -Math.PI / 2, mode: f >= F.LICKED - 2 && f < F.SOLD ? 'beg' : 'stand', expr: 'happy', look: 0.6 };
    if (f >= F.DROPPED - 6) pp = { x: -2.2, z: 4.6, yaw: 1.0, mode: 'sit', expr: 'happy' };
    PIG.set(f, { ...pp, y: H(pp.x, pp.z) });
    SOLD.visible = f >= F.SOLD; SOLD.position.set(-3.3, H(-2.2, 5.5) + 1.9 + 0.3 * (1 - e3((f - F.SOLD) / 8)), 5.3); SOLD.rotation.y = Math.PI;
    CRATES.visible = dawn;
    // ---------- x-ray ----------
    const xr = f >= F.TRICK - 4 && f < F.COLD; XR.shell.visible = xr; XR.lines.forEach((l, k) => l.show(xr ? sm(F.FREEZING + k * 3, F.HEAT + 6 + k * 3, f) : 0));
    XR.frost.visible = f >= F.CREPT - 4 && f < 983; XR.frost.scale.setScalar(0.9 + 0.1 * Math.sin(f * 0.2));
    HOSE.show(f < 1199 ? 1 : 0); CART.visible = true;

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const B = (p, h = 1.9) => { const y = H(p.x, p.z); return [[p.x, y, p.z], [p.x, y + h, p.z]]; };
    const HT = [HERO[0], H(HERO[0], HERO[1]), HERO[1]];
    if (sh(0, 60)) {            // 1. hook: Rosa sprays an icy orange tree, Noodle begs under the icicles
      cam = K.fit([...B(rp), [HT[0] - 1.2, HT[1], HT[2]], [HT[0] + 1.2, HT[1] + 3.2, HT[2]], [pp.x, HT[1], pp.z]], { yaw: lerp(48, 58, u), pitch: 8, fov: 42 * K.push(u, 0.05), margin: 1.08, maxDist: 9 }); dof = { focus: 6, cinf: 5 };
    } else if (sh(60, 139)) {   // 2. glide up and back: rows and rows of icy trees, sprinklers on every one
      cam = K.fit([[-12, 0, -18], [-3, 3.2, 1.2], [-12, 3, 1.2], [-3, 0, -18]], { yaw: lerp(60, 40, e3(u)), pitch: lerp(14, 22, e3(u)), fov: 44, margin: 0.9, maxDist: 22 });
    } else if (sh(139, 204)) {  // 3. the coldest night in forty years is coming: dusk over the valley, mountains
      cam = { pos: [lerp(-1, 1, u), 5.5, 14], look: [0, 3.5, -30], fov: 50 * K.push(u, 0.05) };
    } else if (sh(204, 254)) {  // 4. every orange is rent money (insert on the icy oranges)
      cam = { pos: [HT[0] + 3.0, HT[1] + 2.1, HT[2] + 3.3], look: [HT[0], HT[1] + 1.8, HT[2]], fov: 38 * K.push(u, 0.08) }; dof = { focus: 4.5, cinf: 8 };
    } else if (sh(254, 303)) {  // 5. "You're drowning them!" Uncle Gus yells across the fence (medium)
      cam = K.fit([...B(gp), [0, H(0, 1.8) + 1.0, 1.8]], { yaw: lerp(70, 60, u), pitch: 6, fov: 36 * K.punch(f, F.DROWN, 0.1, 6), margin: 1.3, maxDist: 6 }); dof = { focus: 3.6, cinf: 9 };
    } else if (sh(303, 338)) {  // 6. Rosa keeps spraying (whip to her, full)
      cam = K.fit([...B(rp), [HT[0], HT[1] + 2.6, HT[2]]], { yaw: lerp(80, 72, u), pitch: 8, fov: 40, margin: 1.2, maxDist: 7 }); dof = { focus: 5, cinf: 6 };
    } else if (sh(338, 380)) {  // 7. Gus tucks his trees into wool blankets (wide on his grove)
      cam = K.fit([...B(gp), [4, 0, -1.5], [7.5, 3.3, -5.5], [4, 3.3, -1.5]], { yaw: lerp(55, 70, u), pitch: 10, fov: 42, margin: 1.05, maxDist: 12 });
    } else if (sh(380, 429)) {  // 8. ...like sleepy grandmas (row of blanket trees, slow push)
      cam = { pos: [lerp(13.5, 13.0, u), 1.8, 3.2], look: [6.0, 1.7, -8], fov: 40 * K.push(u, 0.06) }; dof = { focus: 8, cinf: 4 };
    } else if (sh(429, 480)) {  // 9. the town calls her Popsicle Rosa (folks at the fence laughing, Rosa beyond)
      cam = K.fit([...B({ x: 1.4, z: 4.0 }), ...B({ x: 2.8, z: 5.2 }), ...B(rp)], { yaw: lerp(80, 95, u), pitch: 8, fov: 42, margin: 1.12, maxDist: 10 });
    } else if (sh(480, 562)) {  // 10. Noodle the pig wants to lick an icicle (full shot under the tree)
      cam = { pos: [pp.x - 0.5, H(pp.x, pp.z) + 1.15, pp.z + 3.4], look: [pp.x - 0.5, H(pp.x, pp.z) + 0.95, pp.z], fov: 46 * K.punch(f, F.ICICLE, 0.08, 6) }; dof = { focus: 3.4, cinf: 8 };
    } else if (sh(562, 611)) {  // 11. night: then something weird happens (wide, lantern pools, Rosa kneels)
      cam = K.fit([...B(rp), [HT[0] - 1.3, HT[1], HT[2] - 1], [HT[0] + 1.3, HT[1] + 3.2, HT[2]], [0, 0, 3]], { yaw: lerp(70, 55, u), pitch: 12, fov: 44, margin: 1.05, maxDist: 10 });
    } else if (sh(611, 680)) {  // 12. under the ice, her thermometer says zero (insert)
      const p = THERM.g.position; cam = { pos: [p.x + 0.4, p.y + 0.9, p.z + 1.7], look: [p.x, p.y + 0.45, p.z], fov: 38 * K.punch(f, F.ZERO, 0.1, 6) }; dof = { focus: 1.8, cinf: 16 };
    } else if (sh(680, 735)) {  // 13. midnight: the AIR thermometer on the fence says minus six; Gus shivers
      const p = AIRT.g.position; cam = K.fit([[p.x, p.y, p.z], [p.x, p.y + 1.2, p.z], ...B(gp)], { yaw: lerp(30, 40, u), pitch: 6, fov: 38 * K.punch(f, F.SIX, 0.1, 6), margin: 1.25, maxDist: 6 }); dof = { focus: 3.2, cinf: 9 };
    } else if (sh(735, 779)) {  // 14. her thermometer? still zero (glide from the fence to the tree)
      const a = e3((f - 735) / 22), p = THERM.g.position; cam = { pos: [lerp(1.6, p.x - 1.2, a), lerp(2.0, p.y + 1.0, a), lerp(4.2, p.z + 2.6, a)], look: [lerp(0.1, p.x, a), lerp(1.6, p.y + 0.5, a), lerp(3, p.z, a)], fov: 40 * K.punch(f, F.STILL, 0.08, 6) }; dof = { focus: 2.6, cinf: 12 };
    } else if (sh(779, 825)) {  // 15. "Broken," snorted Gus (medium, reaction)
      cam = K.fit([...B(gp, 2.2)], { yaw: lerp(30, 22, u), pitch: 4, fov: 34, margin: 1.4, maxDist: 5 }); dof = { focus: 3, cinf: 10 };
    } else if (sh(825, 871)) {  // 16. "Popsicle Rosa bought a cheap one." (two-shot across the fence)
      cam = { pos: [lerp(-0.7, -0.4, u), 3.2, 7.6], look: [-0.7, 1.0, 1.8], fov: 48 };
    } else if (sh(871, 930)) {  // 17. meanwhile: frost creeps under Gus's blanket (x-ray glow, Gus asleep on a crate)
      const t = GUST[0]; cam = K.fit([[t.x - 1.3, t.y, t.z], [t.x + 1.3, t.y + 3.3, t.z], ...B(gp, 1.4)], { yaw: lerp(125, 115, u), pitch: 10, fov: 40 * K.push(u, 0.05), margin: 1.1, maxDist: 8 });
    } else if (sh(930, 983)) {  // 18. crackling like a hungry animal (low wide over the frosty blankets)
      cam = { pos: [lerp(14.5, 13.5, u), 0.7, lerp(4, 3, u)], look: [5, 2.0, -9], fov: 44 * K.punch(f, F.HUNGRY, 0.06, 6) }; dof = { focus: 9, cinf: 4 };
    } else if (sh(983, 1056)) { // 19. the trick: freezing water gives off a little heat (x-ray orbit of Rosa's iced tree)
      cam = K.fit([[HT[0] - 1.4, HT[1], HT[2] - 1.4], [HT[0] + 1.4, HT[1] + 3.4, HT[2] + 1.4]], { yaw: lerp(40, 85, u), pitch: lerp(10, 16, u), fov: 40, margin: 1.05, maxDist: 8 });
    } else if (sh(1056, 1145)) { // 20. keep spraying, so the ice never drops below zero: wide of the glittering grove, sprinklers
      cam = K.fit([[-12, 0, -10], [-3, 3.2, 1.2], ...B(rp)], { yaw: lerp(95, 75, u), pitch: lerp(18, 12, u), fov: 44, margin: 0.95, maxDist: 16 });
    } else if (sh(1145, 1199)) { // 21. cold oranges, not frozen ones (insert: shiny orange in ice vs Gus's frosted one)
      cam = { pos: [HT[0] + 3.4, HT[1] + 2.6, HT[2] + 3.8], look: [HT[0], HT[1] + 1.9, HT[2]], fov: 40 * K.push(u, 0.08) }; dof = { focus: 5.1, cinf: 8 };
    } else if (sh(1199, 1247)) { // 22. dawn: Noodle licks his icicle (full)
      cam = { pos: [pp.x - 0.2, H(pp.x, pp.z) + 1.1, pp.z + 3.3], look: [pp.x - 0.5, H(pp.x, pp.z) + 0.95, pp.z], fov: 46 * K.punch(f, F.LICKED, 0.08, 6) }; dof = { focus: 3.3, cinf: 8 };
    } else if (sh(1247, 1304)) { // 23. Popsicle Rosa sells every orange (crates, townsfolk, SOLD OUT)
      cam = { pos: [lerp(-1.5, -1.1, u), 1.8, 1.4], look: [-0.9, 1.0, 6.4], fov: 50 };
    } else if (sh(1304, 1352)) { // 24. Gus's trees drop frozen oranges (wide: Gus, truck, trees)
      cam = K.fit([...B(gp), [TRK[0] - 2.4, H(TRK[0], TRK[1]), TRK[1]], [4, 3.5, -1.5], [7.5, 3.5, -5.5]], { yaw: lerp(60, 50, u), pitch: 8, fov: 42, margin: 1.05, maxDist: 11 });
    } else if (sh(1352, F.RIGHT)) { // 25. like bowling balls (low, following a falling orange)
      const o = FALL[4].position; cam = { pos: [TRK[0] + 3.2, H(TRK[0], TRK[1]) + 0.7, TRK[1] + 3.6], look: [o.x, Math.max(o.y, 1.4), o.z], fov: 44 }; dof = { focus: 4.5, cinf: 6 };
    } else {                     // 26. right onto his truck: impact, punch, shake — ends on the last thud
      const last = F.DROPPED - 10 + 25 * 3.2 + 22;
      cam = ofs(K.fit([[TRK[0] - 2.2, H(TRK[0], TRK[1]), TRK[1]], [TRK[0] + 1.8, H(TRK[0], TRK[1]) + 2.4, TRK[1]], ...B(gp)], { yaw: lerp(95, 90, u), pitch: 24, fov: 40 * K.punch(f, F.TRUCK, 0.12, 6) * K.punch(f, TOTAL - 4, 0.08, 4), margin: 1.3, maxDist: 9 }),
        [...K.shake(f, F.TRUCK, 0.05, 7), 0]); void last;
      const s2 = K.shake(f, TOTAL - 4, 0.05, 7); cam.pos[0] += s2[0]; cam.pos[1] += s2[1];
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    // the hose spray (an arc of droplets) + sprinkler mist over each nearby tree while it's freezing
    if (f < 1199 && !(f >= 611 && f < 680) && !(f >= 735 && f < 779)) for (let j = 0; j < 4; j++) K.steam(f, [rp.x + (0.6 + j * 0.35) * Math.sin(rp.yaw), H(rp.x, rp.z) + 1.3 + 0.25 * Math.sin(j * 0.9), rp.z + (0.6 + j * 0.35) * Math.cos(rp.yaw)], { rate: 6, size: 0.12 + j * 0.05, rise: -0.3, life: 18, drift: [Math.sin(rp.yaw) * 0.8, Math.cos(rp.yaw) * 0.8], color: '#e8f8ff', seed: 2 + j });
    if (f < 1199) for (let k = 0; k < 6; k++) { const t = ROSAT[k]; K.steam(f, [t.x + 0.9, t.y + 1.2, t.z + 0.9], { rate: 3, size: 0.35, rise: 0.6, life: 30, drift: [0, 0], color: '#e8f8ff', seed: 10 + k }); }
    if (f >= F.CRACK - 6 && f < 983) K.steam(f, [GUST[0].x, GUST[0].y + 2.0, GUST[0].z + 1.1], { rate: 8, size: 0.3, rise: 0.3, life: 24, drift: [0.2, 0.1], color: '#dff4ff', seed: 7 });
    if (f >= 680 && f < 871) K.steam(f, [gp.x + 0.25 * Math.sin(gp.yaw), H(gp.x, gp.z) + 1.85, gp.z + 0.25 * Math.cos(gp.yaw)], { rate: 3, size: 0.15, rise: 0.4, drift: [0.1, 0], seed: 3 });   // frosty breath
    for (const fz of [F.TRUCK, TOTAL - 4]) if (f >= fz && f < fz + 20) K.puff(f, fz, TRK[0], TRK[1] + 0.9, 8, 0.5, '#f4f8ff');
    K.mist(f, 550, 14); K.mist(f, 1193, 14);
    // ---------- graphics ----------
    K.badge(f, F.HUNDRED, '400 TREES', { sx: 0.45, sy: 0.18 }, { icon: 'check', f1: F.PURPOSE - 2 });
    K.badge(f, F.PURPOSE, 'ON PURPOSE', { sx: 0.45, sy: 0.22 }, { style: 'stamp', f1: 138 });
    K.badge(f, F.FORTY, 'COLDEST NIGHT IN 40 YEARS', { sx: 0.45, sy: 0.18 }, { icon: 'warn', f1: 202 });
    K.badge(f, F.RENT, 'ORANGES = RENT', { sx: 0.45, sy: 0.18 }, { icon: 'coin', f1: 252 });
    K.badge(f, F.BLANKETS, 'WOOL BLANKETS', { sx: 0.45, sy: 0.18 }, { icon: 'check', f1: 428 });
    K.badge(f, F.POPROSA, 'POPSICLE ROSA', { sx: 0.45, sy: 0.22 }, { style: 'stamp', f1: 478 });
    K.badge(f, F.ZERO, 'UNDER THE ICE: 0', { sx: 0.45, sy: 0.18 }, { icon: 'check', f1: 678 });
    K.badge(f, F.SIX, 'AIR: MINUS 6', { sx: 0.45, sy: 0.18 }, { icon: 'down', f1: 733 });
    K.badge(f, F.STILL, 'STILL 0', { sx: 0.45, sy: 0.22 }, { style: 'stamp', f1: 777 });
    K.badge(f, F.HEAT, 'FREEZING WATER = A LITTLE HEAT', { sx: 0.45, sy: 0.18 }, { icon: 'up', f1: 1054 });
    K.badge(f, F.ZERO2, 'ICE STAYS AT 0', { sx: 0.45, sy: 0.18 }, { icon: 'check', f1: 1143 });
    K.badge(f, F.BOWLING, 'FROZEN SOLID', { sx: 0.45, sy: 0.18 }, { icon: 'x', f1: TOTAL });
    K.emote(f, F.DROWN - 2, 'anger', GUS, { dur: 24 });
    K.emote(f, F.ICICLE, 'heart', () => [pp.x, H(pp.x, pp.z) + 1.3, pp.z], { dur: 24 });
    K.emote(f, F.WEIRD, 'q', ROSA, { dur: 22 });
    K.emote(f, F.SIX, 'qbang', GUS, { dur: 24 });
    K.emote(f, F.CRACK, 'sweat', GUS, { dur: 24 });
    K.emote(f, F.LICKED + 4, 'heart', () => [pp.x, H(pp.x, pp.z) + 1.4, pp.z], { dur: 26 });
    K.emote(f, F.TRUCK + 1, 'stars', GUS, { dur: 30 });
    // ---------- light: dusk -> moonlit night with lantern pools -> pink dawn ----------
    let L;
    if (dusk) L = K.light('golden', { az: 75, el: lerp(14, 7, f / 556), sun: '#ff9a6a', skyTop: '#3a4a8a', skyHor: '#ff9a7a', fog: '#c88a8a', exposure: 1.05, sat: 0.85, ink: 0.5, hemi: 1.0 });
    else if (night) L = K.light('night', { az: 60, el: 38, hemi: 0.75, sunI: 1.5, exposure: 1.85, sat: 0.85, ink: 0.55, sun: '#a8c0ff' });
    else L = K.light('morning', { az: 70, el: 12, exposure: 1.1, sat: 0.88, ink: 0.5, sun: '#ffc0a0', skyHor: '#ffc8b8' });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
