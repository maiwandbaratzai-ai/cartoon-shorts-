// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "The Bananas That Snitched on a Gang" — invented story, engine 6: The Heist (SCRIPTS.md §000), 64 s TikTok.
// The Peel Gang (Boss Louie: "Easy peel-sy.") unhooks the cold banana car from the Golden Express; Clyde the getaway horse, who
// only wants one banana, pulls it to an old sock factory; 20,000 green bananas piled to the ceiling. Lookout Lenny's lunch: one
// brown, spotty banana, set down on the pile and lost. By morning a yellow patch, by lunch a giant lemon, Tuesday brown, Wednesday
// mush, banana soup under the door, a fruit-fly thunderstorm over the roof — visible from the police station. A ripe banana breathes
// out a gas that says "ripen, now", banana to banana like a yawn across a classroom; that's why bananas travel green and cold. The
// police follow the flies; "Easy peel-sy," says the sheriff. Clyde gets all 20,000 bananas as a smoothie.
import { TOTAL, LINES, wf } from './bananagang_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, LOUIE, LENNY, MO, SHERIFF, DEPUTY, STUD = [], CLYDE, TRAIN = {}, BCAR, PILE, PILEN = 1400, PIL = [], SRC = [0, 0, 0], LUNCH, PLAN, FLIES, FLYP = [], SOUP, GLASS, SMOOTH, ROW = [], ROWG = [], XR = {}, COLDB, TELE;
const FAC = [400, 0, 0];    // sock factory interior (room 16 x 12)
const STR = [800, 0, 0];     // street outside the factory + police station
const EXP = [0, 0, 600];     // x-ray stage
const CLS = [-600, 0, 0];   // classroom cutaway
const COLD = [-400, 0, 400]; // cold banana car interior
const H = (x, z) => (TER ? TER.h(x, z) : 0);
const carX = (f) => f < 300 ? -2 : -2 + 14 * sm(330, 500, f);   // the banana car: unhooked, then pulled away by Clyde (along the track)

function bananaGeo(THREE) { const c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.11, 0.03, 0), new THREE.Vector3(0, -0.035, 0), new THREE.Vector3(0.11, 0.03, 0));
  const g = new THREE.TubeGeometry(c, 10, 0.032, 8, false); const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const t = clamp((v.x + 0.11) / 0.22, 0, 1), taper = 0.35 + 0.65 * Math.sin(Math.PI * t); const cy = 0.03 - 0.065 * 4 * t * (1 - t) + 0.0; p.setY(i, cy + (v.y - cy) * taper); p.setZ(i, v.z * taper); }
  g.computeVertexNormals(); return g; }
const ripeCol = (s, THREE) => { const G = new THREE.Color('#5aa83a'), Y = new THREE.Color('#ffd83a'), B = new THREE.Color('#8a5a20'), M = new THREE.Color('#4a3418');
  if (s < 1) return G.clone().lerp(Y, s); if (s < 2) return Y.clone().lerp(B, s - 1); return B.clone().lerp(M, Math.min(1, s - 2)); };

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { STOLE: W(0, 'stole'), TWENTY: W(0, 'twenty'), SNITCHED: W(0, 'snitched'), PLAN: W(1, 'plan'), GRAB: W(1, 'grab'), HIDE: W(1, 'hide'), SELL: W(1, 'sell'), FAIR: W(1, 'fair'),
      MIDNIGHT: W(2, 'midnight'), UNHOOKED: W(2, 'unhooked'), GOLDEN: W(2, 'golden'), CLYDE: W(3, 'clyde'), PULLED: W(3, 'pulled'), ONLY: W(3, 'only'), ONE: W(3, 'one'),
      TOUCHES: W(4, 'touches'), SAID4: W(4, 'said'), LOUIE: W(4, 'louie'), SOCK: W(5, 'sock'), PILED: W(5, 'piled'), CEILING: W(5, 'ceiling'), FROGS: W(5, 'frogs'),
      LENNY: W(6, 'lenny'), LUNCH: W(6, 'lunch'), BROWN: W(6, 'brown'), SET: W(7, 'set'), PILE7: W(7, 'pile'), LOST: W(7, 'lost'),
      WEIRD: W(8, 'weird'), MORNING: W(8, 'morning'), YELLOW: W(8, 'yellow'), LUNCH9: W(9, 'lunch'), GLOWED: W(9, 'glowed'), LEMON: W(9, 'lemon'),
      TUESDAY: W(10, 'tuesday'), WEDNESDAY: W(10, 'wednesday'), MUSH: W(10, 'mush'), SOUP: W(10, 'soup'), DOOR10: W(10, 'door'),
      CLOUD: W(11, 'cloud'), FLIES: W(11, 'flies'), ROSE: W(11, 'rose'), THUNDER: W(11, 'thunderstorm'), SEE: W(12, 'see'), POLICE: W(12, 'police'), STATION: W(12, 'station'),
      HOW: W(13, 'how'), RUIN: W(13, 'ruin'), RIPE14: W(14, 'ripe'), BREATHES: W(14, 'breathes'), GAS: W(14, 'gas'), RIPEN: W(14, 'ripen'), NOW: W(14, 'now'),
      EVERY: W(15, 'every'), RIPENS: W(15, 'ripens'), TOO: W(15, 'too'), BTB: W(15, 'banana'), YAWN: W(15, 'yawn'), CLASS: W(15, 'classroom'),
      THATS: W(16, 'thats'), GREEN16: W(16, 'green'), COLDW: W(16, 'cold'), NOBODY: W(16, 'nobody'), RIPE16: W(16, 'ripe'),
      FOLLOWED: W(17, 'followed'), DOOR17: W(17, 'door'), SHERIFF: W(17, 'sheriff'), FINALLY: W(18, 'finally'), GOT: W(18, 'got'), ALL: W(18, 'all'), SMOOTHIE: W(18, 'smoothie') };
    // ================= the rail yard at midnight: terrain, scatter, track, the Golden Express =================
    TER = N.terrain({ w: 160, d: 160, hills: 2.6, colors: ['#4a6a34', '#3a5a2c', '#6a5a3a'], keep: [[-40, 40, -6, 6]], seed: 3 });
    N.mountains({ radius: 90, count: 10, h: 34, arc: [Math.PI * 1.05, Math.PI * 1.95], seed: 7 });
    N.scatter({ x0: -45, x1: 45, z0: -35, z1: 20, h: H, kinds: { grass: 9000, grass2: 5000, dry: 2000, pebble: 1200, stone: 120, twig: 400, flowerW: 200, fern: 120, mushroom: 40 }, avoid: [[-45, 45, -1.6, 1.6]], clump: true, seed: 2 });
    for (let k = 0; k < 16; k++) { const x = -44 + k * 6, z = -14 - (k % 3) * 5; const t = S.tree({ h: 5 + (k % 3), seed: k + 30, colors: ['#2a4a2a', '#345a30', '#24402a'] }); t.position.set(x, H(x, z), z); }
    for (let i = 0; i < 10; i++) { const x = -38 + i * 8, z = 8 + (i % 3) * 3; N.bush({ x, y: H(x, z), z, size: 0.9 + (i % 3) * 0.3, seed: i + 5 }); N.rock({ x: x + 3, y: H(x + 3, z + 4), z: z + 4, size: 0.5 + (i % 2) * 0.4, seed: i }); }
    const G = K.group(); const wd = K.mat('wood', '#5a3a22', { detail: 0.4 }), st = K.paint('#8a8a92', { metal: 0.8, rough: 0.3 });
    K.slab(-50, 50, 0, 0.12, -1.4, 1.4, K.mat('rock', '#7a7068', { detail: 0.3 }), G);                         // ballast
    for (let x = -50; x < 50; x += 0.7) K.slab(x - 0.12, x + 0.12, 0.12, 0.22, -1.1, 1.1, wd, G);                 // sleepers
    for (const z of [-0.72, 0.72]) K.slab(-50, 50, 0.22, 0.34, z - 0.04, z + 0.04, st, G);                          // rails
    const yard = S.board('BANANA|JUNCTION', 1.8, 1.0, { frame: '#3a2418', bg: '#f2d040', fg: '#2a1a12' }); yard.position.set(-22, H(-22, 3.4), 3.4); yard.rotation.y = 0.3;
    for (const x of [-12, 4]) { const y = H(x, -3); K.cyl(0.06, 0.07, 3, wd, x, y, -3, G, 8); K.rbox(0.3, 0.4, 0.3, 0.05, K.paint('#2a2a2a', { metal: 0.5 }), x, y + 3.1, -3, G); K.lamp(x, y + 3.0, -2.8, { color: '#ffb060', intensity: 8, distance: 12, flicker: 0.1 }); }
    S.bake(G);
    // the Golden Express: a glossy locomotive + two cars; the banana car is unhooked (hero prop)
    const car = (len, color, label, x) => { const g = K.group(); g.position.set(x, 0.34, 0); K.rbox(len, 1.9, 2.0, 0.15, K.paint(color), 0, 1.45, 0, g); K.rbox(len + 0.2, 0.12, 2.2, 0.04, K.gold(), 0, 2.45, 0, g); K.rbox(len, 0.25, 1.6, 0.05, K.paint('#1d1d22'), 0, 0.4, 0, g);
      for (const xx of [-len / 2 + 0.8, len / 2 - 0.8]) for (const s of [-1, 1]) { const w = K.cyl(0.4, 0.4, 0.15, K.paint('#1d1d22', { rough: 0.6 }), 0, 0, 0, g, 18); w.rotation.x = Math.PI / 2; w.position.set(xx, 0.4, s * 0.72); const h = K.cyl(0.15, 0.15, 0.17, K.gold(), 0, 0, 0, g, 12); h.rotation.x = Math.PI / 2; h.position.set(xx, 0.4, s * 0.73); }
      for (const s of [-1, 1]) { const lb = new THREE.Mesh(new THREE.PlaneGeometry(len * 0.8, 0.6), S.textMat(label, { bg: '#f4ead2', fg: '#7a2e34', w: 600, h: 120, border: true })); lb.position.set(0, 1.6, s * 1.01); if (s < 0) lb.rotation.y = Math.PI; g.add(lb); }
      g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g; };
    TRAIN.g = K.group(); { const loco = K.group(TRAIN.g); loco.position.set(12, 0.34, 0); const gr = K.paint('#1f5a3a'), gd = K.gold(), blk = K.paint('#1d1d22');
      const boiler = K.cyl(0.85, 0.85, 4.2, gr, 0, 0, 0, loco, 32); boiler.rotation.z = Math.PI / 2; boiler.position.set(0.6, 1.5, 0); for (let k = 0; k < 4; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.04, 8, 32), gd); r.rotation.y = Math.PI / 2; r.position.set(-1.0 + k * 1.1, 1.5, 0); loco.add(r); }
      K.rbox(1.6, 2.2, 2.0, 0.15, gr, -2.0, 1.6, 0, loco); K.rbox(1.8, 0.15, 2.2, 0.05, gd, -2.0, 2.75, 0, loco); K.cyl(0.22, 0.3, 1.0, blk, 1.9, 2.1, 0, loco, 16); K.cyl(0.35, 0.22, 0.25, gd, 1.9, 3.1, 0, loco, 16);
      K.sphere(0.28, new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2c0').multiplyScalar(1.5), toneMapped: false }), 2.75, 1.6, 0, loco); K.cyl(0.25, 0.25, 0.3, gd, 2.6, 2.2, 0, loco, 16);
      for (const x of [-1.5, 0, 1.5]) for (const s of [-1, 1]) { const w = K.cyl(0.55, 0.55, 0.15, K.paint('#c0392b'), 0, 0, 0, loco, 20); w.rotation.x = Math.PI / 2; w.position.set(x, 0.55, s * 0.75); }
      const nm = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.4), S.textMat('GOLDEN EXPRESS', { bg: '#1f5a3a', fg: '#f2c230', w: 480, h: 80, border: false })); nm.position.set(0.6, 1.5, 0.87); loco.add(nm);
      car(5.2, '#c0632a', 'PASSENGERS', 6.5).removeFromParent(); }
    TRAIN.car2 = car(5.2, '#2a6a9a', 'MAIL', 6.6); TRAIN.g.add(TRAIN.car2); TRAIN.car2.position.set(6.6, 0.34, 0);
    BCAR = car(6.0, '#f2c230', 'COLD BANANAS - KEEP GREEN', -2); for (let k = 0; k < 5; k++) { const v = K.rbox(0.05, 1.4, 0.12, 0.02, K.chrome(), -2.4 + k * 1.2, 1.45, 1.02, BCAR); void v; }
    for (let k = 0; k < 30; k++) { const b = new THREE.Mesh(bananaGeo(THREE), K.paint('#5aa83a', { rough: 0.45 })); b.position.set(-2.6 + (k % 10) * 0.55, 2.6 + Math.floor(k / 10) * 0.08, -0.6 + Math.floor(k / 10) * 0.5); b.rotation.y = k; b.scale.setScalar(2.2); BCAR.add(b); }   // bananas peeking out of the open roof hatch
    // ================= the sock factory (interior) =================
    const IG = K.group(); const brick = K.mat('brick', '#8a4a34', { detail: 0.5 });
    const fx = FAC[0], fz = FAC[2];
    K.slab(fx - 8, fx + 8, -0.1, 0, fz - 6, fz + 6, K.mat('wood', '#6a4a30', { detail: 0.6 }), IG, false);
    K.slab(fx - 8, fx + 8, 0, 6, fz - 6.2, fz - 6, brick, IG); K.slab(fx - 8.2, fx - 8, 0, 6, fz - 6, fz + 6, brick, IG); K.slab(fx + 8, fx + 8.2, 0, 6, fz - 6, fz + 6, brick, IG); K.slab(fx - 8, fx + 8, 6, 6.1, fz - 6.2, fz + 6.2, K.mat('wood', '#3a2418'), IG, false);
    for (let x = -7; x <= 7; x += 2.3) K.slab(fx + x - 0.1, fx + x + 0.1, 5.6, 6, fz - 6, fz + 6, K.mat('metal', '#4a4a50'), IG, false);
    for (const x of [-5, 0, 5]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#9ab8e8').multiplyScalar(0.9) })); w.position.set(fx + x, 4.2, fz - 5.98); w.userData.ndSkip = true; IG.add(w); for (const d of [-1.1, 0, 1.1]) K.slab(fx + x + d - 0.05, fx + x + d + 0.05, 3.4, 5.0, fz - 6.0, fz - 5.9, K.mat('wood', '#3a2418'), IG); K.slab(fx + x - 1.15, fx + x + 1.15, 4.15, 4.25, fz - 6.0, fz - 5.9, K.mat('wood', '#3a2418'), IG); }
    const fs = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.8), S.textMat('SOCK FACTORY  EST. 1921', { bg: '#2a1a12', fg: '#f2c230', w: 700, h: 130 })); fs.position.set(fx, 2.9, fz - 5.95); IG.add(fs);
    // sock machines, bins of socks, spools, a "PAIRS ONLY" sign, crates
    for (let k = 0; k < 4; k++) { const mx = fx - 6.6 + (k % 2) * 13.2, mz = fz - 3.5 + Math.floor(k / 2) * 5.5; K.rbox(1.2, 1.1, 0.9, 0.08, K.paint('#3a6a5a', { metal: 0.4, rough: 0.35 }), mx, 0.55, mz, IG); K.cyl(0.2, 0.2, 0.5, K.gold(), mx, 1.1, mz, IG, 16); for (let j = 0; j < 4; j++) K.cyl(0.08, 0.08, 0.22, K.toon({ color: ['#e04a3a', '#3a7ac8', '#f2c230', '#7a4a9a'][j], kind: 'fabric' }), mx - 0.45 + j * 0.3, 1.1, mz + 0.3, IG, 12); }
    for (let k = 0; k < 40; k++) { const s = K.rbox(0.12, 0.42, 0.08, 0.04, K.toon({ color: ['#e04a3a', '#3a7ac8', '#f2c230', '#f4efe4', '#3a8a4a'][k % 5], kind: 'fabric' }), fx + 7.2 - (k % 8) * 0.18, 0.2 + Math.floor(k / 8) * 0.1, fz + 3.0 + hash(k) * 1.2, IG); s.rotation.set(hash(k + 1) * 1.5, hash(k + 2) * 3, 1.4); }
    const pr = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.7), S.textMat('PAIRS|ONLY', { bg: '#f4ead2', fg: '#7a2e34', w: 280, h: 140 })); pr.position.set(fx + 7.95, 2.5, fz + 1); pr.rotation.y = -Math.PI / 2; IG.add(pr);
    for (let k = 0; k < 6; k++) K.rbox(0.9, 0.7, 0.9, 0.05, K.mat('wood', ['#b88a5a', '#9a6a3a'][k % 2]), fx - 7.2 + (k % 2) * 0.95, 0.35 + Math.floor(k / 2) * 0.72, fz + 4.8, IG);
    PLAN = K.group(IG); PLAN.position.set(fx - 4.5, 0, fz + 1.5); PLAN.rotation.y = 0.6; { K.rbox(2.2, 1.5, 0.08, 0.04, K.paint('#1e2a22', { rough: 0.6 }), 0, 1.7, 0, PLAN); K.rbox(2.3, 0.08, 0.12, 0.02, K.mat('wood', '#7a4a2a'), 0, 0.93, 0, PLAN); for (const s of [-1, 1]) K.cyl(0.04, 0.04, 2.5, K.mat('wood', '#7a4a2a'), s * 0.9, 0, -0.1, PLAN, 8);
      const t = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.3), S.textMat('1 GRAB GREEN|2 HIDE A WEEK|3 SELL RIPE $$$', { bg: '#1e2a22', fg: '#f4efe4', w: 400, h: 260, border: false })); t.position.set(0, 1.7, 0.05); PLAN.add(t); }
    S.bake(IG);
    K.lamp(fx - 2, 4.6, fz + 0.5, { color: '#ffc080', intensity: 14, distance: 16, flicker: 0.05 }); { const sh = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.4, 24, 1, true), K.paint('#3a6a5a')); sh.material.side = THREE.DoubleSide; sh.position.set(fx - 2, 4.9, fz + 0.5); sc.add(sh); }
    // the banana pile: instanced, ripening outward from Lenny's brown banana
    { const geo = bananaGeo(THREE), m = K.paint('#ffffff', { rough: 0.45, coat: 0.5 }); PILE = new THREE.InstancedMesh(geo, m, PILEN); PILE.castShadow = true; sc.add(PILE);
      for (let i = 0; i < PILEN; i++) { const a = hash(i) * Math.PI * 2, r = Math.sqrt(hash(i + 1)) * 3.6, hmax = 4.2 * (1 - r / 3.8); const y = Math.max(0.05, hash(i + 2) * 0.4 + hmax * (0.75 + 0.25 * hash(i + 3)));
        PIL.push({ p: [fx + 1.5 + Math.cos(a) * r, y, fz - 1.0 + Math.sin(a) * r * 0.85], rot: [hash(i + 4) * 3, hash(i + 5) * 6, hash(i + 6) * 3], s: 1.6 + hash(i + 7) * 0.5 }); }
      SRC = [fx + 1.5 + 0.6, 2.3, fz - 1.0 + 2.6]; PIL.forEach((q) => { q.d = Math.hypot(q.p[0] - SRC[0], q.p[1] - SRC[1], q.p[2] - SRC[2]); }); }
    LUNCH = new THREE.Mesh(bananaGeo(THREE), K.paint('#8a5a20', { rough: 0.5 })); LUNCH.scale.setScalar(2.0); sc.add(LUNCH);
    for (let k = 0; k < 9; k++) { const sp = K.sphere(0.02, K.paint('#3a2410'), (k % 3 - 1) * 0.05, 0.01, (Math.floor(k / 3) - 1) * 0.02, LUNCH); void sp; }
    // ================= the street: factory front, police station, the fly cloud, banana soup =================
    const E = K.group(); E.position.set(...STR); S.street({ len: 80, width: 7 }, E);
    const fb = S.building({ w: 12, d: 8, floors: 2, color: '#9a5a44', gable: 'flat', shop: 'SOCK FACTORY', awning: '#3a6a5a', shutters: '#3a2418', seed: 7 }, E); fb.position.set(0, 0, -11.5);
    const ps = S.building({ w: 10, d: 8, floors: 2, color: '#d8d0c0', gable: 'flat', shop: 'POLICE', awning: '#1f2a4a', shutters: '#1f2a4a', seed: 9 }, E); ps.position.set(4, 0, 11.5); ps.rotation.y = Math.PI;
    for (let i = 0; i < 4; i++) { const b = S.building({ w: 7, d: 7, floors: 2 + (i % 2), color: ['#f2c26a', '#7ac0c8', '#f28a6a', '#a8d8a0'][i], gable: ['step', 'pitched', 'bell', 'flat'][i], shop: ['BAKERY', null, 'HATS', null][i], shutters: '#2a4a6a', flowers: true, seed: i + 40 }, E); b.position.set([-14, -22, 14, 22][i], 0, -11.5); const c = S.building({ w: 7, d: 7, floors: 2, color: ['#e8d8b8', '#c8a8d8', '#f2d08a', '#d88a6a'][i], gable: ['pitched', 'flat', 'step', 'bell'][i], shutters: '#7a2e34', seed: i + 60 }, E); c.position.set([-8, -16, 14, 22][i], 0, 11.5); c.rotation.y = Math.PI; }
    for (const [x, z] of [[-6, -5.6], [8, -5.6], [-12, 5.6], [12, 5.6]]) { const l = S.streetLamp(E); l.position?.set?.(x, 0, z); }
    for (const [x, z] of [[-20, -6], [18, 6]]) { const t = S.tree({ h: 4.5, seed: x }, E); t.position.set(x, 0.15, z); }
    { const c = S.car({ kind: 'van', color: '#1f2a4a' }, E); c.g.position.set(6, 0, 1.8); c.g.rotation.y = Math.PI; const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.35), S.textMat('POLICE', { bg: '#ffffff', fg: '#1f2a4a', w: 320, h: 70 })); pl.position.set(0, 1.25, 0.87); c.g.add(pl); const pl2 = pl.clone(); pl2.rotation.y = Math.PI; pl2.position.z = -0.87; c.g.add(pl2); }
    K.slab(STR[0] - 60, STR[0] + 60, -0.05, 0.0, STR[2] - 40, STR[2] + 40, K.mat('dirt', '#7a6a4a', { detail: 0.6 }), sc, false);
    N.scatter({ x0: STR[0] - 40, x1: STR[0] + 40, z0: STR[2] - 9, z1: STR[2] + 9, h: () => 0.15, kinds: { pebble: 900, leaf: 1500, twig: 300 }, avoid: [[STR[0] - 41, STR[0] + 41, -3.4, 3.4]], seed: 8 });
    SOUP = new THREE.Mesh(new THREE.CircleGeometry(1, 40), K.paint('#d8920a', { rough: 0.55, coat: 0, env: 0.2 })); SOUP.rotation.x = -Math.PI / 2; SOUP.position.set(STR[0], 0.2, STR[2] - 7.2); sc.add(SOUP);
    { const geo = new THREE.SphereGeometry(0.06, 6, 4); FLIES = new THREE.InstancedMesh(geo, K.paint('#1a1a1a', { rough: 0.6 }), 900); FLIES.userData.ndSkip = true; sc.add(FLIES); for (let i = 0; i < 900; i++) FLYP.push([hash(i) - 0.5, hash(i + 1), hash(i + 2) - 0.5, hash(i + 3) * 6.28]); }
    TELE = K.group(); { const t = K.cyl(0.05, 0.07, 0.5, K.gold(), 0, 0, 0, TELE, 12); t.rotation.z = Math.PI / 2; }
    // ================= explainer stage, classroom, cold car =================
    { const g = K.group(); g.position.set(...EXP); K.cyl(9, 9, 0.1, K.paint('#1f2a44', { rough: 0.4 }), 0, 0, 0, g, 64); for (const r of [4.5, 8.6]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.04, 8, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color('#36e2ff').multiplyScalar(1.6), toneMapped: false })); t.rotation.x = Math.PI / 2; t.position.y = 0.12; t.userData.ndSkip = true; g.add(t); } }
    for (let k = 0; k < 7; k++) { const b = new THREE.Mesh(bananaGeo(THREE), K.paint('#5aa83a', { rough: 0.4 })); b.material.emissive = new THREE.Color('#2a3a1a'); b.scale.setScalar(5); b.position.set(EXP[0] - 3.6 + k * 1.2, 1.2, EXP[2]); b.rotation.z = 0.2 * Math.sin(k); sc.add(b); ROW.push(b);
      const gas = new THREE.Mesh(new THREE.SphereGeometry(0.6, 24, 16), K.holo('#b8ff6a')); gas.position.copy(b.position); sc.add(gas); ROWG.push(gas); }
    { const g = K.group(); g.position.set(...CLS); K.slab(-6, 6, -0.1, 0, -4, 5, K.mat('wood', '#8a6a4a'), g, false); K.slab(-6, 6, 0, 4, -4.2, -4, K.mat('plaster', '#c8d8a8'), g); K.rbox(4, 1.8, 0.08, 0.04, K.paint('#1e3a2a'), 0, 2.2, -3.95, g);
      const cb = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.5), S.textMat('NIGHT SCHOOL|STAY AWAKE', { bg: '#1e3a2a', fg: '#f4efe4', w: 480, h: 200, border: false })); cb.position.set(0, 2.2, -3.9); g.add(cb);
      for (let k = 0; k < 5; k++) { K.rbox(0.9, 0.06, 0.6, 0.02, K.mat('wood', '#a8703a'), -3.2 + k * 1.6, 0.75, 0.6, g); for (const [a, b] of [[-0.4, 0.25], [0.4, 0.25], [-0.4, 0.95], [0.4, 0.95]]) K.cyl(0.03, 0.03, 0.75, K.paint('#3a3a40'), -3.2 + k * 1.6 + a, 0, b - 0.0, g, 6); K.rbox(0.3, 0.04, 0.2, 0.01, K.paint('#f4efe4'), -3.2 + k * 1.6, 0.79, 0.6, g); }
      K.lamp(CLS[0], 3.5, CLS[2] + 1, { color: '#fff0d0', intensity: 10, distance: 10 }); }
    const so = [{ jacket: '#c0632a', hat: 'beanie', hatColor: '#2a62c8', scarf: '#f2c230' }, { jacket: '#7a4a9a', hairStyle: 'ponytail', hair: '#3a2a1e', glasses: true }, { jacket: '#2a6a9a', hat: 'cap', cap: '#c0392b', tie: '#f2c230' }, { jacket: '#d8a830', hairStyle: 'curly', hair: '#1a1a1a', glasses: '#2a2a2a' }, { jacket: '#3a8a4a', hairStyle: 'bun', hair: '#8a4a24', scarf: '#c0392b' }];
    so.forEach((o, k) => STUD.push(K.stick(o, { key: 'st' + k })));
    { const g = K.group(); g.position.set(...COLD); K.slab(-4, 4, -0.1, 0, -1.6, 1.6, K.mat('metal', '#6a7a8a'), g, false); K.slab(-4, 4, 0, 3, -1.8, -1.6, K.mat('metal', '#8a9aa8'), g); K.slab(-4, 4, 0, 3, 1.6, 1.8, K.mat('metal', '#8a9aa8'), g); K.slab(-4, 4, 3, 3.1, -1.8, 1.8, K.mat('metal', '#6a7a8a'), g, false);
      for (let k = 0; k < 12; k++) { const c = K.rbox(0.8, 0.5, 0.6, 0.03, K.mat('wood', '#b88a5a'), -3.3 + (k % 6) * 1.3, 0.25 + Math.floor(k / 6) * 0.52, -1.1, g); void c; const l = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.2), S.textMat('GREEN', { bg: '#3a8a4a', fg: '#fff', w: 160, h: 54, border: false })); l.position.set(-3.3 + (k % 6) * 1.3, 0.3 + Math.floor(k / 6) * 0.52, -0.79); g.add(l); }
      for (let k = 0; k < 24; k++) { const b = new THREE.Mesh(bananaGeo(THREE), K.paint('#5aa83a', { rough: 0.45 })); b.scale.setScalar(2.0); b.position.set(-3.5 + (k % 12) * 0.6, 1.08, -1.2 + Math.floor(k / 12) * 0.25); b.rotation.y = k; g.add(b); }
      const ns = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.9), S.textMat('NO RIPE|BANANAS', { bg: '#f4ead2', fg: '#c0392b', w: 320, h: 180 })); ns.position.set(0.5, 2.1, -1.58); g.add(ns);
      const th = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.4), S.textMat('13 C', { bg: '#1a2a44', fg: '#7ad8ff', w: 160, h: 80 })); th.position.set(-2.2, 2.2, -1.58); g.add(th);
      K.lamp(COLD[0], 2.6, COLD[2], { color: '#bfe8ff', intensity: 8, distance: 9 }); }
    // smoothie glass for Clyde
    GLASS = K.group(); { const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.55, 2.2, 32, 1, true), K.glass({ opacity: 0.35 })); gl.position.y = 1.1; gl.material.side = THREE.DoubleSide; GLASS.add(gl); SMOOTH = K.cyl(0.7, 0.52, 2.0, K.paint('#f2dc6a', { rough: 0.4 }), 0, 0.05, 0, GLASS, 32);
      const straw = K.cyl(0.05, 0.05, 2.0, K.paint('#e84a6a'), 0.2, 1.4, 0, GLASS, 10); straw.rotation.z = 0.4; K.sphere(0.12, K.paint('#c8102e'), -0.2, 2.25, 0.1, GLASS); const sl = new THREE.Mesh(bananaGeo(THREE), K.paint('#ffd83a')); sl.scale.setScalar(4); sl.position.set(0.5, 2.25, 0.3); GLASS.add(sl); }
    GLASS.position.set(STR[0] + 2.2, 0.15, STR[2] - 4.6);
    // ================= cast =================
    LOUIE = K.stick({ jacket: '#3a2a4a', hat: 'cowboy', hatColor: '#1a1a1a', moustache: '#2a1a12', vest: '#f2c230', tie: '#c0392b', belt: '#3a2418' }, { key: 'louie' });
    LENNY = K.stick({ jacket: '#5a7a3a', hat: 'beanie', hatColor: '#3a3a40', glasses: true, scarf: '#f2c230', pockets: true }, { key: 'lenny' });
    MO = K.stick({ jacket: '#7a3a2a', build: 'stout', hat: 'cap', cap: '#2a2a30', scarf: '#3a6a9a', belt: '#3a2418' }, { key: 'mo' });
    SHERIFF = K.stick({ jacket: '#1f2a4a', hat: 'police', badge: true, moustache: '#8a5a34', tie: '#c0392b', belt: '#1a1a1a' }, { key: 'sheriff' });
    DEPUTY = K.stick({ jacket: '#2a3a6a', hat: 'police', badge: true, glasses: true, belt: '#1a1a1a', hairStyle: 'bun', hair: '#3a2a1e' }, { key: 'deputy' });
    CLYDE = K.animal('horse', { name: 'clyde', color: '#8a5a34', scale: 1.05 });
    K.addClouds(8, 500, 140);
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const flash = f >= 58 && f < 104;                             // hook flash-forward: the fly cloud over the factory
    const rail = (f < 58) || (f >= 202 && f < 411);
    const inside = (f >= 104 && f < 202) || (f >= 505 && f < 988) || (f >= 1228 && f < 1298);
    const street = flash || (f >= 411 && f < 505) || (f >= 988 && f < 1228) || (f >= 1676);
    const exp = f >= 1298 && f < 1500, cls = f >= 1500 && f < 1566, cold = f >= 1566 && f < 1676;
    // ---------- train + banana car + Clyde ----------
    TRAIN.g.position.x = f < F.UNHOOKED + 10 ? 2 * Math.sin(f * 0.0) + (f < 58 ? -6 + f * 0.05 : 0) : (f - F.UNHOOKED - 10) * 0.25; TRAIN.g.visible = rail;
    let cx = f < 58 ? -10 + f * 0.05 : carX(f); BCAR.position.set(cx, 0.34, 0); BCAR.visible = rail || (f >= 411 && f < 505);
    if (f >= 411 && f < 505) BCAR.position.set(STR[0] - 6, 0.34, STR[2] - 4.0);
    let hp = { x: cx + 4.8, z: 1.6, yaw: Math.PI / 2, mode: 'walk' };
    if (f < 58) hp = { x: cx + 4.8, z: 1.6, yaw: Math.PI / 2, mode: 'walk' };
    else if (f < F.PULLED - 4 && rail) hp = { x: cx + 4.8, z: 1.8, yaw: -2.6, mode: 'stand' };
    else if (rail) hp = { x: cx + 4.8, z: 1.6, yaw: Math.PI / 2, mode: f < 500 ? 'walk' : 'stand' };
    if (f >= 411 && f < 505) hp = { x: STR[0] - 1.6, z: STR[2] - 4.0, yaw: -Math.PI / 2 + 0.3, mode: f >= F.TOUCHES && f < F.SAID4 ? 'jump' : 'stand' };
    if (f >= 1676) hp = { x: STR[0] + 3.6, z: STR[2] - 4.2, yaw: -1.8, mode: f >= F.FINALLY ? 'eat' : 'stand' };
    CLYDE.set(f, { ...hp, y: rail ? H(hp.x, hp.z) : 0.15, look: f >= F.ONLY && f < 411 ? 0.5 : 0, expr: f >= F.ONE - 4 && f < 411 ? 'happy' : f >= F.TOUCHES && f < 505 ? 'sad' : f >= F.FINALLY ? 'happy' : 'neutral', visible: rail || (f >= 411 && f < 505) || f >= 1676 });
    // ---------- the banana pile ripening outward ----------
    const t0 = F.LOST, spread = (g) => (g - t0) / 30;   // seconds since the brown banana got lost
    const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), SC = new THREE.Vector3();
    const show = f >= 512; const grow = sm(512, F.CEILING + 6, f);
    const lemon = sm(F.LUNCH9, F.GLOWED + 6, f), brownA = sm(F.TUESDAY, F.TUESDAY + 12, f), mush = sm(F.WEDNESDAY, F.MUSH + 8, f);
    for (let i = 0; i < PILEN; i++) { const q = PIL[i]; let s = 0;
      if (f > t0) s = clamp((spread(f) * 1.4 - q.d) / 1.2, 0, 1) * sm(F.MORNING - 20, F.YELLOW, f) + 0;
      s = Math.max(s, lemon) + brownA + mush;
      const sink = 1 - 0.55 * mush, vis = show && q.p[1] < 0.3 + 4.4 * grow ? 1 : 0;
      V.set(q.p[0], (q.p[1]) * sink, q.p[2]); E.set(q.rot[0], q.rot[1], q.rot[2] + mush * 0.8); Q.setFromEuler(E); SC.setScalar(q.s * vis); SC.y *= 1 - 0.45 * mush;
      M4.compose(V, Q, SC); PILE.setMatrixAt(i, M4); PILE.setColorAt(i, ripeCol(s, THREE)); }
    PILE.instanceMatrix.needsUpdate = true; if (PILE.instanceColor) PILE.instanceColor.needsUpdate = true; PILE.visible = inside || exp;
    if (lemon > 0) PILE.material.emissive?.set?.(new THREE.Color('#ffd83a').multiplyScalar(0.25 * lemon * (1 - brownA))); else PILE.material.emissive?.set?.('#000000');
    // Lenny's lunch banana: in his hand, then set on the pile (and lost)
    LUNCH.visible = (f >= F.LENNY - 6 && f < 939); if (f < F.SET + 4) { LENNY.root.updateMatrixWorld(true); const v = new THREE.Vector3(); LENNY.root.getWorldPosition(v); LUNCH.position.set(v.x + 0.3, 1.45, v.z + 0.25); LUNCH.rotation.set(0, f * 0.02, 0.4); }
    else { const u = sm(F.SET + 4, F.PILE7 + 2, f); LUNCH.position.set(lerp(SRC[0] - 0.8, SRC[0], u), lerp(1.45, SRC[1], u) + 0.3 * Math.sin(Math.PI * u), lerp(SRC[2] + 0.6, SRC[2], u)); LUNCH.rotation.set(0.4, 1.0, 0.2); if (f > F.LOST + 4) LUNCH.visible = false; }
    // ---------- gang ----------
    let lp = { x: 0, z: 0, yaw: 0 }, np = { x: 0, z: 0, yaw: 0 }, mp = { x: 0, z: 0, yaw: 0 }, gvis = true;
    if (f < 58) { lp = { x: cx + 2.2, z: 1.9, yaw: Math.PI / 2 }; np = { x: cx - 1.0, z: 1.9, yaw: Math.PI / 2 }; mp = { x: cx - 3.6, z: 2.0, yaw: Math.PI / 2 }; }
    else if (flash) gvis = false;
    else if (f < 202) { lp = { x: FAC[0] - 3.6, z: FAC[2] + 2.6, yaw: 2.2 }; np = { x: FAC[0] - 1.6, z: FAC[2] + 3.6, yaw: -2.6 }; mp = { x: FAC[0] - 0.4, z: FAC[2] + 2.6, yaw: -2.2 }; }
    else if (f < 411) { lp = { x: cx + 3.6, z: 2.4, yaw: 0.2 }; np = { x: cx + 3.05, z: 1.4, yaw: -Math.PI / 2 }; mp = { x: cx - 1.0, z: 2.2, yaw: 0.4 }; if (f >= F.PULLED) { lp.x = cx - 1.5; np.x = cx + 0.2; mp.x = cx - 3.2; lp.yaw = np.yaw = mp.yaw = Math.PI / 2; } }
    else if (f < 505) { lp = { x: STR[0] - 2.4, z: STR[2] - 2.4, yaw: -2.6 }; np = { x: STR[0] - 4.0, z: STR[2] - 2.0, yaw: 2.6 }; mp = { x: STR[0] - 5.2, z: STR[2] - 2.6, yaw: 2.8 }; }
    else if (f < 939) { lp = { x: FAC[0] - 2.4, z: FAC[2] + 3.4, yaw: 2.8 }; np = { x: FAC[0] + 1.4, z: FAC[2] + 3.6 - (f >= F.SET - 6 && f < F.LOST + 20 ? 0.8 : 0), yaw: Math.PI + (f >= F.LENNY && f < F.WEIRD ? 0.2 : 0.5) }; mp = { x: FAC[0] + 4.8, z: FAC[2] + 3.0, yaw: -2.6 }; }
    else if (f < 1228) gvis = false;
    else if (f < 1298) { lp = { x: FAC[0] - 2.0, z: FAC[2] + 3.4, yaw: 2.8 }; np = { x: FAC[0] + 0.4, z: FAC[2] + 3.8, yaw: Math.PI }; mp = { x: FAC[0] + 2.8, z: FAC[2] + 3.4, yaw: -2.8 }; }
    else if (f >= 1676) { lp = { x: STR[0] - 1.6, z: STR[2] - 5.2, yaw: 0.1 }; np = { x: STR[0] - 0.4, z: STR[2] - 5.6, yaw: 0 }; mp = { x: STR[0] + 0.9, z: STR[2] - 5.3, yaw: -0.1 }; }
    else gvis = false;
    const lk = [[0, 'run', { expr: 'evil' }], [104, 'point', { expr: 'smug', talk: false }], [F.HIDE - 2, 'hips', { expr: 'gloat' }], [F.SELL - 2, 'cheer', { expr: 'grin' }], [202, 'sneak', { expr: 'evil' }], [F.PULLED, 'run', { expr: 'grin' }],
      [411, 'stop', { expr: 'stern' }], [F.SAID4 - 2, 'hips', { expr: 'smug', talk: true }], [505, 'cheer', { expr: 'laugh' }], [F.FROGS, 'hips', { expr: 'proud' }], [F.LUNCH - 4, 'hips', { expr: 'smug' }], [F.YELLOW - 4, 'shock', { expr: 'shock' }], [F.LEMON, 'facepalm', { expr: 'pained' }],
      [1228, 'shrug', { expr: 'sad' }], [1676, 'stop', { expr: 'scared', sweat: true }], [F.SHERIFF - 2, 'facepalm', { expr: 'pained' }]];
    const nk = [[0, 'run', { expr: 'grin' }], [104, 'idle', { expr: 'neutral' }], [F.GRAB, 'grab', { expr: 'grin' }], [202, 'hammer', { expr: 'stern', R: [0.4, 0.4, 'hammer'] }], [F.PULLED, 'run', { expr: 'grin' }], [411, 'idle', { expr: 'neutral' }],
      [505, 'carry', { expr: 'smile', item: 'box' }], [F.LENNY - 4, 'show', { expr: 'grin', R: [0.4, -0.2, 'open'] }], [F.SET - 3, 'reach', { expr: 'smile' }], [F.LOST - 2, 'shrug', { expr: 'confused' }], [F.WEIRD, 'idle', { expr: 'nervous', sweat: true }], [F.YELLOW, 'scared', { expr: 'scared' }],
      [1228, 'idle', { expr: 'nervous', sweat: true }], [1676, 'stop', { expr: 'scared' }]];
    const mk = [[0, 'run', { expr: 'excited' }], [104, 'cross', { expr: 'smile' }], [202, 'push', { expr: 'stern' }], [F.PULLED, 'run', { expr: 'grin' }], [411, 'cross', { expr: 'smug' }], [505, 'carry', { expr: 'smile', item: 'box' }], [F.CEILING, 'cheer', { expr: 'laugh' }],
      [F.WEIRD, 'idle', { expr: 'confused' }], [F.LEMON - 4, 'shock', { expr: 'shock' }], [1228, 'facepalm', { expr: 'pained' }], [1676, 'stop', { expr: 'scared' }]];
    const ph = ((f / 30) * 1.8) % 1;
    const yAt = (p) => rail ? H(p.x, p.z) : (street ? 0.15 : 0);
    LOUIE.set(T.act(f, lk, { seed: 3, blink: blink(3), phase: ph }), { ...lp, y: yAt(lp), visible: gvis });
    LENNY.set(T.act(f, nk, { seed: 6, blink: blink(6), phase: (ph + 0.3) % 1 }), { ...np, y: yAt(np), visible: gvis });
    MO.set(T.act(f, mk, { seed: 9, blink: blink(9), phase: (ph + 0.6) % 1 }), { ...mp, y: yAt(mp), visible: gvis });
    // ---------- police ----------
    let sp = { x: STR[0] + 3.0, z: STR[2] + 6.2, yaw: Math.PI }, dp = { x: STR[0] + 4.4, z: STR[2] + 6.6, yaw: Math.PI };
    if (f >= 1676) { const u = sm(1676, F.DOOR17, f); sp = { x: lerp(STR[0] + 3.0, STR[0] - 0.8, u), z: lerp(STR[2] + 4.0, STR[2] - 2.4, u), yaw: Math.PI }; dp = { x: lerp(STR[0] + 4.4, STR[0] + 1.6, u), z: lerp(STR[2] + 4.4, STR[2] - 2.0, u), yaw: Math.PI }; }
    const sk = [[0, 'idle', { expr: 'neutral' }], [F.POLICE - 6, 'read', { expr: 'shock' }], [F.STATION, 'pointL', { expr: 'excited' }], [1676, 'walk', { expr: 'stern' }], [F.DOOR17, 'hips', { expr: 'smug' }], [F.SAID4 > 0 ? F.SHERIFF - 14 : 0, 'point', { expr: 'gloat', talk: true }], [F.FINALLY, 'laugh', { expr: 'laugh' }]];
    const sA = T.act(f, sk, { seed: 20, blink: blink(20), phase: ph }); if (f >= 1676 && f < F.DOOR17 && sA.opts) sA.opts.mode = 'stroll';
    SHERIFF.set(sA, { ...sp, y: 0.15, visible: (f >= 1142 && f < 1228) || f >= 1676 });
    const dA = T.act(f, [[0, 'idle', { expr: 'neutral' }], [F.STATION, 'pointUp', { expr: 'shock' }], [1676, 'walk', { expr: 'stern' }], [F.DOOR17, 'cross', { expr: 'stern' }], [F.SMOOTHIE, 'laugh', { expr: 'laugh' }]], { seed: 21, blink: blink(21), phase: (ph + 0.5) % 1 }); if (f >= 1676 && f < F.DOOR17 && dA.opts) dA.opts.mode = 'stroll';
    DEPUTY.set(dA, { ...dp, y: 0.15, visible: (f >= 1142 && f < 1228) || f >= 1676 });
    TELE.visible = f >= F.POLICE - 6 && f < 1228; SHERIFF.root.updateMatrixWorld(true); { const v = new THREE.Vector3(); SHERIFF.head.getWorldPosition(v); TELE.position.set(v.x - 0.25, v.y - 0.05, v.z - 0.25); TELE.rotation.y = Math.PI / 2; }
    // ---------- flies + soup ----------
    const flyOn = flash || (f >= F.CLOUD - 6 && f < 1298) || f >= 1676; const fr = flash ? 1 : sm(F.CLOUD - 6, F.THUNDER, f);
    for (let i = 0; i < 900; i++) { const q = FLYP[i]; const a = q[3] + f * (0.05 + 0.03 * (i % 3)), rr = 3 + 3 * q[0] + 1.2 * Math.sin(f * 0.07 + i);
      V.set(STR[0] + Math.cos(a) * rr * 1.4, 7.5 + q[1] * 4 * fr + 1.0 * Math.sin(f * 0.1 + i) - (1 - fr) * 6, STR[2] - 11 + Math.sin(a) * rr * 0.9);
      if (f >= 1676) V.lerp(new THREE.Vector3(STR[0] + Math.cos(a) * 1.5, 3 + q[1] * 2, STR[2] - 7.6 + Math.sin(a)), sm(1676, F.DOOR17, f));
      M4.compose(V, Q.identity(), SC.setScalar(flyOn ? 1 : 0)); FLIES.setMatrixAt(i, M4); }
    FLIES.instanceMatrix.needsUpdate = true; FLIES.visible = street || flash;
    const sr = Math.max(sm(F.SOUP - 6, F.DOOR10 + 10, f), flash || f >= 1676 ? 1 : 0); SOUP.scale.set(0.2 + 2.0 * sr, 0.2 + 1.0 * sr, 1); SOUP.visible = street && sr > 0;
    GLASS.visible = f >= F.FINALLY - 10; GLASS.scale.setScalar(e3((f - F.FINALLY + 10) / 10)); SMOOTH.scale.y = 1 - 0.7 * sm(F.ALL, TOTAL - 8, f); SMOOTH.position.y = 0.05;
    GLASS.rotation.z = f >= TOTAL - 6 ? -0.3 * Math.sin(Math.PI * (f - TOTAL + 6) / 6) : 0;
    // ---------- explainer + classroom ----------
    ROW.forEach((b, k) => { const tk = F.RIPE14 + (k === 3 ? 0 : 1e9); void tk; const start = F.EVERY + Math.abs(k - 3) * 10; const s = k === 3 ? 1.6 : clamp((f - start) / 12, 0, 1) * (f >= F.EVERY ? 1 : 0); b.material.color.copy(ripeCol(Math.min(s, 1.6), THREE));
      const g = ROWG[k]; const gs = k === 3 ? sm(F.BREATHES, F.GAS + 6, f) : sm(start, start + 12, f) * (f >= F.EVERY ? 1 : 0); g.visible = exp && gs > 0; g.scale.setScalar(0.3 + 0.7 * gs + 0.05 * Math.sin(f * 0.3 + k)); b.visible = exp; });
    STUD.forEach((c, k) => { const yaw = (f - F.YAWN) > Math.abs(k - 2) * 7 ? 'sleepy' : 'neutral'; const A = T.act(f, [[0, 'sit', { expr: 'neutral' }], [F.YAWN - 4 + Math.abs(k - 2) * 7, 'sit', { expr: 'sleepy', L: [0.3, -0.6, 'open'] }]], { seed: 40 + k, blink: blink(40 + k) }); void yaw;
      c.set(A, { x: CLS[0] - 3.2 + k * 1.6, y: 0, z: CLS[2] + 1.15, yaw: Math.PI, seat: 0.5, visible: cls }); });
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const B = (p, h = 1.9, y = 0) => [[p.x, y, p.z], [p.x, y + h, p.z]];
    const PC = [FAC[0] + 1.5, 0, FAC[2] - 1.0];
    if (sh(0, 58)) {              // 1. hook: the gang runs beside the stolen banana car, Clyde pulling, lanterns (tracking)
      cam = { pos: [cx + lerp(3.4, 3.9, u), H(cx, 10) + 2.0, 10.5], look: [cx + 3.4, 1.3, 0.8], fov: 56 };
    } else if (sh(58, 104)) {     // 2. flash-forward: "the bananas snitched": the fly cloud over the factory, the sheriff looks up
      cam = { pos: [STR[0] + lerp(3, 2, u), 1.8, STR[2] + 9.5], look: [STR[0] - 0.5, 6.5, STR[2] - 10], fov: 52 * K.punch(f, F.SNITCHED, 0.08, 6) };
    } else if (sh(104, 150)) {    // 3. the plan (chalkboard, Louie points)
      cam = K.fit([...B(lp), [PLAN.position.x, 2.5, PLAN.position.z], ...B(np), ...B(mp)], { yaw: lerp(80, 90, u), pitch: 8, fov: 42, margin: 1.12, maxDist: 8 });
    } else if (sh(150, 202)) {    // 4. green -> a week -> ripe at the fair (insert on the board, push)
      cam = { pos: [PLAN.position.x - 0.4, 1.9, PLAN.position.z + 2.8], look: [PLAN.position.x, 1.7, PLAN.position.z], fov: 40 * K.punch(f, F.SELL, 0.08, 6) }; dof = { focus: 2.9, cinf: 10 };
    } else if (sh(202, 256)) {    // 5. midnight: Lenny unhooks the cold banana car (low, lantern light)
      cam = K.fit([...B(np, 1.9, H(np.x, np.z)), [cx + 3, 0.4, 0], [cx + 6, 2.6, 0], ...B(lp, 1.9, H(lp.x, lp.z))], { yaw: lerp(60, 70, u), pitch: 6, fov: 42, margin: 1.15, maxDist: 9 });
    } else if (sh(256, 309)) {    // 6. ...from the Golden Express, which chugs off without it (wide)
      cam = K.fit([[cx - 3, 0, 0], [TRAIN.g.position.x + 14, 3.2, 0], [cx, 0, 3]], { yaw: lerp(100, 90, u), pitch: 10, fov: 46, margin: 1.0, maxDist: 20 });
    } else if (sh(309, 360)) {    // 7. Clyde the getaway horse pulls it away (tracking alongside)
      const tr = K.track(f, (g) => [carX(g) + 4.8, H(carX(g) + 4.8, 1.6), 1.6], { off: [1.5, 1.6, 6.5], lag: 6, lookY: 1.0 }); cam = { ...tr, fov: 46 };
    } else if (sh(360, 411)) {    // 8. he only wanted one banana (Clyde close, looking back at the bananas)
      cam = { pos: [hp.x + 2.8, H(hp.x, hp.z) + 1.8, hp.z + 4.2], look: [hp.x - 0.4, H(hp.x, hp.z) + 1.3, hp.z], fov: 44 * K.push(u, 0.06) }; dof = { focus: 5.2, cinf: 8 };
    } else if (sh(411, 460)) {    // 9. "Nobody touches the bananas," said Boss Louie (full shot at the factory door)
      cam = K.fit([...B(lp), [hp.x, 2.2, hp.z], [hp.x + 1.2, 0, hp.z]], { yaw: lerp(80, 72, u), pitch: 6, fov: 40, margin: 1.2, maxDist: 8 });
    } else if (sh(460, 505)) {    // 10. "Easy peel-sy." (Louie, smug, close reaction)
      cam = K.fit([...B(lp)], { yaw: lerp(70, 64, u), pitch: 4, fov: 34 * K.punch(f, F.LOUIE + 14, 0.08, 6), margin: 1.4, maxDist: 5 }); dof = { focus: 3, cinf: 10 };
    } else if (sh(505, 560)) {    // 11. the sock factory: they pile them up (wide, low)
      cam = K.fit([[PC[0] - 3.8, 0, PC[2]], [PC[0] + 3.8, 4.4, PC[2]], ...B(np), ...B(mp)], { yaw: lerp(95, 85, u), pitch: 6, fov: 46, margin: 1.02, maxDist: 10.5 });
    } else if (sh(560, 623)) {    // 12. to the ceiling, green as frogs (crane up the pile)
      cam = { pos: [PC[0] + 4.5, lerp(1.0, 4.6, e3(u)), PC[2] + 6.5], look: [PC[0], lerp(1.2, 3.2, e3(u)), PC[2]], fov: 46 * K.punch(f, F.FROGS, 0.06, 6) };
    } else if (sh(623, 713)) {    // 13. Lenny brings lunch: one brown, spotty banana (medium on Lenny)
      cam = K.fit([...B(np), [np.x + 0.4, 1.5, np.z]], { yaw: lerp(70, 80, u), pitch: 6, fov: 36 * K.punch(f, F.BROWN, 0.08, 6), margin: 1.35, maxDist: 5 }); dof = { focus: 3, cinf: 10 };
    } else if (sh(713, 763)) {    // 14. he set it down on the pile... and lost it (insert follows the banana)
      cam = { pos: [SRC[0] + 1.6, SRC[1] + 0.9, SRC[2] + 2.4], look: [LUNCH.position.x, LUNCH.position.y, LUNCH.position.z], fov: 40 }; dof = { focus: 2.9, cinf: 14 };
    } else if (sh(763, 863)) {    // 15. then something weird: by morning, a yellow patch spreads (pile wide, morning light)
      cam = K.fit([[PC[0] - 3.8, 0, PC[2]], [PC[0] + 3.8, 4.4, PC[2]], ...B(np)], { yaw: lerp(70, 80, u), pitch: lerp(14, 20, u), fov: 44 * K.push(u, 0.05), margin: 1.0, maxDist: 10.5 });
    } else if (sh(863, 939)) {    // 16. by lunch the whole pile glows like a giant lemon (gang reacts, wide)
      cam = K.fit([[PC[0] - 3.8, 0, PC[2]], [PC[0] + 3.8, 4.4, PC[2]], ...B(lp), ...B(mp)], { yaw: lerp(100, 110, u), pitch: 8, fov: 44 * K.punch(f, F.LEMON, 0.08, 6), margin: 1.0, maxDist: 10.5 });
    } else if (sh(939, 988)) {    // 17. Tuesday brown, Wednesday mush (the pile sags, low and close)
      cam = { pos: [PC[0] + 3.5, 1.4, PC[2] + 5.2], look: [PC[0], 1.2, PC[2]], fov: 48 * K.punch(f, F.MUSH, 0.08, 6) };
    } else if (sh(988, 1055)) {   // 18. banana soup leaks under the door (low insert at the door)
      cam = { pos: [STR[0] + 2.2, 0.9, STR[2] - 3.2], look: [STR[0], 0.4, STR[2] - 7.2], fov: 44 * K.punch(f, F.SOUP, 0.06, 6) }; dof = { focus: 4.5, cinf: 8 };
    } else if (sh(1055, 1142)) {  // 19. a fruit-fly thunderstorm rises over the factory (wide, tilt up)
      cam = { pos: [STR[0] + lerp(4, 6, u), 2.0, STR[2] + 9.0], look: [STR[0], lerp(4, 8.5, e3(u)), STR[2] - 10], fov: 54 * K.punch(f, F.THUNDER, 0.06, 6) };
    } else if (sh(1142, 1228)) {  // 20. easy to see from the police station (over the sheriff's shoulder, telescope)
      cam = K.fit([...B(sp, 1.9, 0.15), ...B(dp, 1.9, 0.15), [STR[0], 9, STR[2] - 10]], { yaw: lerp(60, 70, u), pitch: 6, fov: 46, margin: 1.05, maxDist: 14 });
    } else if (sh(1228, 1298)) {  // 21. so how did one banana ruin twenty thousand? (the mushy pile, gang slumped)
      cam = K.fit([[PC[0] - 3.8, 0, PC[2]], [PC[0] + 3.8, 2.6, PC[2]], ...B(lp), ...B(np), ...B(mp)], { yaw: lerp(85, 95, u), pitch: 10, fov: 44 * K.push(u, 0.05), margin: 1.0, maxDist: 10.5 });
    } else if (sh(1298, 1411)) {  // 22. x-ray: a ripe banana breathes out an invisible gas: ripen, now
      cam = { pos: [EXP[0] + lerp(0.8, -0.8, u), 2.6, EXP[2] + 5.6], look: [EXP[0], 1.2, EXP[2]], fov: 46 * K.punch(f, F.NOW, 0.08, 6) }; dof = { focus: 5.8, cinf: 6 };
    } else if (sh(1411, 1500)) {  // 23. banana to banana: the chain (wide glide along the row)
      cam = { pos: [EXP[0] + lerp(-2.0, 2.0, u), 2.8, EXP[2] + 7.0], look: [EXP[0] + lerp(-1.5, 1.5, u), 1.2, EXP[2]], fov: 50 };
    } else if (sh(1500, 1566)) {  // 24. like a yawn across a classroom (the night class yawns one by one)
      cam = K.fit([[CLS[0] - 3.6, 0, CLS[2] + 1.15], [CLS[0] + 3.6, 1.6, CLS[2] + 1.15], [CLS[0], 3, CLS[2] - 3.9]], { yaw: lerp(95, 85, u), pitch: 10, fov: 44, margin: 1.0, maxDist: 8 });
    } else if (sh(1566, 1676)) {  // 25. bananas travel green and cold; nobody packs a ripe one (cold car, frosty blue)
      cam = { pos: [COLD[0] + lerp(-2.5, 2.5, u), 1.7, COLD[2] + 1.3], look: [COLD[0] + lerp(-1, 1, u), 1.2, COLD[2] - 1.2], fov: 54 * K.punch(f, F.RIPE16, 0.06, 6) };
    } else if (sh(1676, 1765)) {  // 26. the police follow the flies straight to the door (wide street, gang caught)
      cam = K.fit([...B(sp, 1.9, 0.15), ...B(lp, 1.9, 0.15), ...B(mp, 1.9, 0.15), [STR[0], 4.5, STR[2] - 8]], { yaw: lerp(75, 85, u), pitch: 8, fov: 44, margin: 1.05, maxDist: 12 });
    } else if (sh(1765, 1796)) {  // 27. "Easy peel-sy," said the sheriff (reaction close)
      cam = K.fit([...B(sp, 2.2, 0.15)], { yaw: 60, pitch: 4, fov: 34 * K.punch(f, F.SHERIFF, 0.08, 6), margin: 1.4, maxDist: 5 }); dof = { focus: 3, cinf: 10 };
    } else {                      // 28. Clyde finally gets his banana: all 20,000, as a smoothie (ends on the glass thump)
      cam = ofs(K.fit([[hp.x - 1.2, 0.15, hp.z], [hp.x + 1.2, 2.6, hp.z], [GLASS.position.x, 2.4, GLASS.position.z]], { yaw: lerp(55, 45, u), pitch: 8, fov: 40 * K.punch(f, TOTAL - 4, 0.08, 4), margin: 1.2, maxDist: 8 }), [...K.shake(f, TOTAL - 3, 0.04, 7), 0]);
    }
    if (inside) cam.pos = [clamp(cam.pos[0], FAC[0] - 7.6, FAC[0] + 7.6), clamp(cam.pos[1], 0.4, 5.6), clamp(cam.pos[2], FAC[2] - 5.6, FAC[2] + 5.8)];
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 4 };
    // ---------- effects ----------
    if (rail) K.steam(f, () => [TRAIN.g.position.x + 13.9, 3.6, 0], { rate: 6, size: 0.8, rise: 2.0, drift: [-0.8, 0], dark: 0.3, seed: 2 });
    if (f >= F.UNHOOKED && f < F.UNHOOKED + 14) K.sparks(f, F.UNHOOKED, F.UNHOOKED + 6, [cx + 3.1, 0.9, 0], { dir: [1, 0.6, 0], spread: 1, rate: 10, speed: 2, life: 10, seed: 3 });
    if (rail && f >= F.PULLED) for (const s of [0, 8]) K.puff(f, F.PULLED + s + Math.floor((f - F.PULLED) / 16) * 16, hp.x, hp.z, 5, 0.35);
    if (street && f >= F.TUESDAY && f < 1228) K.steam(f, [STR[0] + 1, 6.6, STR[2] - 9], { rate: 3, size: 1.0, rise: 1.0, drift: [0.2, 0], color: '#d8c890', seed: 6 });
    if (f >= TOTAL - 3) K.puff(f, TOTAL - 3, GLASS.position.x, GLASS.position.z + 0.6, 8, 0.4);
    K.mist(f, 98, 12); K.mist(f, 196, 12); K.mist(f, 405, 12); K.mist(f, 499, 12); K.mist(f, 933, 12); K.mist(f, 1222, 12); K.mist(f, 1292, 12); K.mist(f, 1494, 10); K.mist(f, 1560, 10); K.mist(f, 1670, 12);
    // ---------- graphics ----------
    K.badge(f, F.TWENTY, '20,000 BANANAS', { sx: 0.45, sy: 0.16 }, { icon: 'coin', f1: F.SNITCHED - 2 });
    K.badge(f, F.SNITCHED, 'SNITCHED', { sx: 0.45, sy: 0.2 }, { style: 'stamp', f1: 102 });
    K.badge(f, F.GRAB, 'STEP 1: GRAB GREEN', { sx: 0.45, sy: 0.16 }, { icon: 'check', f1: F.HIDE - 2 });
    K.badge(f, F.HIDE, 'STEP 2: HIDE A WEEK', { sx: 0.45, sy: 0.16 }, { icon: 'clock', f1: F.SELL - 2 });
    K.badge(f, F.SELL, 'STEP 3: SELL RIPE', { sx: 0.45, sy: 0.16 }, { icon: 'coin', f1: 200 });
    K.badge(f, F.CEILING, 'GREEN AS FROGS', { sx: 0.45, sy: 0.16 }, { icon: 'check', f1: 621 });
    K.badge(f, F.BROWN, '1 BROWN BANANA', { sx: 0.45, sy: 0.16 }, { icon: 'warn', f1: 711 });
    K.badge(f, F.MORNING, 'MONDAY', { sx: 0.45, sy: 0.16 }, { icon: 'clock', f1: 861 });
    K.badge(f, F.TUESDAY, 'TUESDAY', { sx: 0.45, sy: 0.16 }, { icon: 'clock', f1: F.WEDNESDAY - 2 });
    K.badge(f, F.WEDNESDAY, 'WEDNESDAY: MUSH', { sx: 0.45, sy: 0.16 }, { icon: 'x', f1: 1053 });
    K.badge(f, F.GAS, 'RIPE BANANA GAS: "RIPEN, NOW"', { sx: 0.45, sy: 0.16 }, { icon: 'warn', f1: 1409 });
    K.badge(f, F.TOO, 'BANANA TO BANANA', { sx: 0.45, sy: 0.16 }, { icon: 'up', f1: 1498 });
    K.badge(f, F.GREEN16, 'TRAVEL: GREEN + COLD', { sx: 0.45, sy: 0.16 }, { icon: 'check', f1: 1674 });
    K.badge(f, F.SMOOTHIE, '20,000-BANANA SMOOTHIE', { sx: 0.45, sy: 0.16 }, { style: 'stamp', f1: TOTAL });
    K.emote(f, F.ONE - 4, 'heart', () => [hp.x + 0.6, H(hp.x, hp.z) + 2.3, hp.z], { dur: 28 });
    K.emote(f, F.TOUCHES + 2, 'anger', LOUIE, { dur: 22 });
    K.emote(f, F.LOST + 2, 'q', LENNY, { dur: 24 });
    K.emote(f, F.YELLOW, 'bang', LOUIE, { dur: 22 });
    K.emote(f, F.STATION - 4, 'qbang', SHERIFF, { dur: 24 });
    K.emote(f, F.YAWN, 'zzz', STUD[2], { dur: 30 });
    K.emote(f, F.SHERIFF - 2, 'sweat', LOUIE, { dur: 26 });
    K.emote(f, F.SMOOTHIE, 'heart', () => [hp.x + 0.6, 2.6, hp.z], { dur: 30 });
    // ---------- light: midnight rail yard / warm factory / day street / blue x-ray / frosty cold car ----------
    let L;
    if (rail) L = K.light('night', { az: 60, el: 40, hemi: 1.0, sunI: 1.8, exposure: 1.95, ink: 0.55, sat: 0.85 });
    else if (inside) { const morning = f >= F.MORNING - 20; L = K.light('interior', { az: 200, el: 40, hemi: morning ? 0.5 : 0.35, sunI: morning ? 1.0 : 0.5, sun: morning ? '#ffe0b0' : '#9ab0ff', exposure: 1.6, sat: 0.82, bloom: 0.6, vig: 0.34, ink: 0.5, cardTint: '#fff0e0', fog: '#1a1210', fogNear: 14, fogFar: 40 }); }
    else if (exp) L = K.light('night', { az: 120, el: 40, hemi: 1.0, sunI: 2.0, exposure: 1.6, ink: 0.5 });
    else if (cls) L = K.light('interior', { az: 150, el: 50, exposure: 1.4, ink: 0.5, sat: 0.85 });
    else if (cold) L = K.light('overcast', { az: 150, el: 50, exposure: 1.2, ink: 0.5, fog: '#a8c8e8', fogNear: 4, fogFar: 30, sun: '#cfe8ff' });
    else L = K.light('golden', { az: 120, el: 30, exposure: 1.08, ink: 0.5, sat: 0.9, shadowExt: 30 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
