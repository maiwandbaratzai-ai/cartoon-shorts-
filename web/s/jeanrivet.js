// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Jeans Have Tiny Metal Dots" — invented story, engine 9: The Ladder (SCRIPTS.md §000), second person.
// Flash-forward: forty gold nuggets bounce downhill toward the river and Biscuit the mule chases them (sugar cubes?).
// One week earlier you sew mining pants from an old tent; Biscuit smells sugar — chomp, rip. Sew it twice ("Perfect.") —
// ten pounds of gold rip the corners like wet paper. A leather patch ("Much better.") — Biscuit wears it as a hat.
// A potato-sized nugget: Biscuit pulls off a whole pant leg. Last try: tiny copper nails through every pocket corner.
// He pulls, pulls harder, sits down — it holds. Congratulations: jeans, and the dots are rivets. Biscuit gets his sugar cube
// and spits out a nugget (it lands in the gold pan: the last impact).
// Real why: rivets pin the pocket corners, where stitches tear under heavy loads (invented for gold miners).
import { TOTAL, LINES, wf } from './jeanrivet_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, WAT, ME, ME2, MULE, POCK = {}, NUGS = [], POTATO, LEG, PATCHHAT, CUBE, SPIT, RIVHERO, TRACE, PANT, HAMMERS = [];
const CAMP = [0, 0, -1.5];          // where "you" stand
const H = (x, z) => (TER ? TER.h(x, z) : 0);

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { BOUNCED: W(0, 'bounced'), MULE0: W(0, 'mule'), SUGAR0: W(0, 'sugar'), YEAR: W(1, 'year'), RIVER: W(1, 'river'), EARLIER: W(2, 'earlier'), SEW: W(2, 'sew'), TENT: W(2, 'tent'),
      BISCUIT3: W(3, 'biscuit'), SMELLS: W(3, 'smells'), CHOMP: W(3, 'chomp'), RIP: W(3, 'rip'), SEW4: W(4, 'sew'), TWICE: W(4, 'twice'), PERFECT: W(4, 'perfect'),
      TEN: W(5, 'ten'), GOLD5: W(5, 'gold'), RIP5: W(5, 'rip'), PAPER: W(5, 'paper'), LEATHER: W(6, 'leather'), PATCH6: W(6, 'patch'), MUCH: W(6, 'much'),
      BITES: W(7, 'bites'), WEARS: W(7, 'wears'), HAT7: W(7, 'hat'), WORSE: W(8, 'worse'), NUGGET8: W(8, 'nugget'), POTATO: W(8, 'potato'),
      PULLS9: W(9, 'pulls'), LEG9: W(9, 'leg'), OFF9: W(9, 'off'), SHORTS: W(9, 'shorts'), LAST: W(10, 'last'), COPPER: W(10, 'copper'), NAILS: W(10, 'nails'), CORNER: W(10, 'corner'),
      CORNERS: W(11, 'corners'), TEAR: W(11, 'tear'), NAIL11: W(11, 'nail'), PINS: W(11, 'pins'), SHUT: W(11, 'shut'),
      PULLS12: W(12, 'pulls'), HARDER: W(12, 'harder'), SITS: W(12, 'sits'), HOLDS: W(12, 'holds'),
      CONGRATS: W(13, 'congratulations'), JEANS: W(13, 'jeans'), DOTS: W(13, 'dots'), RIVETS: W(13, 'rivets'),
      BISCUIT14: W(14, 'biscuit'), CUBE: W(14, 'cube'), SPITS: W(14, 'spits'), NUGGET14: W(14, 'nugget') };
    F.LAND = TOTAL - 6;
    // ================= a gold-rush canyon camp by a creek =================
    TER = N.terrain({ w: 160, d: 160, hills: 3.0, colors: ['#8a9a4a', '#a8904e', '#7a6a44'], keep: [[-10, 10, -8, 4], [-60, 60, 4.5, 11]], seed: 21 });
    N.mountains({ radius: 115, count: 12, h: 42, arc: [Math.PI * 1.0, Math.PI * 2.0], seed: 8, snow: 0.8, rock: '#9a7a5a', rock2: '#6a5a4a', base: '#7a8a4a' });
    WAT = N.water({ x: 0, z: 8, w: 120, d: 6, y: 0.06, waves: 0.08 });
    // creek banks: rocks, reeds, a little wooden footbridge, a rowboat
    for (let i = 0; i < 40; i++) { const x = -50 + i * 2.6 + hash(i) * 1.2, z = (i % 2 ? 4.9 : 11.1) + (hash(i + 3) - 0.5) * 0.6; N.rock({ x, y: 0.0, z, size: 0.25 + hash(i + 5) * 0.5, seed: i + 30, moss: true }); }
    N.scatter({ x0: -50, x1: 50, z0: 4.4, z1: 5.4, kinds: { reed: 500, cattail: 160, pebble: 600 }, seed: 9 });
    N.scatter({ x0: -50, x1: 50, z0: 10.6, z1: 11.8, kinds: { reed: 400, cattail: 120, pebble: 400 }, seed: 10 });
    { const br = K.group(sc); br.position.set(-7, 0.3, 8); for (let k = 0; k < 14; k++) K.rbox(1.6, 0.06, 0.38, 0.02, K.mat('wood', '#8a5a34'), 0, 0, -3.3 + k * 0.48, br); for (const s of [-0.75, 0.75]) for (const z of [-3, 0, 3]) K.cyl(0.07, 0.07, 1.1, K.mat('wood', '#6a4428'), s, -0.6, z, br, 8); }
    // pines, boulders, bushes, thousands of grass blades, flowers, pebbles and twigs
    for (let k = 0; k < 26; k++) { const x = -48 + k * 3.8 + hash(k) * 2, z = -12 - (k % 4) * 3.5 - hash(k + 1) * 4; const t = S.tree({ h: 4.5 + hash(k + 2) * 2.5, seed: k + 40, colors: ['#2f6a3a', '#3a7a42', '#28583a'] }); t.position.set(x, H(x, z), z); t.scale.set(0.9, 1.25, 0.9); }
    for (let i = 0; i < 22; i++) { const x = -40 + (i * 37 % 80), z = -24 + (i * 23 % 26); if (Math.abs(x) < 11 && z > -9) continue; N.rock({ x, y: H(x, z), z, size: 0.5 + (i % 4) * 0.5, seed: i, moss: true }); }
    for (let i = 0; i < 16; i++) { const x = -34 + (i * 29 % 68), z = -22 + (i * 17 % 20); if (Math.abs(x) < 10 && z > -9) continue; N.bush({ x, y: H(x, z), z, size: 0.8 + (i % 3) * 0.3, seed: i, flowers: i % 2 ? '#f2c230' : null }); }
    N.scatter({ x0: -50, x1: 50, z0: -40, z1: 4.2, h: H, kinds: { grass: 9000, grass2: 5000, dry: 2500, flowerW: 300, flowerR: 200, flower: 300, pebble: 1400, stone: 160, twig: 400, fern: 160, mushroom: 40 }, avoid: [[-3.2, 3.2, -4.4, 0.4], [-6.6, -2.4, -6.2, -3.0]], clump: true, seed: 3 });
    N.scatter({ x0: -50, x1: 50, z0: 11.8, z1: 30, h: H, kinds: { grass: 4000, grass2: 2000, pebble: 600, stone: 60 }, clump: true, seed: 5 });
    // camp: canvas tent (with a square cut out of it!), sluice box, gold pans, pick + shovel, barrel, crates, campfire, sign, sugar box, clothesline
    const canvas = K.toon({ color: '#d8c49a', kind: 'fabric', amt: 0.25 }), wood = K.mat('wood', '#8a5a34');
    { const t = K.group(sc); t.position.set(-4.4, H(-4.4, -4.6), -4.6); t.rotation.y = 0.35; for (const s of [-1, 1]) { const p = K.rbox(0.05, 2.6, 3.0, 0.02, canvas, s * 0.92, 1.05, 0, t); p.rotation.z = s * 0.62; }
      const hole = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.55), K.paint('#2a1a12')); hole.position.set(-0.55, 0.9, 1.52); hole.rotation.z = 0.62; t.add(hole);
      for (const z of [-1.5, 1.5]) K.cyl(0.04, 0.04, 2.2, wood, 0, 0, z, t, 8); const rp = K.cyl(0.03, 0.03, 3.2, wood, 0, 2.1, 0, t, 6); rp.rotation.x = Math.PI / 2; rp.position.set(0, 2.1, 0);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.3), S.textMat('MY TENT|(MOSTLY)', { bg: '#d8c49a', fg: '#5a2a1a', w: 200, h: 86, border: false })); lb.position.set(0.5, 0.7, 1.53); lb.rotation.z = -0.62; t.add(lb); }
    { const sb = K.group(sc); sb.position.set(3.6, H(3.6, -2.4), -2.4); sb.rotation.y = -0.4; K.rbox(0.6, 0.4, 3.2, 0.03, wood, 0, 0.55, 0, sb); sb.children[0].rotation.x = 0.12; for (let k = 0; k < 8; k++) K.rbox(0.56, 0.05, 0.05, 0.01, K.mat('wood', '#5a3420'), 0, 0.42 + k * 0.05, -1.4 + k * 0.38, sb); for (const z of [-1.3, 1.3]) for (const s of [-0.3, 0.3]) K.cyl(0.04, 0.04, z > 0 ? 0.5 : 0.8, wood, s, 0, z, sb, 6); }
    for (const [x, z, r] of [[1.4, -3.4, 0.3], [2.1, -3.9, -0.2]]) { const p = K.cyl(0.24, 0.16, 0.06, K.paint('#4a4a52', { metal: 0.8, rough: 0.3 }), x, H(x, z) + 0.02, z, sc, 24); p.rotation.z = r * 0.3; for (let k = 0; k < 5; k++) K.sphere(0.025, K.gold(), x + (hash(k + x) - 0.5) * 0.2, H(x, z) + 0.07, z + (hash(k + z) - 0.5) * 0.2, sc); }
    { const pk = K.group(sc); pk.position.set(-1.9, H(-1.9, -3.8), -3.8); K.cyl(0.025, 0.025, 1.1, wood, 0, 0, 0, pk, 6).rotation.z = 0.3; const hd = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.03, 6, 20, Math.PI), K.mat('metal', '#5a5a60')); hd.position.set(-0.3, 1.05, 0); hd.rotation.z = 0.3; pk.add(hd); }
    { K.cyl(0.32, 0.32, 0.9, K.mat('wood', '#7a4a2a'), -2.8, H(-2.8, -2.4), -2.4, sc, 16); for (const y of [0.2, 0.7]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.025, 6, 20), K.mat('metal', '#3a3a40')); r.rotation.x = Math.PI / 2; r.position.set(-2.8, H(-2.8, -2.4) + y, -2.4); sc.add(r); } }
    for (const [x, z, t] of [[5.6, -4.2, 'BEANS'], [5.2, -3.4, 'NAILS|COPPER'], [6.2, -3.6, 'DYNAMITE?|NO']]) { const c = K.group(sc); c.position.set(x, H(x, z), z); c.rotation.y = hash(x) - 0.5; K.rbox(0.7, 0.5, 0.5, 0.03, K.mat('wood', '#a8783a'), 0, 0.25, 0, c); const l = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.3), S.textMat(t, { bg: '#c8a060', fg: '#3a1a0a', w: 200, h: 120, border: false })); l.position.set(0, 0.28, 0.26); c.add(l); }
    { const sg = S.board('GULCH CITY|CLAIM #9', 1.8, 1.0, { frame: '#6a4428', bg: '#f4ead2', fg: '#7a2a1a' }); sg.position.set(-6.4, H(-6.4, -1.8) - 0.3, -1.8); sg.rotation.y = 0.5; }
    { const cb = K.group(sc); cb.position.set(-1.3, H(-1.3, -2.6), -2.6); K.rbox(0.42, 0.3, 0.32, 0.03, K.paint('#f4f0e4', { rough: 0.4 }), 0, 0.15, 0, cb); const l = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.2), S.textMat('SUGAR', { bg: '#2a62c8', fg: '#ffffff', w: 160, h: 90, border: false })); l.position.set(0, 0.16, 0.17); cb.add(l); for (let k = 0; k < 6; k++) K.rbox(0.06, 0.06, 0.06, 0.01, K.paint('#ffffff', { rough: 0.6 }), -0.12 + (k % 3) * 0.12, 0.33, -0.05 + Math.floor(k / 3) * 0.1, cb); }
    { for (const x of [-2.2, 2.6]) K.cyl(0.04, 0.04, 2.0, wood, x, H(x, -5.8), -5.8, sc, 6); const ln = K.cyl(0.006, 0.006, 4.8, K.paint('#e8dcc0'), 0.2, H(0, -5.8) + 1.9, -5.8, sc, 4); ln.rotation.z = Math.PI / 2; ln.position.set(0.2, H(0, -5.8) + 1.9, -5.8);
      for (let k = 0; k < 4; k++) K.rbox(0.45, 0.6, 0.02, 0.02, K.toon({ color: ['#d8c49a', '#c0392b', '#d8c49a', '#5a7aa8'][k], kind: 'fabric', amt: 0.2 }), -1.4 + k * 1.0, H(0, -5.8) + 1.58, -5.8, sc); }
    // lamps: the campfire glow (fire is real)
    K.lamp(1.0, 0.9, -4.6, { color: '#ffa050', intensity: 6, distance: 7, flicker: 0.2, glowS: 0.01 });
    // ================= the pocket (hero prop): built on the miner's body, changes rung by rung =================
    const mkPocket = (rig, denim) => { const P = K.group(rig.body); P.position.set(0.12, 0.08, 0.135); P.rotation.y = 0.55;
      const base = denim ? K.toon({ color: '#2e5aa0', kind: 'fabric', amt: 0.35 }) : canvas;
      const back = K.rbox(0.2, 0.2, 0.012, 0.02, base, 0, 0, 0, P);
      const flap = K.group(P); flap.position.set(0, 0.1, 0.012); const fm = K.rbox(0.18, 0.16, 0.012, 0.02, denim ? K.toon({ color: '#3a6ab0', kind: 'fabric', amt: 0.35 }) : K.toon({ color: '#c8b48a', kind: 'fabric', amt: 0.25 }), 0, -0.09, 0, flap); void fm;
      const st = []; for (let k = 0; k < 9; k++) { const s1 = K.rbox(0.012, 0.004, 0.004, 0.001, K.paint(denim ? '#e8a030' : '#c0392b'), -0.08 + k * 0.02, -0.165, 0.008, flap); st.push(s1); } for (let k = 0; k < 7; k++) { st.push(K.rbox(0.004, 0.012, 0.004, 0.001, K.paint(denim ? '#e8a030' : '#c0392b'), -0.085, -0.02 - k * 0.02, 0.008, flap)); st.push(K.rbox(0.004, 0.012, 0.004, 0.001, K.paint(denim ? '#e8a030' : '#c0392b'), 0.085, -0.02 - k * 0.02, 0.008, flap)); }
      const patch = K.rbox(0.15, 0.13, 0.01, 0.02, K.toon({ color: '#8a4a24', kind: 'fabric', amt: 0.3 }), 0, -0.085, 0.012, flap);
      const riv = []; for (const [x, y] of [[-0.085, 0], [0.085, 0], [-0.085, -0.15], [0.085, -0.15]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.012, 16), K.gold({ color: '#d08a4a', rough: 0.2 })); r.rotation.x = Math.PI / 2; r.position.set(x, y, 0.014); flap.add(r); riv.push(r); }
      const lump = K.sphere(0.06, K.paint('#f4f0e4', { rough: 0.6 }), 0, -0.06, -0.005, flap, 1, 0.8, 0.5);
      return { P, flap, st, patch, riv, lump }; };
    // ================= cast =================
    const outfit = { jacket: '#5a7aa8', pants: '#c8b48a', hat: 'cowboy', hatColor: '#7a4a2a', scarf: '#c0392b', moustache: '#5a3a1e', vest: '#6a4428', belt: '#3a2418', hairStyle: 'short', hair: '#5a3a1e' };
    ME = K.stick(outfit, { key: 'you' }); ME2 = K.stick({ ...outfit, pants: '#2e5aa0' }, { key: 'you2' });
    POCK.a = mkPocket(ME, false); POCK.b = mkPocket(ME2, true);
    MULE = K.animal('horse', { name: 'biscuit', scale: 0.95, color: '#8a7a6a' });
    // nuggets (hook: 40 bounce downhill; later: gold spilling out of the torn corners)
    for (let k = 0; k < 40; k++) { const n = new THREE.Mesh(new THREE.IcosahedronGeometry(0.06 + hash(k) * 0.035, 0), K.gold({ rough: 0.25 })); n.castShadow = true; sc.add(n); NUGS.push(n); }
    POTATO = new THREE.Mesh(new THREE.IcosahedronGeometry(0.13, 1), K.gold({ rough: 0.3 })); POTATO.scale.set(1.3, 0.9, 1); sc.add(POTATO);
    LEG = K.cyl(0.075, 0.085, 0.62, canvas, 0, 0, 0, sc, 14); LEG.geometry.translate(0, 0, 0);
    PATCHHAT = K.rbox(0.18, 0.16, 0.02, 0.02, K.toon({ color: '#8a4a24', kind: 'fabric', amt: 0.3 }), 0, 0, 0, sc);
    CUBE = K.rbox(0.07, 0.07, 0.07, 0.01, K.paint('#ffffff', { rough: 0.6 }), 0, 0, 0, sc);
    SPIT = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07, 0), K.gold({ rough: 0.25 })); sc.add(SPIT);
    // hammer for the rivets
    HAMMERS = K.group(sc); { K.cyl(0.015, 0.015, 0.32, wood, 0, 0, 0, HAMMERS, 6); K.rbox(0.12, 0.05, 0.05, 0.01, K.mat('metal', '#6a6a70'), 0, 0.32, 0, HAMMERS); }
    // the explainer: a big denim pocket hologram with glowing corners
    RIVHERO = K.group(sc); RIVHERO.position.set(0, 0, 40);
    { const bg = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.MeshBasicMaterial({ color: '#0a1a30', fog: false })); bg.position.set(0, 1, -4); bg.userData.ndSkip = true; RIVHERO.add(bg); const gr = new THREE.GridHelper(14, 28, '#1e4a7a', '#12304e'); RIVHERO.add(gr);
      const den = K.rbox(1.6, 1.5, 0.06, 0.08, K.toon({ color: '#2e5aa0', kind: 'fabric', amt: 0.4 }), 0, 1.2, 0, RIVHERO); void den;
      const fl = K.rbox(1.4, 1.2, 0.06, 0.08, K.toon({ color: '#3a6ab0', kind: 'fabric', amt: 0.4 }), 0, 1.1, 0.05, RIVHERO); void fl;
      for (let k = 0; k < 14; k++) K.rbox(0.07, 0.02, 0.02, 0.005, K.paint('#e8a030'), -0.62 + k * 0.095, 0.53, 0.09, RIVHERO);
      RIVHERO.userData.r = []; for (const [x, y] of [[-0.68, 1.68], [0.68, 1.68], [-0.68, 0.52], [0.68, 0.52]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 20), K.gold({ color: '#d08a4a', rough: 0.2 })); r.rotation.x = Math.PI / 2; r.position.set(x, y, 0.11); RIVHERO.add(r); RIVHERO.userData.r.push(r); }
      const tr = []; for (const [x, y] of [[-0.68, 1.68], [0.68, 1.68]]) { const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2; pts.push([x + Math.cos(a) * 0.16, y + Math.sin(a) * 0.16, 0.16]); } tr.push(K.trace(pts, { parent: RIVHERO, color: '#ffe86a', r: 0.015 })); }
      TRACE = tr;
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.3), S.textMat('STITCHES TEAR HERE', { bg: '#0a1a30', fg: '#ff8a5a', w: 500, h: 100, border: false })); lb.position.set(0, 2.15, 0.1); RIVHERO.add(lb); RIVHERO.userData.lb = lb; }
    K.lamp(0, 3.0, 42, { color: '#bcd8ff', intensity: 9, distance: 9, glowS: 0.01 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s); WAT.update(f);
    const xr = f >= 940 && f < 1033;
    const wearing2 = f >= 1108;
    // ---------- pocket state ----------
    const setPock = (p, st) => { p.flap.rotation.x = st.open || 0; p.st.forEach((m) => { m.visible = !!st.stitch; }); p.patch.visible = !!st.patch; p.riv.forEach((m) => { m.visible = !!st.riv; }); p.lump.visible = !!st.lump; p.P.scale.setScalar(st.big || 1.6); };
    let PS = { open: 0 };
    if (f < 190) PS = { open: -1.2 - 0.15 * Math.sin(f * 0.6), stitch: false };
    else if (f < F.RIP - 2) PS = { lump: true };
    else if (f < F.SEW4) PS = { open: -1.3 * sm(F.RIP - 2, F.RIP + 4, f) };
    else if (f < F.RIP5 - 2) PS = { stitch: true, lump: f >= F.TEN };
    else if (f < F.LEATHER - 4) PS = { stitch: true, open: -1.0 * sm(F.RIP5 - 2, F.RIP5 + 6, f) };
    else if (f < F.BITES + 4) PS = { stitch: true, patch: true };
    else if (f < F.LAST) PS = { stitch: true, open: -0.4 };
    else if (f < 1108) PS = { stitch: true, riv: f >= F.NAILS };
    setPock(POCK.a, PS); setPock(POCK.b, { stitch: true, riv: true });
    // ---------- you ----------
    { let x = CAMP[0], z = CAMP[2], yaw = 0.25, k;
      if (f < 190) { x = -0.9; z = -1.6; yaw = 0.7; k = [[0, 'shock', { expr: 'shock' }], [F.MULE0, 'panic', { expr: 'scared' }], [F.YEAR, 'reach', { expr: 'scared', R: [0.9, 0.2, 'open'], L: [0.9, 0.3, 'open'] }]]; }
      else if (f < 272) k = [[190, 'write', { expr: 'neutral', R: [0.4, 0.45, 'open'], scribble: 1 }], [F.TENT - 3, 'show', { expr: 'proud', R: [0.6, 0.6, 'open'] }]];
      else if (f < 362) k = [[272, 'hips', { expr: 'proud' }], [F.CHOMP - 3, 'shock', { expr: 'shock' }], [F.RIP, 'scared', { expr: 'scared' }]];
      else if (f < 511) k = [[362, 'write', { expr: 'neutral', R: [0.35, 0.6, 'open'], scribble: 1 }], [F.PERFECT - 2, 'hips', { expr: 'smug' }], [F.TEN - 3, 'carry', { expr: 'excited', item: 'moneybag' }], [F.RIP5 - 2, 'shock', { expr: 'shock' }], [F.PAPER, 'facepalm', { expr: 'pained' }]];
      else if (f < 665) k = [[511, 'write', { expr: 'neutral', R: [0.35, 0.6, 'open'], scribble: 1 }], [F.MUCH - 2, 'hips', { expr: 'smug' }], [F.BITES - 2, 'shock', { expr: 'shock' }], [F.HAT7, 'facepalm', { expr: 'pained' }]];
      else if (f < 855) k = [[665, 'show', { expr: 'excited', R: [0.6, -0.1, 'open'] }], [F.PULLS9 - 3, 'push', { expr: 'scared', R: [0.6, 0.3, 'open'], L: [0.6, 0.3, 'open'] }], [F.OFF9, 'shock', { expr: 'shock' }], [F.SHORTS - 3, 'scared', { expr: 'nervous', sweat: true }]];
      else if (f < 1033) k = [[855, 'hammer', { expr: 'stern' }], [F.CORNERS, 'point', { expr: 'neutral' }]];
      else if (f < 1108) k = [[1033, 'push', { expr: 'nervous', R: [0.3, 0.6, 'open'], L: [0.3, 0.6, 'open'], tilt: -10 }], [F.HOLDS, 'celebrate', { expr: 'laugh' }]];
      else k = [[1108, 'cheer', { expr: 'grin' }], [F.DOTS - 3, 'point', { expr: 'proud', R: [0.6, 0.55, 'point'] }], [F.CUBE - 4, 'reach', { expr: 'smile', R: [0.8, 0.2, 'open'] }], [F.SPITS, 'shock', { expr: 'shock' }]];
      const A = T.act(f, k, { seed: 3, blink: blink(3) }); const y = H(x, z);
      ME.set(A, { x, y, z, yaw }); ME2.set(A, { x, y, z, yaw }); ME.root.visible = !wearing2 && !xr; ME2.root.visible = wearing2 && !xr; }
    const pockW = () => (wearing2 ? POCK.b : POCK.a).flap.getWorldPosition(new THREE.Vector3());
    // ---------- Biscuit the mule ----------
    { let x = 1.4, z = CAMP[2] + 0.4, yaw = -Math.PI / 2, mode = 'stand', expr = 'happy', look = 0;
      if (f < 190) { const u = clamp(f / 150, 0, 1); x = lerp(1.2, 3.4, u); z = lerp(0.4, 4.0, u); yaw = 0.4; mode = 'run'; expr = 'happy'; }
      else if (f < 272) { x = 2.6; z = -2.6; yaw = -2.4; mode = 'eat'; }
      else if (f < 362) { const u = sm(F.SMELLS - 10, F.CHOMP - 2, f); x = lerp(2.6, 1.05, u); z = lerp(-2.6, -1.05, u); yaw = lerp(-2.4, -2.3, u); mode = u > 0 && u < 1 ? 'walk' : f >= F.CHOMP - 2 && f < F.RIP + 8 ? 'eat' : 'stand'; expr = f >= F.CHOMP ? 'happy' : 'neutral'; }
      else if (f < 511) { x = 2.2; z = -0.4; yaw = -2.0; mode = f >= F.TEN && f < F.RIP5 + 10 ? 'eat' : 'stand'; expr = f >= F.RIP5 ? 'happy' : 'neutral'; if (f >= F.TEN) { x = 1.1; z = -0.9; } }
      else if (f < 665) { x = 1.25; z = -0.85; yaw = -2.3; mode = f >= F.BITES - 4 && f < F.BITES + 8 ? 'eat' : 'stand'; if (f >= F.WEARS) { x = 2.3; z = -0.2; yaw = -2.6; } expr = 'happy'; }
      else if (f < 855) { const pull = sm(F.PULLS9 - 4, F.OFF9, f); x = lerp(1.2, 2.3, pull); z = lerp(-0.9, -0.2, pull); yaw = -2.3; mode = f >= F.PULLS9 - 6 && f < F.OFF9 ? 'eat' : 'stand'; expr = f >= F.OFF9 ? 'happy' : 'angry'; }
      else if (f < 1033) { x = 2.6; z = -0.4; yaw = -2.2; mode = 'stand'; expr = 'neutral'; }
      else if (f < 1108) { const s1 = f >= F.SITS; x = 1.25 + (f >= F.HARDER ? 0.15 : 0); z = -0.85; yaw = -2.3; mode = s1 ? 'sit' : 'eat'; expr = f >= F.HOLDS ? 'shock' : 'angry'; }
      else { x = 1.6; z = -0.2; yaw = -2.4; mode = f >= F.CUBE && f < F.SPITS ? 'eat' : 'stand'; expr = 'happy'; }
      MULE.set(f, { mode, x, y: H(x, z), z, yaw, expr, look }); MULE.root.visible = !xr; }
    const muleHead = () => MULE.head.getWorldPosition(new THREE.Vector3());
    // ---------- nuggets ----------
    NUGS.forEach((n, k) => { let vis = false; const pw = pockW();
      if (f < 190) { const t0 = (k % 20) * 2.5 - 10, t = (f - t0) / 30; vis = t > 0; if (vis) { const dir = [(hash(k) - 0.35) * 2.2, 2.0 + hash(k + 1) * 3.0]; const d = Math.min(t, 2.6); const bx = 0.4 + dir[0] * d, bz = -0.4 + dir[1] * d; const hop = Math.abs(Math.sin(d * (3 + hash(k + 2) * 2))) * 0.5 * Math.exp(-d * 0.8); n.position.set(bx, Math.max(H(bx, bz), bz > 4.8 ? -0.1 : 0) + 0.05 + hop, bz); n.rotation.set(f * 0.3 + k, f * 0.2, 0); } }
      else if (f >= F.RIP5 - 2 && f < F.LEATHER - 4 && k < 18) { const t = (f - F.RIP5 + 2 - k * 1.2) / 30; vis = t > 0; if (vis) { const yy = pw.y - 0.1 - 4.9 * t * t; n.position.set(pw.x + (hash(k) - 0.5) * 0.3 * t * 3, Math.max(H(pw.x, pw.z) + 0.04, yy), pw.z + 0.1 + t * 0.4); } }
      n.visible = vis; });
    POTATO.visible = f >= F.NUGGET8 - 4 && f < F.OFF9 + 2; { const pw = pockW(); POTATO.position.set(pw.x + 0.02, pw.y - 0.06, pw.z + 0.08); POTATO.scale.set(1.3 * e3((f - F.NUGGET8 + 4) / 8), 0.9, 1); }
    LEG.visible = f >= F.OFF9 - 2 && f < 855; { const mh = muleHead(); LEG.position.set(mh.x + 0.1, mh.y - 0.1, mh.z + 0.15); LEG.rotation.set(0.4, 0, 1.2 + 0.2 * Math.sin(f * 0.4)); }
    PATCHHAT.visible = f >= F.BITES + 4 && f < 855; { const mh = muleHead(); PATCHHAT.position.set(mh.x, mh.y + 0.2, mh.z); PATCHHAT.rotation.set(-Math.PI / 2 + 0.2, 0, 0.3); }
    CUBE.visible = f >= F.CUBE - 10 && f < F.CUBE + 4; { const v = new THREE.Vector3(); ME2.hands.R.getWorldPosition(v); CUBE.position.set(v.x, v.y + 0.05, v.z); }
    SPIT.visible = f >= F.SPITS && f <= F.LAND + 6; { const mh = muleHead(); const g = clamp((f - F.SPITS) / (F.LAND - F.SPITS), 0, 1); const a = [mh.x, mh.y, mh.z], b = [1.4, H(1.4, -3.4) + 0.08, -3.4]; SPIT.position.set(lerp(a[0], b[0], g), lerp(a[1], b[1], g) + Math.sin(Math.PI * g) * 1.4, lerp(a[2], b[2], g)); SPIT.rotation.set(f * 0.4, f * 0.3, 0); }
    HAMMERS.visible = f >= 855 && f < F.CORNERS - 6; { const v = new THREE.Vector3(); ME.hands.R.getWorldPosition(v); HAMMERS.position.copy(v); HAMMERS.rotation.set(0.3 + 0.8 * Math.max(0, Math.sin(f * 0.7)), 0.5, 0.2); }
    // ---------- explainer ----------
    RIVHERO.visible = xr; RIVHERO.userData.r.forEach((r, k) => { r.visible = f >= F.NAIL11 - 4 + k * 3; }); TRACE.forEach((t, k) => t.show(f >= F.TEAR - 4 && f < F.NAIL11 ? sm(F.TEAR - 4 + k * 4, F.TEAR + 10 + k * 4, f) : 0));
    { const shake = f >= F.TEAR - 4 && f < F.NAIL11 ? 0.03 * Math.sin(f * 2) : 0; RIVHERO.rotation.z = shake; }

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const me = (wearing2 ? ME2 : ME).root.position, MEP = [[me.x, me.y, me.z], [me.x, me.y + 1.9, me.z]];
    const mp = MULE.root.position, MP = [[mp.x - 0.7, mp.y, mp.z - 0.7], [mp.x + 0.7, mp.y + 1.7, mp.z + 0.7]];
    const pw = pockW(); const PK = (d = 0.9, side = 0.3, up = 0.15) => ({ pos: [pw.x + side, pw.y + up, pw.z + d], look: [pw.x, pw.y, pw.z], fov: 38 });
    if (sh(0, 52)) {              // 1. hook: nuggets bounce downhill from the ripped pocket, Biscuit gallops after them (wide, push)
      cam = K.fit([...MEP, ...MP, [1.8, 0.2, 1.6]], { yaw: lerp(72, 78, u), pitch: 12, fov: 42 * K.push(u, 0.05), margin: 1.0, maxDist: 7 });
    } else if (sh(52, 112)) {     // 2. follow Biscuit chasing the nuggets toward the creek (track)
      cam = K.fit([...MP, [mp.x + 1.5, 0, mp.z + 1.8], [mp.x - 1, 0.1, mp.z - 1]], { yaw: lerp(10, 0, u), pitch: 12, fov: 42, margin: 1.2, maxDist: 8 });
    } else if (sh(112, 186)) {    // 3. a year of digging rolling for the river (low by the water, nuggets plop in)
      cam = { pos: [lerp(0.6, 1.4, u), 1.5, 0.4], look: [3.0, 0.3, 4.6], fov: 46 }; dof = { focus: 4.5, cinf: 5 };
    } else if (sh(186, 230)) {    // 4. MIST: one week earlier — you sew pants from your old tent (full)
      cam = K.fit([...MEP, [-4.4, 0, -4.6], [-4.4, 2.3, -4.6]], { yaw: lerp(70, 78, u), pitch: 8, fov: 42, margin: 1.12, maxDist: 8 });
    } else if (sh(230, 272)) {    // 5. insert: the tent pocket (with a sugar cube inside)
      cam = PK(0.9, 0.35, 0.2); dof = { focus: 0.95, cinf: 14 };
    } else if (sh(272, 330)) {    // 6. Biscuit smells sugar, wanders over (full two-shot)
      cam = K.fit([...MEP, ...MP], { yaw: lerp(56, 66, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 7 });
    } else if (sh(330, 362)) {    // 7. Chomp. Rip. (medium, punch + shake on rip)
      cam = ofs(K.fit([[me.x, 0.5, me.z], [me.x, 1.6, me.z], [mp.x, 1.2, mp.z]], { yaw: lerp(40, 44, u), pitch: 4, fov: 38 * K.punch(f, F.RIP, 0.16, 6), margin: 1.25, maxDist: 4 }), shk(F.RIP, 0.03));
    } else if (sh(362, 423)) {    // 8. sew it twice. "Perfect." (insert on the double stitches, then out)
      cam = f < 392 ? PK(0.8, 0.25, 0.1) : K.fit([...MEP, ...MP], { yaw: 64, pitch: 6, fov: 40, margin: 1.15, maxDist: 6 }); dof = f < 392 ? { focus: 0.85, cinf: 14 } : null;
    } else if (sh(423, 511)) {    // 9. ten pounds of gold — the corners rip like wet paper, gold pours out (full, push)
      cam = ofs(K.fit([...MEP, ...MP, [me.x + 0.4, 0, me.z + 0.6]], { yaw: lerp(30, 22, u), pitch: 8, fov: 40 * K.push(u, 0.06), margin: 1.15, maxDist: 5 }), shk(F.RIP5, 0.025));
    } else if (sh(511, 583)) {    // 10. a leather patch. "This is a patch." (insert, then full)
      cam = f < 540 ? PK(0.85, 0.3, 0.12) : K.fit([...MEP, ...MP], { yaw: lerp(76, 70, u), pitch: 8, fov: 40, margin: 1.15, maxDist: 6 }); dof = f < 540 ? { focus: 0.9, cinf: 14 } : null;
    } else if (sh(583, 665)) {    // 11. Biscuit bites the patch off and wears it as a hat (full, track to the mule)
      cam = K.fit([...MEP, ...MP], { yaw: lerp(50, 36, e3(u)), pitch: 6, fov: 42, margin: 1.12, maxDist: 6 });
    } else if (sh(665, 740)) {    // 12. a nugget the size of a potato (insert-medium, push)
      cam = f < 700 ? { pos: [pw.x + 0.5, pw.y + 0.4, pw.z + 1.2], look: [pw.x, pw.y, pw.z], fov: 40 } : K.fit([[me.x, 0, me.z], [me.x, 1.9, me.z]], { yaw: 60, pitch: 6, fov: 40 * K.push(u, 0.08), margin: 1.3, maxDist: 4 }); dof = f < 700 ? { focus: 1.35, cinf: 12 } : null;
    } else if (sh(740, 800)) {    // 13. Biscuit pulls: the whole pant leg comes off (full, shake)
      cam = ofs(K.fit([...MEP, ...MP], { yaw: lerp(44, 52, u), pitch: 8, fov: 42, margin: 1.12, maxDist: 6 }), shk(F.OFF9, 0.04));
    } else if (sh(800, 855)) {    // 14. mining in shorts (reaction close-up on "you", sweat)
      cam = K.fit([[me.x, 0.3, me.z], [me.x, 2.0, me.z]], { yaw: lerp(80, 74, u), pitch: 2, fov: 38 * K.push(u, 0.08), margin: 1.35, maxDist: 4 });
    } else if (sh(855, 940)) {    // 15. last try: tiny copper nails — hammering (full, then insert on the pocket)
      cam = f < 905 ? K.fit([...MEP, [me.x + 1.4, 0, me.z + 0.6], [5.2, 0.6, -3.4]], { yaw: lerp(60, 68, u), pitch: 8, fov: 42, margin: 1.12, maxDist: 6 }) : PK(0.75, 0.2, 0.1); dof = f < 905 ? null : { focus: 0.8, cinf: 16 };
    } else if (sh(940, 1033)) {   // 16. x-ray pocket: corners tear here; the nail pins each one shut (orbit)
      const a = lerp(-0.25, 0.15, u); cam = { pos: [Math.sin(a) * 5.2, 1.3, 40 + Math.cos(a) * 5.2], look: [0, 1.25, 40], fov: 40 }; dof = { focus: 5.2, cinf: 6 };
    } else if (sh(1033, 1070)) {  // 17. Biscuit pulls, pulls harder (tug of war, full, shake)
      cam = ofs(K.fit([...MEP, ...MP], { yaw: lerp(20, 28, u), pitch: 6, fov: 42, margin: 1.12, maxDist: 6 }), shk(F.HARDER, 0.02));
    } else if (sh(1070, 1108)) {  // 18. he sits down. It holds. (low, punch on "holds")
      cam = K.fit([...MEP, ...MP], { yaw: lerp(80, 86, u), pitch: 2, fov: 40 * K.punch(f, F.HOLDS, 0.16, 6), margin: 1.15, maxDist: 6 });
    } else if (sh(1108, 1162)) {  // 19. congratulations — you've invented jeans (wide crane up over the camp)
      cam = K.fit([...MEP, ...MP, [-4.4, 2, -4.6], [3.6, 0, -2.4]], { yaw: lerp(70, 88, e3(u)), pitch: lerp(8, 18, u), fov: 44, margin: 1.05, maxDist: 9 });
    } else if (sh(1162, 1221)) {  // 20. those little dots are rivets (insert on the denim pocket, glint)
      cam = PK(0.8, 0.25, 0.12); dof = { focus: 0.85, cinf: 16 };
    } else if (sh(1221, 1278)) {  // 21. Biscuit gets his sugar cube (full two-shot)
      cam = K.fit([...MEP, ...MP], { yaw: lerp(60, 68, u), pitch: 6, fov: 42, margin: 1.15, maxDist: 6 });
    } else {                      // 22. he spits out a nugget — it lands in the gold pan (follow, ends on the clink)
      cam = ofs(K.fit([...MP, [1.4, 0, -3.4], [1.4, 0.4, -3.4], ...MEP], { yaw: lerp(70, 62, u), pitch: 10, fov: 42 * K.punch(f, F.LAND, 0.14, 6), margin: 1.12, maxDist: 6 }), shk(F.LAND, 0.03));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    if (f >= F.LAND && f < F.LAND + 6) K.sparks(f, F.LAND, F.LAND + 5, [1.4, H(1.4, -3.4) + 0.1, -3.4], { dir: [0, 1, 0], rate: 6, speed: 1.5 });
    if (f >= 855 && f < F.CORNERS - 8 && f % 21 < 3) K.sparks(f, f - 1, f + 2, () => pockW(), { dir: [0, 1, 0.6], rate: 4, speed: 1.2 });
    K.nature.fire(f, [1.0, H(1.0, -5.0), -5.0], { size: 0.55 });
    K.mist(f, 180, 12); K.mist(f, 934, 12); K.mist(f, 1102, 12);
    K.badge(f, F.BOUNCED, '40 NUGGETS', { sx: 0.42, sy: 0.17 }, { icon: 'coin', f1: 112 });
    K.badge(f, F.YEAR, '1 YEAR OF DIGGING', { sx: 0.42, sy: 0.17 }, { icon: 'warn', f1: 186 });
    K.badge(f, F.SEW4, 'RUNG 1: STITCH x2', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: 511 });
    K.badge(f, F.LEATHER, 'RUNG 2: PATCH', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: 665 });
    K.badge(f, F.COPPER, 'RUNG 3: COPPER NAILS', { sx: 0.42, sy: 0.17 }, { icon: 'bolt', f1: 940 });
    K.badge(f, F.HOLDS, 'IT HOLDS', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'check', f1: 1108 });
    K.badge(f, F.RIVETS, 'RIVETS', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: 1221 });
    K.emote(f, F.SMELLS, 'heart', () => { const h = muleHead(); return [h.x, h.y + 0.5, h.z]; }, { dur: 26 });
    K.emote(f, F.RIP, 'bang', ME, { dur: 22 });
    K.emote(f, F.HAT7, 'stars', () => { const h = muleHead(); return [h.x, h.y + 0.6, h.z]; }, { dur: 24 });
    K.emote(f, F.SHORTS, 'sweat', ME, { dur: 30 });
    K.emote(f, F.HOLDS, 'qbang', () => { const h = muleHead(); return [h.x, h.y + 0.6, h.z]; }, { dur: 26 });
    const Lt = xr ? K.light('night', { az: 120, el: 50, exposure: 1.2, ink: 0.4, cardTint: '#e0e8ff' }) : K.light('golden', { az: 60, el: 30, exposure: 1.1, sat: 0.9, ink: 0.5 });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
