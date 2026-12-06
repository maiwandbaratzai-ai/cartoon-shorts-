// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Bathtubs Have a Second Little Hole" — invented story, engine 1: The Upgrade (SCRIPTS.md §000).
// Lady Mabel ("Smooth is chic!") glues gold buttons over the 200 "ugly" little holes in the Grand Bubble Hotel's tubs.
// Trunkle the elephant (wants a bath that never ends) falls asleep with the tap running: the water climbs past the button,
// spills like boiling pasta, drips into the mayor's soup and onto the piano; a mop man, then a mop band; the lobby is a
// lake and Mabel rows through it. Old Ollie the plumber pops one button with a teaspoon: the water gurgles away, not one
// drop spills — the hole is the tub's emergency exit. Trunkle gets his endless bath; Mabel gets a bucket.
// Real why: the overflow drain near the top of a tub carries extra water away so a running tap can't flood the floor.
import { TOTAL, LINES, wf } from './tubhole_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, MABEL, OLLIE, MAYOR, GUESTS = [], MOPS = [], TRUNK, TUB, TUBW, BUBS, SPOUT, STREAM, FALLS = [], UPW, LAKE, BTN, BTNS = [], HOLE, EXITS, TRP, DRIPS = [], BOAT, OARS = [], SOUP, SPLS = [], BUCKET, SPOON, JAR, SCARF, LAMPS = {}, CAT;
const UP = 3.8;                       // upstairs floor height
const TUBP = [0, UP, -1.6];           // the Jumbo tub (centre, on the upstairs floor)
const TL = 3.0, TW = 1.5, TH = 0.95, TF = 0.28;   // tub outer length/width/height, floor height inside
const HOLEP = [TUBP[0] - TL / 2 + 0.19, UP + TF + 0.46, TUBP[2]];   // overflow hole (inner end wall)
const TABLE = [-1.6, 0, -0.6];        // the mayor's table (downstairs, right under the tub)
const PIANO = [2.8, 0, -2.4];

function canvasTex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4; return t; }

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { GLUED: W(0, 'glued'), GOLD: W(0, 'gold'), N200: W(0, '200'), HOLES: W(0, 'holes'), FRIDAY1: W(1, 'friday'), RAINING: W(1, 'raining'), GUESTS: W(1, 'guests'),
      SMOOTH2: W(2, 'smooth'), POLISH: W(2, 'polishing'), SCARF: W(2, 'scarf'), TRUNKLE: W(3, 'trunkle'), ELEPHANT: W(3, 'elephant'), WANTED: W(3, 'wanted'), NEVER3: W(3, 'never'),
      MONDAY: W(4, 'monday'), ASLEEP: W(4, 'asleep'), TAP: W(4, 'tap'), RUNNING: W(4, 'running'), CLIMBED: W(5, 'climbed'), BUTTON5: W(5, 'button'), SPILLED: W(5, 'spilled'), PASTA: W(5, 'pasta'),
      DOWN: W(6, 'downstairs'), DRIPPED: W(6, 'dripped'), SOUP: W(6, 'soup'), PIANO: W(6, 'piano'), HIRED: W(7, 'hired'), MOPMAN: W(7, 'man'), BAND: W(7, 'band'),
      LAKE: W(8, 'lake'), ROWED: W(8, 'rowed'), SMOOTH8: W(8, 'smooth'), WHAT: W(9, 'what'), HOLE9: W(9, 'hole'),
      OLLIE: W(10, 'ollie'), POPPED: W(10, 'popped'), TEASPOON: W(10, 'teaspoon'), REACHED: W(11, 'reached'), GURGLED: W(11, 'gurgled'), NOT: W(11, 'not'), SPILLED11: W(11, 'spilled'),
      EXIT: W(12, 'exit'), TOO: W(12, 'too'), OUT: W(12, 'out'), TRUNKLE13: W(13, 'trunkle'), NEVER13: W(13, 'never'), BUCKETW: W(13, 'bucket') };
    F.END = TOTAL - 6;

    // ================= the Grand Bubble Hotel, cut open like a dollhouse (front wall removed) =================
    const G = K.group();
    const wallp = (bg, st, dot) => canvasTex(256, 256, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 64) { g.fillStyle = st; g.fillRect(x, 0, 28, 256); } g.fillStyle = dot; for (let y = 20; y < 256; y += 64) for (let x = 46; x < 256; x += 64) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } }, [5, 2]);
    const downM = K.toon({ color: '#ffffff', map: wallp('#7a2e3a', '#86363e', '#e8b04a'), kind: 'plaster', amt: 0.1 });
    const upM = K.toon({ color: '#ffffff', map: canvasTex(256, 256, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#bfe0e0' : '#e8f4f0'; g.fillRect(x * 32, y * 32, 32, 32); g.strokeStyle = '#8ab0b0'; g.strokeRect(x * 32, y * 32, 32, 32); } }, [10, 4]), kind: 'plaster', amt: 0.05 });
    const floorD = K.toon({ color: '#ffffff', map: canvasTex(256, 256, (g) => { for (let k = 0; k < 8; k++) { g.fillStyle = ['#7a4a2a', '#6a3e22', '#845230', '#704426'][k % 4]; g.fillRect(0, k * 32, 256, 32); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, k * 32, 256, 2); } }, [4, 4]), kind: 'wood', amt: 0.15 });
    const floorU = K.toon({ color: '#ffffff', map: canvasTex(256, 256, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#2a2a34' : '#f0ece2'; g.fillRect(x * 32, y * 32, 32, 32); } }, [6, 4]), kind: 'grime', amt: 0.1 });
    const trim = K.paint('#e8d8b0', { rough: 0.4 }), wood = K.mat('wood', '#5a3018'), gold = K.gold({ rough: 0.25 }), stone = K.mat('plaster', '#d8c8a4', { amt: 0.2 });
    K.slab(-5.5, 5.5, -0.15, 0, -4.4, 3.2, floorD, G, false);                         // ground floor
    K.slab(-5.5, 5.5, 0, 3.6, -4.6, -4.4, downM, G); K.slab(-5.7, -5.5, 0, 3.6, -4.4, 3.2, downM, G); K.slab(5.5, 5.7, 0, 3.6, -4.4, 3.2, downM, G);
    K.slab(-5.5, 5.5, 0, 0.9, -4.4, -4.33, wood, G); K.slab(-5.5, 5.5, 0.9, 0.96, -4.42, -4.3, trim, G);
    K.slab(-5.7, 5.7, 3.6, UP, -4.6, 3.3, K.mat('wood', '#6a4028'), G); K.slab(-5.7, 5.7, 3.58, 3.62, 3.1, 3.4, trim, G);   // ceiling/floor slab + its cut edge
    K.slab(-5.5, 5.5, UP, UP + 0.02, -4.4, 3.2, floorU, G, false);
    K.slab(-5.5, 5.5, UP, UP + 3.4, -4.6, -4.4, upM, G); K.slab(-5.7, -5.5, UP, UP + 3.4, -4.4, 3.2, upM, G); K.slab(5.5, 5.7, UP, UP + 3.4, -4.4, 3.2, upM, G);
    K.slab(-5.8, 5.8, UP + 3.4, UP + 3.7, -4.7, 3.4, K.mat('wood', '#4a2a14'), G); K.slab(-6.0, 6.0, UP + 3.7, UP + 3.9, -4.9, 3.6, K.paint('#2a4a3a', { rough: 0.5 }), G);
    for (const x of [-5.75, 5.75]) for (const [y0, y1] of [[0, 3.6], [UP, UP + 3.4]]) K.rbox(0.36, y1 - y0, 0.36, 0.04, stone, x, (y0 + y1) / 2, 3.2, G);
    { const sg = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 0.7), S.textMat('GRAND BUBBLE HOTEL', { bg: '#2a4a3a', fg: '#f2c860', w: 1000, h: 130, border: false })); sg.position.set(0, UP + 3.8, 3.62); G.add(sg); }
    // downstairs: dining room — tables with white cloths, chairs, a piano, a front desk, palms, pictures, a rug
    K.slab(-3.8, 3.8, 0, 0.012, -3.4, 2.4, K.toon({ color: '#ffffff', map: canvasTex(128, 128, (g) => { g.fillStyle = '#2a3a6a'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#e8b04a'; g.lineWidth = 6; g.strokeRect(8, 8, 112, 112); }), kind: 'fabric' }), G, false);
    const cloth = K.toon({ color: '#f4f1ea', kind: 'fabric', amt: 0.05 });
    for (const [x, z] of [TABLE.slice(0, 1).concat(TABLE[2]), [1.6, 0.8], [-3.6, 1.4]]) { K.cyl(0.7, 0.75, 0.78, cloth, x, 0, z, G, 24); K.cyl(0.05, 0.05, 0.1, gold, x + 0.2, 0.78, z - 0.2, G, 8); K.sphere(0.04, K.paint('#ffd070'), x + 0.2, 0.92, z - 0.2, G);
      for (const a of [0.5, 2.6, 4.2]) { const c = K.group(G); c.position.set(x + Math.cos(a) * 1.0, 0, z + Math.sin(a) * 1.0); c.rotation.y = -a + Math.PI / 2; K.rbox(0.45, 0.06, 0.45, 0.03, K.toon({ color: '#a8283a', kind: 'fabric' }), 0, 0.46, 0, c); K.rbox(0.45, 0.6, 0.06, 0.03, wood, 0, 0.78, -0.2, c); for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) K.cyl(0.02, 0.02, 0.45, wood, dx, 0, dz, c, 6); } }
    { const p = K.group(G); p.position.set(PIANO[0], 0, PIANO[2]); p.rotation.y = -0.4; const blk = K.paint('#121218', { rough: 0.15 }); K.rbox(1.6, 0.35, 1.4, 0.1, blk, 0, 0.95, 0, p); K.rbox(1.6, 0.06, 0.25, 0.02, K.paint('#f4f1ea'), 0, 1.0, 0.75, p); for (let k = 0; k < 14; k++) K.rbox(0.05, 0.04, 0.14, 0.01, blk, -0.7 + k * 0.11, 1.04, 0.72, p); for (const [x, z] of [[-0.7, 0.6], [0.7, 0.6], [0, -0.6]]) K.cyl(0.05, 0.05, 0.8, blk, x, 0, z, p, 8); const lid = K.rbox(1.6, 0.04, 1.4, 0.05, blk, 0, 1.6, -0.2, p); lid.rotation.x = -0.6; }
    { const d = K.group(G); d.position.set(4.0, 0, 1.2); d.rotation.y = -Math.PI / 2; K.rbox(2.0, 1.1, 0.6, 0.05, wood, 0, 0.55, 0, d); K.rbox(2.1, 0.06, 0.7, 0.03, K.paint('#2a4a3a'), 0, 1.12, 0, d); K.sphere(0.07, gold, 0.6, 1.18, 0.1, d);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), S.textMat('FRONT DESK', { bg: '#5a3018', fg: '#f2c860', w: 400, h: 100, border: false })); lb.position.set(0, 0.7, 0.31); d.add(lb); for (let k = 0; k < 6; k++) { const ky = K.rbox(0.06, 0.14, 0.02, 0.01, gold, -0.6 + k * 0.2, 1.9, -0.25, d); void ky; } }
    for (const [x, z] of [[-4.8, -3.6], [4.8, -3.6]]) { K.cyl(0.25, 0.2, 0.5, K.paint('#c8803a'), x, 0, z, G, 14); for (let k = 0; k < 7; k++) { const l = K.sphere(0.3, K.toon({ color: '#3f7a34', kind: 'fabric' }), x + Math.cos(k) * 0.3, 0.9 + (k % 3) * 0.3, z + Math.sin(k) * 0.3, G, 1.4, 0.4, 0.7); l.rotation.y = k; } }
    [['THE|DUCHESS', '#2e5a8a', -3.0], ['SOAP|1902', '#a8283a', 0], ['BUBBLES|FOREVER', '#3a7a4a', 3.0]].forEach(([t, c, x]) => { K.rbox(1.0, 0.85, 0.06, 0.02, gold, x, 2.3, -4.36, G); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.7), S.textMat(t, { bg: c, fg: '#fbf6ea', w: 220, h: 180, border: false })); p.position.set(x, 2.3, -4.32); G.add(p); });
    // upstairs: the Jumbo Suite — two small tubs (waiting for their buttons), towels, a mirror, sconces, a stool, a rubber duck shelf
    for (const x of [-3.9, 3.9]) { const t = K.group(G); t.position.set(x, UP, -3.2); K.rbox(1.6, 0.6, 0.8, 0.25, K.paint('#f8f6f0', { rough: 0.15 }), 0, 0.42, 0, t); for (const [dx, dz] of [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]]) K.sphere(0.07, gold, dx, 0.08, dz, t); K.cyl(0.03, 0.03, 0.4, gold, -0.75, 0.6, 0, t, 8); }
    { const m = K.rbox(1.4, 1.0, 0.05, 0.05, gold, 0, UP + 2.2, -4.36, G); void m; const mi = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.8), K.paint('#c8dce8', { rough: 0.02, metal: 0.9, env: 2 })); mi.position.set(0, UP + 2.2, -4.32); G.add(mi); }
    for (const x of [-2.2, 2.2]) { K.cyl(0.02, 0.02, 1.4, gold, x - 0.4, UP + 1.5, -4.3, G, 6).rotation.z = Math.PI / 2; K.rbox(0.8, 0.7, 0.05, 0.03, K.toon({ color: x < 0 ? '#e86a8a' : '#6ab0e8', kind: 'fabric' }), x, UP + 1.2, -4.28, G); }
    { const sh = K.rbox(1.4, 0.05, 0.25, 0.02, wood, 3.5, UP + 2.4, -4.3, G); void sh; for (let k = 0; k < 4; k++) { K.sphere(0.09, K.paint('#f2d23a'), 3.0 + k * 0.32, UP + 2.52, -4.25, G); K.sphere(0.05, K.paint('#f2d23a'), 3.08 + k * 0.32, UP + 2.66, -4.25, G); } }
    { const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.4), S.textMat('JUMBO SUITE', { bg: '#2a4a3a', fg: '#f2c860', w: 400, h: 110, border: false })); sg.position.set(-3.4, UP + 2.9, -4.32); G.add(sg); }
    S.bake(G);
    { const D = K.group(); const cols = ['#a8283a', '#2a62c8', '#2a9a4a', '#f2c230', '#8a3ad8', '#e86a8a'];
      for (let k = 0; k < 14; k++) K.cyl(0.04, 0.045, 0.16 + (k % 3) * 0.05, K.paint(cols[k % 6], { rough: 0.25 }), -4.9 + k * 0.17, UP + 2.42, -4.28, D, 10);
      for (let k = 0; k < 6; k++) K.rbox(0.5, 0.08, 0.35, 0.03, K.toon({ color: cols[k % 6], kind: 'fabric' }), 4.8, UP + 0.1 + k * 0.09, -1.5, D);
      for (const [x, z] of [[-4.7, 1.8], [4.7, 1.6], [-4.7, -1.0]]) { K.cyl(0.22, 0.18, 0.45, K.paint('#c8803a'), x, UP, z, D, 14); for (let k = 0; k < 8; k++) { const l = K.sphere(0.25, K.toon({ color: k % 2 ? '#3f7a34' : '#4f8a3a', kind: 'fabric' }), x + Math.cos(k) * 0.25, UP + 0.8 + (k % 3) * 0.25, z + Math.sin(k) * 0.25, D, 1.3, 0.4, 0.6); l.rotation.y = k; } }
      for (const [x, z, c] of [[-1.5, 0.4, '#e86a8a'], [1.6, 0.4, '#6ab0e8']]) K.rbox(1.0, 0.02, 0.6, 0.01, K.toon({ color: c, kind: 'fabric' }), x, UP + 0.03, z, D);
      for (let k = 0; k < 6; k++) { K.cyl(0.04, 0.04, 0.14, K.paint('#f4efe4'), -4.6 + k * 0.35, UP + 1.95, -4.3, D, 8); const fl = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd070').multiplyScalar(2) })); fl.position.set(-4.6 + k * 0.35, UP + 2.13, -4.3); D.add(fl); }
      for (const [x, z] of [[TABLE[0], TABLE[2]], [1.6, 0.8], [-3.6, 1.4]]) for (let k = 0; k < 4; k++) { const a = k * 1.57 + 0.3; K.cyl(0.03, 0.02, 0.14, K.glass({ opacity: 0.5 }), x + Math.cos(a) * 0.45, 0.78, z + Math.sin(a) * 0.45, D, 8); K.cyl(0.12, 0.12, 0.015, K.paint('#f4f1ea'), x + Math.cos(a + 0.5) * 0.4, 0.785, z + Math.sin(a + 0.5) * 0.4, D, 16); }
      for (const [x, y, z, ry, t, c] of [[-5.45, 2.2, -1.6, Math.PI / 2, 'ROOM|SERVICE', '#2a4a3a'], [-5.45, 2.2, 1.0, Math.PI / 2, 'NO|DIVING', '#a8283a'], [5.45, 2.3, -2.0, -Math.PI / 2, 'CHECK-OUT|11 AM', '#2e5a8a'], [-5.45, UP + 2.0, 0.6, Math.PI / 2, 'BUBBLES|5¢', '#8a3ad8'], [5.45, UP + 2.0, 0.4, -Math.PI / 2, 'SMOOTH|IS CHIC', '#b08a2a']]) {
        const fr = K.rbox(0.06, 0.8, 1.0, 0.02, K.gold({ rough: 0.35 }), x + (ry > 0 ? 0.0 : 0.0), y, z, D); void fr; const p = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.65), S.textMat(t, { bg: c, fg: '#fbf6ea', w: 260, h: 200, border: false })); p.position.set(x + (ry > 0 ? 0.04 : -0.04), y, z); p.rotation.y = ry; D.add(p); }
      { const cr = K.group(D); cr.position.set(-4.8, 0, 2.4); K.cyl(0.03, 0.05, 1.9, K.mat('wood', '#4a2a18'), 0, 0, 0, cr, 8); for (let k = 0; k < 3; k++) K.sphere(0.18, K.toon({ color: ['#a8283a', '#2a62c8', '#f2c230'][k], kind: 'fabric' }), Math.cos(k * 2) * 0.15, 1.6 - k * 0.1, Math.sin(k * 2) * 0.15, cr, 0.7, 1.3, 0.7); }
      { const st = K.group(D); st.position.set(-0.2, 0, 2.6); K.cyl(0.02, 0.02, 1.2, K.gold(), 0, 0, 0, st, 6); const b = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.65), S.textMat("TONIGHT:|SOUP|& PIANO", { bg: '#1e2a22', fg: '#f4efe4', w: 200, h: 260, border: false })); b.position.set(0, 1.4, 0.02); st.add(b); } }
    K.nature.scatter({ x0: -5.3, x1: 5.3, z0: -4.2, z1: 3.0, h: () => UP + 0.03, kinds: { flowerR: 900, flowerW: 400, leaf: 300 }, avoid: [[-1.6, 1.6, -2.4, -0.8]], clump: true, seed: 2 });
    K.nature.scatter({ x0: -5.3, x1: 5.3, z0: -4.2, z1: 3.0, h: () => 0.02, kinds: { flowerR: 500, leaf: 300 }, clump: true, seed: 3 });
    // the street outside + neighbours (seen in the wide shots)
    S.street({ len: 60, width: 7, sidewalk: 3, x0: 0 }).position.set(0, -0.15, 8.0);
    [[-10.5, 1, 'CAFE'], [10.5, 3, null], [-17, 5, null], [17, 7, 'BAKERY']].forEach(([x, s, shop]) => { const b = S.building({ w: 7, d: 9, floors: 3, seed: s, shop, flowers: true }); b.position.set(x, 0, 3.2); });
    for (const x of [-7, 7]) { const l = S.streetLamp(sc, true); l.position.set(x, 0, 4.2); }
    // ================= the Jumbo tub (hero prop): white enamel, gold rim + claw feet, gold taps, the overflow hole + its button =================
    TUB = K.group(sc); TUB.position.set(...TUBP); { const en = K.paint('#f8f6f0', { rough: 0.12 }), inner = K.paint('#e8eef0', { rough: 0.1 });
      K.rbox(TL, 0.14, TW, 0.06, en, 0, TF - 0.07, 0, TUB);
      for (const s of [-1, 1]) { K.rbox(TL, TH - TF, 0.12, 0.05, en, 0, TF + (TH - TF) / 2, s * (TW / 2 - 0.06), TUB); K.rbox(0.12, TH - TF, TW, 0.05, en, s * (TL / 2 - 0.06), TF + (TH - TF) / 2, 0, TUB); }
      K.rbox(TL + 0.08, 0.06, 0.14, 0.03, gold, 0, TH, TW / 2 - 0.05, TUB); K.rbox(TL + 0.08, 0.06, 0.14, 0.03, gold, 0, TH, -TW / 2 + 0.05, TUB); for (const s of [-1, 1]) K.rbox(0.14, 0.06, TW, 0.03, gold, s * (TL / 2 - 0.05), TH, 0, TUB);
      for (const [x, z] of [[-1.2, -0.55], [1.2, -0.55], [-1.2, 0.55], [1.2, 0.55]]) { K.sphere(0.1, gold, x, 0.1, z, TUB); const c = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.18, 10), gold); c.position.set(x, 0.2, z); c.rotation.z = Math.PI; TUB.add(c); for (let k = 0; k < 3; k++) K.sphere(0.035, gold, x + (k - 1) * 0.05, 0.02, z + 0.08, TUB); }
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.18), S.textMat('THE JUMBO', { bg: '#f8f6f0', fg: '#b08a2a', w: 300, h: 60, border: false })); lb.position.set(0.4, 0.55, TW / 2 + 0.002); TUB.add(lb);
      // gold taps at the hole end: a spout and HOT/COLD handles
      const sx = -TL / 2 + 0.05; K.cyl(0.05, 0.05, 0.5, gold, sx, TH, 0, TUB, 12); SPOUT = K.cyl(0.04, 0.04, 0.35, gold, sx + 0.17, TH + 0.47, 0, TUB, 12); SPOUT.rotation.z = Math.PI / 2; SPOUT.position.set(sx + 0.05, TH + 0.47, 0);
      for (const [z, t, c] of [[-0.28, 'H', '#d8322a'], [0.28, 'C', '#2a62c8']]) { K.cyl(0.03, 0.03, 0.25, gold, sx, TH, z, TUB, 8); K.sphere(0.08, gold, sx, TH + 0.3, z, TUB, 1, 0.5, 1); K.sphere(0.035, K.paint(c), sx, TH + 0.35, z, TUB); void t; }
      // the overflow hole: a chrome plate with five holes on the inner end wall
      HOLE = K.group(TUB); HOLE.position.set(-TL / 2 + 0.18, HOLEP[1] - UP, 0); HOLE.rotation.y = Math.PI / 2; { const pl = K.cyl(0.11, 0.11, 0.015, K.chrome(), 0, 0, 0, HOLE, 24); pl.rotation.x = Math.PI / 2; for (let k = 0; k < 5; k++) { const h = new THREE.Mesh(new THREE.CircleGeometry(0.018, 10), new THREE.MeshBasicMaterial({ color: '#0a0a0a' })); h.position.set(Math.cos(k * 1.26) * 0.05, Math.sin(k * 1.26) * 0.05, 0.009); HOLE.add(h); } } }
    BTN = K.group(sc); { const b = K.cyl(0.13, 0.13, 0.04, K.gold({ rough: 0.15 }), 0, 0, 0, BTN, 28); b.rotation.x = Math.PI / 2; for (let k = 0; k < 4; k++) { const h = new THREE.Mesh(new THREE.CircleGeometry(0.014, 8), new THREE.MeshBasicMaterial({ color: '#5a3a10' })); h.position.set(Math.cos(k * 1.57 + 0.78) * 0.035, Math.sin(k * 1.57 + 0.78) * 0.035, 0.021); BTN.add(h); } }
    for (const x of [-3.9, 3.9]) { const b = BTN.clone(); sc.add(b); b.position.set(x - 0.72, UP + 0.55, -3.2); b.rotation.y = -Math.PI / 2; BTNS.push(b); }
    EXITS = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.14), S.textMat('EXIT', { bg: '#1e8a4a', fg: '#ffffff', w: 200, h: 80, border: false })); EXITS.material = new THREE.MeshBasicMaterial({ map: EXITS.material.map }); sc.add(EXITS);
    TRP = K.trace([[HOLEP[0] - 0.02, HOLEP[1], HOLEP[2]], [HOLEP[0] - 0.16, HOLEP[1], HOLEP[2]], [HOLEP[0] - 0.16, UP + 0.1, HOLEP[2]], [HOLEP[0] - 0.16, UP - 0.1, HOLEP[2]], [HOLEP[0] - 0.3, UP - 0.3, HOLEP[2] - 1.0]], { color: '#7affe8', r: 0.03 });
    // water: inside the tub (level animates), bubbles, the tap stream, waterfalls over the rim, the upstairs puddle, the lobby lake
    const waterM = K.paint('#5ab8e0', { rough: 0.05, metal: 0.1, env: 1.6 }); waterM.transparent = true; waterM.opacity = 0.5; waterM.depthWrite = false;
    TUBW = new THREE.Mesh(new THREE.BoxGeometry(TL - 0.24, 1, TW - 0.24), waterM); TUBW.position.set(0, 0, 0); TUB.add(TUBW);
    BUBS = K.group(TUB); for (let k = 0; k < 40; k++) K.sphere(0.05 + hash(k) * 0.07, K.paint('#ffffff', { rough: 0.3 }), -0.6 + hash(k + 1) * 1.8, 0, -0.55 + hash(k + 2) * 1.1, BUBS);
    STREAM = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 1, 8), waterM); TUB.add(STREAM);
    for (const s of [-1, 1]) { const fl = new THREE.Mesh(new THREE.PlaneGeometry(TL * 0.8, 1), waterM); fl.material = waterM; fl.position.set(0, 0, s * (TW / 2 + 0.02)); TUB.add(fl); FALLS.push(fl); }
    UPW = new THREE.Mesh(new THREE.BoxGeometry(10.8, 1, 7.4), waterM); UPW.position.set(0, UP, -0.6); sc.add(UPW);
    LAKE = new THREE.Mesh(new THREE.BoxGeometry(10.9, 1, 7.4), waterM); LAKE.position.set(0, 0, -0.6); sc.add(LAKE);
    for (let k = 0; k < 10; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), waterM); d.scale.y = 2.2; sc.add(d); DRIPS.push(d); }
    for (let k = 0; k < 12; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 4), waterM); sc.add(s); SPLS.push(s); }
    SOUP = K.group(sc); { K.cyl(0.16, 0.1, 0.09, K.paint('#f4f1ea'), 0, 0, 0, SOUP, 18); K.cyl(0.14, 0.14, 0.01, K.paint('#e08a3a'), 0, 0.08, 0, SOUP, 18); } SOUP.position.set(TABLE[0] + 0.2, 0.79, TABLE[2] + 0.3);
    // rowboat + oars, the bucket, the teaspoon, the button jar, Mabel's scarf
    BOAT = K.group(sc); { const wd = K.mat('wood', '#8a5a34'); const h = K.sphere(0.9, wd, 0, 0.25, 0, BOAT, 1.7, 0.4, 0.75); void h; K.rbox(2.6, 0.1, 1.0, 0.05, K.mat('wood', '#6a4028'), 0, 0.5, 0, BOAT); K.rbox(0.3, 0.06, 1.1, 0.02, wd, 0.2, 0.42, 0, BOAT);
      const nm = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.18), S.textMat('S.S. CHIC', { bg: '#8a5a34', fg: '#f2c860', w: 300, h: 60, border: false })); nm.position.set(0.6, 0.38, 0.69); nm.rotation.y = 0.15; BOAT.add(nm);
      for (const s of [-1, 1]) { const o = K.group(BOAT); o.position.set(0.1, 0.55, s * 0.55); K.cyl(0.02, 0.02, 1.4, K.mat('wood', '#c89a5a'), 0, -0.7, 0, o, 6); K.rbox(0.08, 0.35, 0.02, 0.02, K.mat('wood', '#c89a5a'), 0, -0.75, 0, o); OARS.push(o); } }
    BUCKET = K.group(sc); { const tin = K.paint('#a8b0b8', { rough: 0.3, metal: 0.7 }); K.cyl(0.18, 0.14, 0.32, tin, 0, 0, 0, BUCKET, 20); const h = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.01, 6, 20, Math.PI), K.chrome()); h.position.y = 0.32; BUCKET.add(h); K.cyl(0.16, 0.16, 0.01, waterM, 0, 0.22, 0, BUCKET, 20); }
    SPOON = K.group(sc); { K.cyl(0.006, 0.008, 0.16, K.chrome(), 0, 0, 0, SPOON, 6); K.sphere(0.025, K.chrome(), 0, 0.17, 0, SPOON, 1, 0.4, 1.4); }
    JAR = K.group(sc); { K.cyl(0.16, 0.16, 0.3, K.glass({ opacity: 0.35 }), 0, 0, 0, JAR, 20); for (let k = 0; k < 16; k++) { const b = K.cyl(0.05, 0.05, 0.015, K.gold(), (hash(k) - 0.5) * 0.18, 0.03 + hash(k + 1) * 0.22, (hash(k + 2) - 0.5) * 0.18, JAR, 12); b.rotation.set(hash(k + 3) * 3, 0, hash(k + 4) * 3); } K.cyl(0.17, 0.17, 0.05, K.paint('#a8283a'), 0, 0.3, 0, JAR, 20);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.12), S.textMat('200|BUTTONS', { bg: '#f4ead2', fg: '#a8283a', w: 130, h: 60 })); lb.position.set(0, 0.14, 0.165); JAR.add(lb); }
    JAR.position.set(3.0, UP, -2.4);
    // ================= lamps: two sconces/chandeliers (one per floor), a street lamp glow, the window =================
    LAMPS.up = K.lamp(0, UP + 2.9, -0.6, { color: '#ffc880', intensity: 16, distance: 10, glowS: 0.8 });
    LAMPS.dn = K.lamp(-0.8, 3.0, -0.4, { color: '#ffb868', intensity: 16, distance: 10, glowS: 0.9 });
    { const ch = K.group(sc); ch.position.set(-0.8, 3.1, -0.4); const r = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.04, 8, 28), gold); r.rotation.x = Math.PI / 2; ch.add(r); K.cyl(0.015, 0.015, 0.5, gold, 0, 0, 0, ch, 6);
      for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; const fl = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd070').multiplyScalar(2) })); fl.position.set(Math.cos(a) * 0.5, 0.12, Math.sin(a) * 0.5); ch.add(fl); } }
    // ================= cast =================
    MABEL = K.stick({ jacket: '#8a2a6a', dress: '#8a2a6a', hairStyle: 'curly', hair: '#e8c070', glasses: '#c8a040', scarf: '#f2c230', collar: '#f4efe4', gloves: '#f4efe4' }, { key: 'mabel' });
    OLLIE = K.stick({ jacket: '#2a62c8', pants: '#2a4a8a', hat: 'cap', cap: '#d8322a', moustache: '#d8d4cc', hairStyle: 'short', hair: '#d8d4cc', apron: '#3a5a9a', belt: '#5a3a1e', pockets: true }, { key: 'ollie' });
    MAYOR = K.stick({ jacket: '#2a2a40', pants: '#2a2a40', hat: 'tophat', hatColor: '#1a1a22', tie: '#c0392b', moustache: '#5a3a1e', collar: '#ffffff', badge: true }, { key: 'mayor' });
    GUESTS = [{ jacket: '#2a7a4a', dress: '#2a7a4a', hairStyle: 'bun', hair: '#1a1a1a', scarf: '#f08aa8', glasses: true }, { jacket: '#c0632a', pants: '#2a2a30', hairStyle: 'spiky', hair: '#3a2a1e', bowtie: '#2a62c8', vest: '#f2e2c0' }].map((o, k) => K.stick(o, { key: 'g' + k }));
    MOPS = [0, 1, 2].map((k) => K.stick({ jacket: ['#f2c230', '#2a9a8a', '#d8322a'][k], pants: '#2a2a30', hat: ['cap', 'beanie', 'cap'][k], cap: '#2a62c8', hatColor: '#2a62c8', apron: '#f4efe4', bowtie: '#1a1a1a' }, { key: 'mop' + k }));
    MOPS.forEach((m) => { const g = K.group(sc); K.cyl(0.02, 0.02, 1.4, K.mat('wood', '#c89a5a'), 0, 0, 0, g, 6); for (let k = 0; k < 10; k++) { const s = K.cyl(0.015, 0.01, 0.3, K.toon({ color: '#e8e0d0', kind: 'fabric' }), Math.cos(k) * 0.08, -0.25, Math.sin(k) * 0.08, g, 4); s.rotation.set(Math.sin(k) * 0.4, 0, Math.cos(k) * 0.4); } m.userData = { mop: g }; });
    TRUNK = K.animal('elephant', { name: 'trunkle', scale: 0.95 });
    CAT = K.animal('cat', { name: 'cat', scale: 1.0 });
  },

  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const hp = (api, side = 'R') => { const v = new THREE.Vector3(); api.hands[side].getWorldPosition(v); return v; };
    [MABEL, OLLIE, MAYOR, ...GUESTS, ...MOPS].forEach((r) => (r.root.visible = false)); MOPS.forEach((m) => (m.userData.mop.visible = false));
    const FLASH = f >= 112 && f < 203;   // flash-forward to Friday's indoor rain
    // ---------- water levels ----------
    const inner = TH - TF; let lv = f < 293 ? 0 : f < 400 ? 0.32 : f < F.SPILLED ? lerp(0.32, inner + 0.03, sm(400, F.SPILLED, f)) : f < F.POPPED + 6 ? inner + 0.03 : lerp(inner + 0.03, HOLEP[1] - UP - TF + 0.03, sm(F.POPPED + 6, F.NOT, f));
    if (FLASH) lv = inner + 0.03;
    TUBW.visible = lv > 0.01; TUBW.scale.y = Math.max(0.01, lv); TUBW.position.y = TF + lv / 2;
    BUBS.visible = lv > 0.2; BUBS.position.y = TF + lv; BUBS.children.forEach((b, k) => (b.position.y = 0.02 + Math.sin(f * 0.1 + k) * 0.015));
    const tapOn = (f >= 400 && f < 1350) || FLASH; STREAM.visible = tapOn; { const top = TH + 0.45, bot = TF + lv; STREAM.scale.y = Math.max(0.01, top - bot); STREAM.position.set(-TL / 2 + 0.22, (top + bot) / 2, 0); }
    const spill = FLASH || (f >= F.SPILLED && f < F.NOT); FALLS.forEach((fl) => { fl.visible = spill; fl.scale.y = TH; fl.position.y = TH / 2; });
    const upw = FLASH ? 0.12 : f < F.SPILLED ? 0 : f < F.NOT ? 0.12 * sm(F.SPILLED, F.SPILLED + 40, f) : 0.12 * (1 - sm(F.NOT, F.NOT + 60, f)); UPW.visible = upw > 0.005; UPW.scale.y = Math.max(0.001, upw); UPW.position.y = UP + upw / 2;
    const lk = FLASH ? 0.05 : f < 680 ? 0 : f < 1182 ? 0.65 * sm(700, F.LAKE, f) : 0; LAKE.visible = lk > 0.005; LAKE.scale.y = Math.max(0.001, lk); LAKE.position.y = lk / 2;
    // drips through the ceiling: onto the guests (flash-forward), the soup, the piano; the last drip into Mabel's bucket
    const dripOn = FLASH || (f >= F.DRIPPED - 10 && f < F.NOT + 20);
    DRIPS.forEach((d, k) => { const tgt = k < 4 ? [TABLE[0] + 0.2, 0.85, TABLE[2] + 0.3] : k < 7 ? [PIANO[0] + (k - 5) * 0.4, 1.1, PIANO[2]] : [1.6 + (k - 8) * 0.5, 0.8, 0.8];
      const per = 20 + k * 3, ph = ((f + k * 7) % per) / per; d.visible = dripOn; d.position.set(tgt[0], lerp(3.58, tgt[1], ph * ph), tgt[2]);
      if (k >= 7 && f >= 1188) { const u = sm(F.END - 26, F.END, f); d.visible = k === 7 && f >= F.END - 26 && f <= F.END; d.position.set(-2.2, lerp(3.58, 0.5, u * u), 1.0); } });
    SPLS.forEach((s, k) => { const f0 = k < 6 ? F.SOUP : F.END; const a = (f - f0) / 14; s.visible = a > 0 && a < 1; if (!s.visible) return; const ang = k * 1.05;
      const base = k < 6 ? [TABLE[0] + 0.2, 0.88, TABLE[2] + 0.3] : [-2.2, 0.5, 1.0]; s.position.set(base[0] + Math.cos(ang) * a * 0.35, base[1] + Math.sin(Math.PI * a) * 0.3, base[2] + Math.sin(ang) * a * 0.35); });
    // ---------- the buttons: Mabel glues them (hook), polishes; Ollie pops the Jumbo's ----------
    const pop = sm(F.POPPED, F.POPPED + 18, f);
    BTN.visible = !(f >= F.POPPED + 18 && f < 1350 && !FLASH); BTN.position.set(HOLEP[0] + 0.022 + pop * 0.8, HOLEP[1] + Math.sin(Math.PI * pop) * 0.9 - pop * 0.5, HOLEP[2] + pop * 0.6); BTN.rotation.set(pop * 9, Math.PI / 2, pop * 5);
    if (f < 106) BTN.visible = f >= F.GLUED + 6;   // the hook: she glues this one on her word
    BTNS.forEach((b, k) => (b.visible = f >= F.GOLD + k * 10));
    EXITS.visible = f >= F.EXIT - 4 && f < F.TRUNKLE13; EXITS.position.set(HOLEP[0] + 0.03, HOLEP[1] + 0.2, HOLEP[2]); EXITS.rotation.y = Math.PI / 2; EXITS.scale.setScalar(EXITS.visible ? e3((f - F.EXIT + 4) / 8) : 1);
    TRP.show(f >= F.REACHED - 6 && f < F.TRUNKLE13 ? sm(F.GURGLED - 6, F.GURGLED + 20, f) : 0);
    // ---------- Trunkle ----------
    { let x = 2.2, z = -2.6, y = UP, yaw = -0.6, mode = 'stand', expr = 'neutral', look = 0, vis = !FLASH;
      if (f < 293) { mode = f >= 80 ? 'wag' : 'stand'; expr = f >= 80 ? 'shock' : 'happy'; }
      else { x = TUBP[0] + 0.55; z = TUBP[2]; y = UP + TF - 0.1; yaw = Math.PI / 2; mode = f >= F.ASLEEP - 3 && f < F.POPPED + 30 ? 'sleep' : 'sit'; expr = mode === 'sleep' ? 'sleepy' : 'happy'; if (f >= F.TRUNKLE13) { mode = 'sit'; expr = 'happy'; } }
      if (f >= 589 && f < 886) vis = false;   // downstairs scenes
      TRUNK.set(f, { mode, x, y, z, yaw, expr, look }); TRUNK.root.visible = vis; }
    CAT.set(f, { mode: f >= F.SOUP && f < F.SOUP + 20 ? 'jump' : 'sit', x: -4.2, y: 0, z: 0.6, yaw: 0.7, expr: f >= F.SOUP ? 'shock' : 'sleepy' }); CAT.root.visible = (f >= 589 && f < 680) || (f >= 1188 && f < 1350) || FLASH; if (lk > 0.05) CAT.root.visible = false;
    // ---------- Mabel ----------
    { let x = 3.9 - 0.4, z = -2.35, y = UP, yaw = Math.PI + 0.9, seat, k, vis = true;
      if (f < 112) { x = TUBP[0] - TL / 2 + 0.5; z = TUBP[2] + 0.85; yaw = -2.4; k = [[0, 'crouch', { expr: 'smug', R: [0.7, 0.1, 'open'] }], [F.GLUED - 3, 'crouch', { expr: 'grin', R: [0.8, 0.0, 'open'] }], [F.N200, 'crouch', { expr: 'gloat', R: [0.6, 0.3, 'open'] }]]; }
      else if (f < 203) vis = false;
      else if (f < 293) { x = TUBP[0] - TL / 2 + 0.55; z = TUBP[2] + 0.95; yaw = -2.2; k = [[203, 'cheer', { expr: 'gloat', talk: true }], [F.POLISH - 3, 'reach', { expr: 'smug', R: [0.7, 0.05 + 0.08 * Math.sin(f * 0.8), 'open'] }]]; }
      else if (f < 400) { x = 2.6; z = 0.6; yaw = -2.4; k = [[293, 'hips', { expr: 'proud' }]]; }
      else if (f < 680) vis = false;
      else if (f < 759) { x = 3.4; y = 0; z = 1.6; yaw = -2.2; k = [[680, 'point', { expr: 'stern' }], [F.BAND - 3, 'cheer', { expr: 'grin' }]]; }
      else if (f < 886) { const u = sm(759, 880, f); x = lerp(3.2, -2.5, u); y = lk + 0.25; z = 1.0; yaw = Math.PI; seat = 0.25; k = [[759, 'sit', { expr: 'deadpan', R: [0.55, -0.1 + 0.15 * Math.sin(f * 0.3), 'open'], L: [0.55, -0.1 + 0.15 * Math.sin(f * 0.3), 'open'] }], [F.SMOOTH8 - 3, 'sit', { expr: 'gloat', talk: true, R: [0.6, 0.6, 'open'] }], [F.WHAT, 'sit', { expr: 'confused' }]]; }
      else if (f < 1188) { x = 3.0; z = -0.8; yaw = -2.0; k = [[886, 'cross', { expr: 'stern' }], [F.POPPED, 'shock', { expr: 'shock' }], [F.NOT, 'facepalm', { expr: 'pained' }], [F.EXIT, 'shrug', { expr: 'sad' }]]; }
      else { x = -2.2; y = 0; z = 1.25; yaw = 2.6; k = [[1188, 'hold', { expr: 'deadpan', R: [0.4, 0.5, 'open'], L: [0.4, 0.5, 'open'] }], [F.BUCKETW - 3, 'hold', { expr: 'pained', R: [0.45, 0.6, 'open'], L: [0.45, 0.6, 'open'] }]]; }
      if (vis && k) MABEL.set(T.act(f, k, { seed: 3, blink: blink(3), phase: (f / 30) % 1 }), { x, y, z, yaw, seat }); MABEL.root.visible = vis; }
    BOAT.visible = f >= 759 && f < 886; if (BOAT.visible) { const u = sm(759, 880, f); BOAT.position.set(lerp(3.2, -2.5, u) + 0.2, lk - 0.15 + Math.sin(f * 0.15) * 0.03, 1.0); BOAT.rotation.y = Math.PI; OARS.forEach((o, k) => (o.rotation.set((k ? -1 : 1) * 0.6, 0, Math.sin(f * 0.3) * 0.5))); }
    BUCKET.visible = f >= 1188; BUCKET.position.set(-2.2, 0.38, 1.0);
    // ---------- downstairs people: dinner guests, the mayor (soup), the mop man, the mop band ----------
    const dn = (f >= 112 && f < 203) || (f >= 589 && f < 886);
    if (dn) { MAYOR.set(T.act(f, [[0, 'sit', { expr: 'smile', R: [0.4, 0.3, 'open'] }], [F.SOUP - 2, 'sit', { expr: 'shock', R: [0.6, 0.6, 'open'] }], [F.PIANO, 'sit', { expr: 'pained' }], [FLASH ? 140 : 9999, 'sit', { expr: 'shock' }]], { seed: 21, blink: blink(21) }), { x: TABLE[0] + Math.cos(0.5) * 1.0, y: lk > 0.3 ? lk : 0, z: TABLE[2] + Math.sin(0.5) * 1.0, yaw: -0.5 - Math.PI / 2 - 1.1, seat: 0.46 }); MAYOR.root.visible = f < 759 || lk < 0.3;
      GUESTS.forEach((g, k) => { const a = k ? 4.2 : 2.6; g.set(T.act(f, [[0, 'sit', { expr: 'smile' }], [FLASH ? 150 + k * 6 : F.SOUP + k * 4, 'sit', { expr: 'shock', R: [0.5, 0.7, 'open'], L: [0.5, 0.7, 'open'] }], [F.HIRED, 'sit', { expr: 'confused' }]], { seed: 30 + k, blink: blink(30 + k) }), { x: TABLE[0] + Math.cos(a) * 1.0, y: 0, z: TABLE[2] + Math.sin(a) * 1.0, yaw: -a - Math.PI / 2 + Math.PI, seat: 0.46 }); g.root.visible = lk < 0.3; }); }
    MOPS.forEach((m, k) => { const on = (k === 0 && f >= F.MOPMAN - 6 && f < 759) || (k > 0 && f >= F.BAND - 6 && f < 759); m.root.visible = on; m.userData.mop.visible = on; if (!on) return;
      const x = 0.6 + k * 1.1 + Math.sin(f * 0.12 + k) * 0.4, z = 1.4 - k * 0.3; m.set(T.act(f, [[0, k === 0 ? 'push' : 'march', { expr: k ? 'grin' : 'deadpan', R: [0.45, 0.25, 'open'], L: [0.35, 0.3, 'open'] }]], { seed: 40 + k, blink: blink(40 + k), phase: (f / 30 * 1.6 + k * 0.3) % 1 }), { x, y: 0, z, yaw: Math.sin(f * 0.1 + k) * 0.8 });
      const v = hp(m); m.userData.mop.position.set(v.x + 0.1, v.y + 0.25, v.z); m.userData.mop.rotation.set(0, 0, 0.5 + Math.sin(f * 0.25 + k) * 0.3); });
    // ---------- Ollie the plumber + the teaspoon ----------
    SPOON.visible = false;
    if (f >= 886 && f < 1188) { const W = K.walkPath(f, 886, [[4.2, 1.2], [1.6, 0.6], [TUBP[0] - TL / 2 + 0.6, TUBP[2] + 1.0]], 1.3);
      OLLIE.set(T.act(f, [[886, 'walk', { expr: 'deadpan', R: [0.4, 0.4, 'open'] }], [F.POPPED - 4, 'reach', { expr: 'deadpan', R: [0.75, 0.05, 'open'] }], [F.POPPED, 'reach', { expr: 'deadpan', R: [0.8, -0.1, 'open'] }], [F.NOT, 'point', { expr: 'smile' }], [F.EXIT, 'show', { expr: 'smile', R: [0.8, -0.1, 'open'] }]], { seed: 9, blink: blink(9), phase: (f / 30 * 1.6) % 1 }),
        { x: W.x + 1.8 * sm(F.NOT, F.NOT + 20, f), y: UP, z: W.z + 0.6 * sm(F.NOT, F.NOT + 20, f), yaw: W.moving ? W.yaw : -2.5 }); OLLIE.root.visible = true; SPOON.visible = f < F.NOT; const v = hp(OLLIE); SPOON.position.set(v.x, v.y, v.z); SPOON.rotation.set(0, 0, -1.2); }
    JAR.visible = f < 400;
    if (f >= F.POPPED && f < F.POPPED + 8) K.sparks(f, F.POPPED, F.POPPED + 8, [HOLEP[0] + 0.05, HOLEP[1], HOLEP[2]], { rate: 10, speed: 1.4 });
    if (spill) K.steam(f, [TUBP[0], UP + 0.4, TUBP[2] + TW / 2 + 0.1], { rate: 6, size: 0.35, rise: 0.2, color: '#d8f0ff', seed: 3, alpha: 0.4 });
    if (f >= F.GURGLED - 6 && f < F.NOT + 10) K.steam(f, [HOLEP[0] + 0.15, HOLEP[1] + 0.02, HOLEP[2]], { rate: 8, size: 0.12, rise: 0.05, color: '#ffffff', seed: 8, alpha: 0.6 });

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P2 = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y - 0.3, p.z], [p.x, p.y + h, p.z]]; };
    const PT = () => { const p = TRUNK.root.position; return [[p.x - 1.0, p.y - 0.2, p.z - 0.7], [p.x + 1.0, p.y + 1.9, p.z + 0.7]]; };
    const TUBB = [[TUBP[0] - TL / 2, UP, TUBP[2]], [TUBP[0] + TL / 2, UP + 1.6, TUBP[2]]];
    const HOUSE = [[-5.8, -0.2, 3.2], [5.8, UP + 3.9, 3.2]];
    if (sh(0, 56)) {               // 1. hook: Mabel glues a gold button on the overflow hole, Trunkle watches (full upstairs, push)
      cam = K.fit([...P2(MABEL, 1.4), ...TUBB, ...PT()], { yaw: lerp(78, 84, u), pitch: 12, fov: 40 * K.push(u, 0.06), margin: 1.15, maxDist: 7 });
    } else if (sh(56, 112)) {      // 2. glide: 200 buttons — the jar, the other tubs already done (wide, rise)
      cam = K.fit([...P2(MABEL, 1.4), [-3.9, UP, -3.2], [3.9, UP + 1.0, -3.2], [3.0, UP, -2.4], ...PT()], { yaw: lerp(96, 88, e3(u)), pitch: lerp(10, 16, e3(u)), fov: 44, margin: 1.05, maxDist: 9 });
    } else if (sh(112, 160)) {     // 3. MIST: by Friday — the whole hotel cut open, raining on dinner (wide dollhouse)
      cam = K.fit(HOUSE, { yaw: lerp(92, 86, u), pitch: 6, fov: 44, margin: 1.0, maxDist: 14 });
    } else if (sh(160, 203)) {     // 4. drips on the dinner guests (full downstairs)
      cam = K.fit([...P2(MAYOR, 1.4), ...P2(GUESTS[0], 1.4), [TABLE[0], 3.5, TABLE[2]]], { yaw: lerp(66, 74, u), pitch: 8, fov: 40, margin: 1.1, maxDist: 6 });
    } else if (sh(203, 250)) {     // 5. MIST back: "Smooth is chic!" (medium on Mabel at the tub)
      cam = K.fit([...P2(MABEL), [HOLEP[0], HOLEP[1], HOLEP[2]]], { yaw: lerp(50, 58, u), pitch: 6, fov: 38 * K.push(u, 0.08), margin: 1.25, maxDist: 4 }); dof = { focus: 2.6, cinf: 10 };
    } else if (sh(250, 293)) {     // 6. insert: polishing the button with her scarf
      cam = { pos: [HOLEP[0] + 0.95, HOLEP[1] + 0.3, HOLEP[2] + 0.15], look: [HOLEP[0], HOLEP[1], HOLEP[2]], fov: 42 }; dof = { focus: 1.0, cinf: 16 };
    } else if (sh(293, 345)) {     // 7. Trunkle in the Jumbo, bubbles (full, push)
      cam = K.fit([...PT(), ...TUBB], { yaw: lerp(78, 86, u), pitch: 16, fov: 40 * K.push(u, 0.06), margin: 1.12, maxDist: 6 });
    } else if (sh(345, 400)) {     // 8. a bath that never ends — Trunkle sighs happily, Mabel proud (wide upstairs)
      cam = K.fit([...PT(), ...P2(MABEL), [-4.6, UP, -3.4]], { yaw: lerp(104, 96, u), pitch: 10, fov: 44, margin: 1.06, maxDist: 8 });
    } else if (sh(400, 473)) {     // 9. Monday night: asleep, the tap running (low by the tap, push)
      cam = K.fit([...PT(), [TUBP[0] - TL / 2, UP + 1.5, TUBP[2]]], { yaw: lerp(140, 132, u), pitch: 8, fov: 40 * K.push(u, 0.08), margin: 1.15, maxDist: 5 });
    } else if (sh(473, 528)) {     // 10. insert: the water climbs past the gold button
      cam = { pos: [HOLEP[0] + 0.95, HOLEP[1] + 0.3, HOLEP[2] + 0.15], look: [HOLEP[0], HOLEP[1], HOLEP[2]], fov: 42 }; dof = { focus: 1.5, cinf: 14 };
    } else if (sh(528, 589)) {     // 11. it spills over like boiling pasta (full, shake on the spill)
      cam = ofs(K.fit([...TUBB, ...PT(), [TUBP[0], UP, TUBP[2] + 2]], { yaw: lerp(70, 80, u), pitch: 14, fov: 42 * K.punch(f, F.SPILLED, 0.12, 6), margin: 1.08, maxDist: 6 }), shk(F.SPILLED, 0.02));
    } else if (sh(589, 640)) {     // 12. downstairs: drip, drip — into the mayor's soup (full on the table)
      cam = K.fit([...P2(MAYOR, 1.4), [TABLE[0] + 0.2, 0.8, TABLE[2] + 0.3], [TABLE[0], 3.6, TABLE[2]], ...P2(GUESTS[1], 1.4)], { yaw: lerp(60, 68, u), pitch: 8, fov: 40, margin: 1.1, maxDist: 6 });
    } else if (sh(640, 680)) {     // 13. then onto the piano (glide to the piano)
      cam = K.fit([[PIANO[0] - 1, 0, PIANO[2]], [PIANO[0] + 1, 1.8, PIANO[2]], [PIANO[0], 3.6, PIANO[2]], ...P2(MAYOR, 1.4)], { yaw: lerp(80, 96, e3(u)), pitch: 10, fov: 42, margin: 1.08, maxDist: 7 });
    } else if (sh(680, 718)) {     // 14. a mop man (full)
      cam = K.fit([...P2(MOPS[0]), ...P2(MABEL)], { yaw: lerp(70, 64, u), pitch: 8, fov: 40, margin: 1.15, maxDist: 6 });
    } else if (sh(718, 759)) {     // 15. a whole mop band (wide downstairs)
      cam = K.fit([...P2(MOPS[0]), ...P2(MOPS[2]), ...P2(MABEL), [-4, 0, -3], [4, 3.4, -3]], { yaw: lerp(96, 88, u), pitch: 8, fov: 44, margin: 1.04, maxDist: 10 });
    } else if (sh(759, 836)) {     // 16. the lobby is a lake: Mabel rows through it (track, low over the water)
      const p = BOAT.position; cam = K.fit([[p.x - 1.4, p.y, p.z], [p.x + 1.4, p.y + 2.2, p.z], [TABLE[0], 0.8, TABLE[2]]], { yaw: lerp(110, 96, u), pitch: 6, fov: 42, margin: 1.1, maxDist: 7 });
    } else if (sh(836, 886)) {     // 17. what was that little hole even for? (insert, the gold button over the hole)
      cam = { pos: [HOLEP[0] + 0.95, HOLEP[1] + 0.3, HOLEP[2] + 0.15], look: [HOLEP[0], HOLEP[1], HOLEP[2]], fov: 40 * K.push(sm(836, 886, f), 0.12) }; dof = { focus: 1.2, cinf: 16 };
    } else if (sh(886, 935)) {     // 18. old Ollie walks up with a teaspoon (wide upstairs, follow)
      cam = K.fit([...P2(OLLIE), ...TUBB, ...PT()], { yaw: lerp(64, 72, u), pitch: 12, fov: 42, margin: 1.06, maxDist: 8 });
    } else if (sh(935, 985)) {     // 19. pop! the button flies (medium, punch + shake)
      cam = ofs(K.fit([...P2(OLLIE), [HOLEP[0], HOLEP[1], HOLEP[2]], ...P2(MABEL)], { yaw: lerp(56, 50, u), pitch: 10, fov: 40 * K.punch(f, F.POPPED, 0.16, 6), margin: 1.15, maxDist: 5 }), shk(F.POPPED, 0.03));
    } else if (sh(985, 1044)) {    // 20. the water reaches the hole and gurgles away (insert, swirl)
      cam = { pos: [HOLEP[0] + 0.95, HOLEP[1] + 0.3, HOLEP[2] + 0.15], look: [HOLEP[0], HOLEP[1], HOLEP[2]], fov: 42 }; dof = { focus: 1.5, cinf: 14 };
    } else if (sh(1044, 1084)) {   // 21. not one drop spilled (full, Trunkle still asleep, Mabel shocked)
      cam = K.fit([...TUBB, ...PT(), ...P2(OLLIE), ...P2(MABEL)], { yaw: lerp(84, 90, u), pitch: 12, fov: 44, margin: 1.05, maxDist: 8 });
    } else if (sh(1084, 1140)) {   // 22. x-ray: the tub's emergency exit — the glowing pipe (cutaway, EXIT sign)
      cam = { pos: [HOLEP[0] - 0.6, UP + 1.2, HOLEP[2] + 3.0], look: [HOLEP[0] + 0.2, UP + 0.1, HOLEP[2] - 0.3], fov: 44 }; dof = { focus: 3.2, cinf: 8 };
    } else if (sh(1140, 1188)) {   // 23. too much water? out it goes (wide dollhouse: both floors dry-ish)
      cam = K.fit(HOUSE, { yaw: lerp(80, 88, u), pitch: 8, fov: 44, margin: 1.0, maxDist: 14 });
    } else if (sh(1188, 1268)) {   // 24. Trunkle's bath that never ends (full, push)
      cam = K.fit([...PT(), ...TUBB], { yaw: lerp(92, 84, u), pitch: 14, fov: 40 * K.push(u, 0.06), margin: 1.12, maxDist: 6 });
    } else {                       // 25. Mabel and her bucket: the last drip — ends on the plop (punch + shake)
      cam = ofs(K.fit([...P2(MABEL), [-2.2, 3.6, 1.0]], { yaw: lerp(66, 74, u), pitch: 8, fov: 40 * K.punch(f, F.END, 0.14, 6), margin: 1.15, maxDist: 5 }), shk(F.END, 0.04));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- graphics ----------
    K.mist(f, 106, 12); K.mist(f, 197, 12); K.mist(f, 394, 12);
    K.badge(f, F.N200, '200 HOLES COVERED', { sx: 0.42, sy: 0.16 }, { icon: 'coin', f1: 112 });
    K.badge(f, F.FRIDAY1, 'FRIDAY', { sx: 0.42, sy: 0.16 }, { icon: 'clock', f1: 203 });
    K.badge(f, F.SPILLED, 'SPILL!', { sx: 0.42, sy: 0.16 }, { style: 'stamp', icon: 'drop', f1: 589 });
    K.badge(f, F.LAKE, 'LOBBY: LAKE', { sx: 0.42, sy: 0.16 }, { icon: 'drop', f1: 836 });
    K.badge(f, F.NOT, '0 DROPS SPILLED', { sx: 0.42, sy: 0.16 }, { icon: 'check', f1: 1084 });
    K.badge(f, F.EXIT, 'EMERGENCY EXIT', { sx: 0.42, sy: 0.24 }, { style: 'stamp', icon: 'check', f1: 1188 });
    const th = () => { const p = TRUNK.root.position; return [p.x, p.y + 2.0, p.z]; };
    K.emote(f, 80, 'q', th, { dur: 26 }); K.emote(f, F.NEVER3, 'heart', th, { dur: 26 }); K.emote(f, F.ASLEEP, 'zzz', th, { dur: 60 });
    K.emote(f, F.SOUP, 'bang', MAYOR, { dur: 24 }); K.emote(f, F.WHAT, 'q', MABEL, { dur: 30 }); K.emote(f, F.POPPED + 2, 'qbang', MABEL, { dur: 26 });
    K.emote(f, F.NEVER13, 'heart', th, { dur: 30 });
    // ---------- light: warm lamp-lit hotel at night ----------
    LAMPS.up.base = 16; LAMPS.dn.base = 16;
    const Lt = K.light('interior', { az: 160, el: 40, hemi: 0.7, sunI: 1.4, sun: '#ffd6a8', exposure: 1.4, sat: 0.85, bloom: 0.6, vig: 0.38, ink: 0.55, cardTint: '#fff0e0', fog: '#141018', fogNear: 14, fogFar: 45, skyTop: '#0a1028', skyHor: '#2a3460' });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
