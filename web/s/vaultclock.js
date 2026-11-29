// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Bank Vaults Lock Out Their Own Boss" — invented story, engine 9: The Ladder (SCRIPTS.md §000), second person.
// A gang of monkeys robs your little bank every night. Wooden box (carried out like a picnic) -> steel safe ("This is a safe.
// Perfect.") -> key stolen from under your pillow -> a dial -> they tickle your feet until you shout the numbers. Pretzel the
// guard dog only wants a nap. What stops a robber who can make YOU open it? A door even you can't open: a clock inside says not
// before nine. They tickle all night, nothing opens, Pretzel finally naps. "Congratulations, you've built a bank vault." The
// monkeys open their own bank across the street (ends on their rubber stamp).
import { TOTAL, LINES, wf } from './vaultclock_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, YOU, DOG, MON = [], PILE, COINS = [], BOX, SAFE = {}, VAULT = {}, KEY, COT, CLOCKH = [], XR = {}, STAMP, MBANK, NUMS, BOLTS = [];
const GOLD = [0, 0, -2.6];    // where the treasure sits (against the back wall)
const WIN = [-3.0, 1.4, -3.9]; // the arched window the monkeys use
const COTP = [3.0, 0, -1.6];  // your cot
const DOGP = [1.4, 0, 1.6];   // Pretzel's rug
const EXT = [60, 0, 0];       // the street outside (ending)

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { ROBS: W(0, 'robs'), BANK: W(0, 'bank'), NIGHT: W(0, 'night'), SAVINGS: W(1, 'savings'), NINE: W(1, 'nine'), DROPPING: W(1, 'dropping'),
      LOCK: W(2, 'lock'), BOX: W(2, 'box'), PERFECT1: W(2, 'perfect'), CARRY: W(3, 'carry'), WINDOW: W(3, 'window'), PICNIC: W(3, 'picnic'),
      BOLT: W(4, 'bolt'), SAFE: W(4, 'safe'), FLOOR: W(4, 'floor'), THIS: W(4, 'this'), PERFECT2: W(4, 'perfect'), STEAL: W(5, 'steal'), KEY: W(5, 'key'), PILLOW: W(5, 'pillow'), SNORE: W(5, 'snore'),
      SWAP: W(6, 'swap'), DIAL: W(6, 'dial'), SECRET: W(6, 'secret'), BETTER: W(6, 'better'), MIDNIGHT: W(7, 'midnight'), TICKLE: W(7, 'tickle'), FEET: W(7, 'feet'), SHOUT: W(7, 'shout'),
      PRETZEL: W(8, 'pretzel'), SLEEPS: W(8, 'sleeps'), NAP: W(8, 'nap'), STOPS: W(9, 'stops'), MAKE: W(9, 'make'), OPEN9: W(9, 'open'),
      DOOR: W(10, 'door'), CANT: W(10, 'cant'), CLOCK: W(10, 'clock'), NOT: W(10, 'not'), NINE10: W(10, 'nine'),
      TICKLE2: W(11, 'tickle'), LAUGH: W(11, 'laugh'), NOTHING: W(11, 'nothing'), FINALLY: W(11, 'finally'), CONGRATS: W(12, 'congratulations'), VAULT: W(12, 'vault'), MONKEYS: W(12, 'monkeys'), OPENED: W(12, 'opened'), OWN: W(12, 'own') };
    // ================= your little bank: brick walls, wainscot, arched window, rich dressing =================
    const G = K.group();
    const brick = K.mat('brick', '#9a4a34', { detail: 0.5 }), wain = K.mat('wood', '#5a3420', { detail: 0.5 }), gd = K.gold({ rough: 0.35 });
    const floorT = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#4a6a5a' : '#e8e0c8'; g.fillRect(x * 32, y * 32, 32, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 6); return t; })();
    K.slab(-6, 6, -0.1, 0, -4, 7, K.toon({ color: '#ffffff', map: floorT, kind: 'grime', amt: 0.2 }), G, false);
    // back wall with the window hole
    K.slab(-6, -3.9, 0, 4.4, -4.2, -4, brick, G); K.slab(-2.1, 6, 0, 4.4, -4.2, -4, brick, G); K.slab(-3.9, -2.1, 0, 0.6, -4.2, -4, brick, G); K.slab(-3.9, -2.1, 2.5, 4.4, -4.2, -4, brick, G);
    for (const [a, b, c, d] of [[-4.0, -3.85, 0.6, 2.6], [-2.15, -2.0, 0.6, 2.6], [-4.0, -2.0, 0.5, 0.62], [-4.0, -2.0, 2.45, 2.6], [-3.05, -2.95, 0.6, 2.5], [-4.0, -2.0, 1.52, 1.58]]) K.slab(a, b, c, d, -4.1, -3.9, K.mat('wood', '#e8dcc0'), G);
    const night = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), new THREE.MeshBasicMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#0a1430'); gr.addColorStop(1, '#2a3a70'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.fillStyle = '#f8f0c8'; g.beginPath(); g.arc(90, 30, 12, 0, 7); g.fill(); g.fillStyle = '#ffffff'; for (let k = 0; k < 30; k++) g.fillRect(hash(k) * 128, hash(k + 1) * 80, 1.5, 1.5); g.fillStyle = '#141a2a'; g.fillRect(0, 90, 128, 38); g.fillStyle = '#ffcf7a'; for (let k = 0; k < 6; k++) g.fillRect(8 + k * 20, 100, 6, 8); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })() }));
    night.position.set(-3.0, 1.55, -4.25); night.userData.ndSkip = true; G.add(night);
    K.shaft([-3.0, 2.4, -3.9], [-1.6, 0.02, -1.6], 0.6, 1.6, '#9ab8ff', 0.12);
    K.slab(-6.2, -6, 0, 4.4, -4, 7, brick, G); K.slab(6, 6.2, 0, 4.4, -4, 7, brick, G); K.slab(-6, 6, 0, 4.4, 7, 7.2, brick, G);
    K.slab(-6, 6, 4.4, 4.5, -4.2, 7.2, K.mat('wood', '#3a2418'), G, false);
    for (const [a, b, c, d] of [[-6, -3.9, -3.98, -3.9], [-2.1, 6, -3.98, -3.9]]) K.slab(a, b, 0, 1.0, c, d, wain, G);
    K.slab(-5.98, -5.9, 0, 1.0, -4, 7, wain, G); K.slab(5.9, 5.98, 0, 1.0, -4, 7, wain, G);
    for (const [a, b, c, d] of [[-6, -3.9, -3.92, -3.86], [-2.1, 6, -3.92, -3.86], [-5.95, -5.88, -4, 7], [5.88, 5.95, -4, 7]]) K.slab(a, b, 1.0, 1.07, c, d, gd, G);
    for (let x = -5; x <= 5; x += 2) K.slab(x - 0.08, x + 0.08, 4.2, 4.4, -4, 7, K.mat('wood', '#2a1a10'), G, false);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.6), S.textMat('TOWN BANK  EST. 1899', { bg: '#1a2a22', fg: '#f2c230', w: 600, h: 120 })); sign.position.set(2.0, 3.4, -3.88); G.add(sign);
    const rates = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.9), S.textMat('SAVINGS|2% A YEAR', { bg: '#1e2a22', fg: '#f4efe4', w: 240, h: 180 })); rates.position.set(4.6, 2.2, -3.88); G.add(rates);
    const nom = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.5), S.textMat('NO|MONKEYS', { bg: '#f4ead2', fg: '#c0392b', w: 200, h: 100 })); nom.position.set(-1.0, 2.1, -3.88); G.add(nom);
    // portrait + wall clock + sconces on the side walls
    { const fr = K.rbox(0.06, 1.3, 1.0, 0.03, gd, -5.86, 2.5, 0.5, G); void fr; const p = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.1), S.textMat('OUR|FOUNDER', { bg: '#4a6a8a', fg: '#fbf6ea', w: 200, h: 260 })); p.position.set(-5.82, 2.5, 0.5); p.rotation.y = Math.PI / 2; G.add(p); }
    { const c = K.cyl(0.42, 0.42, 0.06, K.paint('#f4efe4'), 0, 0, 0, G, 32); c.rotation.z = Math.PI / 2; c.position.set(5.86, 3.0, 0.6); const r = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.04, 8, 32), gd); r.rotation.y = Math.PI / 2; r.position.set(5.84, 3.0, 0.6); G.add(r); }
    // teller counter with brass bars, ledger, banker lamp, stamps, money bags
    K.rbox(4.0, 1.1, 0.8, 0.05, K.mat('wood', '#6a3a1a', { detail: 0.5 }), -3.8, 0.55, 2.4, G); K.rbox(4.2, 0.08, 1.0, 0.03, K.paint('#2a4a3a', { rough: 0.3 }), -3.8, 1.12, 2.4, G);
    for (let x = -5.6; x <= -2.0; x += 0.18) K.cyl(0.015, 0.015, 1.0, gd, x, 1.16, 2.1, G, 8); K.slab(-5.7, -1.9, 2.12, 2.18, 2.06, 2.14, gd, G);
    for (let k = 0; k < 3; k++) { const b = K.sphere(0.25, K.toon({ color: '#c8b48a', kind: 'fabric', amt: 0.3 }), -5.2 + k * 0.6, 1.4, 2.6, G, 1, 1.2, 1); void b; const l = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.12), S.textMat('$', { bg: '#c8b48a', fg: '#2a4a3a', w: 64, h: 40, border: false })); l.position.set(-5.2 + k * 0.6, 1.4, 2.86); G.add(l); }
    // desk with a green banker lamp, inkwell, ledger, a typewriter-ish adding machine
    K.rbox(1.8, 0.08, 0.9, 0.03, K.mat('wood', '#7a4a2a'), 3.8, 0.85, 2.0, G); for (const [a, b] of [[-0.8, -0.4], [0.8, -0.4], [-0.8, 0.4], [0.8, 0.4]]) K.cyl(0.04, 0.05, 0.85, K.mat('wood', '#5a3420'), 3.8 + a, 0, 2.0 + b, G, 8);
    K.cyl(0.03, 0.08, 0.35, gd, 4.3, 0.9, 1.8, G, 12); const shade = K.rbox(0.5, 0.12, 0.2, 0.06, K.paint('#1f7a4a', { rough: 0.2 }), 4.3, 1.28, 1.85, G); void shade;
    K.rbox(0.5, 0.04, 0.36, 0.01, K.paint('#7a2e34'), 3.4, 0.91, 2.0, G); K.cyl(0.05, 0.06, 0.08, K.paint('#1a1a2a', { rough: 0.1 }), 3.9, 0.9, 2.2, G, 12);
    K.rbox(0.4, 0.2, 0.3, 0.04, K.paint('#2a2a30', { metal: 0.4 }), 3.1, 1.0, 1.7, G);
    // filing cabinets, a plant, a coat stand with a bowler hat, a bench for customers
    for (let k = 0; k < 3; k++) { K.rbox(0.6, 1.4, 0.6, 0.04, K.paint('#5a6a7a', { metal: 0.4, rough: 0.4 }), -5.4, 0.7, -2.6 + k * 0.65, G); for (let j = 0; j < 3; j++) K.rbox(0.2, 0.04, 0.02, 0.01, gd, -5.08, 0.35 + j * 0.42, -2.6 + k * 0.65, G); }
    K.cyl(0.25, 0.2, 0.45, K.paint('#c86a3a'), 5.3, 0, 5.8, G, 16); for (let k = 0; k < 9; k++) { const l = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.9, 4), K.mat('grime', ['#3a8a4a', '#2a6a3a'][k % 2])); l.position.set(5.3 + Math.cos(k) * 0.15, 0.85, 5.8 + Math.sin(k) * 0.15); l.rotation.set(Math.sin(k) * 0.5, 0, Math.cos(k) * 0.5); G.add(l); }
    K.rbox(2.2, 0.1, 0.5, 0.03, K.mat('wood', '#7a4a2a'), -3.5, 0.45, 5.8, G); for (const x of [-4.4, -2.6]) K.rbox(0.08, 0.45, 0.45, 0.02, K.mat('wood', '#5a3420'), x, 0.22, 5.8, G);
    // the rug for Pretzel + his bowl
    K.cyl(1.1, 1.1, 0.015, K.toon({ color: '#8a2a2e', kind: 'fabric', amt: 0.3 }), DOGP[0], 0, DOGP[2], G, 32); K.cyl(0.9, 0.9, 0.018, K.toon({ color: '#e8b04a', kind: 'fabric' }), DOGP[0], 0, DOGP[2], G, 32);
    K.cyl(0.2, 0.16, 0.1, K.paint('#c0392b'), DOGP[0] + 1.1, 0, DOGP[2] + 0.6, G, 16); const bl = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.08), S.textMat('PRETZEL', { bg: '#c0392b', fg: '#fff', w: 120, h: 32, border: false })); bl.position.set(DOGP[0] + 1.1, 0.06, DOGP[2] + 0.81); G.add(bl);
    // your cot: frame, mattress, blanket, pillow, a candle on a stool
    COT = K.group(); COT.position.set(...COTP); { K.rbox(1.0, 0.1, 2.1, 0.04, K.mat('wood', '#6a4028'), 0, 0.42, 0, COT); for (const [a, b] of [[-0.45, -1], [0.45, -1], [-0.45, 1], [0.45, 1]]) K.cyl(0.04, 0.04, 0.42, K.mat('wood', '#4a2a18'), a, 0, b, COT, 8);
      K.rbox(0.92, 0.12, 2.0, 0.05, K.toon({ color: '#f4efe4', kind: 'fabric' }), 0, 0.52, 0, COT); K.rbox(0.96, 0.08, 1.2, 0.05, K.toon({ color: '#3a6a9a', kind: 'fabric', amt: 0.3 }), 0, 0.6, 0.35, COT);
      K.rbox(0.6, 0.14, 0.36, 0.07, K.toon({ color: '#ffffff', kind: 'fabric' }), 0, 0.64, -0.8, COT); }
    K.cyl(0.18, 0.18, 0.5, K.mat('wood', '#6a4028'), COTP[0] + 0.85, 0, COTP[2] - 0.8, G, 12); K.cyl(0.04, 0.04, 0.16, K.paint('#f4efe4'), COTP[0] + 0.85, 0.5, COTP[2] - 0.8, G, 10);
    // a wall of brass deposit boxes (right of the back wall) + ledger shelves on the left wall + a map
    for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) { const x = 2.6 + c * 0.5, y = 0.35 + r * 0.42; K.rbox(0.46, 0.38, 0.06, 0.02, K.gold({ color: c % 2 ? '#c8984a' : '#d8a858', rough: 0.35 }), x, y, -3.86, G); K.sphere(0.025, K.paint('#2a1a12'), x + 0.12, y, -3.82, G); const n = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.07), S.textMat(String(r * 6 + c + 1), { bg: '#2a1a12', fg: '#f2c230', w: 64, h: 28, border: false })); n.position.set(x - 0.08, y + 0.1, -3.82); G.add(n); }
    for (const y of [1.6, 2.2, 2.8]) { K.slab(-5.9, -5.55, y - 0.05, y, 2.8, 6.4, K.mat('wood', '#5a3420'), G); for (let z = 2.9, k = 0; z < 6.3; z += 0.13 + hash(z * 7) * 0.06, k++) { const h = 0.3 + hash(z * 3 + y) * 0.15; K.rbox(0.28, h, 0.1, 0.01, K.paint(['#7a2e34', '#2a4a6a', '#3a6a3a', '#8a6a2a'][k % 4], { rough: 0.6 }), -5.72, y + h / 2, z, G); } }
    { const mp = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), S.textMat('TOWN MAP|BANK  *', { bg: '#e8dcb8', fg: '#5a3a22', w: 320, h: 220 })); mp.position.set(5.86, 2.3, 3.6); mp.rotation.y = -Math.PI / 2; G.add(mp); }
    for (let k = 0; k < 5; k++) { K.sphere(0.22, K.toon({ color: '#c8b48a', kind: 'fabric', amt: 0.3 }), 5.3 - k * 0.45, 0.24, -3.4 + (k % 2) * 0.3, G, 1, 1.2, 1); K.cyl(0.04, 0.06, 0.08, K.paint('#7a2e34'), 5.3 - k * 0.45, 0.5, -3.4 + (k % 2) * 0.3, G, 8); }
    S.bake(G);
    // lamps: ceiling lamp, banker lamp, candle by the cot (+ street lamp outside) = 4
    K.cyl(0.01, 0.01, 0.8, K.paint('#1a1a1a'), 0.5, 3.6, 0.5, sc, 6); const cs = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.3, 24, 1, true), K.gold({ rough: 0.4 })); cs.material.side = THREE.DoubleSide; cs.position.set(0.5, 3.55, 0.5); sc.add(cs);
    K.lamp(0.5, 3.3, 0.5, { color: '#ffc080', intensity: 14, distance: 13, flicker: 0.04 });
    K.lamp(4.3, 1.15, 1.85, { color: '#c8ffb0', intensity: 4, distance: 6, glowS: 0.6 });
    K.lamp(COTP[0] + 0.85, 0.75, COTP[2] - 0.8, { color: '#ffa850', intensity: 5, distance: 7, flicker: 0.2, glowS: 0.5 });
    // ================= the treasure ladder =================
    PILE = K.group(); PILE.position.set(...GOLD); { K.rbox(1.2, 0.7, 0.7, 0.04, K.mat('wood', '#7a4a2a'), 0, 0.35, 0, PILE); for (let k = 0; k < 40; k++) { const a = hash(k) * 6.28, r = hash(k + 1) * 0.45; K.cyl(0.07, 0.07, 0.02, K.gold(), Math.cos(a) * r, 0.72 + hash(k + 2) * 0.12 * (1 - r), Math.sin(a) * r * 0.6, PILE, 14).rotation.set(hash(k + 3) * 0.6, 0, hash(k + 4) * 0.6); } }
    for (let k = 0; k < 10; k++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 14), K.gold()); c.castShadow = true; sc.add(c); COINS.push(c); }
    BOX = K.group(); { const wd = K.mat('wood', '#a8703a', { detail: 0.4 }), ir = K.paint('#2a2a30', { metal: 0.6, rough: 0.4 }); K.rbox(1.0, 0.6, 0.6, 0.04, wd, 0, 0.3, 0, BOX); for (const x of [-0.35, 0.35]) K.rbox(0.06, 0.62, 0.62, 0.01, ir, x, 0.3, 0, BOX); K.rbox(0.12, 0.14, 0.04, 0.01, K.gold(), 0, 0.45, 0.31, BOX);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.14), S.textMat('GOLD', { bg: '#f4ead2', fg: '#7a2e34', w: 160, h: 56, border: false })); lb.position.set(0, 0.25, 0.305); BOX.add(lb); }
    SAFE.g = K.group(); { const gr = K.paint('#1f4a3a', { rough: 0.3 }), g2 = K.gold(); K.rbox(1.2, 1.4, 1.0, 0.08, gr, 0, 0.7, 0, SAFE.g); K.rbox(1.24, 0.08, 1.04, 0.02, g2, 0, 1.36, 0, SAFE.g); K.rbox(1.24, 0.08, 1.04, 0.02, g2, 0, 0.06, 0, SAFE.g);
      SAFE.door = K.group(SAFE.g); SAFE.door.position.set(-0.5, 0, 0.5); K.rbox(1.0, 1.2, 0.08, 0.04, K.paint('#2a5a46', { rough: 0.25 }), 0.5, 0.7, 0.02, SAFE.door); const plq = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.14), S.textMat('THIS IS A SAFE', { bg: '#1a2a22', fg: '#f2c230', w: 300, h: 70, border: false })); plq.position.set(0.5, 1.15, 0.07); SAFE.door.add(plq);
      SAFE.hole = K.rbox(0.1, 0.16, 0.03, 0.02, g2, 0.5, 0.75, 0.07, SAFE.door); SAFE.dial = K.group(SAFE.door); SAFE.dial.position.set(0.5, 0.75, 0.07); { const d = K.cyl(0.17, 0.17, 0.05, K.chrome(), 0, 0, 0, SAFE.dial, 32); d.rotation.x = Math.PI / 2; for (let k = 0; k < 12; k++) K.rbox(0.015, 0.05, 0.02, 0.005, K.paint('#1a1a1a'), Math.cos(k * 0.52) * 0.13, Math.sin(k * 0.52) * 0.13, 0.03, SAFE.dial); K.rbox(0.03, 0.1, 0.02, 0.01, g2, 0, 0.0, 0.04, SAFE.dial); }
      for (const y of [0.3, 1.1]) for (const x of [-0.55, 0.55]) { const b = K.cyl(0.05, 0.05, 0.08, g2, 0, 0, 0, SAFE.g, 10); b.position.set(x, 0.02, 0.42 * (y > 0.5 ? 1 : -1)); BOLTS.push(b); } }
    SAFE.g.position.set(...GOLD);
    KEY = K.group(); { const g2 = K.gold(); const r = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 8, 18), g2); KEY.add(r); K.cyl(0.015, 0.015, 0.22, g2, 0, -0.27, 0, KEY, 8); K.rbox(0.06, 0.03, 0.015, 0.005, g2, 0.03, -0.24, 0, KEY); KEY.scale.setScalar(1.4); }
    // the vault door (hero prop): round steel, bolts, gold wheel, dial, and a clock window ("TIME LOCK")
    VAULT.g = K.group(); VAULT.g.position.set(GOLD[0], 1.6, -3.85); { const st = K.paint('#a8b0b8', { metal: 0.8, rough: 0.28 }), dk = K.paint('#5a6068', { metal: 0.7, rough: 0.35 }), g2 = K.gold();
      K.cyl(1.75, 1.75, 0.25, dk, 0, 0, 0, VAULT.g, 48).rotation.x = Math.PI / 2;   // frame ring in the wall
      VAULT.door = K.group(VAULT.g); VAULT.door.position.z = 0.2; const d = K.cyl(1.5, 1.5, 0.5, st, 0, -0.25, 0, VAULT.door, 64); d.rotation.x = Math.PI / 2; d.position.set(0, 0, 0.1);
      for (let k = 0; k < 3; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.5 - k * 0.35, 0.03, 8, 64), k ? dk : g2); r.position.z = 0.36; VAULT.door.add(r); }
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; const b = K.cyl(0.07, 0.07, 0.12, K.chrome(), 0, 0, 0, VAULT.door, 12); b.rotation.x = Math.PI / 2; b.position.set(Math.cos(a) * 1.36, Math.sin(a) * 1.36, 0.36); }
      VAULT.wheel = K.group(VAULT.door); VAULT.wheel.position.set(0, -0.35, 0.45); { const t = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 10, 40), g2); VAULT.wheel.add(t); for (let k = 0; k < 4; k++) { const sp = K.rbox(0.84, 0.05, 0.05, 0.02, g2, 0, 0, 0, VAULT.wheel); sp.rotation.z = k * Math.PI / 4; } K.sphere(0.1, g2, 0, 0, 0.03, VAULT.wheel); for (let k = 0; k < 8; k++) K.sphere(0.05, g2, Math.cos(k * 0.785) * 0.46, Math.sin(k * 0.785) * 0.46, 0, VAULT.wheel); }
      const cw = K.cyl(0.42, 0.42, 0.06, K.paint('#1a1a22', { rough: 0.2 }), 0, 0, 0, VAULT.door, 32); cw.rotation.x = Math.PI / 2; cw.position.set(0, 0.62, 0.38);
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.36, 32), new THREE.MeshBasicMaterial({ color: '#fbf6ea' })); face.position.set(0, 0.62, 0.42); VAULT.door.add(face);
      for (let k = 0; k < 12; k++) K.rbox(0.02, 0.06, 0.01, 0.005, K.paint('#1a1a1a'), Math.sin(k * 0.52) * 0.3, 0.62 + Math.cos(k * 0.52) * 0.3, 0.43, VAULT.door);
      for (const [L, w] of [[0.22, 0.03], [0.3, 0.02]]) { const h = K.group(VAULT.door); h.position.set(0, 0.62, 0.44); const m = K.rbox(w, L, 0.01, 0.005, K.paint('#c0392b'), 0, L / 2, 0, h); void m; CLOCKH.push(h); }
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.16), S.textMat('TIME LOCK', { bg: '#1a1a22', fg: '#f2c230', w: 300, h: 70, border: false })); lab.position.set(0, 1.12, 0.38); VAULT.door.add(lab);
      const hinge = K.rbox(0.3, 1.6, 0.3, 0.08, dk, 1.65, 0, 0.25, VAULT.g); void hinge; }
    VAULT.g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    // x-ray clockwork behind the face
    XR.box = K.holoBox(1.0, 1.0, 0.4, GOLD[0], 2.22, -3.3); XR.gears = []; for (let k = 0; k < 3; k++) { const g = new THREE.Mesh(new THREE.TorusGeometry(0.12 + k * 0.05, 0.02, 6, 12 + k * 4), K.holo('#36e2ff')); g.position.set(GOLD[0] - 0.25 + k * 0.25, 2.22 + (k % 2 ? 0.15 : -0.12), -3.3); sc.add(g); XR.gears.push(g); }
    XR.line = K.trace([[GOLD[0], 2.22, -3.2], [GOLD[0] + 0.6, 1.9, -3.0], [GOLD[0] + 0.5, 1.4, -3.0]], { color: '#36e2ff', r: 0.02 });
    NUMS = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.4), S.textMat('12 - 34 - 56!', { bg: '#f2c230', fg: '#2a1a12', w: 400, h: 110 })); sc.add(NUMS);
    // ================= the street outside + the monkeys' own bank =================
    const E = K.group(); E.position.set(...EXT);
    K.slab(-30, 30, -0.1, 0, -30, 30, K.mat('rock', '#6a6460', { detail: 0.6 }), E, false);
    K.set.street({ len: 40, width: 6 }, E);
    const bk = K.set.building({ w: 8, d: 7, floors: 2, color: '#b8a888', gable: 'flat', shop: 'TOWN BANK', awning: '#1f4a3a', shutters: '#1f4a3a', seed: 4 }, E); bk.position.set(0, 0, -9);
    for (let k = 0; k < 3; k++) { const b = K.set.building({ w: 6, d: 7, floors: 2 + (k % 2), color: ['#e8c88a', '#a8d0c8', '#d88a6a'][k], gable: k % 2 ? 'pitched' : 'flat', shop: ['BAKERY', null, 'HATS'][k], shutters: '#2a4a6a', flowers: true, seed: k + 20 }, E); b.position.set(-14 + k * 7 * (k ? 1 : 0) + (k ? 14 : 0), 0, -9); }
    MBANK = K.group(E); MBANK.position.set(1.0, 0, 6.5); { K.rbox(3.0, 1.1, 0.7, 0.05, K.mat('wood', '#c89a5a'), 0, 0.55, 0, MBANK); K.cyl(0.05, 0.05, 2.6, K.mat('wood', '#8a5a34'), -1.4, 0, 0.2, MBANK, 8); K.cyl(0.05, 0.05, 2.6, K.mat('wood', '#8a5a34'), 1.4, 0, 0.2, MBANK, 8);
      const aw = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.9), K.toon({ color: '#ffffff', map: (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 32; const g = c.getContext('2d'); for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#f2c230' : '#c0392b'; g.fillRect(k * 16, 0, 16, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })(), kind: 'fabric' })); aw.position.set(0, 2.5, 0.4); aw.rotation.x = -0.5; aw.material.side = THREE.DoubleSide; MBANK.add(aw);
      const ms = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.5), S.textMat('MONKEY BANK', { bg: '#2a1a12', fg: '#f2c230', w: 480, h: 100 })); ms.position.set(0, 1.85, -0.1); ms.rotation.y = Math.PI; MBANK.add(ms);
      const ms2 = ms.clone(); ms2.rotation.y = 0; ms2.position.set(0, 2.0, 0.6); MBANK.add(ms2);
      for (let k = 0; k < 20; k++) K.cyl(0.07, 0.07, 0.02, K.gold(), -1 + hash(k) * 2, 1.11 + (k % 4) * 0.02, -0.2 + hash(k + 1) * 0.4, MBANK, 12);
      const ban = K.sphere(0.12, K.paint('#f2d040'), 1.1, 1.2, 0, MBANK, 2.2, 0.6, 0.6); void ban; }
        for (const [x, z, k] of [[-6, 4, 0], [6, 4, 1], [-9, -3, 2], [9, -3, 3]]) { const t = K.set.tree({ h: 4, seed: k + 3 }, E); t.position.set(x, 0, z); }
    for (const x of [-4.5, 4.5]) { const b = K.set.bench(E); b.position?.set?.(x, 0, 9.5); }
    { const c = K.set.car({ kind: 'hatch', color: '#c0392b' }, E); c.g.position.set(-6.5, 0, 1.5); c.g.rotation.y = Math.PI / 2; }
    { const bn = K.set.bin(E); bn.position?.set?.(3.6, 0, 8.6); }
    K.nature.scatter({ x0: EXT[0] - 14, x1: EXT[0] + 14, z0: 4, z1: 16, h: () => 0, kinds: { pebble: 1500, leaf: 1500, twig: 300, stone: 60 }, avoid: [[EXT[0] - 3, EXT[0] + 3, 5, 8]], seed: 8 });
    { const mb = K.set.board('MONKEY|BANK', 2.2, 1.0, { frame: '#2a1a12', bg: '#f2c230', fg: '#2a1a12' }, E); mb.position.set(1.0, 2.2, 6.4); }
    STAMP = K.group(E); { K.cyl(0.12, 0.12, 0.1, K.paint('#c0392b'), 0, 0, 0, STAMP, 16); K.cyl(0.03, 0.03, 0.25, K.mat('wood', '#6a3a1a'), 0, 0.1, 0, STAMP, 8); K.sphere(0.07, K.mat('wood', '#6a3a1a'), 0, 0.38, 0, STAMP); }
    const sl = K.set.streetLamp(E, true); sl.position?.set?.(-3.2, 0, 4.5);
    K.lamp(EXT[0] - 0.5, 2.6, 8.2, { color: '#ffc070', intensity: 12, distance: 14, glowS: 1.0 });
    K.rbox(0.8, 0.5, 0.5, 0.05, K.mat('wood', '#8a5a34'), 2.0, 0.25, 5.8, E); K.rbox(0.8, 0.5, 0.5, 0.05, K.mat('wood', '#8a5a34'), 0.1, 0.25, 5.8, E); K.rbox(0.8, 0.5, 0.5, 0.05, K.mat('wood', '#8a5a34'), 1.0, 0.25, 5.8, E);
    // ================= cast =================
    YOU = K.stick({ jacket: '#2a4a6a', vest: '#f2c230', bowtie: '#c0392b', glasses: true, hairStyle: 'short', hair: '#6a3a1e', belt: '#3a2418', collar: '#ffffff' }, { key: 'you' });
    DOG = K.animal('dog', { name: 'pretzel', color: '#c8884a', scale: 1.1 });
    for (let k = 0; k < 3; k++) MON.push(K.animal('monkey', { name: 'mon' + k, scale: 1.25 + k * 0.1, seed: k }));
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const outside = f >= 1236;
    // ---------- treasure stages ----------
    const boxIn = sm(F.BOX - 8, F.BOX + 2, f);
    PILE.visible = f < F.BOX; BOX.visible = f >= F.BOX - 8 && f < F.BOLT - 4;
    // the box: drops in, then the monkeys carry it to the window and out
    const carry = sm(F.CARRY - 2, F.PICNIC + 10, f);
    BOX.position.set(lerp(GOLD[0], WIN[0], carry), GOLD[1] + 2.0 * (1 - boxIn) + 0.55 * Math.sin(Math.PI * clamp(carry * 1.3, 0, 1)) + 0.6 * sm(0.6, 1, carry), lerp(GOLD[2], WIN[2] - 0.6 * sm(0.8, 1, carry), carry)); BOX.rotation.z = 0.15 * Math.sin(f * 0.5) * (carry > 0 && carry < 1 ? 1 : 0);
    const safeIn = sm(F.SAFE - 6, F.SAFE + 4, f); SAFE.g.visible = f >= F.SAFE - 6 && f < F.DOOR - 8; SAFE.g.position.y = GOLD[1] + 2.4 * (1 - safeIn * safeIn);
    const sOpen = Math.max(sm(F.SNORE - 4, F.SNORE + 8, f) * (1 - sm(F.SWAP - 4, F.SWAP + 4, f)), sm(F.SHOUT + 6, F.SHOUT + 18, f) * (1 - sm(F.STOPS - 4, F.STOPS, f)));
    SAFE.door.rotation.y = -1.6 * sOpen; SAFE.hole.visible = f < F.DIAL - 2; SAFE.dial.visible = f >= F.DIAL - 2; SAFE.dial.scale.setScalar(e3((f - F.DIAL + 2) / 8)); SAFE.dial.rotation.z = f >= F.SHOUT ? f * 0.3 : 0;
    BOLTS.forEach((b) => { b.visible = f >= F.FLOOR - 2; });
    // the vault door rolls in
    const vIn = sm(F.DOOR - 8, F.CANT, f); VAULT.g.visible = f >= F.DOOR - 8; VAULT.g.position.set(GOLD[0] + 3.5 * (1 - vIn), 1.6, -3.85); VAULT.door.rotation.z = -(1 - vIn) * 3;
    VAULT.wheel.rotation.z = f >= F.TICKLE2 ? Math.sin(f * 0.4) * 0.35 : 0;   // monkeys yank the wheel: it won't turn
    CLOCKH[0].rotation.z = -f * 0.01 - (f >= F.TICKLE2 && f < 1189 ? (f - F.TICKLE2) * 0.06 : 0); CLOCKH[1].rotation.z = -f * 0.12 - (f >= F.TICKLE2 && f < 1189 ? (f - F.TICKLE2) * 0.7 : 0);
    const xr = f >= F.CLOCK - 4 && f < F.TICKLE2; XR.box.visible = xr; XR.gears.forEach((g, k) => { g.visible = xr; g.rotation.z = f * (k % 2 ? -0.1 : 0.08); }); XR.line.show(xr ? sm(F.CLOCK, F.NOT, f) : 0);
    // coins: monkeys passing coins out the window (hook) and later out of the open safe
    COINS.forEach((c, k) => { const ph = ((f * 0.05 + k * 0.1) % 1); const on = f < F.BOX - 10 || (f >= F.SHOUT + 10 && f < F.STOPS);
      c.visible = on && !outside; if (!on) return; const a = [GOLD[0] + 0.3, 1.0, GOLD[2] + 0.3], b = [WIN[0], WIN[1] + 0.2, WIN[2] + 0.1];
      c.position.set(lerp(a[0], b[0], ph), lerp(a[1], b[1], ph) + 0.7 * Math.sin(Math.PI * ph), lerp(a[2], b[2], ph)); c.rotation.set(f * 0.4 + k, k, 0); });
    // key: under your pillow, then in a monkey's hand
    const keyU = sm(F.STEAL, F.KEY + 6, f); KEY.visible = f >= F.SAFE && f < F.SWAP; KEY.position.set(lerp(COTP[0] + 0.25, COTP[0] - 0.6, keyU), 0.7 + 0.6 * Math.sin(Math.PI * keyU) + 0.3 * keyU, lerp(COTP[2] - 0.8, COTP[2] - 1.4, keyU)); KEY.rotation.z = f * 0.05;
    NUMS.visible = f >= F.SHOUT - 2 && f < F.PRETZEL; NUMS.position.set(COTP[0] - 0.3, 2.6 + 0.1 * Math.sin(f * 0.3), COTP[2] + 0.4); NUMS.scale.setScalar(e3((f - F.SHOUT + 2) / 6));
    // ---------- you ----------
    const asleep = (f >= F.STEAL - 10 && f < F.SNORE + 18) || (f >= F.MIDNIGHT - 6 && f < F.SHOUT - 4);
    const tickled = (f >= F.TICKLE - 4 && f < F.PRETZEL) || (f >= F.TICKLE2 - 4 && f < 1189);
    let yp = { x: 0.9, z: -0.6, yaw: -0.3 }, ys = null;
    if (f < F.BOX - 10) yp = { x: 1.5, z: 0.4, yaw: -0.6 };
    if (f >= F.BOX - 10 && f < 393) yp = { x: 0.9, z: -1.2, yaw: -0.5 };
    if (f >= 393 && f < 497) yp = { x: 1.3, z: -1.4, yaw: -0.9 };
    if (asleep || tickled || (f >= 497 && f < 584)) { yp = { x: COTP[0], z: COTP[2] - 0.2, yaw: Math.PI / 2 + Math.PI }; ys = 0.56; }
    if (f >= 584 && f < 685) yp = { x: 1.0, z: -1.3, yaw: -0.4 };
    if (f >= F.PRETZEL && f < F.TICKLE2 - 4) yp = { x: 0.2, z: 0.4, yaw: -0.2 };
    if (f >= F.TICKLE2 - 4 && f < 1189) { yp = { x: COTP[0], z: COTP[2] - 0.2, yaw: Math.PI / 2 + Math.PI }; ys = 0.56; }
    if (f >= 1189 && !outside) yp = { x: 0.9, z: -0.8, yaw: -0.3 };
    if (outside) yp = { x: EXT[0] - 1.3, z: 6.6, yaw: 1.2 };
    const yk = [[0, 'shock', { expr: 'shock' }], [F.SAVINGS - 3, 'pointL', { expr: 'nervous', sweat: true }], [F.DROPPING, 'facepalm', { expr: 'pained' }],
      [F.LOCK - 3, 'hammer', { expr: 'stern' }], [F.PERFECT1 - 2, 'hips', { expr: 'proud' }], [F.CARRY, 'shock', { expr: 'shock' }], [F.PICNIC, 'facepalm', { expr: 'pained' }],
      [F.BOLT - 3, 'hammer', { expr: 'stern', R: [0.4, 0.4, 'hammer'] }], [F.THIS - 3, 'point', { expr: 'proud' }], [F.PERFECT2 - 2, 'hips', { expr: 'smug' }],
      [F.STEAL - 10, 'sit', { expr: 'sleepy', blink: 1 }], [F.SWAP - 3, 'show', { expr: 'grin', R: [0.4, -0.2, 'open'] }], [F.BETTER - 2, 'hips', { expr: 'proud' }],
      [F.MIDNIGHT - 6, 'sit', { expr: 'sleepy', blink: 1 }], [F.TICKLE, 'sit', { expr: 'laugh' }], [F.SHOUT - 3, 'cheer', { expr: 'laugh', talk: true }], [F.PRETZEL - 4, 'shrug', { expr: 'pained' }],
      [F.STOPS - 3, 'think', { expr: 'confused' }], [F.MAKE, 'idea', { expr: 'excited' }], [F.DOOR - 3, 'point', { expr: 'grin' }], [F.CLOCK - 2, 'pointUp', { expr: 'proud' }],
      [F.TICKLE2 - 4, 'sit', { expr: 'laugh' }], [F.NOTHING - 2, 'sit', { expr: 'laugh', sweat: true }], [1189, 'cheer', { expr: 'excited' }], [F.VAULT - 2, 'hips', { expr: 'proud' }], [1236, 'shock', { expr: 'shock' }], [F.OWN - 2, 'facepalm', { expr: 'pained' }]];
    const yA = T.act(f, yk, { seed: 3, blink: blink(3) }); if (ys && yA.opts) { yA.opts.mode = 'sit'; } YOU.set(yA, { ...yp, y: 0, seat: ys ?? 0.45 });
    // ---------- monkeys ----------
    MON.forEach((m, k) => { let p = { x: 0, z: 0, yaw: 0, mode: 'stand', y: 0, visible: true };
      if (f < F.BOX - 10) { const chain = [[GOLD[0] + 0.5, 0, GOLD[2] + 0.7], [-1.6, 0, -3.0], [WIN[0] + 0.1, 0.62, WIN[2] + 0.25]][k]; p = { x: chain[0], y: chain[1], z: chain[2], yaw: -1.2 + k * 0.2, mode: k === 2 ? 'sit' : 'beg' }; }
      else if (f < 393) { const c = sm(F.CARRY - 2, F.PICNIC + 10, f); p = { x: lerp(GOLD[0] - 0.6 + k * 0.6, WIN[0] - 0.4 + k * 0.4, c), z: lerp(GOLD[2] + 0.6, WIN[2] + 0.5, c), y: 0, yaw: -2.2, mode: c > 0 && c < 1 ? 'walk' : 'stand', visible: f >= F.CARRY - 30 && c < 1 }; }
      else if (f < 584) { const g = sm(F.STEAL - 6, F.KEY + 4, f); p = { x: COTP[0] - 0.4 - k * 0.6, z: COTP[2] - 1.2 - k * 0.2, y: 0, yaw: Math.PI / 2, mode: k === 0 && g > 0 && g < 1 ? 'walk' : 'beg', visible: f >= F.STEAL - 30 }; }
      else if (f < F.PRETZEL + 30) { p = { x: COTP[0] - 0.3 + k * 0.3, z: COTP[2] + 1.35 + (k % 2) * 0.25, y: 0, yaw: Math.PI + 0.3 * (k - 1), mode: f % 18 < 9 ? 'beg' : 'jump', visible: f >= F.MIDNIGHT - 6 }; }
      else if (f < F.TICKLE2 - 4) { const r = sm(F.PRETZEL + 30, F.NAP, f); p = { x: lerp(GOLD[0] + 0.5, WIN[0], r), z: lerp(GOLD[2] + 0.8, WIN[2] + 0.4, r) + k * 0.3, y: 0, yaw: -2.4, mode: 'run', visible: r < 1 }; }
      else if (f < 1236) { const at = k === 2; p = at ? { x: GOLD[0] + 0.2, z: -3.0, y: 0, yaw: Math.PI, mode: 'beg' } : { x: COTP[0] - 0.3 + k * 0.6, z: COTP[2] + 1.35, y: 0, yaw: Math.PI, mode: f % 16 < 8 ? 'beg' : 'jump' }; p.visible = f < 1189 || k < 2; if (f >= 1189) p = { x: WIN[0] + 0.1 + k * 0.4, z: WIN[2] + 0.3, y: 0.62, yaw: 0.3, mode: 'sit', visible: true }; }
      else { p = { x: EXT[0] + 1.0 + (k - 1) * 0.9, z: 5.8, y: 0.55, yaw: 0, mode: k === 1 ? 'beg' : 'stand', visible: true }; }
      m.set(f + k * 20, { ...p, expr: f >= F.CANT && f < 1236 ? 'angry' : 'happy' }); });
    // Pretzel: asleep on the rug, all the time
    DOG.set(f, { x: DOGP[0], z: DOGP[2], y: 0.02, yaw: 0.6, mode: f >= 1236 ? 'sit' : 'sleep', expr: 'sleepy', visible: true });
    if (outside) DOG.set(f, { x: EXT[0] - 1.9, z: 7.4, y: 0, yaw: 1.0, mode: 'sit', expr: 'sleepy' });
    // stamp: the monkey banker bangs "OPEN"
    const stp = [F.OPENED - 4, TOTAL - 2]; let sy = 0.5; for (const s of stp) { const t = f - s; if (t > -8 && t <= 0) sy = 0.5 + 0.4 * (1 + t / 8) * (t < -4 ? 1 : 1); if (t > 0 && t < 6) sy = 0.0; }
    STAMP.position.set(1.0, 1.12 + sy * 0.5, 6.6); STAMP.visible = outside;

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const B = (p, h = 1.9) => [[p.x, 0, p.z], [p.x, h, p.z]];
    if (sh(0, 46)) {            // 1. hook: monkeys pass gold coins hand to hand out the window (wide, push)
      cam = { pos: [lerp(0.9, 0.6, u), 1.6, 1.6], look: [-1.4, 1.1, -3.0], fov: 46 * K.push(u, 0.05) }; dof = { focus: 4, cinf: 6 };
    } else if (sh(46, 92)) {    // 2. "every single night" — you in shock, the monkey at the window (glide)
      cam = K.fit([...B({ x: 1.5, z: 0.4 }), [WIN[0], 2.4, WIN[2]], [WIN[0], 0.6, WIN[2]]], { yaw: lerp(70, 60, e3(u)), pitch: 10, fov: 42, margin: 1.1, maxDist: 8 });
    } else if (sh(92, 150)) {   // 3. the whole town's savings (wide on the bank: counter, bags, gold)
      cam = K.fit([[-5.6, 0, 2.4], [GOLD[0], 1.2, GOLD[2]], [3.8, 1.2, 2.0], [0, 3.6, -3.9]], { yaw: lerp(88, 92, u), pitch: lerp(14, 10, u), fov: 46, margin: 0.95, maxDist: 9.5 });
    } else if (sh(150, 214)) {  // 4. nine hundred coins, and dropping fast (insert on the shrinking pile)
      cam = { pos: [GOLD[0] + 1.6, 1.9, GOLD[2] + 2.2], look: [GOLD[0], 0.8, GOLD[2]], fov: 40 * K.punch(f, F.DROPPING, 0.1, 6) }; dof = { focus: 2.8, cinf: 12 };
    } else if (sh(214, 297)) {  // 5. so you lock the gold in a wooden box. Perfect. (full shot, box drops in)
      cam = K.fit([...B(yp), [GOLD[0] - 0.6, 0, GOLD[2]], [GOLD[0] + 0.6, 2.4, GOLD[2]]], { yaw: lerp(75, 82, u), pitch: 8, fov: 40 * K.punch(f, F.PERFECT1, 0.08, 6), margin: 1.25, maxDist: 6 });
    } else if (sh(297, 393)) {  // 6. the monkeys carry the box out the window like a picnic (glide follows the box)
      const bp = BOX.position; cam = K.fit([[bp.x - 1, 0, bp.z], [bp.x + 1, 2.2, bp.z], [WIN[0], 2.6, WIN[2]], ...B(yp)], { yaw: lerp(80, 65, e3(u)), pitch: 10, fov: 44, margin: 1.1, maxDist: 7.5 });
    } else if (sh(393, 447)) {  // 7. you bolt a steel safe to the floor (it drops, sparks, shake)
      cam = ofs(K.fit([...B(yp), [GOLD[0] - 0.7, 0, GOLD[2]], [GOLD[0] + 0.7, 2.6, GOLD[2]], [3.5, 2.5, -3.9]], { yaw: lerp(70, 80, u), pitch: 10, fov: 44, margin: 1.15, maxDist: 7 }), [...K.shake(f, F.SAFE + 4, 0.04, 7), 0]);
    } else if (sh(447, 497)) {  // 8. "This is a safe. Perfect." (insert on the plaque, then you, smug)
      cam = { pos: [GOLD[0] - 1.4, 1.7, GOLD[2] + 3.4], look: [GOLD[0] + 0.1, 1.0, GOLD[2]], fov: 42 * K.punch(f, F.PERFECT2, 0.1, 6) }; dof = { focus: 3.9, cinf: 8 };
    } else if (sh(497, 584)) {  // 9. a monkey steals the key from under your pillow while you snore (full shot of the cot)
      cam = K.fit([[COTP[0] - 0.6, 0, COTP[2] - 1.2], [COTP[0] + 0.6, 1.6, COTP[2] + 1.0], [COTP[0] - 1.6, 0.8, COTP[2] - 1.4]], { yaw: lerp(60, 50, u), pitch: 14, fov: 42 * K.punch(f, F.KEY, 0.08, 6), margin: 1.15, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(584, 685)) {  // 10. you swap the key for a dial (insert on the dial growing in, then pull back)
      const a = e3((f - 584) / 40); cam = { pos: [GOLD[0] + lerp(0.6, 2.0, a), lerp(1.0, 1.7, a), GOLD[2] + lerp(1.4, 3.4, a)], look: [GOLD[0] + 0.1, lerp(0.75, 1.0, a), GOLD[2] + 0.5], fov: 42 }; dof = { focus: lerp(1.5, 3.5, a), cinf: 10 };
    } else if (sh(685, 773)) {  // 11. midnight: they tickle your feet until you shout the numbers (cot, wide)
      cam = K.fit([[COTP[0] - 0.8, 0, COTP[2] - 1.0], [COTP[0] + 0.8, 2.9, COTP[2] + 1.8]], { yaw: lerp(30, 20, u), pitch: 12, fov: 42 * K.punch(f, F.SHOUT, 0.1, 6), margin: 1.1, maxDist: 6 });
    } else if (sh(773, 891)) {  // 12. Pretzel the guard dog sleeps through it all (dog on the rug; monkeys run past with gold)
      cam = K.fit([[DOGP[0] - 1, 0, DOGP[2] - 0.6], [DOGP[0] + 1, 1.2, DOGP[2] + 0.6], [GOLD[0], 1.0, GOLD[2] + 0.6]], { yaw: lerp(70, 85, u), pitch: lerp(16, 10, u), fov: 40, margin: 1.15, maxDist: 7 });
    } else if (sh(891, 966)) {  // 13. so what stops a robber who can make you open it? (you, thinking; slow push)
      cam = K.fit([...B(yp), [yp.x, 1.0, yp.z + 0.5]], { yaw: lerp(85, 80, u), pitch: 6, fov: 36 * K.push(u, 0.08), margin: 1.35, maxDist: 5 }); dof = { focus: 3, cinf: 10 };
    } else if (sh(966, 1017)) { // 14. a door even you can't open: the vault door rolls in (wide, shake on lock)
      cam = ofs(K.fit([[GOLD[0] - 1.8, 0, -3.8], [GOLD[0] + 1.8, 3.4, -3.8], ...B(yp)], { yaw: lerp(70, 85, e3(u)), pitch: 8, fov: 44, margin: 1.05, maxDist: 8 }), [...K.shake(f, F.CANT, 0.04, 7), 0]);
    } else if (sh(1017, 1091)) { // 15. a clock inside says: not before nine (x-ray of the clockwork, push to the face)
      cam = { pos: [GOLD[0] + lerp(1.2, 0.8, u), 2.3, -3.85 + lerp(3.4, 2.6, u)], look: [GOLD[0], 2.1, -3.6], fov: 40 * K.punch(f, F.NINE10, 0.1, 6) }; dof = { focus: 3, cinf: 10 };
    } else if (sh(1091, 1140)) { // 16. they tickle you all night, you laugh (cot)
      cam = K.fit([[COTP[0] - 0.8, 0, COTP[2] - 1.0], [COTP[0] + 0.8, 2.0, COTP[2] + 1.8]], { yaw: lerp(110, 120, u), pitch: 10, fov: 42, margin: 1.1, maxDist: 6 });
    } else if (sh(1140, 1189)) { // 17. nothing opens (a monkey yanks the wheel, clock spins); Pretzel finally naps
      cam = K.fit([[GOLD[0] - 1.6, 0, -3.8], [GOLD[0] + 1.6, 3.3, -3.8], [DOGP[0], 0, DOGP[2]], [DOGP[0], 1.0, DOGP[2]]], { yaw: lerp(60, 70, u), pitch: 12, fov: 44, margin: 1.05, maxDist: 8 });
    } else if (sh(1189, 1236)) { // 18. congratulations, you've built a bank vault: big pull-back from the door
      cam = K.fit([[GOLD[0] - 1.8, 0, -3.8], [GOLD[0] + 1.8, 3.4, -3.8], ...B(yp), [DOGP[0], 0, DOGP[2]]], { yaw: lerp(88, 95, u), pitch: lerp(8, 14, u), fov: 44, margin: lerp(1.0, 1.25, e3(u)), maxDist: 9.5 });
    } else if (sh(1236, 1290)) { // 19. the monkeys? across the street: MONKEY BANK (exterior wide, night)
      cam = { pos: [EXT[0] + lerp(2.6, 2.0, u), 2.4, 13.5], look: [EXT[0] + 0.2, 1.5, 1.0], fov: 46 };
    } else {                     // 20. they opened their own bank: the monkey bangs its stamp (ends on the hit)
      cam = ofs(K.fit([[EXT[0] - 1.6, 0, 6.5], [EXT[0] + 1.6, 2.8, 6.5]], { yaw: lerp(80, 86, u), pitch: 8, fov: 40 * K.punch(f, F.OPENED - 4, 0.1, 6) * K.punch(f, TOTAL - 2, 0.06, 2), margin: 1.2, maxDist: 6 }), [...K.shake(f, F.OPENED - 4, 0.03, 7), 0]);
      const s2 = K.shake(f, TOTAL - 1, 0.05, 7); cam.pos[0] += s2[0]; cam.pos[1] += s2[1];
    }
    if (!outside) cam.pos = [clamp(cam.pos[0], -5.6, 5.6), clamp(cam.pos[1], 0.4, 4.0), clamp(cam.pos[2], -3.6, 6.6)];
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (f >= F.FLOOR - 2 && f < F.FLOOR + 14) K.sparks(f, F.FLOOR - 2, F.FLOOR + 6, [GOLD[0] + 0.55, 0.05, GOLD[2] + 0.42], { dir: [0, 1, 0.4], spread: 0.8, rate: 10, speed: 2, life: 10, seed: 3 });
    if (f >= F.SAFE + 4 && f < F.SAFE + 24) K.puff(f, F.SAFE + 4, GOLD[0], GOLD[2] + 0.6, 10, 0.4);
    if (f >= F.BOX + 2 && f < F.BOX + 22) K.puff(f, F.BOX + 2, GOLD[0], GOLD[2] + 0.4, 8, 0.3);
    if (f >= F.CANT && f < F.CANT + 20) K.puff(f, F.CANT, GOLD[0], -3.2, 10, 0.5);
    K.dust && null;
    if (f >= F.CANT && f < F.CANT + 10) K.sparks(f, F.CANT, F.CANT + 4, [GOLD[0] + 1.4, 1.6, -3.4], { dir: [0, 0.3, 1], spread: 1, rate: 12, speed: 2.5, life: 10, seed: 6 });
    if (outside) for (const s of [F.OPENED - 4, TOTAL - 1]) if (f >= s && f < s + 16) K.puff(f, s, EXT[0] + 0.2, 6.6, 6, 0.2, '#f4ead2');
    K.mist(f, 1230, 12);
    // ---------- graphics ----------
    K.badge(f, F.NINE, '900 COINS LEFT', { sx: 0.45, sy: 0.18 }, { icon: 'coin', f1: F.DROPPING });
    if (f >= F.DROPPING && f < 214) K.badge(f, F.DROPPING, (900 - Math.floor((f - F.DROPPING) * 1.5)) + ' COINS', { sx: 0.45, sy: 0.18 }, { icon: 'down', f1: 214 });
    K.badge(f, F.BOX, 'STEP 1: WOODEN BOX', { sx: 0.45, sy: 0.15 }, { icon: 'check', f1: F.CARRY - 2 });
    K.badge(f, F.PICNIC, 'BOX: GONE', { sx: 0.45, sy: 0.15 }, { icon: 'x', f1: 391 });
    K.badge(f, F.SAFE, 'STEP 2: STEEL SAFE', { sx: 0.45, sy: 0.15 }, { icon: 'check', f1: F.STEAL - 2 });
    K.badge(f, F.KEY, 'KEY: STOLEN', { sx: 0.45, sy: 0.15 }, { icon: 'x', f1: 582 });
    K.badge(f, F.DIAL, 'STEP 3: SECRET DIAL', { sx: 0.45, sy: 0.15 }, { icon: 'check', f1: F.TICKLE - 2 });
    K.badge(f, F.SHOUT, 'DIAL: TICKLED OUT OF YOU', { sx: 0.45, sy: 0.15 }, { icon: 'x', f1: 770 });
    K.badge(f, F.DOOR, "STEP 4: A DOOR YOU CAN'T OPEN", { sx: 0.45, sy: 0.15 }, { icon: 'warn', f1: F.CLOCK - 2 });
    K.badge(f, F.NINE10, 'TIME LOCK: NOT BEFORE 9:00', { sx: 0.45, sy: 0.15 }, { style: 'stamp', f1: 1140 });
    K.badge(f, F.VAULT, 'BANK VAULT', { sx: 0.45, sy: 0.18 }, { style: 'stamp', f1: 1234 });
    K.emote(f, F.ROBS + 2, 'bang', YOU, { dur: 22 });
    K.emote(f, F.PICNIC, 'anger', YOU, { dur: 22 });
    K.emote(f, F.SNORE, 'zzz', [COTP[0], 1.6, COTP[2] - 0.6], { dur: 28 });
    K.emote(f, F.SLEEPS, 'zzz', [DOGP[0], 1.0, DOGP[2]], { dur: 40 });
    K.emote(f, F.MAKE, 'bulb', YOU, { dur: 30 });
    K.emote(f, F.NOTHING, 'qbang', () => [MON[2].root.position.x, 1.3, MON[2].root.position.z], { dur: 26 });
    K.emote(f, F.FINALLY, 'heart', [DOGP[0], 1.1, DOGP[2]], { dur: 30 });
    // ---------- light: warm lamp-lit bank at night (moon through the window) ----------
    const L = outside ? K.light('night', { az: 60, el: 35, hemi: 0.8, sunI: 1.4, exposure: 1.7, ink: 0.55, sat: 0.85 })
      : K.light('interior', { az: 200, el: 40, hemi: 0.35, sunI: 0.6, sun: '#9ab0ff', exposure: 1.75, sat: 0.8, bloom: 0.55, vig: 0.34, ink: 0.5, cardTint: '#fff0e0', fog: '#1a1210', fogNear: 14, fogFar: 40 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
