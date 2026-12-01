// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Parking Garages Have Teeth" — invented story, engine 11: The Loophole (SCRIPTS.md §000).
// Schemer Duke reverses out of Grand Garage through the gateless entrance every night (the booth only guards the exit):
// gold hubcaps, a fur steering wheel, a tuxedo for Meatball the bulldog (who only wants his head out the window). Cousin Sal
// sells free-parking stickers, sixty cars beep out backwards, the owner's PLEASE DON'T sign gets flattened. One rainy Tuesday
// a yellow strip appears; Mrs. Pratt knits beside it, points her needle at his tyres: pop pop pop pop. Going in the teeth lie
// flat, going out they bite. Duke pushes the car home backwards; Meatball's head is finally out of the window.
import { TOTAL, LINES, WORDS, wf } from './garageteeth_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const wn = (li, str, k) => WORDS.filter((x) => x[2] === li && x[0].toLowerCase().replace(/[^a-z]/g, '').startsWith(str))[k][1];
let THREE, F = {}, DUKE, MEAT, GUS, SAL, PRATT, EXTRAS, CAR = {}, PARADE = [], STRIP = {}, SIGN, ARM, XR = {}, NEEDLE, STICK, HUBFALL;
const LANE = -3, STRIPZ = 7.6, BOOTH = [0.1, 0.12, 9.3], CHAIR = [-5.75, 0, 6.6];

// Duke's car path: s = metres reversed out of the garage; straight out the entrance lane, a backward arc onto the street, along it
function carPose(s) {
  if (s <= 10) return { x: LANE, z: 3 + s, yaw: Math.PI / 2 };
  const A = 3 * Math.PI / 2; if (s <= 10 + A) { const a = (s - 10) / 3; return { x: LANE - 3 + 3 * Math.cos(a), z: 13 + 3 * Math.sin(a), yaw: Math.PI / 2 - a }; }
  return { x: LANE - 3 - (s - 10 - A), z: 16, yaw: 0 };
}
const toW = (p, lx, lz) => [p.x + lx * Math.cos(p.yaw) + lz * Math.sin(p.yaw), p.z - lx * Math.sin(p.yaw) + lz * Math.cos(p.yaw)];

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { WAVE: W(0, 'waving'), BOOTH0: W(0, 'booth'), TWENTY: W(1, 'twenty'), ZERO: W(1, 'zero'), FORTY: W(1, 'forty'), EXIT: W(2, 'exit'), ENTR: W(2, 'entrance'), GATE: W(2, 'gate'),
      GOLD: W(3, 'gold'), FUR: W(3, 'fur'), TUX: W(3, 'bulldog'), MEAT: W(4, 'meatball'), WINDOW: W(4, 'window'), BACK1: W(4, 'back'), GRIN1: W(4, 'grinned'),
      SAL: W(5, 'sal'), STICK: W(5, 'stickers'), TEN: W(5, 'ten'), FRIDAY: W(6, 'friday'), SIXTY: W(6, 'sixty'), REWIND: W(6, 'rewind'),
      PRATT: W(7, 'pratt'), TAPED: W(7, 'taped'), DONT: W(7, 'dont'), OVER: W(8, 'over'), THREE: W(8, 'three'), WORRY: W(9, 'worry'), TELL: W(9, 'tell'),
      RAINY: W(10, 'rainy'), STRIP: W(10, 'strip'), ENTR2: W(10, 'entrance'), SAT: W(11, 'sat'), KNIT: W(11, 'knitting'), BACK2: W(11, 'back'), GRIN2: W(11, 'grinned'),
      LOOK: W(12, 'look'), POINTED: W(12, 'pointed'), TIRES: W(12, 'tires'), POP: [0, 1, 2, 3].map((k) => wn(13, 'pop', k)), GOIN: W(13, 'going'), FLAT: W(13, 'flat'), OUT: W(13, 'out'), BITE: W(13, 'bite'),
      HOW: W(14, 'how'), TEETH: W(14, 'teeth'), PUSHED: W(15, 'pushed'), BACKW: W(15, 'backwards'), MEAT2: W(15, 'meatball'), HUNG: W(15, 'hung'), HEAD: W(15, 'head') };
    // ================= the garage: ground floor, concrete, pillars, painted bays, pipes, signs =================
    const G = K.group();
    const conc = K.mat('rock', '#8a847a', { detail: 0.9, amt: 0.25, grime: 0.5 }), wallM = K.mat('plaster', '#c8b89a', { detail: 1.2 }), brick = K.mat('brick', '#8a3e2c', { detail: 0.6 });
    const yel = K.paint('#f2c230', { rough: 0.5 }), blk = K.paint('#1d1d22', { rough: 0.6 }), wht = K.paint('#efe8d8', { rough: 0.7 }), wood = K.mat('wood', '#6a4028');
    K.slab(-11, 11, -0.1, 0, -15, 8.4, conc, G, false);
    K.slab(-11, 11, 3.4, 3.6, -15, 8.4, K.mat('rock', '#6a665e', { detail: 1.2 }), G, false);   // ceiling
    K.slab(-11.2, -11, 0, 3.4, -15, 8.4, wallM, G); K.slab(11, 11.2, 0, 3.4, -15, 8.4, wallM, G); K.slab(-11, 11, 0, 3.4, -15.2, -15, wallM, G);
    for (const [a, b] of [[-11, -11], [-15, -15]]) void a, b;
    // wall stripe + level signs + painted arrows + bay lines + oil stains
    K.slab(-10.98, -10.9, 0.9, 1.2, -15, 8.4, K.paint('#2a6a9a'), G); K.slab(10.9, 10.98, 0.9, 1.2, -15, 8.4, K.paint('#2a6a9a'), G); K.slab(-11, 11, 0.9, 1.2, -14.98, -14.9, K.paint('#2a6a9a'), G);
    for (let z = -13; z <= 5; z += 2.7) for (const sx of [-1, 1]) { K.slab(sx * 10.9 - 2.3 * (sx > 0 ? 1 : 0), sx * 10.9 + 2.3 * (sx < 0 ? 1 : 0) - (sx < 0 ? 0 : 0), 0.002, 0.012, z - 0.05, z + 0.05, wht, G, false); }
    for (let z = -13; z <= 5; z += 2.7) for (const x0 of [-10.9, 8.6]) K.slab(x0, x0 + 2.3, 0.003, 0.013, z - 0.05, z + 0.05, wht, G, false);
    for (const [x, z, r] of [[LANE, 0, Math.PI], [LANE, -6, Math.PI], [3, -2, 0], [3, 3.5, 0]]) { const ar = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.6), S.textMat(r ? '↓' : '↑', { bg: '#00000000', fg: '#f4efe4', w: 128, h: 220, border: false })); ar.material.transparent = true; ar.rotation.x = -Math.PI / 2; ar.rotation.z = r; ar.position.set(x, 0.015, z); G.add(ar); }
    for (let k = 0; k < 14; k++) { const st = new THREE.Mesh(new THREE.CircleGeometry(0.25 + hash(k) * 0.4, 18), new THREE.MeshStandardMaterial({ color: '#2a2622', roughness: 0.15, transparent: true, opacity: 0.55 })); st.rotation.x = -Math.PI / 2; st.position.set(-9 + hash(k + 3) * 18, 0.006, -13 + hash(k + 5) * 19); st.scale.y = 0.6 + hash(k + 9) * 0.6; sc.add(st); }
    // pillars with yellow/black hazard skirts
    const hz = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#f2c230'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#1d1d22'; for (let k = -2; k < 8; k++) { g.beginPath(); g.moveTo(k * 24, 64); g.lineTo(k * 24 + 12, 64); g.lineTo(k * 24 + 44, 0); g.lineTo(k * 24 + 32, 0); g.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(2, 1); return t; })();
    const hzM = K.toon({ color: '#ffffff', map: hz, kind: 'grime', amt: 0.2 });
    for (const x of [-6.2, 6.2]) for (const z of [-11, -5, 1]) { K.slab(x - 0.3, x + 0.3, 0, 3.4, z - 0.3, z + 0.3, wallM, G); K.slab(x - 0.31, x + 0.31, 0, 0.8, z - 0.31, z + 0.31, hzM, G);
      const n = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), S.textMat(['A', 'B', 'C'][(z + 11) / 6] + (x < 0 ? '1' : '2'), { bg: '#2a6a9a', fg: '#ffffff', w: 96, h: 96 })); n.position.set(x, 2.3, z + 0.32); G.add(n); }
    // ceiling pipes, beams, sprinkler heads, a long lamp rail
    for (let x = -9; x <= 9; x += 3) K.slab(x - 0.15, x + 0.15, 3.0, 3.4, -15, 8, K.mat('rock', '#7a766e'), G, false);
    for (const [z, c] of [[-1.5, '#c0392b'], [-1.0, '#5a6a7a'], [4.5, '#3a7a4a']]) { const p = K.cyl(0.07, 0.07, 22, K.paint(c, { rough: 0.4, metal: 0.3 }), 0, 0, 0, G, 12); p.rotation.z = Math.PI / 2; p.position.set(0, 2.85, z); }
    for (let x = -9; x <= 9; x += 2) K.sphere(0.05, K.chrome(), x, 2.75, -1.5, G);
    // back wall signs, fire extinguisher, elevator, a vending machine, posters
    { const s1 = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.8), S.textMat('GRAND GARAGE · LEVEL 1', { bg: '#1a2a3a', fg: '#f2c230', w: 840, h: 160 })); s1.position.set(0, 2.2, -14.88); G.add(s1);
      const s2 = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0), S.textMat('PAY AT|THE EXIT', { bg: '#f4ead2', fg: '#c0392b', w: 320, h: 200 })); s2.position.set(-10.88, 2.0, 2.5); s2.rotation.y = Math.PI / 2; G.add(s2);
      const s3 = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.0), S.textMat('NO|HONKING', { bg: '#f4ead2', fg: '#1a2a3a', w: 280, h: 200 })); s3.position.set(10.88, 2.0, -3); s3.rotation.y = -Math.PI / 2; G.add(s3);
      K.rbox(1.4, 2.4, 0.2, 0.04, K.chrome(), 4, 1.2, -14.88, G); K.rbox(0.05, 2.3, 0.22, 0.01, blk, 4, 1.2, -14.86, G); const ev = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.25), S.textMat('LIFT', { bg: '#1a2a3a', fg: '#ffffff', w: 160, h: 50, border: false })); ev.position.set(4, 2.6, -14.86); G.add(ev);
      K.rbox(0.9, 1.9, 0.7, 0.05, K.paint('#c0392b', { rough: 0.3 }), -4, 0.95, -14.5, G); const vm = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.9), S.textMat('SODA|25¢', { bg: '#f4efe4', fg: '#c0392b', w: 120, h: 180 })); vm.position.set(-4, 1.2, -14.14); G.add(vm);
      for (const [x, z, ry] of [[-10.9, -7, Math.PI / 2], [10.9, 4.2, -Math.PI / 2]]) { K.rbox(0.25, 0.5, 0.25, 0.05, K.paint('#c0392b', { rough: 0.3 }), x + (ry > 0 ? 0.15 : -0.15), 1.0, z, G); }
      const po = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.4), S.textMat('LOST|CAT?|ASK GUS', { bg: '#fdf6e4', fg: '#3a2418', w: 200, h: 280 })); po.position.set(-10.88, 1.9, -9); po.rotation.y = Math.PI / 2; G.add(po); }
    // ---- the front wall: brick facade with two openings (IN at the left, OUT at the right) ----
    for (const [a, b] of [[-11, -5.2], [-0.8, 0.9], [5.1, 11]]) K.slab(a, b, 0, 3.4, 8.0, 8.4, brick, G);
    K.slab(-11, 11, 3.4, 7.4, 8.0, 8.4, brick, G);
    for (const [a, b] of [[-5.2, -0.8], [0.9, 5.1]]) { K.slab(a, b, 3.0, 3.4, 8.0, 8.5, K.paint('#2a3a4a', { rough: 0.4 }), G); }
    K.slab(-11.2, 11.2, 7.4, 7.6, 7.9, 8.6, K.paint('#d8cdb4'), G); K.slab(-11.2, 11.2, 3.4, 3.5, 8.38, 8.6, K.paint('#d8cdb4'), G);
    for (let x = -9.5; x <= 9.5; x += 2.4) if (Math.abs(x) > 1.6) { K.slab(x - 0.7, x + 0.7, 4.3, 6.0, 8.38, 8.46, K.paint('#ffcf7a', { rough: 0.3, emissive: '#ffb040' }), G); K.slab(x - 0.78, x + 0.78, 4.22, 4.3, 8.38, 8.5, K.paint('#d8cdb4'), G); K.slab(x - 0.04, x + 0.04, 4.3, 6.0, 8.44, 8.5, K.paint('#3a2a1e'), G); }
    { const big = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.0), S.textMat('GRAND GARAGE', { bg: '#7a1e2a', fg: '#ffd870', w: 1024, h: 160 })); big.position.set(0, 6.6, 8.47); G.add(big);
      const inS = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.4), S.textMat('IN →', { bg: '#2a7a4a', fg: '#ffffff', w: 280, h: 80 })); inS.position.set(-3.0, 3.2, 8.52); G.add(inS);
      const outS = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.4), S.textMat('OUT · PAY', { bg: '#c0392b', fg: '#ffffff', w: 280, h: 80 })); outS.position.set(3.0, 3.2, 8.52); G.add(outS);
      const price = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.0), S.textMat('$20|A NIGHT', { bg: '#fdf6e4', fg: '#7a1e2a', w: 300, h: 200 })); price.position.set(-6.6, 2.0, 8.47); G.add(price); }
    // ---- the booth (guards the exit) with a lit window, a barrier arm across the exit lane ----
    { const B = K.group(G); B.position.set(...BOOTH); const bm = K.paint('#e8dcc0', { rough: 0.5 }), tr = K.paint('#7a1e2a', { rough: 0.4 });
      K.rbox(1.5, 1.0, 1.5, 0.05, bm, 0, 0.5, 0, B); for (const [x, z] of [[-0.72, -0.72], [0.72, -0.72], [-0.72, 0.72], [0.72, 0.72]]) K.rbox(0.08, 1.2, 0.08, 0.02, tr, x, 1.6, z, B);
      K.rbox(1.5, 0.12, 1.5, 0.04, tr, 0, 2.25, 0, B); K.rbox(1.7, 0.1, 1.7, 0.04, tr, 0, 2.35, 0, B); K.rbox(1.5, 0.15, 1.5, 0.05, tr, 0, 1.05, 0, B);
      K.rbox(1.42, 0.06, 1.42, 0.02, bm, 0, 2.18, 0, B); const t = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.28), S.textMat('TICKETS', { bg: '#7a1e2a', fg: '#ffd870', w: 300, h: 70, border: false })); t.position.set(0, 2.55, 0.86); B.add(t);
      K.rbox(0.5, 0.06, 0.25, 0.01, wood, 0.55, 1.12, 0.4, B); K.rbox(0.25, 0.2, 0.2, 0.03, K.paint('#2a2a30', { metal: 0.5 }), 0.55, 1.25, 0.4, B);
      K.cyl(0.02, 0.02, 0.3, K.gold(), -0.4, 1.12, 0.5, B, 8); }
    ARM = K.group(sc); ARM.position.set(1.0, 1.07, 9.3); { const p = K.rbox(0.25, 0.95, 0.25, 0.04, K.paint('#d8d8d8', { metal: 0.3 }), 0, -0.48, 0, ARM.parent); p.position.set(1.0, 0.6, 9.3); const b = K.group(ARM); for (let k = 0; k < 8; k++) K.rbox(0.48, 0.1, 0.1, 0.03, k % 2 ? K.paint('#c0392b') : K.paint('#f4efe4'), 0.25 + k * 0.5, 0, 0, b); ARM.add(b); }
    // ---- the street outside: sidewalk, road, opposite shops, a lamp, a hydrant, parked cars, a bench ----
    const E = K.group(); K.slab(-40, 40, -0.1, 0.12, 8.4, 10.2, K.mat('rock', '#a8a094', { detail: 0.5 }), E, false); K.slab(-40, 40, 0.1, 0.16, 10.1, 10.25, K.paint('#d8cdb4'), E);
    K.slab(-40, 40, -0.1, 0.0, 10.2, 21.5, K.mat('rock', '#3a3a40', { detail: 1.0, amt: 0.2 }), E, false);
    for (let x = -38; x < 40; x += 4) K.slab(x, x + 2, 0.002, 0.01, 15.9, 16.1, K.paint('#f2c230'), E, false);
    K.slab(-40, 40, -0.1, 0.12, 21.5, 23.5, K.mat('rock', '#a8a094', { detail: 0.5 }), E, false);
    // ramp lip into the garage + the curb cut
    K.slab(-5.2, -0.8, 0, 0.12, 8.0, 8.5, K.mat('rock', '#7a746c'), E, false); K.slab(0.9, 5.1, 0, 0.12, 8.0, 8.5, K.mat('rock', '#7a746c'), E, false);
    const shops = [['BAKERY', '#e8c88a'], ['HATS', '#a8d0c8'], [null, '#d88a6a'], ['DINER', '#c8a8d8'], ['BOOKS', '#e8b07a'], [null, '#b8c8a0']];
    shops.forEach(([s, c], k) => { const b = S.building({ w: 6.4, d: 6, floors: 2 + (k % 2), color: c, gable: k % 3 === 1 ? 'pitched' : 'flat', shop: s, shutters: '#2a4a6a', flowers: true, awning: k % 2 ? '#c0392b' : '#2a6a4a', seed: k + 30 }, E); b.position.set(-16 + k * 6.6, 0.12, 26.6); b.rotation.y = Math.PI; });
    for (const x of [-9, 6.5]) { const l = S.streetLamp(E, true); l.position?.set?.(x, 0.12, 9.6); }
    K.cyl(0.14, 0.16, 0.6, K.paint('#c0392b', { rough: 0.3 }), 8.6, 0.12, 9.4, E, 14); K.sphere(0.15, K.paint('#c0392b', { rough: 0.3 }), 8.6, 0.75, 9.4, E);
    { const c1 = S.car({ kind: 'van', color: '#3a7a9a', seed: 3 }, E); c1.g.position.set(11, 0, 20.3); const c2 = S.car({ kind: 'taxi', color: '#f2c230', seed: 4 }, E); c2.g.position.set(-14, 0, 20.3); c2.g.rotation.y = Math.PI; }
    { const bn = S.bench(E); bn.position?.set?.(-12, 0.12, 22.6); const bi = S.bin(E); bi.position?.set?.(4, 0.12, 22.6); }
    for (const x of [-20, 16]) { const t = S.tree({ h: 4.2, seed: x + 50 }, E); t.position.set(x, 0.12, 22.4); }
    K.nature.scatter({ x0: -30, x1: 30, z0: 8.5, z1: 23.4, h: (x, z) => (z < 10.2 || z > 21.5 ? 0.12 : 0), kinds: { leaf: 1400, pebble: 900, twig: 160, stone: 30 }, avoid: [[-6, 6, 8.3, 21.4]], seed: 11 });
    K.nature.scatter({ x0: -10.5, x1: 10.5, z0: -14.5, z1: 7.8, h: () => 0, kinds: { leaf: 220, pebble: 500, twig: 40 }, avoid: [[-5, -1, -8, 8], [1, 5, -8, 8]], seed: 12 });
    // parked cars in the bays (both walls) with tyres and plates
    const pc = ['#c0392b', '#2a6a9a', '#e8e8ec', '#3a7a4a', '#f2c230', '#7a4a9a', '#d88a3a'];
    for (let k = 0; k < 7; k++) for (const sx of [-1, 1]) { if (sx > 0 && k === 6) continue; const c = S.car({ kind: k % 3 === 2 ? 'van' : 'hatch', color: pc[(k + (sx > 0 ? 3 : 0)) % 7], seed: k * 2 + (sx > 0) }, G); c.g.position.set(sx * 9.5, 0, -11.6 + k * 2.7); c.g.rotation.y = sx > 0 ? 0 : Math.PI; }
    S.bake(G); S.bake(E);
    // lamps: two sodium lamps inside, the booth lamp, the street lamp across = 4
    for (const [x, z] of [[LANE, 1.5], [4, -6]]) { K.rbox(1.2, 0.08, 0.3, 0.03, K.paint('#2a2a30'), x, 3.05, z, sc); const tube = K.rbox(1.0, 0.04, 0.16, 0.02, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc870').multiplyScalar(2) }), x, 3.0, z, sc); void tube; }
    K.lamp(LANE, 2.8, 1.5, { color: '#ffb860', intensity: 22, distance: 12, flicker: 0.03 });
    K.lamp(4, 2.8, -6, { color: '#ffb860', intensity: 14, distance: 11, flicker: 0.05 });
    K.lamp(BOOTH[0], 2.0, BOOTH[2], { color: '#ffd8a0', intensity: 10, distance: 9, glowS: 0.6 });
    K.lamp(-7.5, 4.0, 10.5, { color: '#ffc070', intensity: 26, distance: 18, glowS: 1.0 });
    // ================= hero prop 1: Duke's car (open side windows, a closed glass window for Meatball) =================
    CAR.g = K.group(sc); CAR.body = K.group(CAR.g); { const red = K.paint('#b8222a', { rough: 0.18 }), gd = K.gold({ rough: 0.25 }), ch = K.chrome(), B = CAR.body, dk = K.paint('#2a1a14', { rough: 0.6 });
      K.rbox(4.0, 0.5, 1.8, 0.2, red, 0, 0.62, 0, B); K.rbox(1.3, 0.22, 1.6, 0.15, red, 1.3, 0.92, 0, B); K.rbox(0.9, 0.2, 1.6, 0.12, red, -1.5, 0.9, 0, B);
      for (const z of [-0.9, 0.9]) { K.rbox(3.9, 0.05, 0.03, 0.01, gd, 0, 0.78, z * 1.005, B); K.rbox(1.0, 0.3, 0.04, 0.03, red, -0.35, 1.0, z * 0.98, B); }
      for (const [x, z] of [[0.62, -0.78], [0.62, 0.78], [-1.0, -0.78], [-1.0, 0.78]]) K.rbox(0.07, 0.78, 0.07, 0.02, red, x, 1.35, z, B);
      K.rbox(1.85, 0.08, 1.7, 0.06, red, -0.2, 1.75, 0, B); K.rbox(1.9, 0.03, 1.72, 0.01, gd, -0.2, 1.71, 0, B);
      const glass = new THREE.MeshStandardMaterial({ color: '#cfe8ff', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.22 });
      const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.7), glass); ws.rotation.y = Math.PI / 2; ws.rotation.x = 0; ws.position.set(0.66, 1.35, 0); ws.rotation.z = 0; B.add(ws);
      CAR.win = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.62), new THREE.MeshStandardMaterial({ color: '#d8f0ff', roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.32 })); CAR.win.position.set(-0.2, 1.38, 0.8); B.add(CAR.win);
      K.rbox(1.6, 0.03, 0.03, 0.01, ch, -0.2, 1.7, 0.8, B);
      for (const x of [2.0, -2.0]) K.rbox(0.12, 0.18, 1.86, 0.05, ch, x, 0.42, 0, B);
      for (let k = 0; k < 6; k++) K.rbox(0.03, 0.26, 0.05, 0.01, ch, 2.01, 0.66, -0.3 + k * 0.12, B);
      for (const z of [-0.6, 0.6]) { const hl = K.sphere(0.13, new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2c0').multiplyScalar(1.6) }), 2.0, 0.72, z, B); hl.scale.x = 0.4; K.rbox(0.05, 0.12, 0.3, 0.02, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff3020').multiplyScalar(1.5) }), -2.01, 0.72, z, B); }
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.15), S.textMat('DUKE 1', { bg: '#f2c230', fg: '#1a1a1a', w: 200, h: 60, border: false })); pl.position.set(-2.07, 0.45, 0); pl.rotation.y = -Math.PI / 2; B.add(pl);
      for (const z of [-0.42, 0.42]) { K.rbox(0.6, 0.12, 0.6, 0.05, K.paint('#6a3a1e', { rough: 0.5 }), -0.3, 0.6, z, B); K.rbox(0.12, 0.55, 0.6, 0.05, K.paint('#6a3a1e', { rough: 0.5 }), -0.65, 0.9, z, B); }
      K.rbox(0.3, 0.3, 1.6, 0.05, dk, 0.55, 0.95, 0, B);
      CAR.wheel = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.018, 8, 24), K.paint('#1a1a1a')); CAR.wheel.position.set(0.32, 1.12, -0.42); CAR.wheel.rotation.y = Math.PI / 2; CAR.wheel.rotation.x = 0.4; B.add(CAR.wheel);
      CAR.fur = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.045, 10, 26), K.toon({ color: '#f08ab8', kind: 'fabric', amt: 0.6, bump: 0.01, detail: 0.05 })); CAR.fur.position.copy(CAR.wheel.position); CAR.fur.rotation.copy(CAR.wheel.rotation); B.add(CAR.fur);
      CAR.dice = K.group(B); CAR.dice.position.set(0.5, 1.6, 0); for (const dz of [-0.06, 0.06]) K.rbox(0.07, 0.07, 0.07, 0.015, K.paint('#f4efe4'), 0, -0.2, dz, CAR.dice); }
    CAR.wheels = []; CAR.tires = []; CAR.hubs = [];
    for (const x of [1.3, -1.3]) for (const z of [-0.84, 0.84]) { const w = K.group(CAR.g); w.position.set(x, 0.36, z); const t = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.11, 10, 24), K.paint('#1a1a1a', { rough: 0.7 })); w.add(t); const r = K.cyl(0.2, 0.2, 0.1, K.chrome(), 0, -0.05, 0, w, 18); r.rotation.x = Math.PI / 2; r.position.set(0, 0, 0);
      const hb = K.group(w); hb.position.z = z > 0 ? 0.07 : -0.07; { const d = K.cyl(0.19, 0.19, 0.03, K.gold({ rough: 0.2 }), 0, -0.015, 0, hb, 24); d.rotation.x = Math.PI / 2; d.position.set(0, 0, 0); for (let k = 0; k < 6; k++) { const sp = K.rbox(0.3, 0.025, 0.02, 0.005, K.gold(), 0, 0, z > 0 ? 0.02 : -0.02, hb); sp.rotation.z = k * Math.PI / 6; } }
      CAR.wheels.push(w); CAR.tires.push(t); CAR.hubs.push(hb); }
    CAR.g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    HUBFALL = K.group(sc); { const d = K.cyl(0.19, 0.19, 0.03, K.gold({ rough: 0.2 }), 0, -0.015, 0, HUBFALL, 24); d.rotation.x = Math.PI / 2; d.position.set(0, 0, 0); for (let k = 0; k < 6; k++) { const sp = K.rbox(0.3, 0.025, 0.02, 0.005, K.gold(), 0, 0, 0.02, HUBFALL); sp.rotation.z = k * Math.PI / 6; } }
    // the parade: six more cars that reverse out behind Duke
    for (let k = 0; k < 6; k++) PARADE.push(S.car({ kind: k % 3 === 1 ? 'taxi' : k % 3 === 2 ? 'van' : 'hatch', color: ['#2a6a9a', '#f2c230', '#3a7a4a', '#e8e8ec', '#7a4a9a', '#d88a3a'][k], seed: k + 10 }));
    PARADE.forEach((c) => { const st = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.3), S.textMat('FREE|PARKING', { bg: '#f2c230', fg: '#c0392b', w: 120, h: 90, border: false })); st.position.set(0.62, 1.32, 0); st.rotation.y = Math.PI / 2; c.g.add(st); });
    // ================= hero prop 2: the one-way teeth (yellow/black strip, chrome teeth on hinges, bolts, a warning sign) =================
    STRIP.g = K.group(sc); STRIP.teeth = []; { const g = STRIP.g; const base = K.rbox(4.3, 0.07, 0.42, 0.03, K.toon({ color: '#ffffff', map: hz, kind: 'metal', amt: 0.2 }), 0, 0.035, 0, g); void base;
      for (let k = 0; k < 16; k++) { const x = -2.0 + k * 0.267; K.sphere(0.022, K.chrome(), x + 0.13, 0.075, 0.15, g); K.sphere(0.022, K.chrome(), x + 0.13, 0.075, -0.15, g);
        const t = K.group(g); t.position.set(x, 0.07, 0.08); const c = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.24, 4), K.chrome()); c.position.y = 0.12; t.add(c); const hn = K.cyl(0.025, 0.025, 0.1, K.paint('#3a3a40', { metal: 0.6 }), 0, 0, 0, t, 10); hn.rotation.z = Math.PI / 2; hn.position.set(0, 0, 0); STRIP.teeth.push(t); }
      STRIP.post = K.group(g); STRIP.post.position.set(-2.55, 0, -0.5); K.cyl(0.04, 0.04, 1.6, K.paint('#d8d8d8', { metal: 0.4 }), 0, 0, 0, STRIP.post, 10);
      const ws = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.7), S.textMat('DO NOT|BACK UP|TIRE DAMAGE', { bg: '#f2c230', fg: '#1a1a1a', w: 240, h: 190 })); ws.position.set(0, 1.4, 0.03); STRIP.post.add(ws); }
    STRIP.g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    // ================= Pratt's knitting corner + the PLEASE DON'T sign + Sal's sticker sign =================
    { const C = K.group(sc); C.position.set(...CHAIR); K.rbox(0.55, 0.06, 0.5, 0.02, K.paint('#2a6a4a'), 0, 0.45, 0, C); K.rbox(0.55, 0.5, 0.06, 0.02, K.paint('#2a6a4a'), 0, 0.72, -0.25, C); for (const [x, z] of [[-0.24, -0.22], [0.24, -0.22], [-0.24, 0.22], [0.24, 0.22]]) K.cyl(0.015, 0.015, 0.45, K.chrome(), x, 0, z, C, 6);
      K.cyl(0.2, 0.16, 0.25, K.mat('wood', '#a8703a'), 0.55, 0, 0.1, C, 14); for (const [c, dx] of [['#c0392b', -0.06], ['#2a6a9a', 0.07], ['#f2c230', 0]]) K.sphere(0.08, K.toon({ color: c, kind: 'fabric', amt: 0.5 }), 0.55 + dx, 0.3, 0.1 + dx, C);
      K.cyl(0.18, 0.18, 0.04, K.mat('wood', '#7a4a2a'), -0.55, 0.45, 0.1, C, 14); K.cyl(0.02, 0.02, 0.45, K.mat('wood', '#5a3420'), -0.55, 0, 0.1, C, 6); K.cyl(0.08, 0.07, 0.1, K.paint('#f4efe4'), -0.55, 0.49, 0.1, C, 12); K.cyl(0.06, 0.06, 0.02, K.paint('#d88a3a'), -0.55, 0.57, 0.1, C, 12); }
    SIGN = K.group(sc); { K.rbox(0.9, 1.0, 0.05, 0.02, K.mat('wood', '#c89a5a'), 0, 0.55, 0, SIGN); const t = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.85), S.textMat('PLEASE|DON\'T', { bg: '#fdf6e4', fg: '#c0392b', w: 200, h: 210 })); t.position.set(0, 0.6, 0.03); SIGN.add(t); for (const x of [-0.4, 0.4]) K.rbox(0.04, 0.6, 0.04, 0.01, K.mat('wood', '#7a4a2a'), x, 0.3, -0.15, SIGN); }
    STICK = S.protestSign('FREE|PARKING $10', { bg: '#f2c230', fg: '#c0392b' });
    // x-ray: a giant ghost tooth + a ghost tyre for the explanation
    XR.box = K.holoBox(1.3, 0.7, 2.6, -1.45, 0.35, STRIPZ); XR.wheel = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.1, 8, 24), K.holo('#36e2ff')); sc.add(XR.wheel);
    XR.inL = K.trace([[-0.95, 0.9, STRIPZ + 1.4], [-0.95, 0.9, STRIPZ - 1.4]], { color: '#5aff7a', r: 0.03 });
    XR.outL = K.trace([[-1.95, 0.9, STRIPZ - 1.4], [-1.95, 0.9, STRIPZ + 1.4]], { color: '#ff4a3a', r: 0.03 });
    // ================= cast =================
    DUKE = K.stick({ jacket: '#6a2a8a', pants: '#2a2030', hairStyle: 'short', hair: '#1a1a1a', moustache: '#1a1a1a', glasses: '#c8a030', bowtie: '#f2c230', belt: '#3a2418', vest: '#f2c230', collar: '#ffffff' }, { key: 'duke' });
    GUS = K.stick({ jacket: '#2a4a6a', hat: 'police', hatColor: '#2a4a6a', tie: '#c0392b', badge: true, vest: '#e8dcc0', build: 'stout' }, { key: 'gus' });
    SAL = K.stick({ jacket: '#e8742a', pants: '#3a2a1e', hat: 'cap', cap: '#2a7a4a', hairStyle: 'spiky', hair: '#5a3420', scarf: '#f2c230', belt: '#3a2418', pockets: true }, { key: 'sal' });
    PRATT = K.stick({ jacket: '#8a5a9a', dress: '#3a6a8a', hairStyle: 'bun', hair: '#c8c4c0', glasses: true, scarf: '#c0392b', collar: '#ffffff', apron: false }, { key: 'pratt' });
    NEEDLE = K.group(PRATT.hands.R); { const n = K.cyl(0.008, 0.008, 0.34, K.chrome(), 0, -0.04, 0, NEEDLE, 6); void n; K.sphere(0.018, K.paint('#c0392b'), 0, 0.3, 0, NEEDLE); }
    MEAT = K.animal('dog', { name: 'meatball', color: '#d8b08a', belly: '#f4ead8', scale: 1.05 });
    { const tie = K.group(MEAT.head); tie.position.set(0, -0.15, 0.05); for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.08, 4), K.paint('#1a1a1a')); w.rotation.z = sx * Math.PI / 2; w.position.x = sx * 0.04; tie.add(w); } K.sphere(0.02, K.paint('#1a1a1a'), 0, 0, 0, tie); MEAT.tux = tie;
      const col = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 8, 20), K.paint('#f4efe4')); col.rotation.x = Math.PI / 2; col.position.set(0, -0.12, -0.05); MEAT.head.add(col); MEAT.col = col; }
    EXTRAS = S.extras(5, { x0: -18, len: 34, z: 22.4, spread: 0.6, seed: 4 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const rain = f >= 903;
    // ---------- Duke's car: s (metres reversed) per beat ----------
    let s = 0, on = true;
    if (f < 107) s = lerp(0.2, 9.6, f / 107);
    else if (f < 206) s = 9.6 + (f - 107) * 0.13;
    else if (f < 297) s = lerp(9.5, -5, e3((f - 206) / 88));
    else if (f < 607) s = -5;
    else if (f < 686) s = lerp(-1, 14, (f - 607) / 79);
    else if (f < 759) { on = false; s = 14; }
    else if (f < 846) s = 3.5 + (f - F.OVER - 2) * 0.17;
    else if (f < 903) s = 11.8 + (f - 846) * 0.01;
    else if (f < 1060) { const u = sm(F.STRIP + 8, 1052, f); s = lerp(9.5, 2.3, u); }
    else if (f < 1174) s = lerp(2.3, 3.28, sm(1074, 1172, f));
    else if (f < 1188) s = lerp(3.28, 5.92, (f - 1174) / 14);
    else if (f < 1345) s = lerp(5.92, 6.25, sm(1188, 1200, f));
    else s = 6.25 + Math.max(0, f - F.PUSHED + 2) * 0.03;
    const cp = carPose(s); CAR.g.visible = on; CAR.g.position.set(cp.x, 0, cp.z); CAR.g.rotation.y = cp.yaw;
    const moving = (f < 297) || (f >= 607 && f < 686) || (f >= 759 && f < 846) || (f >= 903 && f < 1200) || f >= F.PUSHED;
    const dir = f >= 206 && f < 297 || (f >= 903 && f < 1060) ? -1 : 1;
    const popped = F.POP.filter((p) => f >= p).length, popOrder = [0, 1, 2, 3];   // rear L, rear R, front L, front R -> wheels index order: [front L? ...]
    const wOrder = [2, 3, 0, 1];   // CAR.wheels: 0 = x+1.3 z-, 1 = x+1.3 z+, 2 = x-1.3 z-, 3 = x-1.3 z+ ; rear (−x) pops first
    CAR.wheels.forEach((w, k) => { const pi = wOrder.indexOf(k), flat = f >= F.POP[pi] ? sm(F.POP[pi], F.POP[pi] + 5, f) : 0; w.rotation.z = (moving ? -s * 3.2 : -s * 3.2); w.scale.set(1, 1 - 0.38 * flat, 1); w.position.y = 0.36 - 0.12 * flat; });
    CAR.body.position.y = -0.03 * popped + 0.012 * Math.sin(f * 0.9) * (moving ? 1 : 0.3) * (popped < 4 ? 1 : 0.2); CAR.body.rotation.z = (popped === 2 ? 0.03 : 0) - (popped === 1 ? 0.015 : 0);
    void popOrder;
    CAR.hubs.forEach((h) => { const g = e3((f - F.GOLD + 2) / 8); h.scale.setScalar(Math.max(0.001, g)); });
    HUBFALL.visible = f >= TOTAL - 20; if (HUBFALL.visible) { const u = clamp((f - (TOTAL - 20)) / 16, 0, 1); const hw = CAR.hubs[3].getWorldPosition(new THREE.Vector3()); HUBFALL.position.set(hw.x + u * 0.5, Math.max(0.19, hw.y + 0.3 * Math.sin(Math.PI * u) - 0.25 * u), hw.z + u * 0.6); HUBFALL.rotation.set(0, cp.yaw, f >= TOTAL - 4 ? Math.PI / 2 * 0.9 : u * 3); if (f >= TOTAL - 4) HUBFALL.position.y = 0.03; }
    if (HUBFALL.visible) CAR.hubs[3].visible = false;
    CAR.wheel.visible = f < F.FUR; CAR.fur.visible = f >= F.FUR; CAR.fur.scale.setScalar(f >= F.FUR ? 0.6 + 0.4 * e3((f - F.FUR) / 6) : 1);
    CAR.dice.rotation.x = 0.25 * Math.sin(f * 0.25);
    CAR.win.position.y = 1.38 - 0.62 * e3((f - F.HUNG + 6) / 8) * (f >= F.HUNG - 6 ? 1 : 0);
    // ---------- Duke (seated, then out pushing) ----------
    const dk = [[0, 'wave', { expr: 'grin' }], [F.TWENTY - 2, 'wave', { expr: 'smug' }], [F.ZERO - 2, 'cheer', { expr: 'laugh' }], [F.EXIT - 4, 'idle', { expr: 'smug' }],
      [F.GOLD - 3, 'celebrate', { expr: 'excited' }], [F.FUR - 2, 'idle', { expr: 'gloat' }], [F.MEAT - 3, 'idle', { expr: 'deadpan' }], [F.BACK1 - 3, 'point', { expr: 'grin', talk: true }], [F.GRIN1 - 2, 'idle', { expr: 'gloat' }],
      [F.SAL - 3, 'cheer', { expr: 'laugh' }], [F.SIXTY - 3, 'wave', { expr: 'laugh' }], [F.OVER - 4, 'cheer', { expr: 'gloat' }], [F.WORRY - 3, 'idle', { expr: 'smug' }], [F.TELL - 2, 'shrug', { expr: 'laugh' }],
      [F.SAT - 3, 'idle', { expr: 'smug' }], [F.BACK2 - 3, 'point', { expr: 'grin', talk: true }], [F.GRIN2 - 2, 'idle', { expr: 'gloat' }], [F.POINTED - 2, 'idle', { expr: 'confused' }], [F.POP[0] - 2, 'shock', { expr: 'shock' }], [F.POP[2] - 2, 'scared', { expr: 'scared', sweat: true }],
      [F.FLAT - 2, 'facepalm', { expr: 'pained' }], [F.HOW - 2, 'facepalm', { expr: 'sad' }]];
    if (f < F.PUSHED - 10) { const A = T.act(f, dk, { seed: 3, blink: blink(3) }); A.opts.mode = 'sit'; const [x, z] = toW({ x: CAR.g.position.x, z: CAR.g.position.z, yaw: cp.yaw }, -0.28, -0.42); DUKE.set(A, { x, z, y: CAR.body.position.y + 0.02, yaw: cp.yaw + Math.PI / 2, seat: 0.66 }); DUKE.root.visible = on; }
    else { const A = T.act(f, [[0, 'push', { expr: 'pained', sweat: true }], [F.HUNG - 2, 'push', { expr: 'sad', sweat: true }], [TOTAL - 6, 'shock', { expr: 'shock' }]], { seed: 3, blink: blink(3) }); const [x, z] = toW({ x: CAR.g.position.x, z: CAR.g.position.z, yaw: cp.yaw }, 2.45, 0); DUKE.set(A, { x, z, y: 0, yaw: cp.yaw - Math.PI / 2 }); DUKE.root.visible = true; }
    // ---------- Meatball: in the passenger seat, nose on the glass; head out at the end ----------
    { const out = sm(F.HUNG, F.HUNG + 10, f); const [x, z] = toW({ x: CAR.g.position.x, z: CAR.g.position.z, yaw: cp.yaw }, -0.25, 0.4 + 0.42 * out);
      MEAT.set(f, { mode: f >= F.MEAT - 2 && f < F.BACK1 ? 'beg' : out > 0 ? 'beg' : 'sit', x, z, y: CAR.body.position.y + 0.6 + 0.08 * out, yaw: cp.yaw + Math.PI / 2 - (f >= F.MEAT - 2 && f < F.BACK1 || out > 0 ? 1.2 : 0.2), expr: out > 0 ? 'happy' : f >= F.MEAT - 2 && f < F.BACK1 ? 'sad' : f >= F.POP[0] && f < F.HUNG ? 'shock' : 'neutral', look: 0.2 * Math.sin(f * 0.05), visible: on });
      MEAT.tux.scale.setScalar(f >= F.TUX - 2 ? e3((f - F.TUX + 2) / 7) : 0.001); MEAT.col.visible = f >= F.TUX - 2; }
    // ---------- Gus in the booth ----------
    GUS.set(T.act(f, [[0, 'idle', { expr: 'deadpan' }], [F.WAVE + 4, 'facepalm', { expr: 'pained' }], [F.TWENTY - 2, 'point', { expr: 'stern' }], [F.EXIT - 3, 'hips', { expr: 'stern' }], [F.SIXTY, 'shock', { expr: 'shock' }], [F.WORRY - 2, 'shrug', { expr: 'confused' }], [F.POP[0], 'cheer', { expr: 'laugh' }], [F.HOW, 'clap', { expr: 'grin' }]], { seed: 7, blink: blink(7) }), { x: BOOTH[0] - 0.1, z: BOOTH[2] - 0.1, y: 0.12, yaw: 0.9 });
    // ---------- Sal outside selling stickers ----------
        SAL.set(T.act(f, [[0, 'wave', { expr: 'grin' }], [F.STICK - 3, 'show', { expr: 'grin', R: [0.5, -0.4, 'open'] }], [F.TEN - 2, 'point', { expr: 'gloat', talk: true }], [F.SIXTY - 2, 'cheer', { expr: 'laugh' }]], { seed: 11, blink: blink(11) }), { x: -6.6, z: 9.4, y: 0.12, yaw: 0.6 });
    STICK.position.set(-7.3, 0.12, 9.3); STICK.rotation.y = 0.4; SAL.root.visible = f >= 480 && f < 690; STICK.visible = SAL.root.visible;
    // ---------- Mrs. Pratt: tapes the sign, then knits by the strip ----------
    const knit = f >= 897;
    if (!knit) { PRATT.set(T.act(f, [[0, 'walk', { expr: 'stern' }], [F.TAPED - 3, 'hammer', { expr: 'stern', R: [0.3, 0.2, 'tape'] }], [F.DONT - 2, 'point', { expr: 'stern' }], [F.OVER - 2, 'shock', { expr: 'shock' }], [F.THREE - 3, 'shrug', { expr: 'sad', L: [0.3, 0.3, 'coin'] }]], { seed: 5, blink: blink(5) }), { x: LANE - 1.25, z: 6.1, y: 0, yaw: 1.1 }); }
    else { const kn = Math.sin(f * 0.7) * 0.06; const pk = [[0, 'sit', { expr: 'deadpan', R: [0.2, 0.42 + kn, 'fist', true], L: [0.2, 0.42 - kn, 'fist', true] }], [F.POINTED - 3, 'point', { expr: 'deadpan', R: [0.95, 0.2, 'fist'] }], [F.POP[0] + 2, 'sit', { expr: 'deadpan', R: [0.2, 0.42 + kn, 'fist', true], L: [0.2, 0.42 - kn, 'fist', true] }], [F.TEETH - 3, 'sit', { expr: 'smile', R: [0.2, 0.42 + kn, 'fist', true], L: [0.2, 0.42 - kn, 'fist', true] }]];
      const A = T.act(f, pk, { seed: 5, blink: blink(5) }); A.opts.mode = 'sit'; PRATT.set(A, { x: CHAIR[0], z: CHAIR[2] + 0.05, y: 0, yaw: 1.2, seat: 0.48 }); }
    PRATT.root.visible = (f >= 686 && f < 846) || knit; NEEDLE.visible = knit; NEEDLE.rotation.set(0.6, 0, -0.4);
    // ---------- the PLEASE DON'T sign: slides in, gets reversed over ----------
    SIGN.visible = f >= F.TAPED - 30 && f < 903; { const cr = sm(F.OVER + 1, F.OVER + 5, f); SIGN.position.set(LANE, 0.0, 6.6 + 0.3 * (1 - e3((f - F.TAPED + 30) / 14))); SIGN.rotation.set(-1.5 * cr, 0.05, 0); SIGN.scale.y = 1 - 0.5 * cr; }
    // ---------- the barrier arm (rises for paying cars; flaps during "can't tell in from out") ----------
    ARM.rotation.z = f >= F.WORRY && f < 897 ? 0.7 + 0.6 * Math.sin((f - F.WORRY) * 0.25) : f >= 212 && f < 297 ? 1.2 * sm(240, 252, f) * (1 - sm(286, 296, f)) : 0;
    // ---------- the parade ----------
    PARADE.forEach((c, k) => { const ps = (f - 607) * 0.19 - 5.5 * (k + 1) - 1; const vis = f >= 560 && f < 686; const p = carPose(Math.max(-9, ps)); c.g.visible = vis; c.g.position.set(p.x, 0, p.z); c.g.rotation.y = p.yaw; c.wheels.forEach((w) => { w.rotation.z = -ps * 3.2; }); });
    // ---------- the strip: slides in on "strip"; teeth fold under wheels going in, stay up going out ----------
    STRIP.g.visible = f >= F.STRIP - 10; STRIP.g.position.set(LANE + 6 * (1 - e3((f - F.STRIP + 10) / 14)), 0, STRIPZ);
    const wz = CAR.wheels.map((w) => w.getWorldPosition(new THREE.Vector3()).z);
    STRIP.teeth.forEach((t, k) => { let a = -0.75; const tx = STRIP.g.position.x + t.position.x; if (f < 1060 && CAR.g.visible) for (const z of wz) { const d = z - STRIPZ; if (Math.abs(d) < 0.45 && Math.abs(tx - LANE) < 1.2) a = -0.75 - 0.82 * (1 - Math.abs(d) / 0.45); }
      if (f >= F.GOIN && f < F.OUT) { const xz = lerp(STRIPZ + 1.2, STRIPZ - 1.2, sm(F.GOIN, F.FLAT + 4, f)); const d = xz - STRIPZ; if (Math.abs(d) < 0.45 && Math.abs(tx + 1.45) < 0.4) a = -0.75 - 0.82 * (1 - Math.abs(d) / 0.45); }
      t.rotation.x = a; });
    // ---------- x-ray explainer ----------
    const xr = f >= F.GOIN - 4 && f < 1272; XR.box.visible = xr; XR.wheel.visible = xr;
    if (xr) { const goin = f < F.OUT - 2; const z = goin ? lerp(STRIPZ + 1.2, STRIPZ - 1.2, sm(F.GOIN, F.FLAT + 4, f)) : lerp(STRIPZ - 1.2, STRIPZ - 0.32, sm(F.OUT - 2, F.BITE, f)); XR.wheel.position.set(-1.45, 0.4, z); XR.wheel.rotation.set(0, Math.PI / 2, -z * 3); XR.wheel.scale.set(1, f >= F.BITE ? 0.7 : 1, 1); }
    XR.inL.show(xr ? sm(F.GOIN, F.FLAT, f) : 0); XR.outL.show(xr ? sm(F.OUT - 2, F.BITE, f) : 0);
    // extras on the far sidewalk
    S_extras(K, f);

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const CP = () => { const c = CAR.g.position; const p = carPose(s); const a = toW(p, 2.1, 0), b = toW(p, -2.1, 0); return [[a[0], 0, a[1]], [b[0], 1.8, b[1]], [c.x, 1.8, c.z]]; };
    const B = (x, z, h = 1.9) => [[x, 0, z], [x, h, z]];
    const shk = (fs, amp = 0.04) => { let d = [0, 0]; for (const q of fs) { const v = K.shake(f, q, amp, 7); d = [d[0] + v[0], d[1] + v[1]]; } return [d[0], d[1], 0]; };
    if (sh(0, 58)) {            // 1. hook: from the street, Duke's car reverses out of the IN door, Duke waving at the booth
      cam = { pos: [-0.6 - 0.3 * u, 1.6, 14.6 - 0.5 * u], look: [-2.4, 1.15, 6.5], fov: 44 }; dof = { focus: 9, cinf: 5 };
    } else if (sh(58, 110)) {   // 2. glide alongside as it rolls out over the curb (follows the car)
      cam = K.fit([...CP(), ...B(BOOTH[0], BOOTH[2])], { yaw: lerp(150, 165, e3(u)), pitch: 8, fov: 42, margin: 1.15, maxDist: 11 });
    } else if (sh(110, 146)) {  // 3. insert: the $20 sign over the booth, Gus glum
      cam = { pos: [-6.2 + 0.3 * u, 1.85, 11.4 - 0.4 * u], look: [-6.6, 1.95, 8.47], fov: 40 }; dof = { focus: 3.0, cinf: 14 };
    } else if (sh(146, 208)) {  // 4. wide street: the car reverses away along the street, $0 x 40 nights
      cam = K.fit([...CP(), [-4, 0, 8.6], [-4, 3, 8.6]], { yaw: lerp(110, 100, u), pitch: 11, fov: 44, margin: 1.15, maxDist: 13 });
    } else if (sh(208, 255)) {  // 5. high wide of the facade: the gate on the exit, the car rolling in through the open IN door
      cam = { pos: [lerp(4.5, 2.5, e3(u)), 6.2, 19.5], look: [0, 1.0, 7.0], fov: 46 }; dof = { focus: 13, cinf: 4 };
    } else if (sh(255, 300)) {  // 6. glide down to the entrance: no gate at all (follows the car in)
      cam = K.fit([...CP(), [-5.2, 0, 8.2], [-0.8, 3.0, 8.2]], { yaw: lerp(60, 85, e3(u)), pitch: lerp(14, 8, u), fov: 44, margin: 1.1, maxDist: 10 });
    } else if (sh(300, 346)) {  // 7. inside under the lamp: gold hubcaps grow in, Duke celebrates (full shot)
      cam = K.fit([...CP(), [LANE - 1, 0, -4.5]], { yaw: lerp(40, 50, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 8 });
    } else if (sh(346, 380)) {  // 8. insert: the pink fur steering wheel
      const wp = CAR.wheel.getWorldPosition(new THREE.Vector3()); cam = { pos: [wp.x - 1.0, wp.y + 0.35, wp.z + 0.25 + 0.2 * u], look: [wp.x, wp.y, wp.z], fov: 40 }; dof = { focus: 1.1, cinf: 18 };
    } else if (sh(380, 412)) {  // 9. Meatball's tuxedo (medium through the passenger window)
      const hp = MEAT.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + 0.5 - 0.2 * u, hp.y + 0.2, hp.z - 1.7], look: [hp.x, hp.y - 0.1, hp.z], fov: 38 }; dof = { focus: 1.7, cinf: 12 };
    } else if (sh(412, 462)) {  // 10. Meatball, nose on the glass: all he wants is his head out of the window (reaction close)
      const hp = MEAT.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + 2.3, hp.y + 0.1, hp.z - 0.4], look: [hp.x, hp.y - 0.15, hp.z - 0.1], fov: 36 * K.push(u, 0.08) }; dof = { focus: 2.3, cinf: 12 };
    } else if (sh(462, 512)) {  // 11. "Back it up!" Duke grins, thumb over his shoulder (full shot of the car, low)
      cam = K.fit([...CP()], { yaw: lerp(-30, -20, u), pitch: 6, fov: 40 * K.punch(f, F.BACK1, 0.12, 6), margin: 1.2, maxDist: 7 }); dof = { focus: 5, cinf: 6 };
    } else if (sh(512, 560)) {  // 12. outside: cousin Sal sells free-parking stickers to a queue of cars (wide street)
      cam = K.fit([...B(-6.6, 9.4), [-7.3, 2.2, 9.3], [-3, 0, 2.0], [-3, 2, 8]], { yaw: lerp(55, 65, u), pitch: 10, fov: 44, margin: 1.1, maxDist: 11 });
    } else if (sh(560, 607)) {  // 13. Sal points at his sign: TEN BUCKS (full)
      cam = K.fit([...B(-6.6, 9.4), [-7.3, 2.4, 9.3]], { yaw: lerp(95, 85, u), pitch: 6, fov: 40, margin: 1.35, maxDist: 6 }); dof = { focus: 4, cinf: 7 };
    } else if (sh(607, 646)) {  // 14. high wide: sixty cars beep out backwards, a parade on rewind
      cam = { pos: [lerp(5, 3, u), 7.5, 21], look: [-3, 0.6, 7.5], fov: 48 }; dof = { focus: 15, cinf: 4 };
    } else if (sh(646, 688)) {  // 15. low from the curb: the cars roll past backwards with their FREE PARKING stickers
      cam = { pos: [2.0, 0.6, 12.5 + 0.6 * u], look: [-3.5, 1.0, 10.0], fov: 44 }; dof = { focus: 5, cinf: 6 };
    } else if (sh(688, 727)) {  // 16. Mrs. Pratt tapes up the sign on the ramp (full)
      cam = K.fit([...B(LANE - 1.25, 6.1), [LANE, 1.2, 6.6], [LANE + 0.5, 0, 6.6]], { yaw: lerp(70, 62, u), pitch: 8, fov: 40, margin: 1.35, maxDist: 6 });
    } else if (sh(727, 761)) {  // 17. insert: PLEASE DON'T
      cam = { pos: [LANE + 0.2, 0.75, 8.6 - 0.3 * u], look: [LANE, 0.62, 6.6], fov: 38 }; dof = { focus: 2.0, cinf: 18 };
    } else if (sh(761, 815)) {  // 18. Duke reverses right over it (wide, crunch + shake)
      cam = ofs(K.fit([...CP(), ...B(LANE - 1.25, 6.1), [LANE, 0, 6.6]], { yaw: lerp(25, 35, u), pitch: 9, fov: 44, margin: 1.1, maxDist: 10 }), shk([F.OVER + 2], 0.05));
    } else if (sh(815, 848)) {  // 19. Pratt, three dollars in her hand (reaction medium)
      cam = { pos: [LANE + 0.6, 1.5, 9.3], look: [LANE - 1.25, 1.1, 6.1], fov: 38 * K.push(u, 0.06) }; dof = { focus: 3.4, cinf: 11 };
    } else if (sh(848, 899)) {  // 20. "Why worry?": Duke laughs on the sidewalk while the exit arm flaps up and down
      cam = K.fit([...CP(), [1.0, 0, 7.3], [5.0, 1.0, 7.3], ...B(BOOTH[0], BOOTH[2])], { yaw: lerp(65, 75, u), pitch: 12, fov: 44, margin: 1.1, maxDist: 11 });
    } else if (sh(899, 962)) {  // 21. mist -> rainy Tuesday: the yellow strip slides across the entrance (wide, low)
      cam = K.fit([[-5.2, 0, STRIPZ], [-0.8, 0, STRIPZ], [-5.2, 3.0, 8.2], ...CP().slice(0, 2)], { yaw: lerp(82, 76, u), pitch: 7, fov: 44, margin: 1.05, maxDist: 10 });
    } else if (sh(962, 1006)) { // 22. insert: the chrome teeth glint in the rain
      cam = { pos: [LANE + 0.9 - 0.5 * u, 0.42, STRIPZ + 1.1], look: [LANE - 0.3, 0.12, STRIPZ], fov: 40 }; dof = { focus: 1.4, cinf: 20 };
    } else if (sh(1006, 1062)) {// 23. Pratt sits knitting; Duke drives IN over the strip, the teeth fold flat (wide)
      cam = K.fit([...B(CHAIR[0], CHAIR[2], 1.5), ...CP(), [LANE, 0, STRIPZ]], { yaw: lerp(55, 65, u), pitch: 12, fov: 44, margin: 1.08, maxDist: 10 });
    } else if (sh(1062, 1096)) {// 24. "Back it up!" Duke grins (medium on the car, through the open window)
      const dh = DUKE.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [dh.x - 1.9, dh.y + 0.15, dh.z - 1.1 + 0.3 * u], look: [dh.x, dh.y - 0.2, dh.z], fov: 40 * K.punch(f, F.BACK2, 0.1, 6) }; dof = { focus: 2.2, cinf: 10 };
    } else if (sh(1096, 1130)) {// 25. Pratt doesn't look up (reaction close)
      cam = { pos: [CHAIR[0] + 1.6, 1.25, CHAIR[2] + 1.1], look: [CHAIR[0], 0.95, CHAIR[2]], fov: 36 * K.push(u, 0.08) }; dof = { focus: 2.0, cinf: 12 };
    } else if (sh(1130, 1172)) {// 26. she points her needle; the camera glides along it to the tyres on the teeth
      const a = e3(u); cam = { pos: [lerp(CHAIR[0] + 1.6, LANE + 2.6, a), lerp(1.25, 1.0, a), lerp(CHAIR[2] + 1.1, STRIPZ + 1.9, a)], look: [lerp(CHAIR[0] + 0.4, LANE + 0.2, a), lerp(0.95, 0.3, a), lerp(CHAIR[2] + 0.2, STRIPZ - 0.3, a)], fov: 44 }; dof = { focus: 2.5, cinf: 9 };
    } else if (sh(1172, 1203)) {// 27. POP POP POP POP (low wide; shake on every pop, punch on the first)
      cam = ofs(K.fit([...CP(), [LANE, 0, STRIPZ], ...B(CHAIR[0], CHAIR[2], 1.4)], { yaw: lerp(30, 38, u), pitch: 6, fov: 44 * K.punch(f, F.POP[0], 0.12, 6), margin: 1.08, maxDist: 10 }), shk(F.POP, 0.045));
    } else if (sh(1203, 1272)) {// 28. x-ray: going in the teeth lie flat, going out they bite (blue night light, side view)
      cam = { pos: [1.0 - 0.3 * u, 1.45, STRIPZ - 0.6], look: [-1.45, 0.3, STRIPZ], fov: 42 }; dof = { focus: 2.8, cinf: 8 };
    } else if (sh(1272, 1345)) {// 29. wide in the rain: the flat car on its rims, Pratt knits, Gus claps — the garage got its teeth
      cam = K.fit([...CP(), ...B(CHAIR[0], CHAIR[2], 1.5), ...B(BOOTH[0], BOOTH[2]), [0, 6.8, 8.4]], { yaw: lerp(78, 86, u), pitch: lerp(8, 12, u), fov: 46, margin: 1.06, maxDist: 13 });
    } else if (sh(1345, 1412)) {// 30. Duke pushes it home, backwards, in the rain (tracking wide)
      cam = K.fit([...CP(), ...B(DUKE.root.position.x, DUKE.root.position.z)], { yaw: lerp(20, 10, u), pitch: 9, fov: 42, margin: 1.15, maxDist: 10 });
    } else {                    // 31. Meatball's head finally out of the window, ears in the rain; a gold hubcap falls off (ends on the clang)
      cam = ofs(K.fit([...CP(), ...B(DUKE.root.position.x, DUKE.root.position.z)], { yaw: lerp(35, 45, u), pitch: 7, fov: 40 * K.punch(f, F.HUNG + 2, 0.1, 6), margin: 1.12, maxDist: 9 }), shk([TOTAL - 4], 0.05));
    }
    if (cam.pos[2] < 8.2 && cam.pos[2] > -15) cam.pos = [clamp(cam.pos[0], -10.4, 10.4), clamp(cam.pos[1], 0.3, 3.1), clamp(cam.pos[2], -14.5, 8.2)];
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (rain) K.rain(f, [cam.look[0], 2, Math.max(cam.look[2], 8.8)], { area: 9, count: 520, speed: 12, alpha: 0.32 });
    K.steam(f, () => { const p = CAR.g.position; const [x, z] = toW({ x: p.x, z: p.z, yaw: CAR.g.rotation.y }, -2.1, -0.5); return [x, 0.35, z]; }, { rate: moving && on ? 4 : 0, size: 0.35, rise: 0.25, dark: 0.3, seed: 2 });
    for (const p of F.POP) if (f >= p && f < p + 22) K.puff(f, p, CAR.wheels[wOrder[F.POP.indexOf(p)]].getWorldPosition(new THREE.Vector3()).x, CAR.wheels[wOrder[F.POP.indexOf(p)]].getWorldPosition(new THREE.Vector3()).z, 9, 0.45, '#e8e4dc');
    if (f >= F.OVER + 2 && f < F.OVER + 24) K.puff(f, F.OVER + 2, LANE, 6.6, 8, 0.4);
    if (f >= TOTAL - 4) K.puff(f, TOTAL - 4, HUBFALL.position.x, HUBFALL.position.z, 6, 0.3, '#c8c4bc');
    K.mist(f, 891, 16);
    // ---------- graphics ----------
    K.badge(f, F.TWENTY, '$20 A NIGHT', { sx: 0.42, sy: 0.2 }, { icon: 'coin', f1: 146 });
    K.badge(f, F.ZERO, 'DUKE PAID: $0', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: F.FORTY - 2 });
    K.badge(f, F.FORTY, '40 NIGHTS · $0', { sx: 0.42, sy: 0.2 }, { icon: 'clock', f1: 206 });
    K.badge(f, F.EXIT, 'EXIT: GATE', [3.0, 2.3, 7.4], { icon: 'check', f1: 297 });
    K.badge(f, F.GATE - 2, 'ENTRANCE: NO GATE', [-3.0, 2.6, 8.4], { icon: 'x', f1: 297 });
    K.badge(f, F.TEN, '$10 EACH', [-7.3, 2.6, 9.3], { icon: 'coin', f1: 607 });
    K.badge(f, F.SIXTY, '60 CARS · $0', { sx: 0.42, sy: 0.2 }, { icon: 'down', f1: 686 });
    K.badge(f, F.THREE, 'THIS WEEK: $3', { sx: 0.42, sy: 0.2 }, { icon: 'coin', f1: 846 });
    K.badge(f, F.FLAT - 6, 'IN: TEETH FOLD FLAT', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: 1272 });
    K.badge(f, F.BITE - 2, 'OUT: THEY BITE', { sx: 0.42, sy: 0.23 }, { icon: 'x', f1: 1272 });
    K.badge(f, F.TEETH - 4, 'ONE-WAY TEETH', { sx: 0.42, sy: 0.2 }, { style: 'stamp', f1: 1343 });
    K.emote(f, F.WAVE + 4, 'anger', GUS, { dur: 24 });
    K.emote(f, F.MEAT, 'sweat', [CAR.g.position.x + 0.4, 2.0, CAR.g.position.z], { dur: 30 });
    K.emote(f, F.SIXTY + 4, 'bang', GUS, { dur: 22 });
    K.emote(f, F.TELL, 'q', GUS, { dur: 24 });
    K.emote(f, F.POP[0], 'qbang', DUKE, { dur: 28 });
    K.emote(f, F.HUNG + 6, 'heart', () => { const p = MEAT.head.getWorldPosition(new THREE.Vector3()); return [p.x, p.y + 0.4, p.z]; }, { dur: 34 });
    // ---------- light: warm lamp-lit garage at night; colder blue for the x-ray ----------
    const xb = sm(F.GOIN - 8, F.GOIN + 4, f) * (1 - sm(1268, 1280, f));
    const L = K.light('night', { az: 160, el: 32, hemi: rain ? 1.0 : 1.1, sunI: 1.4, sun: '#a8b8ff', exposure: lerp(2.5, 2.1, xb), sat: lerp(0.78, 0.66, xb), bloom: 0.6, con: 0.42, vig: 0.34, ink: 0.55, cardTint: '#fff0e0', fog: rain ? '#1a1a22' : '#1a1410', fogNear: 18, fogFar: 55 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
let EXL = null;
function S_extras(K, f) { if (!EXL) EXL = true; K.set.extrasFrame(f, EXTRAS, K.T); }
