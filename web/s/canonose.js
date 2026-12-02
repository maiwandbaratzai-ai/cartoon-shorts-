// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "She Glued 300 Soda Cans to Her Car" — invented story, engine 10: The Weird Choice That Was Right (SCRIPTS.md §000).
// The youngest builder in Bumpton, Nora, glues 300 soda cans onto her car's nose; Big Boss Barb: "That's a recycling bin!".
// Rex's seamless steel Tank wins the hammer, bounce, push and staring tests; the crowd chants "Soda Can Nora!". Pancake the hen
// buckles six eggs into each car. Something weird: an egg splats on the floor but bounces on a pillow ("She's making
// breakfast"). Meanwhile Big Bertha the crash wall groans. At sixty the Tank gets no scratch — its eggs become an omelette;
// Nora's cans fold like an accordion and Pancake's eggs don't crack. Never names the science word.
import { TOTAL, LINES, WORDS, wf } from './canonose_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, NORA, BARB, REX, HEN, CROWD = [], EXTRAS, NCAR = {}, TANK = {}, BERTHA = {}, HAMMER, TROPHY = [], EGGS = {}, DROP = {}, XR = {}, GLUE, MOON;
const AX = 60, X0 = AX - 16, WALLX = AX + 18, TRZ = 0;   // arena: track along +x, Bertha at WALLX
const M = new (class { constructor() { this.m = null; } })();

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { GLUED: W(0, 'glued'), CANS0: W(0, 'cans'), NOSE: W(0, 'nose'), SAT: W(1, 'saturdays'), DECIDE: W(1, 'decide'), WHOLE: W(1, 'whole'), BARB: W(2, 'barb'), LOOK: W(2, 'look'), RECYC: W(2, 'recycling'),
      YOUNGEST: W(3, 'youngest'), NOTHING: W(3, 'nothing'), GLUED3: W(3, 'glued'), REX: W(4, 'rex'), TANK: W(4, 'tank'), STEEL: W(4, 'steel'), SEAM: W(4, 'seam'), HAMMER: W(5, 'hammer'), DENT: W(5, 'dent'), NCRUMP: W(5, 'crumpled'), JUICE: W(5, 'juice'),
      CHANT: W(6, 'chanted'), SODA6: W(6, 'soda'), BOUNCE: W(7, 'bounce'), PUSH: W(7, 'push'), STARING: W(7, 'staring'), PANCAKE: W(8, 'pancake'), TWELVE: W(8, 'twelve'), WORLD: W(8, 'world'), BUCKLED: W(9, 'buckled'), SIX9: W(9, 'six'),
      WEIRD: W(10, 'weird'), DROPPED: W(11, 'dropped'), FLOOR: W(11, 'floor'), SPLAT: W(11, 'splat'), PILLOW: W(11, 'pillow'), BOUNCED: W(11, 'bounced'), EYES: W(12, 'eyes'), BREAKFAST: W(12, 'breakfast'),
      MEANWHILE: W(13, 'meanwhile'), BERTHA: W(13, 'bertha'), GROANED: W(13, 'groaned'), GIANT: W(13, 'giant'), SATURDAY: W(14, 'saturday'), FASTEST: W(14, 'fastest'), SEEN: W(14, 'seen'),
      TANKHIT: W(15, 'hit'), SIXTY15: W(15, 'sixty'), SCRATCH: W(15, 'scratch'), INSIDE: W(16, 'inside'), OMELETTE: W(16, 'omelette'), STIFF: W(17, 'stiff'), BLINK: W(17, 'blink'), GOING: W(17, 'going'),
      SOFT: W(18, 'soft'), SLOWLY: W(18, 'slowly'), PILLOW18: W(18, 'pillow'), LAUGHED: W(19, 'laughed'), NHIT: W(20, 'hit'), SIXTY20: W(20, 'sixty'), FOLDED: W(21, 'folded'), ACCORD: W(21, 'accordion'), CRACK: W(22, 'crack'), THANK: W(22, 'thank') };
    F.TANKIMP = F.BERTHA + 2; F.TANKIMP = W(15, 'bertha'); F.NIMP = F.SIXTY20;
    // ================= set A: Nora's garage at night (warm lamps, pegboard, cans everywhere) =================
    const A = K.group(); const wood = K.mat('wood', '#8a5a34'), brick = K.mat('brick', '#8a4a32', { detail: 0.5 }), conc = K.mat('rock', '#7a746c', { detail: 0.8, grime: 0.5 });
    K.slab(-5, 5, -0.1, 0.03, -4.5, 5, conc, A, false); K.slab(-5, 5, 0, 3.4, -4.7, -4.5, brick, A); K.slab(-5.2, -5, 0, 3.4, -4.5, 5, brick, A); K.slab(5, 5.2, 0, 3.4, -4.5, 5, brick, A); K.slab(-5.2, 5.2, 3.4, 3.6, -4.7, 5, K.mat('wood', '#5a3a24'), A);
    for (let k = 0; k < 10; k++) { const st = new THREE.Mesh(new THREE.CircleGeometry(0.2 + hash(k) * 0.35, 14), new THREE.MeshStandardMaterial({ color: '#2a2420', transparent: true, opacity: 0.45, roughness: 0.2 })); st.rotation.x = -Math.PI / 2; st.position.set(-4 + hash(k + 1) * 8, 0.005, -4 + hash(k + 2) * 8); A.add(st); }
    // workbench + pegboard with tools + shelves of soda-can crates + posters + a fridge + a couch with a pillow
    K.rbox(3.0, 0.1, 0.8, 0.03, wood, -2.6, 0.95, -4.0, A); for (const x of [-3.9, -1.3]) K.rbox(0.1, 0.95, 0.7, 0.02, wood, x, 0.47, -4.0, A);
    K.rbox(3.0, 1.4, 0.05, 0.02, K.paint('#c8a070', { rough: 0.7 }), -2.6, 1.9, -4.45, A);
    for (let k = 0; k < 8; k++) { const t = K.rbox(0.06, 0.45 + hash(k) * 0.3, 0.04, 0.02, K.paint(['#c0392b', '#2a62c8', '#3a3a40', '#f2c230'][k % 4], { rough: 0.3, metal: 0.4 }), -3.8 + k * 0.33, 1.9, -4.4, A); void t; }
    for (let j = 0; j < 3; j++) { K.rbox(2.2, 0.06, 0.5, 0.02, wood, 2.8, 0.6 + j * 0.8, -4.2, A); for (let k = 0; k < 6; k++) { const cr = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.4), S.textMat('FIZZ|COLA', { bg: ['#c0392b', '#2a62c8', '#3a8a4a'][(k + j) % 3], fg: '#ffffff', w: 120, h: 96 })); cr.position.set(1.95 + k * 0.36, 0.78 + j * 0.8, -4.2); A.add(cr); } }
    for (const [x, t, bg] of [[-0.8, 'SAFEST CAR|CONTEST · SAT', '#2a4a8a'], [0.6, 'NORA|BUILDS', '#c0392b']]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.3), S.textMat(t, { bg, fg: '#ffd870', w: 200, h: 260 })); p.position.set(x, 2.3, -4.44); A.add(p); }
    K.rbox(0.8, 1.8, 0.7, 0.08, K.paint('#e8e4dc', { rough: 0.25 }), 4.4, 0.9, -2.6, A); K.rbox(0.04, 0.5, 0.05, 0.02, K.chrome(), 4.0, 1.2, -2.25, A);
    { const C = K.group(A); C.position.set(-4.2, 0, 1.2); C.rotation.y = Math.PI / 2; const red = K.toon({ color: '#8a2a2a', kind: 'fabric', amt: 0.4 }); K.rbox(2.0, 0.45, 0.8, 0.1, red, 0, 0.25, 0, C); K.rbox(2.0, 0.6, 0.2, 0.08, red, 0, 0.7, -0.35, C); for (const x of [-0.95, 0.95]) K.rbox(0.2, 0.55, 0.8, 0.08, red, x, 0.45, 0, C); }
    DROP.pillow = K.rbox(0.6, 0.18, 0.45, 0.09, K.toon({ color: '#f2e6c8', kind: 'fabric', amt: 0.3 }), -2.9, 0.06, 2.4, sc);
    for (let k = 0; k < 40; k++) { const cn = K.cyl(0.033, 0.033, 0.12, K.paint(['#c0392b', '#2a62c8', '#3a8a4a', '#d8d8dc'][k % 4], { rough: 0.25, metal: 0.5 }), -4.3 + (k % 10) * 0.12, 0.0, 3.6 + Math.floor(k / 10) * 0.12, A, 10); void cn; }
    { const door = K.group(A); K.slab(-5, -3.8, 0, 3.4, 4.9, 5.0, brick, door); K.slab(3.8, 5, 0, 3.4, 4.9, 5.0, brick, door); K.slab(-3.8, 3.8, 2.9, 3.4, 4.9, 5.0, brick, door); }
    N.scatter({ x0: -4.8, x1: 4.8, z0: -4.3, z1: 4.8, h: () => 0, kinds: { pebble: 300, twig: 40, leaf: 60 }, avoid: [[-1.6, 1.6, -2.6, 2.6]], seed: 3 });
    S.bake(A);
    K.lamp(-0.4, 3.0, -0.5, { color: '#ffc070', intensity: 14, distance: 10, glowS: 0.6 });
    K.lamp(-2.6, 2.2, -3.6, { color: '#ffd090', intensity: 7, distance: 6, glowS: 0.4 });
    // ================= set B: the crash-test arena (track, bleachers, Big Bertha, the hammer machine) =================
    TER = N.terrain({ w: 240, d: 160, hills: 2, colors: ['#4a6a34', '#5a7a3a', '#6a6a3a'], keep: [[AX - 28, AX + 28, -14, 17], [-7, 7, -7, 7]], seed: 51 });
    const B = K.group(); const asph = K.mat('rock', '#3c3c42', { detail: 1.0, amt: 0.22 });
    K.slab(AX - 26, AX + 24, -0.1, 0.02, -3.2, 3.2, asph, B, false);
    for (let x = AX - 24; x < WALLX; x += 3) K.slab(x, x + 1.5, 0.02, 0.03, -0.06, 0.06, K.paint('#f4efe4'), B, false);
    for (const z of [-3.1, 3.1]) K.slab(AX - 26, WALLX, 0.02, 0.03, z - 0.06, z + 0.06, K.paint('#f2c230'), B, false);
    K.slab(AX - 26, AX + 24, -0.1, 0.01, -12, -3.2, K.mat('dirt', '#7a6a4a', { detail: 0.6 }), B, false); K.slab(AX - 26, AX + 24, -0.1, 0.01, 3.2, 14, K.mat('dirt', '#7a6a4a', { detail: 0.6 }), B, false);
    // bleachers behind the track (z+), banner, flags, judges table, hay bales, stadium lights
    for (let j = 0; j < 4; j++) K.slab(AX - 14, AX + 14, 0, 0.45 + j * 0.45, 6 + j * 0.8, 6.8 + j * 0.8, K.paint(['#2a4a8a', '#c0392b'][j % 2], { rough: 0.5 }), B);
    { const ban = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.2), S.textMat('BUMPTON SAFEST CAR CONTEST', { bg: '#7a1e2a', fg: '#ffd870', w: 1400, h: 170 })); ban.position.set(AX, 4.6, 9.5); ban.rotation.y = Math.PI; B.add(ban); for (const x of [-5.2, 5.2]) K.cyl(0.08, 0.08, 5.3, K.chrome(), AX + x, 0, 9.5, B, 8); }
    for (let k = 0; k < 12; k++) { const f2 = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.35), K.toon({ color: ['#c0392b', '#f2c230', '#2a62c8'][k % 3], kind: 'fabric', side: 2 })); f2.position.set(AX - 13 + k * 2.4, 3.2, 5.8); B.add(f2); K.cyl(0.02, 0.02, 3.3, K.chrome(), AX - 13 + k * 2.4 - 0.25, 0, 5.8, B, 6); }
    { K.rbox(2.6, 0.08, 0.9, 0.03, K.mat('wood', '#a8783a'), AX - 6, 0.85, -5.2, B); const tc = K.rbox(2.6, 0.75, 0.04, 0.02, K.toon({ color: '#2a4a8a', kind: 'fabric' }), AX - 6, 0.45, -4.78, B); void tc; const js = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.4), S.textMat('JUDGES', { bg: '#f2c230', fg: '#1a1a1a', w: 280, h: 80 })); js.position.set(AX - 6, 0.5, -4.74); B.add(js); }
    for (let k = 0; k < 8; k++) { const x = AX - 20 + k * 5.4, z = k % 2 ? -4.2 : 4.2; K.rbox(1.1, 0.6, 0.6, 0.12, K.mat('wood', '#d8b060'), x, 0.3, z, B); }
    for (const [x, z] of [[AX - 18, 8], [AX + 18, 8], [AX - 18, -8], [AX + 14, -8]]) { K.cyl(0.12, 0.14, 7, K.paint('#3a3a40', { metal: 0.5 }), x, 0, z, B, 8); K.rbox(1.6, 0.8, 0.3, 0.05, K.paint('#2a2a30'), x, 7.2, z, B); for (let k = 0; k < 4; k++) K.sphere(0.14, new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff4d0').multiplyScalar(1.4) }), x - 0.55 + k * 0.37, 7.2, z + (z > 0 ? -0.17 : 0.17), B); }
    for (let k = 0; k < 10; k++) { const x = AX - 30 + k * 7, z = -14 - hash(k) * 4; const t = S.tree({ h: 4 + hash(k) * 1.5, seed: k + 60 }, B); t.position.set(x, TER.h(x, z), z); }
    for (let k = 0; k < 8; k++) { const x = AX - 26 + k * 7.5, z = 16 + hash(k) * 3; const t = S.tree({ h: 4.2, seed: k + 70 }, B); t.position.set(x, TER.h(x, z), z); }
    N.scatter({ x0: AX - 40, x1: AX + 40, z0: -30, z1: -12, h: TER.h, kinds: { grass: 7000, grass2: 4000, flower: 300, pebble: 400, twig: 200 }, clump: true, seed: 8 });
    N.scatter({ x0: AX - 26, x1: AX + 24, z0: -12, z1: 14, h: () => 0.01, kinds: { pebble: 1500, hay: 900, twig: 120, leaf: 300 }, avoid: [[AX - 26, AX + 24, -3.3, 3.3]], seed: 9 });
    N.mountains({ cx: AX, cz: 0, radius: 100, count: 10, h: 20, arc: [Math.PI * 0.9, Math.PI * 2.1], seed: 12 });
    S.bake(B);
    // Big Bertha: a concrete crash wall with a painted face, a sign and hay bales
    BERTHA.g = K.group(sc); BERTHA.g.position.set(WALLX, 0, TRZ); { const g = BERTHA.g; K.rbox(1.4, 4.0, 9.0, 0.1, K.mat('rock', '#a8a094', { detail: 0.5, grime: 0.6 }), 0.7, 2.0, 0, g);
      for (const z of [-1.2, 1.2]) { K.sphere(0.45, K.paint('#f4efe4', { rough: 0.6 }), -0.02, 2.7, z, g).scale.x = 0.2; K.sphere(0.2, K.paint('#1a1a1a'), -0.08, 2.65, z * 0.95, g).scale.x = 0.25; }
      BERTHA.mouth = K.rbox(0.06, 0.25, 2.2, 0.08, K.paint('#3a1a18'), -0.02, 1.6, 0, g); const sgn = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), S.textMat('BIG BERTHA', { bg: '#f2c230', fg: '#1a1a1a', w: 520, h: 100 })); sgn.position.set(-0.03, 3.6, 0); sgn.rotation.y = -Math.PI / 2; g.add(sgn);
      for (let k = 0; k < 9; k++) K.rbox(0.05, 0.3, 0.6, 0.02, k % 2 ? K.paint('#f2c230') : K.paint('#1a1a1a'), -0.02, 0.4, -3.6 + k * 0.9, g); }
    // the hammer machine
    HAMMER = K.group(sc); HAMMER.position.set(AX - 4, 0, -2.6); { const fr = K.paint('#c0392b', { rough: 0.35, metal: 0.3 }); K.rbox(0.25, 3.4, 0.25, 0.04, fr, 0, 1.7, 0, HAMMER); K.rbox(0.25, 3.4, 0.25, 0.04, fr, 0, 1.7, 0.0, HAMMER); HAMMER.arm = K.group(HAMMER); HAMMER.arm.position.set(0, 3.3, 0); K.rbox(0.12, 0.12, 2.6, 0.03, K.chrome(), 0, 0, 1.3, HAMMER.arm); K.rbox(0.7, 0.45, 0.45, 0.06, K.paint('#3a3a40', { metal: 0.6, rough: 0.3 }), 0, -0.1, 2.6, HAMMER.arm); const hs = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.35), S.textMat('HAMMER TEST', { bg: '#1a1a1a', fg: '#f2c230', w: 300, h: 90 })); hs.position.set(0, 2.2, -0.14); hs.rotation.y = Math.PI; HAMMER.add(hs); }
    // ================= hero prop 1: Nora's car with a nose of 300 soda cans =================
    const makeCar = (color) => { const g = K.group(sc), body = K.group(g); const p = K.paint(color, { rough: 0.15 }), ch = K.chrome(), dk = K.paint('#1a1a1a', { rough: 0.6 });
      K.rbox(2.6, 0.55, 1.6, 0.2, p, -0.2, 0.6, 0, body); K.rbox(1.4, 0.6, 1.45, 0.25, p, -0.5, 1.15, 0, body);
      const gl = K.glass({ color: '#cfe8ff', opacity: 0.35 }); K.rbox(0.05, 0.45, 1.3, 0.02, gl, 0.22, 1.15, 0, body); for (const z of [-0.73, 0.73]) K.rbox(1.1, 0.4, 0.03, 0.02, gl, -0.5, 1.18, z, body);
      for (const z of [-0.5, 0.5]) { K.sphere(0.12, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff3020').multiplyScalar(1.3) }), -1.5, 0.7, z, body).scale.x = 0.3; }
      K.rbox(0.12, 0.2, 1.62, 0.05, ch, -1.5, 0.42, 0, body);
      const wheels = []; for (const x of [0.75, -1.1]) for (const z of [-0.78, 0.78]) { const w = K.group(g); w.position.set(x, 0.32, z); const t = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.1, 10, 22), dk); w.add(t); const r = K.cyl(0.16, 0.16, 0.12, ch, 0, -0.06, 0, w, 16); r.rotation.x = Math.PI / 2; r.position.set(0, 0, 0); wheels.push(w); }
      g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); g.body = body; g.wheels = wheels; return g; };
    NCAR.g = makeCar('#4ac8a8'); { const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.14), S.textMat('NORA 1', { bg: '#f2c230', fg: '#1a1a1a', w: 200, h: 56, border: false })); pl.position.set(-1.57, 0.55, 0); pl.rotation.y = -Math.PI / 2; NCAR.g.body.add(pl); }
    NCAR.ghost = K.holoBox(2.6, 1.3, 1.6, -0.3, 0.85, 0, NCAR.g);
    NCAR.nose = K.group(NCAR.g); NCAR.nose.position.set(1.1, 0, 0);
    { const geo = new THREE.CylinderGeometry(0.05, 0.05, 0.17, 10); const cols = ['#c0392b', '#2a62c8', '#3a8a4a', '#d8d8dc', '#f2c230']; NCAR.cans = [];
      for (let c = 0; c < 5; c++) { const im = new THREE.InstancedMesh(geo, K.paint(cols[c], { rough: 0.2, metal: 0.55 }), 60); im.castShadow = true; NCAR.nose.add(im); NCAR.cans.push(im); }
      NCAR.slots = []; let n = 0; for (let ix = 0; ix < 5; ix++) for (let iy = 0; iy < 6; iy++) for (let iz = 0; iz < 10; iz++) { NCAR.slots.push({ x: 0.06 + ix * 0.11, y: 0.3 + iy * 0.105, z: -0.72 + iz * 0.16, c: n % 5, i: Math.floor(n / 5), r: hash(n) }); n++; } }
    // hero prop 2: Rex's Tank — one seamless block of steel with rivets
    TANK.g = K.group(sc); { const st = K.paint('#5a6270', { rough: 0.25, metal: 0.7 }), dk = K.paint('#1a1a1a', { rough: 0.6 }), ch = K.chrome();
      K.rbox(3.6, 1.1, 1.9, 0.08, st, 0, 0.95, 0, TANK.g); K.rbox(1.6, 0.6, 1.7, 0.06, st, -0.6, 1.8, 0, TANK.g); const sl = K.rbox(0.05, 0.12, 1.2, 0.02, K.glass({ color: '#9ab0c8', opacity: 0.6 }), 0.21, 1.85, 0, TANK.g); void sl;
      for (let k = 0; k < 14; k++) for (const z of [-0.96, 0.96]) K.sphere(0.03, ch, -1.6 + k * 0.25, 1.35, z, TANK.g);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.25), S.textMat('THE TANK', { bg: '#1a1a1a', fg: '#e8e8ec', w: 300, h: 75, border: false })); pl.position.set(0, 1.0, 0.96); TANK.g.add(pl); const p2 = pl.clone(); p2.position.z = -0.96; p2.rotation.y = Math.PI; TANK.g.add(p2);
      TANK.wheels = []; for (const x of [1.15, -1.15]) for (const z of [-0.95, 0.95]) { const w = K.group(TANK.g); w.position.set(x, 0.38, z); const t = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.12, 10, 22), dk); w.add(t); TANK.wheels.push(w); }
      TANK.g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); }
    TANK.solid = [...TANK.g.children]; TANK.ghost = K.holoBox(3.6, 1.6, 1.9, 0, 1.2, 0, TANK.g);
    // trophies on the Tank's roof (one per won test)
    for (let k = 0; k < 3; k++) { const t = K.group(TANK.g); t.position.set(-1.0 + k * 0.4, 2.1, 0); K.cyl(0.06, 0.09, 0.08, K.gold(), 0, 0, 0, t, 12); K.cyl(0.02, 0.02, 0.12, K.gold(), 0, 0.08, 0, t, 8); const cup = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), K.gold({ rough: 0.15 })); cup.rotation.x = Math.PI; cup.position.y = 0.3; t.add(cup); TROPHY.push(t); }
    // eggs: a carton in each car, a free egg for the drop, omelette splats
    const eggM = K.paint('#fbf4e6', { rough: 0.35 }), yolk = K.paint('#f2b020', { rough: 0.2 }), white = K.paint('#fdfcf6', { rough: 0.2 });
    const carton = (parent, x, y, z) => { const g = K.group(parent); g.position.set(x, y, z); K.rbox(0.5, 0.1, 0.3, 0.02, K.paint('#c8b8a0', { rough: 0.8 }), 0, 0, 0, g); const eggs = []; for (let k = 0; k < 6; k++) { const e = K.sphere(0.055, eggM, -0.16 + (k % 3) * 0.16, 0.09, k < 3 ? -0.07 : 0.07, g); e.scale.y = 1.3; eggs.push(e); } const belt = K.rbox(0.55, 0.02, 0.06, 0.01, K.paint('#c0392b'), 0, 0.16, 0, g); g.belt = belt; g.eggs = eggs; return g; };
    EGGS.n = carton(NCAR.g, -0.4, 0.95, 0.35); EGGS.t = carton(TANK.g, -0.5, 1.55, 0.4); EGGS.held = carton(sc, 0, 0, 0); EGGS.held.belt.visible = false;
    EGGS.splat = []; for (let k = 0; k < 6; k++) { const s2 = K.group(TANK.g); s2.position.set(-0.2 + (k % 3) * 0.12, 1.2 + Math.floor(k / 3) * 0.25, 0.2 + (k % 2) * 0.3); const wht = K.sphere(0.12, white, 0, 0, 0, s2); wht.scale.set(0.12, 1, 1); K.sphere(0.05, yolk, -0.02, 0, 0, s2).scale.set(0.2, 1, 1); EGGS.splat.push(s2); }
    DROP.egg = K.sphere(0.06, eggM, 0, 0, 0, sc); DROP.egg.scale.y = 1.3; DROP.splat = K.group(sc); { const w2 = K.sphere(0.2, white, 0, 0, 0, DROP.splat); w2.scale.set(1, 0.05, 1); K.sphere(0.07, yolk, 0, 0.01, 0, DROP.splat).scale.set(1, 0.4, 1); }
    // the glue gun
    GLUE = K.group(sc); { K.rbox(0.22, 0.08, 0.06, 0.02, K.paint('#f2c230', { rough: 0.3 }), 0, 0, 0, GLUE); K.rbox(0.05, 0.14, 0.05, 0.02, K.paint('#f2c230', { rough: 0.3 }), -0.06, -0.08, 0, GLUE); K.cyl(0.01, 0.01, 0.08, K.chrome(), 0.13, 0, 0, GLUE, 6).rotation.z = Math.PI / 2; }
    // x-ray: ghost car outlines with motion traces (stiff vs soft)
    XR.g = K.group(sc); XR.g.position.set(AX + 4, 1.4, -6.5); XR.stiff = K.holoBox(2.0, 0.9, 0.9, -1.4, 0.4, 0, XR.g); XR.soft = K.holoBox(2.0, 0.9, 0.9, 1.4, 0.4, 0, XR.g);
    XR.eA = K.sphere(0.09, eggM, -1.6, 0.4, 0, XR.g); XR.eA.scale.y = 1.3; XR.eB = K.sphere(0.09, eggM, 1.2, 0.4, 0, XR.g); XR.eB.scale.y = 1.3; XR.noseB = K.holoBox(0.5, 0.6, 0.8, 2.6, 0.3, 0, XR.g);
    XR.tA = K.trace([[AX + 4 - 2.4, 1.85, -6.5], [AX + 4 - 0.3, 1.85, -6.5]], { color: '#ff4a3a', r: 0.03 }); XR.tB = K.trace([[AX + 4 + 0.4, 1.85, -6.5], [AX + 4 + 1.7, 1.85, -6.5], [AX + 4 + 2.3, 1.85, -6.5]], { color: '#5aff8a', r: 0.03 });
    // lamps for the arena at night (Bertha groans) — and a moon
    K.lamp(WALLX - 2, 4.5, -3, { color: '#c8d8ff', intensity: 10, distance: 14, glowS: 0.01, glowA: 0 });
    K.lamp(AX - 6, 3.0, -4.6, { color: '#ffd090', intensity: 6, distance: 8, glowS: 0.4 });
    // ================= cast =================
    NORA = K.stick({ jacket: '#2a62c8', pants: '#3a2a1e', apron: '#e8742a', hat: 'cap', cap: '#c0392b', hairStyle: 'ponytail', hair: '#5a3420', glasses: true, pockets: true, belt: '#3a2418' }, { key: 'nora' });
    BARB = K.stick({ jacket: '#5a2a6a', pants: '#2a2a30', hairStyle: 'curly', hair: '#c8c4c0', glasses: '#c8a030', tie: '#f2c230', vest: '#2a2a3a', build: 'stout', collar: '#ffffff' }, { key: 'barb' });
    REX = K.stick({ jacket: '#1a1a1e', pants: '#2a2a30', hairStyle: 'spiky', hair: '#e8c060', glasses: '#1a1a1a', moustache: '#e8c060', scarf: '#c0392b', belt: '#c8a030', collar: '#ffffff' }, { key: 'rex' });
    HEN = K.animal('chicken', { name: 'pancake', scale: 1.2, color: '#e8a060' });
    { const hat = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 6, 14), K.paint('#2a62c8')); hat.rotation.x = Math.PI / 2; hat.position.set(0, 0.13, 0); HEN.head.add(hat); }
    for (let k = 0; k < 12; k++) CROWD.push(K.stick({ jacket: ['#c0392b', '#2a62c8', '#f2c230', '#3a8a4a', '#7a4a9a', '#e8742a'][k % 6], pants: ['#2a3048', '#3a2a1e'][k % 2], hat: ['cap', 'beanie', null, 'cowboy'][k % 4] || undefined, cap: '#2a62c8', hatColor: ['#c0392b', '#f2c230', '#2a7a4a'][k % 3], hairStyle: ['short', 'bun', 'curly', 'ponytail'][k % 4], hair: ['#3a2a1e', '#8a5a34', '#1a1a1a'][k % 3], scarf: k % 2 ? '#f2c230' : undefined, glasses: k % 3 === 0, collar: '#ffffff' }, { key: 'cr' + k }));
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    // which set: A = garage (night) for hook, Barb's look, the glue, the egg drop; B = arena otherwise
    const atA = f < 106 || (f >= 205 && f < 391) || (f >= 919 && f < 1125);
    const nightB = f >= 1125 && f < 1226;
    // ---------- Nora's car: in the garage (nose to camera) or on the track ----------
    let nx = 0, nz = 0.0, nyaw = -Math.PI / 2;
    if (!atA) { nyaw = 0; nz = TRZ + (f >= 1226 ? 0 : -1.6); nx = AX - 12; if (f >= 494 && f < 673) { nx = AX - 4.0 - 2.6; nz = -2.6 + 0.0; } if (f >= 1628) { const u = sm(F.NHIT - 22, F.NIMP, f); nx = lerp(AX - 12, WALLX - 1.75, u * u); nz = TRZ; if (f >= F.NIMP) nx = WALLX - 1.75 + 0.36 * sm(F.NIMP, F.ACCORD + 4, f); } }
    NCAR.g.position.set(nx, 0, nz); NCAR.g.rotation.y = nyaw; NCAR.g.visible = !(f >= 1397 && f < 1628) || true;
    // cans: grow in while gluing (hook + L3), squash on the hammer, fold on the crash
    const nCans = atA ? Math.floor(lerp(f < 106 ? 120 : 210, 300, f < 106 ? sm(0, 100, f) : sm(F.GLUED3 - 6, 385, f))) : 300;
    const hamC = f >= F.NCRUMP - 2 && f < 673 ? e3((f - F.NCRUMP + 2) / 6) * 0.25 : 0;
    const crash = f >= F.NIMP ? sm(F.NIMP, F.ACCORD + 4, f) : 0;
    const comp = 1 - Math.max(hamC, 0.62 * crash);
    const MM = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), SC = new THREE.Vector3();
    const counts = [0, 0, 0, 0, 0];
    NCAR.slots.forEach((s, n) => { if (n >= nCans) return; const tilt = (1 - comp) * (s.r - 0.5) * 2.2; E.set(tilt, (s.r - 0.3) * 0.5, Math.PI / 2 + tilt * 0.6); Q.setFromEuler(E); P.set(s.x * comp, s.y + (1 - comp) * (s.r - 0.5) * 0.08, s.z * (1 + (1 - comp) * 0.12)); SC.set(1, 1 - (1 - comp) * 0.5, 1); MM.compose(P, Q, SC); NCAR.cans[s.c].setMatrixAt(counts[s.c]++, MM); });
    NCAR.cans.forEach((im, c) => { im.count = counts[c]; im.instanceMatrix.needsUpdate = true; });
    NCAR.g.wheels.forEach((w) => { w.rotation.z = -nx * 1.5; });
    // ---------- the Tank ----------
    let tx = AX - 12, tz = TRZ + 1.9;
    if (f >= 494 && f < 673) { tx = AX - 4 + 2.4; tz = -2.6; }
    if (f >= 1226) { const u = sm(F.TANKHIT - 22, F.TANKIMP, f); tx = lerp(AX - 12, WALLX - 1.8, u * u); tz = TRZ; if (f >= F.TANKIMP) tx = WALLX - 1.8 - 0.6 * e3((f - F.TANKIMP) / 10) + 0.0; if (f >= 1467) { tx = WALLX - 7; tz = TRZ + 4.6; } }
    TANK.g.position.set(tx, 0, tz); TANK.g.visible = !atA && !(f >= 1467 && f < 1628 && false); TANK.wheels.forEach((w) => { w.rotation.z = -tx * 1.3; });
    { const g1 = f >= 1397 && f < 1461, g2 = (f >= 1799 && f < 1850) || (f >= 838 && f < 919); TANK.solid.forEach((o) => { o.visible = !g1; }); TANK.ghost.visible = g1; NCAR.g.body.visible = !g2; NCAR.g.wheels.forEach((w) => { w.visible = !g2; }); NCAR.ghost.visible = g2; }
    TROPHY.forEach((t, k) => { const fw = [F.BOUNCE, F.PUSH, F.STARING][k]; t.scale.setScalar(f >= fw ? Math.max(0.01, e3((f - fw) / 6)) : 0.01); });
    // eggs: buckled on "buckled"; the Tank's become omelette on impact; Nora's stay perfect
    EGGS.n.visible = f >= F.BUCKLED; EGGS.t.visible = f >= F.BUCKLED; EGGS.n.belt.scale.x = f >= F.BUCKLED + 6 ? 1 : 0.01; EGGS.t.belt.scale.x = f >= F.BUCKLED + 12 ? 1 : 0.01;
    const om = f >= F.TANKIMP; EGGS.t.eggs.forEach((e) => { e.visible = !om; }); EGGS.splat.forEach((s2, k) => { s2.visible = om && f >= F.TANKIMP + k; s2.scale.setScalar(om ? Math.max(0.01, e3((f - F.TANKIMP - k) / 5)) : 0.01); });
    EGGS.held.visible = f >= 765 && f < F.BUCKLED; if (EGGS.held.visible) { const hp = HEN.root.position; EGGS.held.position.set(hp.x - 0.5, 0.02, hp.z + 0.2); }
    // the egg drop in the garage
    { const fl = F.FLOOR - 8, pl = F.PILLOW - 6; DROP.egg.visible = f >= F.DROPPED - 6 && f < F.BOUNCED + 30 && !(f >= F.SPLAT - 2 && f < pl - 8); DROP.splat.visible = f >= F.SPLAT - 2 && f < 1125; DROP.splat.position.set(-1.6, 0.01, 2.4); DROP.splat.scale.setScalar(Math.max(0.01, e3((f - F.SPLAT + 2) / 5)));
      if (f < pl - 8) { const u = clamp((f - fl) / 8, 0, 1); DROP.egg.position.set(-1.6, lerp(1.4, 0.07, u * u), 2.4); }
      else { const t = (f - pl) / 30; const y = t < 0 ? lerp(1.4, 0.3, clamp((f - pl + 8) / 8, 0, 1) ** 2) : 0.3 + Math.abs(Math.sin(t * Math.PI * 2)) * 0.5 * Math.exp(-t * 2); DROP.egg.position.set(-2.9, y, 2.4); }
      DROP.pillow.scale.y = f >= pl && f < pl + 6 ? 0.7 : 1; DROP.pillow.visible = f >= 919 && f < 1125; }
    // Bertha's mouth groans; she flinches on impacts
    BERTHA.mouth.scale.y = nightB ? 1 + 0.8 * Math.abs(Math.sin(f * 0.15)) : 1; BERTHA.g.position.x = WALLX + (f >= F.TANKIMP && f < F.TANKIMP + 8 ? 0.06 * Math.sin(f * 3) : 0);
    // the hammer: hits the Tank on "dent", Nora's on "crumpled"
    { const h1 = F.DENT - 3, h2 = F.NCRUMP - 3; let a = -0.9; if (f >= 494 && f < 673) { const sw = (q) => (f >= q - 8 && f < q ? -0.9 + 1.0 * ((f - q + 8) / 8) ** 2 : f >= q && f < q + 18 ? 0.1 - 1.0 * e3((f - q) / 18) : null); a = sw(h1) ?? sw(h2) ?? -0.9; HAMMER.rotation.y = f < h1 + 20 ? -Math.PI / 2 : Math.PI / 2; } HAMMER.arm.rotation.x = a; HAMMER.visible = !atA && f < 1226; }
    // glue gun in Nora's hand while gluing
    GLUE.visible = atA && (f < 106 || (f >= F.GLUED3 - 6 && f < 391)); if (GLUE.visible) { const hp = NORA.hands.R.getWorldPosition(new THREE.Vector3()); GLUE.position.set(hp.x, hp.y, hp.z); GLUE.rotation.y = Math.PI / 2; }
    // x-ray (stiff vs soft): eggs keep going / ease to a stop
    const xr = f >= 1461 && f < 1628; XR.g.visible = xr; XR.tA.show(xr ? sm(F.STIFF, F.BLINK + 4, f) : 0); XR.tB.show(xr ? sm(F.SOFT, F.SLOWLY + 14, f) : 0);
    if (xr) { XR.eA.position.x = -1.6 + (f >= F.BLINK ? 0.9 * e3((f - F.BLINK) / 5) : 0); XR.eA.scale.set(f >= F.BLINK + 5 ? 1.6 : 1, f >= F.BLINK + 5 ? 0.3 : 1.3, f >= F.BLINK + 5 ? 1.6 : 1); XR.eB.position.x = 1.2 + 0.25 * sm(F.SOFT, F.PILLOW18, f); XR.noseB.scale.x = 1 - 0.5 * sm(F.SOFT, F.PILLOW18, f); }
    // ---------- characters ----------
    // Nora
    let ox = 0.9, oz = 1.9, oyaw = -2.16, oy = 0; const nk = [[0, 'reach', { expr: 'deadpan', R: [0.7, -0.1, 'fist'] }], [F.BARB - 4, 'reach', { expr: 'deadpan', R: [0.7, -0.1, 'fist'] }], [F.RECYC + 4, 'idle', { expr: 'deadpan' }], [F.NOTHING - 4, 'idle', { expr: 'deadpan' }], [F.GLUED3 - 3, 'reach', { expr: 'smile', R: [0.7, -0.1, 'fist'] }],
      [391, 'idle', { expr: 'deadpan' }], [F.NCRUMP, 'shrug', { expr: 'deadpan' }], [F.CHANT, 'idle', { expr: 'sad' }], [F.STARING - 2, 'idle', { expr: 'deadpan' }], [F.STARING + 20, 'idle', { expr: 'sleepy' }], [F.PANCAKE, 'idle', { expr: 'smile' }],
      [954, 'hold', { expr: 'deadpan', R: [0.6, -0.4, 'fist'] }], [F.DROPPED - 2, 'reach', { expr: 'deadpan', R: [0.6, 0.1, 'open'] }], [F.SPLAT, 'shrug', { expr: 'deadpan' }], [F.PILLOW - 6, 'reach', { expr: 'deadpan', R: [0.6, 0.1, 'open'] }], [F.BOUNCED, 'point', { expr: 'grin' }], [F.EYES, 'idle', { expr: 'deadpan' }],
      [1226, 'idle', { expr: 'deadpan' }], [F.LAUGHED, 'idle', { expr: 'stern' }], [F.NHIT - 4, 'sit', { expr: 'stern' }], [F.ACCORD, 'sit', { expr: 'shock' }], [F.CRACK, 'sit', { expr: 'grin' }], [F.THANK, 'sit', { expr: 'laugh' }]];
    if (f >= 205 && f < 340) { ox = 0.9; oz = 1.9; oyaw = 0.63; }
    else if (!atA) { ox = AX - 12 + 0.3; oz = TRZ - 3.2 + (f >= 1226 ? 0 : -1.6) + 0; oyaw = 0.2; if (f >= 494 && f < 673) { ox = AX - 9.5; oz = -4.6; oyaw = 0.6; } if (f >= 673 && f < 765) { ox = AX - 9; oz = -3.6; oyaw = 0.9; } }
    else if (f >= 919 && f < 1125) { ox = -2.2; oz = 2.1; oyaw = 0.2; }
    const inCar = f >= F.NHIT - 10 && f < TOTAL; if (inCar) { ox = NCAR.g.position.x - 0.5; oz = NCAR.g.position.z - 0.32; oy = 0.2; oyaw = Math.PI / 2; }
    { const A2 = T.act(f, nk, { seed: 3, blink: blink(3) }); if (inCar) A2.opts.mode = 'sit'; NORA.set(A2, { x: ox, z: oz, y: oy, yaw: oyaw, seat: 0.5 }); }
    // Barb (garage door, then the judges' table)
    let bx = 2.8, bz = 4.2, byaw = -2.6; if (!atA) { bx = AX - 6; bz = -5.9; byaw = 0.2; if (f >= 673 && f < 765) { bx = AX - 7.6; bz = -3.4; byaw = -1.2; } }
    BARB.set(T.act(f, [[0, 'cross', { expr: 'stern' }], [F.BARB - 2, 'hips', { expr: 'stern' }], [F.RECYC - 3, 'point', { expr: 'yell', talk: true }], [F.RECYC + 20, 'cross', { expr: 'gloat' }], [F.REX, 'clap', { expr: 'grin' }], [F.STARING - 2, 'cross', { expr: 'stern' }],
      [F.EYES - 3, 'facepalm', { expr: 'deadpan' }], [F.BREAKFAST - 3, 'shrug', { expr: 'smug', talk: true }], [1226, 'cross', { expr: 'stern' }], [F.SCRATCH, 'clap', { expr: 'grin' }], [F.OMELETTE, 'shock', { expr: 'shock' }], [F.ACCORD, 'shock', { expr: 'shock' }], [F.CRACK, 'facepalm', { expr: 'pained' }]], { seed: 5, blink: blink(5) }), { x: bx, z: bz, y: 0, yaw: byaw });
    BARB.root.visible = (f >= 205 && f < 286) || (f >= 1053 && f < 1125) || (!atA && f >= 391);
    if (f >= 1053 && f < 1125) { BARB.root.position.set(1.6, 0, 4.4); BARB.root.rotation.y = -2.4; }
    // Rex
    let rx = tx + 0.6, rz = tz - 1.7, ryaw = 0.3; if (f >= 1226) { rx = AX - 9; rz = TRZ - 4.6; ryaw = 0.6; } if (f >= 673 && f < 765) { rx = AX - 7.6 + 1.3; rz = -3.4; ryaw = 1.9; } if (f >= 765 && f < 954) { rx = AX - 15; rz = 4.6; ryaw = 2.6; } if (nightB) { rx = WALLX - 6; rz = TRZ + 2.6; ryaw = Math.PI / 2; }
    REX.set(T.act(f, [[0, 'hips', { expr: 'smug' }], [F.TANK, 'cheer', { expr: 'gloat' }], [F.DENT, 'celebrate', { expr: 'laugh' }], [F.NCRUMP + 4, 'point', { expr: 'laugh' }], [F.BOUNCE, 'cheer', { expr: 'gloat' }], [F.STARING - 2, 'hips', { expr: 'stern' }],
      [1125, 'push', { expr: 'smug' }], [1226, 'hips', { expr: 'gloat' }], [F.SCRATCH, 'celebrate', { expr: 'laugh' }], [F.OMELETTE, 'shock', { expr: 'shock' }], [F.ACCORD, 'facepalm', { expr: 'pained', sweat: true }]], { seed: 7, blink: blink(7) }), { x: rx, z: rz, y: 0, yaw: ryaw });
    REX.root.visible = !atA && f >= 391;
    // Pancake the hen
    { let x = AX - 11, z = TRZ - 3.4, yaw = 0.5, mode = 'stand', expr = 'happy', y = 0, vis = !atA && f >= 765;
      if (f >= F.BUCKLED - 6 && f < 954) { x = nx - 0.4; z = nz + 1.2; mode = 'walk'; }
      if (f >= 1226) { x = NCAR.g.position.x - 0.45; z = NCAR.g.position.z + 0.35; y = 0.95; yaw = Math.PI / 2; mode = f >= F.CRACK ? 'jump' : 'sit'; expr = f >= F.ACCORD - 6 && f < F.CRACK ? 'shock' : 'happy'; vis = true; if (f >= TOTAL - 20) { const u = sm(TOTAL - 20, TOTAL - 4, f); x = lerp(x, NCAR.g.position.x + 0.9, u); y = 0.95 + 0.6 * Math.sin(Math.PI * u) - 0.3 * u; } }
      if (atA && f >= 954 && f < 1125) { vis = false; }
      HEN.set(f, { mode, x, z, y, yaw, expr, visible: vis, flap: mode === 'jump' }); }
    // crowd in the bleachers
    CROWD.forEach((r, k) => { const row = k % 3, x = AX - 12 + (k / 12) * 24 + hash(k) * 0.6, z = 6.5 + row * 0.8, y = 0.45 + row * 0.45;
      const ck = [[0, 'cheer', { expr: 'laugh' }], [F.DENT, 'clap', { expr: 'grin' }], [F.NCRUMP, 'point', { expr: 'laugh' }], [F.CHANT, 'cheer', { expr: 'laugh', talk: true }], [F.STARING, 'idle', { expr: 'confused' }], [1226, 'cheer', { expr: 'excited' }], [F.SCRATCH, 'clap', { expr: 'grin' }], [F.OMELETTE, 'shock', { expr: 'shock' }], [F.LAUGHED, 'point', { expr: 'laugh', talk: true }], [F.ACCORD, 'shock', { expr: 'shock' }], [F.CRACK, 'celebrate', { expr: 'laugh' }]];
      const A3 = T.act(f + k * 3, ck, { seed: 30 + k, blink: blink(30 + k) }); A3.opts.mode = 'sit'; r.set(A3, { x, z, y, yaw: Math.PI, seat: 0.45 }); r.root.visible = !atA && !nightB; });
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (fs, amp = 0.04) => { let d = [0, 0]; for (const q of fs) { const v = K.shake(f, q, amp, 7); d = [d[0] + v[0], d[1] + v[1]]; } return [d[0], d[1], 0]; };
    const B2 = (x, z, h = 1.95, y0 = 0) => [[x, y0, z], [x, y0 + h, z]];
    const NC = () => { const p = NCAR.g.position; return [[p.x - 1.5, 0, p.z], [p.x + 1.6, 1.5, p.z]]; }, TC = () => { const p = TANK.g.position; return [[p.x - 1.8, 0, p.z], [p.x + 1.8, 2.2, p.z]]; };
    if (sh(0, 52)) {             // 1. hook: Nora glue-guns soda cans onto the nose of her car (full, garage)
      cam = K.fit([[-0.8, 0, -1.6], [0.8, 1.5, 1.6], ...B2(0.9, 1.9)], { yaw: lerp(112, 120, u), pitch: 10, fov: 42, margin: 1.15, maxDist: 6.5 });
    } else if (sh(52, 106)) {    // 2. glide round the can nose (medium on the cans)
      cam = { pos: [lerp(2.4, 0.9, e3(u)), 1.1, lerp(2.4, 3.2, e3(u))], look: [0, 0.6, 1.3], fov: 40 }; dof = { focus: 2.2, cinf: 12 };
    } else if (sh(106, 160)) {   // 3. the arena: the crash test that decides the town's car (high wide, crane)
      cam = K.fit([[AX - 16, 0, -3], [WALLX + 1.4, 4, 0], [AX, 4.6, 9.5]], { yaw: lerp(-70, -80, e3(u)), pitch: lerp(30, 22, u), fov: 46, margin: 1.02, maxDist: 30 });
    } else if (sh(160, 205)) {   // 4. Big Bertha waits at the end of the track (full, low)
      cam = K.fit([[WALLX, 0, -4.5], [WALLX, 4.2, 4.5]], { yaw: lerp(-160, -170, u), pitch: 4, fov: 42, margin: 1.15, maxDist: 13 });
    } else if (sh(205, 252)) {   // 5. Barb at the garage door takes one look (full)
      cam = K.fit([...B2(2.8, 4.2), [0, 1.2, 1.6], ...B2(1.2, 1.6)], { yaw: lerp(-150, -140, u), pitch: 8, fov: 42, margin: 1.2, maxDist: 6 });
    } else if (sh(252, 286)) {   // 6. "That's a recycling bin!" (reaction close on Barb, punch)
      const hp = BARB.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x - 1.6, hp.y - 0.05, hp.z - 1.0], look: [hp.x, hp.y - 0.35, hp.z], fov: 42 * K.punch(f, F.RECYC, 0.1, 6) }; dof = { focus: 1.9, cinf: 11 };
    } else if (sh(286, 340)) {   // 7. the youngest builder says nothing (close on Nora, deadpan)
      const hp = NORA.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + 0.9, hp.y + 0.05, hp.z + 1.6 - 0.15 * u], look: [hp.x, hp.y - 0.4, hp.z], fov: 42 }; dof = { focus: 1.9, cinf: 11 };
    } else if (sh(340, 391)) {   // 8. so she glues more cans (wide garage, cans grow)
      cam = K.fit([[-4, 0, -4], [3, 2, 3], ...B2(1.2, 1.6)], { yaw: lerp(50, 40, u), pitch: 14, fov: 44, margin: 1.02, maxDist: 7 });
    } else if (sh(391, 445)) {   // 9. Rex rolls out the Tank (full, low, tracking)
      cam = K.fit([...TC(), ...B2(TANK.g.position.x + 0.6, TANK.g.position.z - 1.7)], { yaw: lerp(-60, -70, u), pitch: 5, fov: 42, margin: 1.2, maxDist: 9 });
    } else if (sh(445, 494)) {   // 10. one solid block of steel (insert glide along the rivets)
      const p = TANK.g.position; cam = { pos: [p.x + lerp(2.6, -0.4, e3(u)), 1.9, p.z + 3.8], look: [p.x + lerp(0.8, -0.8, e3(u)), 1.2, p.z], fov: 42 }; dof = { focus: 4.4, cinf: 10 };
    } else if (sh(494, 556)) {   // 11. hammer test: CLANG on the Tank, no dent (wide)
      cam = ofs(K.fit([...TC(), ...NC(), [AX - 4, 3.6, -2.6]], { yaw: lerp(-95, -88, u), pitch: 10, fov: 44, margin: 1.1, maxDist: 12 }), shk([F.DENT], 0.04));
    } else if (sh(556, 621)) {   // 12. Nora's nose crumples like a juice box (medium on the cans, punch)
      const p = NCAR.g.position; cam = ofs({ pos: [p.x + 2.2, 1.4, p.z - 2.6], look: [p.x + 1.2, 0.6, p.z], fov: 40 * K.punch(f, F.NCRUMP, 0.12, 6) }, shk([F.NCRUMP], 0.03)); dof = { focus: 2.9, cinf: 12 };
    } else if (sh(621, 673)) {   // 13. the crowd chants "Soda Can Nora!" (bleachers, wide)
      cam = K.fit([[AX - 8, 0.4, 6.5], [AX + 8, 2.5, 8.1]], { yaw: lerp(-95, -85, u), pitch: 22, fov: 44, margin: 1.05, maxDist: 12 });
    } else if (sh(673, 716)) {   // 14. Rex wins the bounce test and the push test (trophies grow on the Tank)
      cam = K.fit([...TC(), [TANK.g.position.x, 2.6, TANK.g.position.z]], { yaw: lerp(-80, -72, u), pitch: 12, fov: 42, margin: 1.2, maxDist: 8 });
    } else if (sh(716, 765)) {   // 15. ...and a staring contest (Rex vs Barb, two-shot)
      cam = K.fit([...B2(AX - 7.6, -3.4), ...B2(AX - 6.3, -3.4)], { yaw: lerp(-100, -94, u), pitch: 6, fov: 40, margin: 1.35, maxDist: 6 });
    } else if (sh(765, 841)) {   // 16. Pancake the hen with her twelve eggs (low, full)
      cam = K.fit([[AX - 11.8, 0, TRZ - 3.2], [AX - 10.2, 0.9, TRZ - 3.6], ...B2(ox, oz)], { yaw: lerp(-70, -60, u), pitch: 6, fov: 40, margin: 1.3, maxDist: 6 });
    } else if (sh(841, 919)) {   // 17. she buckles six into each car (insert on the carton + seat belt, then pull out)
      const p = NCAR.g.position; cam = { pos: [p.x - 0.4 + lerp(0.3, 1.6, e3(u)), lerp(2.0, 2.6, u), p.z + lerp(2.2, 4.2, e3(u))], look: [p.x - 0.4, 1.0, p.z + 0.35], fov: 40 }; dof = { focus: 2.5, cinf: 10 };
    } else if (sh(919, 960)) {   // 18. then something weird happened (whip into the garage, mist)
      cam = { pos: [lerp(-4.2, -1.2, e3(u)), 1.7, 5.4], look: [-2.2, 1.0, 2.1], fov: 42 }; cam.mb = 1;
    } else if (sh(960, 1006)) {  // 19. an egg on the floor: splat (full, low)
      cam = K.fit([...B2(-2.2, 2.1), [-1.6, 0, 2.4], [-2.9, 0, 2.4]], { yaw: lerp(70, 64, u), pitch: 5, fov: 40, margin: 1.3, maxDist: 5 });
    } else if (sh(1006, 1053)) { // 20. then on a pillow: it bounces (insert, low)
      cam = { pos: [-2.9 + 0.7, 0.55, 2.4 + 1.3 - 0.15 * u], look: [-2.9, 0.4, 2.4], fov: 40 }; dof = { focus: 1.5, cinf: 16 };
    } else if (sh(1053, 1125)) { // 21. Barb rolls her eyes: "She's making breakfast." (two-shot)
      cam = K.fit([...B2(1.6, 4.4), ...B2(-2.2, 2.1), [-2.9, 0, 2.4]], { yaw: lerp(110, 100, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 7 });
    } else if (sh(1125, 1226)) { // 22. meanwhile: Big Bertha groans like a hungry giant at night (slow push, Rex polishing)
      cam = K.fit([[WALLX, 0, -4], [WALLX, 4.2, 4], ...B2(WALLX - 6, TRZ + 2.6)], { yaw: lerp(-150, -160, u), pitch: 6, fov: 44 * K.push(u, 0.08), margin: 1.08, maxDist: 14 });
    } else if (sh(1226, 1320)) { // 23. Saturday: the fastest crash test Bumpton has ever seen (packed bleachers, crane)
      cam = K.fit([[AX - 14, 0, -3], [WALLX + 1, 4, 3], [AX, 3, 8]], { yaw: lerp(-80, -95, u), pitch: lerp(24, 32, e3(u)), fov: 50, margin: 1.02, maxDist: 15 });
    } else if (sh(1320, 1360)) { // 24. the Tank roars down the track (tracking alongside, fast)
      const p = TANK.g.position; cam = K.fit([[p.x - 2, 0, p.z], [p.x + 3.5, 2.4, p.z]], { yaw: -115, pitch: 8, fov: 44, margin: 1.2, maxDist: 9 }); cam.mb = 1;
    } else if (sh(1360, 1397)) { // 25. it hits Bertha: not one scratch (hard cut, shake)
      cam = ofs(K.fit([...TC(), [WALLX, 4, -2], [WALLX, 0, 2]], { yaw: lerp(-120, -112, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 10 }), shk([F.TANKIMP], 0.06));
    } else if (sh(1397, 1461)) { // 26. but inside? six eggs, one omelette (through the window)
      const p = TANK.g.position; cam = { pos: [p.x + 0.6, 2.5, p.z + 3.0 - 0.3 * u], look: [p.x - 0.4, 1.4, p.z + 0.3], fov: 40 * K.punch(f, F.OMELETTE, 0.1, 6) }; dof = { focus: 3.0, cinf: 10 };
    } else if (sh(1461, 1628)) { // 27. x-ray: stiff car stops in a blink, the egg keeps going; soft nose stops slowly (slow orbit)
      const g = XR.g.position, a = lerp(-0.2, 0.2, u); cam = { pos: [g.x + Math.sin(a) * 7.5, g.y + 0.9, g.z - Math.cos(a) * 7.5], look: [g.x, g.y + 0.2, g.z], fov: 42 }; dof = { focus: 7.5, cinf: 7 };
    } else if (sh(1628, 1688)) { // 28. "Soda Can Nora!" laughs the crowd — Nora at the start line with Pancake (full)
      cam = K.fit([...NC(), [NCAR.g.position.x, 2.2, NCAR.g.position.z], [AX - 8, 2, 7]], { yaw: lerp(-60, -52, u), pitch: 8, fov: 44, margin: 1.12, maxDist: 12 });
    } else if (sh(1688, 1722)) { // 29. she floors it (tracking alongside)
      const p = NCAR.g.position; cam = K.fit([[p.x - 1.6, 0, p.z], [p.x + 3.0, 1.8, p.z]], { yaw: -72, pitch: 8, fov: 44, margin: 1.25, maxDist: 8 }); cam.mb = 1;
    } else if (sh(1722, 1799)) { // 30. three hundred cans fold like an accordion (side, slow push, punch on the hit)
      const p = NCAR.g.position; cam = ofs({ pos: [p.x - 1.8 + 0.3 * u, 1.6, p.z - 5.6 + 0.3 * u], look: [p.x + 0.7, 0.75, p.z], fov: 40 * K.punch(f, F.NIMP, 0.14, 6) }, shk([F.NIMP], 0.06)); dof = { focus: 5.8, cinf: 7 };
    } else if (sh(1799, 1850)) { // 31. Pancake's six eggs? Not a crack (insert through the window)
      const p = NCAR.g.position; cam = { pos: [p.x + 0.4, 2.3, p.z + 2.8 - 0.2 * u], look: [p.x - 0.4, 1.05, p.z + 0.35], fov: 40 }; dof = { focus: 2.8, cinf: 11 };
    } else {                     // 32. wide: the crowd erupts, Pancake hops onto the folded nose (ends on her landing)
      { const p = NCAR.g.position; cam = ofs({ pos: [p.x - 3.6 + 0.3 * u, 2.3, p.z - 3.6 + 0.3 * u], look: [p.x + 0.6, 0.9, p.z], fov: 42 * K.punch(f, TOTAL - 4, 0.12, 6) }, shk([TOTAL - 4], 0.04)); dof = { focus: 5, cinf: 6 }; }
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (f >= F.DENT && f < F.DENT + 10) K.sparks(f, F.DENT, F.DENT + 4, [TANK.g.position.x, 1.55, TANK.g.position.z], { dir: [0, 1, 0], rate: 16, speed: 3 });
    if (f >= F.TANKIMP && f < F.TANKIMP + 14) K.sparks(f, F.TANKIMP, F.TANKIMP + 6, [WALLX - 0.1, 1.0, TRZ], { dir: [-1, 0.6, 0], rate: 20, speed: 4 });
    if (f >= F.TANKIMP && f < F.TANKIMP + 26) K.puff(f, F.TANKIMP, WALLX - 0.6, TRZ, 12, 0.8);
    if (f >= F.NIMP && f < F.NIMP + 26) K.puff(f, F.NIMP, WALLX - 0.6, TRZ, 12, 0.7);
    if (f >= F.NIMP && f < F.NIMP + 12) K.sparks(f, F.NIMP, F.NIMP + 5, [WALLX - 0.2, 0.7, TRZ], { dir: [-1, 0.8, 0], rate: 14, speed: 2.5 });
    if (nightB) K.steam(f, [WALLX - 0.2, 0.3, TRZ], { rate: 3, size: 0.6, rise: 0.2, dark: 0.3, seed: 3 });
    if ((f >= 1300 && f < F.TANKIMP) || (f >= F.NHIT - 20 && f < F.NIMP)) { const p = f < 1500 ? TANK.g.position : NCAR.g.position; K.steam(f, [p.x - 2, 0.3, p.z], { rate: 8, size: 0.5, rise: 0.2, dark: 0.2, seed: 4 }); }
    K.mist(f, 100, 12); K.mist(f, 199, 12); K.mist(f, 385, 12); K.mist(f, 911, 14); K.mist(f, 1119, 12); K.mist(f, 1220, 12);
    // ---------- graphics ----------
    K.badge(f, F.CANS0, '300 SODA CANS', { sx: 0.42, sy: 0.2 }, { icon: 'up', f1: 106 });
    K.badge(f, F.SAT, 'SATURDAY: CRASH TEST', { sx: 0.42, sy: 0.2 }, { icon: 'clock', f1: 205 });
    K.badge(f, F.DENT, 'TANK: NO DENT', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: F.NCRUMP - 2 });
    K.badge(f, F.NCRUMP, 'NORA: CRUMPLED', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: 621 });
    if (f >= 673 && f < 765) K.hud(f, 673, { stages: 3, labels: ['BOUNCE', 'PUSH', 'STARING'], u: f < F.PUSH ? 0.2 : f < F.STARING ? 0.55 : 0.95, f1: 763 });
    K.badge(f, F.SIX9, '6 + 6 EGGS', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: 919 });
    K.badge(f, F.SPLAT, 'FLOOR: SPLAT', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: F.PILLOW - 4 });
    K.badge(f, F.BOUNCED, 'PILLOW: BOUNCE', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: 1053 });
    K.badge(f, F.SIXTY15, '60 MPH', { sx: 0.42, sy: 0.2 }, { icon: 'bolt', f1: 1397 });
    K.badge(f, F.OMELETTE, 'EGGS: OMELETTE', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: 1461 });
    K.badge(f, F.BLINK, 'STIFF = STOPS IN A BLINK', { sx: 0.42, sy: 0.17 }, { icon: 'x', f1: 1628 });
    K.badge(f, F.SLOWLY, 'SOFT NOSE = STOPS SLOWLY', { sx: 0.42, sy: 0.23 }, { icon: 'check', f1: 1628 });
    K.badge(f, F.CRACK, 'EGGS: NOT A CRACK', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'check', f1: TOTAL });
    K.emote(f, F.RECYC, 'anger', BARB, { dur: 24 });
    K.emote(f, F.NCRUMP + 2, 'bang', NORA, { dur: 22 });
    K.emote(f, F.WORLD, 'heart', () => [HEN.root.position.x, HEN.root.position.y + 0.9, HEN.root.position.z], { dur: 28 });
    K.emote(f, F.WEIRD, 'q', BARB, { dur: 24 });
    K.emote(f, F.OMELETTE, 'qbang', REX, { dur: 26 });
    K.emote(f, F.CRACK, 'heart', () => [HEN.root.position.x, HEN.root.position.y + 0.9, HEN.root.position.z], { dur: 34 });
    // ---------- light: warm garage night, sunny arena, moonlit Bertha, bright Saturday, blue x-ray ----------
    let L;
    if (atA) L = K.light('interior', { az: 200, el: 40, hemi: 0.4, sunI: 0.6, sun: '#9ab0ff', exposure: 1.7, sat: 0.85, bloom: 0.55, vig: 0.36, ink: 0.52, cardTint: '#fff0e0', fog: '#1a1210', fogNear: 10, fogFar: 30 });
    else if (xr) L = K.light('night', { az: 120, el: 40, hemi: 1.0, sunI: 1.6, sun: '#9ab0ff', exposure: 1.9, sat: 0.7, ink: 0.5 });
    else if (nightB) L = K.light('night', { az: 200, el: 35, hemi: 1.1, sunI: 1.6, sun: '#a8b8ff', exposure: 2.1, sat: 0.8, ink: 0.55, fog: '#141a26', fogNear: 25, fogFar: 90 });
    else if (f >= 1226) L = K.light('day', { az: 230, el: 40, exposure: 1.0, sat: 1.0, con: 0.45, ink: 0.5, shadowExt: 26 });
    else L = K.light('golden', { az: 230, el: 26, exposure: 0.98, sat: 1.0, con: 0.45, ink: 0.52, shadowExt: 26 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
