// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Pilots Take Off the 'Wrong' Way" — invented story, engine 10: The Weird Choice That Was Right (SCRIPTS.md §000).
// Tilly, the youngest pilot at the Cloudbury air race, points her little yellow biplane straight into a sixty-mile gale.
// Boss Dottie: "You're taking off backwards!" Champion Rex roars off downwind like a cannonball and wins Monday and Tuesday;
// the crowd sings "Wrong-Way Tilly!". Then something weird: kids' kites only climb running at the wind, every duck turns to
// face the gale before lifting off ("Even the ducks are leaving"). On the windiest day Rex eats the whole runway and stays on
// the ground; facing the gale Tilly's wings get sixty miles an hour of air for free — she lifts off in thirty feet like a kite,
// Clementine the goose flying beside her, and Rex hits the pumpkin patch like a bowling ball (ends on the impact).
import { TOTAL, LINES, wf } from './headwind_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, POND, TILLY, REX, DOTTIE, GOOSE, DUCKS = [], KIDS = [], KITES = [], BIPE = {}, MONO = {}, PUMPS = [], SOCK, CROWD, XR = {}, SIGNS = {};
const STRIPZ = 7, RWZ = 0, TX0 = -14, PATCH = -27;
const H = (x, z) => (TER ? TER.h(x, z) : 0);

function buildBiplane(K, S, o) {   // local +x = nose
  const g = K.group(), THREE = K.THREE, body = K.paint(o.color, { rough: 0.25 }), trim = K.paint(o.trim, { rough: 0.3 }), gd = K.gold(), ch = K.chrome();
  K.rbox(3.0, 0.62, 0.7, 0.2, body, 0, 1.15, 0, g); K.rbox(0.9, 0.5, 0.55, 0.15, body, -1.7, 1.25, 0, g);
  K.rbox(3.1, 0.06, 0.72, 0.02, trim, 0, 1.35, 0, g);
  for (const y of [0.85, 2.05]) { K.rbox(1.0, 0.08, 4.6, 0.04, body, 0.45, y, 0, g); K.rbox(1.02, 0.04, 4.62, 0.02, trim, 0.45, y + 0.04, 0, g); }
  for (const z of [-1.9, -0.7, 0.7, 1.9]) K.cyl(0.025, 0.025, 1.2, K.paint('#3a2a1e'), 0.45, 0.88, z, g, 6);
  K.rbox(0.5, 0.06, 1.6, 0.02, body, -2.1, 1.35, 0, g); K.rbox(0.5, 0.6, 0.06, 0.03, trim, -2.1, 1.65, 0, g);
  K.cyl(0.28, 0.3, 0.2, ch, 0, 0, 0, g, 20).rotation.z = Math.PI / 2; g.children[g.children.length - 1].position.set(1.55, 1.15, 0);
  const prop = K.group(g); prop.position.set(1.68, 1.15, 0); for (let k = 0; k < 2; k++) { const b = K.rbox(0.05, 1.3, 0.12, 0.02, K.mat('wood', '#8a5a34'), 0, 0, 0, prop); b.rotation.x = k * Math.PI / 2; } K.sphere(0.09, gd, 0.03, 0, 0, prop);
  const wheels = []; for (const z of [-0.6, 0.6]) { const w = K.group(g); w.position.set(0.6, 0.3, z); const t = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.08, 10, 22), K.paint('#1a1a1a', { rough: 0.7 })); w.add(t); const r = K.cyl(0.15, 0.15, 0.08, gd, 0, -0.04, 0, w, 16); r.rotation.x = Math.PI / 2; r.position.set(0, 0, 0); wheels.push(w); K.cyl(0.03, 0.03, 0.7, K.paint('#3a2a1e'), 0.6, 0.3, z * 0.7, g, 6); }
  K.sphere(0.08, K.paint('#1a1a1a'), -2.4, 0.55, 0, g);
  const num = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.45), S.textMat(o.num, { bg: o.trim, fg: '#fdf6e4', w: 120, h: 90, border: false })); num.position.set(-0.7, 1.15, 0.36); g.add(num); const num2 = num.clone(); num2.position.z = -0.36; num2.rotation.y = Math.PI; g.add(num2);
  K.rbox(0.5, 0.25, 0.75, 0.05, K.paint('#2a1a12'), -0.55, 1.5, 0, g); K.rbox(0.1, 0.25, 0.6, 0.02, new THREE.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.35, roughness: 0.05 }), -0.15, 1.62, 0, g);
  g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  return { g, prop, wheels };
}
function buildMono(K, S, o) {
  const g = K.group(), THREE = K.THREE, body = K.paint(o.color, { rough: 0.15 }), ch = K.chrome(), gd = K.gold();
  const fus = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 3.0, 10, 20), body); fus.rotation.z = Math.PI / 2; fus.position.y = 1.05; g.add(fus);
  K.rbox(1.0, 0.07, 5.4, 0.03, body, 0.2, 0.85, 0, g); K.rbox(0.5, 0.06, 1.6, 0.02, body, -1.8, 1.15, 0, g); K.rbox(0.6, 0.7, 0.06, 0.03, K.paint('#f4efe4', { rough: 0.2 }), -1.8, 1.5, 0, g);
  for (let k = 0; k < 3; k++) K.rbox(1.02, 0.072, 0.12, 0.01, gd, 0.2, 0.86, -2.0 + k * 2.0, g);
  const prop = K.group(g); prop.position.set(2.0, 1.05, 0); for (let k = 0; k < 3; k++) { const b = K.rbox(0.05, 1.2, 0.1, 0.02, ch, 0, 0, 0, prop); b.rotation.x = k * Math.PI * 2 / 3; } K.sphere(0.14, ch, 0.05, 0, 0, prop);
  const wheels = []; for (const z of [-0.7, 0.7]) { const w = K.group(g); w.position.set(0.5, 0.3, z); const t = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.08, 10, 22), K.paint('#1a1a1a')); w.add(t); wheels.push(w); K.cyl(0.03, 0.03, 0.7, ch, 0.5, 0.3, z * 0.8, g, 6); }
  const num = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.4), S.textMat('No.1', { bg: '#f4efe4', fg: o.color, w: 140, h: 80, border: false })); num.position.set(-0.6, 1.05, 0.43); g.add(num);
  K.rbox(0.7, 0.3, 0.6, 0.15, new THREE.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.35, roughness: 0.05 }), 0.0, 1.5, 0, g);
  g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  return { g, prop, wheels };
}

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { POINTED: W(0, 'pointed'), GALE: W(0, 'gale'), RUNWAY: W(1, 'runway'), PUMPKIN: W(1, 'pumpkin'), BACKWARDS: W(2, 'backwards'), YELLED: W(2, 'yelled'), CLEM: W(3, 'clementine'), COVERED: W(3, 'covered'), DREAMED: W(3, 'dreamed'),
      REX: W(4, 'champion'), ROARED: W(4, 'roared'), CANNON: W(4, 'cannonball'), MONDAY: W(5, 'monday'), TUESDAY: W(5, 'tuesday'), SANG: W(5, 'sang'), WEIRD: W(6, 'weird'), KITES: W(6, 'kites'), CLIMB: W(6, 'climb'), RUN: W(6, 'run'),
      DUCK: W(7, 'duck'), TURNS: W(7, 'turns'), LIFTS: W(7, 'lifts'), SEE: W(8, 'see'), LEAVING: W(8, 'leaving'), GROANS: W(9, 'groans'), WHALE: W(9, 'whale'), FINAL: W(10, 'final'), WINDIEST: W(10, 'windiest'),
      ROARS: W(11, 'rex'), EATING: W(11, 'eating'), FASTER: W(11, 'faster'), STILL: W(11, 'still'), FACING: W(12, 'facing'), WINGS: W(12, 'wings'), SIXTY: W(12, 'sixty'), FREE: W(12, 'free'),
      SHE: W(13, 'she'), THIRTY: W(13, 'thirty'), KITE: W(13, 'kite'), FLIES: W(13, 'flies'), HITS: W(14, 'hits'), BOWLING: W(14, 'bowling') };
    // ================= the airfield: rolling terrain, runway, grass strip, pond, hangar, grandstand, pumpkin patch =================
    TER = N.terrain({ w: 180, d: 180, hills: 2.6, colors: ['#5f8a3a', '#4f7a32', '#8a7a44'], keep: [[-40, 30, -12, 26]], seed: 15 });
    N.mountains({ radius: 95, count: 10, h: 26, arc: [Math.PI * 0.85, Math.PI * 2.15], seed: 8 });
    POND = N.water({ x: -4, z: 20, w: 16, d: 8, y: 0.06, waves: 0.18, color: '#5aa8c0', deep: '#1a5a7a' });
    const G = K.group();
    K.slab(-30, 24, 0, 0.03, RWZ - 1.6, RWZ + 1.6, K.mat('rock', '#4a4a50', { detail: 1.0, amt: 0.2 }), G, false);
    for (let x = -28; x < 22; x += 4) K.slab(x, x + 2, 0.03, 0.035, RWZ - 0.08, RWZ + 0.08, K.paint('#f4efe4'), G, false);
    for (let k = 0; k < 8; k++) K.slab(19 + 0, 23, 0.03, 0.036, RWZ - 1.4 + k * 0.38, RWZ - 1.25 + k * 0.38, K.paint('#f4efe4'), G, false);
    K.slab(-22, 6, 0, 0.02, STRIPZ - 1.2, STRIPZ + 1.2, K.mat('dirt', '#8a7a52', { detail: 0.8 }), G, false);
    for (let x = -21; x < 6; x += 3) for (const z of [STRIPZ - 1.3, STRIPZ + 1.3]) { K.cyl(0.05, 0.06, 0.25, K.paint('#f4efe4'), x, 0, z, G, 8); K.sphere(0.05, K.paint('#c0392b'), x, 0.28, z, G); }
    // hangar with a big sign, a fuel pump, a tower, the grandstand with bunting
    { const hg = K.group(G); hg.position.set(8, 0, -11); const rm = K.paint('#b8c0c8', { metal: 0.4, rough: 0.35 }); const roof = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 10, 24, 1, false, 0, Math.PI), rm); roof.rotation.z = Math.PI / 2; roof.rotation.y = Math.PI / 2; roof.position.y = 0; roof.scale.set(1, 1, 0.7); hg.add(roof);
      K.slab(-4.6, 4.6, 0, 3.2, 4.95, 5.05, K.mat('plaster', '#8a3a2a'), hg); K.slab(-2.8, 2.8, 0, 2.8, 5.0, 5.1, K.toon({ color: '#1a1410', plain: true }), hg);
      const s = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.0), S.textMat('CLOUDBURY AIR RACE', { bg: '#1f3a6a', fg: '#ffd870', w: 1024, h: 140 })); s.position.set(0, 3.9, 5.15); hg.add(s);
      for (let k = 0; k < 6; k++) { const c = K.set.car({ kind: 'van', color: ['#c0392b', '#2a6a9a'][k % 2], seed: k }, hg); c.g.visible = false; } }
    { const tw = K.group(G); tw.position.set(-6, 0, -9); K.rbox(1.6, 5, 1.6, 0.05, K.mat('brick', '#a85a3a'), 0, 2.5, 0, tw); K.rbox(2.6, 1.4, 2.6, 0.1, new THREE.MeshStandardMaterial({ color: '#cfe8ff', roughness: 0.05, metalness: 0.2 }), 0, 5.7, 0, tw); K.rbox(3.0, 0.2, 3.0, 0.05, K.paint('#f4efe4'), 0, 6.5, 0, tw);
      const s = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.4), S.textMat('TOWER', { bg: '#f4efe4', fg: '#1f3a6a', w: 280, h: 80 })); s.position.set(0, 4.5, 0.82); tw.add(s); }
    { const gs = K.group(G); gs.position.set(2, 0, -6.5); for (let r = 0; r < 4; r++) K.rbox(10, 0.2, 0.8, 0.04, K.mat('wood', '#a8703a'), 0, 0.3 + r * 0.45, -r * 0.8, gs); K.rbox(10.4, 0.15, 3.6, 0.04, K.paint('#c0392b'), 0, 3.6, -1.2, gs);
      for (let k = 0; k < 14; k++) { const fl = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.35, 3), K.paint(['#c0392b', '#f2c230', '#2a6a9a', '#f4efe4'][k % 4])); fl.rotation.x = Math.PI; fl.position.set(-5 + k * 0.75, 3.3, 0.6); gs.add(fl); } }
    { const p = K.group(G); p.position.set(-10, 0, -4); K.rbox(0.7, 1.4, 0.5, 0.08, K.paint('#c0392b', { rough: 0.3 }), 0, 0.7, 0, p); K.sphere(0.2, K.paint('#f4efe4'), 0, 1.55, 0, p); const t = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.3), S.textMat('FUEL', { bg: '#f4efe4', fg: '#c0392b', w: 100, h: 60, border: false })); t.position.set(0, 1.0, 0.26); p.add(t); }
    // pumpkin patch with a fence and a sign (the planted danger)
    for (let x = -24.5; x <= -23; x += 0.01) void 0;
    for (let z = -5; z <= 5; z += 1.2) { K.cyl(0.05, 0.05, 1.0, K.mat('wood', '#8a5a34'), -24.6, 0, z, G, 6); } K.slab(-24.65, -24.55, 0.6, 0.7, -5, 5, K.mat('wood', '#8a5a34'), G); K.slab(-24.65, -24.55, 0.3, 0.4, -5, 5, K.mat('wood', '#8a5a34'), G);
    { const sg = S.board("MRS. PIKE'S|PUMPKINS", 1.8, 0.8, { frame: '#5a3a22', bg: '#f2a030', fg: '#3a1a10' }); sg.position.set(-24.2, -0.5, 3.4); sg.rotation.y = Math.PI / 2 - 0.3; SIGNS.pike = sg; }
    for (let k = 0; k < 70; k++) { const x = -26 - hash(k) * 9, z = -6 + hash(k + 3) * 12, r = 0.22 + hash(k + 5) * 0.2; const p = K.group(sc); p.position.set(x, r * 0.8, z); const m = K.sphere(r, K.paint(['#e87a1a', '#f08a2a', '#d86a10'][k % 3], { rough: 0.5 }), 0, 0, 0, p, 1.15, 0.85, 1.15); void m; K.cyl(0.02, 0.03, 0.12, K.paint('#3a6a2a'), 0, r * 0.75, 0, p, 6); p.userData = { x, y: r * 0.8, z, r }; PUMPS.push(p); }
    for (let k = 0; k < 40; k++) { const x = -26 - hash(k + 50) * 9, z = -6 + hash(k + 51) * 12; const l = new THREE.Mesh(new THREE.CircleGeometry(0.3, 6), K.toon({ color: '#3a7a2a', kind: 'grime' })); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.03, z); G.add(l); }
    // windsock + flags
    SOCK = K.group(sc); SOCK.position.set(3, 0, 3.6); { K.cyl(0.05, 0.06, 4.2, K.paint('#f4efe4'), 0, 0, 0, SOCK, 8); const sk = K.group(SOCK); sk.position.y = 4.0; for (let k = 0; k < 5; k++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.3 - k * 0.04, 0.26 - k * 0.04, 0.4, 16, 1, true), K.paint(k % 2 ? '#f4efe4' : '#e8542a', { rough: 0.5 })); c.material.side = THREE.DoubleSide; c.rotation.z = Math.PI / 2; c.position.x = -0.25 - k * 0.4; sk.add(c); } SOCK.sock = sk; }
    // trees, bushes, rocks, hay bales, a tractor-ish cart
    for (let i = 0; i < 26; i++) { const a = hash(i) * 6.28, r = 32 + hash(i + 1) * 14; const x = Math.cos(a) * r, z = Math.sin(a) * r + 6; const t = S.tree({ h: 4 + hash(i + 2) * 3, seed: i + 5 }); t.position.set(x, H(x, z), z); }
    for (let i = 0; i < 14; i++) { const x = -30 + hash(i + 9) * 55, z = 13 + hash(i + 10) * 14; if (Math.abs(z - 20) < 5 && x > -13 && x < 5) continue; N.bush({ x, y: H(x, z), z, size: 0.8 + hash(i) * 0.5, seed: i, flowers: i % 2 ? '#f08aa8' : '#f2c230' }); }
    for (let i = 0; i < 6; i++) { const b = K.cyl(0.55, 0.55, 1.1, K.toon({ color: '#d8b04a', kind: 'fabric', amt: 0.4 }), 0, 0, 0, G, 16); b.rotation.x = Math.PI / 2; b.position.set(12 + i * 1.3, 0.55, 12 + (i % 2) * 1.2); }
    S.bake(G);
    N.scatter({ x0: -38, x1: 28, z0: -12, z1: 28, h: H, kinds: { grass: 9000, grass2: 6000, flower: 400, flowerW: 200, pebble: 700, stone: 60, twig: 150 }, avoid: [[-30, 24, -1.7, 1.7], [-22, 6, STRIPZ - 1.25, STRIPZ + 1.25], [-12, 4, 16, 24], [-36, -24.5, -6.5, 6.5]], clump: true, seed: 2 });
    N.scatter({ x0: -12, x1: 4, z0: 15.6, z1: 24.4, h: () => 0.05, kinds: { reed: 260, cattail: 80, lily: 50 }, avoid: [[-11, 3, 16.8, 23.2]], seed: 3 });
    // ================= planes =================
    BIPE = buildBiplane(K, S, { color: '#f2c230', trim: '#c0392b', num: '7' });
    MONO = buildMono(K, S, { color: '#c0392b' });
    for (const [x, z, c] of [[14, -3.6, '#2a6a9a'], [10, -4.0, '#3a7a4a']]) { const p = buildBiplane(K, S, { color: c, trim: '#f4efe4', num: String(Math.round(x / 2)) }); p.g.position.set(x, 0, z); p.g.rotation.y = Math.PI; }
    // x-ray: glowing air lines over Tilly's wing
    XR.lines = [0, 1, 2, 3].map((k) => K.trace([[2.2, 0.8 + k * 0.4, -1.5 + k], [0.4, 1.0 + k * 0.4 + 0.15, -1.5 + k], [-1.4, 0.8 + k * 0.4, -1.5 + k]], { color: '#5affd0', r: 0.03 }));
    XR.grp = K.holoBox(1.4, 1.6, 4.8, 0.45, 1.45, 0);
    // ================= cast =================
    TILLY = K.stick({ jacket: '#2a6a9a', pants: '#3a2a1e', hat: 'pilot', hatColor: '#8a5a34', scarf: '#f4efe4', glasses: '#c8a030', belt: '#3a2418', hairStyle: 'ponytail', hair: '#c86a2a', gloves: '#8a5a34' }, { key: 'tilly' });
    REX = K.stick({ jacket: '#c0392b', pants: '#f4efe4', hat: 'pilot', hatColor: '#2a1a12', moustache: '#2a1a12', scarf: '#f2c230', badge: true, bowtie: '#f2c230', boots: '#1a1a1a' }, { key: 'rex' });
    DOTTIE = K.stick({ jacket: '#3a7a4a', pants: '#2a2a30', hat: 'cap', cap: '#f2c230', vest: '#f2c230', glasses: true, hairStyle: 'curly', hair: '#8a8a8a', tie: '#c0392b', build: 'stout' }, { key: 'dottie' });
    GOOSE = K.animal('duck', { name: 'clementine', color: '#f6f4ee', beak: '#f08a24', scale: 1.5 });
    { const sc2 = K.group(GOOSE.head); sc2.position.set(0, -0.08, 0); const s = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 8, 16), K.paint('#c0392b')); s.rotation.x = Math.PI / 2; sc2.add(s); }
    for (let k = 0; k < 6; k++) DUCKS.push(K.animal('duck', { name: 'duck' + k, color: ['#8a6a4a', '#6a5a3a', '#9a7a5a'][k % 3], scale: 1.0 + (k % 2) * 0.15, seed: k }));
    for (let k = 0; k < 2; k++) { KIDS.push(K.stick({ jacket: ['#f08a24', '#7a4a9a'][k], pants: '#2a3a5a', hat: k ? 'beanie' : 'cap', cap: '#2a7a4a', hatColor: '#c0392b', hairStyle: 'short', hair: '#3a2a1e', scarf: ['#f2c230', '#3a9a5a'][k], build: 'kid' }, { key: 'kid' + k }));
      const kt = K.group(sc); const d = new THREE.Mesh(new THREE.CircleGeometry(0.45, 4), K.paint(['#e8342a', '#2a8ad0'][k], { rough: 0.4 })); d.material.side = THREE.DoubleSide; d.scale.set(0.8, 1.2, 1); kt.add(d); for (let j = 0; j < 4; j++) K.sphere(0.04, K.paint(['#f2c230', '#f4efe4'][j % 2]), 0, -0.6 - j * 0.18, 0, kt); KITES.push(kt);
      const str = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 4), K.toon({ color: '#f4efe4', plain: true })); sc.add(str); kt.userData.str = str; }
    CROWD = S.extras(9, { x0: -3, len: 10, z: -6.2, spread: 1.4, seed: 7, stillShare: 1 });
    SIGNS.wrong = S.protestSign('WRONG-WAY|TILLY!', { bg: '#f4efe4', fg: '#c0392b' }); SIGNS.wrong.position.set(1.5, 0.6, -5.2);
    SIGNS.trophy = K.group(sc); { const gd = K.gold(); K.cyl(0.18, 0.12, 0.3, gd, 0, 0.3, 0, SIGNS.trophy, 20); K.cyl(0.06, 0.08, 0.3, gd, 0, 0, 0, SIGNS.trophy, 10); K.rbox(0.3, 0.1, 0.3, 0.02, K.mat('wood', '#5a3420'), 0, -0.05, 0, SIGNS.trophy); }
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    POND.update(f);
    const finalDay = f >= F.FINAL - 6;
    // ---------- Rex's plane: heats on Monday/Tuesday (lifts off just before the pumpkins), the final run (never lifts) ----------
    let rx = 18, ry = 0, rpitch = 0, rvis = true, rspd = 0;
    const run = (f0, acc, lift) => { const t = Math.max(0, f - f0); const x = 18 - acc * t * t; let y = 0; if (lift && x < -14) { y = (-14 - x) * 0.4; rpitch = 0.3; } return { x: lift ? x : Math.max(x, PATCH - 1.0), y }; };
    if (f < F.ROARED - 6) { rx = 18; }
    else if (f < F.SANG) { const f0 = f >= F.TUESDAY ? F.TUESDAY - 4 : f >= F.MONDAY ? F.MONDAY - 4 : F.ROARED - 6; const r = run(f0, f0 === F.ROARED - 6 ? 0.0032 : 0.006, true); rx = r.x; ry = r.y; }
    else if (f < F.ROARS - 6) rx = 18;
    else { const r = run(F.ROARS - 6, 45 / Math.pow(F.HITS + 22 - (F.ROARS - 6), 2), false); rx = r.x; ry = 0; rpitch = 0; }
    const crash = f >= F.HITS + 22 ? sm(F.HITS + 22, F.HITS + 30, f) : 0;   // impact when the plane reaches the patch
    MONO.g.position.set(rx, ry, RWZ); MONO.g.rotation.set(-crash * 0.3, Math.PI, rpitch + crash * 0.5); MONO.prop.rotation.x = f * 1.3; MONO.wheels.forEach((w) => { w.rotation.z = f * 0.5; }); MONO.g.visible = rvis;
    const impactF = F.HITS + 22;
    // ---------- Tilly's biplane: faces the gale on the strip; final: lifts off in 30 feet like a kite ----------
    let tx = TX0, ty = 0, tp = 0;
    if (finalDay && f >= F.SHE - 8) { const t = f - (F.SHE - 8); tx = TX0 + Math.min(9, 0.004 * t * t) + Math.max(0, t - 47) * 0.02; ty = t > 40 ? Math.min(9, (t - 40) * 0.09) : 0; tp = t > 36 ? Math.min(0.5, (t - 36) * 0.02) : 0; }
    BIPE.g.position.set(tx, ty + 0.02 * Math.sin(f * 1.7), STRIPZ); BIPE.g.rotation.set(0, 0, tp); BIPE.prop.rotation.x = f * 1.4;
    const seat = new THREE.Vector3(-0.55, 1.25, 0).applyEuler(BIPE.g.rotation).add(BIPE.g.position);
    // ---------- characters ----------
    TILLY.set((() => { const A = T.act(f, [[0, 'sit', { expr: 'deadpan' }], [F.BACKWARDS, 'sit', { expr: 'deadpan' }], [F.SANG, 'sit', { expr: 'deadpan' }], [F.LEAVING + 2, 'sit', { expr: 'smile' }], [F.FACING - 4, 'sit', { expr: 'grin' }], [F.KITE, 'cheer', { expr: 'excited' }]], { seed: 3, blink: blink(3) }); A.opts.mode = 'sit'; return A; })(), { x: seat.x, z: seat.z, y: seat.y - 0.5, yaw: Math.PI / 2 + 0 * tp, seat: 0.5 });
    { const g = new THREE.Vector3(-1.35, 1.42, 0.0).applyEuler(BIPE.g.rotation).add(BIPE.g.position); const fly = finalDay && f >= F.FLIES - 6; const off = fly ? sm(F.FLIES - 6, F.FLIES + 20, f) : 0;
      GOOSE.set(f, { mode: fly ? 'stand' : 'stand', flap: fly || (f >= F.DREAMED && f < F.REX), x: g.x + 0.0 * off, z: g.z + 2.4 * off, y: g.y + 0.4 * off + (fly ? 0.15 * Math.sin(f * 0.4) : 0), yaw: f >= F.CLEM - 4 && f < F.REX - 4 ? 0.3 : Math.PI / 2, expr: f >= F.COVERED && f < F.DREAMED ? 'sad' : f >= F.DREAMED ? 'happy' : 'neutral', look: f >= F.COVERED && f < F.DREAMED ? 0 : 0.3 * Math.sin(f * 0.05) }); }
    const rexOut = !(f >= F.REX - 6 && f < F.SANG) && !(finalDay && f >= F.ROARS - 6);
    if (!rexOut || true) { const rs = new THREE.Vector3(-0.2, 1.2, 0).applyEuler(MONO.g.rotation).add(MONO.g.position); const A = T.act(f, [[0, 'sit', { expr: 'smug' }], [F.CANNON, 'sit', { expr: 'gloat' }], [F.STILL - 2, 'sit', { expr: 'nervous', sweat: true }], [F.HITS, 'sit', { expr: 'scared', sweat: true }], [impactF, 'sit', { expr: 'dazed' }]], { seed: 5, blink: blink(5) }); A.opts.mode = 'sit'; REX.set(A, { x: rs.x, z: rs.z, y: rs.y - 0.45, yaw: -Math.PI / 2, seat: 0.5 }); }
    DOTTIE.set(T.act(f, [[0, 'idle', { expr: 'stern', R: [0.3, 0.3, 'paper'] }], [F.BACKWARDS - 3, 'point', { expr: 'yell', talk: true }], [F.CLEM, 'hips', { expr: 'angry' }], [F.MONDAY, 'clap', { expr: 'grin' }], [F.SEE - 3, 'pointUp', { expr: 'smug', talk: true }], [F.LEAVING - 2, 'shrug', { expr: 'gloat', talk: true }], [F.FINAL, 'hips', { expr: 'stern' }], [F.FASTER, 'cheer', { expr: 'excited' }], [F.KITE, 'shock', { expr: 'shock' }], [impactF, 'facepalm', { expr: 'pained' }]], { seed: 7, blink: blink(7) }), { x: -9.5, z: 4.6, y: H(-9.5, 4.6), yaw: 1.2 });
    // kids with kites: one runs at the wind (+x, kite climbs), one runs with it (-x, kite flops)
    KIDS.forEach((k, i) => { const on = f >= F.WEIRD - 10 && f < F.DUCK + 10; const u = clamp((f - F.KITES + 10) / 100, 0, 1); const dir = i ? -1 : 1; const x = 6 + dir * 6 * u, z = 12 + i * 1.6;
      k.set(T.act(f + i * 5, [[0, u > 0 && u < 1 ? 'run' : 'cheer', { expr: i ? 'sad' : 'excited' }]], { seed: 20 + i, blink: blink(20 + i) }), { x, z, y: H(x, z), yaw: dir > 0 ? Math.PI / 2 : -Math.PI / 2 }); k.root.visible = on;
      const kt = KITES[i]; kt.visible = on; const ky = i ? 0.8 + 1.0 * (1 - u) * 0.3 : 1.5 + 4.5 * e3(u); const kx = x - dir * (i ? 1.0 : 2.5 + 2 * u); kt.position.set(kx, H(kx, z) + ky + 0.2 * Math.sin(f * 0.3 + i), z); kt.rotation.set(0, 0, 0.3 * Math.sin(f * 0.2 + i));
      const hnd = k.hands.R.getWorldPosition(new THREE.Vector3()); const st = kt.userData.str; st.visible = on; const a = hnd, b = kt.position; const d = b.clone().sub(a); st.position.copy(a).addScaledVector(d, 0.5); st.scale.set(1, d.length(), 1); st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); });
    // ducks: paddle around, then swivel to face the gale (+x) and lift off
    DUCKS.forEach((d, k) => { const bx = -9 + (k % 3) * 3 + 0.5 * Math.sin(f * 0.02 + k), bz = 18 + Math.floor(k / 3) * 2.5 + 0.4 * Math.cos(f * 0.03 + k); const turn = sm(F.TURNS - 2 + k * 2, F.TURNS + 10 + k * 2, f); const up = clamp((f - F.LIFTS - k * 4) / 60, 0, 1);
      d.set(f + k * 9, { mode: up > 0 ? 'stand' : 'stand', flap: up > 0 || (f >= F.TURNS + 8 && f < F.LIFTS), x: bx + up * 8, z: bz, y: 0.06 + up * up * 7, yaw: lerp(k * 1.3, Math.PI / 2, turn), expr: 'neutral' }); });
    // the crowd + the sign
    K.set.extrasFrame(f, CROWD, T);
    SIGNS.wrong.visible = f >= F.MONDAY - 20 && f < F.WEIRD; SIGNS.wrong.position.y = 0.6 + 0.15 * Math.abs(Math.sin(f * 0.3));
    SIGNS.trophy.visible = f >= F.MONDAY && f < F.WEIRD; SIGNS.trophy.position.set(-9.6, 1.55 + 0.03 * Math.sin(f * 0.2), 4.2); SIGNS.trophy.scale.setScalar(e3((f - F.MONDAY) / 6) * (f >= F.TUESDAY ? 1.3 : 1));
    // windsock: always streaming toward -x, stiffer in the gale
    SOCK.sock.rotation.set(0.1 * Math.sin(f * 0.7), 0.15 * Math.sin(f * 0.4), (finalDay || (f >= F.GROANS - 10 && f < F.FINAL)) ? 0.0 : -0.15 + 0.08 * Math.sin(f * 0.9));
    // pumpkins: explode outward at the impact
    PUMPS.forEach((p, k) => { const u = d0(f, impactF); const dx = p.userData.x - PATCH, dz = p.userData.z - RWZ, dist = Math.hypot(dx, dz); const hit = u > 0 && dist < 5.5 - (k % 3);
      if (!hit) { p.position.set(p.userData.x, p.userData.y, p.userData.z); p.rotation.set(0, 0, 0); return; }
      const v = 0.25 + hash(k) * 0.25, a = Math.atan2(dz, dx) + (hash(k + 7) - 0.5); p.position.set(p.userData.x + Math.cos(a) * v * u * 1.5, Math.max(p.userData.y, p.userData.y + (0.4 + hash(k + 2) * 0.3) * u - 0.009 * u * u), p.userData.z + Math.sin(a) * v * u * 1.5); p.rotation.set(u * 0.2, u * 0.1, u * 0.15); });
    // x-ray air lines over Tilly's wings
    const xr = finalDay && f >= F.FACING - 4 && f < F.SHE; XR.grp.visible = xr; XR.grp.position.set(tx + 0.45, 1.45 + ty, STRIPZ);
    XR.lines.forEach((l, k) => { l.show(xr ? sm(F.FACING + k * 6, F.FREE, f) : 0); });

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const TP = () => [[tx - 2.6, ty, STRIPZ - 2.4], [tx + 1.9, ty + 2.3, STRIPZ + 2.4]];
    const RP = () => [[rx - 2, ry, RWZ - 2.8], [rx + 2, ry + 2.0, RWZ + 2.8]];
    const B = (o, h = 1.9) => { const p = o.root.position; return [[p.x - 0.3, p.y, p.z - 0.3], [p.x + 0.3, p.y + h, p.z + 0.3]]; };
    if (sh(0, 56)) {            // 1. hook: the little yellow biplane faces the gale; everyone else faces the other way (wide, leaves streaming)
      cam = K.fit([...TP()], { yaw: lerp(24, 32, u), pitch: 8, fov: 42, margin: 1.12, maxDist: 9 }); dof = { focus: 7, cinf: 4 };
    } else if (sh(56, 118)) {   // 2. head-on: Tilly, goggles on, scarf snapping, nose into the wind (glide in)
      cam = K.fit([...TP()], { yaw: lerp(-15, -5, e3(u)), pitch: 6, fov: 40 * K.push(u, 0.06), margin: 1.15, maxDist: 8 });
    } else if (sh(118, 198)) {  // 3. the short runway ends in Mrs. Pike's pumpkin patch (fly-along low over the runway to the patch)
      const a = e3(u); cam = { pos: [lerp(-8, -19, a), 1.6, 3.2], look: [lerp(-16, -27, a), 0.4, 0], fov: 44 }; dof = { focus: 8, cinf: 5 };
    } else if (sh(198, 266)) {  // 4. "You're taking off backwards!" yells Boss Dottie (full, Tilly's plane behind)
      cam = K.fit([...B(DOTTIE), ...TP()], { yaw: lerp(140, 130, u), pitch: 8, fov: 42 * K.punch(f, F.BACKWARDS, 0.08, 6), margin: 1.1, maxDist: 10 });
    } else if (sh(266, 318)) {  // 5. Clementine covers her eyes (reaction close on the goose in the front seat)
      const h = GOOSE.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [h.x + 0.9, h.y + 0.55, h.z + 3.2], look: [h.x, h.y - 0.2, h.z], fov: 36 * K.push(u, 0.08) }; dof = { focus: 1.9, cinf: 12 };
    } else if (sh(318, 371)) {  // 6. she dreams of flying: wide of the plane with the ducks beyond
      cam = K.fit([...TP(), [-6, 0.5, 18]], { yaw: lerp(115, 125, u), pitch: 14, fov: 44, margin: 1.05, maxDist: 12 });
    } else if (sh(371, 430)) {  // 7. champion Rex roars off downwind (tracking alongside, motion blur)
      cam = K.fit([...RP(), ...B(REX, 1.2)], { yaw: lerp(70, 80, u), pitch: 6, fov: 42, margin: 1.2, maxDist: 9 }); cam.mb = 1;
    } else if (sh(430, 488)) {  // 8. like a cannonball: lifts off just before the pumpkins (wide down the runway, punch)
      cam = { pos: [rx + 3, 2.6, 12], look: [rx - 2, 1.0 + ry, 0], fov: 44 * K.punch(f, F.CANNON, 0.1, 6) }; dof = { focus: 12, cinf: 4 };
    } else if (sh(488, 534)) {  // 9. he won Monday (trophy grows), Tuesday (bigger): Dottie claps (full)
      cam = K.fit([...B(DOTTIE), [-9.6, 2.2, 4.2]], { yaw: lerp(80, 90, u), pitch: 6, fov: 40, margin: 1.4, maxDist: 6 });
    } else if (sh(534, 585)) {  // 10. the crowd sings "Wrong-Way Tilly!" with a sign (grandstand wide)
      cam = { pos: [4.5 - 1.0 * u, 2.4, 2.5], look: [1.5, 1.4, -6.5], fov: 46 }; dof = { focus: 9, cinf: 5 };
    } else if (sh(585, 640)) {  // 11. something weird: the kids' kites — one climbs running at the wind (wide)
      cam = K.fit([...KIDS.flatMap((k) => B(k, 1.2)), [KITES[0].position.x, KITES[0].position.y + 0.6, KITES[0].position.z]], { yaw: lerp(20, 30, u), pitch: 10, fov: 44, margin: 1.12, maxDist: 12 });
    } else if (sh(640, 698)) {  // 12. the other kite flops (glide following the kite up)
      cam = K.fit([...KIDS.flatMap((k) => B(k, 1.2)), [KITES[0].position.x, KITES[0].position.y + 0.6, KITES[0].position.z], [KITES[1].position.x, 0, KITES[1].position.z]], { yaw: lerp(95, 110, e3(u)), pitch: 4, fov: 46, margin: 1.1, maxDist: 12 });
    } else if (sh(698, 750)) {  // 13. every duck on the pond turns to face the gale (wide over the pond)
      cam = { pos: [-6, 3.6, 12.2 + 0.4 * u], look: [-6, 0.3, 19], fov: 44 }; dof = { focus: 7, cinf: 5 };
    } else if (sh(750, 802)) {  // 14. ...and lifts off (follow the ducks up)
      cam = { pos: [-12, 2.2, 12.6], look: [lerp(-5, 1, u), lerp(0.8, 4.5, u), 19], fov: 46 }; dof = { focus: 10, cinf: 4 };
    } else if (sh(802, 862)) {  // 15. "Even the ducks are leaving." (Dottie, full; ducks flying past behind)
      cam = K.fit([...B(DOTTIE)], { yaw: lerp(55, 45, u), pitch: 5, fov: 40 * K.punch(f, F.LEAVING, 0.08, 6), margin: 1.5, maxDist: 5 });
    } else if (sh(862, 948)) {  // 16. the wind groans like a hungry whale: windsock stiff, leaves streaming, dark sky (wide low)
      cam = { pos: [9 - 2 * u, 1.0, 9], look: [2, 2.6, 2], fov: 48 }; dof = { focus: 8, cinf: 5 };
    } else if (sh(948, 1019)) { // 17. final day: both planes lined up (high wide, mist in)
      cam = K.fit([...TP(), ...RP(), [-27, 0, 0]], { yaw: lerp(60, 70, u), pitch: 28, fov: 46, margin: 1.02, maxDist: 16 });
    } else if (sh(1019, 1070)) {// 18. Rex roars downwind eating runway (low tracking, motion blur)
      cam = K.fit([...RP()], { yaw: lerp(60, 50, u), pitch: 4, fov: 42, margin: 1.15, maxDist: 7 }); cam.mb = 1;
    } else if (sh(1070, 1132)) {// 19. faster, faster, still on the ground: head-on telephoto, the pumpkins behind the camera
      cam = { pos: [PATCH + 3, 1.4, -2.0], look: [rx, 1.0, 0], fov: 30 * K.push(u, 0.1) }; dof = { focus: Math.abs(rx - PATCH), cinf: 6 };
    } else if (sh(1132, 1246)) {// 20. x-ray: facing the gale, sixty miles an hour of air over her wings (side medium, glowing lines)
      cam = K.fit([...TP()], { yaw: lerp(70, 55, u), pitch: 12, fov: 42, margin: 1.0, maxDist: 6 });
    } else if (sh(1246, 1300)) {// 21. she lifts off in thirty feet (wide side, follows the plane up)
      cam = K.fit([...TP(), [TX0, 0, STRIPZ]], { yaw: lerp(80, 70, u), pitch: 6, fov: 44 * K.punch(f, F.THIRTY, 0.08, 6), margin: 1.15, maxDist: 12 });
    } else if (sh(1300, 1357)) {// 22. like a kite: Clementine flies beside her (low looking up, the gale sky)
      const g = GOOSE.root.position; cam = { pos: [tx - 5, 1.2, STRIPZ + 6], look: [tx, ty + 1.4, STRIPZ + 1], fov: 46 }; void g; dof = { focus: 8, cinf: 5 };
    } else {                    // 23. Rex hits the pumpkin patch like a bowling ball (wide, ends on pumpkins flying)
      cam = ofs(K.fit([...RP(), [PATCH - 6, 0, -5], [PATCH - 6, 2.5, 5]], { yaw: lerp(55, 62, u), pitch: 10, fov: 46 * K.punch(f, impactF, 0.1, 6), margin: 1.05, maxDist: 13 }), [...K.shake(f, impactF, 0.06, 7), 0]);
    }
    { const gy = H(cam.pos[0], cam.pos[2]); if (cam.pos[1] < gy + 0.4) cam.pos[1] = gy + 0.4; }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects: wind ----------
    const gust = finalDay || (f >= F.GROANS - 10) ? 1.6 : 1;
    K.leaves(f, [cam.look[0], 2, cam.look[2]], { count: Math.round(50 * gust), area: 12, wind: [-3.2 * gust, 0.2], fall: 0.25, colors: ['#6a9a3a', '#a8b84a', '#e8a030', '#c86a2a'] });
    if (f >= F.ROARED - 6 && f < F.SANG || (finalDay && f >= F.ROARS - 6 && f < impactF)) K.steam(f, () => [MONO.g.position.x + 2.2, 0.3, RWZ], { rate: 8, size: 0.5, rise: 0.2, drift: [2, 0], color: '#d8c8a8', seed: 2 });
    if (f >= impactF && f < impactF + 30) { K.puff(f, impactF, PATCH, RWZ, 14, 0.8, '#e8a040'); K.sparks(f, impactF, impactF + 4, [PATCH, 0.6, RWZ], { dir: [-1, 0.6, 0], spread: 1.4, rate: 14, speed: 3, life: 10, seed: 4 }); }
    if (finalDay && f >= F.SHE - 8 && f < F.SHE + 40) K.puff(f, F.SHE + 10, tx, STRIPZ, 6, 0.4);
    K.mist(f, F.FINAL - 14, 16);
    // ---------- graphics ----------
    K.badge(f, F.GALE, '60 MPH GALE', { sx: 0.42, sy: 0.18 }, { icon: 'warn', f1: 118 });
    K.badge(f, F.PUMPKIN, 'RUNWAY ENDS HERE', [PATCH + 2, 2.4, 0], { icon: 'warn', f1: 198 });
    K.badge(f, F.MONDAY, 'MONDAY: REX', { sx: 0.42, sy: 0.16 }, { icon: 'check', f1: F.TUESDAY - 2 });
    K.badge(f, F.TUESDAY, 'TUESDAY: REX', { sx: 0.42, sy: 0.16 }, { icon: 'check', f1: F.WEIRD });
    K.badge(f, F.CLIMB, 'INTO THE WIND: UP', { sx: 0.42, sy: 0.16 }, { icon: 'up', f1: 698 });
    K.badge(f, F.TURNS + 4, 'ALL DUCKS FACE THE WIND', { sx: 0.42, sy: 0.16 }, { icon: 'check', f1: 800 });
    K.badge(f, F.FINAL, 'FINAL DAY', { sx: 0.42, sy: 0.16 }, { style: 'stamp', f1: F.ROARS });
    K.badge(f, F.SIXTY, '+60 MPH AIR, FREE', { sx: 0.42, sy: 0.24 }, { icon: 'up', f1: F.SHE });
    K.badge(f, F.THIRTY, 'AIRBORNE: 30 FT', { sx: 0.42, sy: 0.24 }, { icon: 'check', f1: 1355 });
    K.hud(f, F.ROARS, { stages: 3, labels: ['START', 'HALF', 'PUMPKINS'], u: clamp((18 - rx) / (18 - PATCH), 0, 1), f1: impactF });
    K.emote(f, F.BACKWARDS, 'anger', DOTTIE, { dur: 24 });
    K.emote(f, F.DREAMED, 'heart', () => { const h = GOOSE.head.getWorldPosition(new THREE.Vector3()); return [h.x, h.y + 0.4, h.z]; }, { dur: 30 });
    K.emote(f, F.LEAVING, 'q', TILLY, { dur: 22 });
    K.emote(f, F.STILL, 'sweat', REX, { dur: 26 });
    K.emote(f, F.KITE, 'bang', DOTTIE, { dur: 22 });
    // ---------- light: bright windy golden afternoon, darker storm sky for the groan + final ----------
    const storm = sm(F.GROANS - 10, F.FINAL, f);
    const L = K.light('golden', { az: 130, el: lerp(38, 30, storm), exposure: lerp(1.0, 0.92, storm), sat: lerp(0.9, 0.82, storm), con: 0.4, ink: 0.5, skyHor: storm > 0.5 ? '#c8b8a8' : '#ffd6a6', skyTop: storm > 0.5 ? '#5a6a8a' : undefined });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
function d0(f, f0) { return f < f0 ? 0 : f - f0; }
