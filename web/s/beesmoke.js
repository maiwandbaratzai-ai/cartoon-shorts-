// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "He Bet He Could Rob a Beehive in Socks" — invented story, engine 3: The Bet (SCRIPTS.md §000).
// Ferdinand ("Smoke is for sausages!") bets a cheese wheel he can rob Lulu's hive (40,000 bees). Socks: four seconds, the
// duck pond. A giant sunflower costume: two hundred bees move in. A suit of armor: the bees get inside; he clanks into the
// pond like a dropped saucepan. Bruno the bear tries too: up a tree, no spoonful. Tiny Lulu puffs smoke: every bee dives
// headfirst into the honey (smoke = forest fire, they might have to move, so they pack a lunch: too full to sting).
// Ferdinand pays the cheese, gargling from the pond; Bruno gets his spoonful, then borrows the smoker.
import { TOTAL, LINES, wf } from './beesmoke_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, TER, F = {}, FERD, FERDA, LULU, BRUNO, DUCKS = [], HIVE, SMOKER, FLOWER, CHEESE, POND, BEES = {}, XR = {}, SPOON, TREEP, SIGN;
const H = (x, z) => (TER ? TER.h(x, z) : 0);
const HV = [0, 0, 0];                // Lulu's hive
const ENT = [0, 0.95, 0.62];         // hive entrance
const PD = [-5.6, 4.6];              // pond centre
const FS = [-0.9, 1.4];              // Ferdinand's spot in front of the hive
const BUSH = [5.0, 2.2];             // Bruno's bush
const TR = [6.4, -1.6];              // the tree Bruno climbs
const TBL = [3.2, 3.6];              // the bet table (cheese)
const LS = [1.7, 1.1];               // Lulu's spot
const NB = 220;

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { BET: W(0, 'bet'), CHEESE: W(0, 'cheese'), ROB: W(0, 'rob'), SOCKS: W(0, 'socks'),
      FORTY: W(1, 'forty'), HIVE: W(1, 'lulus'), HATED: W(1, 'hated'), SMOKE1: W(2, 'smoke'), SAUS: W(2, 'sausages'), SNIFFED: W(2, 'ferdinand'), SMILED: W(2, 'smiled'),
      BRUNO: W(3, 'bruno'), BUSH: W(3, 'bush'), SPOON1: W(3, 'spoonful'),
      SOCKS2: W(4, 'socks'), FOUR: W(4, 'four'), CHASED: W(4, 'chased'), POND1: W(4, 'pond'),
      DRESSED: W(5, 'dressed'), SUNFLOWER: W(5, 'sunflower'), TWOH: W(5, 'two'), MOVED: W(5, 'moved'),
      ARMOR: W(6, 'armor'), INSIDE: W(6, 'inside'), CLANKED: W(7, 'clanked'), POND2: W(7, 'pond'), SAUCEPAN: W(7, 'saucepan'),
      BTRIED: W(8, 'bruno'), TREE: W(8, 'tree'), NOSPOON: W(8, 'spoonful'), HOW: W(9, 'how'), WALK: W(9, 'walk'),
      PUFFED: W(10, 'puffed'), DOVE: W(10, 'dove'), HONEY: W(10, 'honey'), FIRE: W(11, 'fire'), MOVE: W(11, 'move'), PACK: W(12, 'pack'), STUFF: W(12, 'stuff'), FULL: W(12, 'full'),
      PAID: W(13, 'paid'), SAUS2: W(13, 'sausages'), GARGLED: W(13, 'gargled'), BGOT: W(14, 'bruno'), SPOON2: W(14, 'spoonful'), BORROWED: W(14, 'borrowed'), SMOKER: W(14, 'smoker') };
    // ================= hillside meadow =================
    TER = N.terrain({ w: 160, d: 160, hills: 3, colors: ['#5f8a3a', '#4c7a30', '#7a6a44'], keep: [[-9, 9, -5, 8]], seed: 31 });
    N.mountains({ radius: 95, count: 10, h: 22, arc: [Math.PI * 1.0, Math.PI * 2.0], seed: 4 });
    N.scatter({ x0: -34, x1: 30, z0: -30, z1: 22, h: H, kinds: { grass: 12000, grass2: 7000, flower: 900, flowerR: 300, flowerW: 500, flowerP: 400, pebble: 700, stone: 60, twig: 200, mushroom: 50, fern: 160, leaf: 300 },
      avoid: [[PD[0] - 3.9, PD[0] + 3.9, PD[1] - 2.9, PD[1] + 2.9], [-1.2, 1.2, -0.9, 0.9]], clump: true, seed: 3 });
    for (let k = 0; k < 16; k++) { const x = -40 + k * 5.5, z = -16 - (k % 3) * 4; const t = S.tree({ h: 4.5 + (k % 3), seed: k + 8 }); t.position.set(x, H(x, z), z); }
    { const t = S.tree({ h: 6.5, seed: 77 }); t.position.set(TR[0], H(TR[0], TR[1]), TR[1]); TREEP = t; }
    for (let i = 0; i < 10; i++) { const x = -24 + i * 5, z = 10 + (i % 3) * 3; if (Math.abs(x - BUSH[0]) < 2) continue; N.bush({ x, y: H(x, z), z, size: 1 + (i % 3) * 0.3, seed: i + 2 }); }
    N.bush({ x: BUSH[0] + 0.5, y: H(BUSH[0], BUSH[1]), z: BUSH[1] - 0.4, size: 1.7, seed: 41 });
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; N.rock({ x: PD[0] + Math.cos(a) * 3.8, y: H(PD[0], PD[1]) - 0.05, z: PD[1] + Math.sin(a) * 2.8, size: 0.35 + (i % 3) * 0.15, seed: i + 3 }); }
    // pond with reeds and lily pads + ducks
    POND = N.water({ w: 7.4, d: 5.4, y: H(PD[0], PD[1]) + 0.04, x: PD[0], z: PD[1], seg: 40, waves: 0.04, color: '#5ab4c8', deep: '#1a5a7a' });
    N.scatter({ x0: PD[0] - 3.8, x1: PD[0] + 3.8, z0: PD[1] - 2.8, z1: PD[1] + 2.8, h: (x, z) => H(x, z) + 0.06, kinds: { lily: 40, reed: 160, cattail: 60 }, avoid: [[PD[0] - 2.6, PD[0] + 2.6, PD[1] - 1.6, PD[1] + 1.6]], seed: 9 });
    for (let k = 0; k < 2; k++) DUCKS.push(K.animal('duck', { name: 'pduck' + k, scale: 0.9, seed: k }));
    const STAT = K.group();
    // Lulu's cottage, a picket fence, a row of smaller hives, the bet table with signs
    { const c = S.building({ w: 6, d: 5, floors: 1, color: '#e8c88a', gable: 'pitched', shop: null, shutters: '#2a6a4a', flowers: true, seed: 12 }, STAT); c.position.set(-9, H(-9, -9), -9); c.rotation.y = 0.35; }
    for (let x = -12; x <= 12; x += 0.5) { const z = -4.5; K.rbox(0.09, 0.9, 0.04, 0.02, K.paint('#f4efe4', { rough: 0.5 }), x, H(x, z) + 0.45, z, STAT); }
    for (const y of [0.3, 0.7]) K.slab(-12, 12.2, H(0, -4.5) + y, H(0, -4.5) + y + 0.07, -4.53, -4.47, K.paint('#f4efe4', { rough: 0.5 }), STAT);
    const hiveAt = (x, z, s, col, parent) => { const g = K.group(parent); g.position.set(x, H(x, z), z); g.scale.setScalar(s);
      K.rbox(0.9, 0.35, 0.9, 0.04, K.mat('wood', '#6a4428'), 0, 0.18, 0, g); for (const [a, b] of [[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]]) K.cyl(0.04, 0.04, 0.35, K.mat('wood', '#4a2a18'), a, 0, b, g, 6);
      for (let k = 0; k < 3; k++) { K.rbox(1.0, 0.36, 1.0, 0.04, K.paint(col[k % col.length], { rough: 0.35 }), 0, 0.56 + k * 0.38, 0, g); K.rbox(1.02, 0.03, 1.02, 0.01, K.gold({ rough: 0.4 }), 0, 0.74 + k * 0.38, 0, g); }
      K.rbox(1.2, 0.1, 1.2, 0.03, K.paint('#d8d0c0', { metal: 0.3, rough: 0.35 }), 0, 1.72, 0, g); const rf = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.3, 4), K.paint('#c0392b', { rough: 0.3 })); rf.rotation.y = Math.PI / 4; rf.position.y = 1.92; g.add(rf);
      K.rbox(0.5, 0.04, 0.2, 0.01, K.mat('wood', '#8a5a34'), 0, 0.4, 0.58, g); K.rbox(0.36, 0.06, 0.03, 0.01, K.paint('#1a1a1a'), 0, 0.44, 0.505, g); return g; };
    for (let k = 0; k < 5; k++) hiveAt(-4.5 + k * 2.2, -3.3, 0.75, [['#f2c230', '#f4ead2'], ['#2a8aa8', '#f4ead2'], ['#e87a8a', '#f4ead2'], ['#8ac86a', '#f4ead2'], ['#c8a0e8', '#f4ead2']][k], STAT);
    { K.rbox(1.6, 0.08, 0.9, 0.03, K.mat('wood', '#8a5a34'), TBL[0], H(TBL[0], TBL[1]) + 0.8, TBL[1], STAT); for (const [a, b] of [[-0.7, -0.35], [0.7, -0.35], [-0.7, 0.35], [0.7, 0.35]]) K.cyl(0.04, 0.04, 0.8, K.mat('wood', '#5a3a22'), TBL[0] + a, H(TBL[0], TBL[1]), TBL[1] + b, STAT, 8);
      for (let k = 0; k < 4; k++) { const jx = TBL[0] - 0.55 + k * 0.22; K.cyl(0.07, 0.07, 0.18, K.glass(), jx, H(TBL[0], TBL[1]) + 0.84, TBL[1] + 0.25, STAT, 14); K.cyl(0.062, 0.062, 0.15, K.paint('#e89a1a', { rough: 0.15 }), jx, H(TBL[0], TBL[1]) + 0.845, TBL[1] + 0.25, STAT, 14); K.cyl(0.075, 0.075, 0.04, K.paint('#c0392b'), jx, H(TBL[0], TBL[1]) + 1.02, TBL[1] + 0.25, STAT, 14); }
      SIGN = S.board("THE BET:|1 CHEESE", 1.2, 0.7, { frame: '#7a2e34', bg: '#f4ead2', fg: '#7a2e34' }, STAT); SIGN.position.set(TBL[0] + 1.3, H(TBL[0] + 1.3, TBL[1]), TBL[1] - 0.4); SIGN.rotation.y = -0.4; SIGN.scale.setScalar(0.75); }
    { const sg = S.board("LULU'S|HONEY", 1.6, 0.9, { frame: '#e89a1a', bg: '#2a1a12', fg: '#f2c230' }, STAT); sg.position.set(-3.2, H(-3.2, -0.8), -0.8); sg.rotation.y = 0.3; sg.scale.setScalar(0.8); }
    { const sg = S.board('BEWARE|OF BEES', 1.3, 0.8, { frame: '#2a2a30', bg: '#f2c230', fg: '#2a2a30' }, STAT); sg.position.set(2.6, H(2.6, -1.4), -1.4); sg.rotation.y = -0.4; sg.scale.setScalar(0.7); }
    S.bake(STAT);
    // ================= hero prop: Lulu's hive (glossy painted boxes, gold trim, landing board, nameplate) =================
    HIVE = hiveAt(HV[0], HV[2], 1.0, ['#f2c230', '#e89a1a', '#f2c230'], sc);
    { const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.14), S.textMat('LULU', { bg: '#2a1a12', fg: '#f2c230', w: 160, h: 44, border: false })); pl.position.set(0, 1.3, 0.505); HIVE.add(pl);
      for (let k = 0; k < 8; k++) K.sphere(0.03, K.gold(), -0.45 + k * 0.13, 1.66, 0.51, HIVE); }
    HIVE.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    // x-ray: glowing comb frames inside the hive
    XR.box = K.holoBox(1.05, 1.15, 1.05, HV[0], 0.94, HV[2]); XR.frames = []; for (let k = 0; k < 5; k++) { const fr = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.9, 0.85), K.holo('#ffc040')); fr.position.set(-0.36 + k * 0.18, 0.94, 0); sc.add(fr); XR.frames.push(fr); }
    XR.bees = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffd040' }), 60); XR.bees.frustumCulled = false; sc.add(XR.bees);
    XR.cases = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.045, 0.02), new THREE.MeshBasicMaterial({ color: '#c06a2a' }), 20); XR.cases.frustumCulled = false; sc.add(XR.cases);
    // ================= the smoker (copper can, bellows, spout) =================
    SMOKER = K.group(); { K.cyl(0.11, 0.11, 0.32, K.gold({ color: '#c87a4a', rough: 0.3 }), 0, -0.05, 0, SMOKER, 20); const sp = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.18, 16), K.gold({ color: '#c87a4a', rough: 0.3 })); sp.position.y = 0.36; SMOKER.add(sp);
      K.cyl(0.025, 0.02, 0.08, K.chrome(), 0, 0.46, 0, SMOKER, 8); K.rbox(0.05, 0.26, 0.18, 0.02, K.mat('wood', '#8a5a34'), -0.16, 0.08, 0, SMOKER); const bel = K.rbox(0.04, 0.2, 0.16, 0.03, K.paint('#7a2e34', { rough: 0.6 }), -0.2, 0.08, 0, SMOKER); void bel;
      for (const y of [-0.15, 0.1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.008, 6, 20), K.chrome()); r.rotation.x = Math.PI / 2; r.position.y = y; SMOKER.add(r); } }
    // the sunflower costume (follows Ferdinand's head)
    FLOWER = K.group(); { const ctr = K.cyl(0.32, 0.32, 0.08, K.mat('grime', '#5a3a1a'), 0, 0, 0, FLOWER, 24); ctr.rotation.x = Math.PI / 2; for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; const pt = K.sphere(0.12, K.paint('#f2c230', { rough: 0.5 }), Math.cos(a) * 0.48, Math.sin(a) * 0.48, -0.02, FLOWER, 1.5, 0.6, 0.3); pt.rotation.z = a; }
      const st = K.cyl(0.05, 0.05, 1.3, K.paint('#3a8a3a'), 0, -1.6, -0.12, FLOWER, 8); void st; for (const s of [-1, 1]) { const lf = K.sphere(0.2, K.paint('#4a9a3a'), s * 0.32, -1.1, -0.1, FLOWER, 1.6, 0.4, 0.5); lf.rotation.z = s * 0.5; } }
    CHEESE = K.group(); { const w = K.cyl(0.42, 0.42, 0.28, K.paint('#f2c230', { rough: 0.45 }), 0, 0, 0, CHEESE, 32); w.rotation.x = Math.PI / 2; for (let k = 0; k < 7; k++) { const h = K.sphere(0.04, K.paint('#c89a20'), Math.cos(k) * 0.25, Math.sin(k * 1.7) * 0.25, 0.14, CHEESE); void h; } const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.12), S.textMat('PRIZE', { bg: '#c0392b', fg: '#fff', w: 120, h: 48, border: false })); lb.position.set(0, 0, 0.145); CHEESE.add(lb); }
    SPOON = K.group(); { K.cyl(0.012, 0.012, 0.3, K.chrome(), 0, 0.15, 0, SPOON, 8); K.sphere(0.05, K.chrome(), 0, 0.32, 0, SPOON, 1, 0.4, 1.3); K.sphere(0.035, K.paint('#e89a1a', { rough: 0.1 }), 0, 0.34, 0, SPOON); }
    // bees: yellow bodies + dark tails + white wings (instanced)
    BEES.body = new THREE.InstancedMesh(new THREE.SphereGeometry(0.055, 10, 8), K.paint('#f2c230', { rough: 0.4 }), NB);
    BEES.tail = new THREE.InstancedMesh(new THREE.SphereGeometry(0.04, 8, 6), K.paint('#1a1410', { rough: 0.4 }), NB);
    BEES.wing = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.09, 0.05), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.7, side: THREE.DoubleSide }), NB);
    for (const m of Object.values(BEES)) { m.frustumCulled = false; sc.add(m); }
    K.lamp(-9 + 2, 1.6, -9 + 3, { color: '#ffc070', intensity: 6, distance: 8, flicker: 0.05, glowS: 0.6 });
    // ================= cast =================
    FERD = K.stick({ jacket: '#7a4a9a', vest: '#f2e2c0', bowtie: '#c0392b', moustache: '#3a2418', hairStyle: 'spiky', hair: '#3a2418', pants: '#2c3e5a', boots: '#f4f4f0', belt: '#3a2418' }, { key: 'ferd' });
    FERDA = K.stick({ jacket: '#a8acb4', pants: '#8a8e96', hat: 'helmet', hatColor: '#c8ccd2', gloves: '#8a8e96', boots: '#6a6e76', belt: '#5a5e66', badge: true, moustache: '#3a2418' }, { key: 'ferda' });
    LULU = K.stick({ jacket: '#f2e2c0', apron: '#f4ead2', hat: 'cowboy', hatColor: '#e8d098', hairStyle: 'bun', hair: '#d8d0c8', glasses: true, scarf: '#e89a1a', boots: '#5a3a22', build: 'stout' }, { key: 'lulu' });
    BRUNO = K.animal('bear', { name: 'bruno', scale: 1.0, seed: 3 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    POND.update(f);
    const pondY = H(PD[0], PD[1]);
    // ---------- Ferdinand ----------
    let fp = { x: FS[0], z: FS[1], yaw: -2.6, y: 0 }, fmode = null, inPond = false;
    if (f < F.FORTY - 4) { const t = sm(0, F.FORTY - 4, f); fp = { x: lerp(-1.9, FS[0], t), z: lerp(2.7, FS[1], t), yaw: Math.atan2(FS[0] + 1.9, FS[1] - 2.7) }; fmode = 'sneak'; }
    if (f >= F.CHASED - 4 && f < LINES[5][0] - 6) { const t = sm(F.CHASED - 4, F.POND1 + 4, f); fp = { x: lerp(FS[0], PD[0] + 0.6, t), z: lerp(FS[1], PD[1] - 0.3, t), yaw: Math.atan2(PD[0] - FS[0], PD[1] - FS[1]) }; fmode = t < 1 ? 'run' : null; if (f > F.POND1 + 4) inPond = true; }
    if (f >= LINES[5][0] - 6 && f < LINES[6][0] - 6) fp = { x: FS[0] - 0.2, z: FS[1] + 0.1, yaw: -2.7 };
    const armor = f >= LINES[6][0] - 6 && f < F.CLANKED + 40;
    if (f >= LINES[6][0] - 6) { fp = { x: FS[0], z: FS[1], yaw: -2.6 }; }
    if (f >= F.CLANKED - 4) { const t = sm(F.CLANKED - 4, F.POND2 + 2, f); fp = { x: lerp(FS[0], PD[0] + 0.4, t), z: lerp(FS[1], PD[1], t), yaw: Math.atan2(PD[0] - FS[0], PD[1] - FS[1]) }; fmode = t < 1 ? 'run' : null; if (t >= 1) inPond = true; }
    if (f >= F.CLANKED + 40) { fp = { x: PD[0] + 0.8, z: PD[1] - 0.2, yaw: 0.6 }; inPond = true; }
    const fk = [[0, 'sneak', { expr: 'grin' }], [F.SOCKS - 2, 'sneak', { expr: 'smug' }], [F.HATED - 2, 'scared', { expr: 'nervous', sweat: true }], [F.SMOKE1 - 3, 'hips', { expr: 'smug', talk: true }], [F.SMILED, 'cross', { expr: 'smug' }],
      [F.CHASED - 4, 'run', { expr: 'scared', sweat: true }], [F.POND1 + 4, 'panic', { expr: 'dazed' }],
      [LINES[5][0] - 6, 'cheer', { expr: 'grin' }], [F.MOVED - 2, 'cheer', { expr: 'nervous', sweat: true }],
      [LINES[6][0] - 6, 'hips', { expr: 'proud' }], [F.INSIDE - 2, 'panic', { expr: 'scared', sweat: true }], [F.CLANKED - 4, 'run', { expr: 'scared' }], [F.POND2 + 2, 'panic', { expr: 'dazed' }],
      [F.HOW - 4, 'idle', { expr: 'confused' }], [F.PUFFED, 'shock', { expr: 'shock' }], [F.PAID - 3, 'reach', { expr: 'sad' }], [F.SAUS2 - 3, 'shrug', { expr: 'pained', talk: true }], [F.BGOT, 'facepalm', { expr: 'pained' }]];
    const fA = T.act(f, fk, { seed: 3, blink: blink(3) });
    if (fmode === 'run') { fA.opts.mode = 'run'; fA.opts.phase = (f / 30 * 2.6) % 1; }
    const fy = inPond ? pondY - 0.95 + 0.04 * Math.sin(f * 0.2) : H(fp.x, fp.z);
    (armor ? FERDA : FERD).set(fA, { ...fp, y: fy }); (armor ? FERD : FERDA).root.visible = false;
    const FR = armor ? FERDA : FERD; FR.root.updateMatrixWorld(true);
    const fh = new THREE.Vector3(); FR.head.getWorldPosition(fh);
    // sunflower costume
    FLOWER.visible = f >= LINES[5][0] - 6 && f < LINES[6][0] - 6; if (FLOWER.visible) { FLOWER.position.set(fh.x, fh.y, fh.z); FLOWER.rotation.y = fp.yaw; FLOWER.scale.setScalar(e3((f - F.SUNFLOWER + 6) / 8) * 1.0 + 0.001); }
    // ---------- Lulu ----------
    let lp = { x: LS[0], z: LS[1], yaw: -1.2 };
    if (f >= F.WALK - 6 && f < F.PAID - 10) { const t = sm(F.WALK - 6, F.PUFFED - 4, f); lp = { x: lerp(LS[0], 0.55, t), z: lerp(LS[1], 1.25, t), yaw: lerp(-1.2, Math.PI, t) }; }
    if (f >= F.PAID - 10) lp = { x: 2.3, z: 2.0, yaw: -0.9 };
    const lk = [[0, 'hips', { expr: 'smile', R: [0.35, -0.2, 'open'] }], [F.SMILED - 3, 'hips', { expr: 'grin' }], [F.SOCKS2, 'clap', { expr: 'laugh' }], [F.MOVED, 'facepalm', { expr: 'smile' }], [F.SAUCEPAN, 'shrug', { expr: 'grin' }],
      [F.WALK - 6, 'stroll', { expr: 'smile' }], [F.PUFFED - 4, 'reach', { expr: 'smile', R: [0.6, -0.3, 'open', true] }], [F.FIRE, 'point', { expr: 'grin' }], [F.PACK, 'reach', { expr: 'smile', R: [0.4, -0.6, 'open'] }], [F.PAID - 3, 'reach', { expr: 'grin', R: [0.6, -0.2, 'open', true] }], [F.BORROWED, 'shock', { expr: 'shock' }]];
    const lA = T.act(f, lk, { seed: 5, blink: blink(5) });
    if (f >= F.WALK - 6 && f < F.PUFFED - 4) { lA.opts.mode = 'stroll'; lA.opts.phase = (f / 30 * 1.6) % 1; }
    LULU.set(lA, { ...lp, y: H(lp.x, lp.z) }); LULU.root.updateMatrixWorld(true);
    // the smoker in Lulu's hand, later Bruno's paw
    const lh = new THREE.Vector3(); LULU.hands.R.getWorldPosition(lh);
    const bearHas = f >= F.BORROWED - 2;
    // ---------- Bruno ----------
    let bp = { x: BUSH[0] - 0.4, z: BUSH[1] + 0.9, yaw: -1.3, mode: 'sit', y: 0, expr: 'neutral' };
    if (f >= F.SPOON1 - 4 && f < LINES[4][0]) bp.expr = 'happy';
    if (f >= F.BTRIED - 6 && f < F.TREE - 4) { const t = sm(F.BTRIED - 6, F.TREE - 6, f); bp = { x: lerp(BUSH[0], 0.9, t), z: lerp(BUSH[1], 1.0, t), yaw: -2.2, mode: 'walk', y: 0, expr: 'happy' }; }
    if (f >= F.TREE - 4 && f < F.HOW - 4) { const t = sm(F.TREE - 4, F.TREE + 10, f); bp = { x: lerp(0.9, TR[0] - 0.2, t), z: lerp(1.0, TR[1] + 0.5, t), yaw: 1.0, mode: t < 1 ? 'run' : 'beg', y: lerp(0, 3.2, sm(F.TREE + 6, F.TREE + 14, f)), expr: 'shock' }; }
    if (f >= F.HOW - 4 && f < F.BGOT - 6) bp = { x: TR[0] - 0.2, z: TR[1] + 0.5, yaw: -2.0, mode: 'beg', y: 3.2, expr: 'sad' };
    if (f >= F.BGOT - 6) bp = { x: 0.9, z: 1.15, yaw: -2.6, mode: f < F.BORROWED - 2 ? 'eat' : 'beg', y: 0, expr: 'happy' };
    BRUNO.set(f, { ...bp, y: H(bp.x, bp.z) + bp.y });
    BRUNO.root.updateMatrixWorld(true);
    const bpaw = new THREE.Vector3(0.0, 1.25, 0.55); BRUNO.root.localToWorld(bpaw);
    SMOKER.position.copy(bearHas ? bpaw : lh); SMOKER.rotation.set(bearHas ? -0.5 : -0.3, lp.yaw, f >= F.PUFFED - 4 && f < F.FIRE ? -0.6 : 0.2);
    const spout = new THREE.Vector3(0, 0.48, 0); SMOKER.localToWorld(spout);
    SPOON.visible = f >= F.BGOT - 6 && f < F.BORROWED - 2; SPOON.position.set(bp.x + Math.sin(bp.yaw) * 0.7, H(bp.x, bp.z) + 0.95 + 0.06 * Math.sin(f * 0.3), bp.z + Math.cos(bp.yaw) * 0.7); SPOON.rotation.z = 0.6;
    // ducks paddling
    DUCKS.forEach((d, k) => { const a = f * 0.006 + k * 3; d.set(f + k * 20, { x: PD[0] + Math.cos(a) * 2.2 * (k ? 0.6 : 1), z: PD[1] + Math.sin(a) * 1.3, y: pondY + 0.0, yaw: a + Math.PI, mode: 'stand' }); });
    // cheese: on the table, then rolls to Lulu on "paid"
    const ct = sm(F.PAID - 2, F.PAID + 24, f); CHEESE.position.set(lerp(TBL[0] - 0.2, lp.x + 0.5, ct), H(TBL[0], TBL[1]) + lerp(1.26, 0.42, sm(0, 0.3, ct)) + 0.25 * Math.sin(Math.PI * clamp(ct * 3.3, 0, 1)), lerp(TBL[1], lp.z + 0.5, ct)); CHEESE.rotation.set(0, -0.8, -ct * 9);
    // ---------- bees ----------
    const hiveC = [ENT[0], ENT[1] + 0.3, ENT[2] + 0.2];
    let C = hiveC, R = 1.3, shown = NB * 0.35, hide = 1;
    if (f >= F.FORTY - 4 && f < F.CHASED - 4) { C = [lerp(hiveC[0], fh.x, 0.45), 1.5, lerp(hiveC[2], fh.z, 0.45)]; R = 1.2; shown = NB; }
    if (f >= F.CHASED - 4 && f < LINES[5][0] - 6) { const lag = Math.max(0, f - 8); C = [fh.x + 0.2, fh.y + 0.4, fh.z]; R = 0.8; shown = NB; void lag; if (f > F.POND1 + 10) { C = [PD[0] + 0.6, pondY + 1.0, PD[1] - 0.3]; R = 1.0; } }
    if (f >= LINES[5][0] - 6 && f < LINES[6][0] - 6) { C = [fh.x, fh.y, fh.z + 0.05]; R = lerp(1.2, 0.5, sm(F.TWOH - 6, F.MOVED + 6, f)); shown = NB * lerp(0.3, 1, sm(F.TWOH - 6, F.MOVED, f)); }
    if (armor) { C = [fh.x, fh.y - 0.4, fh.z]; R = lerp(1.0, 0.05, sm(F.ARMOR, F.INSIDE + 4, f)); shown = NB; hide = f > F.INSIDE + 6 ? 0 : 1; }
    if (f >= F.BTRIED - 6 && f < F.HOW - 4) { C = [BRUNO.root.position.x, BRUNO.root.position.y + 1.4, BRUNO.root.position.z]; R = 1.0; shown = NB * 0.8; hide = 1; }
    if (f >= F.HOW - 4 && f < F.PUFFED) { C = hiveC; R = 1.4; shown = NB; }
    if (f >= F.PUFFED) { const t = sm(F.PUFFED, F.HONEY + 6, f); C = [ENT[0], ENT[1] + 0.05, ENT[2]]; R = lerp(1.4, 0.0, t); shown = NB * (1 - t) + NB * 0.15 * sm(F.PAID, F.PAID + 20, f); hide = 1; if (f > F.PAID) { C = hiveC; R = 1.6; } }
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(1, 1, 1), pv = new THREE.Vector3(), eu = new THREE.Euler();
    let nb = 0;
    for (let k = 0; k < NB; k++) { if (k >= shown || !hide) continue; const ph = hash(k) * 6.28, w = 0.08 + hash(k + 3) * 0.06, t = f * w + ph;
      const rr = R * (0.4 + 0.6 * hash(k + 7)); pv.set(C[0] + Math.cos(t) * rr + Math.sin(t * 1.7) * 0.1, C[1] + Math.sin(t * 1.3 + k) * rr * 0.6, C[2] + Math.sin(t) * rr + Math.cos(t * 1.3) * 0.1);
      const hd = t + Math.PI / 2; eu.set(0, -hd, 0); q.setFromEuler(eu); sv.set(1.2, 1, 1); m4.compose(pv, q, sv); BEES.body.setMatrixAt(nb, m4);
      const tp = pv.clone().add(new THREE.Vector3(Math.cos(hd) * -0.05, 0, Math.sin(hd) * 0.05)); m4.compose(tp, q, new THREE.Vector3(1, 1, 1)); BEES.tail.setMatrixAt(nb, m4);
      eu.set(-Math.PI / 2 + 0.6 * Math.sin(f * 2.5 + k), -hd, 0); q.setFromEuler(eu); m4.compose(pv.clone().add(new THREE.Vector3(0, 0.05, 0)), q, new THREE.Vector3(1, 1, 1)); BEES.wing.setMatrixAt(nb, m4); nb++; }
    for (const m of Object.values(BEES)) { m.count = nb; m.instanceMatrix.needsUpdate = true; }
    // ---------- x-ray: bees packing lunches inside the hive ----------
    const xray = f >= F.FIRE - 6 && f < F.PAID - 4; XR.box.visible = xray; XR.frames.forEach((fr) => { fr.visible = xray; });
    const fat = 1 + 0.9 * sm(F.STUFF - 4, F.FULL + 6, f);
    let nx = 0, nc = 0; if (xray) for (let k = 0; k < 60; k++) { const fx = -0.4 + (k % 5) * 0.2, y = 0.5 + hash(k + 1) * 0.85, z = 0.3 + hash(k + 2) * 0.25; pv.set(HV[0] + fx + 0.02 * Math.sin(f * 0.3 + k), y, HV[2] + z); sv.set(fat, fat, fat); m4.compose(pv, new THREE.Quaternion(), sv); XR.bees.setMatrixAt(nx++, m4);
      if (k % 3 === 0 && nc < 20 && f >= F.MOVE - 4) { pv.y -= 0.07 * fat; m4.compose(pv, new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)); XR.cases.setMatrixAt(nc++, m4); } }
    XR.bees.count = nx; XR.cases.count = nc; XR.bees.instanceMatrix.needsUpdate = true; XR.cases.instanceMatrix.needsUpdate = true;
    HIVE.traverse((o) => { if (o.isMesh && o.material && !o.userData.keepOpaque) { o.visible = !xray || o.position.y > 1.7 || o.position.y < 0.4; } });
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const B = (x, z, h = 1.9) => [[x, H(x, z), z], [x, H(x, z) + h, z]];
    const L = LINES, s0 = (i) => L[i][0] - 4;
    const fpos = [fp.x, fp.z];
    if (sh(0, 50)) {             // 1. hook: Ferdinand tiptoes in his socks toward the buzzing hive (wide, push)
      cam = K.fit([...B(fpos[0], fpos[1]), ...B(0, 0, 2.1)], { yaw: lerp(92, 98, u), pitch: 8, fov: 40 * K.push(u, 0.06), margin: 1.2, maxDist: 7 }); dof = { focus: 5, cinf: 5 };
    } else if (sh(50, s0(1))) {  // 2. insert: the socks, tiptoe (low)
      cam = { pos: [fp.x + 1.3, 0.28, fp.z + 1.1], look: [fp.x, 0.15, fp.z], fov: 50 }; dof = { focus: 1.7, cinf: 14 };
    } else if (sh(s0(1), F.HATED - 4)) { // 3. forty thousand bees rise out of the hive (low angle on the hive, crane up)
      cam = { pos: [1.6, lerp(0.6, 1.2, e3(u)), 3.4], look: [0, lerp(1.2, 1.7, e3(u)), 0], fov: 50 }; dof = { focus: 3.6, cinf: 6 };
    } else if (sh(F.HATED - 4, s0(2))) { // 4. ...and they hated visitors (the swarm turns on Ferdinand: two-shot)
      cam = K.fit([...B(FS[0], FS[1]), [0, 2.4, 0], [0, 0, 0]], { yaw: lerp(40, 30, u), pitch: 6, fov: 40 * K.punch(f, F.HATED, 0.1, 6), margin: 1.2, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(s0(2), F.SMILED - 4)) { // 5. "Smoke is for sausages!" Ferdinand sniffs (medium on him)
      cam = K.fit([[FS[0], 0.7, FS[1]], [FS[0], 2.05, FS[1]]], { yaw: lerp(62, 56, u), pitch: 4, fov: 36 * K.push(u, 0.07), margin: 1.45, maxDist: 4 }); dof = { focus: 2.8, cinf: 10 };
    } else if (sh(F.SMILED - 4, s0(3))) { // 6. Lulu just smiles (she holds the smoker; table with the cheese bet behind)
      cam = K.fit([...B(LS[0], LS[1], 1.8), [TBL[0], 1.2, TBL[1]]], { yaw: lerp(70, 62, u), pitch: 6, fov: 38, margin: 1.25, maxDist: 6 }); dof = { focus: 3.5, cinf: 8 };
    } else if (sh(s0(3), s0(4))) { // 7. Bruno the bear in the bush wants one spoonful (glide from the bush to the honey jars)
      cam = K.fit([[BUSH[0] - 0.8, 0, BUSH[1]], [BUSH[0] + 0.8, 1.8, BUSH[1]], [TBL[0], 1.1, TBL[1]]], { yaw: lerp(55, 75, e3(u)), pitch: 8, fov: 40, margin: 1.2, maxDist: 7 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(s0(4), F.CHASED - 4)) { // 8. the socks lasted four seconds (wide: the swarm blooms)
      cam = K.fit([...B(FS[0], FS[1]), [0, 2.2, 0], [PD[0], 0, PD[1]]], { yaw: lerp(78, 86, u), pitch: 12, fov: 44, margin: 1.1, maxDist: 10 }); dof = { focus: 6, cinf: 5 };
    } else if (sh(F.CHASED - 4, s0(5))) { // 9. the bees chase him into the duck pond (tracking, splash, shake)
      cam = ofs(K.fit([...B(fp.x, fp.z), [PD[0], 0, PD[1]], [PD[0] + 2, 0, PD[1]]], { yaw: lerp(60, 72, u), pitch: 10, fov: 44 * K.punch(f, F.POND1 + 4, 0.1, 6), margin: 1.15, maxDist: 9 }), [...K.shake(f, F.POND1 + 4, 0.04, 7), 0]); cam.mb = 1; dof = { focus: 6, cinf: 5 };
    } else if (sh(s0(5), F.TWOH - 4)) { // 10. mist -> he dressed as a giant sunflower (full shot)
      cam = K.fit([...B(fp.x, fp.z, 2.6)], { yaw: lerp(96, 88, u), pitch: 6, fov: 38, margin: 1.4, maxDist: 5 }); dof = { focus: 3.5, cinf: 8 };
    } else if (sh(F.TWOH - 4, s0(6))) { // 11. two hundred bees moved in (push in on the flower full of bees)
      cam = K.fit([[fh.x, fh.y - 1.0, fh.z], [fh.x, fh.y + 0.7, fh.z]], { yaw: lerp(80, 74, u), pitch: 4, fov: 38 * K.push(u, 0.1), margin: 1.5, maxDist: 4 }); dof = { focus: 2.8, cinf: 10 };
    } else if (sh(s0(6), F.INSIDE - 4)) { // 12. so he wore a suit of armor (low angle, heroic)
      cam = K.fit([...B(fp.x, fp.z, 2.2), [0, 2.1, 0]], { yaw: lerp(98, 90, u), pitch: -2, fov: 40, margin: 1.2, maxDist: 6 }); dof = { focus: 4, cinf: 7 };
    } else if (sh(F.INSIDE - 4, s0(7))) { // 13. the bees got inside it (reaction: armor panics; punch)
      cam = K.fit([[fp.x, 0.6, fp.z], [fp.x, 2.3, fp.z]], { yaw: lerp(70, 62, u), pitch: 4, fov: 38 * K.punch(f, F.INSIDE, 0.12, 6), margin: 1.4, maxDist: 4.5 }); dof = { focus: 3, cinf: 10 };
    } else if (sh(s0(7), s0(8))) { // 14. he clanks into the pond like a dropped saucepan (wide, splash)
      cam = ofs(K.fit([...B(fp.x, fp.z), [PD[0] - 2.5, 0, PD[1]], [PD[0] + 2.5, 0, PD[1]]], { yaw: lerp(100, 92, u), pitch: 14, fov: 44, margin: 1.15, maxDist: 10 }), [...K.shake(f, F.POND2 + 2, 0.05, 7), 0]); dof = { focus: 7, cinf: 4 };
    } else if (sh(s0(8), F.TREE - 4)) { // 15. Bruno tries too (bear lumbers to the hive)
      cam = K.fit([[BRUNO.root.position.x - 1, 0, BRUNO.root.position.z], [BRUNO.root.position.x + 1, 1.8, BRUNO.root.position.z], [0, 2.1, 0]], { yaw: lerp(40, 50, u), pitch: 8, fov: 40, margin: 1.2, maxDist: 7 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(F.TREE - 4, s0(9))) { // 16. up a tree, still no spoonful (crane up the tree)
      cam = { pos: [TR[0] - 3.4, lerp(1.5, 3.2, e3(u)), TR[1] + 3.2], look: [TR[0] - 0.2, lerp(1.6, 3.8, e3(u)), TR[1] + 0.5], fov: 46 }; dof = { focus: 5, cinf: 6 };
    } else if (sh(s0(9), F.PUFFED - 4)) { // 17. so how does tiny Lulu walk right in? (tracking alongside Lulu to the hive)
      cam = K.fit([...B(lp.x, lp.z, 1.8), [0, 2.1, 0], [0, 0, 0]], { yaw: lerp(35, 50, u), pitch: 8, fov: 40, margin: 1.25, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(F.PUFFED - 4, s0(11))) { // 18. she puffed smoke: every bee dives into the honey (close on the hive entrance)
      cam = { pos: [-1.3, 1.45, 2.6], look: [0.1, 1.1, 0.4], fov: 46 * K.punch(f, F.DOVE, 0.08, 6) }; dof = { focus: 2.8, cinf: 9 };
    } else if (sh(s0(11), F.MOVE - 4)) { // 19. x-ray: smoke smells like a forest fire (glowing hive, the bees startle)
      cam = { pos: [lerp(-1.9, -1.5, u), 1.5, lerp(2.4, 2.0, u)], look: [0, 1.0, 0], fov: 42 }; dof = { focus: 3, cinf: 8 };
    } else if (sh(F.MOVE - 4, s0(12))) { // 20. they think they might have to move (bees with tiny suitcases)
      cam = { pos: [-1.6, 1.3, 1.9], look: [0, 0.95, 0], fov: 40 * K.push(u, 0.08) }; dof = { focus: 2.5, cinf: 10 };
    } else if (sh(s0(12), s0(13))) { // 21. they pack a lunch, too full to sting (bees go round; Lulu lifts the lid)
      cam = K.fit([...B(lp.x, lp.z, 1.8), [0, 2, 0], [-0.6, 0, 0]], { yaw: lerp(70, 62, u), pitch: 8, fov: 40 * K.punch(f, F.FULL, 0.08, 6), margin: 1.2, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(s0(13), F.SAUS2 - 4)) { // 22. Ferdinand paid the cheese (the cheese rolls to Lulu; wide)
      cam = K.fit([[PD[0] + 0.8, -0.5, PD[1]], [PD[0] + 0.8, 1, PD[1]], ...B(lp.x, lp.z, 1.8), [TBL[0], 1, TBL[1]]], { yaw: lerp(80, 88, u), pitch: 12, fov: 44, margin: 1.1, maxDist: 12 }); dof = { focus: 7, cinf: 4 };
    } else if (sh(F.SAUS2 - 4, s0(14))) { // 23. "Smoke is for sausages," he gargled, from the pond (close on Ferdinand in the water)
      cam = { pos: [PD[0] + 2.6, pondY + 0.7, PD[1] + 1.9], look: [PD[0] + 0.8, pondY + 0.4, PD[1] - 0.2], fov: 40 }; dof = { focus: 2.9, cinf: 10 };
    } else if (sh(s0(14), F.BORROWED - 4)) { // 24. Bruno got his spoonful (bear eats at the hive)
      cam = K.fit([[0.9 - 1, 0, 1.15], [0.9 + 1, 1.7, 1.15], [0, 2, 0]], { yaw: lerp(104, 96, u), pitch: 6, fov: 40, margin: 1.25, maxDist: 6 }); dof = { focus: 4, cinf: 7 };
    } else {                     // 25. then he borrowed the smoker (bear puffs; Lulu shocked; ends on the puff)
      cam = ofs(K.fit([[0.9 - 1, 0, 1.15], [0.9 + 1, 1.9, 1.15], ...B(lp.x, lp.z, 1.8)], { yaw: lerp(84, 76, u), pitch: 6, fov: 40 * K.punch(f, TOTAL - 2, 0.1, 2), margin: 1.2, maxDist: 6 }), [...K.shake(f, TOTAL - 2, 0.03, 7), 0]); dof = { focus: 4, cinf: 7 };
    }
    // ---------- effects ----------
    const puffing = f >= F.PUFFED - 4 && f < F.FIRE + 30;
    K.steam(f, () => [spout.x, spout.y, spout.z], { rate: puffing ? 12 : 2, size: puffing ? 1.0 : 0.3, rise: 0.6, drift: [-0.6, -0.4], color: '#e8e0d8', seed: 4 });
    K.steam(f, () => [spout.x, spout.y, spout.z], { rate: bearHas ? 14 : 0, size: 1.2, rise: 0.8, drift: [0.6, 0.2], color: '#e8e0d8', seed: 7 });
    for (const [s, x, z] of [[F.POND1 + 4, PD[0] + 0.6, PD[1] - 0.3], [F.POND2 + 2, PD[0] + 0.4, PD[1]]]) if (f >= s && f < s + 20) { K.sparks(f, s, s + 5, [x, pondY + 0.2, z], { dir: [0, 1, 0], spread: 1, rate: 16, speed: 3, life: 14, seed: 5 }); K.puff(f, s, x, z, 10, 0.4, '#e8f6ff'); }
    if (f >= F.TREE + 6 && f < F.TREE + 30) K.leaves(f, [TR[0], 3.5, TR[1]], { rate: 6, seed: 3 });
    K.mist(f, LINES[5][0] - 8, 10); K.mist(f, LINES[6][0] - 8, 10);
    // ---------- graphics ----------
    K.badge(f, F.CHEESE, 'BET: 1 CHEESE', { sx: 0.42, sy: 0.18 }, { icon: 'coin', f1: s0(1) });
    K.badge(f, F.FORTY, '40,000 BEES', { sx: 0.42, sy: 0.18 }, { icon: 'warn', f1: s0(2) });
    K.badge(f, F.FOUR, 'TRY 1: SOCKS (4 SEC)', { sx: 0.45, sy: 0.16 }, { icon: 'x', f1: s0(5) });
    K.badge(f, F.SUNFLOWER, 'TRY 2: SUNFLOWER', { sx: 0.45, sy: 0.16 }, { icon: 'x', f1: s0(6) });
    K.badge(f, F.ARMOR, 'TRY 3: ARMOR', { sx: 0.45, sy: 0.16 }, { icon: 'x', f1: s0(8) });
    K.badge(f, F.FIRE, 'SMOKE = FIRE?!', { sx: 0.42, sy: 0.16 }, { icon: 'warn', f1: s0(12) });
    K.badge(f, F.FULL, 'TOO FULL TO STING', { sx: 0.45, sy: 0.18 }, { style: 'stamp', icon: 'check', f1: s0(13) });
    K.emote(f, F.HATED, 'bang', FERD, { dur: 22 });
    K.emote(f, F.SPOON1 - 4, 'heart', () => [BRUNO.root.position.x, BRUNO.root.position.y + 1.7, BRUNO.root.position.z], { dur: 30 });
    K.emote(f, F.INSIDE, 'qbang', FERDA, { dur: 24 });
    K.emote(f, F.NOSPOON - 4, 'anger', () => [BRUNO.root.position.x, BRUNO.root.position.y + 1.7, BRUNO.root.position.z], { dur: 24 });
    K.emote(f, F.MOVE, 'bulb', [0, 2.3, 0.3], { dur: 30 });
    K.emote(f, F.GARGLED, 'dots', () => [fh.x, fh.y + 0.5, fh.z], { dur: 26 });
    // ---------- light: golden afternoon; the x-ray warms to a smoky amber ----------
    const sk = sm(F.PUFFED - 6, F.PUFFED + 10, f) * (1 - sm(F.PAID - 6, F.PAID + 6, f));
    const Lg = K.light('golden', { az: 75, el: lerp(30, 20, sk), exposure: lerp(1.05, 0.98, sk), sat: 0.92, ink: 0.5, sun: sk > 0.5 ? '#ffa060' : '#ffc88e' });
    return { light: Lg, cam, dof, actors: [], fx: [] };
  },
};
