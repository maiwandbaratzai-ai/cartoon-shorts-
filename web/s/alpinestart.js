// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Sir Barnaby Slid Down a Mountain on a Tea Tray" — invented story, engine 7: The Overconfident Expert (SCRIPTS.md §000).
// Famous Sir Barnaby ("Mountains don't have alarm clocks") ignores intern Pip's 2 a.m. knock. Pip climbs by lantern with
// Pudding the goat (who only wants Barnaby's croissant) on snow hard as a sidewalk and crosses the snow bridge at dawn. Barnaby
// starts at noon after eggs, a bubble bath and a nap: boots sink to the knee, the hip, the mountain turns to mashed potatoes,
// fridge-sized rocks wiggle loose — the cold glues a mountain together at night, the sun unglues it by lunch. The bridge folds
// like wet cardboard (with his piano); Pip waves from the top, Pudding gets the croissant, Barnaby sits on his tea tray (loops).
import { TOTAL, LINES, wf } from './alpinestart_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const CZ = -20, CW = 0.9, SUMZ = -46;   // the crack (z centre, half width), the summit edge
const bump = (x, z) => 0.18 * Math.sin(x * 0.7 + z * 0.3) + 0.12 * Math.sin(x * 1.9 - z * 0.8) + 0.25 * Math.sin(x * 0.21 + z * 0.13);
const slope = (x, z) => { const zz = Math.max(SUMZ, Math.min(0, z)); let y = -zz * 0.42 + (z < 0 ? bump(x, z) * Math.min(1, -z / 6) : 0) + Math.max(0, Math.abs(x) - 7) * 0.35; return y; };
const crackD = (x, z) => { const d = Math.abs(z - CZ); return d < CW ? -7 * (1 - Math.pow(d / CW, 6)) : 0; };
const Y = (x, z) => slope(x, z) + crackD(x, z);
let THREE, F = {}, BAR, PIP, PUD, TRAY, PIANO, BRIDGE = [], ROCKS = [], TENT, TUB, ALARM, CROI, LANT, LAMPR, XR = {}, MASH = [], CLOCK;
const CAMP = [2.2, 0, 4.0];

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { SLID: W(0, 'slid'), TRAY: W(0, 'tea'), BRIDGE: W(1, 'bridge'), CRACK: W(1, 'crack'), VANISH: W(1, 'vanished'), PIANO: W(1, 'piano'), TWO: W(2, 'two'), PIP: W(2, 'pip'), KNOCK: W(2, 'knocked'),
      MTN: W(2, 'mountains'), ALARM: W(2, 'alarm'), YAWN: W(2, 'yawned'), CLIMB: W(3, 'climbed'), LANTERN: W(3, 'lantern'), PUDDING: W(3, 'pudding'), WANTED: W(4, 'wanted'), CROIS: W(4, 'croissant'),
      BOOTS: W(5, 'boots'), CRUNCH: W(5, 'crunched'), SIDEWALK: W(5, 'sidewalk'), CROSSED: W(5, 'crossed'), DAWN: W(5, 'dawn'), NOON: W(6, 'noon'), EGGS: W(6, 'eggs'), BATH: W(6, 'bubble'), NAP: W(6, 'nap'),
      WEIRD: W(7, 'weird'), SINK: W(7, 'sink'), KNEE: W(7, 'knee'), HIP: W(7, 'hip'), MASHED: W(8, 'mashed'), ROCKS: W(8, 'rocks'), FRIDGES: W(8, 'fridges'), WIGGLE: W(8, 'wiggle'),
      WHY: W(9, 'why'), COLD: W(9, 'cold'), GLUES: W(9, 'glues'), NIGHT: W(9, 'night'), SUN: W(9, 'sun'), UNGLUES: W(9, 'unglues'), LUNCH: W(9, 'lunch'),
      STILL: W(10, 'still'), MTN2: W(10, 'mountains'), STEPPED: W(10, 'stepped'), ONTO: W(10, 'onto'), FOLDED: W(11, 'folded'), CARD: W(11, 'cardboard'), WAVED: W(12, 'waved'), TOP: W(12, 'top'), GOT: W(12, 'got'), CROIS2: W(12, 'croissant'),
      SAT: W(13, 'sat'), TRAY2: W(13, 'tea') };
    // ================= the mountain: a snow slope with Big Crack, a rock band, a summit, peaks around =================
    const geo = new THREE.PlaneGeometry(60, 80, 180, 320); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, -25);
    const P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); P.setY(i, Y(x, z) + 0.05 * Math.sin(x * 5.1 + z * 3.7)); } geo.computeVertexNormals();
    const col = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), d = crackD(x, z); const c = d < -0.3 ? [0.35, 0.6, 0.85] : [0.86 - hash(i) * 0.05, 0.89 - hash(i) * 0.04, 0.96]; col.set(c, i * 3); } geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const snowM = K.toon({ color: '#ffffff', kind: 'plaster', amt: 0.12, detail: 0.8 }); snowM.vertexColors = true;
    const snow = new THREE.Mesh(geo, snowM); snow.receiveShadow = true; snow.castShadow = false; sc.add(snow);
    N.mountains({ radius: 70, count: 12, h: 38, arc: [Math.PI * 0.95, Math.PI * 2.05], seed: 12 });
    N.mountains({ radius: 110, count: 9, h: 55, arc: [Math.PI * 1.1, Math.PI * 1.9], seed: 3 });
    const G = K.group();
    // rock outcrops + the rock band above the crack (the fridge-sized rocks sit on it)
    for (let i = 0; i < 40; i++) { const x = -14 + hash(i) * 28, z = -44 + hash(i + 7) * 46; if (Math.abs(x) < 3.2 || Math.abs(z - CZ) < 2.4) continue; N.rock({ x, y: Y(x, z) - 0.2, z, size: 0.3 + hash(i + 2) * 0.8, seed: i, moss: false, color: '#6a6660' }); }
    for (let k = 0; k < 7; k++) { const x = -6 + k * 2.1, z = -30.5 - hash(k) * 0.8; N.rock({ x, y: Y(x, z) - 0.4, z, size: 1.0 + hash(k + 4) * 0.5, seed: k + 60, moss: false, color: '#5a5650' }); }
    for (const [x, k] of [[-1.6, 0], [1.4, 1], [3.6, 2]]) { const g = K.group(sc); const z = -29.6; g.position.set(x, Y(x, z) + 0.55, z); N.rock({ x: 0, y: -0.2, z: 0, size: 0.95, seed: 90 + k, moss: false, color: '#7a746a', parent: g }); ROCKS.push(g); }
    // icicles on the crack lips, little blue ice chunks, flags on poles (wands) marking the route
    for (let x = -12; x <= 12; x += 0.5) for (const sz of [-1, 1]) { const z = CZ + sz * (CW - 0.02); const ic = new THREE.Mesh(new THREE.ConeGeometry(0.05 + hash(x * 3 + sz) * 0.05, 0.4 + hash(x + sz) * 0.6, 6), K.glass ? K.glass() : K.paint('#bfe8ff', { rough: 0.05 })); ic.rotation.x = Math.PI; ic.position.set(x, slope(x, z) - 0.3, z); G.add(ic); }
    for (let k = 0; k < 9; k++) { const z = 2 - k * 5.4; if (Math.abs(z - CZ) < 1.5) continue; const x = 2.8 + Math.sin(k) * 0.4; K.cyl(0.02, 0.02, 1.2, K.paint('#2a2a2a'), x, Y(x, z), z, G, 6); K.rbox(0.25, 0.16, 0.01, 0.005, K.paint(k % 2 ? '#c0392b' : '#f2c230'), x + 0.13, Y(x, z) + 1.1, z, G); }
    // summit: a flag + a little cairn
    K.cyl(0.04, 0.04, 2.4, K.chrome(), 0.6, slope(0, SUMZ - 3), SUMZ - 3, G, 8); { const fl = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.6), S.textMat('MT.|GRUMBLE', { bg: '#c0392b', fg: '#fdf6e4', w: 200, h: 120 })); fl.position.set(1.1, slope(0, SUMZ - 3) + 2.1, SUMZ - 3); fl.material.side = THREE.DoubleSide; G.add(fl); }
    for (let k = 0; k < 6; k++) K.sphere(0.25 - k * 0.03, K.mat('rock', '#7a746a'), -1.2, slope(-1.2, SUMZ - 3) + 0.15 + k * 0.3, SUMZ - 3, G, 1.2, 0.7, 1);
    // base camp: Barnaby's striped tent, a breakfast table (eggs, teapot, croissant), Pip's little tent, crates, a sign
    TENT = K.group(G); TENT.position.set(...CAMP); { const st = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 32; const g = c.getContext('2d'); for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#c0392b' : '#f4efe4'; g.fillRect(k * 16, 0, 16, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(3, 1); return t; })();
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.8, 2.6, 24, 1, true), K.toon({ color: '#ffffff', map: st, kind: 'fabric' })); cone.material.side = THREE.DoubleSide; cone.position.y = 1.3; TENT.add(cone);
      K.cyl(0.03, 0.03, 3.0, K.gold(), 0, 0, 0, TENT, 8); K.sphere(0.08, K.gold(), 0, 3.0, 0, TENT); const pen = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.3), K.toon({ color: '#2a6a9a', plain: true })); pen.position.set(0.25, 2.85, 0); pen.material.side = THREE.DoubleSide; TENT.add(pen);
      const door = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.4), K.toon({ color: '#3a1a10', plain: true })); door.position.set(0, 0.7, 1.45); door.rotation.x = -0.6; TENT.add(door);
      const plq = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.3), S.textMat('SIR BARNABY', { bg: '#1a2a3a', fg: '#f2c230', w: 300, h: 90 })); plq.position.set(0, 2.0, 1.1); plq.rotation.x = -0.6; TENT.add(plq); }
    { const T2 = K.group(G); T2.position.set(-1.0, 0, 5.4); K.cyl(0.5, 0.5, 0.04, K.toon({ color: '#ffffff', kind: 'fabric' }), 0, 0.75, 0, T2, 24); K.cyl(0.04, 0.06, 0.75, K.gold(), 0, 0, 0, T2, 8);
      K.cyl(0.1, 0.1, 0.02, K.paint('#f4efe4'), -0.2, 0.79, 0.1, T2, 16); K.sphere(0.04, K.paint('#f2c230'), -0.2, 0.82, 0.1, T2); K.sphere(0.09, K.chrome(), 0.2, 0.88, -0.1, T2); K.cyl(0.02, 0.03, 0.14, K.chrome(), 0.3, 0.88, -0.1, T2, 6).rotation.z = -0.8; }
    { const pt = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 2.0, 3), K.toon({ color: '#e8742a', kind: 'fabric' })); pt.rotation.z = Math.PI / 2; pt.position.set(-4.2, 0.45, 2.2); pt.rotation.y = 0.4; G.add(pt); }
    for (const [x, z] of [[4.6, 6.0], [5.2, 5.2], [4.9, 6.6]]) { K.rbox(0.7, 0.5, 0.5, 0.04, K.mat('wood', '#a8703a'), x, 0.25, z, G); }
    { const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.2), S.textMat('PIANO PARTS', { bg: '#a8703a', fg: '#2a1a12', w: 240, h: 80, border: false })); lb.position.set(4.6, 0.3, 6.26); G.add(lb); }
    { const sg = S.board('BIG CRACK|AHEAD!', 1.4, 0.8, { frame: '#5a3a22', bg: '#f2c230', fg: '#2a1a12' }); sg.position.set(-2.4, Y(-2.4, -14) - 0.6, -14); sg.rotation.y = 0.3; }
    for (let i = 0; i < 12; i++) { const a = hash(i) * 6.28, r = 9 + hash(i + 1) * 5; const x = Math.cos(a) * r, z = 6 + Math.sin(a) * r * 0.5; if (z < 1) continue; const t = S.tree({ h: 3 + hash(i) * 2, seed: i + 70, colors: ['#2a4a2a', '#355a32', '#f4f6fa'] }); t.position.set(x, 0, z); }
    S.bake(G);
    N.scatter({ x0: -16, x1: 16, z0: -46, z1: 14, h: Y, kinds: { stone: 160, pebble: 1500, twig: 300, dry: 1600 }, avoid: [[-12, 12, CZ - 1.2, CZ + 1.2], [-1.2, 3.6, -46, 2]], seed: 3 });
    // the bathtub (gold feet, bubbles) + the bed in front of the tent
    TUB = K.group(sc); TUB.position.set(CAMP[0] + 1.9, 0, CAMP[2] + 1.6); { const wt = K.paint('#f4f4f0', { rough: 0.15 }); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.9, 8, 16), wt); b.rotation.z = Math.PI / 2; b.scale.set(1, 1, 0.9); b.position.y = 0.55; TUB.add(b); K.rbox(1.6, 0.04, 0.7, 0.02, K.paint('#a8e0f0', { rough: 0.05 }), 0, 0.82, 0, TUB);
      for (const [x, z] of [[-0.6, -0.25], [0.6, -0.25], [-0.6, 0.25], [0.6, 0.25]]) K.sphere(0.07, K.gold(), x, 0.1, z, TUB); for (let k = 0; k < 16; k++) K.sphere(0.08 + hash(k) * 0.08, K.paint('#ffffff', { rough: 0.1 }), -0.6 + hash(k + 3) * 1.2, 0.88 + hash(k + 5) * 0.06, -0.25 + hash(k + 8) * 0.5, TUB); }
    // hero prop: the silver tea tray + teapot + cup
    TRAY = K.group(sc); { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.48, 0.04, 40), K.chrome()); t.scale.set(1.25, 1, 0.85); TRAY.add(t); const r = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.025, 8, 40), K.gold()); r.rotation.x = Math.PI / 2; r.scale.set(1.25, 0.85, 1); r.position.y = 0.03; TRAY.add(r);
      for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 8, 16, Math.PI), K.gold()); h.position.set(sx * 0.66, 0.05, 0); h.rotation.y = Math.PI / 2; TRAY.add(h); }
      const pot = K.sphere(0.12, K.chrome(), 0.3, 0.13, -0.15, TRAY, 1, 0.85, 1); void pot; K.cyl(0.015, 0.03, 0.14, K.chrome(), 0.42, 0.12, -0.15, TRAY, 8).rotation.z = -0.9; K.sphere(0.03, K.gold(), 0.3, 0.25, -0.15, TRAY); }
    TRAY.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    // the piano on a sled
    PIANO = K.group(sc); { const bk = K.paint('#141414', { rough: 0.1 }); K.rbox(1.5, 0.9, 0.6, 0.05, bk, 0, 0.75, 0, PIANO); K.rbox(1.4, 0.06, 0.25, 0.01, K.paint('#f4f4f0'), 0, 1.0, 0.38, PIANO); for (let k = 0; k < 9; k++) K.rbox(0.05, 0.04, 0.15, 0.005, bk, -0.6 + k * 0.15, 1.04, 0.38, PIANO); K.rbox(1.6, 0.05, 0.8, 0.02, K.mat('wood', '#8a5a34'), 0, 0.28, 0, PIANO); for (const z of [-0.35, 0.35]) K.rbox(1.8, 0.05, 0.05, 0.02, K.chrome(), 0.05, 0.25, z, PIANO); K.sphere(0.04, K.gold(), -0.5, 1.12, 0, PIANO); K.sphere(0.04, K.gold(), 0.5, 1.12, 0, PIANO); }
    PIANO.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    // the snow bridge over Big Crack: 6 slabs that fold and drop
    for (let k = 0; k < 6; k++) { const s = K.rbox(1.8, 0.35, 0.36, 0.1, K.toon({ color: '#f6f8fc', kind: 'plaster', amt: 0.1 }), 0, 0, 0, sc); s.castShadow = true; BRIDGE.push(s); }
    // alarm clock, croissant, Pip's lantern (with its own moving lamp), mashed-potato snow lumps
    ALARM = K.group(sc); { K.cyl(0.12, 0.12, 0.08, K.paint('#c0392b', { rough: 0.2 }), 0, 0, 0, ALARM, 20).rotation.x = Math.PI / 2; for (const sx of [-1, 1]) K.sphere(0.05, K.gold(), sx * 0.08, 0.13, 0, ALARM); const fc = new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), K.toon({ color: '#fdf6e4', plain: true })); fc.position.z = 0.05; ALARM.add(fc); }
    CROI = K.group(sc); { const m = K.paint('#d8902a', { rough: 0.4 }); for (let k = 0; k < 5; k++) K.sphere(0.06 - Math.abs(k - 2) * 0.01, m, (k - 2) * 0.06, 0, Math.abs(k - 2) * 0.03, CROI, 1, 0.8, 1); }
    LANT = K.group(sc); { K.cyl(0.07, 0.08, 0.2, K.paint('#2a2a30', { metal: 0.5 }), 0, -0.1, 0, LANT, 10); K.sphere(0.06, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc870').multiplyScalar(2) }), 0, 0.0, 0, LANT); }
    LAMPR = K.lamp(0, 1, 0, { color: '#ffb860', intensity: 10, distance: 9, glowS: 0.5, flicker: 0.1 });
    K.lamp(CAMP[0] - 0.4, 1.6, CAMP[2] + 1.6, { color: '#ffc070', intensity: 6, distance: 7, glowS: 0.4 });
    for (let k = 0; k < 14; k++) { const m = K.sphere(0.14 + hash(k) * 0.12, K.toon({ color: '#f2eee6', kind: 'plaster' }), 0, 0, 0, sc, 1, 0.6, 1); MASH.push(m); }
    // x-ray: glowing ice "glue" lines between the rocks, a moon / sun disc
    XR.glue = ROCKS.map((g, k) => K.trace([[g.position.x - 0.9, g.position.y - 0.5, g.position.z + 0.6], [g.position.x, g.position.y - 0.7, g.position.z + 0.8], [g.position.x + 0.9, g.position.y - 0.5, g.position.z + 0.6]], { color: '#7ae8ff', r: 0.06 }));
    XR.box = K.holoBox(9, 3, 2.6, 1.2, Y(1, -29.6) + 0.4, -29.4);
    // ================= cast =================
    BAR = K.stick({ jacket: '#8a5a34', pants: '#e8dcc0', hat: 'tophat', hatColor: '#2a1a12', moustache: '#c8c4c0', hairStyle: 'short', hair: '#c8c4c0', scarf: '#c0392b', vest: '#f2c230', bowtie: '#2a4a8a', boots: '#3a2418', build: 'stout' }, { key: 'barnaby' });
    PIP = K.stick({ jacket: '#d0302a', pants: '#2a3a5a', hat: 'beanie', hatColor: '#f2c230', scarf: '#2a6a9a', glasses: true, hairStyle: 'ponytail', hair: '#5a3420', boots: '#3a2418', gloves: '#2a6a9a', build: 'kid' }, { key: 'pip' });
    PUD = K.animal('sheep', { name: 'pudding', fluffy: false, color: '#f4f0e6', face: '#f4f0e6', scale: 1.05 });
    { for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.22, 8), K.paint('#8a7a6a')); h.position.set(sx * 0.06, 0.15, -0.03); h.rotation.set(-0.6, 0, sx * 0.25); PUD.head.add(h); } const bd = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 8), K.toon({ color: '#e8e0d0', plain: true })); bd.rotation.x = Math.PI; bd.position.set(0, -0.14, 0.12); PUD.head.add(bd); }
    CLOCK = 0;
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    // ---------- time of day per beat ----------
    const night = f >= 180 && f < F.CROSSED - 20 || (f >= F.COLD - 8 && f < F.SUN - 4), dawn = f >= F.CROSSED - 20 && f < 577;
    // ---------- Barnaby ----------
    let bp = { x: 0.6, z: 0, yaw: Math.PI, y: null, sink: 0 }, bk = [[0, 'idle', { expr: 'deadpan' }]], onTray = false, trayP = null;
    if (f < 180) { const u = clamp(f / 180, 0, 1); const z = lerp(CZ + 1.6, 3.6, Math.pow(u, 1.1)); bp = { x: 0.6 + 0.4 * Math.sin(u * 7), z, yaw: 0, sink: 0 }; onTray = true; bk = [[0, 'sit', { expr: 'shock', R: [0.35, 0.1, 'cup'], L: [0.5, -0.3, 'open'] }], [F.PIANO, 'sit', { expr: 'pained', R: [0.35, 0.1, 'cup'], L: [0.5, -0.3, 'open'] }]]; }
    else if (f < 320) { bp = { x: CAMP[0], z: CAMP[2] + 1.7, yaw: 0.2, sink: 0 }; bk = [[0, 'sit', { expr: 'sleepy', blink: 1 }], [F.KNOCK, 'sit', { expr: 'angry' }], [F.MTN - 3, 'sit', { expr: 'smug', talk: true, R: [0.6, -0.5, 'open'] }], [F.YAWN - 2, 'sit', { expr: 'sleepy' }]]; }
    else if (f < F.NOON) { bp = { x: CAMP[0], z: CAMP[2] + 1.7, yaw: 0.2 }; bk = [[0, 'sit', { expr: 'sleepy', blink: 1 }]]; }
    else if (f < F.WEIRD - 4) { const u = sm(F.NAP + 4, F.WEIRD - 4, f); bp = { x: lerp(CAMP[0] + 1.9, 1.0, u), z: lerp(CAMP[2] + 1.6, -1, u), yaw: Math.PI - 0.3, sink: 0 }; bk = [[0, 'sit', { expr: 'gloat', R: [0.3, 0.2, 'food'] }], [F.BATH - 2, 'sit', { expr: 'laugh' }], [F.NAP - 2, 'sit', { expr: 'sleepy', blink: 1 }], [F.NAP + 6, 'walk', { expr: 'smug' }]]; }
    else if (f < F.STEPPED - 2) { const u = sm(F.WEIRD - 4, F.STEPPED - 2, f); bp = { x: 1.0, z: lerp(-6, CZ + 1.4, u), yaw: Math.PI, sink: Math.min(0.5, sm(F.KNEE - 4, F.KNEE + 2, f) * 0.28 + sm(F.HIP - 4, F.HIP + 2, f) * 0.3) * (1 - sm(F.MTN2 - 30, F.MTN2, f) * 0.6) };
      bk = [[0, 'walk', { expr: 'smug' }], [F.SINK - 2, 'shock', { expr: 'shock' }], [F.HIP - 2, 'panic', { expr: 'scared', sweat: true }], [F.MASHED, 'walk', { expr: 'nervous', sweat: true }], [F.FRIDGES - 2, 'scared', { expr: 'scared', sweat: true }], [F.WHY, 'walk', { expr: 'nervous' }], [F.STILL - 2, 'hips', { expr: 'smug' }], [F.MTN2 - 2, 'point', { expr: 'gloat', talk: true }]]; }
    else if (f < F.FOLDED + 6) { const u = sm(F.STEPPED - 2, F.FOLDED, f); bp = { x: 1.0, z: lerp(CZ + 1.4, CZ + 0.4, u), yaw: Math.PI, sink: 0, y: slope(1, CZ + 1) }; bk = [[0, 'walk', { expr: 'smug' }], [F.FOLDED - 2, 'shock', { expr: 'shock' }]]; }
    else { const fall = sm(F.FOLDED + 6, F.FOLDED + 20, f); bp = { x: 1.0, z: lerp(CZ + 0.4, CZ + 1.7, fall), yaw: 0, sink: 0, jumpY: 0.8 * Math.sin(Math.PI * fall) };
      bk = [[0, 'jump', { expr: 'scared', sweat: true }], [F.FOLDED + 20, 'sit', { expr: 'dazed' }], [F.WAVED, 'sit', { expr: 'sad' }], [F.SAT - 3, 'sit', { expr: 'deadpan', R: [0.35, 0.1, 'cup'] }], [TOTAL - 10, 'sit', { expr: 'shock', R: [0.35, 0.1, 'cup'], L: [0.5, -0.3, 'open'] }]]; onTray = f >= F.SAT - 4; }
    const by = bp.y ?? (Y(bp.x, bp.z) - (bp.sink || 0) + (bp.jumpY || 0));
    const BA = T.act(f, bk, { seed: 3, blink: blink(3) });
    if (onTray || (f >= 180 && f < F.NAP + 6) || (f >= F.FOLDED + 20)) BA.opts.mode = 'sit';
    const sitOn = f >= 180 && f < F.NOON ? 0.55 : f >= F.NOON && f < F.NAP + 6 ? 0.6 : 0.06;
    BAR.set(BA, { x: bp.x, z: bp.z, y: f >= F.NOON && f < F.NAP + 6 && f >= F.BATH - 2 ? by - 0.35 : by, yaw: bp.yaw, seat: sitOn });
    // in the hook: lean back on the slope; the tray under him
    TRAY.visible = onTray || f < 180; if (TRAY.visible) { TRAY.position.set(bp.x, by + 0.03, bp.z); TRAY.rotation.set(f < 180 ? -0.4 : 0, bp.yaw, 0); }
    BAR.root.rotation.x = f < 180 ? -0.4 : 0;
    // ---------- Pip + Pudding ----------
    let pp = { x: 0.2, z: CAMP[2] + 3, yaw: Math.PI }, pk = [[0, 'idle', { expr: 'deadpan' }]], pudp = { x: -0.6, z: 6, yaw: Math.PI, mode: 'stand' };
    if (f < 180) { pp = { x: 0.4, z: SUMZ - 1.0, yaw: 0 }; pk = [[0, 'pointDown', { expr: 'shock' }]]; pudp = { x: -0.5, z: SUMZ - 0.8, yaw: 0, mode: 'stand' }; }
    else if (f < 320) { pp = { x: CAMP[0] - 0.4, z: CAMP[2] + 3.0, yaw: Math.PI + 0.4 }; pk = [[0, 'idle', { expr: 'deadpan', L: [0.4, 0.0, 'torch'] }], [F.KNOCK - 6, 'hammer', { expr: 'deadpan', R: [0.5, 0.0, 'fist'] }], [F.MTN, 'idle', { expr: 'deadpan' }], [F.YAWN, 'shrug', { expr: 'deadpan' }]]; pudp = { x: CAMP[0] - 1.6, z: CAMP[2] + 3.4, yaw: Math.PI / 2, mode: 'stand' }; }
    else if (f < F.CROSSED + 20) { const u = sm(F.CLIMB - 6, F.CROSSED + 20, f); const z = lerp(2.4, CZ - 2.2, u); pp = { x: 1.0, z, yaw: Math.PI }; pk = [[0, 'walk', { expr: 'deadpan' }], [F.SIDEWALK - 2, 'walk', { expr: 'smile' }]]; pudp = { x: 0.1, z: z + 1.2, yaw: Math.PI, mode: 'walk' };
      if (f >= F.WANTED - 10 && f < F.BOOTS - 2) pudp = { x: 0.1, z: z + 1.2, yaw: 0.4, mode: 'stand', look: 0.4 }; }
    else { pp = { x: 0.4, z: SUMZ - 1.0, yaw: 0 }; pk = [[0, 'cheer', { expr: 'excited' }], [F.WAVED - 3, 'wave', { expr: 'grin' }], [F.GOT - 4, 'show', { expr: 'grin', R: [0.5, 0.1, 'food'] }], [F.SAT, 'facepalm', { expr: 'smile' }]]; pudp = { x: -0.5, z: SUMZ - 0.8, yaw: 0, mode: f >= F.GOT ? 'eat' : 'stand' }; }
    const lanternOn = f >= 180 && f < F.CROSSED + 20;
    const PA = T.act(f, pk.map((k) => [k[0], k[1], { ...k[2], ...(lanternOn && k[1] !== 'hammer' ? { L: [0.35, 0.05, 'fist'] } : {}) }]), { seed: 5, blink: blink(5) });
    PIP.set(PA, { x: pp.x, z: pp.z, y: Y(pp.x, pp.z), yaw: pp.yaw });
    PUD.set(f, { ...pudp, y: Y(pudp.x, pudp.z), expr: f < 180 ? 'shock' : f >= F.GOT ? 'happy' : f >= F.WANTED - 10 && f < F.BOOTS ? 'happy' : 'neutral' });
    LANT.visible = lanternOn; if (lanternOn) { const h = PIP.hands.L.getWorldPosition(new THREE.Vector3()); LANT.position.set(h.x, h.y - 0.12, h.z); }
    LAMPR.light.position.set(LANT.position.x, LANT.position.y + 0.1, LANT.position.z); LAMPR.light.intensity = lanternOn ? 10 : 0; if (LAMPR.glow) LAMPR.glow.visible = lanternOn;
    // croissant: on the breakfast table, then in Pip's pocket, then Pudding's
    CROI.visible = f >= 180 && f < F.CROSSED || f >= F.GOT - 4; CROI.position.set(-1.0, 0.86, 5.4); if (f >= F.GOT - 4) { const h = PIP.hands.R.getWorldPosition(new THREE.Vector3()); const u = sm(F.GOT, F.CROIS2, f); CROI.position.set(lerp(h.x, PUD.head.getWorldPosition(new THREE.Vector3()).x, u), lerp(h.y, PUD.head.getWorldPosition(new THREE.Vector3()).y - 0.1, u), lerp(h.z, PUD.head.getWorldPosition(new THREE.Vector3()).z + 0.15, u)); CROI.scale.setScalar(1 - 0.6 * sm(F.CROIS2 + 6, F.CROIS2 + 30, f)); }
    // alarm clock: tossed out of the tent on "alarm"
    ALARM.visible = f >= 240 && f < 330; { const u = clamp((f - F.ALARM) / 24, 0, 1); ALARM.position.set(CAMP[0] + 0.5 + 2.5 * u, 1.0 + 1.6 * Math.sin(Math.PI * u) - 0.9 * u, CAMP[2] + 1.9 + 1.2 * u); ALARM.rotation.set(u * 8, u * 3, 0); }
    TUB.visible = f >= F.NOON - 10 && f < F.NAP + 10;
    // ---------- the piano (on the bridge in the hook, then pulled behind Barnaby) ----------
    let pz = CZ, py = slope(-1, CZ) + 0.1; PIANO.visible = f < 180 || f >= F.NAP + 6; let prx = 0;
    if (f < 180) { const u = sm(F.VANISH - 4, F.PIANO + 30, f); py = slope(-1, CZ) + 0.1 - 7 * u * u; prx = u * 1.2; }
    else if (f < F.FOLDED) { pz = bp.z + 2.4; py = Y(-0.2, pz) - (bp.sink || 0) * 0.4; }
    else { pz = CZ + 0.4; const u = sm(F.FOLDED, F.CARD + 10, f); py = slope(-0.2, CZ + 1) - 7 * u * u; prx = u * 1.4; }
    PIANO.position.set(f < 180 ? -1.0 : -0.2, py, pz); PIANO.rotation.set(prx, f < 180 ? 0.4 : 0, 0);
    // ---------- the snow bridge ----------
    BRIDGE.forEach((s, k) => { const z0 = CZ - CW - 0.15 + k * (2 * CW + 0.3) / 5; let y = slope(1, z0) + 0.05 + 0.15 * Math.sin(Math.PI * k / 5), rx = 0;
      const t0 = f < 180 ? F.VANISH - 4 + k * 2 : F.FOLDED - 2 + Math.abs(k - 2.5) * 2; const u = clamp((f - t0) / 22, 0, 1); const gone = (f < 180 && f >= t0) || (f >= F.FOLDED - 2 && f >= t0);
      if (gone) { y -= 9 * u * u; rx = (k < 3 ? -1 : 1) * 1.6 * u; }
      if (f >= F.WEIRD && f < F.FOLDED - 2) y -= 0.06 * Math.sin(Math.PI * k / 5) * sm(F.STEPPED, F.FOLDED, f) * 3;
      s.position.set(1.0, y, z0); s.rotation.set(rx, 0, 0); s.visible = !(gone && u >= 1); });
    // ---------- fridge rocks wiggle; mashed snow lumps around Barnaby ----------
    ROCKS.forEach((g, k) => { const w = f >= F.ROCKS - 4 && f < F.WHY + 10 || (f >= F.UNGLUES && f < F.STILL) ? 0.06 : f >= F.FOLDED ? 0.03 : 0; g.rotation.set(w * Math.sin(f * 1.3 + k), 0, w * Math.cos(f * 1.7 + k * 2)); });
    MASH.forEach((m, k) => { const vis = f >= F.SINK - 10 && f < F.STEPPED; m.visible = vis; if (vis) { const a = k * 2.4, r = 0.4 + (k % 4) * 0.2; m.position.set(bp.x + Math.cos(a) * r, Y(bp.x + Math.cos(a) * r, bp.z + Math.sin(a) * r) + 0.04, bp.z + Math.sin(a) * r); } });
    // ---------- x-ray glue ----------
    const xr = f >= F.COLD - 6 && f < F.STILL; XR.box.visible = xr; XR.glue.forEach((g) => g.show(xr ? sm(F.GLUES - 4, F.NIGHT, f) * (1 - sm(F.UNGLUES - 2, F.LUNCH, f)) : 0));

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const A = (o, h = 1.9, r = 0.4) => { const p = o.root ? o.root.position : o; return [[p.x - r, p.y, p.z - r], [p.x + r, p.y + h, p.z + r]]; };
    if (sh(0, 44)) {            // 1. hook: Barnaby zooms down the slope on the tea tray, teacup in hand (follow from below, wide)
      cam = K.fit([...A(BAR, 1.6, 0.8)], { yaw: lerp(78, 68, u), pitch: 16, fov: 42, margin: 1.35, maxDist: 6 }); dof = { focus: 5, cinf: 5 };
    } else if (sh(44, 82)) {    // 2. whip alongside: the slope rushing past, the crack far above
      cam = K.fit([...A(BAR, 1.6, 0.8)], { yaw: lerp(30, 12, e3(u)), pitch: 14, fov: 44, margin: 1.3, maxDist: 6 });
    } else if (sh(82, 140)) {   // 3. from the summit: Pip and Pudding watch the snow bridge vanish (wide down the mountain)
      cam = { pos: [-0.6, slope(0, SUMZ) + 2.6, SUMZ - 4.6], look: [0.4, slope(0, CZ) + 3.5, CZ], fov: 50 }; dof = { focus: 20, cinf: 3 };
    } else if (sh(140, 180)) {  // 4. the piano drops into Big Crack (high over the crack, punch)
      cam = { pos: [3.2, slope(0, CZ - 3) + 3.0, CZ - 3.6], look: [PIANO.position.x, PIANO.position.y + 0.5, PIANO.position.z], fov: 44 * K.punch(f, F.PIANO, 0.12, 6) }; dof = { focus: 6, cinf: 6 };
    } else if (sh(180, 232)) {  // 5. 2 a.m. at base camp: Pip knocks on the striped tent by lantern (wide, night)
      cam = K.fit([...A(PIP), ...A(BAR, 1.4, 0.5), [CAMP[0], 3, CAMP[2]], ...A(PUD, 0.9, 0.6)], { yaw: lerp(70, 78, u), pitch: 9, fov: 42, margin: 1.1, maxDist: 9 });
    } else if (sh(232, 300)) {  // 6. "Mountains don't have alarm clocks": Barnaby in bed, tosses the clock (full)
      cam = K.fit([...A(BAR, 1.4, 0.6), [CAMP[0] + 3, 1.5, CAMP[2] + 3]], { yaw: lerp(55, 62, u), pitch: 8, fov: 40 * K.punch(f, F.MTN, 0.08, 6), margin: 1.2, maxDist: 6 });
    } else if (sh(300, 320)) {  // 7. Pip, deadpan (reaction close)
      cam = K.fit([...A(PIP, 1.9, 0.3)], { yaw: 100, pitch: 4, fov: 36, margin: 1.4, maxDist: 4 }); dof = { focus: 3, cinf: 11 };
    } else if (sh(320, 390)) {  // 8. Pip climbs alone by lantern with Pudding (tracking wide, night slope)
      cam = K.fit([...A(PIP), ...A(PUD, 0.9, 0.6)], { yaw: lerp(150, 140, u), pitch: 10, fov: 42, margin: 1.3, maxDist: 8 });
    } else if (sh(390, 452)) {  // 9. Pudding stops and stares back at the croissant on Barnaby's table (glide)
      cam = K.fit([...A(PUD, 0.9, 0.6), [-1.0, 0.9, 5.4], [-1.0, 0, 5.4]], { yaw: lerp(110, 95, e3(u)), pitch: 12, fov: 44, margin: 1.12, maxDist: 10 });
    } else if (sh(452, 494)) {  // 10. insert: her boots crunch on hard snow (low, sparkle puffs)
      cam = K.fit([...A(PIP, 1.9, 0.5)], { yaw: lerp(120, 110, u), pitch: 3, fov: 40, margin: 1.35, maxDist: 5 }); dof = { focus: 3, cinf: 10 };
    } else if (sh(494, 520)) {  // 11. hard as a sidewalk: wide of her walking on top of the snow
      cam = K.fit([...A(PIP), ...A(PUD, 0.9, 0.6)], { yaw: lerp(-20, -10, u), pitch: 8, fov: 42, margin: 1.3, maxDist: 7 });
    } else if (sh(520, 579)) {  // 12. dawn: she crosses the snow bridge over Big Crack (wide, pink light)
      cam = K.fit([...A(PIP), [-1, Y(-1, CZ - 1), CZ - 1], [3, slope(3, CZ + 1), CZ + 1]], { yaw: lerp(25, 40, u), pitch: 14, fov: 44, margin: 1.15, maxDist: 9 });
    } else if (sh(579, 616)) {  // 13. noon at camp: eggs (Barnaby at breakfast, full)
      cam = K.fit([...A(BAR, 1.4, 0.6), [CAMP[0] + 2.6, 1.0, CAMP[2] + 1.6]], { yaw: lerp(65, 72, u), pitch: 10, fov: 42, margin: 1.2, maxDist: 6 });
    } else if (sh(616, 645)) {  // 14. the bubble bath (insert-ish medium)
      cam = K.fit([[CAMP[0] + 1.0, 0, CAMP[2] + 1.2], [CAMP[0] + 2.8, 1.6, CAMP[2] + 2.0]], { yaw: lerp(-20, -10, u), pitch: 22, fov: 40, margin: 1.3, maxDist: 5 });
    } else if (sh(645, 674)) {  // 15. a nap, then he sets off with the piano sled (wide)
      cam = K.fit([...A(BAR, 1.6, 0.6), [CAMP[0], 3, CAMP[2]], [CAMP[0] + 2, 0, CAMP[2] + 2]], { yaw: lerp(40, 30, u), pitch: 12, fov: 44, margin: 1.12, maxDist: 9 });
    } else if (sh(674, 712)) {  // 16. something weird: his boots sink to the knee (full, low)
      cam = K.fit([...A(BAR, 1.6, 0.5)], { yaw: lerp(-110, -100, u), pitch: 4, fov: 40, margin: 1.4, maxDist: 5 });
    } else if (sh(712, 748)) {  // 17. then to the hip (closer, punch)
      cam = K.fit([...A(BAR, 1.4, 0.4)], { yaw: lerp(60, 55, u), pitch: 6, fov: 38 * K.punch(f, F.HIP, 0.12, 6), margin: 1.3, maxDist: 4 });
    } else if (sh(748, 800)) {  // 18. mashed potatoes: high wide of him wading, piano sled behind
      cam = K.fit([...A(BAR, 1.4, 0.8), [-0.2, Y(0, bp.z + 2.4) + 1, bp.z + 2.4]], { yaw: lerp(45, 55, u), pitch: 24, fov: 44, margin: 1.2, maxDist: 8 });
    } else if (sh(800, 868)) {  // 19. fridge-sized rocks wiggle loose on the band above (glide up from him to the rocks)
      cam = K.fit([...A(BAR, 1.4, 0.5), [-2.4, ROCKS[0].position.y + 1, -29.6], [4.6, ROCKS[2].position.y + 1, -29.6]], { yaw: lerp(70, 85, e3(u)), pitch: 8, fov: 46, margin: 1.1, maxDist: 13 });
    } else if (sh(868, 940)) {  // 20. night-blue x-ray: ice glue between the rocks (medium on the rock band)
      cam = { pos: [5.6 - 0.6 * u, ROCKS[1].position.y + 1.4, -24.0], look: [1.2, ROCKS[1].position.y - 0.2, -29.6], fov: 44 }; dof = { focus: 7, cinf: 6 };
    } else if (sh(940, 991)) {  // 21. the sun unglues it by lunch (same band, warm, pull back)
      cam = { pos: [6.4 + 1.2 * u, ROCKS[1].position.y + 2.0 + u, -22.5 + u], look: [1.2, ROCKS[1].position.y - 0.6, -29.0], fov: 46 }; dof = { focus: 9, cinf: 5 };
    } else if (sh(991, 1060)) { // 22. "Mountains don't have alarm clocks," again (full, low)
      cam = K.fit([...A(BAR, 1.9, 0.5), [1, slope(1, CZ), CZ]], { yaw: lerp(-60, -50, u), pitch: 6, fov: 40 * K.punch(f, F.MTN2, 0.08, 6), margin: 1.25, maxDist: 6 });
    } else if (sh(1060, 1119)) {// 23. he steps onto the bridge (wide from the side, the crack below)
      cam = K.fit([...A(BAR, 1.9, 0.5), [1, Y(1, CZ) + 1, CZ - 1.5], [1, Y(1, CZ) + 1, CZ + 2.5], [-0.2, slope(0, CZ + 3), CZ + 3]], { yaw: lerp(5, 12, u), pitch: 14, fov: 44, margin: 1.12, maxDist: 9 });
    } else if (sh(1119, 1160)) {// 24. it folds like wet cardboard (wide, shake + punch)
      cam = ofs(K.fit([...A(BAR, 1.9, 0.6), [1, Y(1, CZ) + 1, CZ - 2], [-0.2, slope(0, CZ + 2), CZ + 2]], { yaw: lerp(60, 70, u), pitch: 32, fov: 46 * K.punch(f, F.FOLDED, 0.12, 6), margin: 1.12, maxDist: 8 }), [...K.shake(f, F.FOLDED, 0.05, 7), 0]);
    } else if (sh(1160, 1206)) {// 25. Pip waves from the top (full on the summit, the peaks behind)
      cam = K.fit([...A(PIP), ...A(PUD, 0.9, 0.6), [0.6, slope(0, SUMZ - 3) + 2.4, SUMZ - 3]], { yaw: lerp(80, 70, u), pitch: 4, fov: 42, margin: 1.15, maxDist: 6 });
    } else if (sh(1206, 1246)) {// 26. Pudding gets the croissant (reaction close on the goat)
      const h = PUD.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [h.x + 0.9, h.y + 0.2, h.z + 1.4], look: [h.x, h.y - 0.1, h.z], fov: 38 * K.push(u, 0.08) }; dof = { focus: 1.6, cinf: 12 };
    } else {                    // 27. Barnaby sits down on his tea tray at the crack's lip — and goes (ends on the push-off)
      cam = ofs(K.fit([...A(BAR, 1.4, 0.7), [1, slope(1, CZ - 1), CZ - 1]], { yaw: lerp(60, 70, u), pitch: 8, fov: 42 * K.punch(f, TOTAL - 8, 0.1, 6), margin: 1.2, maxDist: 6 }), [...K.shake(f, TOTAL - 8, 0.04, 7), 0]);
    }
    // keep the camera above the snow
    { const gy = Y(cam.pos[0], cam.pos[2]); if (cam.pos[1] < gy + 0.35) cam.pos[1] = gy + 0.35; }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (f < 180) K.steam(f, () => [bp.x, Y(bp.x, bp.z) + 0.1, bp.z - 0.6], { rate: 10, size: 0.5, rise: 0.4, color: '#ffffff', seed: 3 });
    if (f >= F.VANISH - 4 && f < 180) K.steam(f, [0.5, slope(0, CZ) - 1, CZ], { rate: 8, size: 1.2, rise: 1.0, color: '#ffffff', seed: 5 });
    if (f >= F.FOLDED && f < F.FOLDED + 40) K.steam(f, [0.5, slope(0, CZ) - 1, CZ], { rate: 10, size: 1.3, rise: 1.1, color: '#ffffff', seed: 6 });
    if (f >= F.CRUNCH - 2 && f < F.SIDEWALK + 20) for (const t0 of [F.CRUNCH - 2, F.CRUNCH + 10, F.SIDEWALK - 4]) if (f >= t0 && f < t0 + 18) K.puff(f, t0, PIP.root.position.x, PIP.root.position.z, 5, 0.25, '#ffffff');
    if (f >= F.WIGGLE && f < F.WHY + 6) K.sparks && null;
    if (f >= F.TOTAL) void 0;
    if (night || dawn) K.steam(f, () => [PIP.head.getWorldPosition(new THREE.Vector3()).x, PIP.head.getWorldPosition(new THREE.Vector3()).y, PIP.head.getWorldPosition(new THREE.Vector3()).z + 0.25], { rate: f % 40 < 12 ? 3 : 0, size: 0.15, rise: 0.3, color: '#ffffff', seed: 9 });
    if (f >= TOTAL - 8) K.puff(f, TOTAL - 8, bp.x, bp.z, 8, 0.4, '#ffffff');
    K.mist(f, 174, 14); K.mist(f, F.NOON - 8, 14);
    // ---------- graphics ----------
    K.badge(f, F.TWO, '2:00 A.M.', { sx: 0.42, sy: 0.17 }, { icon: 'clock', f1: 318 });
    K.badge(f, F.SIDEWALK - 4, 'FROZEN HARD', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: F.CROSSED });
    K.badge(f, F.DAWN, 'DAWN: BRIDGE ✓', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: 577 });
    K.badge(f, F.NOON, '12:00 NOON', { sx: 0.42, sy: 0.17 }, { icon: 'clock', f1: F.WEIRD - 4 });
    K.badge(f, F.KNEE - 2, 'KNEE DEEP', { sx: 0.42, sy: 0.17 }, { icon: 'down', f1: F.HIP - 3 });
    K.badge(f, F.HIP - 2, 'HIP DEEP', { sx: 0.42, sy: 0.17 }, { icon: 'down', f1: 746 });
    K.badge(f, F.NIGHT - 4, 'NIGHT: ICE GLUE', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: F.SUN - 2 });
    K.badge(f, F.UNGLUES, 'SUN: UNGLUED', { sx: 0.42, sy: 0.17 }, { icon: 'warn', f1: 989 });
    K.emote(f, F.SLID + 4, 'bang', BAR, { dur: 24 });
    K.emote(f, F.BRIDGE, 'qbang', [PUD.root.position.x, PUD.root.position.y + 1.3, PUD.root.position.z], { dur: 30 });
    K.emote(f, F.MTN, 'zzz', BAR, { dur: 34 });
    K.emote(f, F.CROIS - 4, 'heart', () => { const h = PUD.head.getWorldPosition(new THREE.Vector3()); return [h.x, h.y + 0.45, h.z]; }, { dur: 30 });
    K.emote(f, F.SINK, 'sweat', BAR, { dur: 26 });
    K.emote(f, F.FOLDED + 2, 'qbang', BAR, { dur: 26 });
    // ---------- light: afternoon (hook) -> night -> dawn -> noon -> afternoon; night-blue x-ray then sun ----------
    let L;
    if (night) L = K.light('night', { az: 160, el: 35, hemi: 1.1, sunI: 1.6, sun: '#b0c4ff', exposure: 1.75, sat: 0.75, con: 0.42, ink: 0.55, cardTint: '#e8eeff', fog: '#101828', fogNear: 30, fogFar: 140 });
    else if (dawn) L = K.light('morning', { az: 120, el: 8, exposure: 0.7, sun: '#ff9a7a', skyHor: '#ffb0a0', sat: 0.85, ink: 0.5 });
    else if (f >= F.NOON - 8 && f < F.WEIRD - 4) L = K.light('day', { az: 60, el: 55, exposure: 0.56, sat: 0.85, ink: 0.5 });
    else L = K.light('golden', { az: 70, el: 30, exposure: 0.6, sat: 0.88, con: 0.38, ink: 0.5 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
