// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Dollar Bills Are Secretly T-Shirts" — invented story, engine 9: The Ladder (SCRIPTS.md §000), second person.
// Grandma's one rule — "Into the suds!" — washes every money you invent: chocolate coins (hot chocolate pants), stone money
// (the washer bangs like a drum and walks out the back door, Grandma chases it in fuzzy slippers), paper (oatmeal again).
// Then Grandma's old T-shirt comes out fine: a napkin turns to snow, a T-shirt doesn't. You weave your money from cotton.
// Tater the pig eats money with a spoon and ends up chewing the dollar since Tuesday.
// Real why: dollar bills are not wood-pulp paper but a cotton/linen weave, so they survive the washing machine.
import { TOTAL, LINES, wf } from './cottoncash_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, GRAN, YOU, TATER, WASH = {}, GLOP, PILE, SPOON, PANTS, STONE, SHIRT, BIG, XR = {}, FLAKES = [], BILLS = [], CHOC = [], ROADP = {}, MOON;
const WP = [0, 0, -3.15];          // washer home spot (against the back wall)
const DOOR = [3.3, -4.1];          // back door (x, wall z)
const PILEP = [-1.7, -0.6];        // oatmeal pile on the floor (Tater's dinner)
const H = (x, z) => (TER ? TER.h(x, z) : 0);

// the washer's walk: home -> along the wall to the back door -> out into the night -> down the road
const washPos = (f) => {
  const a = F.BANGS, b = F.DOOR6 + 10;
  if (f < a) return [WP[0], 0, WP[2], 0];
  const u = sm(a, b, f);
  if (f < b) { const x = lerp(WP[0], DOOR[0], sm(0, 0.65, u)), z = lerp(WP[2], DOOR[1] - 1.2, sm(0.6, 1, u)); return [x, 0, z, 0]; }
  if (f < 584) return [DOOR[0], 0, DOOR[1] - 1.2 - (f - b) * 0.05, 0];
  if (f < 670) { const z = -9 - (f - 584) * 0.075; return [DOOR[0] + Math.sin(f * 0.3) * 0.15, H(DOOR[0], z), z, 0]; }
  return [WP[0], 0, WP[2], 0];
};

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { WASHED: W(0, 'washed'), TWO: W(0, 'two'), OAT: W(0, 'oatmeal'), TATER: W(1, 'tater'), EATING: W(1, 'eating'), SPOON: W(1, 'spoon'),
      RULE: W(2, 'rule'), SUDS1: W(2, 'suds'), POCKETS: W(2, 'pockets'), CHOC: W(3, 'chocolate'), COIN: W(3, 'coin'), PERF: W(3, 'perfect'),
      SUDS2: W(4, 'suds'), PANTS: W(4, 'pants'), STONE: W(5, 'stone'), MUCH: W(5, 'much'), BANGS: W(6, 'bangs'), DRUM: W(6, 'drum'), WALKS: W(6, 'walks'), DOOR6: W(6, 'door'),
      CHASES: W(7, 'chases'), SLIPPERS: W(7, 'slippers'), PRINT: W(8, 'print'), DOLLAR8: W(8, 'dollar'), WASH9: W(9, 'wash'), OAT9: W(9, 'oatmeal'),
      WEIRD: W(10, 'weird'), SHIRT10: W(10, 'tshirt'), FINE: W(10, 'fine'), NAPKIN: W(11, 'napkin'), SNOW: W(11, 'snow'), CLEAN11: W(11, 'clean'),
      WEAVE: W(12, 'weave'), COTTON: W(12, 'cotton'), TINY: W(12, 'tiny'), SUDS3: W(13, 'suds'), CLEANER: W(13, 'cleaner'), YOU13: W(13, 'you'),
      CONGRATS: W(14, 'congratulations'), BILL: W(14, 'bill'), TATER2: W(15, 'tater'), CHEWING: W(15, 'chewing'), TUESDAY: W(15, 'tuesday') };
    // ================= the dollar texture (invented note, no real portrait) =================
    const billTex = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 216; const g = c.getContext('2d');
      g.fillStyle = '#d8e4c4'; g.fillRect(0, 0, 512, 216); g.strokeStyle = '#2f5a3a'; g.lineWidth = 10; g.strokeRect(10, 10, 492, 196); g.lineWidth = 2; g.strokeRect(22, 22, 468, 172);
      for (let k = 0; k < 40; k++) { g.strokeStyle = 'rgba(47,90,58,0.18)'; g.beginPath(); g.arc(256, 108, 30 + k * 3, 0, Math.PI * 2); g.stroke(); }
      g.fillStyle = '#eef2e2'; g.beginPath(); g.ellipse(256, 108, 62, 74, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#2f5a3a'; g.lineWidth = 5; g.stroke();
      g.fillStyle = '#2f5a3a'; g.font = 'bold 84px Arial Black, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', 256, 112);
      g.font = 'bold 40px Arial'; for (const [x, y] of [[50, 48], [462, 48], [50, 172], [462, 172]]) g.fillText('1', x, y);
      g.font = 'bold 30px Arial'; g.fillText('ONE DOLLAR', 120, 108); g.fillText('ONE DOLLAR', 392, 108); g.font = 'bold 16px Arial'; g.fillText("GRANDMA'S RESERVE NOTE", 256, 196);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const billMat = new THREE.MeshStandardMaterial({ map: billTex, roughness: 0.75, side: THREE.DoubleSide });
    const mkBill = (parent, s = 1) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.62 * s, 0.26 * s, 6, 2), billMat); m.castShadow = true; (parent || sc).add(m); return m; };
    // ================= Grandma's laundry room (night): checkered floor, wallpaper, wainscot, back door, window =================
    const G = K.group();
    const floorT = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#b8443a' : '#efe4cc'; g.fillRect(x * 32, y * 32, 32, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); return t; })();
    K.slab(-5, 5, -0.1, 0.012, -4.1, 6, K.toon({ color: '#ffffff', map: floorT, kind: 'grime', amt: 0.2 }), G, false);
    const paperT = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#e8c87a'; g.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 32) { g.fillStyle = '#d4a85a'; g.fillRect(x, 0, 10, 256); } for (let y = 16; y < 256; y += 64) for (let x = 16; x < 256; x += 64) { g.fillStyle = '#b8503a'; g.beginPath(); g.arc(x + (y % 128 ? 16 : 0), y, 7, 0, 7); g.fill(); g.fillStyle = '#5a8a4a'; g.fillRect(x + (y % 128 ? 16 : 0) - 2, y + 6, 4, 10); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 2); return t; })();
    const wallp = K.toon({ color: '#ffffff', map: paperT, kind: 'plaster', amt: 0.15 }), wain = K.mat('wood', '#6a3a22', { detail: 0.5 }), trim = K.paint('#f4efe4', { rough: 0.5 });
    // back wall with a door hole (x 2.7..3.9) and a window (x -3.6..-2.0)
    K.slab(-5, -3.6, 0, 3.6, -4.3, -4.1, wallp, G); K.slab(-2.0, 2.7, 0, 3.6, -4.3, -4.1, wallp, G); K.slab(3.9, 5, 0, 3.6, -4.3, -4.1, wallp, G);
    K.slab(-3.6, -2.0, 0, 1.2, -4.3, -4.1, wallp, G); K.slab(-3.6, -2.0, 2.6, 3.6, -4.3, -4.1, wallp, G); K.slab(2.7, 3.9, 2.3, 3.6, -4.3, -4.1, wallp, G);
    for (const [a, b, c, d] of [[-3.7, -3.55, 1.15, 2.65], [-2.05, -1.9, 1.15, 2.65], [-3.7, -1.9, 1.1, 1.22], [-3.7, -1.9, 2.58, 2.7], [-2.85, -2.75, 1.2, 2.6], [2.6, 2.72, 0, 2.38], [3.88, 4.0, 0, 2.38], [2.6, 4.0, 2.28, 2.4]]) K.slab(a, b, c, d, -4.15, -4.0, trim, G);
    const nightTex = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#0c1634'); gr.addColorStop(1, '#30407a'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.fillStyle = '#fff6cc'; for (let k = 0; k < 30; k++) g.fillRect(hash(k) * 128, hash(k + 9) * 90, 1.5, 1.5); g.beginPath(); g.arc(92, 30, 12, 0, 7); g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), new THREE.MeshBasicMaterial({ map: nightTex })); w.position.set(-2.8, 1.9, -4.32); w.userData.ndSkip = true; G.add(w); }
    // curtains + plant on the sill
    for (const x of [-3.85, -1.75]) K.rbox(0.35, 1.7, 0.08, 0.04, K.toon({ color: '#c0392b', kind: 'fabric', amt: 0.3 }), x, 1.95, -4.0, G);
    K.slab(-3.9, -1.7, 1.12, 1.18, -4.1, -3.85, trim, G); K.cyl(0.1, 0.08, 0.16, K.paint('#c86a3a'), -2.4, 1.18, -3.95, G, 12); K.sphere(0.14, K.toon({ color: '#3f8a3a', kind: 'fabric' }), -2.4, 1.42, -3.95, G);
    K.slab(-5.2, -5, 0, 3.6, -4.3, 6, wallp, G); K.slab(5, 5.2, 0, 3.6, -4.3, 6, wallp, G);
    for (const [a, b, c, d] of [[-5, -3.6, -4.1, -4.0], [-2.0, 2.6, -4.1, -4.0], [4.0, 5, -4.1, -4.0]]) { K.slab(a, b, 0, 0.9, c, d, wain, G); K.slab(a, b, 0.9, 0.96, c - 0.02, d + 0.02, trim, G); }
    for (const x of [-4.98, 4.9]) { K.slab(x, x + 0.08, 0, 0.9, -4.1, 6, wain, G); K.slab(x - 0.01, x + 0.09, 0.9, 0.96, -4.1, 6, trim, G); }
    K.slab(-5.2, 5.2, 3.6, 3.75, -4.3, 6, K.mat('wood', '#3a2418'), G, false);
    for (let x = -4.5; x <= 4.5; x += 1.5) K.slab(x - 0.08, x + 0.08, 3.4, 3.6, -4.1, 6, K.mat('wood', '#2a1a10'), G, false);
    // the back door, swung open to the night
    { const d = K.group(G); d.position.set(3.9, 0, -4.05); d.rotation.y = -1.9; K.rbox(1.15, 2.25, 0.06, 0.02, K.paint('#2a6a5a', { rough: 0.5 }), -0.58, 1.13, 0, d); for (const [y, h] of [[0.6, 0.8], [1.6, 0.8]]) K.rbox(0.85, h, 0.02, 0.01, K.paint('#235a4a'), -0.58, y, 0.04, d); K.sphere(0.04, K.gold(), -1.0, 1.05, 0.06, d); }
    { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.3), new THREE.MeshBasicMaterial({ color: '#0a1028' })); w.position.set(3.3, 1.15, -6.5); w.userData.ndSkip = true; void w; }
    // signs + framed pictures + calendar (TUESDAY) + clock
    const hang = (t, w, h, x, y, z, ry, o) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), S.textMat(t, o)); p.position.set(x, y, z); p.rotation.y = ry; G.add(p); return p; };
    hang('WASH DAY|IS EVERY DAY', 1.3, 0.62, 1.2, 2.55, -4.08, 0, { bg: '#f4ead2', fg: '#7a1e2a', w: 300, h: 140 });
    hang('CHECK|POCKETS?|NAH', 0.7, 0.62, -0.95, 2.6, -4.08, 0, { bg: '#2a4a6a', fg: '#ffffff', w: 160, h: 140 });
    K.rbox(0.9, 1.05, 0.05, 0.02, K.gold({ rough: 0.4 }), -4.92, 2.3, 1.2, G).rotation.y = Math.PI / 2; hang('DECEMBER|TUESDAY', 0.78, 0.9, -4.88, 2.3, 1.2, Math.PI / 2, { bg: '#fdf6e4', fg: '#c0392b', w: 200, h: 230 });
    for (const [z, c] of [[-1.6, '#6a8aa8'], [3.4, '#a87a5a']]) { K.rbox(0.06, 0.8, 0.65, 0.02, K.gold({ rough: 0.4 }), -4.94, 2.2, z, G); hang(z < 0 ? 'GRANDPA|& PIG' : 'HOME|SWEET HOME', 0.52, 0.66, -4.89, 2.2, z, Math.PI / 2, { bg: c, fg: '#fbf6ea', w: 140, h: 180 }); }
    { const c = K.cyl(0.32, 0.32, 0.05, K.paint('#f4efe4'), 0, 0, 0, G, 32); c.rotation.z = Math.PI / 2; c.position.set(4.9, 2.7, 0.6); const r = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.035, 8, 32), K.paint('#c0392b')); r.rotation.y = Math.PI / 2; r.position.set(4.88, 2.7, 0.6); G.add(r); }
    hang('SOAP|$1', 0.6, 0.45, 4.88, 1.7, -2.2, -Math.PI / 2, { bg: '#f2c230', fg: '#2a1a12', w: 140, h: 100 });
    // shelves of detergent boxes + bottles, a sink, pipes, ironing board, baskets, mop, rug, radiator
    for (const y of [1.55, 2.15]) { K.slab(-2.0, -0.95, y - 0.05, y, -4.08, -3.75, K.mat('wood', '#7a4a2a'), G);
      for (let k = 0; k < 4; k++) { const col = ['#f08a24', '#2a8ac8', '#e84a6a', '#5aaa42'][(k + (y > 2 ? 1 : 0)) % 4]; K.rbox(0.2, 0.32, 0.16, 0.02, K.paint(col, { rough: 0.5 }), -1.85 + k * 0.26, y + 0.16, -3.9, G); hang('SUDZ', 0.17, 0.1, -1.85 + k * 0.26, y + 0.2, -3.81, 0, { bg: col, fg: '#ffffff', w: 80, h: 48, border: false }); } }
    K.rbox(1.0, 0.8, 0.6, 0.04, K.paint('#e8e2d4', { rough: 0.3 }), 2.0, 0.4, -3.75, G); K.rbox(0.9, 0.08, 0.5, 0.03, K.paint('#c8c4bc', { rough: 0.2 }), 2.0, 0.82, -3.75, G);
    { const tp = K.cyl(0.025, 0.025, 0.35, K.chrome(), 2.0, 0.82, -3.95, G, 10); void tp; const sp = K.cyl(0.02, 0.02, 0.2, K.chrome(), 2.0, 1.12, -3.86, G, 8); sp.rotation.x = Math.PI / 2; }
    for (const x of [-4.6, -4.4]) K.cyl(0.04, 0.04, 3.5, K.chrome(), x, 0, -3.98, G, 10);
    for (const y of [3.0, 3.25]) { const p = K.cyl(0.035, 0.035, 9.6, K.paint('#8a6a4a', { metal: 0.6, rough: 0.35 }), 0, 0, 0, G, 8); p.rotation.z = Math.PI / 2; p.position.set(0, y, -3.98); }
    { const ib = K.group(G); ib.position.set(4.0, 0, 1.6); ib.rotation.y = -1.2; K.rbox(1.4, 0.05, 0.38, 0.12, K.toon({ color: '#5a8ad8', kind: 'fabric' }), 0, 0.9, 0, ib); for (const s of [-1, 1]) { const l = K.cyl(0.02, 0.02, 1.2, K.chrome(), 0, 0, 0, ib, 6); l.rotation.z = s * 0.5; l.position.set(s * 0.25, 0.45, 0); }
      K.rbox(0.2, 0.12, 0.1, 0.04, K.paint('#d8d8dc', { metal: 0.6 }), 0.4, 0.98, 0, ib); }
    const wick = K.mat('wood', '#c89a5a', { detail: 0.15 });
    for (const [x, z] of [[-3.6, -2.8], [4.2, -2.6]]) { K.cyl(0.38, 0.32, 0.45, wick, x, 0, z, G, 18); for (let k = 0; k < 4; k++) K.sphere(0.16, K.toon({ color: ['#f4efe4', '#5a8ad8', '#e84a6a', '#f2c230'][k], kind: 'fabric' }), x - 0.15 + (k % 2) * 0.3, 0.48, z - 0.12 + (k > 1 ? 0.24 : 0), G, 1, 0.6, 1); }
    K.cyl(0.25, 0.2, 0.35, K.paint('#a8a8ac', { metal: 0.7, rough: 0.3 }), -4.4, 0, 0.0, G, 16); { const m = K.cyl(0.02, 0.02, 1.5, K.mat('wood', '#c89a5a'), -4.5, 0.2, -0.2, G, 6); m.rotation.z = 0.2; K.sphere(0.14, K.toon({ color: '#e8e2d4', kind: 'fabric' }), -4.35, 0.25, -0.2, G, 1, 1.4, 1); }
    K.cyl(0.95, 0.95, 0.03, K.toon({ color: '#8a2a2e', kind: 'fabric', amt: 0.3 }), 0.6, 0, 2.4, G, 40); K.cyl(0.75, 0.75, 0.035, K.toon({ color: '#e8b04a', kind: 'fabric' }), 0.6, 0, 2.4, G, 40); K.cyl(0.55, 0.55, 0.04, K.toon({ color: '#7a3a2a', kind: 'fabric' }), 0.6, 0, 2.4, G, 40);
    for (let k = 0; k < 6; k++) K.rbox(0.08, 0.7, 0.14, 0.03, K.paint('#d8d4cc', { metal: 0.4 }), 4.85, 0.38, 3.2 + k * 0.14, G);
    // the dryer beside the washer
    K.rbox(0.95, 1.0, 0.85, 0.06, K.paint('#efe8d8', { rough: 0.25 }), -1.15, 0.5, -3.55, G); { const r = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.04, 10, 32), K.chrome()); r.position.set(-1.15, 0.5, -3.1); G.add(r); const gl = new THREE.Mesh(new THREE.CircleGeometry(0.27, 28), K.paint('#3a4048', { rough: 0.05, metal: 0.3 })); gl.position.set(-1.15, 0.5, -3.11); G.add(gl); }
    hang('DRYER', 0.5, 0.14, -1.15, 0.92, -3.12, 0, { bg: '#2a4a6a', fg: '#ffffff', w: 150, h: 42, border: false });
    // clothesline across the room: socks, shirts, and bills drying on pins
    { const ln = K.cyl(0.008, 0.008, 9.6, K.paint('#f4efe4'), 0, 0, 0, G, 6); ln.rotation.z = Math.PI / 2; ln.position.set(0, 2.85, -1.2); }
    for (let k = 0; k < 9; k++) { const x = -4.2 + k * 0.95; if (k === 4) continue; if (k % 3 === 0) { K.rbox(0.18, 0.4, 0.02, 0.02, K.toon({ color: ['#c0392b', '#2a62c8', '#5aaa42'][k % 3 === 0 ? (k / 3) % 3 : 0], kind: 'fabric' }), x, 2.62, -1.2, G); }
      else if (k % 3 === 1) { const b = mkBill(G, 1.0); b.position.set(x, 2.7, -1.2); b.rotation.z = (hash(k) - 0.5) * 0.15; } else { K.rbox(0.5, 0.45, 0.02, 0.05, K.toon({ color: '#f2c230', kind: 'fabric' }), x, 2.6, -1.2, G); }
      K.rbox(0.03, 0.08, 0.03, 0.01, K.mat('wood', '#c89a5a'), x, 2.86, -1.2, G); }
    S.bake(G);
    // ================= outside: the back yard + dirt road under the moon =================
    TER = N.terrain({ w: 120, d: 90, hills: 1.6, colors: ['#3e5230', '#4a5c34', '#5a5236'], keep: [[-6, 6, -5, 7], [1.8, 4.8, -40, -4]], seed: 31 });
    const O = K.group();
    const dirt = K.mat('dirt', '#6a5236', { detail: 0.8 });
    for (let z = -5; z > -40; z -= 1) K.slab(2.0, 4.6, H(3.3, z) - 0.06, H(3.3, z) + 0.01, z - 1, z, dirt, O, false);
    { const pl = K.mat('plaster', '#c8a87a', { detail: 0.6 }), zz = [-4.36, -4.31];
      K.slab(-5.2, -3.6, 0, 3.8, zz[0], zz[1], pl, O); K.slab(-2.0, 2.6, 0, 3.8, zz[0], zz[1], pl, O); K.slab(4.0, 5.2, 0, 3.8, zz[0], zz[1], pl, O); K.slab(-3.6, -2.0, 0, 1.1, zz[0], zz[1], pl, O); K.slab(-3.6, -2.0, 2.7, 3.8, zz[0], zz[1], pl, O); K.slab(2.6, 4.0, 2.4, 3.8, zz[0], zz[1], pl, O);
      const rf = K.mat('wood', '#7a2a22', { detail: 0.3 }); const r1 = K.slab(-5.6, 5.6, 3.7, 3.85, -6.2, -4.2, rf, O); void r1;
      for (const [x, c] of [[-4.4, '#ffc870'], [1.0, '#ffd890']]) { const g = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.1), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.1) })); g.position.set(x, 1.9, -4.38); g.rotation.y = Math.PI; O.add(g); K.slab(x - 0.5, x + 0.5, 1.3, 1.36, -4.5, -4.36, K.mat('wood', '#5a3a22'), O); }
      K.slab(2.4, 4.2, 0, 0.18, -5.4, -4.36, K.mat('wood', '#6a4a2a'), O); }
    for (let z = -6; z > -36; z -= 1.6) for (const x of [1.6, 5.0]) { K.cyl(0.05, 0.06, 1.0, K.mat('wood', '#6a4a2a'), x, H(x, z), z, O, 6); K.slab(x - 0.03, x + 0.03, H(x, z) + 0.55, H(x, z) + 0.62, z - 1.6, z, K.mat('wood', '#6a4a2a'), O); }
    { const mb = K.group(O); mb.position.set(5.2, H(5.2, -12), -12); K.cyl(0.04, 0.04, 1.0, K.mat('wood', '#5a3a22'), 0, 0, 0, mb, 6); K.rbox(0.25, 0.22, 0.45, 0.08, K.paint('#c0392b'), 0, 1.1, 0, mb); }
    { const sg = S.board('TATER|CROSSING', 1.0, 0.6, { frame: '#f2c230', bg: '#f2c230', fg: '#1a1a1a' }, O); sg.position.set(5.6, H(5.6, -18) - 0.9, -18); sg.rotation.y = -0.6; }
    for (let k = 0; k < 16; k++) { const x = (k % 2 ? -1 : 1) * (8 + hash(k) * 20), z = -8 - hash(k + 3) * 30; const t = S.tree({ h: 3.6 + hash(k + 1) * 2, seed: k + 40, colors: ['#2f4a26', '#3a5a2a', '#26402a'] }, O); t.position.set(x, H(x, z), z); }
    for (let i = 0; i < 12; i++) { const x = -6 + hash(i + 50) * 14, z = -8 - hash(i + 60) * 28; if (x > 1.4 && x < 5.2) continue; N.rock({ x, y: H(x, z), z, size: 0.3 + hash(i) * 0.4, seed: i + 70 }); }
    for (let i = 0; i < 8; i++) { const x = (i % 2 ? 0.6 : 6.2) + hash(i) * 0.6, z = -7 - i * 3.6; N.bush({ x, y: H(x, z), z, size: 0.8 + hash(i + 2) * 0.4, seed: i + 80, colors: ['#2f5a30', '#3a6a34', '#26482a'] }); }
    N.scatter({ x0: -22, x1: 26, z0: -42, z1: -4.6, h: H, kinds: { grass: 9000, grass2: 5000, flower: 300, flowerW: 200, pebble: 900, twig: 200, leaf: 600, mushroom: 50, fern: 140, stone: 60 }, avoid: [[1.9, 4.7, -42, -4.5]], clump: true, seed: 32 });
    N.scatter({ x0: 2.0, x1: 4.6, z0: -40, z1: -5, h: H, kinds: { pebble: 700, twig: 60, leaf: 200 }, seed: 34 });
    N.mountains({ radius: 80, count: 8, h: 14, arc: [Math.PI * 1.2, Math.PI * 1.8], seed: 8, rock: '#3a3a4a', rock2: '#2e2e3c' });
    MOON = K.sphere(2.2, new THREE.MeshBasicMaterial({ color: '#fff3c8' }), 20, 24, -70, sc); MOON.userData.ndSkip = true;
    S.bake(O);
    // ================= hero prop: the washing machine "SPIN KING" (glossy enamel, chrome ring, glass door, knobs) =================
    WASH.g = K.group(sc); WASH.body = K.group(WASH.g);
    { const en = K.paint('#f6f2e8', { rough: 0.18 }), ch = K.chrome(), b = WASH.body;
      K.rbox(0.95, 1.0, 0.85, 0.07, en, 0, 0.52, 0, b); K.rbox(0.95, 0.2, 0.2, 0.05, K.paint('#4ab0c8', { rough: 0.2 }), 0, 1.06, -0.32, b);
      for (let k = 0; k < 3; k++) { const kn = K.cyl(0.04, 0.04, 0.04, ch, 0, 0, 0, b, 16); kn.rotation.x = Math.PI / 2; kn.position.set(-0.3 + k * 0.15, 1.08, -0.21); }
      const lbl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.11), S.textMat('SPIN KING', { bg: '#4ab0c8', fg: '#ffffff', w: 200, h: 56, border: false })); lbl.position.set(0.22, 1.08, -0.21); b.add(lbl);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.05, 12, 36), ch); ring.position.set(0, 0.5, 0.44); b.add(ring);
      WASH.drum = K.group(b); WASH.drum.position.set(0, 0.5, 0.36);
      const dr = new THREE.Mesh(new THREE.CircleGeometry(0.29, 32), K.paint('#8ac8e8', { rough: 0.1 })); WASH.drum.add(dr);
      WASH.suds = []; for (let k = 0; k < 14; k++) { const s = K.sphere(0.05 + hash(k) * 0.05, K.paint('#ffffff', { rough: 0.3 }), Math.cos(k) * 0.18, Math.sin(k * 1.7) * 0.18, 0.02, WASH.drum); WASH.suds.push(s); }
      const glass = new THREE.Mesh(new THREE.CircleGeometry(0.29, 32), new THREE.MeshPhysicalMaterial({ color: '#cfe8f4', transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.1 })); glass.position.set(0, 0.5, 0.455); b.add(glass);
      K.rbox(0.08, 0.14, 0.04, 0.02, ch, 0.3, 0.5, 0.45, b); for (const x of [-0.38, 0.38]) for (const z of [-0.35, 0.35]) K.cyl(0.04, 0.05, 0.05, K.paint('#2a2a2a'), x, 0, z, b, 8);
      b.traverse((o) => { if (o.isMesh) o.castShadow = true; }); }
    WASH.g.position.set(...WP);
    // ================= props: oatmeal glop + the pile, the spoon, pants, stone coin, chocolate coins, the T-shirt, flakes =================
    const oat = K.mat('plaster', '#c4cc94', { detail: 0.08, amt: 0.3 });
    GLOP = K.group(sc); for (let k = 0; k < 7; k++) K.sphere(0.13 + hash(k) * 0.07, oat, (hash(k + 1) - 0.5) * 0.25, -k * 0.09, (hash(k + 2) - 0.5) * 0.12, GLOP);
    for (let k = 0; k < 5; k++) { const b = mkBill(GLOP, 0.4); b.position.set((hash(k + 4) - 0.5) * 0.3, -k * 0.1, 0.12); b.rotation.set(hash(k) * 2, hash(k + 1) * 2, hash(k + 2)); }
    PILE = K.group(sc); PILE.position.set(PILEP[0], 0, PILEP[1]); for (let k = 0; k < 10; k++) K.sphere(0.18 + hash(k + 9) * 0.1, oat, (hash(k + 11) - 0.5) * 0.7, 0.05, (hash(k + 13) - 0.5) * 0.5, PILE, 1, 0.55, 1);
    for (let k = 0; k < 8; k++) { const b = mkBill(PILE, 0.4); b.position.set((hash(k + 20) - 0.5) * 0.7, 0.14, (hash(k + 21) - 0.5) * 0.5); b.rotation.set(-1.3 + hash(k) * 0.5, hash(k + 1) * 3, 0); }
    SPOON = K.group(PILE); { const h = K.cyl(0.012, 0.012, 0.32, K.chrome(), 0, 0, 0, SPOON, 8); void h; K.sphere(0.04, K.chrome(), 0, 0.32, 0, SPOON, 1.2, 0.4, 1.6); SPOON.position.set(0.25, 0.12, 0.1); SPOON.rotation.z = -0.5; }
    PANTS = K.group(sc); { const br = K.paint('#6a3a1e', { rough: 0.25 }); K.rbox(0.42, 0.14, 0.12, 0.05, br, 0, 0.55, 0, PANTS); for (const x of [-0.11, 0.11]) K.rbox(0.18, 0.5, 0.1, 0.05, br, x, 0.25, 0, PANTS); for (let k = 0; k < 5; k++) K.sphere(0.025, br, -0.18 + k * 0.09, 0.02 - hash(k) * 0.05, 0.03, PANTS, 1, 2, 1); }
    STONE = K.group(sc); { const rk = K.mat('rock', '#8a8a86', { detail: 0.2, bump: 0.02 }); const d = K.cyl(0.42, 0.42, 0.14, rk, 0, 0, 0, STONE, 28); d.rotation.x = Math.PI / 2; d.position.set(0, 0, -0.07); const h = K.cyl(0.1, 0.1, 0.15, K.paint('#2a2622'), 0, 0, 0, STONE, 16); h.rotation.x = Math.PI / 2; h.position.set(0, 0, -0.075);
      const t = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.12), S.textMat('$1', { bg: '#8a8a86', fg: '#2a2622', w: 120, h: 40, border: false })); t.position.set(0, 0.24, 0.075); STONE.add(t); }
    for (let k = 0; k < 5; k++) { const c = K.group(sc); const d = K.cyl(0.07, 0.07, 0.02, K.gold({ rough: 0.2 }), 0, 0, 0, c, 24); d.rotation.x = Math.PI / 2; const in2 = K.cyl(0.055, 0.055, 0.022, K.paint('#5a2e14', { rough: 0.4 }), 0, 0, 0, c, 20); in2.rotation.x = Math.PI / 2; CHOC.push(c); }
    SHIRT = K.group(sc); { const red = K.toon({ color: '#d0302a', kind: 'fabric' }); K.rbox(0.5, 0.56, 0.04, 0.06, red, 0, 0, 0, SHIRT); for (const s of [-1, 1]) { const sl = K.rbox(0.22, 0.16, 0.04, 0.04, red, s * 0.32, 0.18, 0, SHIRT); sl.rotation.z = s * -0.5; }
      const t = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.22), S.textMat('WASH|#1', { bg: '#d0302a', fg: '#ffffff', w: 160, h: 90, border: false })); t.position.set(0, 0.02, 0.025); SHIRT.add(t); }
    for (let k = 0; k < 60; k++) { const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.045, 0.045), new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide })); fl.userData.ndSkip = true; sc.add(fl); FLAKES.push(fl); }
    // the big hero dollar (Grandma holds it up; then it hangs glowing on the line; then in Tater's mouth)
    BIG = mkBill(sc, 1.25);
    for (let k = 0; k < 3; k++) BILLS.push(mkBill(sc, 0.8));
    // x-ray: a ghost dollar with a woven grid of glowing threads
    XR.g = K.group(sc); XR.box = K.holoBox(1.6, 0.68, 0.04, 0, 0, 0, XR.g); XR.t = [];
    for (let k = 0; k < 7; k++) { const y = -0.27 + k * 0.09, pts = []; for (let j = 0; j <= 16; j++) pts.push([-0.76 + j * 0.095, y, ((j + k) % 2 ? 0.025 : -0.025)]); XR.t.push(K.trace(pts, { parent: XR.g, color: '#ffd84a', r: 0.008 })); }
    for (let k = 0; k < 11; k++) { const x = -0.7 + k * 0.14, pts = []; for (let j = 0; j <= 8; j++) pts.push([x, -0.3 + j * 0.075, ((j + k) % 2 ? -0.025 : 0.025)]); XR.t.push(K.trace(pts, { parent: XR.g, color: '#7ae8ff', r: 0.008 })); }
    XR.g.position.set(0.8, 1.75, 1.0);
    // lamps (max 4): hanging lamp over the washer, sconce, porch lamp outside, moonlight on the road
    K.lamp(0.2, 3.0, -2.2, { color: '#ffc880', intensity: 9, distance: 9, glowS: 0.8 });
    K.lamp(-4.4, 2.4, 1.4, { color: '#ffb870', intensity: 6, distance: 7, glowS: 0.5 });
    K.lamp(2.2, 2.6, -4.7, { color: '#ffc070', intensity: 8, distance: 10, glowS: 0.6 });
    K.lamp(3.3, 5, -22, { color: '#9ab0ff', intensity: 10, distance: 22, glowS: 0.01 });
    { const sh = K.group(sc); K.cyl(0.005, 0.005, 0.55, K.paint('#2a2a2a'), 0.2, 3.05, -2.2, sh, 4); const shade = K.cyl(0.12, 0.32, 0.26, K.paint('#2a7a5a', { rough: 0.3 }), 0.2, 2.85, -2.2, sh, 20); void shade; }
    K.dust([0, 1.6, -1.5], [6, 2.5, 4], 140);
    // ================= cast =================
    GRAN = K.stick({ jacket: '#c86a8a', dress: '#7a5a9a', apron: '#f4efe4', hairStyle: 'bun', hair: '#e8e4e0', glasses: '#c8a030', scarf: '#f2c230', collar: '#ffffff', boots: '#f4a0c8' }, { key: 'gran' });
    YOU = K.stick({ jacket: '#2a7a6a', pants: '#3a3a5a', hat: 'beanie', hatColor: '#f08a24', hairStyle: 'short', hair: '#5a3420', scarf: '#c0392b', pockets: true, belt: '#3a2418' }, { key: 'you' });
    TATER = K.animal('pig', { name: 'tater', scale: 1.0 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const out = f >= 584 && f < 670;
    // ---------- the washer ----------
    const wp = washPos(f), bang = f >= F.BANGS && f < 670;
    WASH.g.position.set(wp[0], wp[1] + (bang ? Math.abs(Math.sin(f * 0.9)) * 0.12 : 0), wp[2]);
    WASH.g.rotation.set(bang ? Math.sin(f * 0.9) * 0.08 : 0, bang ? 0.2 * Math.sin(f * 0.2) : 0, bang ? Math.cos(f * 0.9) * 0.06 : 0);
    const spinning = (f >= F.SUDS1 && f < F.SUDS1 + 60) || (f >= F.SUDS2 && f < F.PANTS) || (f >= F.WASH9 - 4 && f < F.OAT9) || (f >= F.SUDS3 && f < F.CLEANER) || bang;
    WASH.drum.rotation.z = -f * (spinning ? 0.45 : 0.02);
    WASH.suds.forEach((s, k) => { s.material = s.material; s.scale.setScalar(spinning ? 1 : 0.6 + 0.1 * Math.sin(f * 0.1 + k)); });
    // ---------- oatmeal: in Grandma's hands (hook + wash day 2), the pile on the floor ----------
    const glopOn = f < 150 || (f >= F.OAT9 - 10 && f < 805);
    GLOP.visible = glopOn;
    { const u = f < 150 ? f : f - (F.OAT9 - 10); GLOP.position.set(WP[0] + 0.15 + Math.min(0.5, u * 0.02), 1.15 - Math.min(0.5, u * 0.004) + 0.03 * Math.sin(f * 0.3), WP[2] + 0.9); GLOP.scale.set(1, 1 + 0.12 * Math.sin(f * 0.25), 1); }
    PILE.visible = true; PILE.scale.setScalar(f < 805 ? 1 : 0.6);
    SPOON.rotation.z = -0.5 + (f >= F.EATING - 3 && f < 240 ? 0.25 * Math.sin(f * 0.5) : 0);
    // ---------- pants: slide out of the washer, steaming hot chocolate ----------
    PANTS.visible = f >= F.SUDS2 - 6 && f < 418;
    { const u = e3((f - F.PANTS + 8) / 14); PANTS.position.set(WP[0] + 0.1 + u * 0.4, f < F.PANTS - 8 ? -5 : lerp(0.5, 0.0, u), WP[2] + 0.5 + u * 0.8); PANTS.rotation.set(-Math.PI / 2 * u, 0.3, 0); if (f < F.PANTS - 8) { PANTS.position.set(WP[0], 0.7 + (F.PANTS - 8 - f) * 0.03, WP[2] + 0.8); PANTS.rotation.set(0, 0, 0.5); } }
    // ---------- chocolate coins (stack on your palm, then sail into the washer with the pants) ----------
    const yp = [1.5, 0, -1.4];
    CHOC.forEach((c, k) => { c.visible = f >= F.CHOC - 3 && f < F.SUDS2 + 12; const pop = e3((f - F.CHOC - k * 2) / 8);
      c.position.set(yp[0] - 0.45 + k * 0.02, 1.25 + k * 0.025 * pop + (1 - pop) * 0.3, yp[2] + 0.35); c.rotation.set(Math.PI / 2 - 0.4, f * 0.05 * (k === 4 ? 1 : 0), 0); c.scale.setScalar(Math.max(0.01, pop));
      if (f >= F.SUDS2 - 4) { const u = sm(F.SUDS2 - 4, F.SUDS2 + 10, f); c.position.set(lerp(yp[0] - 0.45, WP[0], u), 1.25 + Math.sin(Math.PI * u) * 0.6 - u * 0.6, lerp(yp[2] + 0.35, WP[2] + 0.45, u)); } });
    // ---------- the stone coin: you roll it in, it drops into the washer ----------
    STONE.visible = f >= F.STONE - 8 && f < F.BANGS + 4;
    { const u = sm(F.STONE - 8, F.STONE + 16, f), d = sm(F.MUCH + 14, F.BANGS + 2, f); STONE.position.set(lerp(4.0, 1.1, u) - d * 1.1, 0.42 + d * 0.15, lerp(-1.0, -1.2, u) - d * 1.4); STONE.rotation.set(0, -0.3, (1 - u) * 6 + d * 0.5); STONE.scale.setScalar(1 - d * 0.6); }
    // ---------- T-shirt: Grandma pulls it out, holds it up; then the snowstorm ----------
    SHIRT.visible = f >= F.SHIRT10 - 10 && f < 1024;
    { const u = e3((f - F.SHIRT10 + 10) / 14); SHIRT.position.set(lerp(WP[0], -0.55, u), lerp(0.6, 1.5, u) + 0.03 * Math.sin(f * 0.2), lerp(WP[2] + 0.4, -2.05, u)); SHIRT.rotation.set(0, 0.3, Math.sin(f * 0.15) * 0.06); }
    FLAKES.forEach((fl, k) => { const t = f - F.NAPKIN - (k % 20) * 0.8; fl.visible = t > 0 && t < 70 && !out; if (!fl.visible) return; const a = hash(k) * 6.28, v = 0.04 + hash(k + 1) * 0.04;
      fl.position.set(WP[0] + Math.cos(a) * v * t * 0.6, Math.max(0.03, 0.5 + v * t * 0.9 - 0.0009 * t * t * 1.4), WP[2] + 0.5 + Math.abs(Math.sin(a)) * v * t); fl.rotation.set(t * 0.2 + k, t * 0.3, 0); });
    // ---------- the big dollar ----------
    BIG.visible = (f >= F.PRINT && f < 805) || f >= F.WEAVE + 30;
    if (f < 805) { const hp = YOU.root.position; BIG.position.set(hp.x - 0.35, 1.55 + 0.02 * Math.sin(f * 0.2), hp.z + 0.32); BIG.rotation.set(0, 0.35, 0.05); BIG.scale.setScalar(e3((f - F.PRINT) / 8)); if (f >= F.WASH9 - 4) { const u = sm(F.WASH9 - 4, F.WASH9 + 8, f); BIG.position.lerp(new THREE.Vector3(WP[0], 0.5, WP[2] + 0.45), u); BIG.scale.setScalar(1 - u * 0.9); } }
    else if (f < F.CONGRATS - 6) { const u = e3((f - F.SUDS3) / 16); BIG.position.set(lerp(WP[0], -0.5, u), lerp(0.5, 1.75, u), lerp(WP[2] + 0.45, -2.0, u)); BIG.rotation.set(0, 0.25, Math.sin(f * 0.2) * 0.05); BIG.scale.setScalar(f < F.SUDS3 ? 0.01 : 1); if (f < F.SUDS3) BIG.position.set(-0.5, 1.75, -2.0), BIG.scale.setScalar(1); }
    else if (f < F.TATER2 - 6) { BIG.position.set(0.0, 2.55, -1.2); BIG.rotation.set(0, 0, Math.sin(f * 0.15) * 0.04); BIG.scale.setScalar(1.15); }
    else { const tp = TATER.root.position, ya = Math.PI / 2 - 0.35; BIG.position.set(tp.x + Math.sin(ya) * 0.72, tp.y + 0.46 + 0.02 * Math.sin(f * 0.9), tp.z + Math.cos(ya) * 0.72); BIG.rotation.set(0.1, 0.35, -0.15 + 0.15 * Math.sin(f * 0.9)); BIG.scale.setScalar(0.55); }
    BILLS.forEach((b, k) => { b.visible = f < 85; b.position.set(WP[0] + 0.3 + k * 0.2, 1.0 - ((f + k * 12) % 40) * 0.025, WP[2] + 1.0 + k * 0.1); b.rotation.set(f * 0.1 + k, k, f * 0.05); });
    // ---------- x-ray ----------
    const xr = f >= F.WEAVE - 4 && f < F.SUDS3 - 4; XR.g.visible = xr; XR.g.rotation.y = Math.sin(f * 0.03) * 0.3;
    XR.t.forEach((t, k) => t.show(xr ? sm(F.WEAVE + k * 1.5, F.WEAVE + k * 1.5 + 14, f) : 0));
    // ---------- Grandma ----------
    { let x = -0.45, z = -2.1, yaw = 0.35, y = 0, gk;
      if (out) { const z0 = -6.5 - (f - 584) * 0.07; x = DOOR[0] - 0.1; z = z0; yaw = Math.PI; y = H(x, z); gk = [[584, 'run', { expr: 'shock' }], [F.SLIPPERS - 2, 'run', { expr: 'angry' }]]; }
      else gk = [[0, 'show', { expr: 'deadpan', R: [0.5, 0.25, 'open'], L: [0.5, 0.25, 'open'] }], [F.OAT - 2, 'show', { expr: 'confused', R: [0.5, 0.25, 'open'], L: [0.5, 0.25, 'open'] }], [130, 'hips', { expr: 'deadpan' }],
        [F.RULE - 2, 'point', { expr: 'stern' }], [F.SUDS1 - 4, 'throwBack', { expr: 'stern' }], [F.SUDS1, 'throw', { expr: 'yell', talk: true }], [F.POCKETS, 'hips', { expr: 'smug' }],
        [F.SUDS2 - 4, 'throwBack', { expr: 'stern' }], [F.SUDS2, 'throw', { expr: 'yell', talk: true }], [F.PANTS, 'hips', { expr: 'deadpan' }], [F.STONE, 'idle', { expr: 'neutral' }],
        [F.BANGS - 2, 'shock', { expr: 'shock' }], [F.WALKS, 'panic', { expr: 'scared' }],
        [670, 'idle', { expr: 'deadpan' }], [F.WASH9 - 4, 'throw', { expr: 'yell', talk: true }], [F.OAT9 - 2, 'show', { expr: 'deadpan', R: [0.5, 0.25, 'open'], L: [0.5, 0.25, 'open'] }],
        [F.SHIRT10 - 3, 'show', { expr: 'smile', R: [0.45, 0.35, 'open'], L: [0.45, 0.35, 'open'] }], [F.FINE, 'show', { expr: 'proud', R: [0.45, 0.35, 'open'], L: [0.45, 0.35, 'open'] }], [F.NAPKIN, 'shock', { expr: 'shock' }], [F.CLEAN11 - 2, 'cheer', { expr: 'grin' }],
        [1024, 'idle', { expr: 'neutral' }], [F.SUDS3 - 4, 'throwBack', { expr: 'stern' }], [F.SUDS3, 'throw', { expr: 'yell', talk: true }], [F.CLEANER - 3, 'show', { expr: 'proud', R: [0.45, 0.35, 'open'], L: [0.45, 0.35, 'open'] }],
        [F.CONGRATS, 'clap', { expr: 'laugh' }], [F.TATER2, 'facepalm', { expr: 'deadpan' }]];
      if (!out && f >= 495 && f < 584) { const u = sm(F.WALKS, 584, f); x = lerp(-0.45, 2.0, u); z = lerp(-2.1, -3.0, u); yaw = lerp(0.35, 2.4, u); }
      GRAN.root.visible = !(f >= 670 && f < 690 && false);
      GRAN.set(T.act(f, gk, { seed: 3, blink: blink(3) }), { x, z, y, yaw }); }
    // ---------- you ----------
    { const yk = [[0, 'shock', { expr: 'shock' }], [F.OAT, 'facepalm', { expr: 'pained' }], [F.TATER, 'point', { expr: 'shock' }],
        [F.RULE, 'shrug', { expr: 'sad' }], [F.CHOC - 3, 'show', { expr: 'grin', R: [0.55, 0.0, 'open'] }], [F.COIN, 'show', { expr: 'proud', R: [0.55, 0.0, 'open'] }], [F.PERF - 2, 'hips', { expr: 'smug' }],
        [F.SUDS2 + 2, 'shock', { expr: 'shock' }], [F.PANTS - 2, 'facepalm', { expr: 'pained' }],
        [F.STONE - 8, 'push', { expr: 'grin' }], [F.MUCH - 2, 'hips', { expr: 'proud' }], [F.BANGS - 2, 'scared', { expr: 'scared' }], [F.DOOR6, 'panic', { expr: 'shock' }],
        [670, 'idle', { expr: 'neutral' }], [F.PRINT - 3, 'show', { expr: 'grin', R: [0.55, 0.1, 'open'] }], [F.DOLLAR8 - 2, 'show', { expr: 'proud', R: [0.55, 0.1, 'open'] }],
        [F.WASH9 - 2, 'reach', { expr: 'scared' }], [F.OAT9 - 2, 'facepalm', { expr: 'sad' }], [F.WEIRD - 3, 'think', { expr: 'confused' }], [F.FINE, 'shock', { expr: 'shock' }], [F.CLEAN11, 'idea', { expr: 'excited' }],
        [F.WEAVE - 3, 'point', { expr: 'grin' }], [F.COTTON, 'cheer', { expr: 'excited' }], [F.SUDS3 + 2, 'idle', { expr: 'nervous' }], [F.YOU13 - 2, 'shrug', { expr: 'nervous', sweat: true }],
        [F.CONGRATS - 2, 'celebrate', { expr: 'laugh' }], [F.TATER2 + 2, 'shock', { expr: 'shock' }], [F.TUESDAY, 'facepalm', { expr: 'deadpan' }]];
      let x = yp[0], z = yp[2], yaw = -0.5;
      if (f >= F.STONE - 8 && f < F.MUCH) { const u = sm(F.STONE - 8, F.STONE + 16, f); x = lerp(3.4, yp[0], u) + 0.0; z = -1.4; yaw = -Math.PI / 2; }
      if (f >= F.DOOR6 && f < 584) { x = lerp(yp[0], 2.4, sm(F.DOOR6, 584, f)); }
      YOU.root.visible = !out; if (!out) YOU.set(T.act(f, yk, { seed: 5, blink: blink(5) }), { x, z, y: 0, yaw }); }
    // ---------- Tater ----------
    { let x = PILEP[0] - 0.55, z = PILEP[1] + 0.2, yaw = 0.9, mode = 'eat', expr = 'happy', y = 0;
      if (f >= F.BANGS && f < 584) { mode = 'run'; expr = 'shock'; x = PILEP[0] - 0.55 - sm(F.BANGS, F.BANGS + 30, f) * 1.6; yaw = -2.2; }
      if (out) { const z0 = -5.5 - (f - 584) * 0.072; x = DOOR[0] + 0.5; z = z0; yaw = Math.PI; mode = 'run'; expr = 'happy'; y = H(x, z); }
      if (f >= 670 && f < F.TATER2 - 6) { x = PILEP[0] - 0.55; z = PILEP[1] + 0.2; mode = f % 120 < 80 ? 'eat' : 'stand'; expr = f >= F.CLEANER && f < F.CONGRATS ? 'shock' : 'happy'; yaw = 0.9; }
      if (f >= F.TATER2 - 6) { x = -3.6; z = 0.9; yaw = Math.PI / 2 - 0.35; mode = 'stand'; expr = 'happy'; }
      TATER.set(f, { mode, x, z, y, yaw, expr, look: mode === 'stand' ? Math.sin(f * 0.04) * 0.2 : 0 }); }
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (fs, amp = 0.04) => { let d = [0, 0]; for (const q of fs) { const v = K.shake(f, q, amp, 7); d = [d[0] + v[0], d[1] + v[1]]; } return [d[0], d[1], 0]; };
    const B2 = (p, h = 1.95) => [[p.x, p.y, p.z], [p.x, p.y + h, p.z]];
    const gp = GRAN.root.position, ypo = YOU.root.position, tp = TATER.root.position, wq = WASH.g.position;
    const PIG = [[tp.x - 0.6, 0, tp.z], [tp.x + 0.6, 0.9, tp.z]];
    if (sh(0, 48)) {            // 1. hook: Grandma pulls the dripping oatmeal money out of the washer (full, slow push)
      cam = K.fit([...B2(gp), [wq.x, 0, wq.z], [wq.x + 0.6, 1.2, wq.z + 0.9], [ypo.x, 0, ypo.z], [ypo.x, 1.9, ypo.z]], { yaw: lerp(84, 90, u), pitch: 7, fov: 40 * K.push(u, 0.06), margin: 1.08, maxDist: 6 });
    } else if (sh(48, 85)) {    // 2. glide down to the glop splatting onto the pile; you facepalm (follows the drip)
      cam = K.fit([...B2(gp), ...B2(ypo), [PILEP[0], 0, PILEP[1]]], { yaw: lerp(104, 92, e3(u)), pitch: lerp(14, 8, e3(u)), fov: 42, margin: 1.1, maxDist: 8 });
    } else if (sh(85, 150)) {   // 3. Tater eats your savings with a spoon (low, close to the pig, creeping)
      cam = K.fit([...PIG, [PILEP[0] + 0.4, 0.3, PILEP[1]], ...B2(ypo)], { yaw: lerp(50, 60, u), pitch: 7, fov: 40 * K.push(u, 0.08), margin: 1.2, maxDist: 6 }); dof = { focus: 3.0, cinf: 7 };
    } else if (sh(150, 246)) {  // 4. "Into the suds!" — Grandma throws in the pants (wide room, crane down)
      cam = K.fit([[-3, 0, -3.6], [3, 0, -3.6], ...B2(gp), ...B2(ypo), [0, 3.0, -4]], { yaw: lerp(96, 86, e3(u)), pitch: lerp(18, 10, e3(u)), fov: 46, margin: 1.05, maxDist: 10 });
    } else if (sh(246, 300)) {  // 5. you show a chocolate coin (full on you, push)
      cam = K.fit([...B2(ypo), [ypo.x - 0.6, 1.3, ypo.z + 0.4]], { yaw: lerp(70, 64, u), pitch: 6, fov: 38 * K.push(u, 0.08), margin: 1.5, maxDist: 6 }); dof = { focus: 3.2, cinf: 8 };
    } else if (sh(300, 339)) {  // 6. "Perfect." smug — the stack of coins glints (insert on the coins, then out)
      cam = { pos: [ypo.x - 0.2, 1.45, ypo.z + 1.6 - 0.25 * u], look: [ypo.x - 0.4, 1.2, ypo.z + 0.3], fov: 38 }; dof = { focus: 1.4, cinf: 16 };
    } else if (sh(339, 418)) {  // 7. coins + pants fly into the washer; hot chocolate pants slide out steaming (follows the coins)
      cam = K.fit([...B2(gp), [wq.x, 0, wq.z], [wq.x + 0.9, 0.3, wq.z + 1.3], ...B2(ypo)], { yaw: lerp(60, 72, e3(u)), pitch: 10, fov: 42, margin: 1.12, maxDist: 8 });
    } else if (sh(418, 495)) {  // 8. you roll in the stone money (tracking the stone)
      cam = K.fit([...B2(ypo), [STONE.position.x, 0, STONE.position.z], [wq.x, 1.1, wq.z]], { yaw: lerp(108, 96, u), pitch: 8, fov: 40, margin: 1.2, maxDist: 8 });
    } else if (sh(495, 540)) {  // 9. the washer bangs like a drum (low, shake on every bang)
      cam = ofs({ pos: [wq.x + 0.9, 0.55, wq.z + 2.8], look: [wq.x, 0.6, wq.z], fov: 42 * K.punch(f, F.DRUM, 0.1, 6) }, shk([F.BANGS, F.DRUM, F.DRUM + 8], 0.05)); dof = { focus: 2.9, cinf: 9 };
    } else if (sh(540, 584)) {  // 10. it walks out the back door, everyone panics (wide, whip to the door)
      cam = K.fit([...B2(gp), ...B2(ypo), [wq.x, 0, wq.z], [DOOR[0], 2.2, DOOR[1]]], { yaw: lerp(100, 120, e3(u)), pitch: 10, fov: 44, margin: 1.08, maxDist: 9 }); cam.mb = u > 0.85 ? 1 : 0.5;
    } else if (sh(584, 628)) {  // 11. outside: the washer gallops down the moonlit road, Grandma chasing (tracking, behind)
      cam = K.fit([[wq.x, wq.y, wq.z], [wq.x, wq.y + 1.1, wq.z], ...B2(gp), [tp.x, tp.y, tp.z], [DOOR[0], 2.4, -4.4]], { yaw: lerp(-62, -72, u), pitch: 9, fov: 42, margin: 1.08, maxDist: 10 });
    } else if (sh(628, 670)) {  // 12. low on the fuzzy slippers running past (ground level, then up)
      cam = K.fit([...B2(gp), [wq.x, wq.y + 1, wq.z], [tp.x, tp.y, tp.z]], { yaw: lerp(-130, -110, e3(u)), pitch: lerp(4, 8, u), fov: 40, margin: 1.2, maxDist: 7 });
    } else if (sh(670, 739)) {  // 13. back inside: you print paper money — "This is a dollar." (full, glide)
      cam = K.fit([...B2(ypo), [ypo.x - 0.6, 1.7, ypo.z + 0.4], ...B2(gp)], { yaw: lerp(76, 84, u), pitch: 7, fov: 40, margin: 1.2, maxDist: 7 });
    } else if (sh(739, 805)) {  // 14. wash day: in it goes, oatmeal again (follow the dollar into the drum, then the glop)
      cam = K.fit([...B2(gp), [wq.x, 0, wq.z], [wq.x, 1.1, wq.z + 0.4], [PILEP[0], 0, PILEP[1]]], { yaw: lerp(112, 100, e3(u)), pitch: 11, fov: 42 * K.punch(f, F.OAT9, 0.12, 6), margin: 1.12, maxDist: 8 });
    } else if (sh(805, 860)) {  // 15. Grandma's old T-shirt comes out fine (full, push)
      cam = K.fit([...B2(gp), [SHIRT.position.x, 1.8, SHIRT.position.z], [wq.x, 0, wq.z]], { yaw: lerp(64, 58, u), pitch: 8, fov: 38 * K.push(u, 0.06), margin: 1.25, maxDist: 6 }); dof = { focus: 3.2, cinf: 8 };
    } else if (sh(860, 915)) {  // 16. your confused face -> idea (close reaction)
      const hp = YOU.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + 0.3, hp.y + 0.02, hp.z + 1.9 - 0.15 * u], look: [hp.x, hp.y - 0.3, hp.z], fov: 40 }; dof = { focus: 1.9, cinf: 12 };
    } else if (sh(915, 1024)) { // 17. napkin -> snowstorm across the room, T-shirt still fine (wide, slow orbit)
      cam = K.fit([...B2(gp), ...B2(ypo), [wq.x, 0, wq.z], [wq.x + 1.5, 2.4, wq.z + 2.5], ...PIG], { yaw: lerp(90, 104, u), pitch: lerp(12, 16, u), fov: 46, margin: 1.06, maxDist: 10 });
    } else if (sh(1024, 1110)) {// 18. x-ray: the dollar woven like a tiny T-shirt (orbit)
      const g = XR.g.position, a = lerp(-0.35, 0.35, u); cam = { pos: [g.x + Math.sin(a) * 2.9, g.y + 0.1, g.z + Math.cos(a) * 2.9], look: [g.x, g.y - 0.15, g.z], fov: 40 }; dof = { focus: 2.9, cinf: 10 };
    } else if (sh(1110, 1173)) {// 19. "Into the suds!" it comes out cleaner than you (full two-shot, punch on 'cleaner')
      cam = K.fit([...B2(gp), ...B2(ypo), [BIG.position.x, 1.8, BIG.position.z]], { yaw: lerp(70, 80, u), pitch: 8, fov: 40 * K.punch(f, F.CLEANER, 0.12, 6), margin: 1.2, maxDist: 8 });
    } else if (sh(1173, 1242)) {// 20. congratulations: big pull back, the dollar glowing on the clothesline (crane up)
      cam = K.fit([[-3, 0, -3.8], [3, 0, -3.8], ...B2(gp), ...B2(ypo), [0, 2.9, -1.2], ...PIG], { yaw: lerp(96, 86, e3(u)), pitch: lerp(6, 11, e3(u)), fov: 46, margin: 1.04, maxDist: 8 });
    } else {                    // 21. Tater chewing the dollar since Tuesday (full on the pig, calendar behind) — ends on the chomp
      cam = ofs({ pos: [tp.x + lerp(3.9, 3.5, u), 1.0, tp.z + 0.7], look: [tp.x - 0.2, 0.95, tp.z + 0.2], fov: 42 * K.punch(f, TOTAL - 6, 0.14, 6) }, shk([TOTAL - 6], 0.04)); dof = { focus: 2.8, cinf: 8 };
    }
    if (!out) { cam.pos[1] = Math.min(cam.pos[1], 3.25); cam.pos[0] = clamp(cam.pos[0], -4.7, 4.7); cam.pos[2] = Math.max(cam.pos[2], -3.9); }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (PANTS.visible && f >= F.PANTS - 8) K.steam(f, () => [PANTS.position.x, PANTS.position.y + 0.2, PANTS.position.z], { rate: 6, size: 0.35, rise: 0.5, seed: 4 });
    if (f >= F.BANGS && f < 584) { for (const q of [F.BANGS, F.DRUM, F.DRUM + 8, F.WALKS]) if (f >= q && f < q + 20) K.puff(f, q, wq.x, wq.z + 0.3, 8, 0.4, '#e8e0d0'); }
    if (out) { K.puff(f, 590 + (Math.floor((f - 590) / 9) * 9), wq.x, wq.z, 6, 0.4, '#8a7a5a'); K.leaves && K.leaves(f, cam.look, { count: 40 }); }
    if (f >= F.CLEANER - 4 && f < F.CONGRATS) K.sparks(f, F.CLEANER - 4, F.CLEANER + 20, [BIG.position.x, BIG.position.y, BIG.position.z + 0.05], { dir: [0, 1, 0], rate: 6, speed: 0.6 });
    if (f >= F.YOU13 && f < F.CONGRATS) K.steam(f, () => { const p = YOU.root.position; return [p.x, 2.1, p.z]; }, { rate: 4, size: 0.25, rise: 0.4, dark: 0.6, seed: 9 });
    if (f >= F.CONGRATS) K.sparks(f, F.CONGRATS, F.CONGRATS + 40, [0, 2.55, -1.15], { dir: [0, 1, 0], rate: 4, speed: 0.5 });
    if (f >= TOTAL - 6) K.puff(f, TOTAL - 6, tp.x + 0.5, tp.z, 6, 0.3, '#d8e4c4');
    K.mist(f, 578, 12); K.mist(f, 664, 12);
    // ---------- graphics ----------
    K.badge(f, F.TWO, '$200', { sx: 0.42, sy: 0.2 }, { icon: 'coin', f1: 150 });
    K.badge(f, F.POCKETS, 'POCKETS: NEVER CHECKED', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: 246 });
    K.badge(f, F.COIN, 'THIS IS A COIN', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'check', f1: 339 });
    K.badge(f, F.MUCH, 'MUCH BETTER', { sx: 0.42, sy: 0.2 }, { icon: 'weight', f1: 495 });
    K.badge(f, F.DOLLAR8, 'THIS IS A DOLLAR', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'check', f1: 739 });
    K.badge(f, F.SNOW, 'NAPKIN = SNOW', { sx: 0.42, sy: 0.18 }, { icon: 'x', f1: 1024 });
    K.badge(f, F.CLEAN11, 'T-SHIRT = FINE', { sx: 0.42, sy: 0.24 }, { icon: 'check', f1: 1024 });
    K.badge(f, F.COTTON, 'COTTON, NOT PAPER', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: 1110 });
    K.badge(f, F.BILL, 'DOLLAR BILL', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'check', f1: TOTAL - 50 });
    K.emote(f, F.OAT, 'qbang', YOU, { dur: 24 });
    K.emote(f, F.SPOON, 'heart', () => [tp.x, tp.y + 1.0, tp.z], { dur: 30 });
    K.emote(f, F.DRUM, 'bang', GRAN, { dur: 22 });
    K.emote(f, F.WEIRD, 'q', YOU, { dur: 26 });
    K.emote(f, F.CLEAN11 - 4, 'bulb', YOU, { dur: 28 });
    K.emote(f, F.TUESDAY, 'dots', YOU, { dur: 30 });
    // ---------- light: warm lamp-lit laundry room at night; moonlit road; blue x-ray ----------
    let L; const xb = sm(F.WEAVE - 8, F.WEAVE + 4, f) * (1 - sm(F.SUDS3 - 10, F.SUDS3, f));
    if (out) L = K.light('night', { az: 200, el: 30, hemi: 1.2, sunI: 1.8, sun: '#a8b8ff', exposure: 3.4, sat: 0.8, bloom: 0.6, con: 0.42, vig: 0.36, ink: 0.55, cardTint: '#e8ecff', fog: '#141a2a', fogNear: 25, fogFar: 80 });
    else L = K.light('interior', { az: 110, el: 55, hemi: lerp(0.45, 0.3, xb), sunI: lerp(1.3, 0.6, xb), sun: xb > 0.5 ? '#9ab8ff' : '#ffd6a8', exposure: lerp(1.2, 0.95, xb), sat: 0.72, bloom: 0.55, vig: 0.36, ink: 0.55, cardTint: xb > 0.5 ? '#e0e8ff' : '#fff0e0', fog: '#2a2018', fogNear: 12, fogFar: 40 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
