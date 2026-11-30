// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Fairs Started Stamping Your Hand" — invented story, engine 11: The Loophole (SCRIPTS.md §000).
// Rocco's monkey Banjo passes one fair ticket back out through the fence, nine hundred times (a nickel a trip). Gold watch,
// top hat, a fudge statue of himself; Aunt Gilda casts the ticket over the fence with a fishing rod; by Saturday forty people
// per Ferris wheel seat ("groaned like a tired giant"); the boss counts one ticket sold, nine hundred inside ("Round and round").
// One foggy night a new guard sits at the gate with an ink pad; a quiet old lady just points: every hand inside glows. Rocco is
// outside with his nickels, hand bare. Banjo gets his ride, round and round.
import { TOTAL, LINES, wf } from './handstamp_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, TER, F = {}, ROC, ROC2, STATUE, GIL, GUARD, BOSS, NEWG, LADY, BANJO, Q = [], X = [], STR, TICKET, COIN, WHEEL, GOND = [], PACK = [], CAROU, HORSES = [], INK, STAMPS = [], BSTAMP, TRACE, SACK, RODLINE, WATCH;
const H = (x, z) => (TER ? TER.h(x, z) : 0);
const P = 60;                          // one ticket trip = 60 frames
const A = [-2.3, 0.55];               // outside the bars: the front stranger takes the ticket
const G = [0.0, 0.95];                 // the gate (outside)
const I = [0.15, -1.5];                // just inside the gate
const D = [4.2, -7.5];                 // deep inside (walk away)
const FF = [-11, 3.4];                 // far left (arrive)
const Qp = (s) => s === 0 ? A : [-3.1 - (s - 1) * 0.8, 0.85 + (s - 1) * 0.32];
const BAN = [-2.3, -0.42];            // Banjo's spot inside the fence
const RO = [-3.3, 1.75];              // Rocco's spot outside
const W0 = [6.2, -13];                 // Ferris wheel
const WR = 5.4, WHY = 7.0;             // wheel radius, hub height
const C0 = [-6.8, -8.5];               // carousel
const GL = [-4.3, -1.1];               // Aunt Gilda (inside)
const S7 = [-4.9, 3.0];                // the stranger who catches Gilda's cast
const LP = [-0.9, 1.6];                // the quiet old lady
const yawTo = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { MONKEY: W(0, 'monkey'), PASSED: W(0, 'passed'), TICKET: W(0, 'ticket'), FENCE: W(0, 'fence'), NINE: W(0, 'nine'),
      TRIP: W(1, 'trip'), NICKEL: W(1, 'nickel'), FAIR1: W(1, 'fair'), NOTHING: W(1, 'nothing'),
      WORKED: W(2, 'worked'), GUARD: W(2, 'guard'), CHECKED: W(2, 'checked'), TICKETS: W(2, 'tickets'), NEVER: W(2, 'never'), FACES: W(2, 'faces'),
      BOUGHT: W(3, 'bought'), GOLD: W(3, 'gold'), WATCH: W(3, 'watch'), TOP: W(3, 'top'), HAT: W(3, 'hat'), FUDGE: W(3, 'fudge'), STATUE: W(3, 'statue'),
      ROUND1: W(4, 'round'), GRINNED: W(4, 'grinned'), BANJO: W(4, 'banjo'), WANTED: W(4, 'wanted'), FERRIS: W(4, 'ferris'), RIDE1: W(4, 'ride'),
      GILDA: W(5, 'gilda'), CAST: W(5, 'cast'), OVER: W(5, 'over'), ROD: W(5, 'fishing'),
      SATURDAY: W(6, 'saturday'), SEAT: W(6, 'seat'), FORTY: W(6, 'forty'), GROANED: W(6, 'groaned'), GIANT: W(6, 'giant'),
      BOSS: W(7, 'boss'), COUNTED: W(7, 'counted'), SOLD: W(7, 'sold'), INSIDE: W(7, 'inside'), ROUND2: W(7, 'round'), SAID: W(7, 'said'),
      HOW: W(8, 'how'), CATCH: W(8, 'catch'), BACK: W(8, 'back'),
      FOGGY: W(9, 'foggy'), NEWG: W(9, 'new'), GATE: W(9, 'gate'), INK: W(9, 'ink'),
      OFFERED: W(10, 'offered'), LADY: W(10, 'lady'),
      NOTH2: W(11, 'nothing'), POINTED: W(11, 'pointed'), EVERY: W(11, 'every'), GLOWED: W(11, 'glowed'),
      STOOD: W(12, 'stood'), NICKELS: W(12, 'nickels'), HAND: W(12, 'hand'), BARE: W(12, 'bare'),
      STAMPING: W(13, 'stamping'), HANDS: W(13, 'hands'), GOT: W(14, 'got'), RIDE2: W(14, 'ride'), ROUND3: W(14, 'round'), TIMES: W(14, 'times') };
    F.SAT0 = LINES[6][0] - 8; F.FOG0 = LINES[9][0] - 8; F.RIDE0 = LINES[14][0] - 6;

    // ================= ground: rolling meadow outside, trampled fairground inside =================
    TER = N.terrain({ w: 140, d: 140, hills: 2.4, colors: ['#3e5a2e', '#4a6a34', '#6a5a3a'], keep: [[-16, 16, -18, 5]], seed: 11 });
    N.mountains({ radius: 90, count: 9, h: 18, arc: [Math.PI * 1.05, Math.PI * 1.95], seed: 5 });
    N.scatter({ x0: -30, x1: 30, z0: 0.3, z1: 22, h: H, kinds: { grass: 9000, grass2: 6000, flowerW: 300, flowerR: 120, pebble: 900, twig: 260, leaf: 600, stone: 60, mushroom: 40, fern: 90 }, avoid: [[-1.2, 1.2, 0, 3]], clump: true, seed: 3 });
    N.scatter({ x0: -16, x1: 16, z0: -18, z1: -0.3, h: H, kinds: { hay: 3500, grass: 4000, dry: 2500, pebble: 1400, leaf: 900, twig: 300, stone: 40 }, avoid: [[C0[0] - 3.3, C0[0] + 3.3, C0[1] - 3.3, C0[1] + 3.3]], clump: true, seed: 7 });
    for (let k = 0; k < 18; k++) { const x = -34 + k * 4 + (k % 3), z = -20 - (k % 4) * 3; const t = S.tree({ h: 5 + (k % 3), seed: k + 3, colors: ['#2a4a2a', '#34552e', '#24402a'] }); t.position.set(x, H(x, z), z); }
    for (const [x, z, s] of [[-12, 6, 1], [11, 7, 2], [-16, 12, 3], [15, 13, 4], [-8, 14, 5]]) { const t = S.tree({ h: 4.5, seed: s + 30, colors: ['#2a4a2a', '#34552e'] }); t.position.set(x, H(x, z), z); }
    for (let i = 0; i < 9; i++) { const x = -22 + i * 5.3, z = 6 + (i % 3) * 4; if (Math.abs(x) < 6) continue; N.bush({ x, y: H(x, z), z, size: 0.9 + (i % 3) * 0.3, seed: i + 4, colors: ['#2e4a2a', '#3a5a2e', '#4a6a34'] }); }
    for (let i = 0; i < 8; i++) { const x = -20 + i * 6, z = 9 + (i % 2) * 5; if (Math.abs(x) < 5) continue; N.rock({ x, y: H(x, z), z, size: 0.5 + (i % 3) * 0.3, seed: i, color: '#7a746a' }); }
    // moon + stars
    { const m = new THREE.Mesh(new THREE.CircleGeometry(4, 40), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })); m.position.set(-24, 30, -80); m.userData.ndSkip = true; sc.add(m);
      const sg = new THREE.BufferGeometry(), pts = []; for (let k = 0; k < 400; k++) { const a = Math.PI * (1.05 + hash(k) * 0.9), e = 0.12 + hash(k + 7) * 0.7; pts.push(Math.cos(a) * 110 * Math.cos(e), 110 * Math.sin(e), Math.sin(a) * 110 * Math.cos(e)); }
      sg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); const st = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#fff8e0', size: 0.5, fog: false })); sc.add(st); }

    const STAT = K.group();
    const iron = K.paint('#1e2226', { metal: 0.6, rough: 0.4 }), gd = K.gold({ rough: 0.3 }), red = K.paint('#c0392b'), cream = K.paint('#f4ead2'), wood = K.mat('wood', '#7a5234');
    // ================= the fence: iron bars with gold finials, a lit arch over the gate =================
    for (let x = -15; x <= 15; x += 0.22) { if (Math.abs(x) < 1.05) continue; K.cyl(0.022, 0.022, 1.9, iron, x, 0, 0, STAT, 6); K.sphere(0.04, gd, x, 1.93, 0, STAT); }
    for (const y of [0.25, 1.65]) { K.slab(-15, -1.05, y, y + 0.06, -0.03, 0.03, iron, STAT); K.slab(1.05, 15, y, y + 0.06, -0.03, 0.03, iron, STAT); }
    for (const x of [-1.15, 1.15]) { K.rbox(0.26, 3.7, 0.26, 0.04, K.mat('brick', '#8a3a2a', { detail: 0.3 }), x, 1.85, 0, STAT); K.sphere(0.18, gd, x, 3.85, 0, STAT); }
    { const arch = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.07, 10, 40, Math.PI), gd); arch.position.set(0, 3.6, 0); STAT.add(arch);
      K.rbox(2.6, 0.62, 0.1, 0.05, K.paint('#2a1a3a', { rough: 0.3 }), 0, 4.55, 0.02, STAT); const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.5), S.textMat('MOONLIGHT FAIR', { bg: '#2a1a3a', fg: '#f2c230', w: 600, h: 125, border: false })); sg.position.set(0, 4.55, 0.08); STAT.add(sg); }
    // ================= hero prop: the ticket booth (glossy red + gold, bulbs, sign, brass cash box) =================
    const BOOTH = K.group(); BOOTH.position.set(2.35, 0, -1.45);
    { const rp = K.paint('#b8282e', { rough: 0.22 }), wp = K.paint('#f4ead2', { rough: 0.3 });
      K.rbox(1.5, 1.05, 1.2, 0.06, rp, 0, 0.53, 0, BOOTH); K.rbox(1.56, 0.08, 1.26, 0.03, gd, 0, 1.08, 0, BOOTH); K.rbox(1.56, 0.08, 1.26, 0.03, gd, 0, 0.04, 0, BOOTH);
      for (const [x, z] of [[-0.7, 0.55], [0.7, 0.55], [-0.7, -0.55], [0.7, -0.55]]) K.cyl(0.05, 0.05, 1.2, gd, x, 1.1, z, BOOTH, 12);
      K.rbox(1.5, 0.5, 0.06, 0.03, rp, 0, 1.7, -0.55, BOOTH); K.rbox(0.06, 0.5, 1.2, 0.03, rp, -0.72, 1.7, 0, BOOTH); K.rbox(0.06, 0.5, 1.2, 0.03, rp, 0.72, 1.7, 0, BOOTH);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.8, 4), K.paint('#f2c230', { rough: 0.3 })); roof.rotation.y = Math.PI / 4; roof.position.y = 2.75; BOOTH.add(roof); K.sphere(0.1, gd, 0, 3.2, 0, BOOTH);
      K.rbox(1.7, 0.42, 0.08, 0.04, K.paint('#2a1a3a', { rough: 0.3 }), 0, 2.2, 0.62, BOOTH); const s1 = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.34), S.textMat('TICKETS 25¢', { bg: '#2a1a3a', fg: '#f2c230', w: 460, h: 100, border: false })); s1.position.set(0, 2.2, 0.67); BOOTH.add(s1);
      for (let k = 0; k < 9; k++) K.sphere(0.035, new THREE.MeshBasicMaterial({ color: k % 2 ? '#ffe08a' : '#ffb070' }), -0.78 + k * 0.195, 2.45, 0.66, BOOTH);
      for (let k = 0; k < 9; k++) K.sphere(0.035, new THREE.MeshBasicMaterial({ color: k % 2 ? '#ffb070' : '#ffe08a' }), -0.78 + k * 0.195, 1.95, 0.66, BOOTH);
      K.rbox(1.3, 0.06, 0.4, 0.02, wp, 0, 1.1, 0.75, BOOTH);   // counter shelf
      // brass cash box "FAIR CASH" with an open lid (empty) + a stack of yellow tickets + a bell
      const cb = K.group(BOOTH); cb.position.set(-0.35, 1.13, 0.75); K.rbox(0.36, 0.16, 0.24, 0.03, K.gold({ color: '#c8984a', rough: 0.3 }), 0, 0.08, 0, cb); const lid = K.rbox(0.36, 0.03, 0.24, 0.01, gd, 0, 0.2, -0.13, cb); lid.rotation.x = -1.1;
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.08), S.textMat('FAIR CASH', { bg: '#7a2e34', fg: '#f4ead2', w: 160, h: 44, border: false })); lb.position.set(0, 0.08, 0.125); cb.add(lb);
      for (let k = 0; k < 6; k++) K.rbox(0.16, 0.008, 0.08, 0.002, K.paint('#f2c230'), 0.3, 1.14 + k * 0.009, 0.75, BOOTH);
      K.sphere(0.05, gd, 0.5, 1.16, 0.8, BOOTH, 1, 0.7, 1); K.cyl(0.07, 0.07, 0.01, gd, 0.5, 1.13, 0.8, BOOTH, 14);
      const pr = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.6), S.textMat('NO|MONKEYS', { bg: '#f4ead2', fg: '#c0392b', w: 160, h: 190 })); pr.position.set(0.76, 0.6, 0.1); pr.rotation.y = Math.PI / 2; BOOTH.add(pr);
      for (let k = 0; k < 4; k++) K.rbox(0.04, 0.9, 0.02, 0.01, gd, -0.55 + k * 0.37, 0.53, 0.61, BOOTH); }
    BOOTH.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    // ================= inside: carousel, Ferris wheel, pie tent, food stalls, string lights, crates =================
    CAROU = K.group(); CAROU.position.set(C0[0], 0, C0[1]);
    { K.cyl(3.1, 3.1, 0.3, K.paint('#7a2e34', { rough: 0.3 }), 0, 0, 0, CAROU, 40); K.cyl(3.15, 3.15, 0.06, gd, 0, 0.3, 0, CAROU, 40);
      const spin = K.group(CAROU); CAROU.userData.spin = spin; K.cyl(0.3, 0.3, 3.2, K.paint('#f4ead2'), 0, 0.3, 0, spin, 20);
      const can = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.4, 16, 1, true), K.toon({ color: '#ffffff', map: (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 32; const g = c.getContext('2d'); for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? '#f4ead2' : '#c0392b'; g.fillRect(k * 16, 0, 16, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })(), kind: 'fabric' }));
      can.material.side = THREE.DoubleSide; can.position.y = 4.2; spin.add(can); K.sphere(0.2, gd, 0, 4.95, 0, spin);
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; K.sphere(0.06, new THREE.MeshBasicMaterial({ color: k % 2 ? '#ffe08a' : '#ff9a6a' }), Math.cos(a) * 3.35, 3.5, Math.sin(a) * 3.35, spin); }
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; K.cyl(0.035, 0.035, 3.2, gd, Math.cos(a) * 2.3, 0.3, Math.sin(a) * 2.3, spin, 8); } }
    for (let k = 0; k < 4; k++) HORSES.push(K.animal('horse', { name: 'chorse' + k, scale: 0.5, color: ['#f4ead2', '#c8884a', '#f4ead2', '#6a4a3a'][k], seed: k }));
    WHEEL = K.group(); WHEEL.position.set(W0[0], WHY, W0[1]);
    { const wp = K.paint('#f4ead2', { rough: 0.35 }), lp = K.paint('#2a3a5a', { metal: 0.5, rough: 0.4 });
      for (const z of [-0.45, 0.45]) { const rim = new THREE.Mesh(new THREE.TorusGeometry(WR, 0.08, 8, 64), wp); rim.position.z = z; WHEEL.add(rim); const rim2 = new THREE.Mesh(new THREE.TorusGeometry(WR * 0.62, 0.05, 8, 48), wp); rim2.position.z = z; WHEEL.add(rim2);
        for (let k = 0; k < 20; k++) { const sp = K.rbox(WR, 0.05, 0.05, 0.02, wp, 0, 0, z, WHEEL); sp.geometry.translate(WR / 2, 0, 0); sp.position.set(0, 0, z); sp.rotation.z = k / 20 * Math.PI * 2; } }
      K.cyl(0.45, 0.45, 1.2, gd, 0, 0, 0, WHEEL, 24).rotation.x = Math.PI / 2;
      for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2; K.sphere(0.07, new THREE.MeshBasicMaterial({ color: ['#ffe08a', '#ff8a8a', '#8ad8ff', '#ffb070'][k % 4] }), Math.cos(a) * (WR + 0.12), Math.sin(a) * (WR + 0.12), 0.5, WHEEL); }
      // legs (static)
      for (const s of [-1, 1]) for (const z of [-0.9, 0.9]) { const lg = K.rbox(0.22, WHY / Math.cos(0.38) + 0.3, 0.22, 0.05, lp, W0[0] + s * WHY * Math.tan(0.38) / 2, WHY / 2, W0[1] + z, STAT); lg.rotation.z = s * 0.38; }
      K.rbox(5.6, 0.5, 2.4, 0.08, K.paint('#7a2e34'), W0[0], 0.25, W0[1], STAT);
      const ws = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.6), S.textMat('THE BIG WHEEL', { bg: '#2a1a3a', fg: '#f2c230', w: 500, h: 100 })); ws.position.set(W0[0], 0.9, W0[1] + 1.25); STAT.add(ws); }
    const NG = 10;
    for (let k = 0; k < NG; k++) { const g = K.group(); const c = ['#c0392b', '#2a62c8', '#f2c230', '#2a8a5a', '#d86a2a'][k % 5];
      K.rbox(1.1, 0.55, 0.9, 0.08, K.paint(c, { rough: 0.25 }), 0, -0.85, 0, g); K.rbox(1.2, 0.07, 1.0, 0.03, gd, 0, -0.56, 0, g); const rf = K.rbox(1.2, 0.08, 1.0, 0.05, K.paint(c, { rough: 0.25 }), 0, 0.0, 0, g); void rf;
      for (const x of [-0.5, 0.5]) K.cyl(0.02, 0.02, 0.85, gd, x, -0.85, 0, g, 6);
      // the packed riders (Saturday): heads + bodies, cheap
      const pk = K.group(g); for (let j = 0; j < 6; j++) { K.sphere(0.13, K.paint('#fbf9f4', { rough: 0.8 }), -0.42 + (j % 3) * 0.42 + (j > 2 ? 0.2 : 0), -0.12 + (j > 2 ? 0.1 : 0), 0.15 - (j > 2 ? 0.25 : 0), pk); K.sphere(0.15, K.paint(['#7a4a9a', '#3a7a4a', '#c0632a', '#2a6a9a', '#d8a830', '#a83a3a'][(j + k) % 6]), -0.42 + (j % 3) * 0.42 + (j > 2 ? 0.2 : 0), -0.36 + (j > 2 ? 0.1 : 0), 0.15 - (j > 2 ? 0.25 : 0), pk, 1, 1.1, 0.8); }
      for (let j = 0; j < 3; j++) { K.sphere(0.12, K.paint('#fbf9f4', { rough: 0.8 }), -0.35 + j * 0.35, 0.36, 0, pk); K.sphere(0.13, K.paint('#2a4a6a'), -0.35 + j * 0.35, 0.18, 0, pk); }   // people on the roof too
      pk.visible = false; PACK.push(pk); WHEEL.add(g); GOND.push(g); }
    // pie tent + food stalls with signs
    { const tent = new THREE.Mesh(new THREE.ConeGeometry(3.2, 3.4, 12, 1, true), K.toon({ color: '#ffffff', map: (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 32; const g = c.getContext('2d'); for (let k = 0; k < 12; k++) { g.fillStyle = k % 2 ? '#f4ead2' : '#2a62c8'; g.fillRect(k * 21.3, 0, 21.3, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })(), kind: 'fabric' }));
      tent.material.side = THREE.DoubleSide; tent.position.set(-1.5, 3.3, -14); STAT.add(tent); K.cyl(2.9, 2.9, 1.6, K.toon({ color: '#f4ead2', kind: 'fabric' }), -1.5, 0, -14, STAT, 12);
      const ts = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.5), S.textMat('PIE CONTEST', { bg: '#2a62c8', fg: '#fff', w: 440, h: 100 })); ts.position.set(-1.5, 2.0, -11.05); STAT.add(ts); }
    const stall = (x, z, txt, col, yaw) => { const g = K.group(STAT); g.position.set(x, 0, z); g.rotation.y = yaw;
      K.rbox(2.0, 1.0, 1.0, 0.05, K.mat('wood', '#a8703a'), 0, 0.5, 0, g); for (const sx of [-0.95, 0.95]) K.cyl(0.05, 0.05, 2.4, K.mat('wood', '#6a4428'), sx, 0, 0.45, g, 8);
      const aw = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.0), K.toon({ color: '#ffffff', map: (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 32; const gg = c.getContext('2d'); for (let k = 0; k < 8; k++) { gg.fillStyle = k % 2 ? '#f4ead2' : col; gg.fillRect(k * 16, 0, 16, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })(), kind: 'fabric' }));
      aw.material.side = THREE.DoubleSide; aw.position.set(0, 2.35, 0.55); aw.rotation.x = -0.6; g.add(aw);
      const s = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.4), S.textMat(txt, { bg: col, fg: '#fff', w: 400, h: 90 })); s.position.set(0, 1.25, 0.52); g.add(s);
      for (let k = 0; k < 5; k++) K.sphere(0.12, K.paint(['#f8b0c8', '#f4ead2', '#ffd080'][k % 3], { rough: 0.8 }), -0.7 + k * 0.35, 1.12, 0.2, g); };
    stall(2.6, -5.2, 'COTTON CANDY', '#d0508a', -0.2); stall(-3.0, -4.4, 'POPCORN', '#c0392b', 0.25); stall(9.5, -5.5, 'HOT CORN', '#2a8a5a', -0.5); stall(-10.5, -4, 'LEMONADE', '#d8a830', 0.5);
    for (let k = 0; k < 8; k++) { const x = -13 + k * 3.6, z = -2.2 - (k % 3) * 0.6; if (Math.abs(x) < 3) continue; K.rbox(0.6, 0.6, 0.6, 0.04, K.mat('wood', '#8a5a34'), x, 0.3, z, STAT); if (k % 2) K.cyl(0.28, 0.32, 0.85, K.mat('wood', '#6a4428'), x + 0.7, 0, z + 0.2, STAT, 14); }
    for (let k = 0; k < 5; k++) { const b = S.board(['RING TOSS', 'BIG|PRIZES', 'WIN A|GOLDFISH', 'STRONG|MAN', 'GUESS|YOUR WEIGHT'][k], 1.4, 0.8, { frame: '#7a2e34', bg: '#f4ead2', fg: '#7a2e34' }, STAT); b.position.set(-12 + k * 6.2, 0, -10.5 - (k % 2) * 1.5); b.scale.setScalar(0.8); }
    // string lights (catenaries of glowing bulbs)
    { const bulbs = []; const run = (a, b, sag, n) => { for (let k = 0; k <= n; k++) { const t = k / n; bulbs.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t) - sag * Math.sin(Math.PI * t), lerp(a[2], b[2], t)]); } };
      run([-1.15, 3.8, 0], [C0[0], 4.9, C0[1]], 1.0, 22); run([1.15, 3.8, 0], [W0[0] - 2, 6.5, W0[1] + 1], 1.4, 26); run([-1.15, 3.8, 0], [-14, 3.4, -1], 0.7, 20); run([1.15, 3.8, 0], [14, 3.4, -1], 0.7, 20);
      run([C0[0], 4.9, C0[1]], [-1.5, 5.0, -14], 0.9, 18); run([-1.5, 5.0, -14], [W0[0] - 2, 6.5, W0[1] + 1], 0.9, 18); run([2.6, 2.4, -5.2], [-3.0, 2.4, -4.4], 0.5, 14);
      const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }), bulbs.length); const m4 = new THREE.Matrix4(), cl = new THREE.Color();
      bulbs.forEach((p, k) => { m4.makeTranslation(p[0], p[1], p[2]); im.setMatrixAt(k, m4); im.setColorAt(k, cl.set(['#ffe08a', '#ff8a8a', '#8ad8ff', '#ffc070', '#b8ff9a'][k % 5])); }); sc.add(im); }
    // outside: a lamp post, a wooden sign, a hay cart
    { const sg = S.board('FAIR|TONIGHT', 1.6, 0.9, { frame: '#2a1a3a', bg: '#f2c230', fg: '#2a1a3a' }, STAT); sg.position.set(-6.5, H(-6.5, 4.6), 4.6); sg.rotation.y = 0.3; sg.scale.setScalar(0.8); }
    { K.rbox(2.2, 0.5, 1.2, 0.05, K.mat('wood', '#8a6a3a'), 6.5, H(6.5, 3.4) + 0.75, 3.4, STAT); for (const x of [5.7, 7.3]) { const wh = K.cyl(0.45, 0.45, 0.1, K.mat('wood', '#5a3a22'), x, H(x, 3.4) + 0.45, 4.05, STAT, 16); wh.rotation.x = Math.PI / 2; } for (let k = 0; k < 6; k++) K.sphere(0.4, K.mat('grime', '#d8b860'), 5.8 + k * 0.3, H(6.5, 3.4) + 1.1, 3.4 + (k % 2) * 0.2, STAT, 1, 0.6, 1); }
    K.rbox(0.6, 0.06, 0.5, 0.02, K.mat('wood', '#7a5234'), 1.5, 0.6, 0.45, STAT); for (const [a, b] of [[-0.25, -0.2], [0.25, -0.2], [-0.25, 0.2], [0.25, 0.2]]) K.cyl(0.025, 0.025, 0.6, K.mat('wood', '#5a3a22'), 1.5 + a, 0, 0.45 + b, STAT, 6);
    K.rbox(0.55, 0.5, 0.55, 0.04, K.mat('wood', '#8a5a34'), -0.57, 0.25, -0.36, STAT); { const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.14), S.textMat('PRIZES', { bg: '#8a5a34', fg: '#f4ead2', w: 120, h: 40, border: false })); lb.position.set(-0.57, 0.3, -0.08); STAT.add(lb); }
    S.bake(STAT);
    // lamps (4): the gate/booth, the carousel, the wheel base, the pie tent glow
    K.lamp(1.4, 3.0, 1.6, { color: '#ffc080', intensity: 11, distance: 11, flicker: 0.05, glowS: 0.8 });
    K.lamp(C0[0], 3.0, C0[1] + 1.5, { color: '#ffa070', intensity: 10, distance: 11, flicker: 0.04, glowS: 1.0 });
    K.lamp(W0[0], 2.5, W0[1] + 3, { color: '#ffd090', intensity: 10, distance: 13, glowS: 0.8 });
    K.lamp(-1.5, 2.2, -10.5, { color: '#ffb080', intensity: 7, distance: 10, flicker: 0.06, glowS: 0.6 });

    // ================= props that move =================
    TICKET = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.006), K.paint('#f2c230', { rough: 0.4 })); TICKET.castShadow = true; sc.add(TICKET);
    { const s = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.015, 0.008), K.paint('#c0392b')); TICKET.add(s); }
    COIN = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.01, 16), K.chrome()); sc.add(COIN);
    WATCH = K.group(); { const w = K.cyl(0.09, 0.09, 0.03, gd, 0, 0, 0, WATCH, 24); w.rotation.x = Math.PI / 2; const fc = new THREE.Mesh(new THREE.CircleGeometry(0.075, 24), new THREE.MeshBasicMaterial({ color: '#fbf6ea' })); fc.position.z = 0.017; WATCH.add(fc); K.rbox(0.008, 0.05, 0.004, 0.002, K.paint('#1a1a1a'), 0, 0.02, 0.02, WATCH); const ch = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.008, 6, 20, Math.PI), gd); ch.position.y = -0.1; ch.rotation.z = Math.PI; WATCH.add(ch); }
    SACK = K.group(); { K.sphere(0.32, K.toon({ color: '#c8b48a', kind: 'fabric', amt: 0.3 }), 0, 0.3, 0, SACK, 1, 0.95, 1); K.cyl(0.08, 0.12, 0.12, K.toon({ color: '#a8946a', kind: 'fabric' }), 0, 0.62, 0, SACK, 10); const l = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.18), S.textMat('5¢', { bg: '#c8b48a', fg: '#2a4a3a', w: 80, h: 48, border: false })); l.position.set(0, 0.32, 0.32); SACK.add(l);
      for (let k = 0; k < 12; k++) { const c = K.cyl(0.05, 0.05, 0.01, K.chrome(), -0.5 + hash(k) * 1.0, 0.005, -0.3 + hash(k + 3) * 0.6, SACK, 12); void c; } }
    INK = K.group(); { K.rbox(0.36, 0.06, 0.24, 0.02, K.paint('#2a1a3a', { rough: 0.3 }), 0, 0.03, 0, INK); const pad = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.18), new THREE.MeshBasicMaterial({ color: '#9a5cff' })); pad.rotation.x = -Math.PI / 2; pad.position.y = 0.062; INK.add(pad);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.06), S.textMat('GLOW INK', { bg: '#2a1a3a', fg: '#c8a0ff', w: 200, h: 36, border: false })); lb.position.set(0, 0.03, 0.122); INK.add(lb); }
    // the fishing line from Gilda's rod tip to the flying ticket
    RODLINE = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 4), new THREE.MeshBasicMaterial({ color: '#e8e8e8' })); sc.add(RODLINE);
    TRACE = K.trace([[BAN[0], 0.9, BAN[1]], [A[0], 1.0, A[1] + 0.1], [G[0] - 0.3, 1.1, G[1]], [I[0], 1.3, I[1]], [-0.7, 2.0, -1.2], [BAN[0], 0.9, BAN[1]]], { color: '#ffe060', r: 0.03 });

    // ================= cast =================
    ROC = K.stick({ jacket: '#2a6a4a', vest: '#c0392b', bowtie: '#f2c230', moustache: '#3a2418', hat: 'cap', cap: '#2a1a3a', belt: '#3a2418', pants: '#3a2a1e', collar: '#ffffff' }, { key: 'rocco' });
    ROC2 = K.stick({ jacket: '#2a6a4a', vest: '#c0392b', bowtie: '#f2c230', moustache: '#3a2418', hat: 'tophat', hatColor: '#1a1a22', belt: '#3a2418', pants: '#3a2a1e', collar: '#ffffff' }, { key: 'rocco2' });
    STATUE = K.stick({ skin: '#6a3a1e', jacket: '#5a3018', vest: '#4a2412', bowtie: '#7a4422', moustache: '#2a140a', hat: 'tophat', hatColor: '#4a2412', belt: '#3a1e0e', pants: '#4a2814', collar: '#7a4a2a', boots: '#3a1e0e', gloves: '#6a3a1e' }, { key: 'fudge' });
    GIL = K.stick({ dress: '#2a8a8a', jacket: '#2a8a8a', hairStyle: 'bun', hair: '#d8d0c8', glasses: true, scarf: '#7a4a9a', apron: '#f4ead2', boots: '#3a2418' }, { key: 'gilda' });
    GUARD = K.stick({ jacket: '#2a3a6a', pants: '#1e2638', hat: 'police', badge: true, tie: '#1a1a22', moustache: '#8a8a8a', belt: '#1a1a1a', build: 'stout' }, { key: 'guard' });
    BOSS = K.stick({ jacket: '#7a2e34', vest: '#f2c230', bowtie: '#1a1a22', hat: 'tophat', hatColor: '#7a2e34', moustache: '#e8e4dc', belt: '#3a2418', pants: '#1a1a22', build: 'stout' }, { key: 'boss' });
    NEWG = K.stick({ jacket: '#3a2a5a', vest: '#c8a0ff', hat: 'beanie', hatColor: '#2a62c8', glasses: true, scarf: '#f2c230', pants: '#2a2a30', badge: true }, { key: 'newguard' });
    LADY = K.stick({ dress: '#c86a8a', jacket: '#c86a8a', hairStyle: 'bun', hair: '#f0ece4', glasses: true, scarf: '#f4ead2', boots: '#5a2a3a' }, { key: 'lady' });
    BANJO = K.animal('monkey', { name: 'banjo', scale: 1.4, seed: 2 });
    BSTAMP = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: '#b97cff' })); BSTAMP.scale.set(1, 0.5, 1); sc.add(BSTAMP);
    Q = S.extras(7, { seed: 40 }).map((e) => e.r);
    X = S.extras(9, { seed: 3 }).map((e) => e.r);
    STR = S.extras(1, { seed: 77 }).map((e) => e.r)[0];
    const glow = () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), new THREE.MeshBasicMaterial({ color: '#b878ff' })); m.visible = false; return m; };
    for (const r of [...X, LADY]) { const g = glow(); r.hands.R.add(g); g.scale.setScalar(1 / Math.max(0.01, r.hands.R.scale.x || 1)); STAMPS.push(g); }
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const sat = f >= F.SAT0, fog = f >= F.FOG0, loopOn = f < F.SAT0 + 30;   // the ticket loop runs until Saturday
    const cyc = Math.floor(f / P), u = (f % P) / P;
    // ---------- the fair moving ----------
    const wa = f * (sat && !fog ? 0.0012 : f >= F.RIDE0 ? 0.012 : 0.004) + (f >= F.RIDE0 ? (f - F.RIDE0) * 0.0 : 0) + (sat && !fog ? 0 : 0);
    const groan = sat && !fog ? 0.025 * Math.sin(f * 0.7) * sm(F.GROANED - 6, F.GROANED + 4, f) * (1 - sm(F.BOSS - 8, F.BOSS, f)) : 0;
    WHEEL.rotation.z = wa; WHEEL.position.set(W0[0] + groan, WHY + groan * 0.5, W0[1]);
    GOND.forEach((g, k) => { const a = k / GOND.length * Math.PI * 2 + wa; g.position.set(Math.cos(a) * WR - Math.cos(a) * 0, Math.sin(a) * WR, 0); g.rotation.z = -wa + 0.08 * Math.sin(f * 0.05 + k) + groan * 4; PACK[k].visible = sat && !fog; });
    const ca = f * 0.012; CAROU.userData.spin.rotation.y = ca;
    HORSES.forEach((h, k) => { const a = k / 4 * Math.PI * 2 - ca; const x = C0[0] + Math.cos(a) * 2.3, z = C0[1] - Math.sin(a) * 2.3; h.set(f + k * 9, { x, z, y: 0.36 + 0.18 * Math.sin(f * 0.1 + k * 1.6), yaw: -a, mode: 'stand' }); });
    // ---------- the ticket loop (queue of strangers; Banjo passes the ticket out through the bars) ----------
    const qpos = (i) => { const st = (((cyc - i) % 7) + 7) % 7; let x, z, yaw = Math.PI, walking = false, vis = true;
      if (st === 0) { if (u < 0.3) { [x, z] = A; yaw = Math.PI - 0.6; } else if (u < 0.58) { const t = sm(0.3, 0.58, u); x = lerp(A[0], G[0], t); z = lerp(A[1], G[1], t); yaw = yawTo(A, G); walking = true; } else if (u < 0.7) { [x, z] = G; yaw = -Math.PI / 2 - 0.3; } else { const t = sm(0.7, 1, u); x = lerp(G[0], I[0], t); z = lerp(G[1], I[1], t); yaw = Math.PI; walking = true; } }
      else if (st === 1) { const t = sm(0, 1, u); x = lerp(I[0], D[0], t); z = lerp(I[1], D[1], t); yaw = yawTo(I, D); walking = true; }
      else if (st === 2) { const t = sm(0, 1, u); const q = Qp(4); x = lerp(FF[0], q[0], t); z = lerp(FF[1], q[1], t); yaw = yawTo(FF, q); walking = true; }
      else { const s = 7 - st; const a = Qp(s), b = Qp(s - 1), t = sm(0.3, 0.6, u); x = lerp(a[0], b[0], t); z = lerp(a[1], b[1], t); walking = t > 0 && t < 1; yaw = walking ? yawTo(a, b) : Math.PI / 2 + 0.25; }
      return { x, z, yaw, walking, st, vis }; };
    let front = null;
    Q.forEach((r, i) => { const p = qpos(i); const on = loopOn;
      const act = p.walking ? T.act(f, [[0, 'walk', { expr: 'smile' }]], { seed: 20 + i, phase: (f / 30 * 1.7 + i * 0.3) % 1, blink: blink(20 + i) })
        : p.st === 0 && u < 0.3 ? T.act(f, [[0, 'reach', { expr: 'grin', R: [0.5, 0.1, 'open', true] }]], { seed: 20 + i, blink: blink(20 + i) })
        : p.st === 0 ? T.act(f, [[0, 'show', { expr: 'smug', R: [0.45, -0.1, 'open', true] }]], { seed: 20 + i, blink: blink(20 + i) })
        : T.act(f, [[0, ['idle', 'cross', 'lookAround', 'hips'][i % 4], { expr: ['neutral', 'smile', 'confused'][i % 3] }]], { seed: 20 + i, blink: blink(20 + i) });
      r.set(act, { x: p.x, z: p.z, y: H(p.x, p.z), yaw: p.yaw, visible: on && !(p.st === 1 && u > 0.92) && !(p.st === 2 && u < 0.08) });
      if (p.st === 0) front = { r, p }; });
    // ticket position
    let tk = null;
    if (loopOn) {
      if (u < 0.22) { const t = sm(0.02, 0.2, u); tk = [lerp(BAN[0], A[0], t), lerp(0.95, 1.05, t), lerp(BAN[1] + 0.25, A[1] - 0.15, t)]; }
      else if (u < 0.72 && front) { front.r.root.updateMatrixWorld(true); const v = new THREE.Vector3(); front.r.hands.R.getWorldPosition(v); tk = [v.x, v.y + 0.04, v.z]; }
      else { const t = sm(0.74, 0.97, u); tk = [lerp(I[0] - 0.1, BAN[0], t), lerp(1.3, 0.95, t) + 1.4 * Math.sin(Math.PI * t), lerp(I[1] + 0.3, BAN[1] + 0.25, t)]; }
    }
    // Gilda's cast (line 5): the ticket flies on the line over the fence to a stranger outside
    const castT = sm(F.CAST + 2, F.ROD + 4, f);
    const inCast = f >= F.GILDA - 30 && f < F.SAT0;
    if (inCast && f >= F.CAST - 2) { const rt = [GL[0] + 0.25, 2.9, GL[1] + 0.9]; tk = [lerp(rt[0], S7[0] + 0.3, castT), lerp(rt[1] - 0.2, 1.1, castT) + 2.0 * Math.sin(Math.PI * castT), lerp(rt[2], S7[1] - 0.3, castT)];
      const a = new THREE.Vector3(...rt), b = new THREE.Vector3(...tk), m = a.clone().add(b).multiplyScalar(0.5); RODLINE.position.copy(m); RODLINE.scale.set(1, a.distanceTo(b), 1); RODLINE.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); RODLINE.visible = castT < 0.98; }
    else RODLINE.visible = false;
    // later beats: the ticket in Banjo's paw / offered to the lady / gone
    if (f >= F.SAT0 && f < F.FOG0) tk = null;
    if (f >= F.FOG0) { const off = sm(F.OFFERED - 4, F.OFFERED + 8, f); tk = f < F.GLOWED + 40 ? [lerp(BAN[0] + 0.2, BAN[0] + 0.25, off), lerp(0.95, 1.08, off), lerp(BAN[1] + 0.3, 0.32, off)] : null; }
    TICKET.visible = !!tk; if (tk) { TICKET.position.set(...tk); TICKET.rotation.set(0.3 * Math.sin(f * 0.3), f * 0.05 * (u > 0.74 && loopOn ? 3 : 0.3), 0.2 * Math.sin(f * 0.2)); }
    // nickel: from the front stranger to Rocco each trip
    const ct = sm(0.08, 0.26, u); COIN.visible = loopOn && u > 0.08 && u < 0.27 && f < F.SAT0; COIN.position.set(lerp(A[0] - 0.3, RO[0] + 0.3, ct), 1.0 + 0.8 * Math.sin(Math.PI * ct), lerp(A[1] + 0.1, RO[1] - 0.2, ct)); COIN.rotation.set(f * 0.5, 0, f * 0.3);
    // ---------- Banjo ----------
    let bp = { x: BAN[0], z: BAN[1], yaw: 0, mode: loopOn ? (u < 0.22 ? 'beg' : u > 0.88 ? 'jump' : 'sit') : 'sit', look: 0, expr: 'happy' };
    if (f >= F.BANJO - 6 && f < F.GILDA - 30) bp = { x: -0.57, z: -0.36, yaw: 2.65, mode: 'beg', look: 0, expr: 'happy', y0: 0.5 };        // gazes back at the wheel
    if (inCast) bp = { x: GL[0] + 0.9, z: GL[1] + 0.2, yaw: 0.4, mode: castT > 0 && castT < 1 ? 'jump' : 'sit', look: 0, expr: 'happy' };
    if (sat && !fog) bp = { x: -0.8, z: -0.7, yaw: 0.3, mode: f % 30 < 15 ? 'beg' : 'sit', expr: 'happy' };
    if (fog) bp = { x: BAN[0] + 0.15, z: BAN[1] + 0.05, yaw: 0.1, mode: f >= F.OFFERED - 4 && f < F.GLOWED + 40 ? 'beg' : 'sit', expr: f >= F.GLOWED ? 'shock' : 'happy' };
    if (f >= F.STAMPING - 4) bp = { x: 0.5, z: 0.4, yaw: Math.PI * 0.9, mode: 'beg', expr: 'happy' };
    if (f >= F.RIDE0) bp = null;
    if (bp) { BANJO.set(f, { ...bp, y: H(bp.x, bp.z) + (bp.y0 || 0) }); }
    else { const gi = 0, a = gi / GOND.length * Math.PI * 2 + WHEEL.rotation.z; const gx = W0[0] + Math.cos(a) * WR, gy = WHY + Math.sin(a) * WR - 0.58; BANJO.set(f, { x: gx, z: W0[1] + 0.05, y: gy, yaw: 0, mode: 'beg', expr: 'happy' }); }
    BANJO.root.visible = true;
    // Banjo's stamped paw (from "stamping")
    if (f >= F.STAMPING + 2) { BANJO.root.updateMatrixWorld(true); const v = new THREE.Vector3(0.15, 0.62, 0.18); BANJO.root.localToWorld(v); BSTAMP.position.copy(v); BSTAMP.visible = true; } else BSTAMP.visible = false;
    // ---------- Rocco ----------
    const hatOn = f >= F.TOP - 2;
    let rp = { x: RO[0], z: RO[1], yaw: 0.9 };
    if (sat && !fog) rp = { x: -1.9, z: 1.9, yaw: 0.8 };
    if (fog) rp = { x: -2.6, z: 2.3, yaw: 0.9 };
    if (f >= F.STOOD - 6 && f < F.STAMPING - 4) { const t = sm(F.STOOD - 6, F.HAND, f); rp = { x: lerp(-2.6, -0.5, t), z: lerp(2.3, 1.55, t), yaw: f < F.HAND ? 1.6 : 1.9 }; }
    if (f >= F.STAMPING - 4) rp = { x: -0.7, z: 1.9, yaw: 1.2 };
    const rk = [[0, 'show', { expr: 'smug', R: [0.42, -0.05, 'moneybag'] }], [F.NICKEL - 3, 'show', { expr: 'grin', R: [0.5, -0.25, 'open'] }], [F.NOTHING - 2, 'hips', { expr: 'smug' }],
      [F.WORKED, 'point', { expr: 'grin' }], [F.FACES - 2, 'hips', { expr: 'smug' }],
      [F.GOLD - 3, 'show', { expr: 'proud', R: [0.45, -0.45, 'open'] }], [F.TOP - 3, 'cheer', { expr: 'excited' }], [F.STATUE - 3, 'point', { expr: 'proud' }], [F.STATUE + 12, 'hips', { expr: 'gloat' }],
      [F.ROUND1 - 3, 'cheer', { expr: 'laugh', talk: true }], [F.GRINNED, 'hips', { expr: 'grin' }],
      [F.SAT0, 'show', { expr: 'grin', R: [0.42, -0.05, 'moneybag'] }], [F.ROUND2 - 3, 'shrug', { expr: 'smug', talk: true }], [F.SAID + 6, 'hips', { expr: 'smug' }],
      [F.HOW - 3, 'think', { expr: 'gloat' }], [F.FOG0, 'show', { expr: 'smug', R: [0.42, -0.05, 'moneybag'] }], [F.GLOWED, 'shock', { expr: 'shock' }],
      [F.STOOD - 6, 'walk', { expr: 'nervous', sweat: true }], [F.HAND - 2, 'show', { expr: 'nervous', sweat: true, R: [0.5, -0.5, 'open'] }], [F.BARE - 2, 'shock', { expr: 'scared', sweat: true }],
      [F.STAMPING - 4, 'facepalm', { expr: 'pained' }], [F.RIDE0, 'sit', { expr: 'sad' }]];
    const rA = T.act(f, rk, { seed: 5, blink: blink(5) });
    if (f >= F.STOOD - 6 && f < F.HAND - 2) { rA.opts.mode = 'march'; rA.opts.phase = (f / 30 * 1.6) % 1; }
    if (f >= F.RIDE0) { rp = { x: -0.6, z: 1.6, yaw: Math.PI }; rA.opts.mode = 'sit'; }
    (hatOn ? ROC2 : ROC).set(rA, { ...rp, y: H(rp.x, rp.z), seat: 0.42 }); (hatOn ? ROC : ROC2).root.visible = false;
    WATCH.visible = f >= F.GOLD - 2 && f < F.TOP + 20; if (WATCH.visible) { const R2 = hatOn ? ROC2 : ROC; R2.root.updateMatrixWorld(true); const v = new THREE.Vector3(); R2.hands.R.getWorldPosition(v); WATCH.position.set(v.x, v.y - 0.08 + 0.02 * Math.sin(f * 0.3), v.z + 0.05); WATCH.rotation.y = 0.3 + 0.2 * Math.sin(f * 0.2); WATCH.scale.setScalar(e3((f - F.GOLD + 2) / 6) * 1.2); }
    SACK.visible = f >= F.SAT0; SACK.position.set(rp.x - 0.55, H(rp.x, rp.z), rp.z + 0.3); SACK.scale.setScalar(f >= F.SAT0 ? 1.4 : 1);
    // the fudge statue slides in on "statue"
    const stI = sm(F.STATUE - 6, F.STATUE + 4, f); STATUE.set(T.act(0, [[0, 'hips', { expr: 'gloat' }]], { seed: 9 }), { x: RO[0] - 1.25, z: RO[1] + 0.2 + (1 - stI) * 2.5, y: H(RO[0] - 1.25, RO[1]) + 0.25, yaw: 0.9, visible: f >= F.STATUE - 6 && f < F.SAT0 + 40 });
    // ---------- the old guard (checks tickets, never faces) ----------
    const gp = { x: 0.95, z: 0.62, yaw: -Math.PI / 2 - 0.25 };
    GUARD.set(T.act(f, [[0, 'read', { expr: 'deadpan', item: 'ticket' }], [F.GUARD - 3, 'read', { expr: 'stern', item: 'ticket' }], [F.FACES - 3, 'shrug', { expr: 'deadpan' }], [F.FACES + 14, 'read', { expr: 'deadpan', item: 'ticket' }], [F.SATURDAY, 'cross', { expr: 'sleepy' }]], { seed: 7, blink: blink(7) }), { ...gp, y: H(gp.x, gp.z), visible: !fog });
    // ---------- Aunt Gilda (casts the ticket) ----------
    GIL.set(T.act(f, [[0, 'idle', { expr: 'smile' }], [F.GILDA - 4, 'throwBack', { expr: 'grin', R: [0.3, -0.6, 'rod'] }], [F.CAST, 'throw', { expr: 'excited', R: [0.7, -0.2, 'rod', true] }], [F.ROD + 6, 'hips', { expr: 'proud', R: [0.4, -0.4, 'rod'] }]], { seed: 11, blink: blink(11) }),
      { x: GL[0], z: GL[1], y: H(GL[0], GL[1]), yaw: 0.15, visible: inCast });
    STR.set(T.act(f, [[0, 'reach', { expr: 'shock', R: [0.4, -0.7, 'open', true] }], [F.ROD + 4, 'cheer', { expr: 'laugh' }]], { seed: 13, blink: blink(13) }), { x: S7[0], z: S7[1], y: H(S7[0], S7[1]), yaw: Math.PI - 0.2, visible: inCast });
    // ---------- the fair boss (counts) ----------
    const bsp = { x: 1.7, z: 1.9, yaw: -2.3 };
    BOSS.set(T.act(f, [[0, 'read', { expr: 'stern', item: 'book' }], [F.SOLD - 2, 'pointUp', { expr: 'angry' }], [F.INSIDE - 2, 'shock', { expr: 'shock' }], [F.SAID + 4, 'facepalm', { expr: 'pained' }]], { seed: 15, blink: blink(15) }),
      { ...bsp, y: H(bsp.x, bsp.z), visible: f >= F.BOSS - 30 && f < F.FOG0 });
    // ---------- the new guard with the ink pad (foggy night) ----------
    const ngp = { x: 1.0, z: 0.55, yaw: -Math.PI / 2 + 0.3 };
    const stampHit = [F.INK + 2, F.STAMPING];
    const ngk = [[0, 'sit', { expr: 'deadpan' }], [F.INK - 3, 'hammer', { expr: 'deadpan', R: [0.35, -0.4, 'stamp'] }], [F.INK + 2, 'sit', { expr: 'deadpan', R: [0.45, 0.25, 'stamp', true] }], [F.GLOWED, 'cross', { expr: 'deadpan' }], [F.HAND, 'stop', { expr: 'stern' }], [F.STAMPING - 4, 'hammer', { expr: 'deadpan', R: [0.35, -0.45, 'stamp'] }], [F.STAMPING, 'sit', { expr: 'smile', R: [0.5, 0.3, 'stamp', true] }]];
    const ngA = T.act(f, ngk, { seed: 17, blink: blink(17) }); ngA.opts.mode = 'sit'; NEWG.set(ngA, { ...ngp, y: H(ngp.x, ngp.z), seat: 0.5, visible: fog });
    INK.visible = fog; INK.position.set(1.5, 0.62, 0.45); INK.scale.setScalar(e3((f - F.INK + 3) / 6) * (fog ? 1.8 : 0) + 0.0001);
    // stool + little table for the new guard
    // ---------- the quiet old lady ----------
    const lk = [[0, 'idle', { expr: 'deadpan' }], [F.POINTED - 2, 'point', { expr: 'deadpan', R: [0.95, -0.25, 'point'] }], [F.STOOD, 'idle', { expr: 'deadpan' }], [F.STAMPING - 6, 'reach', { expr: 'smile', R: [0.6, 0.05, 'open', true] }], [F.STAMPING + 10, 'wave', { expr: 'smile' }]];
    const ladyP = f < F.STAMPING - 8 ? { x: LP[0], z: LP[1], yaw: 2.2 } : { x: 0.45, z: 0.85, yaw: Math.PI / 2 - 0.3 };
    LADY.set(T.act(f, lk, { seed: 19, blink: blink(19) }), { ...ladyP, y: H(ladyP.x, ladyP.z), visible: f >= F.OFFERED - 30 && f < F.RIDE0 });
    // ---------- inside crowd (Saturday packed; foggy night: hands up, glowing) ----------
    const crowdSpots = [[-2.6, -1.4], [-1.2, -2.2], [1.6, -1.6], [2.8, -2.6], [-3.8, -2.6], [0.4, -3.2], [-2.0, -3.6], [3.8, -1.8], [1.0, -4.4]];
    X.forEach((r, k) => { const [x, z] = crowdSpots[k]; const glowOn = f >= F.EVERY - 2; const lift = glowOn && f < F.RIDE0;
      const A2 = T.act(f + k * 13, [[0, ['cheer', 'clap', 'idle', 'eat', 'lookAround', 'wave'][k % 6], { expr: ['laugh', 'smile', 'grin'][k % 3] }]], { seed: 30 + k, blink: blink(30 + k) });
      const A3 = lift ? T.act(f, [[0, k % 2 ? 'wave' : 'show', { expr: 'smile', R: [0.4, -0.85, 'open'] }]], { seed: 30 + k, blink: blink(30 + k) }) : A2;
      r.set(A3, { x, z, y: H(x, z), yaw: Math.PI * 0.0 + (hash(k) - 0.5) * 0.8, visible: true }); STAMPS[k].visible = glowOn; });
    STAMPS[X.length].visible = f >= F.STAMPING;   // the lady's hand gets its stamp
    // ================= shots =================
    let cam, dof, u2; const sh = (a, b) => (u2 = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const Bp = (x, z, h = 1.9) => [[x, H(x, z), z], [x, H(x, z) + h, z]];
    const L = LINES, s0 = (i) => L[i][0] - 4;
    if (sh(0, 56)) {              // 1. hook: Banjo pushes the ticket out through the bars to the queue (wide, slow push, frame 0 mid-pass)
      cam = K.fit([...Bp(BAN[0], BAN[1], 1.3), ...Bp(A[0], A[1]), ...Bp(Qp(1)[0], Qp(1)[1]), ...Bp(RO[0], RO[1])], { yaw: lerp(42, 48, u2), pitch: 14, fov: 40 * K.push(u2, 0.06), margin: 1.02, maxDist: 6, lift: -0.25 }); dof = { focus: 5, cinf: 5 };
    } else if (sh(56, s0(1))) {   // 2. glide along with the stranger to the gate; the ticket goes in, flies back over to Banjo
      cam = K.fit([...Bp(A[0], A[1]), ...Bp(G[0], G[1]), ...Bp(I[0], I[1]), [BAN[0], 0, BAN[1]], [0, 4.6, 0]], { yaw: lerp(42, 66, e3(u2)), pitch: lerp(12, 16, u2), fov: 44, margin: 1.12, maxDist: 10 }); dof = { focus: 7, cinf: 4 };
    } else if (sh(s0(1), 152)) {  // 3. each trip earned Rocco a nickel (full shot: Rocco catches the coin)
      cam = K.fit([...Bp(RO[0], RO[1]), ...Bp(A[0], A[1])], { yaw: lerp(52, 44, u2), pitch: 8, fov: 38 * K.push(u2, 0.06), margin: 1.25, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(152, s0(2))) {  // 4. the fair got nothing: insert on the empty FAIR CASH box (push in)
      cam = { pos: [2.25 - 0.08 * u2, 1.62, -0.08], look: [1.95, 1.15, -0.7], fov: 54 }; dof = { focus: 0.75, cinf: 16 };
    } else if (sh(s0(2), s0(3))) {// 5. the guard checks tickets, never faces: over the booth, Banjo walks in holding a ticket? (wide on the gate)
      cam = K.fit([...Bp(gp.x, gp.z), ...Bp(G[0], G[1]), ...Bp(I[0], I[1]), [2.35, 3.2, -1.45]], { yaw: lerp(150, 140, u2), pitch: 10, fov: 42, margin: 1.15, maxDist: 8 }); dof = { focus: 5, cinf: 5 };
    } else if (sh(s0(3), F.TOP - 4)) { // 6. gold watch: Rocco holds it up (medium, punch on "gold")
      cam = K.fit([...Bp(rp.x, rp.z), [rp.x + 0.5, 1.3, rp.z]], { yaw: lerp(56, 48, u2), pitch: 6, fov: 36 * K.punch(f, F.GOLD, 0.12, 6), margin: 1.3, maxDist: 5 }); dof = { focus: 3.4, cinf: 9 };
    } else if (sh(F.TOP - 4, F.FUDGE - 6)) { // 7. top hat: whip to a full shot as the top hat pops on
      cam = K.fit([...Bp(rp.x, rp.z, 2.3)], { yaw: lerp(20, 34, e3(u2)), pitch: 10, fov: 38, margin: 1.45, maxDist: 5 }); cam.mb = 1; dof = { focus: 3.6, cinf: 8 };
    } else if (sh(F.FUDGE - 6, s0(4))) { // 8. ...and a fudge statue of himself slides in (wide, both)
      cam = K.fit([...Bp(rp.x, rp.z, 2.3), ...Bp(RO[0] - 1.25, RO[1] + 0.2, 2.5), ...Bp(A[0], A[1])], { yaw: lerp(58, 66, u2), pitch: 9, fov: 40, margin: 1.2, maxDist: 7 }); dof = { focus: 4.5, cinf: 5 };
    } else if (sh(s0(4), F.BANJO - 6)) { // 9. "Round and round!" he grinned (reaction close, ~1.3 s)
      cam = K.fit([[rp.x, 0.9, rp.z], [rp.x, 2.35, rp.z]], { yaw: lerp(46, 40, u2), pitch: 4, fov: 34 * K.push(u2, 0.08), margin: 1.35, maxDist: 4 }); dof = { focus: 2.6, cinf: 12 };
    } else if (sh(F.BANJO - 6, s0(5))) { // 10. Banjo only wants one Ferris wheel ride: over his shoulder, the lit wheel turning (glide up)
      cam = { pos: [-0.25, 1.3, 1.8], look: [lerp(-0.57, 0.4, e3(u2)), lerp(1.2, 2.6, e3(u2)), lerp(-0.36, -2.4, e3(u2))], fov: 58 }; dof = { focus: 6, cinf: 5 };
    } else if (sh(s0(5), F.CAST + 2)) { // 11. Aunt Gilda winds up with the fishing rod (full shot)
      cam = K.fit([...Bp(GL[0], GL[1], 2.9), [GL[0] + 0.9, 0, GL[1] + 0.2]], { yaw: lerp(186, 176, u2), pitch: 8, fov: 40, margin: 1.3, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(F.CAST + 2, s0(6))) { // 12. follow the flying ticket over the fence to the stranger (object-following glide)
      const t = TICKET.position; cam = { pos: [GL[0] - 1.2, lerp(3.6, 4.2, e3(u2)), GL[1] - 3.2], look: [lerp(GL[0], t.x, 0.6), lerp(1.4, t.y, 0.5), lerp(GL[1] + 1.2, t.z, 0.6)], fov: 56 }; dof = { focus: 6, cinf: 4 };
    } else if (sh(s0(6), F.GROANED - 6)) { // 13. Saturday: forty per seat (wide low angle on the packed wheel, slow crane)
      cam = { pos: [W0[0] - 1.0, lerp(3.4, 4.0, u2), W0[1] + 11], look: [W0[0], WHY + 0.4, W0[1]], fov: 62 * K.push(u2, 0.05) }; dof = { focus: 16, cinf: 3 };
    } else if (sh(F.GROANED - 6, s0(7))) { // 14. it groaned like a tired giant (closer on the hub, shake + sparks)
      cam = ofs({ pos: [W0[0] + 2.4, WHY - 1.2, W0[1] + 10.5], look: [W0[0], WHY, W0[1]], fov: 50 * K.punch(f, F.GROANED, 0.12, 7) }, [...K.shake(f, F.GROANED, 0.05, 7), 0]); dof = { focus: 7.5, cinf: 6 };
    } else if (sh(s0(7), F.INSIDE - 6)) { // 15. the boss counted: one ticket sold (full shot: boss with ledger by the booth)
      cam = K.fit([...Bp(bsp.x, bsp.z, 2.3), [2.35, 2.4, -1.45], ...Bp(rp.x, rp.z, 2.3)], { yaw: lerp(110, 100, u2), pitch: 8, fov: 40, margin: 1.2, maxDist: 7 }); dof = { focus: 4.5, cinf: 5 };
    } else if (sh(F.INSIDE - 6, F.ROUND2 - 4)) { // 16. nine hundred inside: whip to the packed crowd inside + wheel (wide)
      cam = K.fit([[-4, 0, -1.4], [4, 0, -4.4], [0, 2.2, -2], [W0[0], WHY + WR, W0[1]]], { yaw: lerp(96, 88, e3(u2)), pitch: lerp(14, 10, u2), fov: 48, margin: 1.0, maxDist: 12 }); cam.mb = 1; dof = { focus: 8, cinf: 3 };
    } else if (sh(F.ROUND2 - 4, s0(8))) { // 17. "Round and round," said Rocco (two-shot: Rocco shrugs, boss facepalms)
      cam = K.fit([...Bp(rp.x, rp.z, 2.3), ...Bp(bsp.x, bsp.z, 2.3)], { yaw: lerp(84, 92, u2), pitch: 6, fov: 38, margin: 1.25, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(s0(8), F.FOG0)) { // 18. how do you catch a ticket that keeps coming back? (the glowing loop of the ticket's path, high orbit)
      cam = K.fit([[BAN[0], 0, BAN[1]], [A[0], 0, A[1]], [G[0], 2.2, G[1]], [I[0], 0, I[1]], [-0.7, 2.2, -1.2]], { yaw: lerp(60, 80, u2), pitch: lerp(30, 24, u2), fov: 44, margin: 1.25, maxDist: 8 }); dof = { focus: 6, cinf: 4 };
    } else if (sh(F.FOG0, F.INK - 4)) { // 19. foggy night: glide in through the fog to the new guard at the gate
      cam = K.fit([...Bp(ngp.x, ngp.z, 1.6), [0, 4.6, 0], [-1.15, 0, 0], [2.35, 2.4, -1.45]], { yaw: lerp(100, 84, e3(u2)), pitch: lerp(14, 9, u2), fov: 42, margin: lerp(1.5, 1.15, e3(u2)), maxDist: 10 }); dof = { focus: 5, cinf: 5 };
    } else if (sh(F.INK - 4, s0(10))) { // 20. ...with an ink pad (insert: the glowing pad + stamp)
      cam = { pos: [1.5 + 0.15, 1.25 - 0.05 * u2, 0.45 + 1.0 - 0.15 * u2], look: [1.5, 0.66, 0.45], fov: 40 }; dof = { focus: 1.1, cinf: 16 };
    } else if (sh(s0(10), s0(11))) { // 21. Banjo offers the ticket to a quiet old lady (full shot through the bars)
      cam = K.fit([...Bp(LP[0], LP[1]), [BAN[0], 0, BAN[1]], [BAN[0], 1.2, BAN[1]]], { yaw: lerp(14, 22, u2), pitch: 8, fov: 40 * K.push(u2, 0.06), margin: 1.3, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(s0(11), F.EVERY - 4)) { // 22. she said nothing, she pointed (reaction close on the lady)
      cam = K.fit([[LP[0], 0.9, LP[1]], [LP[0], 1.95, LP[1]]], { yaw: lerp(44, 38, u2), pitch: 4, fov: 34, margin: 1.4, maxDist: 4 }); dof = { focus: Math.hypot(cam.pos[0] - LP[0], cam.pos[2] - LP[1]), cinf: 10 };
    } else if (sh(F.EVERY - 4, s0(12))) { // 23. every hand inside glowed (whip pan to the crowd, hands up, violet glow)
      cam = { pos: [lerp(-0.2, 0.15, e3(u2)), 2.3, lerp(2.0, 1.7, u2)], look: [lerp(-0.6, 0, e3(u2)), 1.3, -3], fov: 62 * K.punch(f, F.GLOWED, 0.1, 6) }; dof = { focus: 3.5, cinf: 3 }; dof = { focus: 7, cinf: 4 };
    } else if (sh(s0(12), F.BARE - 4)) { // 24. Rocco outside with his nickels walks to the gate (tracking full shot)
      cam = K.fit([...Bp(rp.x, rp.z, 2.3), [rp.x - 0.9, 0, rp.z + 0.3], ...Bp(ngp.x, ngp.z, 1.6)], { yaw: lerp(36, 46, u2), pitch: 8, fov: 40, margin: 1.2, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(F.BARE - 4, s0(13))) { // 25. his hand was bare (close: the bare hand, the guard's stop sign; shake)
      cam = ofs(K.fit([[rp.x, 0.6, rp.z], [rp.x, 2.35, rp.z], [ngp.x, 1.5, ngp.z]], { yaw: lerp(34, 30, u2), pitch: 5, fov: 36 * K.punch(f, F.BARE, 0.15, 6), margin: 1.25, maxDist: 4.5 }), [...K.shake(f, F.BARE, 0.03, 7), 0]); dof = { focus: 3, cinf: 10 };
    } else if (sh(s0(13), F.RIDE0)) { // 26. that's how fairs started stamping hands: the stamp comes down (medium, impact)
      cam = ofs(K.fit([...Bp(ladyP.x, ladyP.z), ...Bp(ngp.x, ngp.z, 1.6), [0.5, 0, 0.4], [0.5, 1.1, 0.4]], { yaw: lerp(80, 72, u2), pitch: 10, fov: 40 * K.punch(f, F.STAMPING, 0.12, 6), margin: 1.2, maxDist: 6 }), [...K.shake(f, F.STAMPING, 0.03, 7), 0]); dof = { focus: 4, cinf: 6 };
    } else if (sh(F.RIDE0, F.ROUND3 - 6)) { // 27. Banjo got his ride: crane up the empty wheel to Banjo's gondola
      const a = WHEEL.rotation.z, gx = W0[0] + Math.cos(a) * WR, gy = WHY + Math.sin(a) * WR;
      cam = { pos: [W0[0] + 0.5, lerp(2, 4.5, e3(u2)), W0[1] + 8.5], look: [lerp(W0[0], gx, u2), lerp(WHY - 1, gy, u2), W0[1]], fov: 50 }; dof = { focus: 13, cinf: 3 };
    } else {                       // 28. round and round, nine hundred times: whole wheel spinning; ends on the gondola swinging past (hit)
      const a = WHEEL.rotation.z, gx = W0[0] + Math.cos(a) * WR, gy = WHY + Math.sin(a) * WR;
      cam = ofs(K.fit([[gx - 0.7, gy - 1.2, W0[1]], [gx + 0.7, gy + 0.2, W0[1]]], { yaw: lerp(84, 94, u2), pitch: 4, fov: 40 * K.punch(f, TOTAL - 2, 0.1, 2), margin: 1.05, maxDist: 4.5 }), [...K.shake(f, TOTAL - 2, 0.04, 7), 0]); dof = { focus: 8, cinf: 4 };
    }
    dof = dof || { focus: 5, cinf: 5 };
    // never let a passer-by walk into the lens: hide crowd rigs that come within 1.4 m of the camera
    for (const r of [...Q, ...X, STR]) { const p = r.root.position; if (Math.hypot(p.x - cam.pos[0], p.y + 1.0 - cam.pos[1], p.z - cam.pos[2]) < 2.2) r.root.visible = false; }
    // ---------- effects ----------
    if (f >= F.GROANED && f < F.GROANED + 12) K.sparks(f, F.GROANED, F.GROANED + 6, [W0[0], WHY, W0[1] + 0.7], { dir: [0, 1, 0.5], spread: 1, rate: 10, speed: 2.2, life: 10, seed: 4 });
    if (f >= F.STATUE + 2 && f < F.STATUE + 20) K.puff(f, F.STATUE + 2, RO[0] - 1.25, RO[1] + 0.2, 8, 0.3);
    if (f >= F.STAMPING && f < F.STAMPING + 16) K.puff(f, F.STAMPING, 0.5, 0.7, 6, 0.15, '#c8a0ff');
    
    if (loopOn && f > 0) for (let k = 0; k < cyc + 1 && k < 3; k++) {}
    TRACE.show(f >= LINES[8][0] - 6 && f < F.FOG0 ? sm(LINES[8][0] - 6, LINES[8][0] + 30, f) : 0);
    K.mist(f, F.SAT0 - 2, 10); K.mist(f, F.FOG0 - 2, 12);
    // ---------- graphics ----------
    K.badge(f, F.TICKET, '1 TICKET', [BAN[0], 1.7, BAN[1] + 0.3], { icon: 'check', f1: 56, size: 0.9 });
    K.badge(f, F.NICKEL, '+5¢ A TRIP', { sx: 0.42, sy: 0.2 }, { icon: 'coin', f1: 152 });
    K.badge(f, F.NOTHING, 'FAIR: $0', { sx: 0.42, sy: 0.2 }, { icon: 'down', f1: s0(2) });
    K.badge(f, F.TICKETS, 'TICKETS ✓', { sx: 0.4, sy: 0.17 }, { icon: 'check', f1: s0(3) });
    K.badge(f, F.FACES, 'FACES ✗', { sx: 0.4, sy: 0.23 }, { icon: 'x', f1: s0(3) });
    K.badge(f, F.FORTY, '40 PER SEAT', { sx: 0.42, sy: 0.18 }, { style: 'stamp', icon: 'warn', f1: s0(7) });
    K.badge(f, F.SOLD, 'SOLD: 1', { sx: 0.4, sy: 0.16 }, { icon: 'check', f1: s0(8) });
    K.badge(f, F.INSIDE, 'INSIDE: 900', { sx: 0.4, sy: 0.22 }, { icon: 'up', f1: s0(8) });
    K.badge(f, F.BARE, 'NO STAMP = NO FAIR', { sx: 0.45, sy: 0.18 }, { style: 'stamp', icon: 'x', f1: s0(13) });
    K.badge(f, F.STAMPING, 'PAID ✓', { sx: 0.42, sy: 0.18 }, { style: 'stamp', icon: 'check', f1: F.RIDE0 });
    K.emote(f, F.WANTED - 2, 'heart', () => [BANJO.root.position.x, BANJO.root.position.y + 1.25, BANJO.root.position.z], { dur: 34 });
    K.emote(f, F.INSIDE, 'qbang', BOSS, { dur: 26 });
    K.emote(f, F.ROUND2, 'anger', BOSS, { dur: 24 });
    K.emote(f, F.POINTED, 'dots', LADY, { dur: 24 });
    K.emote(f, F.BARE, 'bang', hatOn ? ROC2 : ROC, { dur: 26 });
    K.emote(f, F.GOT, 'stars', () => [BANJO.root.position.x, BANJO.root.position.y + 1.3, BANJO.root.position.z], { dur: 40 });
    // ---------- light: warm lamp-lit fair under the moon; foggy violet night for the twist ----------
    const fogK = sm(F.FOG0 - 4, F.FOG0 + 6, f) * (1 - sm(F.RIDE0 - 4, F.RIDE0 + 6, f) * 0.6);
    const Lg = K.light('night', { az: 75, el: 32, hemi: 0.95, sunI: lerp(1.6, 1.2, fogK), sun: '#b8c4ff', exposure: lerp(2.15, 1.95, fogK), ink: 0.5, sat: 0.85, bloom: 0.8,
      fog: fogK > 0.5 ? '#3a3452' : '#141a34', fogNear: lerp(18, 9, fogK), fogFar: lerp(110, 60, fogK), cardTint: '#fff0e0' });
    return { light: Lg, cam, dof, actors: [], fx: [] };
  },
};
