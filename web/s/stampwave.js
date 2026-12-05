// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Every Stamp Gets Wavy Black Lines" — invented story, engine 11: The Loophole (SCRIPTS.md §000).
// Rollo ("Lick and stick!") peels the clean stamps off his own incoming mail and sends them out again: 900 letters on one
// stamp, his pigeon Pip (who only wants to carry one letter) is the wet sponge. Gold slippers, a velvet mailbag, an
// envelope-shaped hot tub; cousin Vinnie's peeling machine sprays stamps like confetti; the post office sells four stamps.
// Postmaster Gwen's warning letter gets its stamp peeled too. One snowy night a quiet old clerk takes his letter — KA-CHUNK —
// and points: wavy black lines across the stamp. Pip finally carries a letter: Rollo's apology, with a brand-new stamp.
// Real why: post offices "cancel" every stamp with ink lines/postmarks the moment it is mailed so it can't be reused.
import { TOTAL, LINES, wf } from './stampwave_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, ROLLO, VIN, GWEN, CLERK, CUST = [], PIP, FLY = [], SLOT = [], CONF = [], STAMPH, TUB, SLIPS, BAG, MACH, CRANK, LET = {}, STAMPER, WARN, SNOW = [], BOARD4, APOL, WAVES, ROWLET = [], PILE;
const PO = 40;                       // post office offset (x)
const DESK = [-0.6, 0.86, -2.0];     // Rollo's desk top
const CTR = { y: 1.05, z: -1.4 };    // post office counter (top height, front z)
const HERO = [PO + 0.3, CTR.y + 0.06, -1.55];   // the hero letter on the counter

function canvasTex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4; return t; }
// the stamp artwork: perforated white frame, a red-and-gold picture of a pigeon over a snowy town, "50¢"
const stampArt = (cancelled) => canvasTex(200, 240, (g, w, h) => { g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2a1612'; for (let x = 0; x <= w; x += 20) { g.beginPath(); g.arc(x, 0, 7, 0, 7); g.arc(x, h, 7, 0, 7); g.fill(); } for (let y = 0; y <= h; y += 20) { g.beginPath(); g.arc(0, y, 7, 0, 7); g.arc(w, y, 7, 0, 7); g.fill(); }
  const gr = g.createLinearGradient(0, 22, 0, h - 22); gr.addColorStop(0, '#c8283a'); gr.addColorStop(1, '#7a1424'); g.fillStyle = gr; g.fillRect(22, 22, w - 44, h - 44);
  g.fillStyle = '#e8b04a'; g.fillRect(22, h - 80, w - 44, 6); g.fillStyle = '#fbf6ea'; for (let k = 0; k < 5; k++) { g.fillRect(34 + k * 28, h - 74 - (k % 2) * 14, 20, 30 + (k % 2) * 14); }
  g.fillStyle = '#e8eef8'; g.beginPath(); g.ellipse(w / 2, 92, 34, 22, -0.2, 0, 7); g.fill(); g.beginPath(); g.arc(w / 2 + 30, 72, 14, 0, 7); g.fill(); g.fillStyle = '#e8b04a'; g.beginPath(); g.moveTo(w / 2 + 42, 70); g.lineTo(w / 2 + 56, 74); g.lineTo(w / 2 + 42, 78); g.fill();
  g.fillStyle = '#fbf6ea'; g.font = '900 34px Arial Black, Arial'; g.textAlign = 'center'; g.fillText('50¢', w / 2, 52); g.font = '900 18px Arial'; g.fillText('SNOWVILLE', w / 2, h - 30);
  if (cancelled) { g.strokeStyle = '#0c0a10'; g.lineWidth = 12; g.lineCap = 'round'; for (let k = 0; k < 5; k++) { g.beginPath(); for (let x = -10; x <= w + 10; x += 5) { const y = 40 + k * 42 + Math.sin(x * 0.06) * 12; x === -10 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); } } });
// the cancellation: a round postmark and six wavy black lines (transparent canvas laid over the stamp)
const cancelArt = () => canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111018'; g.lineWidth = 11; g.lineCap = 'round';
  g.beginPath(); g.arc(128, 128, 100, 0, 7); g.stroke(); g.fillStyle = '#111018'; g.font = '900 34px Arial'; g.textAlign = 'center'; g.fillText('SNOWVILLE', 128, 118); g.fillText('DEC 5', 128, 162); }, [1, 1]);

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { MAILED: W(0, 'mailed'), N900: W(0, '900'), STAMP0: W(0, 'stamp'), PIGEON0: W(0, 'pigeon'), LICK0: W(0, 'licking'),
      ARRIVED: W(1, 'arrived'), CLEAN: W(1, 'clean'), PEELED: W(1, 'peeled'), LICK1: W(1, 'lick'), STICK1: W(1, 'stick'),
      SOLD: W(2, 'sold'), HALF: W(2, 'half'), GOLD: W(2, 'gold'), VELVET: W(2, 'velvet'), HOT: W(2, 'hot'), ENVELOPE: W(2, 'envelope'),
      PIP: W(3, 'pip'), WANTED: W(3, 'wanted'), CARRY: W(3, 'carry'), INSTEAD: W(3, 'instead'), SPONGE: W(3, 'sponge'),
      VINNIE: W(4, 'vinnie'), BUILT: W(4, 'built'), MACHINE: W(4, 'machine'), FLEW: W(4, 'flew'), CONFETTI: W(4, 'confetti'),
      POST5: W(5, 'post'), SOLD5: W(5, 'sold'), FOUR: W(5, 'four'), FOUR2: W(5, 'four'),
      GWEN: W(6, 'gwen'), WARNMAIL: W(6, 'mailed'), WARNING: W(6, 'warning'), PEEL6: W(6, 'peeled'), TOO: W(6, 'too'),
      REMEMBER: W(7, 'remember'), RIGHT: W(7, 'right'),
      SNOWY: W(8, 'snowy'), QUIET: W(8, 'quiet'), CLERKW: W(8, 'clerk'), TOOK: W(8, 'took'),
      LICK9: W(9, 'lick'), WINKED: W(9, 'winked'), SLID: W(9, 'slid'), SAME: W(9, 'same'),
      KACHUNK: W(10, 'kachunk'), WORD: W(10, 'word'), POINTED: W(10, 'pointed'),
      WAVY: W(11, 'wavy'), LINES11: W(11, 'lines'), ACROSS: W(11, 'across'), SCRIBBLED: W(11, 'scribbled'), NEVER: W(11, 'never'), TRAVELS: W(11, 'travels'),
      THATS: W(12, 'thats'), STAMPS12: W(12, 'stamps'), WAVY12: W(12, 'wavy'),
      PIP13: W(13, 'pip'), CARRIED: W(13, 'carried'), APOLOGY: W(13, 'apology'), BRAND: W(13, 'brandnew'), STAMP13: W(13, 'stamp') };
    const stampM = new THREE.MeshStandardMaterial({ map: stampArt(false), roughness: 0.6 }), stampMC = new THREE.MeshStandardMaterial({ map: stampArt(true), roughness: 0.6 }), cancelM = new THREE.MeshStandardMaterial({ map: cancelArt(), roughness: 0.8 });
    const envM = K.toon({ color: '#f4ecd8', kind: 'fabric', amt: 0.08 }), envM2 = K.toon({ color: '#e8d4b0', kind: 'fabric', amt: 0.08 });
    // an envelope with a stamp (and an optional cancellation overlay): w x h, lying in its local XY plane
    const letter = (w = 0.34, h = 0.22, parent = sc, opt = {}) => { const g = K.group(parent);
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.008), opt.red ? K.toon({ color: '#d84a3a', kind: 'fabric', amt: 0.1 }) : envM); g.add(b);
      const fl = new THREE.Mesh(new THREE.ConeGeometry(w * 0.5, h * 0.45, 3), envM2); fl.rotation.z = Math.PI; fl.scale.z = 0.02; fl.position.set(0, h * 0.25, 0.006); g.add(fl);
      for (let k = 0; k < 3; k++) { const ln = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.4, h * 0.035), new THREE.MeshBasicMaterial({ color: '#3a3040' })); ln.position.set(-w * 0.05, -h * 0.12 - k * h * 0.11, 0.0055); g.add(ln); }
      const sw = opt.cancel ? 0.27 : 0.2; const st = new THREE.Mesh(new THREE.PlaneGeometry(w * sw, w * sw * 1.2), stampM); st.position.set(w * (0.5 - sw / 2 - 0.04), h * 0.5 - w * sw * 0.6 - 0.01, 0.0062); g.add(st); g.userData.stamp = st;
      if (opt.cancel) { const c = new THREE.Mesh(new THREE.CircleGeometry(w * 0.11, 28), cancelM); c.position.set(st.position.x - w * 0.22, st.position.y, 0.0063); c.visible = false; g.add(c);
        g.userData.setCancel = (on) => { c.visible = on; st.material = on ? stampMC : stampM; }; }
      return g; };

    // ================= Rollo's attic flat (night, lamp-lit) =================
    const G = K.group();
    const floorT = canvasTex(256, 256, (g) => { for (let k = 0; k < 8; k++) { g.fillStyle = ['#7a4a2a', '#6a3e22', '#845230', '#704426'][k % 4]; g.fillRect(0, k * 32, 256, 32); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, k * 32, 256, 2); g.fillRect((k * 97) % 256, k * 32, 2, 32); } }, [4, 4]);
    K.slab(-5.5, 5.5, -0.1, 0, -4.2, 6, K.toon({ color: '#ffffff', map: floorT, kind: 'wood', amt: 0.15 }), G, false);
    const paper = canvasTex(256, 256, (g) => { g.fillStyle = '#2e5a4a'; g.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 32) { g.fillStyle = '#356a56'; g.fillRect(x, 0, 12, 256); } for (let y = 16; y < 256; y += 64) for (let x = 16; x < 256; x += 32) { g.fillStyle = '#e8b04a'; g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x + 5, y); g.lineTo(x, y + 6); g.lineTo(x - 5, y); g.fill(); } }, [6, 2]);
    const wallM = K.toon({ color: '#ffffff', map: paper, kind: 'plaster', amt: 0.12 }), wain = K.mat('wood', '#4a2a18', { detail: 0.5 }), trim = K.paint('#e8d8b0', { rough: 0.5 });
    K.slab(-5.5, 5.5, 0, 3.8, -4.4, -4.2, wallM, G); K.slab(-5.7, -5.5, 0, 3.8, -4.2, 6, wallM, G); K.slab(5.5, 5.7, 0, 3.8, -4.2, 6, wallM, G);
    K.slab(-5.5, 5.5, 0, 0.9, -4.2, -4.12, wain, G); K.slab(-5.5, 5.5, 0.9, 0.97, -4.22, -4.08, trim, G); K.slab(-5.48, -5.4, 0, 0.9, -4.2, 6, wain, G); K.slab(5.4, 5.48, 0, 0.9, -4.2, 6, wain, G);
    // sloped attic ceiling beams
    K.slab(-5.7, 5.7, 3.8, 3.92, -4.4, 6, K.mat('wood', '#3a2010'), G, false); for (let x = -5; x <= 5; x += 1.25) K.slab(x - 0.07, x + 0.07, 3.55, 3.8, -4.2, 6, K.mat('wood', '#5a3418'), G, false);
    // round attic window with the snowy town at night
    const night = canvasTex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0c1634'); gr.addColorStop(0.65, '#2a3a6a'); gr.addColorStop(1, '#c8d4ec'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 5; k++) { g.fillStyle = '#161a30'; g.fillRect(k * 56 - 8, 120 + (k % 2) * 24, 48, 140); g.fillStyle = '#ffcf7a'; for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) if (hash(k * 9 + r * 3 + c) > 0.35) g.fillRect(k * 56 + c * 20, 136 + (k % 2) * 24 + r * 32, 12, 14); }
      g.fillStyle = '#eef2fa'; g.fillRect(0, 210, w, 46); for (let k = 0; k < 120; k++) { g.beginPath(); g.arc(hash(k) * w, hash(k + 3) * h, 1 + hash(k + 5) * 2, 0, 7); g.fill(); } });
    { const wn = new THREE.Mesh(new THREE.CircleGeometry(0.85, 40), new THREE.MeshBasicMaterial({ map: night })); wn.position.set(-2.4, 2.3, -4.18); wn.userData.ndSkip = true; G.add(wn);
      const fr = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.08, 10, 40), K.mat('wood', '#e8d8b0')); fr.position.set(-2.4, 2.3, -4.12); G.add(fr);
      for (const a of [0, Math.PI / 2]) { const bar = K.rbox(1.7, 0.05, 0.05, 0.01, K.mat('wood', '#e8d8b0'), -2.4, 2.3, -4.12, G); bar.rotation.z = a; }
      K.rbox(0.3, 1.9, 0.08, 0.04, K.toon({ color: '#a8283a', kind: 'fabric', amt: 0.3 }), -3.5, 2.3, -4.05, G); K.rbox(0.3, 1.9, 0.08, 0.04, K.toon({ color: '#a8283a', kind: 'fabric', amt: 0.3 }), -1.3, 2.3, -4.05, G); }
    // the front door with a brass mail slot (letters arrive through it)
    K.rbox(1.2, 2.3, 0.1, 0.04, K.mat('wood', '#7a2e24', { detail: 0.4 }), 3.2, 1.15, -4.12, G);
    for (const [y, h] of [[1.75, 0.5], [0.55, 0.6]]) K.rbox(0.9, h, 0.04, 0.02, K.mat('wood', '#8a3a2a'), 3.2, y, -4.05, G);
    K.rbox(0.42, 0.08, 0.04, 0.02, K.gold({ rough: 0.3 }), 3.2, 1.2, -4.02, G); K.sphere(0.06, K.gold(), 3.7, 1.1, -4.02, G);
    { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.22), S.textMat('NO|BILLS', { bg: '#f4ead2', fg: '#7a2e24', w: 200, h: 90 })); p.position.set(3.2, 1.55, -4.0); G.add(p); }
    // desk: lamp, ink pad, stamp tin, stack of letters, a teacup, a little sign "LICK & STICK"
    { const d = K.group(G); d.position.set(DESK[0], 0, DESK[2]); K.rbox(2.2, 0.08, 1.0, 0.03, K.mat('wood', '#6a3a1e', { detail: 0.5 }), 0, 0.82, 0, d);
      for (const [x, z] of [[-1, -0.42], [1, -0.42], [-1, 0.42], [1, 0.42]]) K.cyl(0.04, 0.035, 0.82, K.mat('wood', '#4a2410'), x, 0, z, d, 8);
      K.rbox(0.6, 0.5, 0.9, 0.03, K.mat('wood', '#5a2e16'), -0.75, 0.5, 0, d); for (const y of [0.35, 0.6]) K.sphere(0.03, K.gold(), -0.75, y, 0.46, d);
      K.cyl(0.12, 0.14, 0.04, K.gold(), -0.95, 0.86, -0.38, d, 18); K.cyl(0.015, 0.015, 0.45, K.gold(), -0.95, 0.86, -0.38, d, 8); const sh = K.cyl(0.18, 0.08, 0.18, K.paint('#2e6a4a', { rough: 0.4 }), -0.95, 1.25, -0.38, d, 20); void sh;
      K.rbox(0.18, 0.04, 0.12, 0.01, K.paint('#2a1a40'), -0.2, 0.88, -0.3, d); K.cyl(0.07, 0.07, 0.06, K.paint('#c8283a', { rough: 0.3 }), 0.3, 0.86, -0.32, d, 18);
      K.cyl(0.05, 0.04, 0.07, K.paint('#f4efe4'), -0.7, 0.86, 0.25, d, 12); K.cyl(0.08, 0.08, 0.01, K.paint('#f4efe4'), -0.7, 0.86, 0.25, d, 16);
      for (let k = 0; k < 14; k++) { const L = letter(0.34, 0.22, d); L.rotation.set(-Math.PI / 2, 0, (hash(k) - 0.5) * 0.4); L.position.set(-0.75 + hash(k + 2) * 0.1, 0.87 + k * 0.012, -0.05 + hash(k + 4) * 0.1); }
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.16), S.textMat('LICK & STICK', { bg: '#e8b04a', fg: '#2a1612', w: 300, h: 110 })); sg.position.set(0.3, 0.98, -0.42); d.add(sg); }
    // the 900-letter mountain + a sack, a bookshelf, framed pictures, armchair, rug, coat rack, a fireplace glow
    PILE = K.group(sc); for (let k = 0; k < 150; k++) { const L = letter(0.32, 0.2, PILE); const a = hash(k) * 6.28, r = Math.sqrt(hash(k + 1)) * 1.0, y = (1 - r) * 0.9 * hash(k + 7); L.position.set(Math.cos(a) * r, 0.03 + y, Math.sin(a) * r * 0.7); L.rotation.set(-Math.PI / 2 + (hash(k + 2) - 0.5) * 0.9, (hash(k + 3) - 0.5) * 0.6, hash(k + 5) * 6.28); }
    PILE.position.set(-3.7, 0, -2.6);
    { const sk = K.sphere(0.45, K.toon({ color: '#8a6a40', kind: 'fabric', amt: 0.3 }), -2.3, 0.4, -3.3, G, 1, 1.0, 0.8); void sk; const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.2), S.textMat('U.S. MAIL?', { bg: '#8a6a40', fg: '#fbf6ea', w: 200, h: 100, border: false })); lb.position.set(-2.3, 0.45, -2.93); G.add(lb); }
    { const b = K.group(G); b.position.set(5.1, 0, -1.6); b.rotation.y = -Math.PI / 2; K.rbox(2.0, 2.4, 0.4, 0.03, K.mat('wood', '#5a3018'), 0, 1.2, 0, b);
      for (let s = 0; s < 4; s++) { K.rbox(1.9, 0.04, 0.38, 0.01, K.mat('wood', '#6a3a20'), 0, 0.35 + s * 0.55, 0.02, b); for (let k = 0; k < 9; k++) { const hh = 0.28 + hash(s * 11 + k) * 0.14; K.rbox(0.12, hh, 0.26, 0.01, K.paint(['#a8283a', '#2e5a8a', '#e8b04a', '#3a7a4a', '#6a3a8a'][(s + k) % 5], { rough: 0.6 }), -0.8 + k * 0.2, 0.37 + s * 0.55 + hh / 2, 0.04, b); } } }
    [['STAMP|KING', '#e8b04a', -1.0], ['MOM', '#2e5a8a', 0.6], ['RICH|SOON', '#a8283a', 1.9]].forEach(([t, c, z]) => { K.rbox(0.06, 0.85, 0.7, 0.02, K.gold({ rough: 0.35 }), -5.44, 2.25, z, G); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.72), S.textMat(t, { bg: c, fg: '#fbf6ea', w: 180, h: 220, border: false })); p.position.set(-5.4, 2.25, z); p.rotation.y = Math.PI / 2; G.add(p); });
    K.slab(-3.0, 2.0, 0.0, 0.014, -0.8, 3.0, K.toon({ color: '#ffffff', map: canvasTex(128, 128, (g) => { g.fillStyle = '#8a2a2e'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#e8b04a'; g.lineWidth = 6; g.strokeRect(10, 10, 108, 108); g.fillStyle = '#e8b04a'; g.beginPath(); g.arc(64, 64, 24, 0, 7); g.fill(); }), kind: 'fabric' }), G, false);
    { const c = K.group(G); c.position.set(4.3, 0, 2.6); c.rotation.y = -2.2; K.rbox(1.0, 0.5, 0.9, 0.12, K.toon({ color: '#6a3a8a', kind: 'fabric', amt: 0.3 }), 0, 0.3, 0, c); K.rbox(1.0, 0.8, 0.25, 0.12, K.toon({ color: '#6a3a8a', kind: 'fabric', amt: 0.3 }), 0, 0.85, -0.35, c); for (const s of [-1, 1]) K.rbox(0.2, 0.35, 0.9, 0.08, K.toon({ color: '#5a2e7a', kind: 'fabric' }), s * 0.5, 0.6, 0, c); }
    { const cr = K.group(G); cr.position.set(4.9, 0, -3.6); K.cyl(0.03, 0.05, 1.9, K.mat('wood', '#4a2a18'), 0, 0, 0, cr, 8); K.sphere(0.2, K.paint('#2a2a40', { rough: 0.5 }), 0.1, 1.75, 0, cr, 1, 0.5, 1); K.cyl(0.13, 0.13, 0.25, K.paint('#2a2a40'), 0.1, 1.75, 0, cr, 16); K.sphere(0.2, K.toon({ color: '#c8283a', kind: 'fabric' }), -0.1, 1.5, 0, cr, 0.6, 1.4, 0.6); }
    { const fp = K.group(G); fp.position.set(-5.3, 0, 3.6); fp.rotation.y = Math.PI / 2; K.rbox(1.8, 1.4, 0.5, 0.04, K.mat('brick', '#8a3a2a'), 0, 0.7, 0, fp); K.rbox(2.0, 0.12, 0.6, 0.03, K.mat('wood', '#4a2410'), 0, 1.45, 0.02, fp);
      const mouth = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.7), new THREE.MeshBasicMaterial({ color: '#1a0a06' })); mouth.position.set(0, 0.5, 0.26); fp.add(mouth); for (let k = 0; k < 3; k++) K.cyl(0.05, 0.05, 0.6, K.mat('wood', '#3a2010'), -0.2 + k * 0.2, 0.2, 0.2, fp, 8).rotation.z = Math.PI / 2;
      for (let k = 0; k < 3; k++) { const ss = K.rbox(0.12, 0.25, 0.05, 0.02, K.toon({ color: ['#c8283a', '#3a7a4a', '#e8b04a'][k], kind: 'fabric' }), -0.6 + k * 0.6, 1.25, 0.3, fp); void ss; } }
    S.bake(G);
    // the mail slot: 6 letters that slide through and drop on "arrived"
    for (let k = 0; k < 6; k++) SLOT.push(letter(0.3, 0.19));
    // the stream of re-stamped letters flying from the desk into the pile (the hook, in motion)
    for (let k = 0; k < 10; k++) FLY.push(letter(0.3, 0.19));
    // the hero stamp in Rollo's fingers (follows his right hand)
    STAMPH = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.24), stampM); STAMPH.material = stampM; sc.add(STAMPH); STAMPH.material.side = THREE.DoubleSide;
    // gold slippers, velvet mailbag, the envelope hot tub, Vinnie's peeling machine
    SLIPS = K.group(sc); for (const s of [-1, 1]) { const sl = K.sphere(0.12, K.gold({ rough: 0.2 }), s * 0.14, 0.05, 0, SLIPS, 0.7, 0.4, 1.4); void sl; K.sphere(0.06, K.toon({ color: '#fbf6ea', kind: 'fabric' }), s * 0.14, 0.11, 0.08, SLIPS, 1.2, 0.8, 1); }
    BAG = K.group(sc); K.sphere(0.32, K.toon({ color: '#5a1e6a', kind: 'fabric', amt: 0.25 }), 0, 0.32, 0, BAG, 1, 1.1, 0.8); K.cyl(0.16, 0.2, 0.08, K.gold(), 0, 0.62, 0, BAG, 18);
    { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.16), S.textMat('R', { bg: '#e8b04a', fg: '#5a1e6a', w: 120, h: 64 })); t.position.set(0, 0.35, 0.26); BAG.add(t); for (let k = 0; k < 6; k++) { const L = letter(0.22, 0.14, BAG); L.position.set(-0.15 + k * 0.06, 0.72, 0); L.rotation.set(0, 0, (k - 2.5) * 0.15); } }
    TUB = K.group(sc); { const wM = K.paint('#f8f4ea', { rough: 0.15 });
      K.rbox(1.9, 0.62, 1.2, 0.18, wM, 0, 0.31, 0, TUB); const flap = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.6, 3), K.paint('#efe6d2', { rough: 0.2 })); flap.rotation.set(-Math.PI / 2, 0, Math.PI); flap.scale.set(1, 1, 0.06); flap.position.set(0, 0.64, -0.6); flap.rotation.x = -0.3; TUB.add(flap);
      const wt = K.rbox(1.65, 0.05, 0.95, 0.12, K.paint('#7ac8e8', { rough: 0.05, metal: 0.2 }), 0, 0.6, 0.02, TUB); void wt;
      const st = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.43), stampM); st.position.set(0.66, 0.32, 0.605); TUB.add(st);
      for (const [x, z] of [[-0.8, -0.5], [0.8, -0.5], [-0.8, 0.5], [0.8, 0.5]]) K.sphere(0.07, K.gold(), x, 0.0, z, TUB);
      K.cyl(0.025, 0.025, 0.5, K.gold(), -0.85, 0.6, -0.45, TUB, 8); for (let k = 0; k < 10; k++) K.sphere(0.08 + hash(k) * 0.06, K.paint('#ffffff', { rough: 0.3 }), -0.6 + hash(k + 1) * 1.2, 0.64, -0.35 + hash(k + 2) * 0.7, TUB); }
    MACH = K.group(sc); { const red = K.paint('#c8283a', { rough: 0.25 }), brass = K.gold({ rough: 0.3 });
      K.rbox(1.0, 1.1, 0.8, 0.1, red, 0, 0.75, 0, MACH); K.rbox(1.06, 0.08, 0.86, 0.03, brass, 0, 1.32, 0, MACH); K.rbox(1.06, 0.08, 0.86, 0.03, brass, 0, 0.2, 0, MACH);
      for (const [x, z] of [[-0.42, -0.32], [0.42, -0.32], [-0.42, 0.32], [0.42, 0.32]]) K.cyl(0.04, 0.05, 0.2, K.chrome(), x, 0, z, MACH, 10);
      const hop = K.cyl(0.35, 0.18, 0.4, brass, 0, 1.36, 0, MACH, 20); void hop; const fun = K.cyl(0.08, 0.14, 0.5, K.chrome(), 0.5, 1.0, 0, MACH, 16); fun.rotation.z = -1.2;
      for (let k = 0; k < 3; k++) { const g = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.03, 8, 20), brass); g.position.set(-0.51, 0.55 + k * 0.25, 0); g.rotation.y = Math.PI / 2; MACH.add(g); }
      CRANK = K.group(MACH); CRANK.position.set(-0.56, 0.95, 0); K.cyl(0.02, 0.02, 0.35, K.chrome(), 0, 0, 0, CRANK, 8); K.sphere(0.05, K.paint('#1a1a1a'), 0, 0.35, 0, CRANK);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.3), S.textMat('PEEL-O-MATIC', { bg: '#e8b04a', fg: '#7a1424', w: 400, h: 140 })); lb.position.set(0, 0.8, 0.41); MACH.add(lb);
      const gauge = K.cyl(0.1, 0.1, 0.03, K.paint('#f4efe4'), 0.25, 1.05, 0.41, MACH, 20); gauge.rotation.x = Math.PI / 2; }
    // stamp confetti from the machine's chute
    for (let k = 0; k < 70; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.096), stampM); m.material.side = THREE.DoubleSide; sc.add(m); CONF.push(m); }
    // warning letter (red envelope from Postmaster Gwen)
    WARN = letter(0.36, 0.23, sc, { red: true });
    { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.07), S.textMat('WARNING', { bg: '#d84a3a', fg: '#fbf6ea', w: 200, h: 64, border: false })); t.position.set(-0.04, -0.03, 0.006); WARN.add(t); }

    // ================= the Snowville Post Office (night) =================
    const P = K.group();
    const tile = canvasTex(256, 256, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#2a2a34' : '#c8b48a'; g.fillRect(x * 32, y * 32, 32, 32); } }, [7, 7]);
    K.slab(PO - 6, PO + 6, -0.1, 0, -4.6, 7, K.toon({ color: '#ffffff', map: tile, kind: 'grime', amt: 0.2 }), P, false);
    const pwall = canvasTex(256, 256, (g) => { g.fillStyle = '#7a2e2a'; g.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 64) { g.fillStyle = '#86362e'; g.fillRect(x, 0, 30, 256); } g.fillStyle = '#e8b04a'; for (let y = 24; y < 256; y += 64) for (let x = 15; x < 256; x += 32) g.fillRect(x - 2, y - 2, 4, 4); }, [6, 2]);
    const pwM = K.toon({ color: '#ffffff', map: pwall, kind: 'plaster', amt: 0.12 });
    K.slab(PO - 6, PO + 6, 0, 4.2, -4.8, -4.6, pwM, P); K.slab(PO - 6.2, PO - 6, 0, 4.2, -4.6, 7, pwM, P); K.slab(PO + 6, PO + 6.2, 0, 4.2, -4.6, 7, pwM, P);
    K.slab(PO - 6, PO + 6, 0, 1.0, -4.6, -4.52, wain, P); K.slab(PO - 5.98, PO - 5.9, 0, 1.0, -4.6, 7, wain, P); K.slab(PO + 5.9, PO + 5.98, 0, 1.0, -4.6, 7, wain, P);
    K.slab(PO - 6.2, PO + 6.2, 4.2, 4.32, -4.8, 7, K.mat('wood', '#3a2010'), P, false); for (let x = -5; x <= 5; x += 1.6) K.slab(PO + x - 0.08, PO + x + 0.08, 3.98, 4.2, -4.6, 7, K.mat('wood', '#4a2a14'), P, false);
    { const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.6), S.textMat('SNOWVILLE POST OFFICE', { bg: '#1e2a40', fg: '#e8c870', w: 900, h: 130 })); sg.position.set(PO, 3.55, -4.5); P.add(sg); }
    // pigeonhole sorting wall behind the counter (hundreds of little cubbies, many with letters)
    { const pw = K.group(P); pw.position.set(PO - 0.4, 0, -4.4); const wd = K.mat('wood', '#8a5a30', { detail: 0.4 });
      K.rbox(5.2, 2.3, 0.4, 0.03, K.mat('wood', '#5a3418'), 0, 2.05, 0, pw);
      for (let r = 0; r < 8; r++) for (let c = 0; c < 18; c++) { const x = -2.45 + c * 0.29, y = 1.05 + r * 0.27; K.rbox(0.25, 0.22, 0.05, 0.01, wd, x, y + 0.11, 0.2, pw);
        if (hash(r * 31 + c) > 0.4) { const L = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.01), hash(r * 7 + c) > 0.8 ? K.paint('#d84a3a') : envM); L.position.set(x, y + 0.1, 0.24); L.rotation.z = (hash(r + c * 3) - 0.5) * 0.3; pw.add(L); } } }
    // the counter with a brass grille, a scale, an ink pad, a bell, a wreath, a clock, posters, mail sacks, a Christmas tree
    { const c = K.group(P); c.position.set(PO, 0, CTR.z - 0.4); K.rbox(8.0, 1.0, 0.8, 0.05, K.mat('wood', '#6a3a1e', { detail: 0.5 }), 0, 0.5, 0, c);
      for (let x = -3.6; x < 3.8; x += 0.9) K.rbox(0.7, 0.6, 0.04, 0.03, K.mat('wood', '#8a4a2a'), x + 0.35, 0.52, 0.41, c);
      K.rbox(8.2, 0.08, 1.0, 0.03, K.paint('#2e4a3a', { rough: 0.3 }), 0, 1.01, 0, c); K.rbox(8.2, 0.06, 0.06, 0.02, K.gold(), 0, 0.06, 0.42, c);
      for (const gx of [-2.4, 2.4]) { const gr = K.group(c); gr.position.set(gx, 1.05, -0.2); K.rbox(1.6, 0.06, 0.06, 0.02, K.gold(), 0, 1.1, 0, gr); for (let k = 0; k < 9; k++) K.cyl(0.012, 0.012, 1.1, K.gold(), -0.75 + k * 0.19, 0, 0, gr, 6); K.rbox(1.6, 0.06, 0.06, 0.02, K.gold(), 0, 0.0, 0, gr);
        const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.18), S.textMat(gx < 0 ? 'PARCELS' : 'STAMPS', { bg: '#1e2a40', fg: '#e8c870', w: 300, h: 60, border: false })); lb.position.set(0, 1.25, 0.04); gr.add(lb); }
      K.rbox(0.5, 0.06, 0.4, 0.02, K.chrome(), -1.4, 1.08, -0.1, c); K.cyl(0.03, 0.05, 0.25, K.chrome(), -1.4, 1.05, -0.25, c, 10); const dial = K.cyl(0.14, 0.14, 0.04, K.paint('#f4efe4'), -1.4, 1.38, -0.25, c, 20); dial.rotation.x = Math.PI / 2;
      K.cyl(0.08, 0.1, 0.06, K.gold(), 1.6, 1.05, 0.1, c, 16); K.sphere(0.03, K.gold(), 1.6, 1.13, 0.1, c);
      for (let k = 0; k < 4; k++) { const L = letter(0.3, 0.19, c); L.rotation.set(-Math.PI / 2, 0, 0.2 * k); L.position.set(2.6 + k * 0.05, 1.07 + k * 0.01, -0.1); } }
    // the cancelling stamper (hero tool): a heavy iron hand stamper on a brass post, with a wavy-line die
    STAMPER = K.group(sc); { const iron = K.paint('#2a2a30', { rough: 0.35, metal: 0.5 });
      K.rbox(0.3, 0.06, 0.2, 0.02, K.gold(), 0, 0.03, -0.42, STAMPER); K.cyl(0.035, 0.035, 0.85, K.chrome(), 0, 0.05, -0.42, STAMPER, 10); K.rbox(0.06, 0.06, 0.44, 0.02, K.chrome(), 0, 0.86, -0.2, STAMPER);
      const head = K.group(STAMPER); head.position.set(0, 0.62, 0); K.rbox(0.36, 0.14, 0.28, 0.04, iron, 0, 0, 0, head); K.rbox(0.38, 0.03, 0.3, 0.01, K.paint('#111018'), 0, -0.08, 0, head);
      K.cyl(0.03, 0.03, 0.28, K.mat('wood', '#7a4a2a'), 0, 0.07, 0, head, 8); K.sphere(0.08, K.paint('#a8283a', { rough: 0.3 }), 0, 0.38, 0, head);
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.09), S.textMat('CANCEL', { bg: '#2a2a30', fg: '#e8c870', w: 200, h: 60, border: false })); lab.position.set(0, 0, 0.145); head.add(lab); STAMPER.userData.head = head; }
    STAMPER.position.set(HERO[0] + 0.07, CTR.y, HERO[2] - 0.05);
    // the hero letter (Rollo slides it over; it gets cancelled)
    LET.g = letter(0.6, 0.38, sc, { cancel: true });
    // "STAMPS SOLD THIS MONTH" chalkboard
    BOARD4 = K.group(sc); { K.rbox(1.5, 1.0, 0.06, 0.03, K.mat('wood', '#6a3a1e'), 0, 0, 0, BOARD4); const b = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.86), S.textMat('STAMPS SOLD|THIS MONTH:|4', { bg: '#1e2a22', fg: '#f4efe4', w: 400, h: 260, border: false })); b.position.z = 0.035; BOARD4.add(b); }
    BOARD4.position.set(PO + 3.6, 2.4, -4.45);
    [['SEND|CHEER!', '#a8283a', -1.6], ['NEW|STAMPS 50¢', '#2e5a8a', 1.4], ['LOST|PIGEON?', '#3a7a4a', 4.2]].forEach(([t, c, z]) => { K.rbox(0.06, 1.0, 0.8, 0.02, K.gold({ rough: 0.35 }), PO + 5.94, 2.4, z, P); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.88), S.textMat(t, { bg: c, fg: '#fbf6ea', w: 200, h: 260, border: false })); p.position.set(PO + 5.9, 2.4, z); p.rotation.y = -Math.PI / 2; P.add(p); });
    { const cl = K.cyl(0.38, 0.38, 0.06, K.paint('#f4efe4'), PO - 3.6, 3.0, -4.45, P, 32); cl.rotation.x = Math.PI / 2; cl.position.set(PO - 3.6, 3.0, -4.45); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.04, 8, 32), K.gold()); rim.position.set(PO - 3.6, 3.0, -4.42); P.add(rim);
      for (const a of [0.1, 3.0]) { const hn = K.rbox(0.03, 0.28, 0.02, 0.01, K.paint('#1a1a1a'), PO - 3.6, 3.0, -4.39, P); hn.rotation.z = a; } }
    { const wr = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.13, 10, 28), K.toon({ color: '#2e6a3a', kind: 'fabric', amt: 0.3 })); wr.position.set(PO + 1.0, 3.0, -4.42); P.add(wr); for (let k = 0; k < 8; k++) K.sphere(0.05, K.paint('#c8283a', { rough: 0.3 }), PO + 1.0 + Math.cos(k * 0.8) * 0.42, 3.0 + Math.sin(k * 0.8) * 0.42, -4.3, P); K.sphere(0.12, K.toon({ color: '#c8283a', kind: 'fabric' }), PO + 1.0, 2.56, -4.3, P, 1.5, 0.8, 0.6); }
    for (const [x, z] of [[PO - 5.0, 1.4], [PO - 4.6, 2.3], [PO - 5.2, 3.2], [PO + 5.0, 5.4]]) { K.sphere(0.45, K.toon({ color: '#8a6a40', kind: 'fabric', amt: 0.3 }), x, 0.42, z, P, 1, 1.05, 0.85); const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.16), S.textMat('MAIL', { bg: '#8a6a40', fg: '#fbf6ea', w: 160, h: 64, border: false })); lb.position.set(x, 0.45, z + 0.39); P.add(lb); }
    { const tr = K.group(P); tr.position.set(PO + 4.6, 0, 1.8); K.cyl(0.25, 0.2, 0.35, K.paint('#c8283a'), 0, 0, 0, tr, 14); for (let k = 0; k < 4; k++) K.cyl(0, 0.75 - k * 0.15, 0.8, K.toon({ color: '#2e6a3a', kind: 'fabric', amt: 0.3 }), 0, 0.35 + k * 0.5, 0, tr, 14);
      for (let k = 0; k < 18; k++) K.sphere(0.05, K.paint(['#e8b04a', '#c8283a', '#7ac8e8'][k % 3], { rough: 0.2 }), Math.cos(k * 2.3) * (0.6 - (k % 6) * 0.08), 0.6 + (k % 6) * 0.36, Math.sin(k * 2.3) * (0.6 - (k % 6) * 0.08), tr); K.sphere(0.1, K.gold(), 0, 2.4, 0, tr); }
    // left wall: two tall windows onto the snowy street + the front door; benches; a stamp vending box; a rug
    for (const z of [-1.6, 3.4]) { const wp = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.2), new THREE.MeshBasicMaterial({ map: night })); wp.position.set(PO - 5.96, 2.2, z); wp.rotation.y = Math.PI / 2; wp.userData.ndSkip = true; P.add(wp);
      for (const [dz, dy, w, h] of [[0, 1.1, 2.0, 0.12], [0, -1.1, 2.1, 0.16], [-0.95, 0, 0.12, 2.3], [0.95, 0, 0.12, 2.3], [0, 0, 0.06, 2.2], [0, 0.3, 1.8, 0.06]]) K.slab(PO - 5.98, PO - 5.82, 2.2 + dy - h / 2, 2.2 + dy + h / 2, z + dz - w / 2, z + dz + w / 2, K.mat('wood', '#e8dcc0'), P); }
    { const bn = S.bench(P); bn.position.set(PO - 4.9, 0, 0.8); bn.rotation.y = Math.PI / 2; }
    { const vb = K.group(P); vb.position.set(PO + 5.3, 0, -2.6); K.rbox(0.7, 1.6, 0.5, 0.06, K.paint('#2e5a8a', { rough: 0.3 }), 0, 0.8, 0, vb); const l = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), S.textMat('STAMPS|50¢', { bg: '#f4efe4', fg: '#2e5a8a', w: 160, h: 160 })); l.position.set(-0.36, 1.1, 0); l.rotation.y = -Math.PI / 2; vb.add(l); }
    K.slab(PO - 2.5, PO + 2.5, 0.0, 0.014, 0.6, 4.2, K.toon({ color: '#ffffff', map: canvasTex(128, 128, (g) => { g.fillStyle = '#1e3a5a'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#e8b04a'; g.lineWidth = 6; g.strokeRect(10, 10, 108, 108); }), kind: 'fabric' }), P, false);
    for (let k = 0; k < 80; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.02 + hash(k) * 0.015, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })); s.userData.ndSkip = true; sc.add(s); SNOW.push(s); }
    // Rollo's apology letter (Pip carries it), a row of letters the clerk cancels
    APOL = letter(0.3, 0.19, sc); { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.06), S.textMat('SORRY', { bg: '#f4ecd8', fg: '#a8283a', w: 200, h: 60, border: false })); t.position.set(-0.04, -0.02, 0.006); APOL.add(t); }
    for (let k = 0; k < 5; k++) ROWLET.push(letter(0.4, 0.25, sc, { cancel: true }));
    // explainer glow: wavy lines that draw themselves over the hero stamp
    WAVES = []; for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 16; i++) pts.push([-0.2 + i * 0.025, 0.03 * Math.sin(i * 0.9) + (k - 1) * 0.05, 0]); WAVES.push(K.trace(pts, { color: '#ffe86a', r: 0.006 })); }
    // lamps (4): desk lamp + ceiling (attic), two pendants (post office)
    K.lamp(DESK[0] - 0.95, 1.45, DESK[2] - 0.3, { color: '#ffc070', intensity: 9, distance: 8, flicker: 0.03, glowS: 0.5 });
    K.lamp(0.5, 3.2, 1.0, { color: '#ffb870', intensity: 10, distance: 11, glowS: 0.7 });
    for (const x of [-1.5, 2.0]) { K.cyl(0.01, 0.01, 0.6, K.paint('#1a1a1a'), PO + x, 3.6, -0.6, sc, 6); const sh = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.3, 24, 1, true), K.paint('#2e5a3a')); sh.material.side = THREE.DoubleSide; sh.position.set(PO + x, 3.55, -0.6); sc.add(sh); K.lamp(PO + x, 3.3, -0.6, { color: '#ffc080', intensity: 14, distance: 12, flicker: 0.03, glowS: 0.7 }); }
    // ================= cast =================
    ROLLO = K.stick({ jacket: '#5a1e6a', pants: '#2a2a40', vest: '#e8b04a', bowtie: '#c8283a', moustache: '#3a2418', hairStyle: 'short', hair: '#2a1a12', hat: 'tophat', hatColor: '#2a2a40', collar: '#ffffff', pockets: true }, { key: 'rollo' });
    VIN = K.stick({ jacket: '#3a7a4a', pants: '#3a2a1e', hat: 'cap', cap: '#e8b04a', scarf: '#c8283a', belt: '#2a1a12', hairStyle: 'curly', hair: '#6a3a1e', build: 'stout' }, { key: 'vinnie' });
    GWEN = K.stick({ jacket: '#1e3a6a', pants: '#1e2a40', hat: 'police', hatColor: '#1e3a6a', tie: '#c8283a', badge: true, glasses: true, hairStyle: 'bun', hair: '#5a3a1e', collar: '#ffffff' }, { key: 'gwen' });
    CLERK = K.stick({ jacket: '#8a6a9a', pants: '#3a2a3a', hairStyle: 'bun', hair: '#d8d4cc', glasses: '#3a2418', scarf: '#e8b04a', collar: '#ffffff', apron: '#4a6a8a' }, { key: 'clerk' });
    CUST = [{ jacket: '#c0632a', pants: '#2a2a30', hat: 'beanie', hatColor: '#c8283a', scarf: '#2e6a3a', hairStyle: 'ponytail', hair: '#1a1a1a' }, { jacket: '#2e5a8a', pants: '#3a2a1e', hat: 'cowboy', hatColor: '#7a4a2a', moustache: '#5a3a1e', bowtie: '#e8b04a' }].map((o, k) => K.stick(o, { key: 'cust' + k }));
    PIP = K.animal('pigeon', { name: 'pip', scale: 2.0 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const SET = f >= 642 && f < 721 ? 'po' : f >= 721 && f < 762 ? 'po' : f >= 873 && f < 1313 ? 'po' : f >= 1313 ? 'po' : 'attic';
    const hp = (api, side = 'R') => { const v = new THREE.Vector3(); api.hands[side].getWorldPosition(v); return v; };
    // ---------- Pip ----------
    { let x = DESK[0] + 0.78, y = 0.86, z = DESK[2] - 0.05, yaw = -0.9, mode = 'stand', expr = 'happy', flap = false, look = 0, vis = SET === 'attic';
      if (f < 122) { mode = (f % 24) < 12 ? 'eat' : 'stand'; expr = 'happy'; }
      else if (f < 245) { mode = f >= F.LICK1 - 3 && f < F.STICK1 + 8 ? 'eat' : 'stand'; yaw = -0.9; }
      else if (f < 409) { x = 1.3; y = 0; z = 0.9; yaw = -2.2; mode = f >= F.HOT ? 'jump' : 'stand'; expr = f >= F.HOT ? 'shock' : 'happy'; }
      else if (f < 521) { x = DESK[0] + 0.35; z = DESK[2] + 0.1; yaw = 0.3; mode = f < F.INSTEAD ? 'beg' : 'stand'; expr = f < F.INSTEAD ? 'happy' : 'sad'; if (f >= F.SPONGE - 4) { expr = 'shock'; } }
      else if (f < 642) { x = -1.6; y = 0; z = 1.6; yaw = 2.6; mode = f >= F.FLEW ? 'jump' : 'stand'; expr = f >= F.FLEW ? 'shock' : 'neutral'; flap = f >= F.FLEW; }
      else if (f < 873) { x = 2.2; y = 0.62; z = 1.2; yaw = 0.6; mode = 'sit'; expr = f >= F.PEEL6 ? 'sad' : 'sleepy'; }
      else if (f < 1313) { vis = SET === 'po'; x = PO - 1.6; y = 0; z = 0.4; yaw = 0.3; mode = 'stand'; expr = f >= F.KACHUNK ? 'shock' : 'neutral'; if (f >= F.KACHUNK && f < F.KACHUNK + 10) { mode = 'jump'; flap = true; } }
      else { vis = true; const u = sm(F.CARRIED - 8, TOTAL - 14, f); x = lerp(PO - 1.2, HERO[0] - 0.2, u); z = lerp(1.2, HERO[2] + 0.1, u); y = lerp(0.6, CTR.y + 0.05, u) + Math.sin(Math.PI * u) * 1.3; mode = u > 0 && u < 1 ? 'jump' : 'stand'; flap = u > 0 && u < 1; yaw = -1.4 + u * 0.6; expr = 'happy'; }
      PIP.set(f, { mode, x, y, z, yaw, expr, flap, look }); PIP.root.visible = vis;
      APOL.visible = f >= 1313; if (APOL.visible) { const hd = PIP.head.getWorldPosition(new THREE.Vector3()); const land = f >= TOTAL - 14; APOL.position.set(land ? HERO[0] + 0.05 : hd.x + 0.12, land ? CTR.y + 0.075 : hd.y - 0.08, land ? HERO[2] + 0.12 : hd.z + 0.1); APOL.rotation.set(land ? -Math.PI / 2 : 0, land ? 0 : -0.6, land ? 0.3 : 0.2); } }
    // ---------- Rollo ----------
    { let x = DESK[0] + 0.05, z = DESK[2] - 0.78, yaw = 0, seat, k, y = 0, vis = true;
      const peelAct = (f0) => [[f0, 'reach', { expr: 'smug', R: [0.55, 0.15, 'open'], L: [0.45, 0.2, 'letter'] }], [f0 + 12, 'show', { expr: 'gloat', R: [0.6, -0.2, 'open'] }]];
      if (f < 122) k = [[0, 'reach', { expr: 'gloat', R: [0.6, 0.1 + 0.15 * Math.sin(f * 0.5), 'open'], L: [0.5, 0.2, 'letter'] }], [F.N900, 'reach', { expr: 'smug', R: [0.6, 0.1 + 0.15 * Math.sin(f * 0.5), 'open'], L: [0.6, 0.0, 'letter'] }], [F.LICK0, 'cheer', { expr: 'laugh' }]];
      else if (f < 245) { x = 3.9; z = -3.1; yaw = -0.5; k = [[122, 'idle', { expr: 'neutral' }], [F.ARRIVED - 3, 'reach', { expr: 'excited', R: [0.6, 0.3, 'letter'] }], [F.PEELED - 3, 'show', { expr: 'smug', R: [0.7, -0.25, 'open'], L: [0.5, 0.3, 'letter'] }], [F.LICK1 - 2, 'cheer', { expr: 'gloat', talk: true }]];
        if (f >= 200) { x = DESK[0] + 0.5; z = DESK[2] - 0.78; yaw = 0.2; } }
      else if (f < 409) { x = 0.3; z = 0.4; yaw = 0.3; k = [[245, 'show', { expr: 'gloat', R: [0.7, -0.4, 'sign'], talk: true }], [F.GOLD - 3, 'point', { expr: 'grin' }], [F.VELVET - 3, 'hold', { expr: 'proud', R: [0.4, 0.4, 'moneybag'] }], [F.HOT - 3, 'sit', { expr: 'laugh' }]];
        if (f >= F.HOT) { x = 2.5; z = 1.0; yaw = -0.4; seat = 0.25; } }
      else if (f < 521) { x = DESK[0] + 0.15; z = DESK[2] - 0.78; yaw = 0.3; k = [[409, 'idle', { expr: 'neutral' }], [F.INSTEAD - 3, 'reach', { expr: 'smug', R: [0.55, 0.05, 'open'] }], [F.SPONGE - 3, 'reach', { expr: 'gloat', R: [0.5, 0.25 + 0.1 * Math.sin(f * 0.6), 'open'] }]]; }
      else if (f < 642) { x = 0.6; z = 0.6; yaw = -0.5; k = [[521, 'point', { expr: 'excited' }], [F.FLEW - 3, 'celebrate', { expr: 'laugh' }]]; }
      else if (f < 762) vis = false;
      else if (f < 873) { x = 2.5; z = 1.0; yaw = -0.4; seat = 0.25; k = [[762, 'sit', { expr: 'smug', R: [0.5, 0.2, 'letter'] }], [F.PEEL6 - 3, 'sit', { expr: 'gloat', R: [0.6, -0.1, 'open'], L: [0.4, 0.3, 'letter'] }], [F.REMEMBER - 3, 'sit', { expr: 'smug', R: [0.55, -0.35, 'open'], talk: true }]]; }
      else if (f < 1313) { const u = sm(873, F.TOOK, f); x = lerp(PO - 3.5, HERO[0] - 0.45, u); z = lerp(3.2, CTR.z + 0.5, u); yaw = lerp(-2.6, 2.3, u);
        k = [[873, u < 1 ? 'walk' : 'idle', { expr: 'smug', L: [0.3, 0.4, 'letter'] }], [F.TOOK, 'reach', { expr: 'smug', R: [0.5, -0.05, 'letter'] }], [F.LICK9 - 2, 'cheer', { expr: 'gloat', talk: true }], [F.WINKED - 2, 'hips', { expr: 'smug', blink: true }], [F.SLID - 3, 'reach', { expr: 'smug', R: [0.75, 0.2, 'open'] }],
          [F.KACHUNK, 'shock', { expr: 'shock' }], [F.POINTED + 4, 'scared', { expr: 'scared' }], [F.SCRIBBLED, 'reach', { expr: 'nervous', R: [0.7, 0.15, 'open'], scribble: 1 }], [F.NEVER, 'facepalm', { expr: 'pained' }], [F.THATS, 'shrug', { expr: 'sad' }]]; }
      else { x = HERO[0] - 2.4; z = CTR.z + 1.1; yaw = 2.0; k = [[1313, 'idle', { expr: 'sad', R: [0.3, 0.6, 'open'] }], [F.APOLOGY, 'facepalm', { expr: 'pained' }]]; }
      if (k) ROLLO.set(T.act(f, k, { seed: 3, blink: blink(3), phase: (f / 30 * 1.6) % 1 }), { x, y, z, yaw, seat }); ROLLO.root.visible = vis && (SET === 'po' ? f >= 873 : true);
      // the stamp in his fingers (hook + peeling beats)
      const showSt = vis && (f < 122 || (f >= F.PEELED && f < 245) || (f >= F.INSTEAD && f < 521) || (f >= F.PEEL6 && f < 873));
      STAMPH.visible = showSt; if (showSt) { const v = hp(ROLLO); STAMPH.position.set(v.x, v.y + 0.09, v.z + 0.02); STAMPH.rotation.set(-0.3, ROLLO.root.rotation.y, 0.2 * Math.sin(f * 0.3)); } }
    // ---------- letters flying from the desk to the pile (hook) ----------
    FLY.forEach((L, k) => { const per = 30, t0 = k * 12; const ph = ((f - t0) % per + per) % per / per; const on = f < 122 && f >= t0 * 0.3;
      L.visible = on; if (!on) return; const a = [DESK[0] - 0.5, DESK[1] + 0.1, DESK[2] + 0.2], b = [-3.6, 0.9, -2.5];
      L.position.set(lerp(a[0], b[0], ph), lerp(a[1], b[1], ph) + Math.sin(Math.PI * ph) * 0.9, lerp(a[2], b[2], ph)); L.rotation.set(ph * 8, ph * 5, ph * 3); });
    PILE.scale.setScalar(0.85 + 0.15 * sm(0, 120, f));
    // ---------- mail slot ----------
    SLOT.forEach((L, k) => { const t0 = F.ARRIVED - 6 + k * 5, u = clamp((f - t0) / 14, 0, 1); L.visible = f >= t0 && f < 245;
      L.position.set(3.2 + (hash(k) - 0.5) * 0.6 * u, 1.2 - u * 1.15 + Math.max(0, 1 - u) * 0, -4.0 + u * (0.5 + hash(k + 1) * 0.8)); L.rotation.set(-u * Math.PI / 2, hash(k) * u, (hash(k + 3) - 0.5) * u * 2); });
    // ---------- slippers, bag, tub, machine ----------
    SLIPS.visible = f >= F.GOLD - 4 && f < 409; { const u = e3((f - F.GOLD + 4) / 10); SLIPS.position.set(0.3, 0, 0.75); SLIPS.scale.setScalar(Math.max(0.01, u)); SLIPS.rotation.y = 0.3; }
    BAG.visible = f >= F.VELVET - 4 && f < 409; { const u = e3((f - F.VELVET + 4) / 10); BAG.position.set(lerp(-1.6, -0.5, u), 0, 0.9); }
    TUB.visible = (f >= F.HOT - 6 && f < 409) || (f >= 762 && f < 873); { const u = f >= 762 ? 1 : e3((f - F.HOT + 6) / 12); TUB.position.set(lerp(5.5, 2.5, u), 0, 1.0); TUB.rotation.y = -0.4; }
    MACH.visible = f >= F.BUILT - 6 && f < 642; { const u = e3((f - F.BUILT + 6) / 12); MACH.position.set(-1.4, (1 - u) * 2.5, 0.2); MACH.rotation.y = 0.5; CRANK.rotation.x = f * 0.5; }
    CONF.forEach((m, k) => { const t0 = F.FLEW - 6 + (k % 35) * 1.2 + Math.floor(k / 35) * 30; const age = (f - t0) / 30; m.visible = f >= t0 && f < 642 && age < 1.6;
      if (!m.visible) return; const mx = MACH.position, dir = [0.9 + hash(k) * 1.6, 2.2 + hash(k + 1) * 2.0, (hash(k + 2) - 0.5) * 2.4];
      m.position.set(mx.x + 0.95 + dir[0] * age, mx.y + 1.0 + dir[1] * age - 2.4 * age * age, mx.z + dir[2] * age); m.rotation.set(f * 0.2 + k, f * 0.15 + k * 2, k); });
    // ---------- the warning letter: Gwen posts it, it arrives in the tub, Rollo peels it ----------
    WARN.visible = (f >= F.WARNMAIL - 4 && f < 762) || (f >= 762 && f < 873);
    if (WARN.visible) { if (f < 762) { const v = hp(GWEN); WARN.position.set(v.x, v.y + 0.12, v.z + 0.04); WARN.rotation.set(0, 0.3, 0.1); } else { const v = hp(ROLLO, 'L'); WARN.position.set(v.x, v.y + 0.12, v.z + 0.05); WARN.rotation.set(-0.2, -0.4, 0.15); } }
    // ---------- post office people ----------
    { const vis = SET === 'po' && (f < 762 || f >= 1256); GWEN.root.visible = vis;
      const k = f < 721 ? [[642, 'idle', { expr: 'neutral' }], [F.SOLD5 - 3, 'point', { expr: 'shock' }], [F.FOUR2 - 3, 'facepalm', { expr: 'pained' }]] : f < 762 ? [[721, 'write', { expr: 'angry', R: [0.4, 0.4, 'letter'] }], [F.WARNMAIL - 3, 'show', { expr: 'stern', R: [0.7, -0.2, 'letter'] }]] : [[1256, 'clap', { expr: 'grin' }]];
      GWEN.set(T.act(f, k, { seed: 7, blink: blink(7) }), f < 762 ? { x: PO + 3.8, z: -2.9, yaw: f < 721 ? -0.5 : 0.2 } : { x: PO + 2.2, z: -2.6, yaw: -0.4 }); GWEN.root.visible = vis; }
    { const vis = SET === 'po' && f >= 873; CLERK.root.visible = vis;
      const k = [[873, 'idle', { expr: 'deadpan' }], [F.TOOK - 3, 'reach', { expr: 'deadpan', R: [0.6, 0.2, 'open'] }], [F.KACHUNK - 8, 'reach', { expr: 'deadpan', R: [0.55, -0.35, 'open'] }], [F.KACHUNK - 1, 'reach', { expr: 'stern', R: [0.6, 0.25, 'open'] }],
        [F.POINTED - 3, 'point', { expr: 'deadpan', R: [0.92, 0.25, 'point'] }], [F.STAMPS12 - 3, 'reach', { expr: 'deadpan', R: [0.55, -0.35 + 0.6 * ((f % 16) < 6 ? 1 : 0), 'open'] }], [F.CARRIED, 'idle', { expr: 'smile' }]];
      CLERK.set(T.act(f, k, { seed: 11, blink: blink(11) }), { x: HERO[0] + 0.35, y: 0.28, z: CTR.z - 1.25, yaw: 0.05 }); CLERK.root.visible = vis; }
    CUST.forEach((c, k) => { const vis = SET === 'po' && f >= 873; c.root.visible = vis; if (!vis) return;
      c.set(T.act(f, [[0, 'idle', { expr: 'neutral', L: [0.3, 0.4, 'letter'] }], [F.KACHUNK, 'shock', { expr: 'shock' }], [F.POINTED + 6, 'clap', { expr: 'grin' }]], { seed: 20 + k, blink: blink(20 + k) }), { x: PO - 3.4 + k * 0.9, z: 1.6 + k * 1.0, yaw: 0.9 - k * 0.3 }); });
    // ---------- the stamper + hero letter ----------
    { const head = STAMPER.userData.head; const slam = (q) => { const d = f - q; return d < -6 ? 0 : d < 0 ? -0.08 * (d + 6) / 6 + 0.12 * (1 - (d + 6) / 6) * 0 : d < 2 ? 1 : d < 10 ? 1 - (d - 2) / 8 : 0; };
      let s = Math.max(slam(F.KACHUNK), f >= F.STAMPS12 - 3 && f < F.STAMPS12 + 60 ? ((f - F.STAMPS12 + 3) % 16 < 6 ? 1 : 0) : 0);
      const lift = f >= F.KACHUNK - 6 && f < F.KACHUNK ? 0.12 * (f - F.KACHUNK + 6) / 6 : 0; head.position.y = 0.62 + lift - s * 0.46; STAMPER.visible = SET === 'po'; }
    { const g = LET.g; const u = sm(F.SLID - 2, F.SLID + 10, f); g.visible = f >= F.TOOK - 10 && f < 1313;
      if (f < F.SLID - 2) { const v = hp(ROLLO); g.position.set(v.x, v.y + 0.15, v.z + 0.05); g.rotation.set(0, Math.PI + 0.3, 0); g.scale.setScalar(0.6); }
      else { g.position.set(lerp(HERO[0] - 0.5, HERO[0], u), HERO[1], HERO[2]); g.rotation.set(-Math.PI / 2, 0, 0); g.scale.setScalar(1); }
      g.userData.setCancel(f >= F.KACHUNK); }
    ROWLET.forEach((L, k) => { L.visible = f >= F.STAMPS12 - 8 && f < 1313; L.position.set(HERO[0] - 2.0 + k * 0.45, CTR.y + 0.06, HERO[2] + 0.05); L.rotation.set(-Math.PI / 2, 0, 0.1 * (k - 2));
      L.userData.setCancel(f >= F.STAMPS12 - 3 + k * 6); });
    { const on = f >= F.WAVY - 4 && f < F.SCRIBBLED + 10; const st = LET.g.userData.stamp.getWorldPosition(new THREE.Vector3());
      WAVES.forEach((w, k) => { w.mesh.position.set(st.x, st.y + 0.012, st.z); w.mesh.rotation.set(-Math.PI / 2, 0, 0); w.mesh.scale.setScalar(0.42); w.show(on ? sm(F.WAVY - 4 + k * 6, F.WAVY + 14 + k * 6, f) : 0); }); }
    BOARD4.visible = SET === 'po';
    // snow: drifting past the windows (attic window / post office windows)
    SNOW.forEach((s, k) => { const ph = ((f * (0.004 + hash(k) * 0.003) + hash(k + 1)) % 1); const po = SET === 'po';
      s.position.set(po ? PO - 6.3 - hash(k + 2) * 0.6 : -2.4 + (hash(k + 2) - 0.5) * 1.6, 3.4 - ph * 3.0, po ? (k % 2 ? -1.6 : 3.4) + (hash(k + 3) - 0.5) * 1.8 : -4.35 - hash(k + 3) * 0.3); });

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P2 = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y, p.z], [p.x, p.y + h, p.z]]; };
    const pp = PIP.root.position, PIPP = [[pp.x - 0.4, pp.y, pp.z - 0.4], [pp.x + 0.4, pp.y + 0.9, pp.z + 0.4]];
    if (sh(0, 62)) {              // 1. hook: Rollo re-stamps letters, Pip licks, letters fly to the pile (full, push)
      cam = K.fit([...P2(ROLLO), ...PIPP, [DESK[0] - 0.7, 0.8, DESK[2] + 0.4]], { yaw: lerp(78, 86, u), pitch: 7, fov: 40 * K.push(u, 0.06), margin: 1.05, maxDist: 5 });
    } else if (sh(62, 122)) {     // 2. glide up and over: the 900-letter mountain (wide, rise)
      cam = K.fit([...P2(ROLLO), [-4.6, 0, -3.4], [-2.6, 1.4, -1.8], ...PIPP], { yaw: lerp(56, 40, e3(u)), pitch: lerp(12, 22, e3(u)), fov: 44, margin: 1.05, maxDist: 7 });
    } else if (sh(122, 160)) {    // 3. the mail slot: letters pour through the door (full on the door, Rollo waiting)
      cam = K.fit([[3.2, 0, -4.1], [3.2, 2.3, -4.1], ...P2(ROLLO)], { yaw: lerp(100, 94, u), pitch: 6, fov: 40, margin: 1.2, maxDist: 5 });
    } else if (sh(160, 200)) {    // 4. insert: a clean stamp, no marks at all (macro, slide)
      const v = STAMPH.visible ? STAMPH.position : SLOT[2].position; cam = { pos: [v.x + lerp(0.25, 0.15, u), v.y + 0.3, v.z + 0.55], look: [v.x, v.y, v.z], fov: 38 }; dof = { focus: 0.62, cinf: 16 };
      if (!STAMPH.visible) { const s2 = SLOT[2].position; cam = { pos: [s2.x + 0.3, s2.y + 0.55, s2.z + 0.5], look: [s2.x, s2.y, s2.z], fov: 34 }; dof = { focus: 0.8, cinf: 16 }; }
    } else if (sh(200, 245)) {    // 5. "Lick and stick!" — Rollo + Pip at the desk (medium-full)
      cam = K.fit([...P2(ROLLO), ...PIPP, [DESK[0] + 1.1, 0, DESK[2] + 0.5]], { yaw: lerp(66, 74, u), pitch: 6, fov: 40 * K.push(u, 0.08), margin: 1.15, maxDist: 4.5 });
    } else if (sh(245, 292)) {    // 6. half price: Rollo with his sign (full, track)
      cam = K.fit([...P2(ROLLO), [-1, 0, 0.9], [1.6, 1.0, 1.0]], { yaw: lerp(84, 76, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 6 });
    } else if (sh(292, 336)) {    // 7. gold slippers + velvet mailbag slide in (low, glide)
      cam = K.fit([...P2(ROLLO), [0.3, 0, 0.75], [-0.5, 0.6, 0.9], [-0.9, 0, 0.9]], { yaw: lerp(70, 90, e3(u)), pitch: 4, fov: 42, margin: 1.12, maxDist: 5 }); dof = { focus: 3.5, cinf: 6 };
    } else if (sh(336, 409)) {    // 8. the envelope hot tub zooms in, Rollo plops in (wide, pull back)
      cam = K.fit([...P2(ROLLO), [1.4, 0, 0.4], [3.6, 1.2, 1.6], ...PIPP], { yaw: lerp(70, 84, e3(u)), pitch: 12, fov: 44, margin: 1.12, maxDist: 6 });
    } else if (sh(409, 466)) {    // 9. Pip wants to carry one letter (medium on the desk, push)
      cam = K.fit([...PIPP, [DESK[0] - 0.9, 0.85, DESK[2]], [DESK[0] + 0.6, 1.4, DESK[2]]], { yaw: lerp(64, 58, u), pitch: 8, fov: 38 * K.push(u, 0.1), margin: 1.3, maxDist: 3 }); dof = { focus: 2.2, cinf: 9 };
    } else if (sh(466, 521)) {    // 10. instead, he's the sponge (full, Rollo + Pip, shake on "sponge")
      cam = ofs(K.fit([...P2(ROLLO), ...PIPP], { yaw: lerp(64, 58, u), pitch: 8, fov: 40 * K.punch(f, F.SPONGE, 0.14, 6), margin: 1.2, maxDist: 4 }), shk(F.SPONGE, 0.02));
    } else if (sh(521, 596)) {    // 11. cousin Vinnie and the PEEL-O-MATIC drop in (wide)
      cam = ofs(K.fit([...P2(VIN), ...P2(ROLLO), [-1.4, 1.6, 0.2], [-2.0, 0, 0.2]], { yaw: lerp(96, 88, u), pitch: 10, fov: 44, margin: 1.2, maxDist: 7 }), shk(F.BUILT + 6, 0.04));
    } else if (sh(596, 642)) {    // 12. stamps fly like confetti (low, looking up, whip at the end)
      cam = K.fit([...P2(ROLLO), ...P2(VIN), [-1.4, 3.2, 0.2], [1.2, 2.6, 0.6]], { yaw: lerp(80, 96, e3(u)), pitch: 3, fov: 46, margin: 1.05, maxDist: 6 }); cam.mb = u > 0.85 ? 1 : 0.5; dof = { focus: 4, cinf: 5 };
    } else if (sh(642, 690)) {    // 13. MIST: the post office — Gwen at the sales board (wide)
      cam = K.fit([...P2(GWEN), [PO + 3.6, 2.9, -4.45], [PO + 1.2, 0, -1.4], [PO + 4.4, 0, -1.4]], { yaw: lerp(100, 94, u), pitch: 8, fov: 42, margin: 1.05, maxDist: 6 });
    } else if (sh(690, 721)) {    // 14. insert: FOUR (punch)
      cam = { pos: [PO + 3.4, 2.2, -1.5 - u * 0.12], look: [PO + 3.6, 2.35, -4.45], fov: 44 * K.punch(f, F.FOUR2, 0.18, 6) }; dof = { focus: 2.9, cinf: 10 };
    } else if (sh(721, 762)) {    // 15. Gwen mails Rollo a warning (full, push)
      cam = K.fit([...P2(GWEN), [PO + 1.6, 0.9, -2.6]], { yaw: lerp(70, 78, u), pitch: 6, fov: 40 * K.push(u, 0.06), margin: 1.3, maxDist: 4 });
    } else if (sh(762, 824)) {    // 16. back in the tub: he peels its stamp off too (full)
      cam = K.fit([...P2(ROLLO, 1.5), [1.4, 0, 0.5], [3.6, 1.1, 1.5], ...PIPP], { yaw: lerp(60, 52, u), pitch: 10, fov: 42, margin: 1.12, maxDist: 5 });
    } else if (sh(824, 873)) {    // 17. "A stamp can't remember…" smug close (reaction, push)
      const p = ROLLO.root.position; cam = K.fit([[p.x, 0.6, p.z], [p.x, 1.9, p.z]], { yaw: lerp(76, 70, u), pitch: 4, fov: 38 * K.push(u, 0.08), margin: 1.35, maxDist: 3 }); dof = { focus: 2.2, cinf: 10 };
    } else if (sh(873, 957)) {    // 18. MIST: snowy night — Rollo walks up to the quiet old clerk (wide, follow)
      cam = K.fit([...P2(ROLLO), ...P2(CLERK), [PO - 5.9, 3.0, -1.6], [PO + 1.6, 0, -1.4]], { yaw: lerp(110, 96, e3(u)), pitch: 10, fov: 44, margin: 1.05, maxDist: 8 });
    } else if (sh(957, 1006)) {   // 19. "Lick and stick!" the wink (medium two-shot over the counter)
      cam = K.fit([...P2(ROLLO), ...P2(CLERK)], { yaw: lerp(14, 22, u), pitch: 6, fov: 40, margin: 1.15, maxDist: 4.5 });
    } else if (sh(1006, 1048)) {  // 20. insert: the same old stamp slides across the counter (follows the letter)
      const g = LET.g.position; cam = { pos: [g.x + 0.1, g.y + 0.75, g.z + 0.95], look: [g.x, g.y, g.z - 0.05], fov: 40 }; dof = { focus: 1.2, cinf: 14 };
    } else if (sh(1048, 1094)) {  // 21. KA-CHUNK (full on the clerk + stamper, punch + shake)
      cam = ofs(K.fit([...P2(CLERK), ...P2(ROLLO), [HERO[0], CTR.y, HERO[2]]], { yaw: lerp(36, 44, u), pitch: 12, fov: 40 * K.punch(f, F.KACHUNK, 0.2, 6), margin: 1.12, maxDist: 5 }), shk(F.KACHUNK, 0.05));
    } else if (sh(1094, 1129)) {  // 22. she only points (Rollo's shock, medium)
      cam = K.fit([...P2(ROLLO), [HERO[0], CTR.y, HERO[2]], ...P2(CLERK)], { yaw: lerp(30, 36, u), pitch: 6, fov: 38, margin: 1.15, maxDist: 4 });
    } else if (sh(1129, 1190)) {  // 23. insert: wavy black lines right across the stamp (top-down, glowing trace)
      const g = LET.g.userData.stamp.getWorldPosition(new THREE.Vector3()); cam = { pos: [g.x - 0.12, g.y + lerp(0.85, 0.75, u), g.z + 0.42], look: [g.x - 0.12, g.y, g.z], fov: 40 }; dof = { focus: 0.88, cinf: 16 };
    } else if (sh(1190, 1256)) {  // 24. scribbled once: the clerk ka-chunks a row of letters (full, track along)
      cam = K.fit([...P2(CLERK), ...P2(ROLLO), [HERO[0] - 1.8, CTR.y, HERO[2]], [HERO[0] + 0.4, CTR.y, HERO[2]]], { yaw: lerp(84, 74, u), pitch: 14, fov: 42, margin: 1.1, maxDist: 6 });
    } else if (sh(1256, 1313)) {  // 25. that's how stamps got wavy lines: pull back to the whole post office
      cam = K.fit([...P2(ROLLO), ...P2(CLERK), ...P2(GWEN), [PO - 4, 0, 2], [PO + 4, 3, -4.4]], { yaw: lerp(96, 90, u), pitch: lerp(10, 16, u), fov: 46, margin: 1.02, maxDist: 9 });
    } else if (sh(1313, 1372)) {  // 26. Pip takes off with the apology (full, follow)
      cam = K.fit([...PIPP, ...P2(ROLLO), [HERO[0], CTR.y, HERO[2]]], { yaw: lerp(66, 74, u), pitch: 10, fov: 42, margin: 1.15, maxDist: 6 });
    } else {                      // 27. Pip lands the letter on the counter — KA-CHUNK on it (ends on the impact)
      cam = ofs(K.fit([...PIPP, ...P2(CLERK), [HERO[0] - 0.5, CTR.y, HERO[2]]], { yaw: lerp(56, 50, u), pitch: 12, fov: 40 * K.punch(f, TOTAL - 6, 0.14, 6), margin: 1.15, maxDist: 5 }), shk(TOTAL - 6, 0.04));
    }
    // final ka-chunk on Pip's letter (the apology's brand-new stamp gets cancelled — loop back to the stamp)
    if (f >= TOTAL - 12) { const head = STAMPER.userData.head; const d = f - (TOTAL - 6); head.position.y = 0.62 - (d >= 0 ? 0.46 : 0); }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- vinnie ----------
    { const vv = f >= 521 && f < 642; if (vv) VIN.set(T.act(f, [[521, 'idle', { expr: 'grin' }], [F.BUILT - 3, 'push', { expr: 'excited', R: [0.6, 0.0 + 0.2 * Math.sin(f * 0.5), 'open'] }], [F.FLEW - 3, 'cheer', { expr: 'laugh' }]], { seed: 9, blink: blink(9) }), { x: -2.3, z: 0.7, yaw: 1.2 }); VIN.root.visible = vv; }
    // ---------- effects + graphics ----------
    if (f >= F.KACHUNK && f < F.KACHUNK + 8) K.steam(f, [HERO[0], CTR.y + 0.1, HERO[2]], { rate: 12, life: 18, size: 0.4, rise: 0.4, color: '#d8d0c0', seed: 4, alpha: 0.6 });
    K.mist(f, 636, 12); K.mist(f, 756, 12); K.mist(f, 867, 12);
    K.badge(f, F.N900 + 4, '900 LETTERS · 1 STAMP', { sx: 0.42, sy: 0.17 }, { icon: 'warn', f1: 122 });
    K.badge(f, F.HALF, 'HALF PRICE!', { sx: 0.42, sy: 0.17 }, { icon: 'coin', f1: 409 });
    K.badge(f, F.FOUR, 'STAMPS SOLD: 4', { sx: 0.42, sy: 0.17 }, { style: 'stamp', icon: 'down', f1: 721 });
    K.badge(f, F.WAVY + 6, 'USED = SCRIBBLED', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: 1256 });
    K.badge(f, F.NEVER, 'NEVER TRAVELS TWICE', { sx: 0.42, sy: 0.24 }, { style: 'stamp', icon: 'x', f1: 1256 });
    K.emote(f, F.PIGEON0, 'heart', () => [PIP.root.position.x, PIP.root.position.y + 0.85, PIP.root.position.z], { dur: 24 });
    K.emote(f, F.CARRY, 'dots', () => [PIP.root.position.x, PIP.root.position.y + 0.85, PIP.root.position.z], { dur: 24 });
    K.emote(f, F.FOUR, 'anger', GWEN, { dur: 28 });
    K.emote(f, F.KACHUNK + 2, 'qbang', ROLLO, { dur: 26, size: 1.15 });
    K.emote(f, F.CARRIED, 'heart', () => [PIP.root.position.x, PIP.root.position.y + 0.85, PIP.root.position.z], { dur: 26 });
    // ---------- light: warm lamp-lit attic; warm post office pendants with a cool snowy window ----------
    const Lt = SET === 'po'
      ? K.light('interior', { az: 150, el: 50, hemi: 0.62, sunI: 1.5, sun: '#ffd6a8', exposure: 1.45, sat: 0.8, bloom: 0.6, vig: 0.38, ink: 0.55, cardTint: '#fff0e0', fog: '#1a1418', fogNear: 12, fogFar: 40 })
      : K.light('interior', { az: 110, el: 55, hemi: 0.62, sunI: 1.5, sun: '#ffd0a0', exposure: 1.45, sat: 0.8, bloom: 0.6, vig: 0.38, ink: 0.55, cardTint: '#fff0e0', fog: '#1e1812', fogNear: 12, fogFar: 40 });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
