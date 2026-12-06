// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why ATMs Hand Your Card Back First" — invented story, engine 11: The Loophole (SCRIPTS.md §000).
// Every night Monty's monkey Peanut fishes the cards people forget in the Bank of Puddleford cash machine; at breakfast
// Monty sells them back ("Lost something?") for $20 each. A motorboat, a chandelier for the monkey, his sister Dot's Lost
// Card Office with a velvet rope, 212 cards in one week ("the wind"). One rainy night a quiet old lady uses the machine:
// it pushes her card out FIRST, the cash waits behind it. She takes both and points. Peanut leaves with her (bananas).
// Real why: people forget the card once they have the cash they came for; card-first machines make you take it first.
import { TOTAL, LINES, wf } from './atmcard_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, MONTY, DOT, LADY, RUTH, PJ, Q = [], PEANUT, CAT, CARDS = [], PAIL, SCREEN, SM = {}, SLOTL, CASHB, CARDOUT, BOAT, CHAND, BED, BOOTH, ROPE, EASEL, UMB, BANANA, PEEL, HOLO, TR1, TR2, CHAIR, CASHSTACK, LAMPS = {}, DOOR = {}, TWENTY, LEAFX = [];
const Y = 0.15;                         // sidewalk top
const ATM = [0, 0, -8];                 // the cash machine (in the bank wall, facing +z)
const SLOT = [0.36, 1.42, -7.72];       // card slot (world)
const CASHS = [0, 1.06, -7.7];          // cash slot (world)
const BIN = [0.95, Y, -7.45];           // Peanut's perch (a bin next to the machine)
const LAMPP = [-2.7, Y, -4.3];          // street lamp (chandelier hangs from it)

function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const screenMat = (lines, bg = '#1a5a8a', fg = '#e8fbff', icon) => new THREE.MeshBasicMaterial({ map: canvasTex(256, 192, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, bg); gr.addColorStop(1, '#0a2a4a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = lines.split('|'); let fs = 34; g.font = `900 ${fs}px Arial`;
  L.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (L.length - 1) / 2) * 40 + (icon ? 18 : 0)));
  if (icon === 'banana') { g.strokeStyle = '#f2d23a'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.arc(w / 2, 20, 34, 0.4, 2.7); g.stroke(); g.strokeStyle = '#e0302a'; g.lineWidth = 8; g.beginPath(); g.moveTo(w / 2 - 50, 0); g.lineTo(w / 2 + 50, 60); g.stroke(); }
  if (icon === 'card') { g.fillStyle = '#f2c230'; g.fillRect(w / 2 - 34, 6, 68, 42); g.fillStyle = '#8a6a1a'; g.fillRect(w / 2 - 22, 18, 14, 12); }
}) });
const cardMat = (c) => new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.1, map: canvasTex(128, 80, (g, w, h) => {
  g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(w * 0.85, h * 0.1, 50, 0, 7); g.fill();
  g.fillStyle = '#e8c050'; g.fillRect(14, 26, 22, 17); g.fillStyle = '#fff'; g.font = '900 13px Arial'; g.fillText('4321  8765', 14, 62); g.font = '900 11px Arial'; g.fillText('PUDDLEFORD', 14, 16); }) });

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { FISHED: W(0, 'fished'), FORTY: W(0, 'forty'), CARDS0: W(0, 'cards'), BREAK: W(1, 'breakfast'), SOLD: W(1, 'sold'), TWENTY: W(1, 'twenty'),
      GRAB: W(2, 'grabbed'), RAN: W(2, 'ran'), BECAUSE: W(2, 'because'), CAME: W(2, 'came'),
      LOST3: W(3, 'lost'), GRIN: W(3, 'grinned'), BOUGHT: W(3, 'bought'), BOAT: W(3, 'motorboat'), CHAND: W(3, 'chandelier'), MONKEY3: W(3, 'monkey'),
      PEANUT4: W(4, 'peanut'), WANTED: W(4, 'wanted'), BANANA: W(4, 'banana'), MACH4: W(4, 'machine'),
      SISTER: W(5, 'sister'), OPENED: W(5, 'opened'), OFFICE: W(5, 'office'), VELVET: W(5, 'velvet'),
      COUNTED: W(6, 'counted'), N212: W(6, '212'), BLAMED: W(6, 'blamed'), WIND: W(6, 'wind'),
      NOBODY: W(7, 'nobody'), MONEY: W(7, 'money'), RIGHT: W(7, 'right'),
      RAINY: W(8, 'rainy'), LADYW: W(8, 'lady'), USED: W(8, 'used'),
      LOST9: W(9, 'lost'), WHISPER: W(9, 'whispered'), CROUCH: W(9, 'crouched'), SLOTW: W(9, 'slot'),
      BUT10: W(10, 'but'), PUSHED: W(10, 'pushed'), FIRST: W(10, 'first'), WAITED: W(10, 'waited'),
      TOOK: W(11, 'took'), CASH11: W(11, 'cash'), POINTED: W(11, 'pointed'),
      NO12: W(12, 'no'), CASH12: W(12, 'cash'), THATS: W(13, 'thats'), GIVE: W(13, 'give'), BACK13: W(13, 'back'),
      PEANUT14: W(14, 'peanut'), QUIT: W(14, 'quit'), PAYS: W(14, 'pays'), BANANAS: W(14, 'bananas') };

    // ================= Puddleford street (north sidewalk z -8..-3.5 = bank side, road, south sidewalk z 3.5..8) =================
    S.street({ len: 80, width: 7, sidewalk: 4.5, crossings: [12] });
    const ground = K.slab(-60, 60, -0.2, -0.01, -40, 40, K.mat('dirt', '#4a4a3a', { amt: 0.4 }), sc, false); void ground;
    // the Bank of Puddleford: custom stone front with columns, arched lit windows, a gold sign, the cash machine
    const G = K.group();
    const stone = K.mat('plaster', '#d8c8a4', { amt: 0.25 }), stoneD = K.mat('plaster', '#b8a47e', { amt: 0.25 }), gold = K.gold({ rough: 0.3 });
    K.slab(-5, 5, 0, 6.6, -8.6, -8.0, stone, G); K.slab(-5.3, 5.3, 6.6, 7.1, -8.7, -7.8, stoneD, G); K.slab(-5.2, 5.2, 0.0, 0.5, -8.1, -7.9, stoneD, G);
    for (const x of [-4.6, -1.4, 1.4, 4.6]) { K.cyl(0.26, 0.3, 5.6, stone, x, 0.5, -7.7, G, 20); K.rbox(0.8, 0.25, 0.8, 0.04, stoneD, x, 6.2, -7.7, G); K.rbox(0.8, 0.3, 0.8, 0.04, stoneD, x, 0.62, -7.7, G);
      for (let k = 0; k < 6; k++) { const fl = K.cyl(0.02, 0.02, 5.4, stoneD, x + Math.cos(k) * 0.27, 0.6, -7.7 + Math.sin(k) * 0.27, G, 4); void fl; } }
    const winLit = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc870').multiplyScalar(1.15) });
    for (const x of [-3.0, 3.0]) { K.slab(x - 0.75, x + 0.75, 1.0, 3.6, -8.02, -7.98, winLit, G); const arch = new THREE.Mesh(new THREE.CircleGeometry(0.75, 24, 0, Math.PI), winLit); arch.position.set(x, 3.6, -7.98); G.add(arch);
      for (const dx of [-0.78, 0, 0.78]) K.slab(x + dx - 0.04, x + dx + 0.04, 1.0, 3.6, -7.98, -7.9, K.paint('#2a3a2e', { rough: 0.4 }), G);
      for (const y of [1.0, 1.9, 2.75]) K.slab(x - 0.8, x + 0.8, y - 0.04, y + 0.04, -7.98, -7.9, K.paint('#2a3a2e', { rough: 0.4 }), G);
      K.slab(x - 0.95, x + 0.95, 0.88, 1.0, -7.98, -7.75, stoneD, G);
      for (let k = 0; k < 3; k++) K.slab(x - 0.6 + k * 0.45, x - 0.35 + k * 0.45, 1.3, 2.1 + (k % 2) * 0.4, -8.04, -8.02, new THREE.MeshBasicMaterial({ color: ['#6a3a1e', '#3a2a1a', '#8a5a2a'][k] }), G); }
    { const sg = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 0.7), S.textMat('BANK OF PUDDLEFORD', { bg: '#1e3a2e', fg: '#f2c860', w: 1200, h: 128, border: false })); sg.position.set(0, 5.2, -7.42); G.add(sg);
      K.rbox(6.8, 0.85, 0.08, 0.03, gold, 0, 5.2, -7.47, G); K.rbox(1.2, 0.3, 0.08, 0.03, K.paint('#1e3a2e'), 0, 4.55, -7.46, G);
      const est = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.24), S.textMat('EST. 1888', { bg: '#1e3a2e', fg: '#f2c860', w: 300, h: 64, border: false })); est.position.set(0, 4.55, -7.41); G.add(est); }
    for (const x of [-4.95, 4.95]) for (let y = 7.1; y < 7.6; y += 0.24) K.rbox(0.3, 0.2, 0.3, 0.02, stoneD, x, y, -8.2, G);
    // flower tubs, a mailbox, a bench, a newspaper box and bike rack on the sidewalk
    for (const x of [-5.6, 5.6]) { K.rbox(0.8, 0.55, 0.8, 0.06, K.mat('wood', '#6a4028'), x, Y + 0.28, -7.4, G); for (let k = 0; k < 9; k++) K.sphere(0.09, K.toon({ color: ['#e0482a', '#f2c12e', '#f08aa8', '#ffffff'][k % 4], plain: true }), x - 0.3 + (k % 3) * 0.3, Y + 0.65 + (k % 2) * 0.08, -7.65 + Math.floor(k / 3) * 0.25, G); for (let k = 0; k < 5; k++) K.sphere(0.16, K.toon({ color: '#3f7a34', kind: 'fabric' }), x - 0.25 + k * 0.12, Y + 0.6, -7.4 + (k % 2) * 0.15, G); }
    { const mb = K.group(G); mb.position.set(-6.6, Y, -5.0); K.rbox(0.55, 0.9, 0.5, 0.05, K.paint('#2a4ab8', { rough: 0.3 }), 0, 0.75, 0, mb); const top = K.cyl(0.25, 0.25, 0.55, K.paint('#2a4ab8', { rough: 0.3 }), 0, 1.2, 0, mb, 18); top.rotation.z = Math.PI / 2; top.position.set(0, 1.2, 0);
      for (const sx of [-0.2, 0.2]) K.cyl(0.03, 0.03, 0.3, K.paint('#1a1a22'), sx, 0, 0, mb, 6); const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.14), S.textMat('MAIL', { bg: '#2a4ab8', fg: '#fff', w: 200, h: 64, border: false })); lb.position.set(0, 0.85, 0.26); mb.add(lb); }
    { const nb = K.group(G); nb.position.set(6.6, Y, -5.4); K.rbox(0.6, 1.0, 0.5, 0.04, K.paint('#d8322a', { rough: 0.3 }), 0, 0.5, 0, nb); const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.3), S.textMat('DAILY|PUDDLE', { bg: '#f4efe4', fg: '#d8322a', w: 200, h: 120 })); lb.position.set(0, 0.75, 0.26); nb.add(lb); }
    S.bake(G);
    { const b = S.bench(); b.position.set(-4.0, Y, -5.0); b.rotation.y = 0; }
    { const b = S.bin(); b.position.set(BIN[0], BIN[1], BIN[2]); }
    for (const x of [-9, 9, -16, 16]) { const l = S.streetLamp(); l.position.set(x, Y, -4.1); }
    { const l = S.streetLamp(); l.position.set(LAMPP[0], LAMPP[1], LAMPP[2]); }
    for (const x of [-14, 14]) { const l = S.streetLamp(); l.position.set(x, Y, 4.1); l.rotation.y = Math.PI; }
    for (let k = -30; k <= 30; k += 10) for (const s of [-1, 1]) { if (Math.abs(k) < 8 && s < 0) continue; if (s > 0 && k > -12 && k < 16) continue; const t = S.tree({ h: 4.4, seed: k + s * 5 }); t.position.set(k + (s > 0 ? 5 : 0), Y, s * 5.9); }
    for (const x of [6.5, -7]) { const b = S.bollard(); b.position.set(x, Y, -3.85); }
    // neighbours (north) and the houses across the street (south, facing -z): Monty's door-to-door route
    [[-11, 'CAFE', 1], [-17.5, null, 2], [11.5, 'BOOKS', 3], [18, null, 9]].forEach(([x, shop, s]) => { const b = S.building({ w: 6.5, d: 9, floors: 3, seed: s, shop, flowers: true, shutters: s % 2 ? '#2a5a3a' : null }); b.position.set(x, Y, -8); });
    const south = [[-14, 11], [-7.5, 12], [-1, 13], [5.5, 14], [12, 15], [18.5, 16]];
    south.forEach(([x, s]) => { const b = S.building({ w: 6.2, d: 9, floors: 2 + (s % 2), seed: s, flowers: true, shutters: s % 2 ? '#7a2a2a' : '#2a4a6a', gable: s % 3 ? 'pitched' : 'step' }); b.position.set(x, Y, 8); b.rotation.y = Math.PI;
      DOOR[s] = [x - (hash(s + 5) - 0.5) * 6.2 * 0.4, 8]; });
    for (const [cx, cz, kind, seed] of [[-12, -2.6, 'hatch', 2], [8.5, -2.6, 'van', 3], [-8, 2.6, 'taxi', 4], [15, 2.6, 'hatch', 5]]) { const c = S.car({ kind, seed }); c.g.position.set(cx, 0, cz); if (cz > 0) c.g.rotation.y = Math.PI; }
    for (let k = 0; k < 7; k++) { const p = new THREE.Mesh(new THREE.CircleGeometry(0.4 + hash(k) * 0.5, 20), K.paint('#1a2230', { rough: 0.05, metal: 0.3, env: 2 })); p.rotation.x = -Math.PI / 2; p.scale.set(1.6, 1, 1); p.position.set(-6 + k * 2.1, 0.025 + (k % 2 ? 0 : 0.14), k % 2 ? -1.6 + hash(k + 3) : -5.5 + hash(k + 4)); sc.add(p); }
    K.leafLitter(-20, 20, -8, 8, 260);
    N.mountains({ radius: 110, count: 8, h: 30, arc: [Math.PI * 1.1, Math.PI * 1.9], seed: 6 });

    { const bulbM = ['#ffd070', '#ff8a5a', '#8ad0ff', '#a0ff8a'].map((c) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.6) })), wire = K.paint('#1a1a1a');
      for (const [z0, z1, x0] of [[-7.6, 7.6, -6], [-7.6, 7.6, 6]]) for (let i = 0; i <= 40; i++) { const t = i / 40; const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), bulbM[i % 4]); b.position.set(x0 + Math.sin(t * 3) * 0.5, 5.6 - Math.sin(Math.PI * t) * 1.1, lerp(z0, z1, t)); b.userData.ndSkip = true; sc.add(b); }
      for (let i = 0; i <= 44; i++) { const t = i / 44; const b = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), bulbM[i % 4]); b.position.set(-5 + t * 10, 6.5 - Math.sin(Math.PI * ((t * 4) % 1)) * 0.35, -7.62); b.userData.ndSkip = true; sc.add(b);
        const lf = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 5), K.toon({ color: '#2e6a3a', kind: 'fabric' })); lf.position.set(b.position.x + 0.05, b.position.y + 0.08, -7.66); sc.add(lf); }
      for (let k = 0; k < 6; k++) { const x = -5.5 + k * 2.2; if (Math.abs(x) < 1) continue; const pot = K.group(sc); pot.position.set(x, Y, -7.0); K.cyl(0.18, 0.14, 0.32, K.paint(['#c0632a', '#2a5a8a', '#8a3a4a'][k % 3], { rough: 0.5 }), 0, 0, 0, pot, 14); for (let j = 0; j < 5; j++) K.sphere(0.12, K.toon({ color: j % 2 ? '#3f7a34' : '#4f8a3a', kind: 'fabric' }), (hash(k * 5 + j) - 0.5) * 0.25, 0.42 + hash(j + k) * 0.15, (hash(k + j * 3) - 0.5) * 0.25, pot); }
      N.scatter({ x0: -14, x1: 14, z0: -7.9, z1: -3.7, h: () => Y, kinds: { leaf: 500, pebble: 300, twig: 80 }, avoid: [[-1.2, 1.4, -8, -6.2]], clump: true, seed: 4 });
      N.scatter({ x0: -14, x1: 14, z0: 3.7, z1: 7.9, h: () => Y, kinds: { leaf: 400, pebble: 200, twig: 60 }, clump: true, seed: 5 }); }
    // ================= the cash machine (hero prop) =================
    const A = K.group(); A.position.set(ATM[0], 0, ATM[2]);
    const steel = K.paint('#3a4656', { rough: 0.25, metal: 0.6 }), dark = K.paint('#1a2028', { rough: 0.3, metal: 0.4 }), chrome = K.chrome();
    K.rbox(1.5, 2.6, 0.5, 0.06, K.mat('plaster', '#a8946e'), 0, 1.3, 0.0, A);                    // recess surround
    K.rbox(1.24, 2.2, 0.42, 0.08, steel, 0, 1.25, 0.12, A);                                         // body
    K.rbox(1.3, 0.12, 0.5, 0.04, chrome, 0, 2.38, 0.14, A); K.rbox(1.3, 0.1, 0.55, 0.04, chrome, 0, 0.18, 0.16, A);
    const hd = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.3), S.textMat('$ CASH 24H', { bg: '#1e8a4a', fg: '#ffffff', w: 400, h: 110, border: false })); hd.material = new THREE.MeshBasicMaterial({ map: hd.material.map }); hd.position.set(0, 2.2, 0.345); A.add(hd);
    K.rbox(0.72, 0.56, 0.06, 0.04, dark, 0, 1.68, 0.33, A);                                        // screen bezel
    SCREEN = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.45), new THREE.MeshBasicMaterial({ color: '#fff' })); SCREEN.position.set(0, 1.68, 0.365); A.add(SCREEN);
    SM.welcome = screenMat('WELCOME|INSERT CARD'); SM.cash = screenMat('TAKE YOUR|CASH', '#1e8a4a'); SM.banana = screenMat('BANANA?', '#8a6a1a', '#fff8d0', 'banana'); SM.nobanana = screenMat('NO BANANAS|SORRY', '#8a2a2a');
    SM.takecard = screenMat('TAKE YOUR|CARD FIRST', '#1e5a9a', '#ffffff', 'card'); SM.cashwait = screenMat('CASH IS|WAITING...', '#1e8a4a');
    const shelf = K.rbox(0.9, 0.06, 0.3, 0.02, dark, 0, 1.28, 0.42, A); shelf.rotation.x = 0.35;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) K.rbox(0.09, 0.025, 0.07, 0.012, K.paint(r === 3 ? ['#d8322a', '#f2c230', '#2aa84a'][c] : '#d8dce4', { rough: 0.3 }), -0.25 + c * 0.11, 1.31 + 0.02 * (3 - r) * 0.9, 0.36 + r * 0.075 * 0.95, A);
    K.rbox(0.18, 0.12, 0.08, 0.03, chrome, SLOT[0], SLOT[1] - 0.0, 0.32, A);                        // card slot housing
    SLOTL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.025, 0.02), new THREE.MeshBasicMaterial({ color: new THREE.Color('#3aff7a').multiplyScalar(1.6) })); SLOTL.position.set(SLOT[0], SLOT[1], 0.365); A.add(SLOTL);
    K.rbox(0.5, 0.09, 0.08, 0.03, chrome, 0, CASHS[1], 0.33, A); K.rbox(0.42, 0.02, 0.02, 0.01, K.paint('#0a0a0a'), 0, CASHS[1], 0.37, A);
    K.rbox(0.12, 0.06, 0.06, 0.02, chrome, -0.36, 1.42, 0.33, A); // receipt slot
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.16), S.textMat('PUDDLE·BANK', { bg: '#3a4656', fg: '#f2c860', w: 300, h: 90, border: false })); logo.position.set(0, 0.6, 0.335); A.add(logo);
    const stk = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.14), S.textMat("DON'T FORGET|YOUR CARD!", { bg: '#f2c230', fg: '#1a1a1a', w: 256, h: 112 })); stk.position.set(-0.36, 0.95, 0.335); A.add(stk); stk.visible = false; A.userData.sticker = stk;
    // the card sticking out / pushed out of the slot, and the cash in the cash slot
    CARDOUT = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.004, 0.054), cardMat('#2a6ad8')); sc.add(CARDOUT);
    CASHB = K.group(sc); for (let k = 0; k < 5; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.004, 0.07), K.toon({ color: '#6aa84a', kind: 'fabric', amt: 0.1 })); b.position.set((k - 2) * 0.012, k * 0.004, 0); CASHB.add(b); }
    // cards that Peanut fishes out (they arc into Monty's pail)
    const cols = ['#d8322a', '#2a6ad8', '#2aa84a', '#8a3ad8', '#f2a030', '#1a1a2a'];
    for (let k = 0; k < 14; k++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.004, 0.054), cardMat(cols[k % cols.length])); c.scale.setScalar(2.6); sc.add(c); CARDS.push(c); }
    PAIL = K.group(sc); { const tin = K.paint('#c8ccd4', { rough: 0.25, metal: 0.7 }); const b = K.cyl(0.17, 0.13, 0.3, tin, 0, 0, 0, PAIL, 20); void b; const h = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.01, 6, 20, Math.PI), K.chrome()); h.position.y = 0.3; PAIL.add(h);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.12), S.textMat('LOST &|FOUND', { bg: '#f4efe4', fg: '#c0392b', w: 160, h: 72 })); lb.position.set(0, 0.15, 0.172); PAIL.add(lb);
      for (let k = 0; k < 9; k++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.004, 0.054), cardMat(cols[k % 6])); c.scale.setScalar(1.5); c.position.set((hash(k) - 0.5) * 0.18, 0.27 + hash(k + 2) * 0.05, (hash(k + 1) - 0.5) * 0.14); c.rotation.set(hash(k + 3), hash(k + 4) * 3, 0.5); PAIL.add(c); } }
    TWENTY = K.group(sc); { const b = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.09, 0.004), new THREE.MeshStandardMaterial({ map: canvasTex(128, 60, (g, w, h) => { g.fillStyle = '#7ab85a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a5a2a'; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#1a3a1a'; g.font = '900 34px Arial'; g.textAlign = 'center'; g.fillText('$20', w / 2, h / 2 + 12); }) })); TWENTY.add(b); }
    // explainer: x-ray box over the machine + glowing card path (out first) and cash path (waits behind a gate)
    HOLO = K.holoBox(1.15, 2.1, 0.4, ATM[0], 1.25, ATM[2] + 0.12);
    TR1 = K.trace([[SLOT[0], SLOT[1], -7.95], [SLOT[0], SLOT[1], -7.72], [SLOT[0] + 0.05, SLOT[1] - 0.05, -7.35]], { color: '#7affa0', r: 0.02 });
    TR2 = K.trace([[0, 0.7, -7.95], [0, 0.95, -7.9], [0, CASHS[1], -7.75], [0, CASHS[1] - 0.04, -7.45]], { color: '#ffe86a', r: 0.02 });

    // ================= rewards: motorboat on a trailer, chandelier over Peanut's basket bed =================
    BOAT = K.group(sc); { const red = K.paint('#d8322a', { rough: 0.2 }), wht = K.paint('#f4f1ea', { rough: 0.2 }), chrome = K.chrome();
      const hull = K.rbox(3.2, 0.6, 1.3, 0.28, wht, 0, 1.0, 0, BOAT); void hull; K.rbox(3.22, 0.16, 1.32, 0.06, red, 0, 0.82, 0, BOAT); const bow = K.sphere(0.65, wht, 1.5, 1.0, 0, BOAT, 1.1, 0.46, 1); void bow;
      K.rbox(1.2, 0.08, 1.1, 0.04, K.mat('wood', '#a8703a'), -0.6, 1.32, 0, BOAT); const ws = K.rbox(0.06, 0.4, 1.0, 0.03, K.glass({ opacity: 0.4 }), 0.35, 1.5, 0, BOAT); ws.rotation.z = -0.4;
      for (const z of [-0.6, 0.6]) { const r = K.cyl(0.02, 0.02, 2.0, chrome, -0.3, 1.36, z, BOAT, 8); r.rotation.z = Math.PI / 2; r.position.set(-0.3, 1.36, z); }
      K.rbox(0.35, 0.6, 0.35, 0.08, K.paint('#1a1a22', { rough: 0.3 }), -1.75, 1.1, 0, BOAT); K.rbox(0.3, 0.12, 0.3, 0.04, chrome, -1.75, 1.45, 0, BOAT);
      for (const z of [-0.66, 0.66]) { const nm = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.24), S.textMat('SIR MONTY', { bg: '#f4f1ea', fg: '#1e3a8a', w: 400, h: 72, border: false })); nm.position.set(0.2, 1.08, z * 1.005); if (z < 0) nm.rotation.y = Math.PI; BOAT.add(nm); }
      K.rbox(3.0, 0.1, 0.9, 0.03, K.paint('#2a2e34', { rough: 0.4 }), 0, 0.55, 0, BOAT); K.rbox(1.2, 0.06, 0.06, 0.02, K.paint('#2a2e34'), 2.0, 0.55, 0, BOAT);
      BOAT.userData.wheels = []; for (const z of [-0.62, 0.62]) { const w = K.group(BOAT); w.position.set(-0.2, 0.3, z); const t = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.09, 10, 20), K.paint('#1d1d22', { rough: 0.6 })); w.add(t); BOAT.userData.wheels.push(w); }
      const bow2 = K.cyl(0.25, 0.25, 0.04, K.gold(), 1.55, 1.3, 0, BOAT, 16); void bow2; }
    CHAND = K.group(sc); { const gd = K.gold({ rough: 0.2 });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 10, 32), gd); ring.rotation.x = Math.PI / 2; CHAND.add(ring); const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.03, 8, 24), gd); r2.rotation.x = Math.PI / 2; r2.position.y = 0.25; CHAND.add(r2);
      K.cyl(0.015, 0.015, 1.6, gd, 0, 0, 0, CHAND, 6); K.sphere(0.08, gd, 0, -0.05, 0, CHAND);
      for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; K.cyl(0.03, 0.03, 0.12, K.paint('#f4f1ea'), Math.cos(a) * 0.45, 0.02, Math.sin(a) * 0.45, CHAND, 8); const fl = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd070').multiplyScalar(2) })); fl.position.set(Math.cos(a) * 0.45, 0.18, Math.sin(a) * 0.45); fl.scale.y = 1.6; CHAND.add(fl);
        const dr = new THREE.Mesh(new THREE.OctahedronGeometry(0.045), K.glass({ opacity: 0.7 })); dr.position.set(Math.cos(a + 0.3) * 0.42, -0.12, Math.sin(a + 0.3) * 0.42); dr.scale.y = 1.8; CHAND.add(dr); } }
    BED = K.group(sc); { const wk = K.mat('wood', '#c89a5a'); K.cyl(0.42, 0.34, 0.28, wk, 0, 0, 0, BED, 20); K.sphere(0.36, K.toon({ color: '#d84a6a', kind: 'fabric' }), 0, 0.22, 0, BED, 1, 0.3, 1); K.rbox(0.3, 0.1, 0.2, 0.05, K.toon({ color: '#f4efe4', kind: 'fabric' }), -0.12, 0.34, 0, BED);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.12), S.textMat('PEANUT', { bg: '#c89a5a', fg: '#4a2a14', w: 200, h: 60, border: false })); lb.position.set(0, 0.14, 0.43); BED.add(lb); }
    BED.position.set(LAMPP[0] + 0.7, Y, LAMPP[2] - 0.2);
    // ================= Dot's Lost Card Office: a kiosk, velvet rope, a queue =================
    BOOTH = K.group(sc); { const wd = K.mat('wood', '#7a3a24'), cream = K.paint('#f4ead2', { rough: 0.5 });
      K.rbox(1.8, 1.1, 1.2, 0.05, wd, 0, 0.55, 0, BOOTH); K.rbox(1.9, 0.08, 1.3, 0.03, cream, 0, 1.12, 0, BOOTH); for (const x of [-0.85, 0.85]) K.rbox(0.1, 1.3, 0.1, 0.02, wd, x, 1.75, 0.55, BOOTH);
      K.rbox(2.1, 0.3, 1.5, 0.06, K.paint('#c0392b', { rough: 0.4 }), 0, 2.5, 0.1, BOOTH); const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.26), S.textMat('LOST CARD OFFICE', { bg: '#c0392b', fg: '#fff6d0', w: 700, h: 96, border: false })); sg.position.set(0, 2.5, 0.86); BOOTH.add(sg);
      const pr = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.4), S.textMat('$20|PER CARD', { bg: '#f4ead2', fg: '#c0392b', w: 256, h: 128 })); pr.position.set(0, 0.7, 0.61); BOOTH.add(pr);
      K.rbox(0.22, 0.2, 0.18, 0.03, K.gold(), 0.55, 1.26, 0.2, BOOTH); for (let k = 0; k < 6; k++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.004, 0.054), cardMat(cols[k])); c.scale.setScalar(1.6); c.position.set(-0.5 + k * 0.12, 1.17, 0.3); c.rotation.y = 0.2 * k; BOOTH.add(c); }
      K.sphere(0.06, K.gold(), -0.6, 1.2, 0.35, BOOTH); }
    ROPE = K.group(sc); { const ch = K.chrome(), vel = K.toon({ color: '#a8182a', kind: 'fabric', amt: 0.2 });
      for (let k = 0; k < 5; k++) { K.cyl(0.03, 0.03, 0.9, ch, -k * 1.0, 0, 0, ROPE, 10); K.cyl(0.16, 0.18, 0.05, ch, -k * 1.0, 0, 0, ROPE, 16); K.sphere(0.05, ch, -k * 1.0, 0.92, 0, ROPE);
        if (k < 4) { const pts = []; for (let i = 0; i <= 10; i++) pts.push(new THREE.Vector3(-k - i / 10, 0.86 - Math.sin(Math.PI * i / 10) * 0.18, 0)); const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.025, 6), vel); ROPE.add(t); } } }
    EASEL = K.group(sc); { const wd = K.mat('wood', '#6a4028'); for (const s of [-1, 1]) { const l = K.cyl(0.03, 0.03, 2.0, wd, s * 0.45, 0, 0.1, EASEL, 6); l.rotation.z = s * 0.15; } const b = K.rbox(1.2, 0.9, 0.05, 0.03, wd, 0, 1.45, 0.15, EASEL); void b;
      const tx = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 0.78), S.textMat('LOST CARDS|THIS WEEK:|212', { bg: '#1e2a22', fg: '#f4efe4', w: 360, h: 260, border: false })); tx.position.set(0, 1.45, 0.18); EASEL.add(tx); }
    CHAIR = K.group(sc); { const st = K.toon({ color: '#f2c230', kind: 'fabric' }), wd = K.mat('wood', '#a8703a'); K.rbox(0.7, 0.06, 1.2, 0.03, st, 0, 0.35, 0, CHAIR); const bk = K.rbox(0.7, 0.06, 0.7, 0.03, st, 0, 0.6, -0.65, CHAIR); bk.rotation.x = -1.0; for (const [x, z] of [[-0.3, 0.5], [0.3, 0.5], [-0.3, -0.5], [0.3, -0.5]]) K.cyl(0.02, 0.02, 0.35, wd, x, 0, z, CHAIR, 6); }
    CASHSTACK = K.group(sc); for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.05, 0.08), K.toon({ color: '#6aa84a', kind: 'fabric', amt: 0.1 })); b.position.set((k % 3) * 0.18, Math.floor(k / 3) * 0.05, 0); CASHSTACK.add(b); const band = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.052, 0.082), K.paint('#f2c230')); band.position.copy(b.position); CASHSTACK.add(band); }
    // umbrella (the old lady's), banana + peel
    UMB = K.group(sc); { const can = new THREE.Mesh(new THREE.SphereGeometry(0.62, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), K.toon({ color: '#2a5a8a', kind: 'fabric', amt: 0.15 })); can.position.y = 0.9; can.scale.y = 0.6; can.material.side = THREE.DoubleSide; UMB.add(can);
      for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; const sp = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), K.paint('#f2c230')); sp.position.set(Math.cos(a) * 0.5, 0.78, Math.sin(a) * 0.5); UMB.add(sp); }
      K.cyl(0.012, 0.012, 1.1, K.paint('#3a2418'), 0, 0, 0, UMB, 6); const hk = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 12, Math.PI), K.paint('#3a2418')); hk.rotation.z = Math.PI; UMB.add(hk); }
    BANANA = K.group(sc); { const m = K.paint('#f2d23a', { rough: 0.4 }); for (let k = 0; k < 5; k++) { const s = K.sphere(0.035, m, Math.sin(k * 0.35) * 0.06, k * 0.045, 0, BANANA, 1, 1.3, 1); void s; } K.sphere(0.02, K.paint('#4a3a1a'), Math.sin(4 * 0.35) * 0.06 + 0.01, 0.21, 0, BANANA); }
    PEEL = K.group(sc); { const m = K.paint('#f2d23a', { rough: 0.4 }); for (let k = 0; k < 4; k++) { const p = K.rbox(0.05, 0.012, 0.18, 0.006, m, Math.cos(k * 1.57) * 0.07, 0.01, Math.sin(k * 1.57) * 0.07, PEEL); p.rotation.y = k * 1.57; } K.sphere(0.04, K.paint('#d8b02a'), 0, 0.03, 0, PEEL); }
    for (let k = 0; k < 6; k++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.1), K.toon({ color: ['#d8782a', '#c0502a', '#e0a030'][k % 3], kind: 'fabric' })); l.material.side = THREE.DoubleSide; sc.add(l); LEAFX.push(l); }
    // ================= lamps (4): street lamp, the cash machine glow, the bank windows, a porch across the street =================
    LAMPS.street = K.lamp(LAMPP[0] + 0.6, 4.0, LAMPP[2], { color: '#ffb868', intensity: 14, distance: 14, glowS: 1.1 });
    LAMPS.atm = K.lamp(0, 1.9, -7.0, { color: '#bfe6ff', intensity: 6, distance: 6, flicker: 0.02, glowS: 0.6 });
    LAMPS.bank = K.lamp(3.0, 2.4, -7.3, { color: '#ffc070', intensity: 7, distance: 9, glowS: 0.2 });
    LAMPS.porch = K.lamp(DOOR[14][0], 2.6, 7.3, { color: '#ffc080', intensity: 7, distance: 8, glowS: 0.6 });
    // ================= cast =================
    MONTY = K.stick({ jacket: '#2a7a8a', pants: '#2a2a30', hat: 'cap', cap: '#c0392b', vest: '#f2c230', tie: '#2a2a30', moustache: '#2a1a12', hairStyle: 'short', hair: '#2a1a12', collar: '#ffffff', pockets: true }, { key: 'monty' });
    DOT = K.stick({ jacket: '#2a7a4a', dress: '#2a7a4a', hairStyle: 'ponytail', hair: '#c0632a', glasses: true, scarf: '#f08aa8', collar: '#ffffff' }, { key: 'dot' });
    LADY = K.stick({ jacket: '#8a3a4a', dress: '#6a2a3a', hairStyle: 'bun', hair: '#d8d4cc', glasses: '#3a2418', scarf: '#e8b04a', collar: '#f4efe4' }, { key: 'lady' });
    RUTH = K.stick({ jacket: '#1f2f4a', pants: '#1f2f4a', tie: '#c0392b', badge: true, glasses: true, hairStyle: 'short', hair: '#3a2a1e', collar: '#ffffff' }, { key: 'ruth' });
    PJ = K.stick({ jacket: '#8ab0d8', pants: '#8ab0d8', hat: 'beanie', hatColor: '#c0392b', pockets: true, hairStyle: 'curly', hair: '#6a3a1e', scarf: '#f4efe4' }, { key: 'pj' });
    Q = [{ jacket: '#c0632a', pants: '#2a2a30', hat: 'cowboy', hatColor: '#7a4a2a', bowtie: '#2a62c8', moustache: '#5a3a1e' },
      { jacket: '#7a4a9a', pants: '#3a2a1e', hairStyle: 'bun', hair: '#1a1a1a', scarf: '#f2c230', glasses: true },
      { jacket: '#d8a830', pants: '#2c3e5a', hat: 'beanie', hatColor: '#2a62c8', vest: '#8a5a34', hairStyle: 'spiky', hair: '#3a2a1e' },
      { jacket: '#a83a3a', pants: '#2a2a30', hairStyle: 'curly', hair: '#c8c0b8', glasses: true, tie: '#f2c230', collar: '#ffffff' }].map((o, k) => K.stick(o, { key: 'q' + k }));
    PEANUT = K.animal('monkey', { name: 'peanut', scale: 1.25 });
    CAT = K.animal('cat', { name: 'cat', scale: 1.0 });
  },

  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const NIGHT = f < 122 || (f >= 204 && f < 306) || f >= 772, RAIN = f >= 772;
    const DAYPART = f < 122 ? 'hook' : f < 204 ? 'doors' : f < 306 ? 'flash' : f < 345 ? 'door2' : f < 772 ? 'day' : 'rain';
    const hp = (api, side = 'R') => { const v = new THREE.Vector3(); api.hands[side].getWorldPosition(v); return v; };
    const hide = (...l) => l.forEach((r) => (r.root.visible = false));
    hide(MONTY, DOT, LADY, RUTH, PJ, ...Q);
    // ---------- Peanut the monkey ----------
    { let x = BIN[0], y = BIN[1] + 0.85, z = BIN[2] + 0.05, yaw = -0.6, mode = 'sit', expr = 'happy', lift = 0, look = 0, vis = true;
      if (DAYPART === 'hook') { mode = 'beg'; lift = (f % 16) < 8 ? 1 : 0.2; expr = 'happy'; yaw = -1.1; }
      else if (DAYPART === 'doors') { vis = false; }
      else if (DAYPART === 'flash') { mode = f >= F.RAN ? 'beg' : 'sit'; lift = f >= F.BECAUSE ? ((f % 16) < 8 ? 1 : 0.2) : 0; yaw = -1.0; expr = 'happy'; }
      else if (DAYPART === 'door2') { vis = false; }
      else if (f < 428) { x = BED.position.x; y = Y + 0.3; z = BED.position.z + 0.05; yaw = 0.4; mode = f >= F.CHAND ? 'beg' : 'sleep'; expr = f >= F.CHAND ? 'happy' : 'sleepy'; }
      else if (f < 510) { mode = 'beg'; yaw = -1.1; lift = (f % 10) < 5 ? 1 : 0; expr = f >= F.MACH4 + 8 ? 'sad' : 'happy'; look = 0.3; }
      else if (f < 772) { x = 1.8; y = Y; z = -4.6; yaw = -0.4; mode = f >= F.WIND - 4 && f < F.WIND + 20 ? 'jump' : 'sit'; expr = f < 725 ? 'neutral' : 'sad'; }
      else if (f < 950) { mode = f >= F.CROUCH - 3 ? 'beg' : 'sit'; lift = f >= F.CROUCH - 3 ? 0.6 : 0; yaw = -1.15; expr = f >= F.CROUCH - 3 ? 'happy' : 'neutral'; }
      else if (f < 1113) { yaw = f >= F.POINTED ? -0.2 : -1.15; mode = f >= F.FIRST && f < F.FIRST + 10 ? 'jump' : 'sit'; expr = f >= F.FIRST ? 'shock' : 'happy'; }
      else if (f < 1232) { yaw = 0.2; mode = 'sit'; expr = 'sad'; }
      else { const W = K.walkPath(f, F.PEANUT14 - 6, [[BIN[0], -6.9], [0.2, -5.6], [-1.6, -4.6], [-4.5, -4.0]], 1.0); x = W.x; z = W.z; y = Y; yaw = W.yaw; mode = W.moving ? 'walk' : 'stand'; expr = 'happy'; if (f < F.PEANUT14 - 6) { x = BIN[0]; y = BIN[1] + 0.85; z = BIN[2]; mode = 'jump'; } }
      PEANUT.set(f, { mode, x, y, z, yaw, expr, lift, look }); PEANUT.root.visible = vis; }
    const PP = () => PEANUT.root.position;
    // cat sleeping on the bank step (night), stretching by day
    CAT.set(f, { mode: NIGHT ? 'sleep' : 'sit', x: -2.2, y: Y + 0.5, z: -7.6, yaw: 0.5, expr: NIGHT ? 'sleepy' : 'neutral' }); CAT.root.visible = DAYPART !== 'doors' && DAYPART !== 'door2';
    // ---------- Monty ----------
    const pail = (on) => { PAIL.visible = on; if (on) { const v = hp(MONTY, 'L'); PAIL.position.set(v.x, v.y - 0.3, v.z + 0.05); } };
    PAIL.visible = false; TWENTY.visible = false;
    if (DAYPART === 'hook') { MONTY.set(T.act(f, [[0, 'reach', { expr: 'gloat', L: [0.45, 0.25, 'open'], R: [0.6, -0.1, 'open'] }], [F.FORTY - 3, 'cheer', { expr: 'laugh', L: [0.45, 0.25, 'open'] }], [F.CARDS0, 'reach', { expr: 'smug', L: [0.45, 0.25, 'open'], R: [0.5, 0.1, 'open'] }]], { seed: 3, blink: blink(3) }), { x: -0.55, y: Y, z: -6.6, yaw: 0.5 }); MONTY.root.visible = true; pail(true); }
    else if (DAYPART === 'doors') { const d = DOOR[14], d2 = DOOR[13]; const W = K.walkPath(f, F.TWENTY - 2, [[d[0], 7.0], [d[0] - 2.2, 6.4], [d2[0], 7.0]], 1.3);
      MONTY.set(T.act(f, [[122, 'show', { expr: 'smug', R: [0.75, -0.15, 'open'], L: [0.4, 0.4, 'open'] }], [F.SOLD - 3, 'reach', { expr: 'grin', R: [0.7, 0.05, 'open'] }], [F.TWENTY - 2, 'walk', { expr: 'gloat', R: [0.5, 0.5, 'money'] }]], { seed: 3, blink: blink(3), phase: (f / 30 * 1.6) % 1 }), { x: W.x, y: Y, z: W.z, yaw: f < F.TWENTY - 2 ? 0 : W.yaw }); MONTY.root.visible = true; pail(true); }
    else if (DAYPART === 'flash') { MONTY.set(T.act(f, [[204, 'hips', { expr: 'smug', L: [0.45, 0.25, 'open'] }], [F.BECAUSE - 3, 'point', { expr: 'gloat', L: [0.45, 0.25, 'open'] }], [F.CAME, 'hips', { expr: 'smug', L: [0.45, 0.25, 'open'] }]], { seed: 3, blink: blink(3) }), { x: -1.5, y: Y, z: -6.0, yaw: 0.9 }); MONTY.root.visible = true; pail(true); }
    else if (DAYPART === 'door2') { const d = DOOR[12]; MONTY.set(T.act(f, [[306, 'show', { expr: 'grin', R: [0.8, -0.1, 'open'], talk: true }], [F.GRIN - 3, 'show', { expr: 'gloat', R: [0.8, -0.1, 'open'] }]], { seed: 3, blink: blink(3) }), { x: d[0] - 0.3, y: Y, z: 7.0, yaw: 1.2 }); MONTY.root.visible = true; }
    else if (f < 428) { MONTY.set(T.act(f, [[345, 'point', { expr: 'gloat' }], [F.BOAT - 2, 'celebrate', { expr: 'laugh' }], [F.CHAND - 3, 'pointUp', { expr: 'grin' }]], { seed: 3, blink: blink(3) }), { x: -0.6, y: Y, z: -3.9, yaw: f < F.CHAND - 3 ? 1.9 : -1.4 }); MONTY.root.visible = true; }
    else if (f < 510) { MONTY.set(T.act(f, [[428, 'cross', { expr: 'deadpan' }], [F.MACH4 + 6, 'facepalm', { expr: 'pained' }]], { seed: 3, blink: blink(3) }), { x: -1.5, y: Y, z: -5.8, yaw: 0.7 }); MONTY.root.visible = true; }
    else if (f < 610) { MONTY.set(T.act(f, [[510, 'hips', { expr: 'smug' }], [F.VELVET - 3, 'show', { expr: 'gloat', R: [0.8, 0.0, 'open'] }]], { seed: 3, blink: blink(3) }), { x: 1.4, y: Y, z: -5.0, yaw: -0.4 }); MONTY.root.visible = true; }
    else if (f < 725) { MONTY.set(T.act(f, [[610, 'hips', { expr: 'smug' }], [F.N212 + 8, 'shrug', { expr: 'nervous' }], [F.BLAMED - 3, 'pointUp', { expr: 'smug' }], [F.WIND - 2, 'shrug', { expr: 'deadpan' }]], { seed: 3, blink: blink(3) }), { x: -1.2, y: Y, z: -4.8, yaw: -0.7 }); MONTY.root.visible = true; }
    else if (f < 772) { MONTY.set(T.act(f, [[725, 'sit', { expr: 'smug', R: [0.5, 0.2, 'money'] }], [F.RIGHT - 3, 'sit', { expr: 'gloat', R: [0.6, -0.3, 'money'], talk: true }]], { seed: 3, blink: blink(3) }), { x: 3.4, y: Y, z: -4.6, yaw: -0.5, seat: 0.38 }); MONTY.root.visible = true; }
    else if (f < 1232) { const by = f >= F.WHISPER - 4 ? 1 : 0; MONTY.set(T.act(f, [[772, 'sneak', { expr: 'smug' }], [F.LOST9 - 3, 'reach', { expr: 'gloat', R: [0.8, 0.05, 'open'], talk: true }], [F.FIRST, 'shock', { expr: 'shock' }], [F.WAITED, 'reach', { expr: 'nervous', R: [0.8, 0.05, 'open'] }], [F.POINTED + 2, 'reach', { expr: 'scared', R: [0.8, 0.05, 'open'] }], [F.NO12, 'facepalm', { expr: 'pained' }], [F.GIVE, 'shrug', { expr: 'sad' }]], { seed: 3, blink: blink(3) }),
      { x: LAMPP[0] + 0.4 + by * 0.6, y: Y, z: LAMPP[2] - 0.9, yaw: 1.0 }); MONTY.root.visible = true; }
    else { const slip = TOTAL - 8; const k = f < slip ? [[1232, 'walk', { expr: 'sad' }]] : [[slip, 'fall', { expr: 'dazed' }]]; const W = K.walkPath(f, 1232, [[LAMPP[0] + 1.0, LAMPP[2] - 0.9], [-0.6, -5.7]], 0.55);
      MONTY.set(T.act(f, k, { seed: 3, blink: blink(3), phase: (f / 30 * 1.4) % 1 }), { x: W.x, y: Y, z: W.z, yaw: W.yaw }); MONTY.root.visible = true; }
    // ---------- the PJ owner at the door (breakfast) ----------
    if (DAYPART === 'doors' || DAYPART === 'door2') { const d = DAYPART === 'doors' ? DOOR[14] : DOOR[12]; const k = DAYPART === 'doors' ? [[122, 'shock', { expr: 'confused' }], [F.SOLD, 'reach', { expr: 'shock', R: [0.75, 0.0, 'open'] }], [F.TWENTY - 4, 'show', { expr: 'pained', R: [0.75, -0.05, 'money'] }]] : [[306, 'shock', { expr: 'shock' }], [F.GRIN, 'facepalm', { expr: 'pained' }]];
      PJ.set(T.act(f, k, { seed: 12, blink: blink(12) }), { x: d[0] + 0.15, y: Y, z: 7.8, yaw: Math.PI - 0.15 }); PJ.root.visible = true; }
    // ---------- customers (hook + flashback), the queue (day), extras ----------
    Q.forEach((q, k) => { if (DAYPART === 'hook' || DAYPART === 'flash') { const t0 = (DAYPART === 'hook' ? 30 : F.GRAB - 10) + k * 26; const W = K.walkPath(f, t0, [[0.1, -6.9], [-1.0, -5.6], [-4.5, -4.6], [-9, -4.4]], DAYPART === 'flash' ? 2.4 : 1.4);
        if (f < t0) { q.set(T.act(f, [[0, 'idle', { expr: 'neutral' }]], { seed: 30 + k, blink: blink(30 + k) }), { x: -0.1 + k * 0.7, y: Y, z: -6.2 + k * 0.5, yaw: Math.PI - 0.3 }); q.root.visible = false; }
        else { q.set(T.act(f, [[t0, DAYPART === 'flash' ? 'run' : 'walk', { expr: 'grin', R: [0.35, 0.3, 'money'] }]], { seed: 30 + k, blink: blink(30 + k), phase: (f / 30 * (DAYPART === 'flash' ? 2.4 : 1.5)) % 1 }), { x: W.x, y: Y, z: W.z, yaw: W.yaw }); q.root.visible = !W.done && (DAYPART === 'flash' || k < 2); } }
      else if (DAYPART === 'day' && f >= 510 && f < 772) { const u = e3((f - F.OPENED) / 20); q.set(T.act(f, [[0, ['phone', 'cross', 'idle', 'think'][k], { expr: ['neutral', 'confused', 'deadpan', 'sad'][k] }], [F.N212, 'shock', { expr: 'shock' }], [F.N212 + 30, ['phone', 'cross', 'idle', 'think'][k], { expr: 'stern' }]], { seed: 30 + k, blink: blink(30 + k) }), { x: 1.9 - k * 0.95 - (1 - u) * 3, y: Y, z: -5.0 - (k % 2) * 0.15, yaw: Math.PI / 2 + 0.2 }); q.root.visible = f >= F.OPENED - 10; } });
    // ---------- Dot, Ruth, the old lady ----------
    if (DAYPART === 'day' && f >= 510) { DOT.set(T.act(f, [[510, 'wave', { expr: 'grin' }], [F.VELVET - 3, 'show', { expr: 'proud', R: [0.7, -0.1, 'open'] }], [F.N212, 'shock', { expr: 'nervous' }], [725, 'write', { expr: 'smile' }]], { seed: 8, blink: blink(8) }), { x: 3.4, y: Y, z: -6.9, yaw: 0.1 }); DOT.root.visible = true; }
    if (f >= 610 && f < 725) { RUTH.set(T.act(f, [[610, 'point', { expr: 'stern' }], [F.N212 - 3, 'pointUp', { expr: 'angry' }], [F.BLAMED, 'cross', { expr: 'stern' }], [F.WIND + 6, 'facepalm', { expr: 'pained' }]], { seed: 21, blink: blink(21) }), { x: -3.0, y: Y, z: -5.6, yaw: 0.6 }); RUTH.root.visible = true; }
    UMB.visible = false;
    if (f >= 772) { const W = K.walkPath(f, F.RAINY - 10, [[-7.5, -3.9], [-3.0, -4.9], [-0.15, -6.75]], 1.0);
      const k = [[772, 'walk', { expr: 'neutral' }], [F.USED - 2, 'reach', { expr: 'deadpan', R: [0.55, 0.15, 'open'] }], [F.PUSHED - 4, 'reach', { expr: 'deadpan', R: [0.62, 0.22, 'open'] }], [F.TOOK - 3, 'reach', { expr: 'deadpan', R: [0.6, 0.05, 'open'] }], [F.CASH11 - 3, 'reach', { expr: 'deadpan', R: [0.55, -0.15, 'money'] }], [F.POINTED - 3, 'point', { expr: 'stern', R: [0.92, 0.2, 'point'] }], [F.GIVE, 'idle', { expr: 'smile' }], [F.PAYS - 6, 'reach', { expr: 'smile', R: [0.55, 0.3, 'open'] }]];
      let x = W.x - 0.8 * sm(F.POINTED - 8, F.POINTED + 6, f) * (f < 1232 ? 1 : 0), z = W.z, yaw = f < F.USED - 6 ? W.yaw : Math.PI; if (f >= F.POINTED - 4 && f < F.THATS) yaw = Math.PI + 1.0; if (f >= 1232) { const W2 = K.walkPath(f, F.PEANUT14, [[-0.15, -6.75], [-1.8, -4.9], [-6.0, -4.0]], 0.9); x = W2.x; z = W2.z; yaw = f > F.PEANUT14 ? W2.yaw : Math.PI; if (W2.moving) k.push([F.PEANUT14, 'walk', { expr: 'smile' }]); }
      LADY.set(T.act(f, k, { seed: 17, blink: blink(17), phase: (f / 30 * 1.3) % 1 }), { x, y: Y, z, yaw }); LADY.root.visible = true;
      UMB.visible = true; const v = hp(LADY, 'L'); UMB.position.set(v.x, v.y - 0.1, v.z); UMB.rotation.set(0, 0, 0.1); }
    // ---------- cards fishing (hook + flashback): arcs from the slot into Monty's pail ----------
    CARDS.forEach((c, k) => { const per = 14, on = DAYPART === 'hook' || (DAYPART === 'flash' && f >= F.BECAUSE); const t0 = (DAYPART === 'flash' ? F.BECAUSE : -200); const ph = f < t0 ? -1 : (((f - t0) + k * 7) % 98) / per;
      c.visible = on && ph >= 0 && ph < 1 && PAIL.visible; if (!c.visible) return; const p = PAIL.position;
      c.position.set(lerp(SLOT[0], p.x, ph), lerp(SLOT[1], p.y + 0.35, ph) + Math.sin(Math.PI * ph) * 1.1, lerp(-7.62, p.z, ph)); c.rotation.set(ph * 9, ph * 4, ph * 6); });
    // the card in the slot / the card-first moment, the cash
    { let cv = false, cp = [SLOT[0], SLOT[1], -7.68], cr = [0, 0, 0];
      if (DAYPART === 'flash' && f < 288) { cv = true; cp = [SLOT[0], SLOT[1], -7.6]; }
      if (f >= F.USED && f < F.PUSHED - 4) { cv = f >= F.USED + 8 && f < F.USED + 20; cp = [SLOT[0], SLOT[1], lerp(-7.5, -7.68, (f - F.USED - 8) / 12)]; }
      if (f >= F.PUSHED - 4 && f < F.TOOK) { cv = true; cp = [SLOT[0], SLOT[1], lerp(-7.7, -7.56, e3((f - F.PUSHED + 4) / 10))]; }
      if (f >= F.TOOK && f < F.CASH11 + 6) { cv = true; const v = hp(LADY); cp = [v.x, v.y + 0.04, v.z]; cr = [0.3, 0.4, 0.2]; }
      CARDOUT.visible = cv; CARDOUT.scale.setScalar(1.5); CARDOUT.position.set(...cp); CARDOUT.rotation.set(...cr);
      let bv = (DAYPART === 'flash' && f < F.RAN) || (f >= F.WAITED - 6 && f < F.CASH11 + 20) || (DAYPART === 'hook' && f % 60 < 20); let bp = [CASHS[0], CASHS[1], lerp(-7.75, -7.55, e3((f - F.WAITED + 6) / 12))];
      if (DAYPART === 'flash') bp = [CASHS[0], CASHS[1], -7.55]; if (DAYPART === 'hook') bp = [CASHS[0], CASHS[1], -7.6];
      if (f >= F.CASH11 - 2 && f < F.CASH11 + 20) { const v = hp(LADY); bp = [v.x, v.y, v.z]; }
      CASHB.visible = bv; CASHB.position.set(...bp); }
    // screen states + slot light blink
    SCREEN.material = f >= F.PUSHED - 4 && f < F.WAITED ? SM.takecard : f >= F.WAITED && f < F.THATS ? SM.cashwait : (f >= 428 && f < 510) ? (f >= F.MACH4 ? SM.nobanana : SM.banana) : (DAYPART === 'flash' && f < F.RAN) ? SM.cash : SM.welcome;
    SLOTL.visible = (f % 12) < 7;
    // ---------- props on their words ----------
    { const u = e3((f - F.BOAT + 14) / 18); BOAT.visible = f >= 345 && f < 428; BOAT.position.set(lerp(14, 3.2, u), 0, -1.9); BOAT.userData.wheels.forEach((w) => (w.rotation.z = -BOAT.position.x / 0.3)); }
    { const u = e3((f - F.CHAND + 8) / 14); CHAND.visible = f >= 345 && f < 772; CHAND.position.set(LAMPP[0] + 0.7, lerp(6.5, 2.6, u) + (u >= 1 ? Math.sin(f * 0.2) * 0.02 : 0), LAMPP[2] - 0.2); CHAND.rotation.y = f * 0.01; }
    BED.visible = f >= 345 && f < 772;
    { const u = e3((f - F.OPENED + 8) / 16); BOOTH.visible = f >= 510 && f < 772; BOOTH.position.set(lerp(9, 3.4, u), Y, -6.4); }
    { const u = e3((f - F.VELVET + 6) / 12); ROPE.visible = f >= F.VELVET - 6 && f < 772; ROPE.position.set(2.4, Y + (1 - u) * 1.5, -4.45); }
    { const u = e3((f - F.COUNTED + 8) / 12); EASEL.visible = f >= 610 && f < 772; EASEL.position.set(-3.9, Y, -6.6); EASEL.rotation.set(-(1 - u) * 1.4, 0.35, 0); }
    CHAIR.visible = f >= 725 && f < 772; CHAIR.position.set(3.4, Y, -4.6); CHAIR.rotation.y = -0.5;
    CASHSTACK.visible = CHAIR.visible; CASHSTACK.position.set(2.7, Y + 0.02, -4.1);
    BANANA.visible = f >= F.PAYS - 6; if (BANANA.visible) { const v = hp(LADY); const h = PEANUT.head.getWorldPosition(new THREE.Vector3()); const u = sm(F.PAYS, F.BANANAS, f); BANANA.position.set(lerp(v.x, h.x + 0.1, u), lerp(v.y, h.y - 0.1, u), lerp(v.z, h.z + 0.1, u)); BANANA.rotation.z = 0.5; }
    PEEL.visible = f >= F.BANANAS - 2; { const u = e3((f - F.BANANAS + 2) / 10); PEEL.position.set(lerp(-1.4, -0.75, u), Y + 0.01 + Math.sin(Math.PI * u) * 0.6, lerp(-4.8, -5.55, u)); PEEL.rotation.y = f * 0.3 * (1 - u); }
    // wind gag: leaves blow across on "wind"
    LEAFX.forEach((l, k) => { const u = (f - F.WIND + 6 - k * 2) / 24; l.visible = u > 0 && u < 1; l.position.set(lerp(-6, 3, u), Y + 0.6 + Math.sin(u * 9 + k) * 0.4 + k * 0.12, -4.9 + (k % 3) * 0.3); l.rotation.set(f * 0.3 + k, f * 0.2, k); });
    // explainer holo
    { const on = f >= F.NO12 - 4 && f < F.THATS + 10; HOLO.visible = on; HOLO.scale.setScalar(on ? sm(F.NO12 - 4, F.NO12 + 6, f) : 0.01); TR1.show(on ? sm(F.NO12, F.NO12 + 12, f) : 0); TR2.show(on ? sm(F.CASH12 - 2, F.CASH12 + 14, f) : 0); }
    // lamps: night = all on; day = off
    LAMPS.street.base = NIGHT ? 16 : 0; LAMPS.street.glow.visible = NIGHT; LAMPS.atm.base = NIGHT ? 7 : 1.5; LAMPS.bank.base = NIGHT ? 8 : 0; LAMPS.porch.base = DAYPART === 'doors' ? 6 : NIGHT ? 6 : 0; LAMPS.porch.glow.visible = NIGHT || DAYPART === 'doors';
    if (RAIN) K.rain(f, [0, 1, -5.5], { area: 16, count: 900, speed: 12, alpha: 0.4 });
    if (f >= F.FIRST && f < F.FIRST + 6) K.sparks(f, F.FIRST, F.FIRST + 6, [SLOT[0], SLOT[1], -7.56], { rate: 10, speed: 1.2, dir: [0, 0.3, 1] });
    K.puff(f, F.BOAT + 2, 3.2, -1.9, 9, 0.5); K.puff(f, TOTAL - 8, -0.6, -5.6, 9, 0.5, '#9aa8b8'); K.puff(f, F.OPENED + 8, 3.4, -6.0, 7, 0.4);

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P2 = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y - 0.35, p.z], [p.x, p.y + h, p.z]]; };
    const PN = () => { const p = PP(); return [[p.x - 0.5, p.y - 0.3, p.z - 0.5], [p.x + 0.5, p.y + 1.0, p.z + 0.5]]; };
    const ATMP = [[-0.65, 0.3, -7.7], [0.65, 2.5, -7.7]];
    if (sh(0, 62)) {               // 1. hook: Peanut fishes cards from the slot, they arc into Monty's pail (full, push)
      cam = K.fit([...P2(MONTY), ...PN(), ...ATMP], { yaw: lerp(84, 90, u), pitch: 8, fov: 40 * K.push(u, 0.06), margin: 1.12, maxDist: 6 });
    } else if (sh(62, 122)) {      // 2. glide out + up: the customers walking off counting cash, the cards flying, FORTY
      cam = K.fit([...P2(MONTY), ...ATMP, [-4.5, 0, -4.6], [-4.5, 2.0, -4.6]], { yaw: lerp(100, 116, e3(u)), pitch: lerp(10, 18, e3(u)), fov: 44, margin: 1.05, maxDist: 9 });
    } else if (sh(122, 166)) {     // 3. MIST: breakfast — Monty at a front door holding up a card (full)
      cam = K.fit([...P2(MONTY), ...P2(PJ), [DOOR[14][0], 2.6, 8]], { yaw: lerp(-112, -100, u), pitch: 8, fov: 40, margin: 1.15, maxDist: 6 });
    } else if (sh(166, 204)) {     // 4. twenty dollars each: he walks to the next door, cash in hand (track)
      { const p = MONTY.root.position; cam = { pos: [p.x + lerp(2.2, 1.6, u), 1.9, p.z - 5.2], look: [p.x - 0.4, 1.15, p.z + 0.2], fov: 44 }; }
    } else if (sh(204, 252)) {     // 5. MIST (night): folks grab their cash and RUN (wide, glide follows them)
      cam = K.fit([...ATMP, ...P2(Q[0]), ...P2(Q[1]), ...P2(MONTY)], { yaw: lerp(104, 92, e3(u)), pitch: 10, fov: 42, margin: 1.05, maxDist: 8 });
    } else if (sh(252, 288)) {     // 6. insert: a forgotten card sticks out of the slot, blinking, and Peanut's paw reaches (macro)
      cam = { pos: [SLOT[0] - 0.35, SLOT[1] + 0.3, -6.85 + u * 0.08], look: [SLOT[0], SLOT[1] - 0.05, -7.65], fov: 42 }; dof = { focus: 0.95, cinf: 16 };
    } else if (sh(288, 306)) {     // 7. whip: cards stream into the pail (low, motion blur)
      cam = K.fit([...P2(MONTY), ...ATMP, ...PN()], { yaw: lerp(60, 84, u), pitch: 4, fov: 42, margin: 1.1, maxDist: 6 }); cam.mb = 1;
    } else if (sh(306, 345)) {     // 8. "Lost something?" — reaction close on Monty's grin at another door (morning)
      const p = MONTY.root.position; cam = K.fit([[p.x, Y + 0.5, p.z], [p.x, Y + 2.0, p.z], [p.x + 0.4, Y + 1.6, p.z + 0.8]], { yaw: lerp(-28, -36, u), pitch: 4, fov: 38 * K.push(u, 0.08), margin: 1.3, maxDist: 3.5 }); dof = { focus: 2.4, cinf: 10 };
    } else if (sh(345, 388)) {     // 9. the motorboat slides in on its trailer (wide, low)
      cam = K.fit([...P2(MONTY), [4.8, 0, -1.9], [1.6, 1.7, -1.9], [BOAT.position.x + 1.6, 1.2, -1.9]], { yaw: lerp(118, 106, e3(u)), pitch: 6, fov: 42, margin: 1.05, maxDist: 9 }); dof = { focus: 6, cinf: 5 };
    } else if (sh(388, 428)) {     // 10. the chandelier lowers over Peanut's basket bed (tilt down)
      cam = K.fit([...PN(), [CHAND.position.x, CHAND.position.y + 0.4, CHAND.position.z], ...P2(MONTY), [LAMPP[0], 4.2, LAMPP[2]]], { yaw: lerp(64, 72, u), pitch: lerp(14, 6, e3(u)), fov: 42, margin: 1.08, maxDist: 7 });
    } else if (sh(428, 472)) {     // 11. Peanut presses every button for a banana (full on Peanut + machine)
      cam = K.fit([...PN(), ...ATMP, ...P2(MONTY)], { yaw: lerp(72, 80, u), pitch: 8, fov: 40 * K.push(u, 0.06), margin: 1.18, maxDist: 6 });
    } else if (sh(472, 510)) {     // 12. insert: the screen — BANANA? -> NO BANANAS (push)
      cam = { pos: [0.1, 1.72, -6.4 + u * 0.1], look: [0, 1.66, -7.65], fov: 40 }; dof = { focus: 1.3, cinf: 18 };
    } else if (sh(510, 560)) {     // 13. the Lost Card Office slides in, Dot waves, the queue forms (wide)
      cam = K.fit([...P2(DOT), ...P2(Q[3]), [3.4, 2.7, -6.4], [5.0, 0, -6.4], ...P2(MONTY)], { yaw: lerp(108, 98, e3(u)), pitch: 10, fov: 44, margin: 1.05, maxDist: 9 });
    } else if (sh(560, 610)) {     // 14. track along the velvet rope and the queue
      cam = K.fit([...P2(Q[0]), ...P2(Q[3]), [2.4, 1.0, -4.45], ...P2(DOT)], { yaw: lerp(66, 78, u), pitch: 8, fov: 42, margin: 1.08, maxDist: 8 });
    } else if (sh(610, 662)) {     // 15. bank manager Ruth and the board: 212 (full, punch on the number)
      cam = K.fit([...P2(RUTH), [-3.9, 2.0, -6.6], [-3.9, 0, -6.6], ...P2(MONTY)], { yaw: lerp(78, 70, u), pitch: 8, fov: 40 * K.punch(f, F.N212, 0.14, 6), margin: 1.1, maxDist: 6 });
    } else if (sh(662, 725)) {     // 16. Monty blames the wind: leaves blow past (two-shot, side)
      cam = K.fit([...P2(MONTY), ...P2(RUTH), ...PN()], { yaw: lerp(116, 108, u), pitch: 6, fov: 42, margin: 1.12, maxDist: 6 });
    } else if (sh(725, 768)) {     // 17. "Nobody forgets their money, right?" — Monty lounging with cash (medium push)
      cam = K.fit([...P2(MONTY, 1.4), [2.6, Y, -4.1], [4.2, 1.6, -4.6], ...P2(DOT)], { yaw: lerp(100, 92, u), pitch: 6, fov: 40 * K.push(u, 0.08), margin: 1.12, maxDist: 6 });
    } else if (sh(768, 850)) {     // 18. MIST: one rainy night — the quiet old lady walks to the machine (wide, track)
      cam = K.fit([...P2(LADY), ...ATMP, [LAMPP[0], 4.0, LAMPP[2]]], { yaw: lerp(122, 100, e3(u)), pitch: 12, fov: 44, margin: 1.05, maxDist: 9 });
    } else if (sh(850, 896)) {     // 19. "Lost something?" Monty whispers from behind the lamp post (full)
      cam = K.fit([...P2(MONTY), ...P2(LADY), [LAMPP[0], 2.2, LAMPP[2]]], { yaw: lerp(150, 140, u), pitch: 8, fov: 40, margin: 1.12, maxDist: 6 });
    } else if (sh(896, 950)) {     // 20. Peanut crouched by the slot like a goalkeeper (low, push)
      cam = K.fit([...PN(), ...P2(LADY), [SLOT[0], SLOT[1], -7.7]], { yaw: lerp(58, 64, u), pitch: 4, fov: 40 * K.push(u, 0.06), margin: 1.3, maxDist: 6 }); dof = { focus: 3.2, cinf: 7 };
    } else if (sh(950, 994)) {     // 21. insert: the machine pushes her card out FIRST (macro, punch)
      cam = { pos: [0.95, 1.65, -6.55 - u * 0.1], look: [0.25, 1.45, -7.7], fov: 40 * K.punch(f, F.PUSHED, 0.12, 6) }; dof = { focus: 1.5, cinf: 16 };
    } else if (sh(994, 1039)) {    // 22. Peanut and Monty, shocked; the cash waits (full, shake)
      cam = ofs(K.fit([...PN(), ...P2(LADY), ...P2(MONTY), ...ATMP], { yaw: lerp(84, 78, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 9 }), shk(F.FIRST, 0.03));
    } else if (sh(1039, 1080)) {   // 23. she takes the card, then the cash (over her shoulder)
      cam = K.fit([...P2(LADY), ...ATMP, ...PN()], { yaw: lerp(60, 68, u), pitch: 10, fov: 40, margin: 1.12, maxDist: 5 });
    } else if (sh(1080, 1113)) {   // 24. she points at Monty's empty hand (full two-shot, hard cut)
      cam = K.fit([...P2(LADY), ...P2(MONTY)], { yaw: lerp(66, 60, u), pitch: 8, fov: 40, margin: 1.15, maxDist: 7 });
    } else if (sh(1113, 1148)) {   // 25. x-ray: no card, no cash — card path first, cash waits behind (front, glow)
      cam = { pos: [lerp(0.9, 0.5, u), 1.85, -5.3], look: [0, 1.4, -7.8], fov: 42 }; dof = { focus: 2.8, cinf: 8 };
    } else if (sh(1148, 1196)) {   // 26. that's how: crane up over the rainy street (wide)
      cam = K.fit([...P2(LADY), ...P2(MONTY), ...ATMP, [-6, 0, -3], [5, 5, -8]], { yaw: lerp(96, 88, u), pitch: lerp(12, 24, e3(u)), fov: 46, margin: 1.02, maxDist: 11 });
    } else if (sh(1196, 1232)) {   // 27. insert-ish: the lady tucks her card away, Monty sulks (medium)
      cam = K.fit([...P2(LADY), ...PN()], { yaw: lerp(70, 62, u), pitch: 6, fov: 40, margin: 1.2, maxDist: 4 });
    } else if (sh(1232, 1296)) {   // 28. Peanut quits: walks off under her umbrella with a banana (track)
      cam = K.fit([...P2(LADY), ...PN(), ...P2(MONTY)], { yaw: lerp(120, 106, u), pitch: 10, fov: 42, margin: 1.08, maxDist: 8 });
    } else {                       // 29. the peel lands; Monty steps on it — ends on the fall (punch + shake)
      cam = ofs(K.fit([...P2(MONTY), [-0.75, Y, -5.55], ...P2(LADY), ...PN()], { yaw: lerp(84, 76, u), pitch: 10, fov: 42 * K.punch(f, TOTAL - 8, 0.16, 6), margin: 1.08, maxDist: 7 }), shk(TOTAL - 8, 0.05));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- graphics ----------
    K.mist(f, 116, 12); K.mist(f, 198, 12); K.mist(f, 300, 12); K.mist(f, 766, 12);
    K.badge(f, F.FORTY, '40 CARDS A NIGHT', { sx: 0.42, sy: 0.16 }, { icon: 'warn', f1: 122 });
    K.badge(f, F.TWENTY, '$20 EACH', { sx: 0.42, sy: 0.16 }, { icon: 'coin', f1: 204 });
    K.badge(f, F.N212, '212 LOST CARDS', { sx: 0.42, sy: 0.16 }, { style: 'stamp', icon: 'up', f1: 725 });
    K.badge(f, F.FIRST, 'CARD FIRST', { sx: 0.42, sy: 0.16 }, { icon: 'check', f1: 1080 });
    K.badge(f, F.NO12, 'NO CARD = NO CASH', { sx: 0.42, sy: 0.16 }, { style: 'stamp', icon: 'x', f1: 1196 });
    K.emote(f, F.FISHED, 'heart', () => [PP().x, PP().y + 1.0, PP().z], { dur: 24 });
    K.emote(f, F.SOLD, 'qbang', PJ, { dur: 26 });
    K.emote(f, F.MACH4 + 8, 'anger', () => [PP().x, PP().y + 1.0, PP().z], { dur: 26 });
    K.emote(f, F.WIND, 'sweat', MONTY, { dur: 24 });
    K.emote(f, F.FIRST + 2, 'qbang', MONTY, { dur: 26, size: 1.15 });
    K.emote(f, F.BANANAS, 'heart', () => [PP().x, PP().y + 1.0, PP().z], { dur: 26 });
    K.emote(f, TOTAL - 6, 'stars', MONTY, { dur: 10 });
    // ---------- light: night (warm lamp pools + cool cash-machine glow), morning, golden day, rainy night ----------
    const Lt = NIGHT ? K.light('night', { az: 150, el: 35, hemi: 0.7, sunI: 0.9, exposure: 1.4, sat: 0.95, ink: 0.55, cardTint: '#fff0e0', fogNear: 18, fogFar: 70, skyTop: RAIN ? '#0a0e1a' : '#0a1028', skyHor: RAIN ? '#2a3040' : '#2a3460' })
      : DAYPART === 'doors' || DAYPART === 'door2' ? K.light('morning', { az: 290, el: 22, exposure: 1.2, sat: 0.82, ink: 0.5 })
      : K.light('golden', { az: 70, el: 32, exposure: 1.12, sat: 0.95, ink: 0.5 });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
