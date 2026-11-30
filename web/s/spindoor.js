// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Skyscrapers Need Spinning Doors in Winter" — invented story, engine 2: Remove It and See (SCRIPTS.md §000).
// Mr. Vance ("Doors open. They don't spin!") swaps the revolving door of his 60-floor tower for two shiny glass doors on the
// coldest night. They won't open (doorman Ray pulls until his feet leave the ground); a pizza guy yanks one open and wind
// roars in like a freight train (papers, a wig, the Christmas tree walks off); Vance slides down the hall on his memos; the
// elevators whistle. X-ray: a tall warm building is a giant chimney, sucking cold air in at the bottom like a straw; a spinning
// door is never fully open. Vance bolts it back; Coco the pigeon rides it in, straight onto his head.
import { TOTAL, LINES, wf } from './spindoor_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, VANCE, RAY, PIZZA, RECEP, COCO, XTR = [], REV, SWING = {}, TREE, WIG, PAPERS, MEMOS, TOWER, XR = {}, SNOWF, CHAND = [];
const DZ = 4.0;                 // the front glass wall (street is z > DZ)
const EV = -15;                 // elevator bank (back wall)
const DESK = [-4.2, -2.5], TREEP = [4.4, -3.0], RP = [3.0, -6.5];
const OUT = [0, 0, 60];         // the tower exterior shot is a separate model far away (street at z ~ 60)

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { REMOVED: W(0, 'removed'), SPINNING: W(0, 'spinning'), HURRICANE: W(0, 'hurricane'), SIXTY: W(1, 'sixty'), COLDEST: W(1, 'coldest'),
      DOORS: W(2, 'doors'), SPIN: W(2, 'they'), BOLTED: W(2, 'bolted'), SHINY: W(2, 'shiny'), COCO: W(3, 'coco'), WARM: W(3, 'warm'),
      WOULDNT: W(4, 'wouldnt'), RAY: W(4, 'doorman'), PULLED: W(4, 'pulled'), FEET: W(4, 'feet'), GROUND: W(4, 'ground'),
      PIZZA: W(5, 'pizza'), YANKED: W(5, 'yanked'), WIND: W(5, 'wind'), FREIGHT: W(5, 'freight'),
      PAPERS: W(6, 'papers'), WIG: W(6, 'wig'), TREE: W(6, 'christmas'), WALKED: W(6, 'walked'),
      YELLED: W(7, 'yelled'), SLIDING: W(7, 'sliding'), MEMOS: W(7, 'memos'), ELEV: W(8, 'elevators'), WHISTLING: W(8, 'whistling'),
      WHY: W(9, 'why'), BREATHE: W(9, 'breathe'), WINTER: W(10, 'winter'), CHIMNEY: W(10, 'chimney'),
      RUSHES: W(11, 'rushes'), SHAFTS: W(11, 'shafts'), SUCKS: W(11, 'sucks'), BOTTOM: W(11, 'bottom'), STRAW: W(11, 'straw'),
      NEVER: W(12, 'never'), NOWHERE: W(12, 'nowhere'), ALSO: W(13, 'also'), BOLTING: W(13, 'bolting'),
      FINALLY: W(14, 'finally'), RODE: W(14, 'rode'), HEAD: W(14, 'head') };
    F.EXT0 = LINES[9][0] - 8; F.EXT1 = LINES[12][0] - 4; F.BACK = LINES[13][0] - 4;
    // ================= the lobby: marble floor, panelled walls, brass, elevators, desk, tree, sofas, chandeliers =================
    const G = K.group();
    const marble = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#2a2a30' : '#ece4d4'; g.fillRect(x * 64, y * 64, 64, 64); g.strokeStyle = 'rgba(120,110,100,0.25)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x * 64 + hash(x * 9 + y + k) * 64, y * 64); g.lineTo(x * 64 + hash(x + y * 7 + k) * 64, y * 64 + 64); g.stroke(); } } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(8, 10); return t; })();
    K.slab(-9, 9, -0.1, 0, EV - 1, DZ, K.toon({ color: '#ffffff', map: marble, kind: 'grime', amt: 0.1, roughness: 0.25 }), G, false);
    const pan = K.mat('wood', '#5a3420', { detail: 0.5 }), gd = K.gold({ rough: 0.3 }), plast = K.mat('plaster', '#c8a88a');
    K.slab(-9.2, -9, 0, 5, EV - 1, DZ, plast, G); K.slab(9, 9.2, 0, 5, EV - 1, DZ, plast, G); K.slab(-9, 9, 0, 5, EV - 1.2, EV - 1, plast, G); K.slab(-9.2, 9.2, 5, 5.2, EV - 1.2, DZ + 0.2, K.mat('plaster', '#e8dcc8'), G, false);
    for (const x of [-8.95, 8.95]) { K.slab(x - 0.05, x + 0.05, 0, 1.3, EV - 1, DZ, pan, G); K.slab(x - 0.06, x + 0.06, 1.3, 1.38, EV - 1, DZ, gd, G); }
    for (let z = EV; z < DZ; z += 3) for (const x of [-8.9, 8.9]) { K.rbox(0.3, 5, 0.5, 0.05, K.mat('rock', '#d8ccb8', { detail: 0.4 }), x, 2.5, z, G); K.rbox(0.34, 0.2, 0.54, 0.03, gd, x, 4.85, z, G); }
    // front glass wall with brass mullions (the door gap is x in [-1.5, 1.5])
    const glassW = new THREE.MeshPhysicalMaterial({ color: '#a8c8e0', transparent: true, opacity: 0.18, roughness: 0.05, metalness: 0.1 });
    for (const [a, b] of [[-9, -1.5], [1.5, 9]]) { const gl = new THREE.Mesh(new THREE.BoxGeometry(b - a, 4.2, 0.04), glassW); gl.position.set((a + b) / 2, 2.1, DZ); G.add(gl); }
    for (let x = -9; x <= 9; x += 1.5) { if (Math.abs(x) < 1.4) continue; K.rbox(0.08, 4.2, 0.1, 0.02, gd, x, 2.1, DZ, G); }
    K.slab(-9, 9, 4.2, 5, DZ - 0.05, DZ + 0.05, K.mat('rock', '#3a3a40'), G); K.slab(-1.5, 1.5, 3.0, 4.2, DZ - 0.05, DZ + 0.05, K.mat('rock', '#3a3a40'), G);
    // elevator bank: four brass doors with floor dials
    for (let k = 0; k < 4; k++) { const x = -5.4 + k * 3.6; K.rbox(2.2, 3.2, 0.1, 0.04, gd, x, 1.6, EV - 0.9, G); K.rbox(1.8, 2.8, 0.06, 0.03, K.gold({ color: '#b89050', rough: 0.25 }), x, 1.4, EV - 0.82, G); K.rbox(0.02, 2.8, 0.07, 0.01, K.paint('#2a1a10'), x, 1.4, EV - 0.8, G);
      const dl = K.cyl(0.32, 0.32, 0.05, gd, x, 3.6, EV - 0.85, G, 24); dl.rotation.x = Math.PI / 2; const fc = new THREE.Mesh(new THREE.CircleGeometry(0.27, 24), new THREE.MeshBasicMaterial({ color: '#fbf0d0' })); fc.position.set(x, 3.6, EV - 0.81); G.add(fc);
      const n = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.18), S.textMat(['1-15', '16-30', '31-45', '46-60'][k], { bg: '#2a1a10', fg: '#f2c230', w: 160, h: 56, border: false })); n.position.set(x, 3.15, EV - 0.81); G.add(n); }
    { const sg = new THREE.Mesh(new THREE.PlaneGeometry(5, 0.8), S.textMat('VANCE TOWER', { bg: '#1e1a16', fg: '#f2c230', w: 800, h: 128, border: false })); sg.position.set(0, 4.35, EV - 0.95); G.add(sg); }
    // reception desk with lamp, phone, bell, guest book, plant
    K.rbox(3.4, 1.1, 1.0, 0.1, K.mat('wood', '#6a3a1a', { detail: 0.5 }), DESK[0], 0.55, DESK[1], G); K.rbox(3.6, 0.08, 1.2, 0.03, K.paint('#1e1a16', { rough: 0.2 }), DESK[0], 1.14, DESK[1], G); K.rbox(3.42, 0.08, 0.02, 0.01, gd, DESK[0], 0.9, DESK[1] + 0.5, G);
    { const rs = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.3), S.textMat('RECEPTION', { bg: '#6a3a1a', fg: '#f2c230', w: 400, h: 76, border: false })); rs.position.set(DESK[0], 0.6, DESK[1] + 0.51); G.add(rs); }
    K.cyl(0.03, 0.09, 0.4, gd, DESK[0] - 1.1, 1.18, DESK[1] - 0.2, G, 12); const sh = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.25, 16, 1, true), K.paint('#2a6a4a', { rough: 0.3 })); sh.material.side = THREE.DoubleSide; sh.position.set(DESK[0] - 1.1, 1.65, DESK[1] - 0.2); G.add(sh);
    K.sphere(0.06, gd, DESK[0] + 0.8, 1.22, DESK[1] + 0.2, G, 1, 0.7, 1); K.rbox(0.4, 0.05, 0.3, 0.01, K.paint('#7a2e34'), DESK[0] + 0.2, 1.2, DESK[1] + 0.1, G);
    // sofas, plants, rug, framed paintings, a clock
    K.rbox(5.5, 0.03, 3.5, 0.02, K.toon({ color: '#7a2e34', kind: 'fabric', amt: 0.3 }), 0, 0.015, -6.5, G); K.rbox(5.0, 0.035, 3.0, 0.02, K.toon({ color: '#c8a050', kind: 'fabric', amt: 0.2 }), 0, 0.02, -6.5, G);
    for (const [x, z, r] of [[-2.2, -7.6, 0], [2.2, -5.4, Math.PI]]) { const s = K.group(G); s.position.set(x, 0, z); s.rotation.y = r; K.rbox(2.2, 0.45, 0.9, 0.12, K.toon({ color: '#2a4a6a', kind: 'fabric', amt: 0.3 }), 0, 0.3, 0, s); K.rbox(2.2, 0.7, 0.25, 0.1, K.toon({ color: '#2a4a6a', kind: 'fabric', amt: 0.3 }), 0, 0.75, -0.35, s); for (const sx of [-1.05, 1.05]) K.rbox(0.2, 0.55, 0.9, 0.08, K.toon({ color: '#2a4a6a', kind: 'fabric' }), sx, 0.45, 0, s); }
    K.rbox(1.2, 0.08, 0.7, 0.03, K.paint('#1e1a16', { rough: 0.15 }), 0, 0.45, -6.5, G); for (let k = 0; k < 3; k++) K.rbox(0.3, 0.05, 0.22, 0.01, K.paint(['#c0392b', '#f4ead2', '#2a62c8'][k]), -0.3 + k * 0.3, 0.52, -6.5, G);
    const plant = (x, z) => { K.cyl(0.32, 0.26, 0.7, K.gold({ color: '#c89a5a', rough: 0.35 }), x, 0, z, G, 18); for (let k = 0; k < 12; k++) { const l = new THREE.Mesh(new THREE.ConeGeometry(0.1, 1.2, 4), K.mat('grime', ['#2a7a3a', '#3a8a4a'][k % 2])); l.position.set(x + Math.cos(k) * 0.18, 1.15, z + Math.sin(k) * 0.18); l.rotation.set(Math.sin(k) * 0.6, 0, Math.cos(k) * 0.6); G.add(l); } };
    plant(-7.8, 3.0); plant(7.8, 3.0); plant(-7.8, -12); plant(7.8, -12); plant(-1.8, -12.5);
    for (const [x, z, t, c] of [[-8.88, -6, 'THE|FOUNDER', '#4a6a8a'], [-8.88, -10, 'SKYLINE|1931', '#8a4a3a'], [8.88, -9, 'FLOOR|PLAN', '#3a6a4a']]) { const fr = K.rbox(0.06, 1.6, 1.2, 0.03, gd, x, 2.6, z, G); void fr; const p = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.4), S.textMat(t, { bg: c, fg: '#fbf6ea', w: 200, h: 280 })); p.position.set(x + (x < 0 ? 0.04 : -0.04), 2.6, z); p.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; G.add(p); }
    { const c = K.cyl(0.5, 0.5, 0.06, K.paint('#f4efe4'), 0, 0, 0, G, 32); c.rotation.z = Math.PI / 2; c.position.set(8.9, 3.8, -3); }
    // brass stanchions + velvet rope near the door
    for (let k = 0; k < 4; k++) { const x = -2.8 + k * 1.9 * (k > 1 ? 1 : 0) + (k > 1 ? 1.0 : 0); void x; }
    for (const x of [-3.2, -2.2, 2.2, 3.2]) { K.cyl(0.04, 0.04, 0.95, gd, x, 0, 2.2, G, 8); K.sphere(0.06, gd, x, 0.98, 2.2, G); K.cyl(0.18, 0.18, 0.04, gd, x, 0, 2.2, G, 14); }
    // the street outside: sidewalk, snow, lamps, a car, buildings across the street
    K.slab(-30, 30, -0.1, 0, DZ, DZ + 4, K.mat('rock', '#8a8890', { detail: 0.5 }), G, false); K.slab(-30, 30, -0.25, -0.1, DZ + 4, DZ + 14, K.mat('rock', '#3a3a40', { detail: 0.8 }), G, false);
    for (let x = -12; x <= 12; x += 6) { const sl = S.streetLamp(G, true); sl.position?.set?.(x, 0, DZ + 3.6); }
    { const c = S.car({ kind: 'taxi', color: '#f2c230' }, G); c.g.position.set(-5, -0.1, DZ + 6); c.g.rotation.y = Math.PI / 2; }
    for (let k = 0; k < 5; k++) { const b = S.building({ w: 7, d: 6, floors: 3 + (k % 2), color: ['#8a4a3a', '#5a6a7a', '#a8885a', '#6a4a5a', '#4a5a4a'][k], gable: 'flat', shop: ['DELI', 'PIZZA', null, 'FLOWERS', 'BANK'][k], shutters: '#2a2a30', seed: k + 60 }, G); b.position.set(-16 + k * 8, -0.1, DZ + 18); b.rotation.y = Math.PI; }
    { const im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), K.mat('plaster', '#f4f8fc'), 120); const m4 = new THREE.Matrix4(); for (let k = 0; k < 120; k++) { const x = -14 + hash(k) * 28; if (Math.abs(x) < 1.8) { m4.makeScale(0.001, 0.001, 0.001); im.setMatrixAt(k, m4); continue; } m4.compose(new THREE.Vector3(x, 0, DZ + 0.4 + hash(k + 5) * 3), new THREE.Quaternion(), new THREE.Vector3(0.4 + hash(k + 2) * 0.5, 0.12 + hash(k + 3) * 0.12, 0.3 + hash(k + 4) * 0.3)); im.setMatrixAt(k, m4); } G.add(im); }
    // the tower shell above the lobby (visible from the street)
    { const wt = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#2a2a34'; g.fillRect(0, 0, 256, 512); for (let y = 0; y < 32; y++) for (let x = 0; x < 8; x++) { g.fillStyle = hash(x * 31 + y * 7) > 0.45 ? '#ffd890' : '#3a4a6a'; g.fillRect(x * 32 + 5, y * 16 + 3, 22, 10); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 1.6); t.anisotropy = 8; return t; })();
      const tw = new THREE.Mesh(new THREE.BoxGeometry(18.4, 60, 20), new THREE.MeshBasicMaterial({ map: wt })); tw.position.set(0, 35.2, -5.5); G.add(tw); }
    // ---- extra dressing (kept unbaked so every brass box and magazine reads as its own thing) ----
    { const D = K.group();
      for (let x = -8; x <= 8; x += 2) K.rbox(0.18, 0.22, DZ - EV - 0.5, 0.03, K.mat('wood', '#4a2a18'), x, 4.85, (EV + DZ) / 2, D);
      for (let z = EV + 1; z < DZ; z += 2) K.rbox(17.6, 0.2, 0.16, 0.03, K.mat('wood', '#4a2a18'), 0, 4.82, z, D);
      for (let x = -7; x <= 7; x += 2) for (let z = EV + 2; z < DZ; z += 2) K.sphere(0.07, gd, x, 4.72, z, D);
      for (let z = EV + 1; z < DZ - 1; z += 2.6) for (const x of [-8.82, 8.82]) { K.rbox(0.1, 0.3, 0.2, 0.03, gd, x, 2.6, z, D); K.sphere(0.12, new THREE.MeshBasicMaterial({ color: '#ffe0a0' }), x + (x < 0 ? 0.16 : -0.16), 2.85, z, D); }
      for (let r = 0; r < 7; r++) for (let c = 0; c < 8; c++) { const z = -1.5 - c * 0.55, y = 0.5 + r * 0.42; K.rbox(0.06, 0.38, 0.5, 0.02, K.gold({ color: c % 2 ? '#c8984a' : '#d8a858', rough: 0.35 }), 8.85, y, z, D); K.sphere(0.025, K.paint('#2a1a12'), 8.8, y, z + 0.12, D); }
      { const ms = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.35), S.textMat('RESIDENTS MAIL', { bg: '#1e1a16', fg: '#f2c230', w: 520, h: 70, border: false })); ms.position.set(8.84, 3.6, -3.4); ms.rotation.y = -Math.PI / 2; D.add(ms); }
      { const cart = K.group(D); cart.position.set(-5.6, 0, 1.4); for (const x of [-0.6, 0.6]) { K.cyl(0.03, 0.03, 2.0, gd, x, 0, 0, cart, 8); } const top = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.03, 8, 20, Math.PI), gd); top.position.y = 2.0; cart.add(top); K.rbox(1.4, 0.06, 0.8, 0.02, K.paint('#7a2e34'), 0, 0.25, 0, cart);
        for (let k = 0; k < 6; k++) K.rbox(0.5 + hash(k) * 0.3, 0.3 + hash(k + 1) * 0.25, 0.35, 0.05, K.paint(['#7a4a2a', '#2a4a6a', '#c0392b', '#3a6a3a', '#8a6a2a', '#5a3a6a'][k]), -0.35 + (k % 2) * 0.7, 0.45 + Math.floor(k / 2) * 0.42, 0, cart); }
      { const ns = K.group(D); ns.position.set(6.2, 0, 2.2); ns.rotation.y = -0.4; K.rbox(1.6, 1.3, 0.5, 0.04, K.mat('wood', '#6a3a1a'), 0, 0.65, 0, ns); for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const m = K.rbox(0.26, 0.34, 0.03, 0.01, K.paint(['#c0392b', '#2a62c8', '#f2c230', '#2a8a5a', '#f4ead2', '#8a4a9a'][(r * 5 + c) % 6], { rough: 0.5 }), -0.6 + c * 0.3, 0.35 + r * 0.38, 0.27, ns); m.rotation.x = -0.15; }
        const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), S.textMat('NEWS', { bg: '#c0392b', fg: '#fff', w: 240, h: 60, border: false })); sg.position.set(0, 1.5, 0.26); ns.add(sg); }
      for (let k = 0; k < 6; k++) for (const x of [-8.5, 8.5]) { const z = EV + 2 + k * 2.6; if (x > 0 && z > -5.5 && z < -1) continue; K.cyl(0.18, 0.15, 0.4, K.paint('#f4efe4'), x, 0, z, D, 12); K.sphere(0.3, K.mat('grime', '#2a6a3a'), x, 0.65, z, D); }
      // by the door: garland with baubles, umbrella stand, coat rack, doormat, wet-floor sign
      for (let k = 0; k < 44; k++) { const x = -8.6 + k * 0.4, y = 4.05 - 0.25 * Math.abs(Math.sin(k * 0.39)); K.sphere(0.09, K.paint(['#c0392b', '#f2c230', '#2a8a5a', '#2a62c8'][k % 4], { rough: 0.2 }), x, y, DZ - 0.15, D); }
      K.rbox(17.4, 0.12, 0.14, 0.05, K.mat('grime', '#1e5a34'), 0, 4.1, DZ - 0.12, D);
      { const us = K.group(D); us.position.set(-2.6, 0, DZ - 0.7); K.cyl(0.2, 0.2, 0.6, K.gold({ rough: 0.3 }), 0, 0, 0, us, 14); for (let k = 0; k < 6; k++) { const um = K.cyl(0.02, 0.02, 0.9, K.paint(['#c0392b', '#1a1a1a', '#2a62c8'][k % 3]), Math.cos(k) * 0.08, 0.3, Math.sin(k) * 0.08, us, 6); um.rotation.set(Math.sin(k) * 0.15, 0, Math.cos(k) * 0.15); K.sphere(0.05, K.paint('#3a2418'), Math.cos(k) * 0.12, 1.2, Math.sin(k) * 0.12, us); } }
      { const cr = K.group(D); cr.position.set(-4.0, 0, DZ - 0.8); K.cyl(0.03, 0.03, 1.9, K.mat('wood', '#4a2a18'), 0, 0, 0, cr, 8); K.cyl(0.25, 0.25, 0.04, K.mat('wood', '#4a2a18'), 0, 0, 0, cr, 12); for (let k = 0; k < 3; k++) K.sphere(0.2, K.toon({ color: ['#7a2e34', '#2a4a6a', '#c8a050'][k], kind: 'fabric' }), Math.cos(k * 2) * 0.2, 1.45, Math.sin(k * 2) * 0.2, cr, 1, 1.8, 0.6); }
      K.rbox(3.2, 0.02, 1.4, 0.01, K.toon({ color: '#7a2e34', kind: 'fabric', amt: 0.3 }), 0, 0.01, DZ - 1.0, D);
      { const ws = K.group(D); ws.position.set(2.6, 0, DZ - 1.1); for (const s of [-1, 1]) { const pl = K.rbox(0.5, 0.8, 0.03, 0.02, K.paint('#f2c230'), 0, 0.4, s * 0.15, ws); pl.rotation.x = s * 0.2; } const t = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.3), S.textMat('WET|FLOOR', { bg: '#f2c230', fg: '#1a1a1a', w: 120, h: 90, border: false })); t.position.set(0, 0.45, 0.2); t.rotation.x = 0.2; ws.add(t); }
      for (let k = 0; k < 2; k++) { const b = K.group(D); b.position.set(-5.5 + k * 11, 0, -12.4); K.rbox(2.0, 0.1, 0.5, 0.03, K.mat('wood', '#7a4a2a'), 0, 0.45, 0, b); for (const x of [-0.85, 0.85]) K.rbox(0.08, 0.45, 0.45, 0.02, gd, x, 0.22, 0, b); }
    }
    S.bake(G);
    // lamps: two chandeliers, the desk lamp, a street lamp
    for (const z of [-1, -9]) { const ch = K.group(); ch.position.set(0, 4.2, z); K.cyl(0.02, 0.02, 0.8, K.paint('#1a1a1a'), 0, 0.4, 0, ch, 6); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; K.sphere(0.08, new THREE.MeshBasicMaterial({ color: '#fff0c8' }), Math.cos(a) * 0.6, -0.1, Math.sin(a) * 0.6, ch); } const r = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.03, 8, 32), gd); r.rotation.x = Math.PI / 2; r.position.y = -0.15; ch.add(r); CHAND.push(ch);
      K.lamp(0, 3.6, z, { color: '#ffc890', intensity: 14, distance: 13, flicker: 0.02, glowS: 1.1 }); }
    K.lamp(DESK[0] - 1.1, 1.6, DESK[1] + 0.2, { color: '#c8ffb0', intensity: 3, distance: 5, glowS: 0.5 });
    K.lamp(0, 3.4, DZ + 3.4, { color: '#ffc070', intensity: 10, distance: 12, glowS: 0.9 });
    // ================= hero prop: the revolving door (brass drum, four glass wings, canopy) =================
    REV = K.group(); REV.position.set(0, 0, DZ); { const R0 = 1.4;
      K.cyl(R0 + 0.1, R0 + 0.1, 0.12, gd, 0, 0, 0, REV, 48); K.cyl(R0 + 0.12, R0 + 0.12, 0.35, gd, 0, 2.75, 0, REV, 48); K.cyl(R0 + 0.15, R0 + 0.15, 0.08, K.paint('#1e1a16'), 0, 3.1, 0, REV, 48);
      const can = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.32), S.textMat('VANCE TOWER', { bg: '#1e1a16', fg: '#f2c230', w: 500, h: 72, border: false })); can.position.set(0, 2.93, R0 + 0.13); REV.add(can);
      for (const s of [-1, 1]) { const arc = new THREE.Mesh(new THREE.CylinderGeometry(R0, R0, 2.65, 32, 1, true, s > 0 ? -Math.PI / 4 : Math.PI * 3 / 4, Math.PI / 2), glassW); arc.position.y = 1.4; arc.rotation.y = Math.PI / 2; REV.add(arc); }
      const wings = K.group(REV); REV.userData.wings = wings; K.cyl(0.08, 0.08, 2.65, gd, 0, 0.1, 0, wings, 12);
      for (let k = 0; k < 4; k++) { const w = K.group(wings); w.rotation.y = k * Math.PI / 2; const gl = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.4, R0 - 0.1), glassW); gl.position.set(0, 1.4, (R0 - 0.1) / 2 + 0.05); w.add(gl);
        K.rbox(0.06, 2.5, 0.06, 0.02, gd, 0, 1.4, R0 - 0.05, w); K.rbox(0.06, 0.06, R0, 0.02, gd, 0, 0.18, R0 / 2, w); K.rbox(0.06, 0.06, R0, 0.02, gd, 0, 2.62, R0 / 2, w); K.cyl(0.025, 0.025, 0.9, gd, 0.06, 1.0, R0 * 0.55, w, 8).rotation.x = Math.PI / 2; } }
    REV.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    // the two shiny glass swing doors (hinged at the outer edges)
    for (const s of [-1, 1]) { const g = K.group(); g.position.set(s * 1.45, 0, DZ); const leaf = K.group(g); leaf.position.x = 0; const gl = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.9, 0.05), glassW); gl.position.set(-s * 0.72, 1.5, 0); leaf.add(gl);
      K.rbox(1.46, 0.1, 0.08, 0.02, gd, -s * 0.72, 0.06, 0, leaf); K.rbox(1.46, 0.1, 0.08, 0.02, gd, -s * 0.72, 2.96, 0, leaf); K.rbox(0.08, 3.0, 0.08, 0.02, gd, -s * 1.42, 1.5, 0, leaf); K.rbox(0.08, 3.0, 0.08, 0.02, gd, 0, 1.5, 0, leaf);
      const hd = K.cyl(0.03, 0.03, 0.9, gd, -s * 1.25, 1.3, 0.12, leaf, 10); void hd; const hd2 = K.cyl(0.03, 0.03, 0.9, gd, -s * 1.25, 1.3, -0.12, leaf, 10); void hd2;
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.12), S.textMat(s < 0 ? 'PULL' : 'PULL', { bg: '#1e1a16', fg: '#f2c230', w: 120, h: 30, border: false })); lb.position.set(-s * 1.0, 1.75, 0.04); leaf.add(lb);
      SWING[s] = { g, leaf }; }
    // flying things: papers (instanced), the wig, memos, the tree
    PAPERS = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.4, 0.52), new THREE.MeshStandardMaterial({ color: '#fbf6ea', side: THREE.DoubleSide, roughness: 0.8 }), 80); PAPERS.count = 0; PAPERS.frustumCulled = false; sc.add(PAPERS);
    MEMOS = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.28, 0.36), new THREE.MeshStandardMaterial({ color: '#f8f0b0', side: THREE.DoubleSide, roughness: 0.8 }), 30); MEMOS.count = 0; MEMOS.frustumCulled = false; sc.add(MEMOS);
    WIG = K.group(); for (let k = 0; k < 14; k++) K.sphere(0.12, K.toon({ color: '#c86a2a', kind: 'fabric' }), Math.cos(k) * 0.16 * (k % 3 ? 1 : 0.4), 0.05 + (k % 4) * 0.05, Math.sin(k * 1.7) * 0.16, WIG);
    TREE = K.group(); { K.cyl(0.25, 0.3, 0.4, K.paint('#7a2e34'), 0, 0, 0, TREE, 14); K.cyl(0.08, 0.1, 0.6, K.mat('wood', '#5a3a22'), 0, 0.35, 0, TREE, 8); for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.1 - k * 0.22, 1.0, 12), K.mat('grime', '#1e5a34')); c.position.y = 1.0 + k * 0.6; TREE.add(c); }
      for (let k = 0; k < 26; k++) { const a = k * 2.4, h = 0.8 + (k / 26) * 2.2, r = (1.05 - (k / 26) * 0.85); K.sphere(0.06, new THREE.MeshBasicMaterial({ color: ['#ff6a6a', '#ffe08a', '#8ad8ff', '#b8ff9a'][k % 4] }), Math.cos(a) * r, h, Math.sin(a) * r, TREE); }
      const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), new THREE.MeshBasicMaterial({ color: '#ffe060' })); st.position.y = 3.5; TREE.add(st);
      for (let k = 0; k < 3; k++) K.rbox(0.4, 0.3, 0.4, 0.03, K.paint(['#c0392b', '#2a62c8', '#2a8a5a'][k]), Math.cos(k * 2) * 0.7, 0.15, Math.sin(k * 2) * 0.7, TREE); }
    SNOWF = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' }), 300); SNOWF.frustumCulled = false; sc.add(SNOWF);
    // ================= the x-ray tower (exterior street shot, far away) =================
    TOWER = K.group(); TOWER.position.set(...OUT); { const wt = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#26262e'; g.fillRect(0, 0, 256, 1024); for (let y = 0; y < 60; y++) for (let x = 0; x < 8; x++) { g.fillStyle = hash(x * 13 + y * 3) > 0.5 ? '#ffd890' : '#34405a'; g.fillRect(x * 32 + 5, y * 17 + 4, 22, 11); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
      const tw = new THREE.Mesh(new THREE.BoxGeometry(12, 70, 12), new THREE.MeshBasicMaterial({ map: wt, transparent: true, opacity: 1 })); tw.position.y = 35; TOWER.add(tw); TOWER.userData.shell = tw;
      K.rbox(12.6, 0.6, 12.6, 0.1, K.gold(), 0, 70.3, 0, TOWER); const sp = new THREE.Mesh(new THREE.ConeGeometry(1.2, 8, 8), K.gold()); sp.position.y = 74.6; TOWER.add(sp);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.0), S.textMat('VANCE TOWER', { bg: '#1e1a16', fg: '#f2c230', w: 600, h: 100, border: false })); sg.position.set(0, 5.5, 6.05); TOWER.add(sg);
      for (let k = 0; k < 6; k++) { const b = S.building({ w: 9, d: 9, floors: 4 + (k % 3) * 2, color: ['#8a4a3a', '#5a6a7a', '#a8885a', '#6a4a5a', '#4a5a4a', '#7a6a8a'][k], gable: 'flat', shop: null, shutters: '#2a2a30', seed: k + 80 }, TOWER); b.position.set((k < 3 ? -1 : 1) * (12 + (k % 3) * 10), 0, -2 - (k % 2) * 6); }
      K.slab(-40, 40, -0.1, 0, -20, 40, K.mat('rock', '#4a4a52', { detail: 0.8 }), TOWER, false); }
    XR.box = K.holoBox(12.2, 70, 12.2, OUT[0], OUT[1] + 35, OUT[2]); XR.box.visible = false;
    XR.up = K.trace([[OUT[0] - 2, OUT[1] + 1, OUT[2]], [OUT[0] - 2, OUT[1] + 30, OUT[2]], [OUT[0] - 2, OUT[1] + 68, OUT[2]], [OUT[0] - 1, OUT[1] + 78, OUT[2]]], { color: '#ff9a40', r: 0.5 });
    XR.up2 = K.trace([[OUT[0] + 2, OUT[1] + 1, OUT[2]], [OUT[0] + 2, OUT[1] + 40, OUT[2]], [OUT[0] + 2, OUT[1] + 68, OUT[2]], [OUT[0] + 1, OUT[1] + 78, OUT[2]]], { color: '#ff9a40', r: 0.5 });
    XR.inn = K.trace([[OUT[0] + 10, OUT[1] + 1.5, OUT[2] + 14], [OUT[0] + 2, OUT[1] + 1.5, OUT[2] + 8], [OUT[0], OUT[1] + 1.5, OUT[2] + 5], [OUT[0], OUT[1] + 2, OUT[2]]], { color: '#4ac8ff', r: 0.45 });
    XR.door = K.trace([[2.5, 1.2, DZ + 3.0], [0.9, 1.2, DZ + 1.0], [0.6, 1.2, DZ + 0.35]], { color: '#4ac8ff', r: 0.06 });
    XR.straw = K.group(); { const st = K.cyl(0.9, 0.9, 30, new THREE.MeshBasicMaterial({ color: '#ffffff' }), 0, 0, 0, XR.straw, 16); void st; for (let k = 0; k < 8; k++) { const r = K.cyl(0.92, 0.92, 1.6, new THREE.MeshBasicMaterial({ color: '#e84a5a' }), 0, k * 3.6 + 1, 0, XR.straw, 16); r.rotation.z = 0.25; } }
    XR.straw.position.set(OUT[0] + 20, OUT[1] + 0, OUT[2] + 6); XR.straw.rotation.z = -0.25;
    // ================= cast =================
    VANCE = K.stick({ jacket: '#2a2a3a', vest: '#f2e2c0', tie: '#c0392b', glasses: true, hairStyle: 'short', hair: '#c8c0b8', moustache: '#c8c0b8', belt: '#1a1a1a', pants: '#2a2a3a', collar: '#ffffff' }, { key: 'vance' });
    RAY = K.stick({ jacket: '#7a2e34', hat: 'cap', cap: '#7a2e34', gloves: '#f4efe4', badge: true, belt: '#f2c230', pants: '#1a1a22', bowtie: '#f2c230', moustache: '#3a2418' }, { key: 'ray' });
    PIZZA = K.stick({ jacket: '#c0392b', hat: 'cap', cap: '#f4efe4', scarf: '#2a8a5a', pants: '#2a2a30', apron: '#f4efe4' }, { key: 'pizza' });
    RECEP = K.stick({ jacket: '#2a6a8a', glasses: true, scarf: '#f2c230', collar: '#ffffff', tie: '#f2c230' }, { key: 'recep' });
    COCO = K.animal('pigeon', { name: 'coco', scale: 1.9 });
    XTR = S.extras(3, { seed: 91 }).map((e) => e.r);
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const ext = f >= F.EXT0 && f < F.EXT1;
    const flash = f < 58;
    const windOn = flash || (f >= F.YANKED + 2 && f < F.EXT0);
    const wk = flash ? 1 : sm(F.YANKED, F.WIND + 4, f);
    // ---------- doors ----------
    const revOn = (f >= 58 && f < F.BOLTED - 4) || f >= F.BACK;
    const revSlide = f >= 58 && f < F.BOLTED ? sm(70, 106, f) : 0;                         // wheeled away on a dolly (the past)
    const revIn = f >= F.BACK ? sm(F.BACK, F.BOLTING, f) : 1;
    REV.visible = revOn && revSlide < 0.99; REV.position.set(revSlide * 6 + (1 - revIn) * -4, 0, DZ); REV.userData.wings.rotation.y = f * 0.03 + (f >= F.RODE - 20 ? (f - F.RODE + 20) * 0.05 : 0);
    const swOn = flash || (f >= F.BOLTED - 4 && f < F.BACK);
    const swIn = flash ? 1 : sm(F.BOLTED - 4, F.BOLTED + 6, f);
    let open = 0; if (flash) open = 1.2; else if (f >= F.PULLED && f < F.PIZZA - 4) open = 0.04 * Math.abs(Math.sin(f * 0.6)); else if (f >= F.YANKED && f < F.EXT0) open = lerp(0, 1.25, sm(F.YANKED, F.YANKED + 6, f)) + 0.05 * Math.sin(f * 0.9);
    for (const s of [-1, 1]) { const D = SWING[s]; D.g.visible = swOn; D.g.position.y = (1 - swIn) * 3.5; D.leaf.rotation.y = s * (s > 0 ? open : open * 0.8) * -1; }
    // ---------- wind debris ----------
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = new THREE.Euler(), pv = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    let np = 0; if (windOn && !ext) for (let k = 0; k < 80; k++) { const t = ((f * 0.012 * (1 + hash(k)) + hash(k + 3)) % 1); const x = -6 + hash(k * 7) * 12 + Math.sin(f * 0.1 + k) * 0.5, z = lerp(DZ - 0.5, EV + 1, t), y = 0.3 + hash(k * 5) * 3.5 + Math.sin(f * 0.2 + k) * 0.4;
      if (!flash && f < F.PAPERS - 4) continue; eu.set(f * 0.2 + k, f * 0.13 + k * 2, f * 0.17); q.setFromEuler(eu); pv.set(x, y, z); m4.compose(pv, q, one); PAPERS.setMatrixAt(np++, m4); }
    PAPERS.count = np; PAPERS.instanceMatrix.needsUpdate = true;
    // snow outside (blows in when the doors are open)
    let ns = 0; for (let k = 0; k < 300; k++) { const t = ((f * 0.01 + hash(k)) % 1); let x = -10 + hash(k * 3) * 20, y = 5 - t * 5.2, z = DZ + 0.5 + hash(k * 7) * 9; if (windOn && Math.abs(x) < 3 && hash(k * 11) > 0.5) { z = lerp(DZ + 4, DZ - 9, t); y = 0.4 + hash(k * 13) * 2.6; x = x * 0.6; }
      pv.set(x + Math.sin(f * 0.05 + k) * 0.3, y, z); m4.compose(pv, q.identity(), one); SNOWF.setMatrixAt(ns++, m4); }
    SNOWF.count = ext ? 0 : ns; SNOWF.instanceMatrix.needsUpdate = true;
    // the wig leaves the receptionist's head on "wig"
    const wt = flash ? 0.4 + (f / 58) * 0.4 : sm(F.WIG - 2, F.WIG + 30, f);
    // ---------- characters ----------
    // receptionist behind the desk
    const rp = { x: DESK[0] + 0.3, z: DESK[1] - 0.8, yaw: 0 };
    RECEP.set(T.act(f, [[0, 'idle', { expr: 'smile' }], [F.WIND - 3, 'scared', { expr: 'shock' }], [F.WIG, 'facepalm', { expr: 'pained' }], [F.EXT0, 'idle', { expr: 'neutral' }], [F.BOLTING, 'clap', { expr: 'smile' }]], { seed: 9, blink: blink(9) }), { ...rp, visible: !ext });
    RECEP.root.updateMatrixWorld(true); const rh = new THREE.Vector3(); RECEP.head.getWorldPosition(rh);
    WIG.position.set(lerp(rh.x, rh.x + 0.5, wt), rh.y + 0.22 + 1.8 * Math.sin(Math.PI * Math.min(wt, 1) * 0.8), lerp(rh.z, -11, wt)); WIG.rotation.set(wt * 9, wt * 6, 0); WIG.visible = !ext && !(f >= F.EXT0 && wt >= 1);
    if (!windOn && f > F.WIG + 30) { WIG.position.set(-1.2, 0.12, -12.4); WIG.rotation.set(0, 0, 0); }
    // the tree walks off (slides toward the elevators, wobbling)
    const tt = flash ? 0.3 + f / 58 * 0.2 : sm(F.WALKED - 6, F.WALKED + 50, f);
    TREE.position.set(lerp(TREEP[0], 2.0, tt), 0, lerp(TREEP[1], EV + 2, tt)); TREE.rotation.set(0.12 * Math.sin(f * 0.5) * (tt > 0 && tt < 1 ? 1 : 0), 0, 0.12 * Math.sin(f * 0.5 + 1) * (tt > 0 && tt < 1 ? 1 : 0)); TREE.visible = !ext;
    // doorman Ray: pulls the swing door handle; feet leave the ground
    let rayp = { x: 1.5, z: DZ - 0.9, yaw: Math.PI * 0.85 }, rayY = 0, rayTilt = 0;
    if (f >= F.PULLED - 4 && f < F.PIZZA - 4) { rayp = { x: 1.1, z: DZ - 0.55, yaw: 0 }; rayY = 0.55 * sm(F.FEET - 6, F.FEET + 2, f) + 0.05 * Math.sin(f * 0.6); rayTilt = 50 * sm(F.FEET - 6, F.FEET + 2, f); }
    if (windOn && !flash) { rayp = { x: 3.4, z: DZ - 2.5, yaw: 0.3 }; }
    const rk = [[0, 'salute', { expr: 'proud' }], [F.WOULDNT - 3, 'grab', { expr: 'stern', R: [0.3, -0.75, 'fist', true], L: [0.3, -0.7, 'fist', true] }], [F.FEET - 3, 'grab', { expr: 'yell', sweat: true, R: [0.25, -0.9, 'fist', true], L: [0.25, -0.85, 'fist', true], tilt: 30 }], [F.PIZZA - 4, 'shock', { expr: 'shock' }], [F.WIND, 'scared', { expr: 'scared', sweat: true }], [F.BACK, 'salute', { expr: 'smile' }], [F.HEAD, 'laugh', { expr: 'laugh' }]];
    const rA = T.act(f, rk, { seed: 11, blink: blink(11) }); RAY.set(rA, { ...rayp, y: rayY, visible: !ext });
    if (rayTilt) RAY.root.rotation.x = -rayTilt * Math.PI / 180;
    // pizza guy outside, yanks the door open, then is blown inside
    let pzp = { x: 0.9, z: DZ + 1.1, yaw: Math.PI };
    if (f >= F.YANKED + 4) { const t = sm(F.YANKED + 4, F.FREIGHT + 10, f); pzp = { x: lerp(0.9, -1.5, t), z: lerp(DZ + 1.1, DZ - 4.5, t), yaw: Math.PI }; }
    PIZZA.set(T.act(f, [[0, 'carry', { expr: 'smile', item: 'box' }], [F.YANKED - 3, 'grab', { expr: 'stern', R: [0.3, -0.7, 'fist', true] }], [F.WIND - 2, 'fall', { expr: 'shock' }]], { seed: 13, blink: blink(13) }), { ...pzp, visible: !ext && f >= F.PIZZA - 30 && f < F.EXT0 });
    // Vance: catchphrase at the door, slides on memos, bolts the spinning door back, gets the pigeon
    let vp = { x: -1.6, z: DZ - 1.6, yaw: Math.PI - 0.4 }, vy = 0;
    if (f < 58) vp = { x: -2.2, z: DZ - 3.5, yaw: 2.6 };
    if (f >= F.SLIDING - 6 && f < F.EXT0) { const t = sm(F.SLIDING - 6, F.MEMOS + 24, f); vp = { x: lerp(-1.0, -0.4, t), z: lerp(DZ - 1.5, EV + 1.5, t), yaw: Math.PI }; vy = 0.1; }
    if (f >= F.WHISTLING - 30 && f < F.EXT0) vp = { x: -0.4, z: EV + 1.5, yaw: Math.PI };
    if (f >= F.BACK) vp = { x: -1.6, z: DZ - 1.0, yaw: 0.6 };
    if (f >= F.RODE - 4) vp = { x: -0.5, z: DZ - 2.2, yaw: Math.PI - 0.3 };
    const vk = [[0, 'scared', { expr: 'shock', sweat: true }], [58, 'point', { expr: 'smug' }], [F.SIXTY - 2, 'hips', { expr: 'proud' }], [F.DOORS - 3, 'pointUp', { expr: 'smug', talk: true }], [F.BOLTED - 3, 'hammer', { expr: 'stern', R: [0.4, 0.4, 'hammer'] }], [F.SHINY, 'hips', { expr: 'gloat' }],
      [F.WOULDNT, 'hips', { expr: 'confused' }], [F.WIND - 2, 'scared', { expr: 'shock' }], [F.YELLED - 3, 'fall', { expr: 'yell', talk: true }], [F.WHISTLING - 30, 'shock', { expr: 'confused' }], [F.WHISTLING + 4, 'ears', { expr: 'pained' }],
      [F.BACK, 'hammer', { expr: 'sad', R: [0.4, 0.4, 'hammer'], talk: true }], [F.BOLTING + 10, 'hips', { expr: 'deadpan' }], [F.HEAD - 2, 'shock', { expr: 'shock' }]];
    const vA = T.act(f, vk, { seed: 15, blink: blink(15) }); VANCE.set(vA, { ...vp, y: vy, visible: !ext });
    VANCE.root.updateMatrixWorld(true); const vh = new THREE.Vector3(); VANCE.head.getWorldPosition(vh);
    // memos under Vance while sliding
    let nm = 0; if (f >= F.SLIDING - 6 && f < F.WHISTLING) for (let k = 0; k < 30; k++) { const dz = -0.8 + hash(k) * 1.8; const sp = vp.z + dz + (f - F.SLIDING) * 0.0 * k; eu.set(-Math.PI / 2, hash(k + 1) * 3, 0); q.setFromEuler(eu); pv.set(vp.x + (hash(k + 2) - 0.5) * 1.0, 0.03 + (k % 3) * 0.01 + (hash(k + 5) > 0.7 ? 0.4 * Math.abs(Math.sin(f * 0.2 + k)) : 0), sp); m4.compose(pv, q, one); MEMOS.setMatrixAt(nm++, m4); }
    MEMOS.count = nm; MEMOS.instanceMatrix.needsUpdate = true;
    // Coco the pigeon: outside wanting in, blown back, finally rides the spinning door onto Vance's head
    let cp = { x: 0.3, z: DZ + 1.6, yaw: Math.PI, mode: 'walk', y: 0 };
    if (f >= F.COCO - 12 && f < F.YANKED) cp = { x: 0.2, z: DZ + 0.35, yaw: Math.PI, mode: f < F.WARM ? 'walk' : 'stand', y: 0 };
    if (f >= F.YANKED && f < F.EXT0) cp = { x: 0.3 + Math.sin(f * 0.1) * 0.4, z: DZ + 3 + Math.sin(f * 0.07), yaw: Math.PI, mode: 'jump', y: 0.4 + 0.3 * Math.sin(f * 0.3) };
    if (f >= F.BACK) cp = { x: 0.6, z: DZ + 1.2, yaw: Math.PI, mode: 'stand', y: 0 };
    if (f >= F.FINALLY - 6) { const a = (f - F.FINALLY + 6) * 0.05 + 0.5; const t = sm(F.RODE + 6, F.HEAD, f); cp = { x: lerp(Math.sin(a) * 0.9, vh.x, t), z: lerp(DZ + Math.cos(a) * 0.9, vh.z, t), yaw: a + Math.PI / 2, mode: t > 0 && t < 1 ? 'jump' : 'stand', y: lerp(0.1, vh.y + 0.3, t) + 0.8 * Math.sin(Math.PI * t) }; }
    COCO.set(f, { ...cp, flap: cp.mode === 'jump', expr: f >= F.HEAD ? 'happy' : 'sad' }); COCO.root.visible = !ext;
    // extras: lobby people bracing in the wind
    XTR.forEach((r, k) => { const p = [[-5.5, -5], [5.5, -8], [-2.5, -10.5]][k]; const A2 = T.act(f + k * 9, [[0, ['phone', 'read', 'idle'][k], { expr: 'neutral' }], [F.WIND, ['scared', 'panic', 'shock'][k], { expr: 'shock' }], [F.EXT0, ['phone', 'read', 'idle'][k], { expr: 'smile' }]], { seed: 50 + k, blink: blink(50 + k) }); r.set(A2, { x: p[0] + (windOn ? -0.3 * Math.sin(f * 0.3 + k) : 0), z: p[1], yaw: 0.2 * k, visible: !ext }); });
    CHAND.forEach((c, k) => { c.rotation.z = windOn ? 0.12 * Math.sin(f * 0.25 + k) : 0.01 * Math.sin(f * 0.05); });
    // ---------- x-ray tower ----------
    TOWER.visible = ext; XR.box.visible = ext && f >= F.CHIMNEY - 6; TOWER.userData.shell.material.opacity = ext && f >= F.CHIMNEY - 6 ? 0.35 : 1;
    XR.up.show(ext ? sm(F.CHIMNEY - 4, F.RUSHES + 20, f) : 0); XR.up2.show(ext ? sm(F.RUSHES - 4, F.SHAFTS + 20, f) : 0); XR.inn.show(ext ? sm(F.SUCKS - 4, F.BOTTOM + 10, f) : 0); XR.straw.visible = ext && f >= F.STRAW - 4; XR.straw.scale.setScalar(Math.max(0.001, e3((f - F.STRAW + 4) / 8)));
    XR.door.show(f >= F.EXT1 && f < F.BACK ? sm(F.EXT1, F.NEVER + 10, f) : 0);
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const L = LINES, s0 = (i) => L[i][0] - 4;
    if (sh(0, 58)) {                // 1. hook (flash-forward): the lobby hurricane — papers, wig, tree, doors flung open (wide from the back)
      cam = { pos: [lerp(1.5, 0.8, u), 2.4, -8.5], look: [0, 1.6, DZ], fov: 54 * K.push(u, 0.05) }; dof = { focus: 9, cinf: 3 };
    } else if (sh(58, s0(1))) {     // 2. he removed one spinning door (outside: the drum wheeled away, Vance pointing)
      cam = { pos: [lerp(-3.5, -2.8, u), 1.9, DZ + 7.5], look: [1.2, 1.5, DZ], fov: 46 }; dof = { focus: 7.5, cinf: 4 };
    } else if (sh(s0(1), s0(2))) {  // 3. sixty floors, the coldest night (street: crane up the tower)
      cam = { pos: [-6, 1.6, DZ + 16], look: [0, lerp(3, 13, e3(u)), DZ - 3], fov: 58 }; dof = { focus: 14, cinf: 2 };
    } else if (sh(s0(2), F.BOLTED - 4)) { // 4. "Doors open. They don't spin!" (Vance medium, inside)
      cam = K.fit([[vp.x, 0.7, vp.z], [vp.x, 2.05, vp.z]], { yaw: lerp(-60, -52, u), pitch: 4, fov: 36 * K.push(u, 0.07), margin: 1.45, maxDist: 4 }); dof = { focus: 2.8, cinf: 10 };
    } else if (sh(F.BOLTED - 4, s0(3))) { // 5. he bolts in two shiny glass doors (wide inside, doors drop in, shake)
      cam = ofs(K.fit([[-1.6, 0, DZ], [1.6, 3.1, DZ], [vp.x, 0, vp.z], [vp.x, 2, vp.z]], { yaw: lerp(70, 80, u), pitch: 8, fov: 44, margin: 1.2, maxDist: 8 }), [...K.shake(f, F.BOLTED + 6, 0.03, 7), 0]); dof = { focus: 5, cinf: 5 };
    } else if (sh(s0(3), s0(4))) { // 6. Coco the pigeon wants inside where it's warm (outside, low, through the glass to the warm lobby)
      cam = { pos: [1.0, 0.6, DZ + 2.4], look: [0.2, 0.45, DZ + 0.2], fov: 46 * K.push(u, 0.08) }; dof = { focus: 2.4, cinf: 10 };
    } else if (sh(s0(4), F.FEET - 6)) { // 7. the doors won't open: Ray pulls (side, full shot)
      cam = K.fit([[1.1, 0, DZ - 0.6], [1.1, 2.1, DZ - 0.6], [-1.5, 3, DZ], [1.6, 0, DZ]], { yaw: lerp(-20, -28, u), pitch: 6, fov: 42, margin: 1.2, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(F.FEET - 6, s0(5))) { // 8. ...until his feet left the ground (punch; he hangs like a flag)
      cam = K.fit([[1.1, 0.3, DZ - 0.6], [1.1, 2.8, DZ - 0.6]], { yaw: lerp(-8, -2, u), pitch: 4, fov: 40 * K.punch(f, F.GROUND, 0.12, 6), margin: 1.35, maxDist: 5 }); dof = { focus: 3.5, cinf: 8 };
    } else if (sh(s0(5), F.WIND - 4)) { // 9. a pizza guy yanks one open (outside, full shot)
      cam = K.fit([[pzp.x, 0, pzp.z], [pzp.x, 2, pzp.z], [-1.5, 3, DZ], [1.5, 0, DZ]], { yaw: lerp(60, 70, u), pitch: 6, fov: 42, margin: 1.2, maxDist: 6 }); dof = { focus: 4.5, cinf: 6 };
    } else if (sh(F.WIND - 4, s0(6))) { // 10. wind roars in like a freight train (inside, low, looking at the door: snow + papers blasting at camera; shake)
      cam = ofs({ pos: [lerp(-1.5, -0.8, u), 1.0, DZ - 6.5], look: [0, 1.4, DZ], fov: 50 }, [...K.shake(f, F.FREIGHT, 0.05, 7), 0]); cam.mb = 1; dof = { focus: 6, cinf: 4 };
    } else if (sh(s0(6), F.TREE - 4)) { // 11. papers flew, a wig flew (the reception desk; the wig lifts off)
      cam = K.fit([[rp.x, 0, rp.z], [rp.x, 2.6, rp.z], [DESK[0] - 1.6, 1, DESK[1] + 0.5]], { yaw: lerp(-55, -45, u), pitch: 8, fov: 44 * K.punch(f, F.WIG, 0.1, 6), margin: 1.3, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(F.TREE - 4, s0(7))) { // 12. the Christmas tree walked off on its own (follow the tree)
      cam = K.fit([[TREE.position.x - 1.2, 0, TREE.position.z], [TREE.position.x + 1.2, 3.8, TREE.position.z]], { yaw: lerp(-20, -10, u), pitch: 8, fov: 42, margin: 1.2, maxDist: 7 }); dof = { focus: 5, cinf: 5 };
    } else if (sh(s0(7), F.WHISTLING - 30)) { // 13. "Doors open!" Vance slides down the hall on his memos (tracking low)
      cam = K.fit([[vp.x, 0, vp.z - 1], [vp.x, 1.8, vp.z + 1]], { yaw: lerp(-150, -160, u), pitch: 10, fov: 44, margin: 1.4, maxDist: 6 }); cam.mb = 1; dof = { focus: 4, cinf: 6 };
    } else if (sh(F.WHISTLING - 30, F.EXT0)) { // 14. the elevators start whistling (elevator bank, Vance covers his ears)
      cam = K.fit([[-6.8, 0, EV - 0.8], [6.8, 4, EV - 0.8], [vp.x, 0, vp.z]], { yaw: lerp(84, 90, u), pitch: 6, fov: 48, margin: 1.05, maxDist: 12 }); dof = { focus: 8, cinf: 4 };
    } else if (sh(F.EXT0, F.CHIMNEY - 6)) { // 15. so why does a skyscraper breathe like that? (exterior: the whole tower at night)
      cam = { pos: [OUT[0] + 22, OUT[1] + 6, OUT[2] + 46], look: [OUT[0], OUT[1] + lerp(30, 38, u), OUT[2]], fov: 56 }; dof = { focus: 50, cinf: 1 };
    } else if (sh(F.CHIMNEY - 6, s0(11))) { // 16. a tall warm building is a giant chimney (x-ray tower glows; orange line rises)
      cam = { pos: [OUT[0] + 30, OUT[1] + lerp(20, 30, u), OUT[2] + 52], look: [OUT[0], OUT[1] + 36, OUT[2]], fov: 56 }; dof = { focus: 60, cinf: 1 };
    } else if (sh(s0(11), F.STRAW - 6)) { // 17. warm air rushes up, sucks cold air in at the bottom (low at the base: blue line pulled in)
      cam = { pos: [OUT[0] + 16, OUT[1] + 4, OUT[2] + 30], look: [OUT[0], OUT[1] + lerp(4, 16, u), OUT[2]], fov: 54 }; dof = { focus: 34, cinf: 1 };
    } else if (sh(F.STRAW - 6, F.EXT1)) { // 18. like a straw (a giant straw pops up beside the tower)
      cam = { pos: [OUT[0] + 40, OUT[1] + 30, OUT[2] + 60], look: [OUT[0] + 8, OUT[1] + 32, OUT[2]], fov: 60 * K.punch(f, F.STRAW, 0.08, 6) }; dof = { focus: 70, cinf: 1 };
    } else if (sh(F.EXT1, s0(13))) { // 19. a spinning door is never fully open: top-down on the drum, the blue wind line stops at a wing
      cam = { pos: [lerp(2.2, 1.6, u), 5.0, DZ + 2.4], look: [0, 0.8, DZ], fov: 50 }; dof = { focus: 5, cinf: 5 };
    } else if (sh(s0(13), s0(14))) { // 20. "Doors open. They also spin," Vance bolts it back (inside, Vance with hammer)
      cam = K.fit([[vp.x, 0, vp.z], [vp.x, 2.1, vp.z], [1.4, 3, DZ], [-1.4, 0, DZ]], { yaw: lerp(62, 70, u), pitch: 6, fov: 42, margin: 1.2, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(s0(14), F.RODE + 6)) { // 21. Coco finally gets inside riding the door (low, the drum turning with the pigeon)
      cam = { pos: [lerp(-1.6, -1.2, u), 0.8, DZ - 2.6], look: [0.2, 0.6, DZ], fov: 48 }; dof = { focus: 3, cinf: 8 };
    } else {                         // 22. straight onto Vance's head (ends on the landing)
      cam = ofs(K.fit([[vp.x, 0, vp.z], [vp.x, 2.6, vp.z], [0, 2.8, DZ]], { yaw: lerp(-70, -64, u), pitch: 6, fov: 42 * K.punch(f, F.HEAD, 0.12, 6) * K.punch(f, TOTAL - 2, 0.06, 2), margin: 1.25, maxDist: 6 }), [...K.shake(f, F.HEAD, 0.03, 7), 0]);
      const s2 = K.shake(f, TOTAL - 1, 0.04, 7); cam.pos[0] += s2[0]; cam.pos[1] += s2[1]; dof = { focus: 4, cinf: 6 };
    }
    if (!ext && cam.pos[2] < DZ - 0.3) cam.pos = [clamp(cam.pos[0], -8.6, 8.6), clamp(cam.pos[1], 0.3, 4.7), clamp(cam.pos[2], EV - 0.5, DZ - 0.3)];
    // ---------- effects ----------
    if (windOn && !ext) K.steam(f, [0, 1.2, DZ + 0.5], { rate: 10, size: 1.2, rise: 0.2, drift: [0, -5], color: '#e8f0ff', seed: 3 });
    if (f >= F.WHISTLING - 6 && f < F.EXT0) for (let k = 0; k < 4; k++) K.steam(f, [-5.4 + k * 3.6, 1.6, EV - 0.6], { rate: 4, size: 0.5, rise: 1.5, drift: [0, 0.5], color: '#e8f0ff', seed: 9 + k });
    if (f >= F.BOLTED + 6 && f < F.BOLTED + 22) K.puff(f, F.BOLTED + 6, 0, DZ - 0.3, 8, 0.4);
    if (f >= F.BOLTING && f < F.BOLTING + 10) K.sparks(f, F.BOLTING, F.BOLTING + 4, [-1.3, 0.2, DZ], { rate: 10, speed: 2, life: 10, seed: 2 });
    K.mist(f, F.EXT0 - 2, 10); K.mist(f, F.EXT1 - 2, 10);
    // ---------- graphics ----------
    K.badge(f, F.SIXTY, '60 FLOORS', { sx: 0.42, sy: 0.18 }, { icon: 'up', f1: s0(2) });
    K.badge(f, F.COLDEST, '-20°', { sx: 0.42, sy: 0.24 }, { icon: 'down', f1: s0(2) });
    K.badge(f, F.WOULDNT, "DOOR: WON'T OPEN", { sx: 0.45, sy: 0.17 }, { icon: 'x', f1: s0(5) });
    K.badge(f, F.FREIGHT, 'LOBBY WIND: 40 MPH', { sx: 0.45, sy: 0.17 }, { style: 'stamp', icon: 'warn', f1: s0(7) });
    K.badge(f, F.CHIMNEY, 'TOWER = CHIMNEY', { sx: 0.45, sy: 0.17 }, { icon: 'up', f1: s0(11) });
    K.badge(f, F.BOTTOM, 'COLD AIR SUCKED IN', { sx: 0.45, sy: 0.23 }, { icon: 'down', f1: F.EXT1 });
    K.badge(f, F.NEVER, 'NEVER FULLY OPEN', { sx: 0.45, sy: 0.17 }, { style: 'stamp', icon: 'check', f1: s0(13) });
    K.emote(f, F.WARM, 'heart', () => [COCO.root.position.x, 1.0, COCO.root.position.z], { dur: 30 });
    K.emote(f, F.FEET, 'sweat', RAY, { dur: 24 });
    K.emote(f, F.WIG, 'bang', RECEP, { dur: 22 });
    K.emote(f, F.WHISTLING, 'note', [-1.8, 3.2, EV], { dur: 30 });
    K.emote(f, F.HEAD, 'qbang', VANCE, { dur: 26 });
    // ---------- light: warm lamp-lit lobby at night; the x-ray is the cold blue night outside ----------
    const Lg = ext ? K.light('night', { az: 60, el: 30, hemi: 0.9, sunI: 1.2, exposure: 1.7, ink: 0.5, sat: 0.9, fogFar: 260 })
      : K.light('interior', { az: 200, el: 40, hemi: 0.4, sunI: 0.6, sun: '#9ab0ff', exposure: 1.55, sat: 0.85, bloom: 0.6, vig: 0.34, ink: 0.5, cardTint: '#fff0e0', fog: '#1a1420', fogNear: 18, fogFar: 60 });
    return { light: Lg, cam, dof, actors: [], fx: [] };
  },
};
