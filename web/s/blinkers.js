// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "The Horse That Saw Too Much" — invented story, engine 5: The Complaint Desk (SCRIPTS.md §000). 64 s TikTok.
// Flash-forward: a wedding carriage gallops through the flower market with nobody steering (bride, five-tier cake, the mayor
// chasing in his slippers). Ten minutes earlier, clerk Nigel ("Fixed it!") opens the complaints window at Pemberton's
// Carriages. Complaint one: "Your poor horse can't see the sights!" — he snips off Duchess's blinkers; she looks left, right,
// behind her; a red balloon floats by; she launches like a champagne cork. Complaint two: "Your horse is too jumpy!" — he
// bolts on a big mirror; she sees a pigeon, a tuba player and herself; she bolts through the market toward the fountain.
// X-ray: eyes on the sides see almost all the way around; anything behind might be a wolf; blinkers show only the road ahead.
// The carriage stops at the fountain; the cake doesn't. Blinkers sewn back; Duchess gets her sugar: the top tier, on her head.
import { TOTAL, LINES, wf } from './blinkers_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, TER, F = {}, NIGEL, LADY, MAYOR, BRIDE, FLORIST, TUBA, XTR = [], DUCH, PIGEON, WOLF, CAR, CAKE = [], BLINK = [], MIRROR, BALLOON, SHUTTER, FOUNT, FWATER, FDROPS, VIS = {}, PETALS, SUGAR;
const H = (x, z) => (TER ? TER.h(x, z) : 0);
const KIOSK = [0, -7];                 // Pemberton's kiosk (window faces +z)
const PARK = [6, 1.0];              // where Duchess waits (facing -x)
const LANE = 8;                        // the flower-market lane (z)
const FT = [-26, LANE];                // the fountain at the end of the lane
const runP = (t) => [lerp(24, FT[0] + 4.2, t), lerp(LANE, LANE, t)];   // the runaway carriage path (-x)

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { CARRIAGE: W(0, 'carriage'), GALLOPED: W(0, 'galloped'), NOBODY: W(0, 'nobody'), FIVE: W(1, 'five'), BRIDE: W(1, 'bride'), MAYOR: W(1, 'mayor'), SLIPPERS: W(1, 'slippers'),
      TEN: W(2, 'ten'), NIGEL: W(2, 'nigel'), OPENED: W(2, 'opened'), WINDOW: W(2, 'window'), PEMB: W(2, 'pembertons'),
      C1: W(3, 'complaint'), SIGHTS: W(3, 'sights'), DUCHESS: W(4, 'duchess'), BLINKERS: W(4, 'blinkers'), WALLS: W(4, 'walls'), SUGAR: W(4, 'sugar'),
      SNIPPED: W(5, 'snipped'), FIXED1: W(5, 'fixed'), LOOKED: W(5, 'looked'), LEFT: W(5, 'left'), RIGHT: W(5, 'right'), BEHIND: W(5, 'behind'),
      BALLOON: W(6, 'balloon'), LAUNCHED: W(6, 'launched'), CORK: W(6, 'champagne'), C2: W(7, 'complaint'), JUMPY: W(7, 'too'),
      BOLTED: W(8, 'bolted'), MIRROR: W(8, 'big'), TROUBLE: W(8, 'trouble'), FIXED2: W(8, 'fixed'),
      SAW: W(9, 'saw'), PIGEON: W(9, 'pigeon'), TUBA: W(9, 'tuba'), HERSELF: W(9, 'herself'),
      BOLTED2: W(10, 'bolted'), MARKET: W(10, 'flower'), TULIPS: W(10, 'tulips'), FLORIST: W(10, 'florist'), FLEW: W(10, 'flew'),
      STRAIGHT: W(11, 'straight'), FOUNTAIN: W(11, 'fountain'), WHY: W(12, 'why'),
      EYES: W(13, 'eyes'), SIDES: W(13, 'sides'), AROUND: W(13, 'around'), ANYTHING: W(14, 'anything'), WOLF: W(14, 'wolf'), RUNS: W(14, 'runs'), THINKS: W(14, 'thinks'),
      HIDE: W(15, 'hide'), AHEAD: W(15, 'road'), STOPPED: W(16, 'stopped'), FOUNT2: W(16, 'fountain'), DIDNT: W(16, 'cake'),
      SEWED: W(17, 'sewed'), FIXED3: W(17, 'fixed'), GOT: W(18, 'got'), TOP: W(18, 'top'), HEAD: W(18, 'head') };
    F.EARLIER = LINES[2][0] - 6; F.RUN2 = LINES[10][0] - 8; F.XR0 = LINES[12][0] - 6; F.XR1 = LINES[16][0] - 6;
    // ================= the square: cobbles, buildings all round, a park edge =================
    TER = N.terrain({ w: 200, d: 200, hills: 2.5, colors: ['#5f8a3a', '#4c7a30', '#7a6a44'], keep: [[-40, 34, -22, 24]], seed: 41 });
    N.mountains({ radius: 110, count: 10, h: 24, arc: [Math.PI * 1.05, Math.PI * 1.95], seed: 6 });
    const cob = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#6a5a4a'; g.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const h = 0.75 + hash(x * 17 + y * 3) * 0.25; g.fillStyle = `rgb(${Math.round(170 * h)},${Math.round(150 * h)},${Math.round(128 * h)})`; g.beginPath(); g.ellipse(x * 16 + 8 + (y % 2) * 8, y * 16 + 8, 7, 6.5, 0, 0, 7); g.fill(); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 22); return t; })();
    K.slab(-40, 34, -0.05, 0.02, -22, 24, K.toon({ color: '#ffffff', map: cob, kind: 'rock', amt: 0.15 }), sc, false);
    N.scatter({ x0: -40, x1: 34, z0: -22, z1: 24, h: () => 0.02, kinds: { pebble: 2200, leaf: 1800, twig: 300, flowerR: 500, flowerW: 400, flowerP: 400 }, avoid: [[-4, 4, -10, -4]], seed: 3 });
    N.scatter({ x0: -60, x1: 60, z0: 24, z1: 60, h: H, kinds: { grass: 9000, grass2: 5000, flower: 600, pebble: 400, fern: 100 }, clump: true, seed: 5 });
    const STAT = K.group();
    const bcol = ['#c0503a', '#e8c88a', '#5a7a9a', '#d8a050', '#8a4a6a', '#a8d0c8', '#c86a3a', '#7a8a5a'];
    const shops = ['FLOWERS', 'BAKERY', null, 'HATS', 'CHEESE', null, 'BOOKS', 'TEA ROOM'];
    for (let k = 0; k < 8; k++) { const b = S.building({ w: 7, d: 7, floors: 2 + (k % 2), color: bcol[k], gable: ['step', 'bell', 'pitched'][k % 3], shop: shops[k], awning: k % 2 ? '#c0392b' : '#2a6a4a', shutters: '#2a3a4a', flowers: true, seed: k + 3 }, STAT); b.position.set(-34 + k * 8.4, 0, -16); }
    for (let k = 0; k < 7; k++) { const b = S.building({ w: 7, d: 7, floors: 2 + ((k + 1) % 2), color: bcol[(k + 3) % 8], gable: ['pitched', 'step', 'bell'][k % 3], shop: ['TOYS', null, 'SWEETS', 'POST', null, 'BAKERY', 'FISH'][k], awning: '#d8a830', shutters: '#2a3a4a', flowers: true, seed: k + 30 }, STAT); b.position.set(-32 + k * 8.4, 0, LANE + 9.5); b.rotation.y = Math.PI; }
    { const th = S.building({ w: 10, d: 8, floors: 3, color: '#e8dcc8', gable: 'bell', shop: 'TOWN HALL', shutters: '#2a3a4a', seed: 70 }, STAT); th.position.set(-36, 0, 0); th.rotation.y = Math.PI / 2; }
    for (const [x, z] of [[10, -9], [-10, -9], [18, -4], [-8, -12], [14, 15], [-16, -3]]) { const t = S.tree({ h: 4.5, seed: Math.abs(x * 3 + z) }, STAT); t.position.set(x, 0, z); }
    for (let x = -30; x <= 26; x += 7) { const l = S.streetLamp(STAT, false); l.position?.set?.(x, 0, LANE - 3.2); }
    for (let x = -28; x <= 26; x += 9) { const b = S.bench(STAT); b.position?.set?.(x, 0, -10.5); }
    // the flower market: stalls along the lane, buckets of flowers, awnings, signs
    const flowerCols = ['#e84a5a', '#f2c230', '#f08ab8', '#ffffff', '#8a4ad8', '#ff8a30'];
    for (let k = 1; k < 7; k++) { const x = -20 + k * 6.2; for (const side of [-1, 1]) { const z = LANE + side * 3.0; const g = K.group(STAT); g.position.set(x + side * 1.2, 0, z); g.rotation.y = side > 0 ? Math.PI : 0;
        K.rbox(2.4, 0.9, 1.0, 0.05, K.mat('wood', '#8a5a34'), 0, 0.45, 0, g); for (const sx of [-1.15, 1.15]) K.cyl(0.05, 0.05, 2.4, K.mat('wood', '#5a3a22'), sx, 0, -0.45, g, 8);
        const aw = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.2), K.toon({ color: '#ffffff', map: (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 32; const gg = c.getContext('2d'); for (let j = 0; j < 8; j++) { gg.fillStyle = j % 2 ? '#f4ead2' : ['#c0392b', '#2a8a5a', '#2a62c8', '#d0508a'][k % 4]; gg.fillRect(j * 16, 0, 16, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })(), kind: 'fabric' }));
        aw.material.side = THREE.DoubleSide; aw.position.set(0, 2.3, 0.1); aw.rotation.x = -0.55; g.add(aw);
        for (let j = 0; j < 5; j++) { K.cyl(0.18, 0.15, 0.3, K.paint('#5a6a7a', { metal: 0.4, rough: 0.4 }), -0.9 + j * 0.45, 0.9, 0.15, g, 12); for (let q = 0; q < 7; q++) K.sphere(0.07, K.paint(flowerCols[(j + k + q) % 6], { rough: 0.6 }), -0.9 + j * 0.45 + (hash(q + j * 7) - 0.5) * 0.25, 1.15 + hash(q * 3 + j) * 0.2, 0.15 + (hash(q * 5 + k) - 0.5) * 0.25, g); }
        const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.36), S.textMat(['TULIPS', 'ROSES', 'DAISIES', 'LILIES', 'POSIES', 'BLOOMS', 'SUNFLOWERS'][(k + (side > 0 ? 3 : 0)) % 7], { bg: '#f4ead2', fg: '#7a2e34', w: 400, h: 90 })); sg.position.set(0, 0.55, 0.51); g.add(sg); } }
    { const sg = S.board('FLOWER|MARKET', 2.4, 1.0, { frame: '#2a6a4a', bg: '#f4ead2', fg: '#2a6a4a' }, STAT); sg.position.set(25, 0, LANE - 3.8); sg.rotation.y = -0.6; }
    // Pemberton's Carriages kiosk with the complaints window (shutter rises on "opened")
    { const g = K.group(STAT); g.position.set(KIOSK[0], 0, KIOSK[1]);
      K.rbox(4.4, 2.8, 2.6, 0.08, K.paint('#2a4a3a', { rough: 0.3 }), 0, 1.4, 0, g); K.rbox(4.8, 0.2, 3.0, 0.06, K.gold({ rough: 0.35 }), 0, 2.9, 0, g); const rf = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.2, 4), K.paint('#7a2e34', { rough: 0.3 })); rf.rotation.y = Math.PI / 4; rf.position.y = 3.6; g.add(rf);
      K.rbox(2.0, 1.0, 0.1, 0.03, K.paint('#1a1410'), -0.6, 1.6, 1.28, g); K.rbox(2.3, 0.1, 0.5, 0.03, K.mat('wood', '#8a5a34'), -0.6, 1.08, 1.45, g);
      const s1 = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.5), S.textMat("PEMBERTON'S CARRIAGES", { bg: '#2a4a3a', fg: '#f2c230', w: 760, h: 100, border: false })); s1.position.set(0, 2.55, 1.32); g.add(s1);
      const s2 = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.32), S.textMat('COMPLAINTS', { bg: '#c0392b', fg: '#fff', w: 360, h: 64, border: false })); s2.position.set(-0.6, 2.22, 1.33); g.add(s2);
      const s3 = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.9), S.textMat('WEDDING|RIDES|$5', { bg: '#f4ead2', fg: '#2a4a3a', w: 220, h: 180 })); s3.position.set(1.4, 1.5, 1.32); g.add(s3);
      K.sphere(0.06, K.gold(), 0.3, 1.2, 1.55, g, 1, 0.7, 1); }
    SHUTTER = K.rbox(2.0, 1.0, 0.06, 0.03, K.paint('#8a8a90', { metal: 0.5, rough: 0.4 }), KIOSK[0] - 0.6, 1.6, KIOSK[1] + 1.36, sc);
    SUGAR = K.group(); { K.cyl(0.14, 0.11, 0.1, K.paint('#f4f0e8'), 0, 0, 0, SUGAR, 16); for (let k = 0; k < 6; k++) K.rbox(0.05, 0.05, 0.05, 0.01, K.paint('#ffffff', { rough: 0.6 }), Math.cos(k) * 0.06, 0.08 + (k % 2) * 0.04, Math.sin(k) * 0.06, SUGAR); }
    SUGAR.position.set(KIOSK[0] + 0.2, 1.15, KIOSK[1] + 1.5);
    // the fountain (tiered stone, a pool of water, a cherub-free spout)
    FOUNT = K.group(STAT); FOUNT.position.set(FT[0], 0, FT[1]); { K.cyl(3.0, 3.1, 0.7, K.mat('rock', '#b8aa98', { detail: 0.4 }), 0, 0, 0, FOUNT, 40); K.cyl(0.5, 0.7, 1.6, K.mat('rock', '#b8aa98'), 0, 0.5, 0, FOUNT, 16); K.cyl(1.3, 1.0, 0.25, K.mat('rock', '#c8baa8'), 0, 2.0, 0, FOUNT, 28); K.cyl(0.25, 0.3, 0.8, K.mat('rock', '#c8baa8'), 0, 2.2, 0, FOUNT, 12); K.sphere(0.35, K.gold(), 0, 3.1, 0, FOUNT); }
    FWATER = N.water({ w: 5.6, d: 5.6, y: 0.62, x: FT[0], z: FT[1], seg: 30, waves: 0.03, color: '#5ab4c8', deep: '#2a6a8a' });
    FDROPS = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 6, 4), K.paint('#bfe6ff', { rough: 0.05 }), 160); FDROPS.frustumCulled = false; sc.add(FDROPS);
    S.bake(STAT);
    K.lamp(KIOSK[0] - 0.6, 1.9, KIOSK[1] + 0.8, { color: '#ffc070', intensity: 6, distance: 7, flicker: 0.04, glowS: 0.6 });
    // petals (fly in the runaway scenes)
    PETALS = new THREE.InstancedMesh(new THREE.CircleGeometry(0.07, 6), new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 0.7 }), 260); PETALS.frustumCulled = false; sc.add(PETALS);
    { const c = new THREE.Color(); for (let k = 0; k < 260; k++) PETALS.setColorAt(k, c.set(flowerCols[k % 6])); }
    // ================= hero prop: the wedding carriage (glossy white + gold, big spoked wheels, lanterns, flowers, cake) =================
    CAR = K.group(); { const wp = K.paint('#f8f4ec', { rough: 0.18 }), gd = K.gold({ rough: 0.25 }), dk = K.paint('#2a2420', { rough: 0.4 });
      K.rbox(2.6, 0.9, 1.6, 0.25, wp, 0.4, 1.4, 0, CAR); K.rbox(2.7, 0.08, 1.7, 0.03, gd, 0.4, 1.86, 0, CAR); K.rbox(2.7, 0.08, 1.7, 0.03, gd, 0.4, 0.96, 0, CAR);
      K.rbox(0.9, 0.12, 1.5, 0.04, K.toon({ color: '#c0392b', kind: 'fabric' }), -0.5, 1.95, 0, CAR); K.rbox(0.12, 0.6, 1.5, 0.04, K.toon({ color: '#c0392b', kind: 'fabric' }), -0.05, 2.2, 0, CAR);   // seat
      K.rbox(0.7, 0.1, 1.2, 0.03, wp, -1.6, 2.05, 0, CAR); for (const z of [-0.5, 0.5]) K.cyl(0.03, 0.03, 0.9, gd, -1.6, 1.2, z, CAR, 8);   // empty driver's bench
      for (const z of [-0.85, 0.85]) { for (const x of [-0.6, 1.5]) { const w = K.group(CAR); w.position.set(x, x < 0 ? 0.55 : 0.75, z); const rad = x < 0 ? 0.55 : 0.75; const t = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.05, 8, 32), dk); w.add(t); const t2 = new THREE.Mesh(new THREE.TorusGeometry(rad - 0.06, 0.025, 6, 32), gd); w.add(t2); for (let k = 0; k < 10; k++) { const sp = K.rbox(0.03, rad * 2, 0.03, 0.01, gd, 0, 0, 0, w); sp.rotation.z = k * Math.PI / 10; } K.sphere(0.08, gd, 0, 0, 0, w); CAR.userData.wheels = (CAR.userData.wheels || []).concat([w]); } }
      for (const z of [-0.85, 0.85]) { K.cyl(0.02, 0.02, 0.6, gd, -0.9, 1.9, z, CAR, 6); K.sphere(0.12, new THREE.MeshBasicMaterial({ color: '#ffe6a8' }), -0.9, 2.55, z, CAR); }
      for (let k = 0; k < 14; k++) K.sphere(0.09, K.paint(['#f08ab8', '#ffffff', '#f2c230'][k % 3], { rough: 0.6 }), -0.8 + k * 0.17, 1.9, 0.86, CAR);
      for (const z of [-0.95, 0.95]) K.cyl(0.03, 0.03, 2.8, K.mat('wood', '#8a5a34'), -2.4, 1.0, z * 0.4, CAR, 6).rotation.z = Math.PI / 2;   // shafts
      const plq = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.3), S.textMat('JUST MARRIED', { bg: '#f8f4ec', fg: '#c0392b', w: 300, h: 64, border: false })); plq.position.set(2.0, 1.4, 0.81); plq.rotation.y = Math.PI / 2 * 0; CAR.add(plq);
      const plq2 = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), S.textMat('JUST MARRIED', { bg: '#f8f4ec', fg: '#c0392b', w: 300, h: 64, border: false })); plq2.position.set(1.72, 1.4, 0); plq2.rotation.y = Math.PI / 2; CAR.add(plq2); }
    CAR.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    // the five-tier cake (each tier its own mesh so they can fly)
    for (let k = 0; k < 5; k++) { const g = K.group(); const r = 0.42 - k * 0.07; K.cyl(r, r, 0.22, K.paint('#fbf6ea', { rough: 0.5 }), 0, 0, 0, g, 28); const rb = K.cyl(r + 0.01, r + 0.01, 0.05, K.paint('#f08ab8', { rough: 0.4 }), 0, 0.05, 0, g, 28); void rb; for (let j = 0; j < 8; j++) K.sphere(0.03, K.paint('#f08ab8'), Math.cos(j * 0.785) * r, 0.22, Math.sin(j * 0.785) * r, g);
      if (k === 4) { K.sphere(0.06, K.paint('#c0392b'), 0, 0.3, 0, g); }
      g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); CAKE.push(g); }
    BALLOON = K.group(); { K.sphere(0.45, K.paint('#e8303a', { rough: 0.15 }), 0, 0, 0, BALLOON, 1, 1.15, 1); const str = K.cyl(0.006, 0.006, 1.6, K.paint('#f4f4f4'), 0, -1.3, 0, BALLOON, 4); void str; }
    MIRROR = K.group(); { const fr = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.04, 8, 24), K.gold()); MIRROR.add(fr); const gl = new THREE.Mesh(new THREE.CircleGeometry(0.3, 24), K.chrome()); gl.position.z = 0.01; MIRROR.add(gl); const arm = K.cyl(0.02, 0.02, 0.6, K.gold(), 0, -0.6, 0, MIRROR, 6); void arm; }
    // x-ray vision fans
    VIS.wide = new THREE.Mesh(new THREE.CircleGeometry(5, 48, Math.PI * 0.6, Math.PI * 1.8), K.holo('#36e2ff')); VIS.wide.rotation.x = -Math.PI / 2; sc.add(VIS.wide);
    VIS.narrow = new THREE.Mesh(new THREE.CircleGeometry(6, 24, -Math.PI * 0.17, Math.PI * 0.34), K.holo('#ffd040')); VIS.narrow.rotation.x = -Math.PI / 2; sc.add(VIS.narrow);
    VIS.blind = new THREE.Mesh(new THREE.CircleGeometry(5, 16, Math.PI * 0.4 - Math.PI, Math.PI * 0.2), new THREE.MeshBasicMaterial({ color: '#c0392b', transparent: true, opacity: 0.45, side: THREE.DoubleSide })); VIS.blind.rotation.x = -Math.PI / 2; sc.add(VIS.blind);
    // ================= cast =================
    DUCH = K.animal('horse', { name: 'duchess', color: '#f4ead2', mane: '#c8a070', scale: 1.25, seed: 2 });
    for (const s of [-1, 1]) { const b = K.rbox(0.03, 0.16, 0.2, 0.02, K.paint('#3a2418', { rough: 0.5 }), 0, 0, 0, DUCH.head); b.position.set(s * 0.17, 0.05, 0.02); const rv = K.sphere(0.025, K.gold(), s * 0.19, 0.05, 0.02, DUCH.head); void rv; BLINK.push(b, rv); }
    DUCH.head.add(MIRROR); MIRROR.position.set(0.25, 0.45, -0.1); MIRROR.rotation.y = Math.PI * 0.85; MIRROR.scale.setScalar(0.8);
    PIGEON = K.animal('pigeon', { name: 'pigeon', scale: 1.6 });
    WOLF = K.animal('dog', { name: 'wolf', color: '#6a6a74', scale: 1.9, seed: 9 });
    NIGEL = K.stick({ jacket: '#2a4a3a', vest: '#f2c230', bowtie: '#c0392b', glasses: true, hairStyle: 'short', hair: '#3a2418', collar: '#ffffff', pants: '#2a2a30', badge: true }, { key: 'nigel' });
    LADY = K.stick({ dress: '#8a4a9a', jacket: '#8a4a9a', hat: 'cowboy', hatColor: '#f08ab8', hairStyle: 'curly', hair: '#c8c0b8', glasses: true, scarf: '#f2c230' }, { key: 'lady' });
    MAYOR = K.stick({ jacket: '#1a1a22', hat: 'tophat', hatColor: '#1a1a22', moustache: '#c8c0b8', vest: '#c0392b', bowtie: '#f2c230', boots: '#f08ab8', build: 'stout', badge: true }, { key: 'mayor' });
    BRIDE = K.stick({ dress: '#fbf6ea', jacket: '#fbf6ea', hairStyle: 'long', hair: '#8a4a24', hat: 'crown', hatColor: '#f2c230', scarf: '#f4f0e8', gloves: '#ffffff' }, { key: 'bride' });
    FLORIST = K.stick({ jacket: '#2a8a5a', apron: '#f4ead2', hat: 'beanie', hatColor: '#f08ab8', hairStyle: 'ponytail', hair: '#c86a2a' }, { key: 'florist' });
    TUBA = K.stick({ jacket: '#c0392b', hat: 'cap', cap: '#1a1a22', moustache: '#3a2418', belt: '#f2c230', pants: '#1a1a22' }, { key: 'tuba' });
    TUBA.userData = {}; { const g = K.group(); const bell = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.6, 20, 1, true), K.gold()); bell.material.side = THREE.DoubleSide; bell.rotation.x = Math.PI; bell.position.y = 0.55; g.add(bell); const coil = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 20), K.gold()); coil.position.y = 0.05; g.add(coil); TUBA.userData.horn = g; }
    XTR = S.extras(8, { seed: 23 }).map((e) => e.r);
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    FWATER.update(f);
    const flash = f < F.EARLIER;
    const xr = f >= F.XR0 && f < F.XR1;
    // ---------- horse + carriage position ----------
    let hx, hz, hyaw = -Math.PI / 2, mode = 'stand', spd = 1, look = 0;
    let runT = -1;
    if (flash) runT = lerp(0.05, 0.42, f / F.EARLIER);
    else if (f >= F.RUN2 && f < F.STOPPED) runT = lerp(0.35, 1.0, sm(F.RUN2, F.STOPPED + 4, f) * 0.5 + clamp((f - F.RUN2) / (F.STOPPED + 4 - F.RUN2), 0, 1) * 0.5);
    else if (f >= F.STOPPED) runT = 1;
    if (runT >= 0 && !(xr)) { [hx, hz] = runP(runT); mode = f >= F.STOPPED ? 'stand' : 'run'; spd = 1.6; }
    else if (f >= F.LAUNCHED - 2 && f < F.C2 - 10) { const t = sm(F.LAUNCHED - 2, F.CORK + 20, f); hx = lerp(PARK[0], PARK[0] - 16, t * t); hz = PARK[1]; mode = t < 1 ? 'run' : 'stand'; spd = 1.8; }
    else { hx = PARK[0]; hz = PARK[1]; }
    if (xr) { hx = 1; hz = -0.5; mode = f >= F.RUNS - 4 && f < F.HIDE - 6 ? 'run' : 'stand'; }
    // looking around (left, right, behind) after the blinkers come off
    if (f >= F.LOOKED - 2 && f < F.LAUNCHED) look = f < F.RIGHT - 2 ? -0.9 : f < F.BEHIND - 2 ? 0.9 : 1.4 * Math.sin((f - F.BEHIND) * 0.2);
    if (f >= F.SAW - 2 && f < F.BOLTED2) look = f < F.TUBA - 2 ? -1.0 : f < F.HERSELF - 2 ? 1.0 : 0.3;
    if (xr && f >= F.ANYTHING && f < F.RUNS - 4) look = 1.3;
    const eyeOpen = (f >= F.BALLOON && f < F.C2) || (f >= F.SAW && f < F.STOPPED + 10) || (xr && f >= F.WOLF - 4 && f < F.HIDE);
    DUCH.set(f, { x: hx, z: hz, y: 0.02, yaw: hyaw, mode, speed: spd, look, expr: f >= F.HEAD ? 'happy' : eyeOpen ? 'shock' : f >= F.SUGAR - 4 && f < F.SNIPPED ? 'happy' : 'neutral' });
    const blinkOn = f < F.SNIPPED + 2 || f >= F.SEWED + 6 || (xr && f >= F.HIDE - 4);
    BLINK.forEach((b) => { b.visible = blinkOn && !flash ? true : flash ? false : blinkOn; });
    MIRROR.visible = (f >= F.MIRROR - 2 && f < F.SEWED + 6 && !xr) || flash; MIRROR.scale.setScalar(0.8 * (flash ? 1 : e3((f - F.MIRROR + 2) / 6)) + 0.0001);
    DUCH.root.updateMatrixWorld(true); const hh = new THREE.Vector3(); DUCH.head.getWorldPosition(hh);
    // carriage behind the horse
    const cx = hx + 3.6, cz = hz; CAR.position.set(cx, 0, cz); CAR.rotation.set(0, 0, mode === 'run' ? 0.02 * Math.sin(f * 0.9) : 0); CAR.visible = !xr;
    (CAR.userData.wheels || []).forEach((w) => { w.rotation.z = -cx * 1.6; });
    // the cake: on the carriage seat; flies at the fountain; the top tier lands on Duchess's head at the very end
    const fly = sm(F.DIDNT - 2, F.DIDNT + 18, f);
    CAKE.forEach((g, k) => { g.visible = !xr; let p = [cx + 0.6, 2.0 + k * 0.22, cz + 0.0];
      if (fly > 0 && k < 4) { p = [lerp(cx + 0.6, FT[0] + 1.0 - k * 0.3, fly), 2.0 + k * 0.22 + 3.0 * Math.sin(Math.PI * fly) * (1 - fly * 0.4) - fly * (1.4 + k * 0.1), lerp(cz, FT[1] - 0.6 + k * 0.35, fly)]; g.rotation.set(fly * (2 + k), 0, fly * (3 - k)); }
      else g.rotation.set(0, f * 0.0, 0);
      if (k === 4) { const t = sm(F.DIDNT - 2, TOTAL - 2, f); if (t > 0) { const up = 6.5 * Math.sin(Math.PI * t); p = [lerp(cx + 0.6, hh.x, t), lerp(2.88, hh.y + 0.32, t) + up, lerp(cz, hh.z, t)]; g.rotation.set(t * 9, t * 4, 0); if (f >= TOTAL - 2) g.rotation.set(0, 0, 0.15); } }
      g.position.set(...p); });
    // balloon floats behind her
    const bt = sm(F.BALLOON - 10, F.CORK + 30, f); BALLOON.visible = f >= F.BALLOON - 10 && f < F.C2; BALLOON.position.set(PARK[0] + 4.5 - bt * 1.5, 1.8 + bt * 2.5 + 0.1 * Math.sin(f * 0.1), PARK[1] - 1.5 + bt * 1.2);
    // ---------- people ----------
    // Nigel in the complaints window (later at the fountain with a needle and thread)
    let np = { x: KIOSK[0] - 0.6, z: KIOSK[1] + 1.95, yaw: 0 };
    if (f >= F.SNIPPED - 20 && f < F.FIXED1 + 20) np = { x: PARK[0] - 1.3, z: PARK[1] + 1.1, yaw: -2.4 };
    if (f >= F.BOLTED - 14 && f < F.FIXED2 + 16) np = { x: PARK[0] - 1.3, z: PARK[1] + 1.1, yaw: -2.4 };
    if (f >= F.STOPPED) np = { x: FT[0] + 5.6, z: FT[1] + 1.4, yaw: -2.0 };
    const nk = [[0, 'idle', { expr: 'smile' }], [F.OPENED - 3, 'wave', { expr: 'grin' }], [F.SIGHTS, 'shock', { expr: 'shock' }], [F.DUCHESS, 'point', { expr: 'smile' }],
      [F.SNIPPED - 3, 'reach', { expr: 'grin', R: [0.6, -0.4, 'file', true] }], [F.FIXED1 - 3, 'cheer', { expr: 'proud', talk: true }], [F.LAUNCHED, 'shock', { expr: 'shock' }], [F.CORK + 10, 'facepalm', { expr: 'pained' }],
      [F.C2, 'idle', { expr: 'nervous', sweat: true }], [F.BOLTED - 3, 'hammer', { expr: 'grin', R: [0.4, 0.4, 'hammer'] }], [F.FIXED2 - 3, 'cheer', { expr: 'proud', talk: true }], [F.HERSELF, 'scared', { expr: 'scared' }],
      [F.STOPPED, 'shock', { expr: 'shock' }], [F.SEWED - 3, 'reach', { expr: 'deadpan', R: [0.5, -0.3, 'open', true] }], [F.FIXED3 - 2, 'hips', { expr: 'deadpan', talk: true }], [F.HEAD, 'shrug', { expr: 'smile' }]];
    NIGEL.set(T.act(f, nk, { seed: 3, blink: blink(3) }), { ...np, visible: !flash && !xr });
    SHUTTER.position.y = 1.6 + 1.0 * sm(F.OPENED - 4, F.WINDOW + 4, f) * (flash ? 0 : 1);
    // complainer one: the lady in the pink hat
    LADY.set(T.act(f, [[0, 'hips', { expr: 'stern' }], [F.C1 - 3, 'point', { expr: 'angry', talk: true }], [F.SIGHTS + 10, 'cross', { expr: 'stern' }], [F.SNIPPED, 'clap', { expr: 'smile' }], [F.LAUNCHED, 'scared', { expr: 'shock' }]], { seed: 5, blink: blink(5) }),
      { x: KIOSK[0] + 1.4, z: KIOSK[1] + 2.8, yaw: Math.PI - 0.4, visible: f >= F.EARLIER && f < F.C2 + 20 });
    // the mayor: complaint two at the window; in the flash-forward, running behind in pink slippers
    let mp = { x: KIOSK[0] - 0.4, z: KIOSK[1] + 2.9, yaw: Math.PI }; let mrun = false;
    if (flash) { const [rx, rz] = runP(runT); mp = { x: rx + 9 + 1.2 * Math.sin(f * 0.1), z: rz + 0.6, yaw: -Math.PI / 2 }; mrun = true; }
    if (f >= F.RUN2 && f < F.STOPPED + 30) { const [rx, rz] = runP(runT); mp = { x: rx + 10, z: rz + 0.5, yaw: -Math.PI / 2 }; mrun = f < F.STOPPED; }
    const mk = [[0, 'run', { expr: 'scared', sweat: true }], [F.EARLIER, 'idle', { expr: 'stern' }], [F.C2 - 3, 'point', { expr: 'angry', talk: true }], [F.JUMPY + 10, 'cross', { expr: 'stern' }], [F.RUN2, 'run', { expr: 'scared', sweat: true }], [F.STOPPED + 4, 'facepalm', { expr: 'pained' }]];
    const mA = T.act(f, mk, { seed: 7, blink: blink(7) }); if (mrun) { mA.opts.mode = 'run'; mA.opts.phase = (f / 30 * 2.4) % 1; }
    MAYOR.set(mA, { ...mp, visible: flash || (f >= F.C2 - 40 && f < F.SAW) || (f >= F.RUN2 && f < F.XR0) || (f >= F.XR1) });
    // the bride on the carriage seat
    const bA = T.act(f, [[0, 'scared', { expr: 'scared', sweat: true }], [F.EARLIER, 'sit', { expr: 'smile' }], [F.RUN2, 'scared', { expr: 'scared', sweat: true }], [F.TULIPS, 'shock', { expr: 'shock' }], [F.STOPPED, 'facepalm', { expr: 'pained' }], [F.HEAD, 'laugh', { expr: 'laugh' }]], { seed: 9, blink: blink(9) });
    bA.opts.mode = 'sit'; BRIDE.set(bA, { x: cx - 0.45, z: cz - 0.1, y: 1.0, yaw: -Math.PI / 2, seat: 0.95, visible: !xr && (flash || f >= F.FIXED2) });
    // florist: flies past the bride (bounces off the awning)
    const ft = sm(F.FLORIST - 6, F.FLEW + 16, f);
    FLORIST.set(T.act(f, [[0, 'carry', { expr: 'smile', item: 'box' }], [F.FLORIST - 6, 'fall', { expr: 'shock' }], [F.FLEW + 16, 'shrug', { expr: 'dazed' }]], { seed: 11, blink: blink(11) }),
      { x: lerp(-6, -9.5, ft), z: LANE + lerp(2.0, -0.8, ft), y: 2.4 * Math.sin(Math.PI * ft), yaw: Math.PI / 2, visible: (f >= F.RUN2 && f < F.XR0) || flash });
    // tuba player behind the horse
    TUBA.set(T.act(f, [[0, 'hold', { expr: 'smile', R: [0.4, -0.2, 'open'] }]], { seed: 13, blink: blink(13) }), { x: PARK[0] + 4.0, z: PARK[1] + 2.2, yaw: -2.2, visible: f >= F.SAW - 10 && f < F.BOLTED2 });
    TUBA.root.updateMatrixWorld(true); { const th = new THREE.Vector3(); TUBA.head.getWorldPosition(th); TUBA.userData.horn.position.set(th.x + 0.25, th.y - 0.55 + 0.04 * Math.sin(f * 0.6), th.z + 0.1); TUBA.userData.horn.visible = TUBA.root.visible; }
    // pigeon behind her (and in the x-ray it turns into an imagined wolf)
    PIGEON.set(f, { x: PARK[0] + 5.5, z: PARK[1] + 2.2, y: 0.02, yaw: -1.2, mode: f % 40 < 20 ? 'eat' : 'stand', flap: false });
    PIGEON.root.visible = (f >= F.PIGEON - 12 && f < F.BOLTED2) || (xr && f < F.WOLF - 2);
    if (xr) PIGEON.set(f, { x: 1 + 3.0, z: -0.3, y: 0.02, yaw: -1.2, mode: 'eat' });
    WOLF.set(f, { x: 1 + 3.4, z: -0.5, y: 0.02, yaw: -Math.PI / 2, mode: 'stand', expr: 'angry' }); WOLF.root.visible = xr && f >= F.WOLF - 2 && f < F.RUNS;
    // townsfolk around the square
    const spots = [[-3, -3], [8, -6], [12, 2], [-10, 1], [-14, LANE - 5], [20, LANE - 5], [-20, LANE + 5], [6, LANE + 5]];
    XTR.forEach((r, k) => { const [x, z] = spots[k]; const A2 = T.act(f + k * 11, [[0, ['phone', 'read', 'idle', 'lookAround', 'clap', 'eat', 'wave', 'cross'][k], { expr: 'smile' }], [F.LAUNCHED, ['shock', 'scared', 'shock', 'point', 'laugh', 'shock', 'scared', 'point'][k], { expr: 'shock' }], [F.C2, ['phone', 'read', 'idle', 'lookAround', 'clap', 'eat', 'wave', 'cross'][k], { expr: 'smile' }], [F.RUN2, ['shock', 'scared', 'panic', 'point', 'laugh', 'shock', 'scared', 'point'][k], { expr: 'shock' }]], { seed: 40 + k, blink: blink(40 + k) });
      r.set(A2, { x, z, yaw: (hash(k) - 0.5) * 2, visible: !xr }); });
    // petals flying in the runaway scenes
    let npet = 0; const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = new THREE.Euler(), pv = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    if (runT >= 0 && runT < 1 && !xr) for (let k = 0; k < 260; k++) { const life = 50, b0 = Math.floor(f / life) * life - (k % 5) * 10; const a = (f - b0 - hash(k) * 10) / 30; if (a < 0) continue; const src = runP(clamp(runT - 0.02 - hash(k + 1) * 0.1, 0, 1));
      pv.set(src[0] + (hash(k + 2) - 0.5) * 3 + a * 2, 0.4 + hash(k + 3) * 2.5 + a * 1.5 - a * a * 1.8, src[1] + (hash(k + 4) - 0.5) * 4); if (pv.y < 0.03) continue; eu.set(f * 0.2 + k, k, f * 0.1); q.setFromEuler(eu); m4.compose(pv, q, one); PETALS.setMatrixAt(npet++, m4); }
    PETALS.count = npet; PETALS.instanceMatrix.needsUpdate = true; if (PETALS.instanceColor) PETALS.instanceColor.needsUpdate = true;
    // fountain spray (always) + the splash when the carriage hits
    let nd = 0; for (let k = 0; k < 160; k++) { const a = ((f * 0.03 + hash(k)) % 1), ang = hash(k * 3) * 6.28, v = 1.4 + hash(k * 7) * 0.6; const big = f >= F.STOPPED && f < F.STOPPED + 50 && k < 100;
      const t = big ? (f - F.STOPPED) / 30 : a * 1.1, vy = big ? 6 + hash(k) * 3 : 3.2, vr = big ? 2 + hash(k + 5) * 2 : v; const y = (big ? 0.8 : 3.1) + vy * t - 4.9 * t * t; if (y < 0.6) continue;
      pv.set(FT[0] + Math.cos(ang) * vr * t + (big ? 3 : 0), y, FT[1] + Math.sin(ang) * vr * t); m4.compose(pv, q.identity(), one); FDROPS.setMatrixAt(nd++, m4); }
    FDROPS.count = nd; FDROPS.instanceMatrix.needsUpdate = true;
    // x-ray vision fans around Duchess's head
    const vw = xr && f >= F.EYES - 4 && f < F.HIDE - 2, vn = xr && f >= F.HIDE - 2;
    VIS.wide.visible = vw; VIS.blind.visible = vw; VIS.narrow.visible = vn;
    for (const m of [VIS.wide, VIS.narrow, VIS.blind]) { m.position.set(hh.x, 0.06, hh.z); m.rotation.z = Math.PI; }
    VIS.wide.scale.setScalar(e3((f - F.EYES + 4) / 14) + 0.001); VIS.narrow.scale.setScalar(e3((f - F.HIDE + 2) / 10) + 0.001);
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const L = LINES, s0 = (i) => L[i][0] - 4;
    const rig = [[hx - 1.6, 0, hz - 1], [cx + 1.8, 2.9, cz + 1]];
    const B = (x, z, h = 1.9) => [[x, 0, z], [x, h, z]];
    if (sh(0, 52)) {                // 1. hook: the runaway carriage galloping at us through the market, petals flying (low, tracking ahead)
      cam = { pos: [hx - 7.5, 1.4, hz + 2.4], look: [hx + 1.2, 1.5, hz], fov: 48, mb: 0.3 }; dof = { focus: 7, cinf: 4 };
    } else if (sh(52, s0(1))) {     // 2. nobody steering: alongside, the empty driver's bench (tracking side)
      cam = K.fit(rig, { yaw: lerp(70, 80, u), pitch: 32, fov: 44, margin: 1.05, maxDist: 10 }); cam.mb = 0.5; dof = { focus: 7, cinf: 4 };
    } else if (sh(s0(1), F.MAYOR - 4)) { // 3. five tiers of cake, one bride (close on the bride and the wobbling cake)
      cam = K.fit([[cx - 0.6, 1.4, cz], [cx + 1.0, 3.3, cz]], { yaw: lerp(60, 50, u), pitch: 26, fov: 40, margin: 1.3, maxDist: 5 }); cam.mb = 1; dof = { focus: 4, cinf: 8 };
    } else if (sh(F.MAYOR - 4, s0(2))) { // 4. ...and the mayor chasing it in his slippers (behind the carriage, low)
      cam = K.fit([[mp.x - 1, 0, mp.z], [mp.x + 1, 2.4, mp.z], [cx + 1.8, 2.5, cz]], { yaw: lerp(20, 30, u), pitch: 24, fov: 44 * K.punch(f, F.SLIPPERS, 0.1, 6), margin: 1.15, maxDist: 9 }); cam.mb = 0.5; dof = { focus: 6, cinf: 5 };
    } else if (sh(s0(2), F.WINDOW + 10)) { // 5. ten minutes earlier: mist; Nigel opens the complaints window (kiosk wide)
      cam = K.fit([[KIOSK[0] - 2.4, 0, KIOSK[1]], [KIOSK[0] + 2.4, 4, KIOSK[1]], [PARK[0], 0, PARK[1]]], { yaw: lerp(100, 92, u), pitch: 8, fov: 44, margin: 1.15, maxDist: 12 }); dof = { focus: 9, cinf: 4 };
    } else if (sh(F.WINDOW + 10, s0(3))) { // 6. Pemberton's Carriages (Nigel smiling in the window, medium)
      cam = K.fit([[np.x, 0.8, np.z], [np.x, 2.6, np.z]], { yaw: lerp(84, 78, u), pitch: 4, fov: 38 * K.push(u, 0.07), margin: 1.5, maxDist: 5 }); dof = { focus: 3.5, cinf: 9 };
    } else if (sh(s0(3), s0(4))) { // 7. complaint one: the lady in the pink hat points at the horse
      cam = K.fit([...B(KIOSK[0] + 1.4, KIOSK[1] + 2.8), [np.x, 2.2, np.z], [KIOSK[0] - 2, 3, KIOSK[1] + 1]], { yaw: lerp(66, 74, u), pitch: 8, fov: 42, margin: 1.1, maxDist: 9 }); dof = { focus: 6, cinf: 5 };
    } else if (sh(s0(4), F.SUGAR - 4)) { // 8. blinkers: little leather walls beside her eyes (close on Duchess's head, slow push)
      cam = { pos: [hh.x - 1.6, hh.y + 0.1, hh.z + 1.3], look: [hh.x, hh.y - 0.05, hh.z], fov: 38 * K.push(u, 0.1) }; dof = { focus: 2.1, cinf: 12 };
    } else if (sh(F.SUGAR - 4, s0(5))) { // 9. she only wants a sugar cube (insert on the sugar bowl, then her hopeful face)
      cam = { pos: [KIOSK[0] + 0.9, 1.5, KIOSK[1] + 2.4], look: [KIOSK[0] + 0.2, 1.15, KIOSK[1] + 1.5], fov: 40 }; dof = { focus: 1.1, cinf: 16 };
    } else if (sh(s0(5), F.LOOKED - 4)) { // 10. Nigel snips them off: "Fixed it!" (full shot, Nigel + horse)
      cam = K.fit([...B(np.x, np.z), [hx - 1.6, 0, hz], [hx + 0.8, 2.3, hz]], { yaw: lerp(-128, -138, u), pitch: 6, fov: 40, margin: 1.2, maxDist: 7 }); dof = { focus: 5, cinf: 6 };
    } else if (sh(F.LOOKED - 4, s0(6))) { // 11. left, right, then behind her (front close on her head turning)
      cam = { pos: [hh.x - 2.6, hh.y + 0.2, hh.z + 0.4], look: [hh.x, hh.y - 0.1, hh.z], fov: 40 * K.punch(f, F.BEHIND, 0.1, 6) }; dof = { focus: 2.6, cinf: 10 };
    } else if (sh(s0(6), F.LAUNCHED - 3)) { // 12. a red balloon floated by (over her shoulder: the balloon drifting behind)
      cam = { pos: [hx - 2.2, 2.4, hz - 1.6], look: [BALLOON.position.x, BALLOON.position.y - 0.4, BALLOON.position.z], fov: 46 }; dof = { focus: 6, cinf: 6 };
    } else if (sh(F.LAUNCHED - 3, s0(7))) { // 13. she launched like a champagne cork (wide, shake, the carriage rockets off)
      cam = ofs(K.fit([[PARK[0] - 17, 0, PARK[1]], [PARK[0] + 5, 3, PARK[1]]], { yaw: lerp(92, 98, u), pitch: 22, fov: 46, margin: 1.05, maxDist: 16 }), [...K.shake(f, F.LAUNCHED, 0.06, 7), 0]); cam.mb = 1; dof = { focus: 12, cinf: 3 };
    } else if (sh(s0(7), s0(8))) { // 14. complaint two: the mayor at the window, "Your horse is too jumpy!"
      cam = K.fit([...B(mp.x, mp.z, 2.4), [np.x, 2.2, np.z]], { yaw: lerp(130, 122, u), pitch: 6, fov: 40, margin: 1.25, maxDist: 6 }); dof = { focus: 4, cinf: 7 };
    } else if (sh(s0(8), F.FIXED2 - 4)) { // 15. Nigel bolts on a big mirror (full shot at the horse's head)
      cam = K.fit([...B(np.x, np.z), [hh.x, hh.y + 0.8, hh.z], [hx - 1.6, 0, hz]], { yaw: lerp(-124, -134, u), pitch: 6, fov: 40, margin: 1.25, maxDist: 6 }); dof = { focus: 4, cinf: 7 };
    } else if (sh(F.FIXED2 - 4, s0(9))) { // 16. "Fixed it!" (Nigel thumbs up, close)
      cam = K.fit([[np.x, 0.8, np.z], [np.x, 2.3, np.z]], { yaw: lerp(-136, -130, u), pitch: 4, fov: 36, margin: 1.5, maxDist: 4 }); dof = { focus: 3, cinf: 10 };
    } else if (sh(s0(9), F.TUBA - 4)) { // 17. she saw a pigeon (mirror POV: the pigeon behind)
      cam = { pos: [hh.x + 0.6, hh.y + 1.3, hh.z + 1.4], look: [PARK[0] + 5.5, 0.3, PARK[1] + 2.2], fov: 46 }; dof = { focus: 5, cinf: 6 };
    } else if (sh(F.TUBA - 4, F.HERSELF - 4)) { // 18. a tuba player (whip to the tuba oompah-ing behind her)
      cam = { pos: [hx - lerp(2.4, 1.8, u), 2.3, hz + 5.5], look: [PARK[0] + 3.0, 1.2, PARK[1] + 1.4], fov: 50, mb: 0.6 }; dof = { focus: 5, cinf: 6 };
    } else if (sh(F.HERSELF - 4, s0(10))) { // 19. and herself (close: Duchess face to face with her mirror)
      cam = { pos: [hh.x - 1.0, hh.y + 0.5, hh.z + 1.0], look: [hh.x + 0.1, hh.y + 0.25, hh.z], fov: 38 * K.punch(f, F.HERSELF, 0.12, 6) }; dof = { focus: 1.5, cinf: 14 };
    } else if (sh(s0(10), F.TULIPS - 4)) { // 20. she bolted through the flower market (low tracking ahead, petals)
      cam = K.fit(rig, { yaw: lerp(100, 110, u), pitch: 30, fov: 44, margin: 1.05, maxDist: 9 }); cam.mb = 0.5; dof = { focus: 8, cinf: 4 };
    } else if (sh(F.TULIPS - 4, s0(11))) { // 21. tulips, roses and one florist flew past the bride (side tracking, florist flies)
      cam = K.fit([...rig, [lerp(-6, -9.5, ft), 2.6, LANE + 1]], { yaw: lerp(64, 72, u), pitch: 30, fov: 44, margin: 1.05, maxDist: 9 }); cam.mb = 1; dof = { focus: 8, cinf: 4 };
    } else if (sh(s0(11), s0(12))) { // 22. straight toward the town fountain (behind the carriage, the fountain ahead)
      cam = { pos: [cx + 6, 2.6, cz + 1.2], look: [FT[0], 1.6, FT[1]], fov: 44, mb: 1 }; dof = { focus: 10, cinf: 3 };
    } else if (sh(s0(12), F.EYES - 4)) { // 23. so why don't carriage horses do this every day? (mist; calm: Duchess alone, top-down orbit)
      cam = { pos: [hx + lerp(4, 3, u), 6.5, hz + lerp(5, 4, u)], look: [hx, 1.0, hz], fov: 44 }; dof = { focus: 8, cinf: 3 };
    } else if (sh(F.EYES - 4, s0(14))) { // 24. x-ray: eyes on the sides; she sees almost all the way around (top-down, the blue fan grows)
      cam = { pos: [hx + 0.5, lerp(9, 11, u), hz + 3.5], look: [hx, 0.5, hz], fov: 46 }; dof = { focus: 10, cinf: 2 };
    } else if (sh(s0(14), F.RUNS - 4)) { // 25. anything behind might be a wolf (the pigeon becomes a wolf)
      cam = K.fit([[hx - 1.5, 0, hz], [hx + 1.6, 2.2, hz], [1 + 3.4, 1.4, -0.5]], { yaw: lerp(-60, -54, u), pitch: 8, fov: 42 * K.punch(f, F.WOLF, 0.1, 6), margin: 1.2, maxDist: 7 }); dof = { focus: 5, cinf: 6 };
    } else if (sh(F.RUNS - 4, s0(15))) { // 26. she runs first, and thinks later (wide, a quick dash)
      cam = K.fit([[hx - 2, 0, hz], [hx + 2, 2.2, hz]], { yaw: lerp(100, 110, u), pitch: 10, fov: 44, margin: 1.4, maxDist: 8 }); dof = { focus: 6, cinf: 5 };
    } else if (sh(s0(15), F.XR1)) { // 27. blinkers hide the scary stuff: only the road ahead (top-down, the gold fan)
      cam = { pos: [hx - 1.5, lerp(10, 9, u), hz + 3.0], look: [hx - 1.5, 0.5, hz], fov: 46 }; dof = { focus: 10, cinf: 2 };
    } else if (sh(F.XR1, F.DIDNT - 4)) { // 28. the carriage stopped at the fountain (hard cut, impact, splash)
      cam = ofs(K.fit([[FT[0] - 3, 0, FT[1]], [cx + 2, 3, cz]], { yaw: lerp(60, 66, u), pitch: 28, fov: 44 * K.punch(f, F.STOPPED + 2, 0.12, 6), margin: 1.1, maxDist: 8 }), [...K.shake(f, F.STOPPED + 2, 0.07, 7), 0]); dof = { focus: 8, cinf: 4 };
    } else if (sh(F.DIDNT - 4, s0(17))) { // 29. the cake didn't (follow the flying tiers into the fountain)
      cam = K.fit([[FT[0] - 3, 0, FT[1]], [FT[0] + 3, 5, FT[1]], [cx + 1, 2, cz]], { yaw: lerp(80, 90, u), pitch: 26, fov: 46, margin: 1.1, maxDist: 8 }); dof = { focus: 9, cinf: 3 };
    } else if (sh(s0(17), s0(18))) { // 30. Nigel sews the blinkers back: "Fixed it." (medium, deadpan)
      cam = K.fit([...B(np.x, np.z), [hh.x, hh.y + 0.3, hh.z], [hx - 1.6, 0, hz]], { yaw: lerp(-150, -140, u), pitch: 6, fov: 40, margin: 1.2, maxDist: 6 }); dof = { focus: 4, cinf: 7 };
    } else {                         // 31. Duchess gets her sugar: the top tier lands on her head (ends on the hit)
      cam = ofs({ pos: [hh.x - lerp(2.6, 2.2, u), hh.y + 0.5, hh.z - lerp(2.6, 2.2, u)], look: [hh.x, hh.y + lerp(0.6, 0.3, sm(TOTAL - 20, TOTAL - 4, f)), hh.z], fov: 44 * K.punch(f, TOTAL - 2, 0.12, 4) }, [...K.shake(f, TOTAL - 2, 0.05, 7), 0]); dof = { focus: 4, cinf: 7 };
    }
    // ---------- effects ----------
    if (mode === 'run' && !xr) for (const off of [0, 3.6]) K.steam(f, () => [hx + off + 0.5, 0.2, hz], { rate: 6, size: 0.7, rise: 0.3, drift: [1.5, 0], color: '#d8c8b0', seed: 3 + off });
    if (f >= F.STOPPED + 2 && f < F.STOPPED + 22) K.puff(f, F.STOPPED + 2, FT[0] + 3, FT[1], 14, 0.6, '#e8f6ff');
    if (f >= TOTAL - 4) K.puff(f, TOTAL - 4, hh.x, hh.z, 6, 0.3, '#fbf6ea');
    K.mist(f, F.EARLIER - 2, 12); K.mist(f, F.XR0 - 2, 10); K.mist(f, F.XR1 - 2, 8);
    // ---------- graphics ----------
    K.badge(f, F.FIVE, '5-TIER CAKE', { sx: 0.42, sy: 0.18 }, { icon: 'warn', f1: s0(2) });
    K.badge(f, F.TEN, '10 MINUTES EARLIER', { sx: 0.45, sy: 0.18 }, { icon: 'clock', f1: F.WINDOW + 10 });
    K.badge(f, F.C1, 'COMPLAINT #1', { sx: 0.42, sy: 0.16 }, { icon: 'warn', f1: s0(4) });
    K.badge(f, F.FIXED1, 'FIXED ✓', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'check', f1: F.LOOKED + 10 });
    K.badge(f, F.C2, 'COMPLAINT #2', { sx: 0.42, sy: 0.16 }, { icon: 'warn', f1: s0(8) });
    K.badge(f, F.FIXED2, 'FIXED ✓', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'check', f1: s0(9) });
    K.badge(f, F.AROUND, 'SEES ~350°', { sx: 0.42, sy: 0.16 }, { icon: 'check', f1: s0(14) });
    K.badge(f, F.WOLF, 'PIGEON = WOLF?!', { sx: 0.42, sy: 0.16 }, { icon: 'warn', f1: s0(15) });
    K.badge(f, F.AHEAD, 'ONLY THE ROAD AHEAD', { sx: 0.45, sy: 0.16 }, { style: 'stamp', icon: 'check', f1: F.XR1 });
    K.emote(f, F.SUGAR, 'heart', () => [hh.x, hh.y + 0.7, hh.z], { dur: 30 });
    K.emote(f, F.BEHIND + 4, 'q', () => [hh.x, hh.y + 0.7, hh.z], { dur: 22 });
    K.emote(f, F.BALLOON + 6, 'bang', () => [hh.x, hh.y + 0.7, hh.z], { dur: 22 });
    K.emote(f, F.HERSELF, 'qbang', () => [hh.x, hh.y + 0.8, hh.z], { dur: 26 });
    K.emote(f, F.THINKS, 'bulb', () => [hh.x, hh.y + 0.8, hh.z], { dur: 26 });
    K.emote(f, F.HEAD + 4, 'stars', () => [hh.x, hh.y + 1.1, hh.z], { dur: 40 });
    // ---------- light: sunny late afternoon in the square; the x-ray is a cool, calm dusk ----------
    const Lg = xr ? K.light('golden', { az: 90, el: 20, exposure: 0.95, sat: 0.85, ink: 0.5, sun: '#ffb880', skyHor: '#ffb8a0' })
      : K.light('golden', { az: 80, el: 32, exposure: 1.05, sat: 0.9, ink: 0.5 });
    return { light: Lg, cam, dof, actors: [], fx: [] };
  },
};
