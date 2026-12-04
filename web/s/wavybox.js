// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Delivery Boxes Hide Tiny Bridges" — invented story, engine 7: The Overconfident Expert (SCRIPTS.md §000).
// Flash-forward: Lord Flatley's famous glossy boxes fold and turn ten thousand Christmas presents into pancakes (each with a
// name tag; the trucks leave at dawn). "Flat is fancy!" he irons every box smooth and fans himself with intern Kiko's wavy
// paper. Biscuit the warehouse cat only wants the biggest box. Stacked forty high, the bottom box bulges like a muffin and
// sits down like a tired camel; the tower folds and teddy bears squeeze out flat as cookies; thicker paper folds louder.
// Kiko's forty wavy boxes hold a forklift. Each wave is a tiny arch, a bridge inside the paper. "Flat is floppy."
// Ending: Biscuit finally gets the biggest box — Flatley's — and it folds flat.
// Real why: corrugated board = fluted arches glued between liners; the arches spread a load, so the box resists crushing.
import { TOTAL, LINES, wf } from './wavybox_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, FLAT, KIKO, LOADERS = [], CAT, TOWA = [], TOWB = [], BEARS = [], PANCAKES = [], BIG, BLOCK = [], FORK, IRON, WAVY, PIANO = [], XR = {}, TAG;
const TA = [-1.6, 0, -1.6];   // Flatley's tower (x, z)
const TB = [0.2, 0, -2.4];    // the thicker-paper tower
const KB = [3.2, 0, -0.6];    // Kiko's wavy block
const BIGP = [-3.6, 0, 1.4];  // the biggest box on its pedestal
const BH = 0.2;               // tower box height

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { BOXES: W(0, 'boxes'), TURNED: W(0, 'turned'), PANCAKES0: W(0, 'pancakes'), TRUCKS: W(1, 'trucks'), DAWN: W(1, 'dawn'), TAG: W(1, 'name'), FANCY: W(2, 'fancy'), IRONING: W(2, 'ironing'),
      KIKO: W(3, 'kiko'), WAVES: W(3, 'waves'), FAN: W(3, 'fan'), BISCUIT: W(4, 'biscuit'), BIGGEST: W(4, 'biggest'), SHONE: W(5, 'shone'), PIANO: W(5, 'piano'), STACKED: W(6, 'stacked'), FORTY6: W(6, 'forty'),
      BULGED: W(7, 'bulged'), MUFFIN: W(7, 'muffin'), SAT: W(7, 'sat'), CAMEL: W(7, 'camel'), FOLDED: W(8, 'folded'), TEDDY: W(8, 'teddy'), COOKIES: W(8, 'cookies'), WORSE: W(9, 'worse'), THICKER: W(9, 'thicker'), LOUDER: W(9, 'louder'),
      MEAN: W(10, 'meanwhile'), WAVY: W(10, 'wavy'), FORKLIFT: W(10, 'forklift'), PARKED: W(10, 'parked'), ARCH: W(11, 'arch'), BRIDGE: W(11, 'bridge'), PUSH: W(12, 'push'), HANDS: W(12, 'hands'), NEIGH: W(12, 'neighbors'),
      FLATP: W(13, 'flat'), LEAN: W(13, 'lean'), FOLDS: W(13, 'folds'), FLOPPY: W(14, 'floppy'), WHISPER: W(14, 'whispered'), BISC15: W(15, 'biscuit'), BIG15: W(15, 'biggest'), FOLD15: W(15, 'folded') };
    F.LAND = TOTAL - 7;
    const canvasTex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
    const hang = (t, w, h, x, y, z, ry, o, P) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), S.textMat(t, o)); p.position.set(x, y, z); p.rotation.y = ry; P.add(p); return p; };
    // cardboard with a wavy edge stripe (the corrugation shows on the cut edges)
    const cardTex = canvasTex(256, 256, (g) => { g.fillStyle = '#b8864e'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#8a5e30'; g.lineWidth = 3; for (let y = 8; y < 256; y += 40) { g.beginPath(); for (let x = 0; x <= 256; x += 4) g.lineTo(x, y + Math.sin(x / 8) * 6); g.stroke(); }
      g.fillStyle = 'rgba(80,50,20,0.25)'; g.fillRect(0, 120, 256, 16); });
    const cardM = K.toon({ color: '#ffffff', map: cardTex, kind: 'grime', amt: 0.2 });
    const glossM = K.paint('#f6f2ea', { rough: 0.12 }), glossDark = K.paint('#1e1e24', { rough: 0.1 }), goldR = K.gold({ rough: 0.25 });
    // ================= the Parcel Palace warehouse (night) =================
    const G = K.group();
    K.slab(-9, 9, -0.1, 0.01, -6, 7, K.mat('grime', '#8a8680', { detail: 0.8, amt: 0.25, grime: 0.6 }), G, false);
    for (const z of [3.0, -3.6]) K.slab(-8.5, 8.5, 0.01, 0.02, z, z + 0.12, K.paint('#f2c230', { rough: 0.6 }), G, false);
    const metalW = K.mat('metal', '#7a8a96', { detail: 0.4 });
    K.slab(-9, 3.4, 0, 9.5, -6.2, -6.0, metalW, G); K.slab(6.6, 9, 0, 9.5, -6.2, -6.0, metalW, G); K.slab(3.4, 6.6, 3.6, 9.5, -6.2, -6.0, metalW, G); for (const x of [-9.2, 9.0]) K.slab(x, x + 0.2, 0, 9.5, -6.2, 7, metalW, G);
    for (let x = -8.6; x <= 8.6; x += 0.5) if (!(x > 3.3 && x < 6.7)) K.slab(x, x + 0.06, 0, 9.5, -5.99, -5.95, K.paint('#5a6a76', { metal: 0.4 }), G, false);
    K.slab(-9.2, 9.2, 9.5, 9.7, -6.2, 7, K.paint('#3a3a44', { rough: 0.6 }), G, false);
    for (let x = -8; x <= 8; x += 2) { K.slab(x - 0.08, x + 0.08, 8.8, 9.5, -6, 7, K.paint('#2a3a4a', { metal: 0.5 }), G, false); }
    // dock doors: one open to the night with the truck's back, one closed
    { const d = K.group(G); d.position.set(5.0, 0, -5.95); K.slab(-1.6, 1.6, 3.4, 3.6, -0.1, 0.1, K.paint('#f2c230'), d); for (const x of [-1.7, 1.7]) K.slab(x - 0.1, x + 0.1, 0, 3.6, -0.1, 0.1, K.paint('#f2c230'), d);
      const n = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.4), new THREE.MeshBasicMaterial({ color: '#0e1630' })); n.position.set(0, 1.7, -1.6); d.add(n);
      K.rbox(2.6, 2.6, 0.2, 0.05, K.paint('#e8e2d4', { rough: 0.3 }), 0, 1.6, -0.6, d); hang('PARCEL PALACE', 2.2, 0.5, 0, 2.3, -0.48, 0, { bg: '#c0392b', fg: '#ffffff', w: 600, h: 136 }, d); hang('EXPRESS', 1.2, 0.3, 0, 1.7, -0.48, 0, { bg: '#e8e2d4', fg: '#2a4a6a', w: 300, h: 76, border: false }, d); K.slab(-0.01, 0.01, 0.4, 2.8, -0.49, -0.47, K.paint('#8a8478'), d); for (const x of [-1.15, 1.15]) { const tl = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.3, 0.05), new THREE.MeshBasicMaterial({ color: '#ff3a2a' })); tl.position.set(x, 0.5, -0.47); tl.userData.ndSkip = true; d.add(tl); } K.rbox(2.7, 0.2, 0.25, 0.05, K.paint('#1a1a1a'), 0, 0.25, -0.45, d); for (const x of [-0.15, 0.15]) K.rbox(0.05, 0.4, 0.05, 0.02, K.chrome(), x, 1.2, -0.46, d); hang('5 AM', 0.6, 0.3, 0, 0.75, -0.46, 0, { bg: '#f2c230', fg: '#1a1a1a', w: 160, h: 80, border: false }, d); }
    { const d = K.group(G); d.position.set(1.0, 0, -5.95); for (let k = 0; k < 14; k++) K.slab(-1.6, 1.6, k * 0.25, k * 0.25 + 0.22, -0.08, 0.02, K.paint('#9a3a2a', { metal: 0.4, rough: 0.4 }), d); hang('DOCK 2', 1.0, 0.35, 0, 3.8, 0.04, 0, { bg: '#f2c230', fg: '#1a1a1a', w: 240, h: 84 }, d); }
    // tall racks of parcels on the left wall
    const boxCols = ['#b8864e', '#c8965a', '#a87a44', '#d0a060'];
    for (let r = 0; r < 3; r++) { const x0 = -8.6, z0 = -4.6 + r * 3.4; const rk = K.group(G); rk.position.set(x0, 0, z0);
      for (const z of [0, 2.6]) for (const x of [0, 1.0]) K.slab(x - 0.05, x + 0.05, 0, 6.2, z - 0.05, z + 0.05, K.paint('#2a62c8', { metal: 0.4, rough: 0.4 }), rk);
      for (let lv = 0; lv < 4; lv++) { const y = 0.3 + lv * 1.5; K.slab(-0.05, 1.05, y, y + 0.08, 0, 2.6, K.paint('#e8742a', { metal: 0.3, rough: 0.4 }), rk);
        for (let k = 0; k < 5; k++) { const h = 0.4 + hash(r * 40 + lv * 7 + k) * 0.5; K.rbox(0.8, h, 0.42, 0.02, K.toon({ color: '#ffffff', map: cardTex, kind: 'grime' }), 0.5, y + 0.08 + h / 2, 0.3 + k * 0.5, rk); } } }
    // conveyor belt on the right with rollers + piano-key glossy boxes riding it
    { const cv = K.group(G); cv.position.set(6.6, 0, 1.0); K.slab(-0.6, 0.6, 0.75, 0.85, -5.5, 5.5, K.paint('#2a2a30', { rough: 0.5 }), cv); for (let z = -5.4; z <= 5.4; z += 0.3) { const r = K.cyl(0.05, 0.05, 1.2, K.chrome(), 0, 0, 0, cv, 10); r.rotation.z = Math.PI / 2; r.position.set(0, 0.88, z); }
      for (let z = -5; z <= 5; z += 1.5) for (const x of [-0.55, 0.55]) K.cyl(0.04, 0.04, 0.8, K.paint('#f2c230', { metal: 0.4 }), x, 0, z, cv, 8);
      hang('NO CATS ON|THE CONVEYOR', 1.2, 0.6, 1.4, 2.4, -2.0, -Math.PI / 2, { bg: '#f4ead2', fg: '#c0392b', w: 300, h: 150 }, cv); }
    // wrapping table: paper rolls, ribbons, tape, a stack of tags
    { const t = K.group(G); t.position.set(-1.4, 0, 2.6); K.rbox(2.4, 0.08, 1.1, 0.03, K.mat('wood', '#8a5a34'), 0, 0.9, 0, t); for (const [x, z] of [[-1.1, -0.5], [1.1, -0.5], [-1.1, 0.5], [1.1, 0.5]]) K.cyl(0.04, 0.04, 0.9, K.mat('wood', '#5a3a22'), x, 0, z, t, 8);
      for (let k = 0; k < 4; k++) { const r = K.cyl(0.08, 0.08, 1.0, K.paint(['#c0392b', '#2a7a4a', '#2a62c8', '#f2c230'][k], { rough: 0.4 }), 0, 0, 0, t, 14); r.rotation.z = Math.PI / 2; r.position.set(-0.4, 1.02 + 0.0, -0.4 + k * 0.18); }
      for (let k = 0; k < 3; k++) { const rb = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 8, 16), K.paint(['#c0392b', '#f2c230', '#2a7a4a'][k], { rough: 0.4 })); rb.rotation.x = Math.PI / 2; rb.position.set(0.5 + k * 0.25, 0.97, 0.3); t.add(rb); } }
    // signs: CHRISTMAS RUSH, DAYS TO XMAS: 1, Flatley's poster
    hang('CHRISTMAS RUSH · 10,000 PRESENTS', 6, 0.6, -2.0, 6.4, -5.93, 0, { bg: '#2a7a4a', fg: '#ffffff', w: 1400, h: 140 }, G);
    hang('DAYS TO|XMAS: 1', 1.2, 0.9, -5.6, 2.6, -5.93, 0, { bg: '#f4ead2', fg: '#c0392b', w: 260, h: 196 }, G);
    hang('LORD FLATLEY|FLAT IS FANCY', 1.3, 1.6, 8.98, 2.6, -2.8, -Math.PI / 2, { bg: '#5a2a6a', fg: '#f2c230', w: 260, h: 320 }, G);
    // string lights along the beams
    for (let x = -8; x <= 8; x += 2) for (let k = 0; k < 13; k++) { const z = -6 + k; const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: ['#ff5a4a', '#ffd84a', '#5aff8a', '#5ab0ff'][(k + x) & 3] })); b.position.set(x, 8.6 - Math.sin((k / 12) * Math.PI) * 0.5, z); b.userData.ndSkip = true; G.add(b); }
    // hanging lamp shades
    for (const [x, z] of [[-1.6, -0.6], [3.2, -0.2], [-3.4, 2.4]]) { K.cyl(0.01, 0.01, 2.0, K.paint('#1a1a1a'), x, 6.6, z, G, 4); K.cyl(0.08, 0.45, 0.35, K.paint('#2a6a5a', { rough: 0.3 }), x, 6.3, z, G, 18); }
    // pallets, a hand truck, a mop bucket
    for (const [x, z] of [[-6.0, 4.6], [4.4, 4.8], [-6.4, -2.0]]) { const p = K.group(G); p.position.set(x, 0, z); for (let k = 0; k < 5; k++) K.slab(-0.6 + k * 0.28, -0.48 + k * 0.28, 0.1, 0.14, -0.5, 0.5, K.mat('wood', '#a8783a'), p); for (const zz of [-0.45, 0, 0.45]) K.slab(-0.6, 0.6, 0, 0.1, zz - 0.05, zz + 0.05, K.mat('wood', '#8a5a2a'), p);
      for (let k = 0; k < 4; k++) K.rbox(0.5, 0.4, 0.4, 0.02, cardM, -0.28 + (k % 2) * 0.56, 0.36, -0.22 + Math.floor(k / 2) * 0.44, p); }
    S.bake(G);
    K.leafLitter(-8, 8, -5, 6, 500, 0.02, ['#c0392b', '#f2c230', '#2a7a4a', '#f4efe4']);
    // ================= hero: Flatley's glossy boxes (tower A, tower B), the biggest box, piano keys, presents =================
    const glossBox = (P, w, h, d, m, ribbon) => { const g = K.group(P); K.rbox(w, h, d, Math.min(0.03, h / 4), m, 0, h / 2, 0, g); if (ribbon) { K.rbox(w + 0.01, h + 0.01, 0.04, 0.01, ribbon, 0, h / 2, 0, g); K.rbox(0.04, h + 0.01, d + 0.01, 0.01, ribbon, 0, h / 2, 0, g); } return g; };
    for (let k = 0; k < 40; k++) TOWA.push(glossBox(sc, 0.6, BH, 0.5, k % 2 ? glossM : K.paint('#f0e6d0', { rough: 0.12 }), goldR));
    for (let k = 0; k < 40; k++) TOWB.push(glossBox(sc, 0.6, BH, 0.5, K.paint('#d8c8a8', { rough: 0.18 }), K.paint('#c0392b', { rough: 0.3 })));
    BIG = K.group(sc); { K.rbox(1.1, 0.5, 1.1, 0.05, K.paint('#5a2a6a', { rough: 0.3 }), 0, 0.25, 0, BIG); BIG.box = glossBox(BIG, 1.2, 1.0, 1.0, glossM, goldR); BIG.box.position.y = 0.5;
      const bow = K.group(BIG.box); bow.position.y = 1.02; for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 8, 18), goldR); l.position.set(s * 0.16, 0.1, 0); l.rotation.y = Math.PI / 2; l.scale.set(1, 0.7, 1); bow.add(l); }
      hang('THE BIGGEST|BOX', 0.9, 0.36, 0, 0.25, 0.56, 0, { bg: '#5a2a6a', fg: '#f2c230', w: 300, h: 120, border: false }, BIG); }
    BIG.position.set(...BIGP);
    for (let k = 0; k < 12; k++) PIANO.push(glossBox(sc, 0.5, 0.3, 0.7, k % 3 === 1 ? glossDark : glossM, k % 3 === 1 ? null : goldR));
    // presents turned to pancakes (flash-forward + collapse), teddy bears squeezed flat
    const bear = () => { const g = K.group(sc); const fur = K.paint('#a8703a', { rough: 0.8 }); K.sphere(0.16, fur, 0, 0.16, 0, g, 1, 1.1, 0.8); K.sphere(0.12, fur, 0, 0.42, 0, g); for (const s of [-1, 1]) { K.sphere(0.05, fur, s * 0.09, 0.52, 0, g); K.sphere(0.02, K.paint('#1a1a1a'), s * 0.04, 0.44, 0.1, g); } K.sphere(0.04, K.paint('#e8c8a0'), 0, 0.4, 0.11, g); return g; };
    for (let k = 0; k < 6; k++) BEARS.push(bear());
    for (let k = 0; k < 14; k++) { const g = K.group(sc); K.rbox(0.7, 0.05, 0.55, 0.02, k % 2 ? glossM : K.paint(['#c0392b', '#2a7a4a', '#2a62c8'][k % 3], { rough: 0.2 }), 0, 0.025, 0, g); K.rbox(0.72, 0.055, 0.05, 0.01, goldR, 0, 0.026, 0, g); PANCAKES.push(g); }
    TAG = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.2), S.textMat('TO: GRANDMA|FROM: TOMMY', { bg: '#fdf6e4', fg: '#c0392b', w: 220, h: 128 })); TAG.material.side = THREE.DoubleSide; sc.add(TAG);
    // Kiko's wavy block (5 x 4 x 2 = 40 brown boxes)
    for (let k = 0; k < 40; k++) { const g = K.group(sc); K.rbox(0.58, 0.58, 0.58, 0.02, cardM, 0, 0.29, 0, g); K.rbox(0.59, 0.05, 0.59, 0.01, K.paint('#c8a878', { rough: 0.7 }), 0, 0.56, 0, g); g.userData.i = k; BLOCK.push(g); }
    // forklift (yellow, mast, forks, wheels, seat, a rooftop light)
    FORK = K.group(sc); { const y = K.paint('#f2c230', { rough: 0.3 }); K.rbox(1.2, 0.7, 2.0, 0.12, y, 0, 0.6, 0, FORK); K.rbox(1.1, 0.06, 1.0, 0.03, K.paint('#1a1a1a'), 0, 1.95, -0.1, FORK); for (const x of [-0.5, 0.5]) K.cyl(0.03, 0.03, 1.1, K.paint('#1a1a1a'), x, 0.85, -0.5, FORK, 6);
      K.rbox(0.5, 0.5, 0.5, 0.08, K.paint('#2a2a30'), 0, 1.15, 0.1, FORK); for (const x of [-0.45, 0.45]) K.rbox(0.1, 2.3, 0.1, 0.02, K.paint('#3a3a40', { metal: 0.6 }), x, 1.15, 1.05, FORK);
      for (const x of [-0.3, 0.3]) K.rbox(0.12, 0.05, 1.0, 0.02, K.paint('#3a3a40', { metal: 0.6 }), x, 0.15, 1.55, FORK);
      for (const [x, z] of [[-0.62, -0.6], [0.62, -0.6], [-0.62, 0.6], [0.62, 0.6]]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.1, 8, 18), K.paint('#1a1a1a', { rough: 0.7 })); w.rotation.y = Math.PI / 2; w.position.set(x, 0.3, z); FORK.add(w); }
      const bl = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffa030' })); bl.position.set(0, 2.05, -0.1); bl.userData.ndSkip = true; FORK.add(bl); hang('PARCEL PALACE', 1.0, 0.2, 0, 0.7, -1.01, Math.PI, { bg: '#f2c230', fg: '#1a1a1a', w: 300, h: 60, border: false }, FORK); }
    FORK.traverse((m) => { if (m.isMesh) m.castShadow = true; });
    // Flatley's iron + Kiko's wavy paper
    IRON = K.group(sc); { K.rbox(0.28, 0.08, 0.16, 0.04, K.chrome(), 0, 0.04, 0, IRON); K.rbox(0.2, 0.1, 0.12, 0.04, K.paint('#c0392b', { rough: 0.3 }), 0, 0.13, 0, IRON); K.rbox(0.18, 0.04, 0.04, 0.02, K.paint('#1a1a1a'), 0, 0.22, 0, IRON); }
    WAVY = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.36, 24, 1), K.toon({ color: '#ffffff', map: cardTex, kind: 'grime' })); WAVY.material.side = THREE.DoubleSide; { const p = WAVY.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 40) * 0.02); p.needsUpdate = true; } sc.add(WAVY);
    // ================= x-ray: arches between two sheets (and a flat sheet that folds) =================
    XR.g = K.group(sc); XR.g.position.set(0, 0, 60); XR.g.scale.setScalar(0.7);
    { const bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.MeshBasicMaterial({ color: '#081226', fog: false })); bg.position.set(0, 2, -6); bg.userData.ndSkip = true; XR.g.add(bg); const gr = new THREE.GridHelper(20, 40, '#1e4a7a', '#12304e'); XR.g.add(gr); }
    const lineM = new THREE.MeshBasicMaterial({ color: '#7ae8ff' });
    XR.board = K.group(XR.g); XR.board.position.set(0, 1.6, 0);
    for (const y of [-0.3, 0.3]) K.rbox(3.0, 0.04, 0.6, 0.01, lineM, 0, y, 0, XR.board);
    { const pts = []; for (let i = 0; i <= 120; i++) { const x = -1.5 + i / 40; pts.push(new THREE.Vector3(x, Math.sin(x * Math.PI * 2.5) * 0.28, 0)); } const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 200, 0.025, 6), new THREE.MeshBasicMaterial({ color: '#ffe86a' })); XR.board.add(tb); XR.wave = tb; }
    XR.push = []; for (let k = 0; k < 5; k++) XR.push.push(K.trace([[-0.0, 1.6 + 0.9, 0.35], [-0.0, 1.6 + 0.35, 0.35], [(k - 2) * 0.55, 1.6 - 0.2, 0.35], [(k - 2) * 0.62, 1.6 - 0.5, 0.35]], { parent: XR.g, color: '#ff8a4a', r: 0.025 }));
    XR.weight = K.group(XR.g); K.rbox(0.6, 0.4, 0.4, 0.05, K.paint('#c0392b', { rough: 0.4 }), 0, 0.2, 0, XR.weight); hang('HEAVY', 0.5, 0.15, 0, 0.22, 0.21, 0, { bg: '#c0392b', fg: '#ffffff', w: 160, h: 48, border: false }, XR.weight);
    XR.flat = K.group(XR.g); XR.flat.position.set(0, 0.6, 0); XR.flatL = K.group(XR.flat); XR.flatR = K.group(XR.flat); K.rbox(1.5, 0.04, 0.6, 0.01, new THREE.MeshBasicMaterial({ color: '#ff7a6a' }), -0.75, 0, 0, XR.flatL); K.rbox(1.5, 0.04, 0.6, 0.01, new THREE.MeshBasicMaterial({ color: '#ff7a6a' }), 0.75, 0, 0, XR.flatR);
    // lamps (4): three hanging lamps + the dock
    K.lamp(-1.6, 5.9, -0.6, { color: '#ffc070', intensity: 13, distance: 13, glowS: 0.7 });
    K.lamp(3.2, 5.9, -0.2, { color: '#ffc880', intensity: 11, distance: 12, glowS: 0.7 });
    K.lamp(-3.4, 5.9, 2.4, { color: '#ffb860', intensity: 9, distance: 11, glowS: 0.6 });
    K.lamp(5.0, 3.2, -5.0, { color: '#9ab8ff', intensity: 6, distance: 8, glowS: 0.3 });
    // ================= cast =================
    FLAT = K.stick({ jacket: '#5a2a6a', pants: '#2a2a30', vest: '#f2c230', bowtie: '#f2c230', moustache: '#e8e4dc', glasses: true, hairStyle: 'curly', hair: '#e8e4dc', scarf: '#c0392b', collar: '#ffffff' }, { key: 'flatley' });
    KIKO = K.stick({ jacket: '#2a8a8a', pants: '#3a3a5a', hat: 'cap', cap: '#e8742a', hairStyle: 'ponytail', hair: '#1a1a1a', apron: '#c8965a', badge: true, pockets: true }, { key: 'kiko' });
    for (let k = 0; k < 2; k++) LOADERS.push(K.stick({ jacket: ['#e8742a', '#2a62c8'][k], pants: '#3a3028', hat: 'hardhat', hatColor: '#f2c230', vest: '#d8f23a', gloves: '#8a5a34', belt: '#2a1a12' }, { key: 'loader' + k }));
    CAT = K.animal('cat', { name: 'biscuit', color: '#8a8a92', scale: 1.25 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s), V3 = (x, y, z) => new THREE.Vector3(x, y, z);
    const XRAY = f >= 1007 && f < 1252;
    // ---------- tower A: flash-forward collapse (0..122), rebuilt and stacked (569..), bulge, sit, fold ----------
    const towerA = (k) => { // returns [scaleY, scaleXZ, visible]
      if (f < 122) { const t0 = -40 + k * 1.2; const c = sm(t0, t0 + 10, f); return [lerp(1, 0.18, c), lerp(1, 1.35, c), true]; }
      if (f < F.STACKED - 4) return [1, 1, false];
      const shown = f >= F.STACKED - 4 + k * 1.0; if (!shown) return [1, 1, false];
      let sy = 1, sxz = 1;
      if (k === 0) { const b = sm(F.BULGED - 4, F.MUFFIN + 4, f); sy = lerp(1, 0.75, b); sxz = lerp(1, 1.3, b); const s2 = sm(F.SAT - 4, F.CAMEL + 2, f); sy = lerp(sy, 0.2, s2); sxz = lerp(sxz, 1.4, s2); }
      if (k > 0) { const t0 = F.FOLDED - 4 + k * 0.7; const c = sm(t0, t0 + 6, f); sy = lerp(1, 0.18, c); sxz = lerp(1, 1.35, c); }
      return [sy, sxz, true]; };
    let yA = 0; const sag = f >= F.SAT - 4 && f < F.FOLDED ? Math.sin(f * 0.7) * 0.03 : 0;
    TOWA.forEach((b, k) => { const [sy, sxz, v] = towerA(k); b.visible = v && !XRAY && f < 880; b.scale.set(sxz, sy, sxz); b.position.set(TA[0] + sag * k * 0.05 + (hash(k) - 0.5) * 0.04, yA, TA[2]); b.rotation.y = (hash(k + 3) - 0.5) * 0.12; yA += BH * sy; });
    // tower B (thicker paper): appears on "worse", folds on "louder"
    let yB = 0; TOWB.forEach((b, k) => { const shown = f >= F.WORSE - 10 + k * 0.5 && f < 1007; const t0 = F.LOUDER - 6 + k * 0.4, c = sm(t0, t0 + 5, f); const sy = lerp(1, 0.18, c), sxz = lerp(1, 1.35, c); b.visible = shown; b.scale.set(sxz, sy, sxz); b.position.set(TB[0], yB, TB[2]); yB += BH * sy; });
    // pancake presents fanning out from the base + flat teddy bears
    const flatTime = f < 122 ? sm(-20, 40, f) : sm(F.COOKIES - 10, F.COOKIES + 8, f) * (f < 1007 ? 1 : 0);
    PANCAKES.forEach((p, k) => { const a = k / 14 * Math.PI * 2, r = 0.5 + (k % 3) * 0.45; p.visible = flatTime > 0 && !XRAY && (f < 122 || (f >= F.FOLDED && f < 1007)); p.position.set(TA[0] + Math.cos(a) * r * flatTime, 0.01 + (k % 4) * 0.055, TA[2] + Math.sin(a) * r * flatTime); p.rotation.y = a; });
    BEARS.forEach((b, k) => { const a = k / 6 * Math.PI * 2 + 0.3, r = 1.4 * flatTime; b.visible = flatTime > 0 && !XRAY && (f < 122 || (f >= F.TEDDY - 6 && f < 1007)); b.position.set(TA[0] + Math.cos(a) * r, 0.02, TA[2] + Math.sin(a) * r); b.scale.set(1.5, 0.15 + (1 - flatTime) * 0.8, 1.5); b.rotation.y = -a; });
    TAG.visible = f >= 122 && f < 208; { const p = PANCAKES[1].position; TAG.position.set(TA[0] + 0.9, 0.12, TA[2] + 0.5); TAG.rotation.set(-1.1, 0.3, 0); void p; }
    if (f >= 122 && f < 208) PANCAKES.forEach((p, k) => { p.visible = true; const a = k / 14 * Math.PI * 2, r = 0.5 + (k % 3) * 0.45; p.position.set(TA[0] + Math.cos(a) * r, 0.01 + (k % 4) * 0.055, TA[2] + Math.sin(a) * r); });
    // the piano-key boxes glide down the conveyor
    PIANO.forEach((b, k) => { b.visible = f >= 400 && f < 640; b.position.set(6.6, 0.88, -4.6 + ((k * 0.8 + (f - 400) * 0.025) % 10)); });
    // Kiko's block + the forklift dropped on top
    BLOCK.forEach((b) => { const i = b.userData.i, x = i % 5, z = Math.floor(i / 5) % 4, y = Math.floor(i / 20); const t0 = F.MEAN - 6 + i * 0.9; const u = sm(t0, t0 + 6, f); b.visible = f >= t0 && f < 1007; b.position.set(KB[0] - 1.2 + x * 0.6, y * 0.6 + (1 - u) * 0.8, KB[2] - 0.9 + z * 0.6); });
    { const land = F.PARKED; const u = clamp((f - (land - 14)) / 14, 0, 1); FORK.visible = f >= F.FORKLIFT - 30 && f < 1007; FORK.position.set(KB[0], f < land - 14 ? 1.2 + 5.5 : 1.2 + 5.5 * (1 - u * u), KB[2]); FORK.rotation.y = 0.4; }
    // the biggest box: folds flat when Biscuit lands
    { const c = sm(F.LAND - 1, F.LAND + 5, f); BIG.box.scale.set(1 + c * 0.25, lerp(1, 0.12, c), 1 + c * 0.25); }
    // ---------- Biscuit the cat ----------
    { let x = BIGP[0] + 1.2, z = BIGP[2] + 0.6, y = 0, yaw = -2.2, mode = 'sit', expr = 'happy';
      if (f < 409) { x = -0.6; z = 1.0; mode = f < 122 ? 'jump' : 'sit'; expr = f < 122 ? 'shock' : 'neutral'; yaw = 0.4; y = f < 122 ? Math.abs(Math.sin(f * 0.3)) * 0.3 : 0; }
      else if (f < 1007) { if (f >= 743 && f < 880) { x = 0.8; z = 0.6; expr = 'shock'; mode = 'stand'; yaw = -1.0; } if (f >= 880) { x = KB[0] - 1.8; z = KB[2] + 1.4; expr = 'happy'; yaw = 1.2; } }
      else { const u = sm(F.LAND - 16, F.LAND, f); x = lerp(BIGP[0] + 1.3, BIGP[0], u); z = lerp(BIGP[2] + 0.7, BIGP[2], u); y = Math.sin(Math.PI * u) * 1.2 + u * lerp(1.5, 0.62, sm(F.LAND - 1, F.LAND + 5, f)); mode = u <= 0 ? 'sit' : u < 1 ? 'jump' : 'sit'; expr = u > 0.9 ? 'shock' : 'happy'; yaw = -2.2; }
      CAT.set(f, { mode, x, y, z, yaw, expr }); CAT.root.visible = !XRAY; }
    // ---------- Flatley ----------
    { let x = -1.4, z = 1.9, yaw = 0, k;
      if (f < 208) { x = TA[0] + 1.6; z = TA[2] + 1.6; yaw = -2.4; k = [[0, 'shock', { expr: 'shock' }], [60, 'panic', { expr: 'scared' }], [125, 'facepalm', { expr: 'pained' }]]; }
      else if (f < 291) { k = [[208, 'cheer', { expr: 'laugh', talk: true }], [F.IRONING - 3, 'reach', { expr: 'gloat', R: [0.55, 0.45, 'open'], scribble: 1 }]]; }
      else if (f < 409) { x = -0.6; z = 1.6; yaw = 1.2; k = [[291, 'hips', { expr: 'smug' }], [F.WAVES, 'think', { expr: 'confused' }], [F.FAN - 4, 'reach', { expr: 'smug', R: [0.3, 0.1, 'open'] }]]; }
      else if (f < 569) { x = 5.2; z = 0.8; yaw = 1.4; k = [[409, 'hips', { expr: 'proud' }], [F.PIANO, 'celebrate', { expr: 'proud' }]]; }
      else if (f < 880) { x = TA[0] + 1.8; z = TA[2] + 1.8; yaw = -2.5; k = [[569, 'point', { expr: 'gloat', look: [0, 0.6] }], [F.BULGED, 'shock', { expr: 'shock' }], [F.SAT, 'scared', { expr: 'scared', sweat: true }], [F.FOLDED, 'panic', { expr: 'scared' }], [F.WORSE, 'point', { expr: 'nervous' }], [F.LOUDER, 'facepalm', { expr: 'pained' }]]; }
      else if (f < 1252) { x = KB[0] - 2.6; z = KB[2] + 1.8; yaw = 1.4; k = [[880, 'cross', { expr: 'smug' }], [F.PARKED, 'shock', { expr: 'shock' }], [F.PARKED + 20, 'think', { expr: 'confused' }]]; }
      else { x = BIGP[0] + 2.2; z = BIGP[2] + 1.6; yaw = -1.6; k = [[1252, 'idle', { expr: 'sad', R: [0.35, 0.2, 'open'] }], [F.FLOPPY, 'shrug', { expr: 'sad', talk: true }], [F.BISC15, 'idle', { expr: 'neutral' }], [F.LAND, 'shock', { expr: 'shock' }]]; }
      FLAT.set(T.act(f, k, { seed: 4, blink: blink(4) }), { x, z, yaw }); FLAT.root.visible = !XRAY;
      const hp = FLAT.hands.R.getWorldPosition(V3(0, 0, 0)); IRON.visible = f >= 208 && f < 291; IRON.position.set(-1.0 + Math.sin(f * 0.4) * 0.25, 0.98, 2.6); IRON.rotation.y = 0.3;
      WAVY.visible = (f >= F.KIKO - 4 && f < 409) || (f >= 1252 && f < 1308); if (f >= F.FAN - 4 || f >= 1252) { WAVY.position.copy(hp).add(V3(0, 0.15, 0)); WAVY.rotation.set(0.2, 1.2 + Math.sin(f * 0.9) * 0.6 * (f < 409 ? 1 : 0), 0); } }
    // ---------- Kiko ----------
    { let x = 0.6, z = 1.6, yaw = -1.8, k, vis = true;
      if (f < 291) vis = false;
      else if (f < 409) { const u = sm(291, F.WAVES - 2, f); x = lerp(2.6, 0.7, u); z = lerp(3.4, 1.7, u); k = [[291, u < 1 ? 'walk' : 'show', { expr: 'smile', R: [0.5, 0.35, 'open'] }], [F.FAN, 'idle', { expr: 'deadpan' }]];
        if (f < F.FAN - 4) { const hp = KIKO.hands.R.getWorldPosition(V3(0, 0, 0)); WAVY.position.copy(hp).add(V3(0, 0.1, 0)); WAVY.rotation.set(0, -0.6, 0); } }
      else if (f < 880) vis = false;
      else if (f < 1007) { x = KB[0] - 1.0; z = KB[2] + 1.9; yaw = 2.6; k = [[880, 'carry', { expr: 'smile', item: 'box' }], [F.WAVY, 'hips', { expr: 'smug' }], [F.PARKED, 'cheer', { expr: 'laugh' }]]; }
      else if (f >= 1252) { x = BIGP[0] + 3.0; z = BIGP[2] + 0.4; yaw = -1.8; k = [[1252, 'hips', { expr: 'smile' }], [F.LAND, 'laugh', { expr: 'laugh' }]]; }
      else vis = false;
      if (vis && k) KIKO.set(T.act(f, k, { seed: 7, blink: blink(7), phase: (f / 30 * 1.6) % 1 }), { x, z, yaw }); KIKO.root.visible = vis && !!k; }
    // ---------- loaders stacking the tower ----------
    LOADERS.forEach((L, k) => { const vis = f >= 569 && f < 880; L.root.visible = vis; if (!vis) return; L.set(T.act(f, [[569, 'carry', { expr: 'neutral', item: 'box' }], [F.BULGED, 'shock', { expr: 'shock' }], [F.FOLDED, 'run', { expr: 'scared' }]], { seed: 30 + k, blink: blink(30 + k), phase: (f / 30 * 2.2) % 1 }), { x: TA[0] + (k ? -1.1 : 1.0) + (f >= F.FOLDED ? (k ? -1 : 1) * (f - F.FOLDED) * 0.05 : 0), z: TA[2] + (k ? 0.6 : 0.9), yaw: k ? 0.6 : -0.8 }); });
    // ---------- x-ray ----------
    { XR.g.visible = XRAY; const pd = sm(F.PUSH - 6, F.PUSH + 10, f); XR.weight.position.set(0, 1.6 + 0.35 + (1 - pd) * 1.0, 0); XR.weight.visible = f >= F.PUSH - 8 && f < F.FLATP - 4;
      XR.push.forEach((t) => t.show(f < F.FLATP - 4 ? sm(F.HANDS - 6, F.NEIGH + 6, f) : 0)); XR.board.visible = f < F.FLATP - 4; XR.flat.visible = f >= F.FLATP - 4;
      const fold = sm(F.FOLDS - 6, F.FOLDS + 4, f); XR.flatL.rotation.z = -fold * 0.9; XR.flatR.rotation.z = fold * 0.9; XR.flat.position.y = 1.6 - fold * 0.5;
      XR.wave.material.color.set(f >= F.ARCH - 4 ? '#ffe86a' : '#8a7a3a'); }
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y, p.z], [p.x, p.y + h, p.z]]; };
    const cp = CAT.root.position, CATP = [[cp.x - 0.5, cp.y, cp.z - 0.4], [cp.x + 0.5, cp.y + 0.9, cp.z + 0.4]];
    const TWA = (h) => [[TA[0] - 0.6, 0, TA[2]], [TA[0] + 0.6, h, TA[2]]];
    if (sh(0, 42)) {            // 1. hook: the glossy tower folding into pancakes (full, low, shake)
      cam = ofs(K.fit([...TWA(Math.max(2.2, yA + 0.4)), ...P(FLAT)], { yaw: lerp(70, 64, u), pitch: 4, fov: 42, margin: 1.12, maxDist: 8 }), shk(6, 0.03));
    } else if (sh(42, 82)) {    // 2. ten thousand presents flat as pancakes, Biscuit hops (wide crane)
      cam = K.fit([[TA[0] - 2, 0, TA[2] - 2], [TA[0] + 2.4, 0, TA[2] + 2.4], ...P(FLAT), ...CATP], { yaw: lerp(80, 96, u), pitch: lerp(30, 22, u), fov: 44, margin: 1.05, maxDist: 9 });
    } else if (sh(82, 122)) {   // 3. Flatley facepalms by the heap (medium)
      cam = K.fit([...P(FLAT), [TA[0], 0, TA[2]]], { yaw: lerp(40, 48, u), pitch: 8, fov: 40, margin: 1.2, maxDist: 6 });
    } else if (sh(122, 164)) {  // 4. the trucks leave at dawn (dock door, truck back)
      cam = { pos: [1.2 + 0.4 * u, 2.6, 2.6 - 0.3 * u], look: [4.6, 1.4, -6.0], fov: 46 }; dof = { focus: 9, cinf: 4 };
    } else if (sh(164, 208)) {  // 5. insert: a pancake with a name tag
      cam = { pos: [TA[0] + 1.5, 0.75, TA[2] + 1.2 - 0.1 * u], look: [TA[0] + 0.9, 0.1, TA[2] + 0.5], fov: 40 }; dof = { focus: 1.0, cinf: 16 };
    } else if (sh(208, 250)) {  // 6. "Flat is fancy!" — Flatley ironing a box (full)
      cam = K.fit([...P(FLAT), [-1.0, 0.9, 2.6], [-2.6, 0, 2.6]], { yaw: lerp(80, 88, u), pitch: 12, fov: 40, margin: 1.2, maxDist: 5 });
    } else if (sh(250, 291)) {  // 7. medium: ironing every box smooth (steam)
      cam = K.fit([[FLAT.root.position.x, 0.8, FLAT.root.position.z], [FLAT.root.position.x, 2.1, FLAT.root.position.z], [-1.0, 1.0, 2.6]], { yaw: lerp(60, 54, u), pitch: 14, fov: 38, margin: 1.2, maxDist: 4 });
    } else if (sh(291, 350)) {  // 8. intern Kiko brings her wavy paper (full two-shot)
      cam = K.fit([...P(FLAT), ...P(KIKO)], { yaw: lerp(70, 78, u), pitch: 8, fov: 40, margin: 1.2, maxDist: 6 });
    } else if (sh(350, 409)) {  // 9. he fans himself with it (medium, Kiko deadpan)
      cam = K.fit([...P(FLAT), ...P(KIKO)], { yaw: lerp(110, 104, u), pitch: 4, fov: 38 * K.push(u, 0.05), margin: 1.15, maxDist: 5 });
    } else if (sh(409, 455)) {  // 10. Biscuit and the biggest box (full)
      cam = K.fit([...CATP, [BIGP[0] - 0.7, 0, BIGP[2]], [BIGP[0] + 0.7, 1.7, BIGP[2]]], { yaw: lerp(50, 58, u), pitch: 8, fov: 40, margin: 1.2, maxDist: 5 });
    } else if (sh(455, 501)) {  // 11. cat's-eye view up at the biggest box (low)
      cam = { pos: [cp.x + 0.2, 0.35, cp.z + 0.6], look: [BIGP[0], 1.1, BIGP[2]], fov: 44 }; dof = { focus: 1.8, cinf: 10 };
    } else if (sh(501, 569)) {  // 12. the glossy boxes shine like piano keys on the conveyor (glide)
      cam = { pos: [5.0, 1.9, lerp(-2.6, 1.2, e3(u))], look: [6.6, 0.95, lerp(-1.0, 2.8, e3(u))], fov: 42 }; dof = { focus: 2.4, cinf: 9 };
    } else if (sh(569, 619)) {  // 13. stacked forty high (crane up the tower)
      cam = K.fit([...TWA(Math.max(2, yA + 0.3)), ...LOADERS.flatMap((l) => P(l))], { yaw: lerp(76, 84, u), pitch: lerp(6, 14, u), fov: 44, margin: 1.06, maxDist: 12 });
    } else if (sh(619, 676)) {  // 14. the bottom box bulges like a muffin (low insert)
      cam = { pos: [TA[0] - 0.8, 0.4, TA[2] + 1.2 - 0.1 * u], look: [TA[0], 0.25, TA[2]], fov: 42 }; dof = { focus: 1.5, cinf: 12 };
    } else if (sh(676, 743)) {  // 15. ...then sits down like a tired camel: the whole tower wobbles (wide)
      cam = K.fit([...TWA(yA + 0.3), ...P(FLAT)], { yaw: lerp(60, 66, u), pitch: 8, fov: 44, margin: 1.06, maxDist: 12 });
    } else if (sh(743, 817)) {  // 16. the whole tower folds, teddy bears flat as cookies (wide, shake + punch)
      cam = ofs(K.fit([[TA[0] - 2, 0, TA[2] - 1.6], [TA[0] + 2, 2.4, TA[2] + 1.6], ...P(FLAT), ...CATP], { yaw: lerp(90, 82, u), pitch: 16, fov: 44 * K.punch(f, F.FOLDED, 0.16, 6), margin: 1.05, maxDist: 9 }), shk(F.FOLDED, 0.05));
    } else if (sh(817, 880)) {  // 17. it got worse: thicker paper folds louder (wide on tower B, shake)
      cam = ofs(K.fit([[TB[0] - 0.6, 0, TB[2]], [TB[0] + 0.6, Math.max(2.4, yB + 0.3), TB[2]], ...P(FLAT)], { yaw: lerp(70, 76, u), pitch: 8, fov: 44, margin: 1.06, maxDist: 12 }), shk(F.LOUDER, 0.05));
    } else if (sh(880, 940)) {  // 18. meanwhile Kiko stacks forty wavy boxes (full)
      cam = K.fit([[KB[0] - 1.6, 0, KB[2] - 1.2], [KB[0] + 1.6, 1.4, KB[2] + 1.2], ...P(KIKO)], { yaw: lerp(66, 74, u), pitch: 14, fov: 42, margin: 1.12, maxDist: 8 });
    } else if (sh(940, 1007)) { // 19. a forklift parks on top — nothing happens (wide, shake + punch)
      cam = ofs(K.fit([[KB[0] - 1.6, 0, KB[2] - 1.2], [KB[0] + 1.6, 3.6, KB[2] + 1.2], ...P(KIKO), ...P(FLAT)], { yaw: lerp(84, 92, u), pitch: 8, fov: 44 * K.punch(f, F.PARKED, 0.12, 6), margin: 1.06, maxDist: 9 }), shk(F.PARKED, 0.05));
    } else if (sh(1007, 1102)) {// 20. x-ray: tiny arches, a bridge inside the paper (orbit)
      const g = XR.g.position, a = lerp(-0.35, 0.0, u); cam = { pos: [g.x + Math.sin(a) * 4.6, 1.5, g.z + Math.cos(a) * 4.6], look: [g.x, 1.2, g.z], fov: 40 }; dof = { focus: 4.6, cinf: 7 };
    } else if (sh(1102, 1185)) {// 21. push down: every arch hands the weight to its neighbours (closer)
      const g = XR.g.position; cam = { pos: [g.x + 0.4, 1.5, g.z + lerp(3.6, 3.3, u)], look: [g.x, 1.2, g.z], fov: 40 }; dof = { focus: 3.4, cinf: 8 };
    } else if (sh(1185, 1252)) {// 22. a flat sheet has nothing to lean on: it folds
      const g = XR.g.position; cam = { pos: [g.x - 0.3, 1.1, g.z + lerp(3.6, 3.3, u)], look: [g.x, 0.9, g.z], fov: 40 }; dof = { focus: 3.4, cinf: 8 };
    } else if (sh(1252, 1308)) {// 23. "Flat is floppy," he whispers (medium)
      const p = FLAT.root.position; cam = K.fit([[p.x, 0.5, p.z], [p.x, 2.0, p.z]], { yaw: lerp(110, 104, u), pitch: 4, fov: 38, margin: 1.3, maxDist: 4 }); dof = { focus: 2.6, cinf: 10 };
    } else if (sh(1308, 1370)) {// 24. Biscuit eyes the biggest box (full, everyone)
      cam = K.fit([...CATP, [BIGP[0] - 0.7, 0, BIGP[2]], [BIGP[0] + 0.7, 1.7, BIGP[2]], ...P(FLAT), ...P(KIKO)], { yaw: lerp(70, 78, u), pitch: 8, fov: 42, margin: 1.1, maxDist: 7 });
    } else {                    // 25. he jumps in — it folds flat (ends on the impact)
      cam = ofs(K.fit([[BIGP[0] - 0.8, 0, BIGP[2]], [BIGP[0] + 0.8, 2.6, BIGP[2]], ...P(FLAT)], { yaw: lerp(60, 54, u), pitch: 8, fov: 40 * K.punch(f, F.LAND, 0.14, 6), margin: 1.15, maxDist: 6 }), shk(F.LAND, 0.04));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (f >= 208 && f < 291) K.steam(f, () => [IRON.position.x, 1.1, 2.6], { rate: 6, life: 30, size: 0.4, rise: 0.8, color: '#ffffff', seed: 2, alpha: 0.6 });
    if (f >= F.FOLDED && f < F.FOLDED + 20) K.puff(f, F.FOLDED, TA[0], TA[2], 10, 0.5, '#c8b8a0');
    if (f < 30) K.puff(f, 0, TA[0], TA[2], 10, 0.5, '#c8b8a0');
    if (f >= F.LOUDER && f < F.LOUDER + 20) K.puff(f, F.LOUDER, TB[0], TB[2], 10, 0.5, '#c8b8a0');
    if (f >= F.PARKED && f < F.PARKED + 20) K.puff(f, F.PARKED, KB[0], KB[2], 8, 0.4, '#c8b8a0');
    if (f >= F.LAND) K.puff(f, F.LAND, BIGP[0], BIGP[2], 8, 0.35, '#e8e0d0');
    K.mist(f, 1001, 12); K.mist(f, 1246, 12);
    // ---------- graphics ----------
    K.badge(f, F.TURNED, '10,000 PRESENTS', { sx: 0.42, sy: 0.18 }, { icon: 'warn', f1: 122 });
    K.badge(f, F.DAWN, 'TRUCKS LEAVE: 5 AM', { sx: 0.42, sy: 0.18 }, { icon: 'clock', f1: 208 });
    K.badge(f, F.FORTY6, '40 HIGH', { sx: 0.42, sy: 0.2 }, { icon: 'up', f1: 676 });
    K.badge(f, F.COOKIES, 'FLAT BOX: FOLDED', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'x', f1: 817 });
    K.badge(f, F.PARKED, 'WAVY BOX: HOLDS A FORKLIFT', { sx: 0.42, sy: 0.18 }, { style: 'stamp', icon: 'check', f1: 1007 });
    K.badge(f, F.BRIDGE, 'TINY ARCHES', { sx: 0.42, sy: 0.18 }, { icon: 'check', f1: 1185 });
    K.badge(f, F.FOLDS, 'FLAT = FOLDS', { sx: 0.42, sy: 0.18 }, { icon: 'x', f1: 1252 });
    K.emote(f, F.BIGGEST - 2, 'heart', () => [CAT.root.position.x, CAT.root.position.y + 0.9, CAT.root.position.z], { dur: 30 });
    K.emote(f, F.FAN, 'dots', KIKO, { dur: 30 });
    K.emote(f, F.MUFFIN, 'q', FLAT, { dur: 24 });
    K.emote(f, F.PARKED + 2, 'qbang', FLAT, { dur: 28 });
    K.emote(f, F.LAND + 1, 'stars', () => [CAT.root.position.x, CAT.root.position.y + 0.9, CAT.root.position.z], { dur: 30 });
    // ---------- light: warm warehouse night under the hanging lamps; cool x-ray ----------
    let Lt;
    if (XRAY) Lt = K.light('interior', { az: 110, el: 55, hemi: 0.3, sunI: 0.4, sun: '#9ab8ff', exposure: 0.95, sat: 0.55, bloom: 0.6, vig: 0.4, ink: 0.4, cardTint: '#e0e8ff', fog: '#0a1428', fogNear: 6, fogFar: 16 });
    else Lt = K.light('interior', { az: 120, el: 60, hemi: 0.5, sunI: 0.9, sun: '#ffd6a8', exposure: 1.2, sat: 0.76, bloom: 0.6, vig: 0.36, ink: 0.55, cardTint: '#fff0e0', fog: '#2a2018', fogNear: 14, fogFar: 45 });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
