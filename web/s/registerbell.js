// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Shops Started Ringing a Bell on Every Sale" — invented story, engine 11: The Loophole (SCRIPTS.md §000).
// Waiter Vinnie ("Sock it away!") pockets every pie sale in his jingling socks while Mabel bakes in the back. He buys a gold
// tooth, a velvet hat and a pony; cousin Rico joins in knee socks; by Friday they sell the chairs. "Mice. With forks."
// One snowy night a brass box appears; a silent old man pays and points. DING: the bell rings into the kitchen and the price
// pops up for everyone. Vinnie washes dishes, Muffin the cat gets the cream. "And that's how the cash register got its ding."
// Real why: early registers rang a bell and showed the price on every sale so owners could hear (and customers see) each one.
import { TOTAL, LINES, wf } from './registerbell_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, VIN, RICO, MABEL, OLD, MAYOR, CUST = [], CAT, PONY, MICE = [], FORKS = [], REG = {}, COINS = [], STOOLS = [], CHAIRS = [], JAR, CREAM, VHAT, CAKE, LEDGER, SNOW = [], WAVE, RINGS = [], SOCKLINE, BUB = [], CHAIRC;
const CTR = { x0: -5, x1: 3, z: -2.2, y: 1.05 };   // counter top
const REGP = [1.6, CTR.y, -2.25];                   // register on the counter
const KIT = [-1.0, 0, -8.0];                         // Mabel at the kitchen oven

function canvasTex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4; return t; }

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { SOLD: W(0, 'sold'), PIE: W(0, 'pie'), SOCKS: W(0, 'socks'), JING: W(0, 'jingling'), THREE: W(1, 'three'), PIES: W(1, 'pies'), BROKE: W(1, 'broke'),
      NOBODY: W(2, 'nobody'), COUNTED: W(2, 'counted'), BAKED: W(2, 'baked'), BACK: W(2, 'back'), MUFFIN: W(2, 'muffin'), CREAM: W(2, 'cream'),
      BOUGHT: W(3, 'bought'), GOLD: W(3, 'gold'), TOOTH: W(3, 'tooth'), VELVET: W(3, 'velvet'), HAT: W(3, 'hat'), PONY: W(3, 'pony'),
      SOCK4: LINES[4][0], WINK: W(4, 'winked'), COFFEE: W(4, 'coffee'), PIE4: W(4, 'pie'), MAYOR: W(4, 'mayor'), CAKE: W(4, 'cake'),
      RICO: W(5, 'rico'), JOINED: W(5, 'joined'), SOCKS5: W(5, 'socks'), KNEES: W(5, 'knees'),
      FRIDAY: W(6, 'friday'), CHAIRS: W(6, 'chairs'), CUSTOMERS: W(6, 'customers'), STANDING: W(6, 'standing'),
      MCOUNT: W(7, 'counted'), PIES7: W(7, 'pies'), TWO: W(7, 'two'), DOLLARS: W(7, 'dollars'), SAID: W(7, 'said'), MICE: W(7, 'said') - 14,
      HOW: W(8, 'how'), CATCH: W(8, 'catch'), THIEF: W(8, 'thief'), KITCHEN: W(8, 'kitchen'),
      SNOWY: W(9, 'snowy'), BOX: W(9, 'box'), APPEARED: W(9, 'appeared'),
      QUIET: W(10, 'quiet'), PAID: W(10, 'paid'), WHISP: W(10, 'whispered'), SOCK10: W(10, 'paid') + 14,
      NOTHING: W(11, 'nothing'), POINTED: W(11, 'pointed'),
      DING: W(12, 'ding'), BELL: W(12, 'bell'), RANG: W(12, 'rang'), KITCH2: W(12, 'kitchen'), PRICE: W(12, 'price'), POPPED: W(12, 'popped'), EVERYONE: W(12, 'everyone'),
      WASHED: W(13, 'washed'), DISHES: W(13, 'dishes'), MUFF2: W(13, 'muffin'), CREAM2: W(13, 'cream'),
      THATS: W(14, 'that'), REGW: W(14, 'register'), DING2: W(14, 'ding') };

    // ================= Mabel's Diner: a warm painted room on a snowy night =================
    const G = K.group();
    const floorT = canvasTex(256, 256, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#2a2a34' : '#efe6d2'; g.fillRect(x * 32, y * 32, 32, 32); } }, [8, 9]);
    K.slab(-8, 8, -0.1, 0, -5, 10, K.toon({ color: '#ffffff', map: floorT, kind: 'grime', amt: 0.2 }), G, false);
    const paper = canvasTex(256, 256, (g) => { g.fillStyle = '#6a3a34'; g.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 32) { g.fillStyle = '#76443c'; g.fillRect(x, 0, 14, 256); }
      for (let y = 16; y < 256; y += 48) for (let x = 7; x < 256; x += 32) { g.fillStyle = '#e8b04a'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } }, [6, 2]);
    const wallM = K.toon({ color: '#ffffff', map: paper, kind: 'plaster', amt: 0.15 }), wain = K.mat('wood', '#5a3420', { detail: 0.5 });
    K.slab(-8.2, -8, 0, 4.2, -5, 10, wallM, G); K.slab(8, 8.2, 0, 4.2, -5, 10, wallM, G); K.slab(-8, 8, 0, 4.2, 10, 10.2, wallM, G);
    K.slab(-8, -1.9, 0, 1.0, -5.0, -4.92, wain, G); K.slab(-0.1, 8, 0, 1.0, -5.0, -4.92, wain, G); K.slab(-7.98, -7.9, 0, 1.0, -5, 10, wain, G); K.slab(7.9, 7.98, 0, 1.0, -5, 10, wain, G); K.slab(-8, 8, 0, 1.0, 9.92, 10.0, wain, G);
    for (const [x0, x1, z0, z1] of [[-8, 8, -4.98, -4.9], [-7.96, -7.88, -5, 10], [7.88, 7.96, -5, 10], [-8, 8, 9.9, 9.98]]) K.slab(x0, x1, 1.0, 1.08, z0, z1, K.gold({ rough: 0.4 }), G);
    K.slab(-8, 8, 4.2, 4.3, -5.2, 10.2, K.mat('wood', '#4a2a18', { detail: 0.6 }), G, false);   // ceiling
    for (let x = -7; x <= 7; x += 2) K.slab(x - 0.08, x + 0.08, 3.98, 4.2, -5, 10, K.mat('wood', '#3a2010'), G, false);   // beams
    // the kitchen doorway (hole in the back wall) — rebuild the back wall around it
    K.slab(-8, -1.9, 0, 4.2, -5.2, -5, wallM, G); K.slab(-0.1, 8, 0, 4.2, -5.2, -5, wallM, G); K.slab(-1.9, -0.1, 2.6, 4.2, -5.2, -5, wallM, G);
    for (const x of [-1.95, -0.05]) K.slab(x - 0.08, x + 0.08, 0, 2.7, -5.05, -4.85, K.mat('wood', '#c89a5a'), G); K.slab(-2.05, 0.05, 2.6, 2.75, -5.05, -4.85, K.mat('wood', '#c89a5a'), G);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.7), S.textMat("MABEL'S DINER", { bg: '#2a1a12', fg: '#ffd27a', w: 680, h: 140, border: true })); sign.position.set(-1.0, 3.35, -4.88); G.add(sign);
    const menu = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.4), S.textMat('PIE 10c|COFFEE 5c|CAKE 50c', { bg: '#1e2a22', fg: '#f4efe4', w: 400, h: 280, border: true })); menu.position.set(-4.6, 2.5, -4.88); G.add(menu);
    const noti = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.8), S.textMat('NO CREDIT|NO CATS', { bg: '#f4ead2', fg: '#7a2e34', w: 280, h: 160, border: true })); noti.position.set(3.4, 2.4, -4.88); G.add(noti);
    // back-bar shelves full of jars, bottles and cups
    const shelfM = K.mat('wood', '#6a4028', { detail: 0.4 });
    for (const sx of [[-7.6, -2.6], [0.6, 7.6]]) for (const y of [1.6, 2.2]) { K.slab(sx[0], sx[1], y - 0.05, y, -4.9, -4.55, shelfM, G);
      for (let x = sx[0] + 0.2, k = 0; x < sx[1] - 0.1; x += 0.28 + hash(x * 9 + y) * 0.12, k++) { const hh = 0.18 + hash(x * 3 + y) * 0.22, col = ['#d84a3a', '#3a8a5a', '#e8b04a', '#4a6aa8', '#f4efe4', '#9a5ac8'][k % 6];
        if (k % 3 === 0) { K.cyl(0.08, 0.08, hh, K.glass({ color: '#d8f0e0', opacity: 0.55 }), x, y, -4.72, G, 14); K.cyl(0.085, 0.085, 0.04, K.paint(col), x, y + hh, -4.72, G, 14); K.cyl(0.07, 0.07, hh * 0.6, K.paint(col, { rough: 0.6 }), x, y, -4.72, G, 12); }
        else if (k % 3 === 1) { K.cyl(0.05, 0.06, hh, K.paint(col), x, y, -4.72, G, 12); K.cyl(0.02, 0.02, 0.1, K.paint(col), x, y + hh, -4.72, G, 8); }
        else { K.cyl(0.07, 0.06, 0.12, K.paint('#f4efe4', { rough: 0.3 }), x, y, -4.72, G, 14); } } }
    // framed pictures on the side walls (a cow, a pie, a mountain) + a clock
    const pics = [['PIE OF|THE YEAR', '#e8b04a'], ['GRANDMA|MABEL', '#4a6aa8'], ['BEST PIE|IN TOWN', '#3a8a5a'], ['SINCE|1902', '#d84a3a']];
    pics.forEach(([t, c], k) => { const z = -3.2 + k * 2.6; const fr = K.rbox(0.06, 1.0, 0.8, 0.02, K.gold({ rough: 0.35 }), 7.86, 2.5, z, G); void fr; const p = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.86), S.textMat(t, { bg: c, fg: '#fbf6ea', w: 200, h: 260, border: false })); p.position.set(7.82, 2.5, z); p.rotation.y = -Math.PI / 2; G.add(p); });
    const clock = K.cyl(0.36, 0.36, 0.06, K.paint('#f4efe4'), 5.6, 0, -4.9, G, 32); clock.rotation.x = Math.PI / 2; clock.position.set(5.6, 3.2, -4.86); const crim = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.04, 8, 32), K.gold()); crim.position.set(5.6, 3.2, -4.83); G.add(crim);
    for (const a of [0.4, 2.2]) { const hnd = K.rbox(0.03, 0.26, 0.02, 0.01, K.paint('#1a1a1a'), 5.6, 3.2, -4.8, G); hnd.rotation.z = a; hnd.geometry.translate(0, 0.12, 0); }
    // left wall: three tall windows onto the snowy street (painted night town), snowflakes drifting outside
    const night = canvasTex(256, 384, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0e1838'); gr.addColorStop(0.6, '#2a3a6a'); gr.addColorStop(1, '#c8d4ec'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 4; k++) { g.fillStyle = '#1a1e34'; g.fillRect(k * 70 - 10, 120 + (k % 2) * 30, 64, 200); g.fillStyle = '#ffcf7a'; for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) if (hash(k * 9 + r * 3 + c) > 0.35) g.fillRect(k * 70 + 2 + c * 26, 140 + (k % 2) * 30 + r * 40, 14, 18); }
      g.fillStyle = '#eef2fa'; g.fillRect(0, 300, w, 84); for (let k = 0; k < 160; k++) { g.globalAlpha = 0.8; g.beginPath(); g.arc(hash(k) * w, hash(k + 3) * h, 1 + hash(k + 5) * 2, 0, 7); g.fill(); } g.globalAlpha = 1; });
    for (const z of [-3, 0.6, 4.2, 7.8]) { const wp = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.4), new THREE.MeshBasicMaterial({ map: night, toneMapped: true })); wp.position.set(-7.86, 2.25, z); wp.rotation.y = Math.PI / 2; wp.userData.ndSkip = true; G.add(wp);
      for (const [dz, dy, w, h] of [[0, 1.2, 2.2, 0.12], [0, -1.2, 2.3, 0.16], [-1.05, 0, 0.12, 2.5], [1.05, 0, 0.12, 2.5], [0, 0, 0.06, 2.4], [0, 0.2, 2.0, 0.06]]) K.slab(-7.88, -7.72, 2.25 + dy - h / 2, 2.25 + dy + h / 2, z + dz - w / 2, z + dz + w / 2, K.mat('wood', '#e8dcc0'), G);
      const cur = K.rbox(0.08, 2.6, 0.5, 0.04, K.toon({ color: '#c8402e', kind: 'fabric', amt: 0.3 }), -7.76, 2.3, z - 1.3, G); void cur; K.rbox(0.08, 2.6, 0.5, 0.04, K.toon({ color: '#c8402e', kind: 'fabric', amt: 0.3 }), -7.76, 2.3, z + 1.3, G);
      K.slab(-7.9, -7.55, 1.0, 1.06, z - 1.1, z + 1.1, K.mat('wood', '#e8dcc0'), G); K.cyl(0.12, 0.09, 0.2, K.paint('#c86a3a'), -7.7, 1.06, z + 0.5, G, 12); K.sphere(0.16, K.mat('grime', '#3a8a4a'), -7.7, 1.36, z + 0.5, G); }
    for (let k = 0; k < 60; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.02 + hash(k) * 0.015, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })); s.userData.ndSkip = true; sc.add(s); SNOW.push(s); }
    // front wall: door with a round window + "OPEN" sign
    K.rbox(1.3, 2.4, 0.1, 0.03, K.mat('wood', '#3a6a5a'), 3.0, 1.2, 9.88, G); const dw = new THREE.Mesh(new THREE.CircleGeometry(0.32, 24), new THREE.MeshBasicMaterial({ map: night })); dw.position.set(3.0, 1.75, 9.82); dw.rotation.y = Math.PI; G.add(dw);
    const open = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.3), S.textMat('OPEN', { bg: '#c8402e', fg: '#ffffff', w: 200, h: 80 })); open.position.set(3.0, 1.15, 9.8); open.rotation.y = Math.PI; G.add(open);
    // rug
    K.slab(-3.4, 3.2, 0.0, 0.015, 0.4, 4.6, K.toon({ color: '#ffffff', map: canvasTex(128, 128, (g) => { g.fillStyle = '#8a2a2e'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#e8b04a'; g.lineWidth = 6; g.strokeRect(10, 10, 108, 108); g.fillStyle = '#2a4a6a'; g.beginPath(); g.arc(64, 64, 26, 0, 7); g.fill(); }), kind: 'fabric' }), G, false);
    // the counter: wood front panels, chrome trim, a marble top
    K.rbox(8.2, 1.0, 0.8, 0.05, K.mat('wood', '#8a4a2a', { detail: 0.5 }), -1, 0.5, -2.2, G);
    for (let x = -4.6; x < 3; x += 0.8) K.rbox(0.62, 0.62, 0.04, 0.03, K.mat('wood', '#a85a32'), x + 0.4, 0.52, -1.78, G);
    K.rbox(8.4, 0.08, 1.0, 0.03, K.paint('#efe8dc', { rough: 0.25 }), -1, CTR.y - 0.03, -2.2, G);
    K.rbox(8.4, 0.06, 0.06, 0.02, K.chrome(), -1, 0.08, -1.74, G); K.rbox(8.4, 0.04, 0.04, 0.02, K.chrome(), -1, CTR.y - 0.08, -1.68, G);
    // on the counter: pie case (glass dome on a stand), napkin boxes, sugar, salt and pepper, cups, the cream bowl, a coffee urn
    K.cyl(0.42, 0.42, 0.06, K.chrome(), -3.6, CTR.y, -2.25, G, 24); const dome = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), K.glass({ opacity: 0.25 })); dome.position.set(-3.6, CTR.y + 0.06, -2.25); G.add(dome);
    const pieM = K.mat('grime', '#d89a4a', { amt: 0.3 }), fill = K.paint('#a8243a', { rough: 0.4 });
    const pie = (x, y, z, r = 0.16, par = G) => { K.cyl(r, r * 0.85, 0.07, pieM, x, y, z, par, 18); K.cyl(r * 0.8, r * 0.8, 0.01, fill, x, y + 0.07, z, par, 16); for (let k = 0; k < 3; k++) { const l = K.rbox(r * 1.6, 0.012, 0.03, 0.005, pieM, x, y + 0.082, z - r * 0.4 + k * r * 0.4, par); l.rotation.y = 0.8; } };
    pie(-3.6, CTR.y + 0.07, -2.25, 0.3);
    for (let x = -2.6; x < 2.8; x += 1.1) { K.cyl(0.04, 0.04, 0.16, K.glass({ opacity: 0.6 }), x, CTR.y, -2.45, G, 10); K.cyl(0.045, 0.045, 0.04, K.chrome(), x, CTR.y + 0.16, -2.45, G, 10); K.cyl(0.03, 0.03, 0.12, K.paint('#f4efe4'), x + 0.12, CTR.y, -2.45, G, 8); K.cyl(0.03, 0.03, 0.12, K.paint('#2a2a2a'), x + 0.2, CTR.y, -2.45, G, 8); K.rbox(0.18, 0.14, 0.1, 0.02, K.chrome(), x + 0.42, CTR.y + 0.07, -2.45, G); }
    K.cyl(0.22, 0.24, 0.6, K.chrome(), -4.6, CTR.y, -2.4, G, 24); K.cyl(0.12, 0.2, 0.15, K.gold(), -4.6, CTR.y + 0.6, -2.4, G, 20); K.sphere(0.05, K.paint('#1a1a1a'), -4.6, CTR.y + 0.8, -2.4, G);
    const urnL = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.12), S.textMat('COFFEE', { bg: '#2a1a12', fg: '#ffd27a', w: 160, h: 64 })); urnL.position.set(-4.6, CTR.y + 0.35, -2.16); G.add(urnL);
    CREAM = K.group(); CREAM.position.set(-2.1, CTR.y, -2.15); K.cyl(0.16, 0.11, 0.1, K.paint('#4a7ac8'), 0, 0, 0, CREAM, 20); K.sphere(0.15, K.paint('#fffaf0', { rough: 0.5 }), 0, 0.12, 0, CREAM, 1, 0.55, 1); K.sphere(0.06, K.paint('#fffaf0', { rough: 0.5 }), 0, 0.2, 0, CREAM); K.sphere(0.03, K.paint('#c8102e'), 0, 0.26, 0, CREAM);
    // stools (sold on Friday)
    for (let k = 0; k < 7; k++) { const g = K.group(); const x = -4.4 + k * 1.1; g.position.set(x, 0, -1.3); K.cyl(0.04, 0.12, 0.66, K.chrome(), 0, 0, 0, g, 12); K.cyl(0.22, 0.2, 0.1, K.paint('#c8282e', { rough: 0.35 }), 0, 0.66, 0, g, 24); const r = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.012, 6, 24), K.chrome()); r.rotation.x = Math.PI / 2; r.position.y = 0.28; g.add(r); STOOLS.push(g); }
    // round tables with chairs, cups, plates, a vase; the mayor's table has the birthday cake
    const TABLES = [[-4.2, 2.2], [-1.0, 3.6], [2.4, 1.6], [5.6, 4.6], [5.6, -0.4], [-4.0, 6.4], [0.5, 7.2], [4.6, 7.8]];
    TABLES.forEach(([x, z], k) => { const g = K.group(); g.position.set(x, 0, z); K.cyl(0.05, 0.3, 0.74, K.chrome(), 0, 0, 0, g, 16); K.cyl(0.6, 0.6, 0.05, K.paint(k % 2 ? '#f4efe4' : '#e8d0a0', { rough: 0.3 }), 0, 0.74, 0, g, 32);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.02, 6, 40), K.chrome()); rim.rotation.x = Math.PI / 2; rim.position.y = 0.77; g.add(rim);
      K.cyl(0.13, 0.13, 0.015, K.paint('#ffffff'), 0.2, 0.79, 0.15, g, 18); K.cyl(0.05, 0.04, 0.08, K.paint('#f4efe4'), -0.2, 0.79, 0.1, g, 12); K.cyl(0.035, 0.045, 0.16, K.glass({ color: '#c8e8ff', opacity: 0.5 }), 0, 0.79, -0.25, g, 10); K.sphere(0.06, K.paint(['#e84a6a', '#f2c230', '#ffffff'][k % 3]), 0, 1.0, -0.25, g);
      if (k !== 2) pie(0.2, 0.795, 0.15, 0.1, g);
      for (const a of [0.3, 0.3 + Math.PI * 0.66, 0.3 + Math.PI * 1.33]) { const c = K.group(); c.position.set(x + Math.cos(a) * 0.95, 0, z + Math.sin(a) * 0.95); c.rotation.y = -a - Math.PI / 2; K.rbox(0.42, 0.05, 0.42, 0.02, K.mat('wood', '#7a4a2a'), 0, 0.46, 0, c);
        for (const [lx, lz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) K.cyl(0.02, 0.02, 0.46, K.mat('wood', '#5a3420'), lx, 0, lz, c, 8); K.rbox(0.42, 0.5, 0.04, 0.02, K.mat('wood', '#7a4a2a'), 0, 0.75, -0.2, c); CHAIRS.push(c); } });
    CAKE = K.group(); CAKE.position.set(2.4, 0.79, 1.6); { K.cyl(0.26, 0.26, 0.18, K.paint('#f8e8f0', { rough: 0.5 }), 0, 0, 0, CAKE, 24); K.cyl(0.19, 0.19, 0.14, K.paint('#f8e8f0', { rough: 0.5 }), 0, 0.18, 0, CAKE, 24);
      for (let k = 0; k < 10; k++) K.sphere(0.03, K.paint(['#e84a6a', '#4a9ae8', '#f2c230'][k % 3]), Math.cos(k * 0.63) * 0.26, 0.17, Math.sin(k * 0.63) * 0.26, CAKE);
      for (let k = 0; k < 5; k++) { K.cyl(0.012, 0.012, 0.1, K.paint(['#4a9ae8', '#e84a6a', '#f2c230'][k % 3]), Math.cos(k * 1.26) * 0.11, 0.32, Math.sin(k * 1.26) * 0.11, CAKE, 6); K.sphere(0.018, new THREE.MeshBasicMaterial({ color: '#ffd070' }), Math.cos(k * 1.26) * 0.11, 0.44, Math.sin(k * 1.26) * 0.11, CAKE); } }
    // booths along the right wall
    for (const z of [-3.2, 2.0, 7.0]) { K.rbox(1.0, 0.5, 2.6, 0.08, K.paint('#b8282e', { rough: 0.45 }), 7.3, 0.25, z, G); K.rbox(0.3, 1.2, 2.6, 0.1, K.paint('#b8282e', { rough: 0.45 }), 7.75, 0.6, z, G); for (let k = 0; k < 4; k++) K.rbox(0.05, 1.0, 0.04, 0.01, K.paint('#8a1a1e'), 7.62, 0.8, z - 0.9 + k * 0.6, G); }
    // plants + a coat stand + a jukebox in the corner
    for (const [x, z] of [[-7.3, 9.4], [7.3, 9.4], [-7.3, -4.4], [7.3, 7.0]]) { K.cyl(0.25, 0.2, 0.45, K.paint('#c86a3a'), x, 0, z, G, 16); for (let k = 0; k < 9; k++) { const l = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.8, 4), K.mat('grime', ['#3a8a4a', '#2a6a3a'][k % 2])); l.position.set(x + Math.cos(k) * 0.15, 0.8, z + Math.sin(k) * 0.15); l.rotation.set(Math.sin(k) * 0.5, 0, Math.cos(k) * 0.5); G.add(l); } }
    K.cyl(0.04, 0.05, 1.9, K.mat('wood', '#4a2a18'), 1.2, 0, 9.5, G, 8); for (let k = 0; k < 4; k++) K.sphere(0.06, K.gold(), 1.2 + Math.cos(k * 1.57) * 0.18, 1.8, 9.5 + Math.sin(k * 1.57) * 0.18, G); K.sphere(0.22, K.toon({ color: '#3a4a7a', kind: 'fabric' }), 1.35, 1.6, 9.45, G, 0.8, 1.3, 0.8);
    { const jb = K.group(); jb.position.set(6.6, 0, 9.2); jb.rotation.y = -Math.PI * 0.75; K.rbox(1.0, 1.6, 0.6, 0.15, K.mat('wood', '#7a3a1a'), 0, 0.8, 0, jb); const arch = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.06, 10, 30, Math.PI), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff9a3a').multiplyScalar(1.6), toneMapped: false })); arch.position.set(0, 1.25, 0.31); arch.userData.ndSkip = true; jb.add(arch);
      for (let k = 0; k < 5; k++) { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.5), new THREE.MeshBasicMaterial({ color: new THREE.Color(['#ff5a5a', '#ffd25a', '#5affb0', '#5ab0ff', '#ff5ad8'][k]).multiplyScalar(1.4), toneMapped: false })); t.position.set(-0.3 + k * 0.15, 0.7, 0.31); t.userData.ndSkip = true; jb.add(t); } }
    // pendant lamps (3) + one in the kitchen = 4 lamps
    for (const [x, z] of [[-3, -1.2], [1, -1.2], [3.5, 2.5]]) { K.cyl(0.01, 0.01, 0.7, K.paint('#1a1a1a'), x, 3.5, z, G, 6); const sh = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.3, 24, 1, true), K.paint('#8a5a2a')); sh.position.set(x, 3.45, z); sh.material.side = THREE.DoubleSide; G.add(sh); K.lamp(x, 3.2, z, { color: '#ffc080', intensity: 16, distance: 13, flicker: 0.04, glowS: 0.8 }); }
    // ================= the kitchen (behind the back wall) =================
    K.slab(-6, 3, -0.1, 0, -11, -5.2, K.mat('rock', '#8a7a6a', { detail: 0.5 }), G, false);
    const tile = canvasTex(128, 128, (g) => { g.fillStyle = '#e8e2d4'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#a8a090'; g.lineWidth = 3; for (let k = 0; k <= 128; k += 32) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 128); g.moveTo(0, k); g.lineTo(128, k); g.stroke(); } }, [6, 3]);
    const tileM = K.toon({ color: '#ffffff', map: tile, kind: 'plaster', amt: 0.1 });
    K.slab(-6, 3, 0, 4.2, -11.2, -11, tileM, G); K.slab(-6.2, -6, 0, 4.2, -11, -5.2, tileM, G); K.slab(3, 3.2, 0, 4.2, -11, -5.2, tileM, G); K.slab(-6, 3, 4.2, 4.3, -11, -5.2, K.mat('wood', '#4a2a18'), G, false);
    // big iron oven with a glowing mouth, a flour sack, a table of pies, pots and pans on hooks, the sink
    K.rbox(2.2, 1.6, 1.0, 0.12, K.paint('#2a2a30', { rough: 0.5, metal: 0.5 }), -1.0, 0.8, -10.4, G); K.rbox(2.3, 0.1, 1.1, 0.03, K.chrome(), -1.0, 1.62, -10.4, G);
    const mouth = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.5), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff8a2a').multiplyScalar(1.8), toneMapped: false })); mouth.position.set(-1.0, 0.75, -9.89); mouth.userData.ndSkip = true; G.add(mouth);
    K.cyl(0.18, 0.18, 2.6, K.paint('#2a2a30'), -1.6, 1.6, -10.6, G, 12);
    K.rbox(2.0, 0.08, 1.0, 0.03, K.mat('wood', '#c89a5a'), 1.6, 0.9, -8.2, G); for (const [lx, lz] of [[-0.9, -0.4], [0.9, -0.4], [-0.9, 0.4], [0.9, 0.4]]) K.cyl(0.04, 0.04, 0.9, K.mat('wood', '#8a5a34'), 1.6 + lx, 0, -8.2 + lz, G, 8);
    for (let k = 0; k < 5; k++) pie(1.0 + (k % 3) * 0.55, 0.94, -8.4 + Math.floor(k / 3) * 0.45, 0.17);
    K.sphere(0.35, K.toon({ color: '#e8dcc0', kind: 'fabric', amt: 0.3 }), -4.6, 0.4, -10.2, G, 1, 1.2, 0.9); const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.2), S.textMat('FLOUR', { bg: '#e8dcc0', fg: '#7a2e34', w: 160, h: 80, border: false })); fl.position.set(-4.6, 0.45, -9.88); G.add(fl);
    for (let k = 0; k < 5; k++) { const x = -4.5 + k * 0.6; K.cyl(0.005, 0.005, 0.3, K.paint('#1a1a1a'), x, 2.6, -10.95, G, 4); const pan = K.cyl(0.18 + k * 0.02, 0.15 + k * 0.02, 0.12, K.paint(k % 2 ? '#c87a3a' : '#5a5a60', { metal: 0.7, rough: 0.3 }), x, 2.2, -10.9, G, 18); pan.rotation.x = Math.PI / 2; pan.position.set(x, 2.35, -10.9); }
    K.rbox(1.6, 0.9, 0.8, 0.05, K.paint('#d8d8dc', { metal: 0.6, rough: 0.25 }), -4.2, 0.45, -6.2, G); K.rbox(1.3, 0.1, 0.6, 0.03, K.paint('#5a7a9a', { rough: 0.1 }), -4.2, 0.86, -6.2, G); K.cyl(0.03, 0.03, 0.4, K.chrome(), -4.2, 0.9, -6.5, G, 8);
    const ord = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.6), S.textMat('ORDERS:|??? ', { bg: '#f4ead2', fg: '#3a2418', w: 240, h: 120, border: true })); ord.position.set(1.8, 2.4, -10.98); G.add(ord);
    for (const y of [1.5, 2.1]) { K.slab(-5.95, -5.6, y - 0.05, y, -10.6, -6.0, shelfM, G); for (let z = -10.4; z < -6.2; z += 0.32) { const c = ['#d84a3a', '#e8b04a', '#3a8a5a', '#f4efe4'][Math.floor(-z * 3) % 4]; K.cyl(0.09, 0.09, 0.22, K.glass({ color: '#f0e0c0', opacity: 0.6 }), -5.78, y, z, G, 12); K.cyl(0.075, 0.075, 0.14, K.paint(c, { rough: 0.5 }), -5.78, y, z, G, 12); K.cyl(0.095, 0.095, 0.03, K.paint('#c8a050'), -5.78, y + 0.22, z, G, 12); } }
    for (let y = 0.3; y < 2.2; y += 0.42) { K.slab(2.0, 2.9, y - 0.03, y, -10.6, -9.4, K.chrome(), G); for (let k = 0; k < 3; k++) pie(2.45, y, -10.4 + k * 0.42, 0.17); }
    for (let k = 0; k < 6; k++) { K.cyl(0.04, 0.05, 0.25, K.mat('wood', '#c89a5a'), 0.6 + k * 0.12, 0.98, -7.8, G, 8); }
    for (let k = 0; k < 8; k++) K.sphere(0.06, K.paint(['#e84a3a', '#f2c230', '#3a8a5a'][k % 3], { rough: 0.5 }), 0.8 + (k % 4) * 0.15, 1.0, -8.65 + Math.floor(k / 4) * 0.12, G);
    K.lamp(-1.0, 2.8, -8.6, { color: '#ffa860', intensity: 8, distance: 9, flicker: 0.1, glowS: 0.7 });
    // dish rack + socks drying on a line (for the ending)
    SOCKLINE = K.group(); { K.cyl(0.006, 0.006, 2.2, K.paint('#f4efe4'), -5.3, 1.9, -6.2, SOCKLINE, 4).rotation.z = Math.PI / 2; for (let k = 0; k < 4; k++) { const s = K.rbox(0.14, 0.42, 0.06, 0.04, K.toon({ color: k % 2 ? '#e04a3a' : '#2a2a40', kind: 'fabric' }), -5.0 + k * 0.4, 1.68, -6.2, SOCKLINE); void s; } SOCKLINE.position.set(1.0, 0, 0); }
    S.bake(G);
    // ================= the hero prop: the brass register =================
    REG.g = K.group(); REG.g.position.set(...REGP); { const B = K.gold({ color: '#e8b048', rough: 0.25 }), Dk = K.paint('#3a1e12', { rough: 0.4 }), C = K.chrome();
      K.rbox(0.9, 0.55, 0.62, 0.08, B, 0, 0.42, 0, REG.g); K.rbox(0.96, 0.14, 0.68, 0.04, Dk, 0, 0.07, 0, REG.g);
      for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const scr = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 16), B); scr.position.set(s * 0.452, 0.3 + k * 0.12, 0.1); scr.rotation.y = Math.PI / 2; REG.g.add(scr); }
      // keys: 3 rows x 5, white caps with numbers
      REG.keys = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const kg = K.group(REG.g); kg.position.set(-0.28 + c * 0.14, 0.32 + r * 0.1, 0.31 + r * 0.04); kg.rotation.x = -0.5; K.cyl(0.008, 0.008, 0.07, C, 0, 0, 0, kg, 6);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 18), S.textMat(['5', '10', '25', '50', '$1'][c], { bg: '#fbf6ea', fg: '#3a1e12', w: 64, h: 64, border: false })); cap.position.y = 0.075; kg.add(cap); K.cyl(0.048, 0.048, 0.008, C, 0, 0.064, 0, kg, 18); REG.keys.push(kg); }
      // top: glass price window with a pop-up flag, crest, name plate
      K.rbox(0.62, 0.3, 0.34, 0.05, B, 0, 0.84, -0.06, REG.g); REG.win = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.18), K.glass({ opacity: 0.3 })); REG.win.position.set(0, 0.86, 0.115); REG.g.add(REG.win);
      REG.flag = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.15), S.textMat('10c', { bg: '#fbf6ea', fg: '#c8102e', w: 160, h: 64, border: false })); REG.flag.position.set(0, 0.72, 0.105); REG.g.add(REG.flag);
      const crest = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 24, Math.PI), B); crest.position.set(0, 0.99, -0.06); REG.g.add(crest); K.sphere(0.05, B, 0, 1.12, -0.06, REG.g);
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.08), S.textMat('HONEST BOX', { bg: '#3a1e12', fg: '#ffd27a', w: 300, h: 48, border: false })); plate.position.set(0, 0.2, 0.315); plate.rotation.x = -0.15; REG.g.add(plate);
      // the bell on the side + its hammer, a crank handle on the other side
      REG.bell = K.group(REG.g); REG.bell.position.set(0.52, 0.72, -0.05); const bell = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), C); bell.material.side = THREE.DoubleSide; REG.bell.add(bell); K.sphere(0.02, B, 0, 0.1, 0, REG.bell);
      REG.ham = K.group(REG.g); REG.ham.position.set(0.5, 0.55, -0.05); K.cyl(0.008, 0.008, 0.14, C, 0, 0, 0, REG.ham, 6); K.sphere(0.025, C, 0, 0.14, 0, REG.ham);
      const cr = K.group(REG.g); cr.position.set(-0.5, 0.45, 0); K.cyl(0.03, 0.03, 0.06, C, 0, 0, 0, cr, 10).rotation.z = Math.PI / 2; const arm = K.rbox(0.03, 0.2, 0.03, 0.01, C, -0.05, -0.08, 0, cr); void arm; K.sphere(0.03, Dk, -0.05, -0.2, 0, cr);
      // drawer with coin cups
      REG.drawer = K.group(REG.g); K.rbox(0.82, 0.12, 0.58, 0.03, K.mat('wood', '#6a3a1a'), 0, 0.07, 0.02, REG.drawer); K.rbox(0.2, 0.04, 0.02, 0.01, B, 0, 0.08, 0.32, REG.drawer);
      for (let k = 0; k < 4; k++) { K.cyl(0.07, 0.06, 0.03, K.paint('#2a1a10'), -0.27 + k * 0.18, 0.13, 0.05, REG.drawer, 14); for (let j = 0; j < 3; j++) K.cyl(0.05, 0.05, 0.012, K.gold(), -0.27 + k * 0.18, 0.15 + j * 0.013, 0.05, REG.drawer, 14); }
      REG.g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); }
    // the money jar (two dollars), the ledger, the velvet hat
    JAR = K.group(); K.cyl(0.13, 0.13, 0.3, K.glass({ opacity: 0.4 }), 0, 0, 0, JAR, 18); K.cyl(0.14, 0.14, 0.04, K.gold(), 0, 0.3, 0, JAR, 18); for (let k = 0; k < 2; k++) K.cyl(0.05, 0.05, 0.012, K.gold(), 0.02 * k, 0.01 + k * 0.013, 0, JAR, 14);
    const jl = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.08), S.textMat('PIE $', { bg: '#f4ead2', fg: '#7a2e34', w: 100, h: 40, border: false })); jl.position.set(0, 0.16, 0.135); JAR.add(jl);
    LEDGER = K.group(); K.rbox(0.5, 0.04, 0.36, 0.01, K.paint('#7a2e34'), 0, 0, 0, LEDGER); const lp = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.32), S.textMat('PIES 300|CASH $2', { bg: '#fbf6ea', fg: '#3a2418', w: 230, h: 160, border: false })); lp.rotation.x = -Math.PI / 2; lp.position.y = 0.025; LEDGER.add(lp);
    for (let k = 0; k < 6; k++) K.cyl(0.17, 0.15, 0.025, K.paint('#c8c8cc', { metal: 0.7, rough: 0.3 }), 0.55, k * 0.026, 0, LEDGER, 18);   // empty pie tins stack
    VHAT = K.group(); { const vm = K.toon({ color: '#6a2a8a', kind: 'fabric', amt: 0.35 }); K.cyl(0.15, 0.16, 0.3, vm, 0, 0, 0, VHAT, 24); K.cyl(0.26, 0.26, 0.025, vm, 0, 0, 0, VHAT, 24); K.cyl(0.162, 0.162, 0.05, K.gold(), 0, 0.04, 0, VHAT, 24); K.sphere(0.05, K.paint('#f2c230'), 0.1, 0.12, 0.1, VHAT); }
    CHAIRC = K.group(); K.rbox(0.42, 0.05, 0.42, 0.02, K.mat('wood', '#7a4a2a'), 0, 0.46, 0, CHAIRC); for (const [lx, lz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) K.cyl(0.02, 0.02, 0.46, K.mat('wood', '#5a3420'), lx, 0, lz, CHAIRC, 8); K.rbox(0.42, 0.5, 0.04, 0.02, K.mat('wood', '#7a4a2a'), 0, 0.75, -0.2, CHAIRC);
    for (let k = 0; k < 24; k++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.012, 16), K.gold()); c.castShadow = true; sc.add(c); COINS.push(c); }
    for (let k = 0; k < 14; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.06 + hash(k) * 0.05, 12, 8), K.glass({ color: '#ffffff', opacity: 0.55 })); sc.add(b); BUB.push(b); }
    // explainer: a glowing sound line from the bell through the doorway to the kitchen + rings
    WAVE = K.trace([[REGP[0] + 0.52, REGP[1] + 0.75, REGP[2]], [0.6, 2.4, -3.6], [-1.0, 2.0, -5.1], [-1.0, 1.9, -7.6]], { color: '#ffe27a', r: 0.03 });
    for (let k = 0; k < 3; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.015, 8, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe27a').multiplyScalar(1.5), toneMapped: false, transparent: true })); r.userData.ndSkip = true; sc.add(r); RINGS.push(r); }
    // ================= cast =================
    VIN = K.stick({ jacket: '#f4f1ea', vest: '#2a2a30', bowtie: '#c0392b', moustache: '#2a1a12', hairStyle: 'short', hair: '#1a1a1a', belt: '#3a2418', collar: '#ffffff' }, { key: 'vin' });
    VIN.head.add(VHAT); VHAT.position.set(0, 0.2, 0); VHAT.scale.setScalar(1.05);
    RICO = K.stick({ jacket: '#3a7a4a', hat: 'cap', cap: '#c0392b', scarf: '#f2c230', legs: '#e04a3a', glasses: true, belt: '#3a2418' }, { key: 'rico' });
    MABEL = K.stick({ jacket: '#d86a8a', apron: '#f4f1ea', hairStyle: 'bun', hair: '#8a4a24', glasses: '#3a2418', collar: '#ffffff', scarf: '#4a7ac8' }, { key: 'mabel' });
    OLD = K.stick({ jacket: '#4a3a5a', hat: 'tophat', moustache: '#efefef', glasses: true, scarf: '#2a4a8a', vest: '#8a6a3a', belt: '#2a1a12' }, { key: 'old' });
    MAYOR = K.stick({ jacket: '#2a3a6a', build: 'stout', bowtie: '#f2c230', vest: '#c0392b', moustache: '#5a3a24', hairStyle: 'short', hair: '#c8c0b8', badge: true, hat: 'tophat' }, { key: 'mayor' });
    const co = [{ jacket: '#c0632a', hat: 'beanie', hatColor: '#2a62c8', scarf: '#f2c230', glasses: true }, { jacket: '#7a4a9a', hairStyle: 'ponytail', hair: '#3a2a1e', scarf: '#c0392b', collar: '#fff' },
      { jacket: '#2a6a9a', hat: 'cowboy', hatColor: '#8a5a34', vest: '#f2e2c0', belt: '#3a2418' }, { jacket: '#d8a830', hairStyle: 'curly', hair: '#1a1a1a', tie: '#2a4a8a', glasses: '#2a2a2a' }];
    co.forEach((o, k) => CUST.push(K.stick(o, { key: 'c' + k })));
    CAT = K.animal('cat', { name: 'muffin', color: '#f0a040', scale: 1.15 });
    PONY = K.animal('horse', { name: 'pony', color: '#e8d4b0', mane: '#8a4a24', scale: 0.72 });
    for (let k = 0; k < 2; k++) { MICE.push(K.animal('mouse', { name: 'mouse' + k, scale: 1.6 })); const fk = K.group(); K.cyl(0.006, 0.006, 0.16, K.chrome(), 0, 0, 0, fk, 6); for (let j = 0; j < 3; j++) K.cyl(0.003, 0.003, 0.05, K.chrome(), -0.012 + j * 0.012, 0.16, 0, fk, 4); FORKS.push(fk); }
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const kitchen = (f >= 204 && f < 277) || (f >= 809 && f < 866) || (f >= F.RANG - 6 && f < F.PRICE - 10) || (f >= 1193 && f < 1222);
    const friday = f >= 606 && f < 860, snowy = f >= 860;
    // snow outside the windows
    SNOW.forEach((s, k) => { const sp = snowy ? 1.6 : 0.7; const y = 4.2 - ((f * 0.012 * sp * (0.6 + hash(k) * 0.8) + hash(k + 2) * 4.2) % 4.2); s.position.set(-8.6 - hash(k + 4) * 1.6, y, -4 + hash(k + 6) * 10 + 0.2 * Math.sin(f * 0.03 + k)); });
    // ---------- Vinnie ----------
    const walkX = (g) => lerp(-3.4, 0.6, clamp(g / 104, 0, 1));
    let vp = { x: walkX(f), y: 0, z: -0.45, yaw: Math.PI / 2 }, vmode = 'walk';
    if (f >= 104 && f < 204) { vp = { x: lerp(-2.8, 1.4, sm(110, 190, f)), y: 0, z: 1.2, yaw: Math.PI / 2 + 0.3 }; vmode = f > 110 && f < 190 ? 'walk' : 'stand'; }
    if (f >= 277 && f < 405) { vp = { x: 0.4, y: 0, z: 0.4, yaw: 0.2 }; vmode = 'stand'; }
    const ponyU = sm(F.PONY - 14, 470, f), ponyP = [lerp(5.6, 1.2, ponyU), 0, lerp(3.4, 0.9, ponyU)];
    if (f >= 405 && f < 440) { vp = { x: ponyP[0], y: 0.95 * 0.72 - 0.45 + 0.04 * Math.abs(Math.sin(f * 0.4)), z: ponyP[2], yaw: -2.0 }; vmode = 'sit'; }
    if (f >= 440 && f < 530) { vp = { x: lerp(0.0, 1.5, sm(475, 495, f)), y: 0, z: lerp(-0.4, 0.75, sm(475, 495, f)), yaw: f < 485 ? -0.2 : 0.9 }; vmode = f >= 475 && f < 495 ? 'walk' : 'stand'; }
    if (f >= 530 && f < 606) { vp = { x: 1.0, y: 0, z: 1.8, yaw: 0.9 }; vmode = 'stand'; }
    if (friday && f < 682) { vp = { x: -2.2, y: 0, z: 0.6, yaw: 0.4 }; vmode = 'stand'; }
    if (f >= 682 && f < 809) { vp = { x: 0.9, y: 0, z: -0.9, yaw: -0.4 }; vmode = 'stand'; }
    if (f >= 809 && f < 866) { vp = { x: lerp(-1.5, 0.5, sm(809, 860, f)), y: 0, z: 0.2, yaw: Math.PI / 2 }; vmode = 'walk'; }
    if (f >= 866) { vp = { x: 0.95, y: 0, z: -0.95, yaw: -0.25 }; vmode = 'stand'; }
    if (f >= 1193 && f < 1254) { vp = { x: -4.2, y: 0, z: -5.55, yaw: Math.PI }; vmode = 'stand'; }
    if (f >= 1254) { vp = { x: -4.2, y: 0, z: -5.55, yaw: Math.PI }; vmode = 'stand'; }
    const vk = [[0, 'walk', { expr: 'smug', L: [0.45, -0.1, 'food'] }], [F.SOCKS - 3, 'walk', { expr: 'grin', L: [0.45, -0.1, 'food'] }], [104, 'stroll', { expr: 'smug', L: [0.45, -0.1, 'food'] }], [F.BROKE - 2, 'stroll', { expr: 'whistle', L: [0.45, -0.1, 'food'] }],
      [277, 'hips', { expr: 'smug' }], [F.GOLD - 3, 'show', { expr: 'gloat', R: [0.35, -0.55, 'point'] }], [F.HAT - 3, 'cheer', { expr: 'laugh' }], [405, 'sit', { expr: 'gloat', R: [0.5, -0.6, 'open'] }],
      [440, 'hips', { expr: 'smug' }], [F.WINK - 3, 'point', { expr: 'gloat', talk: true }], [F.COFFEE - 2, 'reach', { expr: 'grin', R: [0.7, 0.2, 'coin'] }], [F.PIE4 - 2, 'reach', { expr: 'grin', L: [0.7, 0.2, 'coin'] }], [F.MAYOR - 3, 'stroll', { expr: 'smug' }], [F.CAKE - 3, 'reach', { expr: 'evil', R: [0.8, 0.1, 'coin'] }],
      [530, 'wave', { expr: 'grin' }], [F.KNEES - 2, 'clap', { expr: 'laugh' }], [606, 'hips', { expr: 'smug' }], [F.CUSTOMERS, 'shrug', { expr: 'grin' }],
      [682, 'whistle', { expr: 'whistle' }], [F.DOLLARS, 'idle', { expr: 'nervous', sweat: true }], [F.SAID - 4, 'shrug', { expr: 'deadpan', talk: true }], [F.SAID + 24, 'pointDown', { expr: 'grin' }],
      [809, 'sneak', { expr: 'evil', R: [0.4, 0.4, 'coin'] }], [866, 'idle', { expr: 'confused' }], [F.BOX - 2, 'shock', { expr: 'shock' }], [F.QUIET, 'hips', { expr: 'smug' }], [F.PAID + 4, 'reach', { expr: 'grin', R: [0.6, 0.1, 'coin'] }],
      [F.SOCK10, 'crouch', { expr: 'evil', talk: true, R: [0.4, 0.6, 'coin'] }], [F.NOTHING - 4, 'idle', { expr: 'nervous', sweat: true, R: [0.3, 0.5, 'coin'] }], [F.POINTED + 4, 'shock', { expr: 'scared' }], [F.DING - 8, 'reach', { expr: 'pained', R: [0.75, 0.25, 'point'] }], [F.DING + 6, 'shock', { expr: 'shock' }], [F.PRICE, 'facepalm', { expr: 'pained' }],
      [1193, 'push', { expr: 'sad', R: [0.4, 0.4, 'open'] }], [1254, 'push', { expr: 'pained' }]];
    const vA = T.act(f, vk, { seed: 3, blink: blink(3), phase: ((f / 30) * 1.6) % 1 });
    if (vA.opts && (vmode === 'walk') && !['walk', 'stroll', 'sneak'].includes(vA.opts.mode)) vA.opts.mode = 'stroll';
    VIN.set(vA, { ...vp, seat: 0.45 }); VHAT.visible = f >= F.HAT - 8 && f < 860; VHAT.position.y = 0.2 + 1.6 * (1 - sm(F.HAT - 8, F.HAT + 2, f));
    const sock = (p, side = 1) => [p.x + side * 0.09 * Math.cos(p.yaw || 0), 0.1, p.z - side * 0.09 * Math.sin(p.yaw || 0)];
    // ---------- coins: each sale arcs into a sock ----------
    const flights = [[-10, [-2.5, 1.3, -1.3], 'v'], [F.SOCKS - 20, [0.3, 1.3, -1.3], 'v'], [140, [-0.5, 1.3, 2.8], 'v'], [F.COFFEE, [0.5, 1.3, -1.3], 'v'], [F.PIE4, [-0.4, 1.3, -1.3], 'v'], [F.CAKE - 6, [2.2, 1.6, 2.0], 'v'],
      [F.KNEES - 16, [2.4, 1.4, 1.2], 'r'], [F.KNEES - 8, [2.0, 1.4, 2.6], 'r'], [F.SOCK10, [0.95, 1.2, -1.2], 'x']];
    COINS.forEach((c, k) => { c.visible = false; const fl = flights[k]; if (!fl) return; const [f0, from, who] = fl; const u = (f - f0) / 22; if (u < 0 || u > 1) return;
      if (who === 'x' && f >= F.NOTHING - 8) return;
      const tgt = who === 'r' ? sock({ x: 1.6, z: 2.2, yaw: -0.6 }, 1) : who === 'x' ? [vp.x + 0.25, lerp(1.2, 0.4, u), vp.z + 0.3] : sock(vp, 1);
      c.visible = true; c.position.set(lerp(from[0], tgt[0], u), lerp(from[1], tgt[1], u) + 1.0 * Math.sin(Math.PI * u), lerp(from[2], tgt[2], u)); c.rotation.set(f * 0.5 + k, k, f * 0.3); });
    // ---------- Rico: walks in through the front door, knee socks; carries a chair out on Friday ----------
    let rp = { x: 3.0, z: 6.4, yaw: Math.PI }, rmode = 'stand', rk;
    if (f >= 524 && f < 606) { const u = sm(F.RICO - 10, F.KNEES, f); rp = { x: lerp(3.0, 1.6, u), z: lerp(6.2, 2.2, u), yaw: f < F.KNEES - 2 ? Math.PI + 0.3 : -0.6 }; rmode = u > 0 && u < 1 ? 'walk' : 'stand'; }
    if (friday && f < 682) { const u = sm(612, 676, f); rp = { x: lerp(-0.5, 2.8, u), z: lerp(-0.6, 5.6, u), yaw: 0.5 }; rmode = 'walk'; }
    if (f >= 682 && f < 806) { rp = { x: 2.4, z: 2.6, yaw: -1.2 }; }
    rk = [[0, 'idle', {}], [530, 'stroll', { expr: 'grin' }], [F.KNEES - 3, 'celebrate', { expr: 'laugh' }], [612, 'carry', { expr: 'grin', item: 'box' }], [682, 'whistle', { expr: 'whistle' }], [F.SAID, 'cross', { expr: 'deadpan' }]];
    const rA = T.act(f, rk, { seed: 7, blink: blink(7), phase: ((f / 30) * 1.7) % 1 }); if (rmode === 'walk' && rA.opts && !['carry'].includes(rA.opts.mode)) rA.opts.mode = 'stroll';
    RICO.set(rA, { ...rp, visible: f >= 524 && f < 806 });
    CHAIRC.visible = friday && f < 682; if (CHAIRC.visible) { CHAIRC.position.set(rp.x + 0.35 * Math.sin(rp.yaw), 1.25, rp.z + 0.35 * Math.cos(rp.yaw)); CHAIRC.rotation.set(Math.PI, rp.yaw, 0.1); }
    // ---------- Mabel ----------
    let mp = { x: -1.0, z: -3.6, yaw: 0 }, mk, mvis = true;
    if (f < 106) mp = { x: -1.0, z: -8.0, yaw: Math.PI };
    if (f >= 106 && f < 204) mp = { x: 0.2, z: -3.4, yaw: 0.1 };
    if (f >= 204 && f < 277) mp = { x: 0.3, z: -9.0, yaw: -0.5 };
    if (f >= 277 && f < 682) mp = { x: -1.0, z: -8.2, yaw: Math.PI };
    if (f >= 682 && f < 809) mp = { x: 0.0, z: -3.3, yaw: 0.15 };
    if (f >= 809 && f < 866) mp = { x: -1.3, z: -5.9, yaw: 0.1 };
    if (f >= 866 && f < F.RANG - 6) mp = { x: -1.0, z: -9.0, yaw: Math.PI };
    if (f >= F.RANG - 6 && f < 1193) { const u = sm(F.PRICE - 4, F.EVERYONE + 10, f); mp = { x: lerp(-1.0, 0.6, u), z: lerp(-8.6, -3.4, u), yaw: f < F.KITCH2 ? Math.PI : 0.1 }; }
    if (f >= 1193) mp = { x: 1.4, z: -3.2, yaw: 0.05 };
    mk = [[0, 'hammer', { expr: 'smile', R: [0.4, 0.2, 'food'] }], [106, 'hold', { expr: 'confused', R: [0.35, 0.1, 'open'] }], [F.BROKE - 3, 'shock', { expr: 'shock', sweat: true }],
      [204, 'hammer', { expr: 'smile' }], [F.BACK - 3, 'show', { expr: 'proud', R: [0.4, -0.2, 'food'] }], [682, 'read', { expr: 'stern', item: 'book' }], [F.TWO - 3, 'shock', { expr: 'shock' }], [F.SAID + 16, 'angry', { expr: 'angry' }],
      [809, 'think', { expr: 'confused' }], [866, 'hammer', { expr: 'smile' }], [F.RANG - 6, 'hammer', { expr: 'neutral' }], [F.RANG, 'shock', { expr: 'shock' }], [F.PRICE - 4, 'stroll', { expr: 'angry' }],
      [1193, 'hips', { expr: 'proud' }], [F.DING2 - 4, 'pointUp', { expr: 'grin' }]];
    const mA = T.act(f, mk, { seed: 5, blink: blink(5), phase: ((f / 30) * 1.5) % 1 });
    MABEL.set(mA, { ...mp, visible: mvis });
    JAR.visible = f >= 106 && f < 204; if (JAR.visible) { const h = MABEL.root.position; JAR.position.set(h.x + 0.3, 1.25 + (f >= F.BROKE ? 0.25 * sm(F.BROKE - 3, F.BROKE + 6, f) : 0), h.z + 0.3); }
    LEDGER.visible = f >= 682 && f < 809; LEDGER.position.set(0.3, CTR.y + 0.01, -2.05);
    // ---------- customers: sit on stools and eat; stand (no chairs) on Friday; turn to the register on DING ----------
    const seats = [[-1.2, -1.3], [0.3, -1.3], [-0.5, -1.3], [2.4, 2.6]];
    CUST.forEach((c, k) => { let p = { x: seats[k][0], z: seats[k][1], yaw: Math.PI, seat: 0.72 }, pose = 'sit';
      if (k === 3) p = { x: -4.6, z: 3.1, yaw: Math.PI * 0.8, seat: 0.46 };
      if (friday) { pose = 'eat'; p = { ...p, z: k === 3 ? 3.1 : -1.45 }; }
      if (f >= 866) { p = [{ x: -3.1, z: -1.3, yaw: Math.PI, seat: 0.72 }, { x: -2.0, z: -1.3, yaw: Math.PI, seat: 0.72 }, { x: 4.9, z: -0.1, yaw: -1.4, seat: 0.46 }, { x: -4.6, z: 3.1, yaw: Math.PI * 0.8, seat: 0.46 }][k]; pose = 'sit'; }
      const ding = f >= F.PRICE - 2 && f < 1193;
      const A = T.act(f, [[0, pose, { expr: 'smile', R: [0.35, 0.2, 'food'] }], [k * 9 + 20, pose === 'sit' ? 'sit' : 'eat', { expr: friday ? 'confused' : 'neutral', R: [0.3, -0.2, 'food'] }], [F.EVERYONE - 4 + k * 2, ding ? 'pointUp' : pose, { expr: 'excited' }]], { seed: 20 + k, blink: blink(20 + k) });
      if (friday) A.opts.mode = 'stand';
      c.set(A, { ...p, y: 0, yaw: ding && f > F.EVERYONE ? p.yaw + (k === 2 ? 0.5 : -0.4) : p.yaw, visible: !(f >= 1193 && f < 1254) }); });
    STOOLS.forEach((s) => { s.visible = !friday; });
    CHAIRS.forEach((c, k) => { c.visible = !friday || k > 5; });
    // ---------- mayor with his birthday cake ----------
    MAYOR.set(T.act(f, [[0, 'sit', { expr: 'smile' }], [F.MAYOR - 3, 'sit', { expr: 'excited', R: [0.6, 0.0, 'coin'] }], [F.CAKE + 8, 'sit', { expr: 'laugh', R: [0.4, -0.5, 'open'] }]], { seed: 31, blink: blink(31) }),
      { x: 2.9, z: 2.3, yaw: -2.4, seat: 0.46, visible: f >= F.MAYOR - 6 && f < 606 });
    CAKE.visible = f >= 426 && f < 606;
    // ---------- the old man (snowy night) ----------
    OLD.set(T.act(f, [[0, 'sit', { expr: 'deadpan' }], [F.PAID - 4, 'sit', { expr: 'deadpan', R: [0.7, 0.1, 'coin'] }], [F.PAID + 10, 'sit', { expr: 'deadpan' }], [F.POINTED - 3, 'point', { expr: 'deadpan' }], [F.PRICE, 'sit', { expr: 'smile' }]], { seed: 41, blink: blink(41) }),
      { x: 0.65, z: -1.3, yaw: Math.PI - 0.45, seat: 0.72, visible: f >= 940 && f < 1193 });
    // ---------- Muffin the cat: watches the coins, wants the cream ----------
    let cp = { x: -2.6, y: CTR.y, z: -2.1, yaw: Math.PI / 2, mode: 'sit', expr: 'neutral', look: 0 };
    if (f < 104) cp = { x: -2.6, y: CTR.y, z: -2.05, yaw: 0.9, mode: 'sit', expr: f > 30 ? 'shock' : 'neutral', look: Math.sin(f * 0.08) * 0.4 };
    if (f >= 277 && f < 347) cp = { x: -2.55, y: CTR.y, z: -2.15, yaw: Math.PI / 2, mode: f < F.CREAM ? 'sit' : 'beg', expr: 'happy', look: 0.2 };
    if (f >= 426 && f < 606) cp = { x: -3.8, y: 0, z: 1.0, yaw: 0.8, mode: 'sit', expr: 'shock', look: 0.3 };
    if (friday) cp = { x: -4.0, y: CTR.y, z: -2.1, yaw: 0.6, mode: 'sleep', expr: 'sleepy' };
    if (f >= 866) cp = { x: 2.4, y: CTR.y, z: -2.15, yaw: -Math.PI / 2, mode: 'sit', expr: f >= F.DING ? 'shock' : 'neutral', look: 0.3 };
    if (f >= 1193) cp = { x: -2.3, y: CTR.y, z: -2.15, yaw: Math.PI / 2 + 0.2, mode: f >= F.CREAM2 - 4 ? 'eat' : 'sit', expr: 'happy' };
    CAT.set(f, cp);
    CREAM.position.set(f >= 1193 ? -1.9 : -2.1, CTR.y, -2.15);
    // ---------- the pony ----------
    PONY.set(f, { mode: f >= 400 && f < 470 && ponyU < 1 ? 'walk' : 'stand', x: ponyP[0], z: ponyP[2], yaw: -2.0, visible: f >= 396 && f < 446 });
    // ---------- the mice with forks ----------
    MICE.forEach((m, k) => { const on = f >= F.MICE - 6 && f < 809; const x = 1.0 + k * 0.45, z = -2.0 - k * 0.15, y = CTR.y + (on ? 0 : 0) + 0.3 * (1 - sm(F.MICE - 6, F.MICE + 4, f));
      m.set(f, { mode: 'beg', x, z, y, yaw: 0.3 - k * 0.5, visible: on, expr: 'happy' }); FORKS[k].visible = on; FORKS[k].position.set(x + 0.08, y + 0.18, z + 0.1); FORKS[k].rotation.z = -0.3 + 0.2 * Math.sin(f * 0.3 + k); });
    // ---------- the register: drops in, keys, bell, drawer, price flag ----------
    const regIn = sm(F.BOX - 6, F.APPEARED, f); REG.g.visible = f >= F.BOX - 8; REG.g.position.set(REGP[0], REGP[1] + 2.2 * (1 - regIn * regIn) + 0.05 * Math.max(0, Math.sin((f - F.APPEARED) * 0.6)) * Math.exp(-(f - F.APPEARED) / 8) * (f > F.APPEARED ? 1 : 0), REGP[2]);
    const dings = [F.DING, F.DING2 + 2, TOTAL - 1];
    let hit = 0; for (const d of dings) if (f >= d - 2 && f < d + 8) hit = Math.max(hit, 1 - Math.abs(f - d) / 8);
    REG.ham.rotation.z = 0.9 * hit; REG.bell.rotation.z = 0.12 * Math.sin(f * 1.7) * Math.max(0, ...dings.map((d) => (f >= d ? Math.exp(-(f - d) / 10) : 0)));
    REG.keys.forEach((kg, k) => { kg.position.y = 0.32 + Math.floor(k / 5) * 0.1 - (k === 6 ? 0.03 * hit : 0); });
    const dOut = Math.max(sm(F.DING, F.DING + 5, f) * (1 - sm(1186, 1192, f)), f >= 1254 ? sm(F.DING2, F.DING2 + 4, f) : 0);
    REG.drawer.position.z = 0.32 * dOut;
    REG.flag.position.y = 0.72 + 0.14 * Math.max(sm(F.PRICE - 4, F.POPPED + 2, f), f >= 1254 ? 1 : 0);
    // explainer glow
    WAVE.show(f >= F.BELL - 4 && f < F.PRICE ? sm(F.BELL - 4, F.KITCH2, f) : 0);
    RINGS.forEach((r, k) => { const t0 = F.DING + k * 8, u = (f - t0) / 22; r.visible = u > 0 && u < 1 && f < 1193; r.position.set(REGP[0] + 0.52, REGP[1] + 0.8, REGP[2]); r.scale.setScalar(0.3 + u * 3); r.material.opacity = 1 - u; r.lookAt(r.position.x, r.position.y, r.position.z + 5); });
    // dishes + suds at the end
    SOCKLINE.visible = f >= 1193;
    BUB.forEach((b, k) => { b.visible = f >= 1193 && f < 1254; const t = (f * 0.02 + hash(k)) % 1; b.position.set(-4.2 + (hash(k + 1) - 0.5) * 1.2, 0.95 + t * 0.8, -6.2 + (hash(k + 2) - 0.5) * 0.5); b.scale.setScalar(1 - t * 0.5); });

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const B = (p, h = 1.9) => [[p.x, 0, p.z], [p.x, h, p.z]];
    const vpp = { x: vp.x, z: vp.z };
    if (sh(0, 52)) {            // 1. hook: Vinnie strides past the counter, a coin arcs into his sock, Muffin's head follows it
      cam = { pos: [vp.x + 1.3, 1.35, vp.z + 4.3], look: [vp.x - 0.7, 0.95, vp.z - 1.0], fov: 46 * K.push(u, 0.05) }; dof = { focus: 4.2, cinf: 6 };
    } else if (sh(52, 104)) {   // 2. glide back + wide: his socks jingling down the whole counter
      cam = K.fit([...B(vpp), [-4.4, 0, -1.3], [2, 1.2, -2.2], [vp.x, 0, vp.z + 1]], { yaw: lerp(55, 80, e3(u * 1.6)), pitch: lerp(12, 16, u), fov: 44, margin: 1.1, maxDist: 9 });
    } else if (sh(104, 152)) {  // 3. crane: the busy diner, three hundred pies
      cam = K.fit([[-4.4, 0, -1.3], [2.4, 0, 3.6], [-1, 2.2, -2.2], [0.2, 0, -3.4], [0.2, 1.9, -3.4]], { yaw: lerp(100, 88, e3(u)), pitch: lerp(30, 22, e3(u)), fov: 44, margin: 1.0, maxDist: 10 });
    } else if (sh(152, 204)) {  // 4. Mabel holds up the empty jar — "still went broke" (reaction, medium)
      cam = K.fit([...B({ x: 0.2, z: -3.4 }), [0.5, 1.6, -3.1], [vp.x, 0, vp.z]], { yaw: lerp(78, 86, u), pitch: 8, fov: 38 * K.punch(f, F.BROKE, 0.12, 6), margin: 1.1, maxDist: 6.5 }); dof = { focus: 4, cinf: 8 };
    } else if (sh(204, 277)) {  // 5. fly through the doorway into the kitchen: Mabel baking in the back
      const a = e3((f - 204) / 30); cam = { pos: [lerp(-1.0, -0.2, a), lerp(1.8, 1.7, a), lerp(-2.4, -5.9, a)], look: [lerp(-1.0, 0.6, a), 1.1, -9.0], fov: lerp(46, 50, a) * K.push(u, 0.04) }; dof = { focus: 3.2, cinf: 5 };
    } else if (sh(277, 347)) {  // 6. Muffin stares at the cream (insert-ish medium, cat in full)
      cam = { pos: [-1.4 + 0.2 * u, CTR.y + 1.0, 0.2], look: [-2.3, CTR.y + 0.3, -2.15], fov: 36 * K.push(u, 0.06) }; dof = { focus: 2.7, cinf: 10 };
    } else if (sh(347, 400)) {  // 7. the gold tooth sparkles, the velvet hat drops on (medium)
      cam = K.fit([...B(vpp, 2.4), [vp.x + 0.6, 0.6, vp.z]], { yaw: lerp(80, 72, u), pitch: 6, fov: 36 * K.punch(f, F.HAT, 0.1, 6), margin: 1.25, maxDist: 6 }); dof = { focus: 3.4, cinf: 9 };
    } else if (sh(400, 440)) {  // 8. ...and a pony: Vinnie rides it through the diner (wide, follows the pony)
      cam = K.fit([[ponyP[0] - 0.8, 0, ponyP[2] - 0.5], [ponyP[0] + 0.8, 2.3, ponyP[2] + 0.5]], { yaw: lerp(50, 62, u), pitch: 10, fov: 40, margin: 1.25, maxDist: 6 });
    } else if (sh(440, F.COFFEE - 4)) { // 9. "Sock it away!" he winks (medium close)
      cam = K.fit([...B(vpp), [vp.x, 1.0, vp.z + 0.5]], { yaw: lerp(95, 88, u), pitch: 6, fov: 34, margin: 1.3, maxDist: 5 }); dof = { focus: 3, cinf: 10 };
    } else if (sh(F.COFFEE - 4, F.MAYOR - 6)) { // 10. coffee, pie: coins follow into the sock (glide along the counter)
      cam = K.fit([...B(vpp), [-0.6, 0, -1.3], [0.6, 1.3, -1.3]], { yaw: lerp(60, 40, e3(u * 1.3)), pitch: 14, fov: 40, margin: 1.15, maxDist: 7 });
    } else if (sh(F.MAYOR - 6, 530)) { // 11. even the mayor's birthday cake (wide on the table)
      cam = K.fit([...B({ x: 2.9, z: 2.3 }, 1.6), ...B(vpp), [2.4, 0.8, 1.6]], { yaw: lerp(20, 5, u), pitch: 14, fov: 40 * K.punch(f, F.CAKE, 0.1, 6), margin: 1.2, maxDist: 7 });
    } else if (sh(530, 606)) {  // 12. cousin Rico walks in from the door, socks up to his knees (track then full)
      cam = K.fit([...B({ x: rp.x, z: rp.z }), ...B({ x: 1.0, z: 1.8 }), [rp.x, 0, rp.z + 0.8]], { yaw: lerp(-20, 10, e3(u)), pitch: 10, fov: 42, margin: 1.2, maxDist: 8 });
    } else if (sh(606, 646)) {  // 13. Friday: Rico carries a chair out over his head (wide)
      cam = K.fit([...B({ x: rp.x, z: rp.z }, 2.3), [-2.2, 0, 0.6], [-1.5, 0, -1.5], [3, 2, 6]], { yaw: lerp(150, 140, u), pitch: 14, fov: 44, margin: 1.05, maxDist: 10 });
    } else if (sh(646, 682)) {  // 14. customers eat standing up (low, along the stool-less counter)
      cam = K.fit([[-1.4, 0, -1.5], [0.6, 1.9, -1.5], [-2.2, 0, 0.6]], { yaw: lerp(30, 45, u), pitch: 3, fov: 42 * K.punch(f, F.STANDING, 0.1, 6), margin: 1.2, maxDist: 6 });
    } else if (sh(682, F.SAID - 18)) { // 15. Mabel counts: three hundred pies, two dollars (behind the counter)
      cam = K.fit([...B(mp), [0.3, CTR.y, -2.05], [0.85, CTR.y, -2.05], ...B(vpp)], { yaw: lerp(70, 80, u), pitch: 28, fov: 38 * K.punch(f, F.TWO, 0.1, 6), margin: 1.15, maxDist: 6 }); dof = { focus: 4, cinf: 7 };
    } else if (sh(F.SAID - 18, 809)) { // 16. "Mice," said Vinnie. Two mice beg with forks on the counter
      cam = K.fit([...B(vpp), [1.0, CTR.y, -2.0], [1.5, CTR.y + 0.4, -2.2], ...B(mp)], { yaw: lerp(105, 95, u), pitch: 24, fov: 38, margin: 1.15, maxDist: 6 }); dof = { focus: 3.6, cinf: 7 };
    } else if (sh(809, 866)) {  // 17. from the kitchen doorway: Mabel can't see Vinnie pocketing (over her shoulder)
      cam = { pos: [lerp(-3.4, -3.2, u), 1.8, -9.6], look: [-0.4, 1.0, -2.0], fov: 46 * K.push(u, 0.05) }; dof = { focus: 7, cinf: 3 };
    } else if (sh(866, F.BOX - 10)) { // 18. one snowy night: glide past the snowy windows toward the counter
      cam = { pos: [lerp(-6.0, -4.6, e3(u)), 2.0, lerp(4.5, 2.6, e3(u))], look: [lerp(-7.5, 0.5, e3(u * 1.2)), 1.6, lerp(1.5, -1.6, e3(u * 1.2))], fov: 50 };
    } else if (sh(F.BOX - 10, 950)) { // 19. a brass box drops onto the counter (medium, shake on landing)
      cam = ofs(K.fit([[REGP[0] - 0.6, REGP[1], REGP[2]], [REGP[0] + 0.7, REGP[1] + 1.2, REGP[2]], ...B(vpp), [2.4, CTR.y, -2.15]], { yaw: lerp(75, 82, u), pitch: 10, fov: 38 * K.punch(f, F.APPEARED, 0.12, 6), margin: 1.15, maxDist: 6 }), [...K.shake(f, F.APPEARED, 0.04, 7), 0]); dof = { focus: 3.5, cinf: 8 };
    } else if (sh(950, 1000)) { // 20. a quiet old man pays (full shot of both at the counter)
      cam = K.fit([...B({ x: 0.65, z: -1.3 }), ...B(vpp), [REGP[0], REGP[1] + 1.1, REGP[2]]], { yaw: lerp(60, 50, u), pitch: 8, fov: 38, margin: 1.2, maxDist: 6 });
    } else if (sh(1000, 1041)) { // 21. "Sock it away," Vinnie whispers, crouching (medium)
      cam = K.fit([...B(vpp), [vp.x + 0.3, 0.1, vp.z + 0.3]], { yaw: lerp(110, 100, u), pitch: 6, fov: 34 * K.push(u, 0.06), margin: 1.3, maxDist: 5 }); dof = { focus: 3, cinf: 10 };
    } else if (sh(1041, 1072)) { // 22. the old man says nothing (reaction close, the narrator is on him)
      cam = { pos: [0.3, 1.65, -3.4], look: [0.65, 1.35, -1.3], fov: 40 * K.push(u, 0.06) }; dof = { focus: 2.1, cinf: 12 };
    } else if (sh(1072, F.DING - 2)) { // 23. he points: glide along his arm to the brass box
      const a = e3((f - 1072) / 16); cam = { pos: [lerp(1.6, 2.4, a), lerp(1.6, 1.75, a), lerp(0.4, -0.4, a)], look: [lerp(0.8, REGP[0], a), lerp(1.4, REGP[1] + 0.6, a), lerp(-1.3, REGP[2], a)], fov: 40 };
    } else if (sh(F.DING - 2, F.RANG - 6)) { // 24. DING! insert on the bell + drawer (punch, shake)
      cam = ofs({ pos: [REGP[0] + 1.5, REGP[1] + 1.1, REGP[2] + 2.0], look: [REGP[0] + 0.15, REGP[1] + 0.55, REGP[2]], fov: 40 * K.punch(f, F.DING, 0.15, 6) }, [...K.shake(f, F.DING, 0.03, 7), 0]); dof = { focus: 1.5, cinf: 16 };
    } else if (sh(F.RANG - 6, F.PRICE - 10)) { // 25. the glowing sound line runs into the kitchen: Mabel's head snaps round
      cam = { pos: [lerp(1.7, 1.5, u), 1.7, -5.8], look: [-0.6, 1.15, -8.6], fov: 44 }; dof = { focus: 3.4, cinf: 6 };
    } else if (sh(F.PRICE - 10, 1193)) { // 26. the price pops up for everyone: wide, the whole counter turns
      cam = K.fit([[REGP[0], REGP[1] + 1.2, REGP[2]], ...B({ x: 0.65, z: -1.3 }), [-3.1, 0, -1.3], [4.9, 0, -0.1], ...B(mp), ...B(vpp)], { yaw: lerp(95, 85, u), pitch: lerp(14, 18, u), fov: 44, margin: 1.05, maxDist: 10 });
    } else if (sh(1193, 1222)) { // 27. Vinnie washes dishes (kitchen sink, his socks drying on the line)
      cam = K.fit([...B(vp), [-5.3, 2.0, -6.2], [-3.2, 1.9, -6.2]], { yaw: lerp(60, 70, u), pitch: 10, fov: 42, margin: 1.2, maxDist: 4.6 });
    } else if (sh(1222, 1258)) { // 28. Muffin finally gets the cream (cat, counter)
      cam = { pos: [-1.2 + 0.15 * u, CTR.y + 1.0, 0.2], look: [-2.1, CTR.y + 0.3, -2.15], fov: 38 * K.push(u, 0.06) }; dof = { focus: 2.6, cinf: 10 };
    } else {                    // 29. the cash register got its ding: wide, Mabel at the till, ends on the last DING
      cam = ofs(K.fit([[REGP[0], REGP[1] + 1.2, REGP[2]], ...B(mp), [-2.3, CTR.y, -2.15], [-3.1, 0, -1.3], [3.5, 0, -0.1]], { yaw: lerp(105, 92, u), pitch: lerp(18, 12, u), fov: 44 * K.punch(f, TOTAL - 10, 0.12, 6), margin: lerp(1.15, 1.0, u), maxDist: 9 }), [...K.shake(f, TOTAL - 10, 0.03, 7), 0]);
    }
    if (!kitchen && !(f >= 204 && f < 277)) cam.pos = [clamp(cam.pos[0], -7.5, 7.5), clamp(cam.pos[1], 0.4, 3.8), clamp(cam.pos[2], -4.5, 9.5)];
    else if (!(f >= 204 && f < 236)) cam.pos = [clamp(cam.pos[0], -5.6, 2.6), clamp(cam.pos[1], 0.4, 3.8), clamp(cam.pos[2], -10.6, -5.5)];
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (f >= F.GOLD - 2 && f < F.GOLD + 18) K.sparks(f, F.GOLD - 2, F.GOLD + 6, () => [vp.x + 0.1 * Math.sin(vp.yaw), 1.72, vp.z + 0.1 * Math.cos(vp.yaw) + 0.12], { dir: [0, 0.5, 1], spread: 1, rate: 8, speed: 1.2, life: 10, color: '#fff2a0', seed: 3 });
    if (f >= F.DING - 2 && f < F.DING + 12) K.sparks(f, F.DING, F.DING + 4, [REGP[0] + 0.52, REGP[1] + 0.8, REGP[2]], { dir: [0, 1, 0.3], spread: 1.2, rate: 10, speed: 1.5, life: 12, color: '#ffe27a', seed: 6 });
    K.steam(f, [-1.0, 1.7, -10.2], { rate: 3, size: 0.4, rise: 1.0, drift: [0.1, 0], dark: 0.2, seed: 4 });   // oven
    K.steam(f, [-4.6, CTR.y + 0.85, -2.4], { rate: 2, size: 0.15, rise: 0.6, drift: [0, 0], seed: 5 });     // coffee urn
    K.steam(f, [-3.6, CTR.y + 0.5, -2.25], { rate: 1, size: 0.12, rise: 0.3, drift: [0, 0], seed: 9 });     // warm pie
    if (f >= F.APPEARED && f < F.APPEARED + 20) K.puff(f, F.APPEARED, REGP[0], REGP[2] + 0.35, 8, 0.25, '#f4efe4');
    if (f >= 612 && f < 640) K.puff(f, 612, -0.5, -0.6, 6, 0.3);
    K.mist(f, 600, 14); K.mist(f, 858, 16);
    // ---------- graphics: badges + reaction icons ----------
    K.badge(f, F.SOCKS, 'SOCK: 20c', () => [vp.x, 0.6, vp.z], { icon: 'coin', f1: 100, size: 0.9 });
    K.badge(f, F.PIES, '300 PIES A WEEK', { sx: 0.45, sy: 0.18 }, { icon: 'check', f1: F.BROKE - 4 });
    K.badge(f, F.BROKE, 'JAR: $2', { sx: 0.45, sy: 0.18 }, { icon: 'x', f1: 204 });
    K.badge(f, F.PONY, 'GOLD TOOTH + HAT + PONY', { sx: 0.45, sy: 0.17 }, { icon: 'coin', f1: 438 });
    K.badge(f, F.CAKE, "MAYOR'S CAKE: 50c", { sx: 0.45, sy: 0.17 }, { icon: 'coin', f1: 528 });
    K.badge(f, F.KNEES, 'KNEE SOCKS = MORE COINS', { sx: 0.45, sy: 0.17 }, { icon: 'up', f1: 604 });
    K.badge(f, F.FRIDAY, 'FRIDAY', { sx: 0.45, sy: 0.15 }, { icon: 'clock', f1: 640 });
    K.badge(f, F.CHAIRS, 'CHAIRS: SOLD', { sx: 0.45, sy: 0.21 }, { style: 'stamp', f1: 680 });
    K.badge(f, F.PIES7, '300 PIES = $2', { sx: 0.45, sy: 0.17 }, { icon: 'warn', f1: F.SAID - 18 });
    K.badge(f, F.APPEARED, 'NEW: BRASS BOX', { sx: 0.45, sy: 0.17 }, { icon: 'warn', f1: 946 });
    K.badge(f, F.KITCH2, 'EVERY SALE = DING', { sx: 0.45, sy: 0.17 }, { style: 'stamp', f1: 1190 });
    K.emote(f, 34, 'qbang', [-2.6, CTR.y + 0.75, -2.05], { dur: 26 });
    K.emote(f, F.BROKE - 2, 'bang', MABEL, { dur: 22 });
    K.emote(f, F.CREAM - 4, 'heart', [-2.55, CTR.y + 0.85, -2.15], { dur: 30 });
    K.emote(f, F.SAID + 18, 'anger', MABEL, { dur: 24 });
    K.emote(f, F.POINTED + 6, 'sweat', VIN, { dur: 20 });
    K.emote(f, F.KITCH2 - 6, 'bang', MABEL, { dur: 22 });
    K.emote(f, F.CREAM2, 'heart', [-2.3, CTR.y + 0.8, -2.15], { dur: 30 });
    // ---------- light: warm lamp-lit diner (day-ish evening) -> snowy night ----------
    const L = K.light('interior', { az: 130, el: 45, hemi: snowy ? 0.32 : 0.42, sunI: snowy ? 0.5 : 0.8, sun: '#ffd0a0', exposure: snowy ? 1.8 : 1.85, sat: 0.78, bloom: 0.55, vig: 0.34, ink: 0.5, cardTint: '#fff0e0', fog: '#1a1210', fogNear: 14, fogFar: 40 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
