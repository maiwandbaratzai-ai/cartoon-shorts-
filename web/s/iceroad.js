// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "The Girl Who Drove Slower Than a Duck" — invented story, engine 10: The Weird Choice That Was Right (SCRIPTS.md §000).
// Junie crawls forty tons of Christmas presents across a frozen lake so slowly a duck overtakes her ("Move it, Grandma!").
// Turbo Tony roars past at sixty, three trips by lunch. The ice behind Tony starts to breathe: a puck hops, Junie's cocoa
// doesn't ripple. "The lake loves Tony." A hump of water chases him, groaning like a whale (x-ray: a fast truck shoves a wave
// under the ice; too fast and it grows). On the busiest day Tony hits the shore flat out: the wave bursts up like a fountain,
// his truck sinks like a dunked cookie. Grandma Junie crawls ashore, presents dry; the fountain finally gives Biscuit wind.
import { TOTAL, LINES, wf } from './iceroad_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let DOME, THREE, TER, F = {}, ICE, ICEB, TJ, TT, JUNIE, TONY, MARGE, BISC, DUCK, XTR = [], PUCK, CUP, XR = {}, DROPS, HOLE, CHUNKS = [], LJ, LT, SIGN;
const H = (x, z) => (TER ? TER.h(x, z) : 0);
const ZJ = 2.2, ZT = -2.4;          // Junie's lane (+z), Tony's lane (-z)
const SHORE = -40;                   // the town beach (trucks drive toward -x)
const BURST = [-35.5, ZT];           // where the wave bursts up
const MP = [19, 7.5];                 // Marge's checkpoint
const PK = [18, ZT - 2.6];           // the puck
const CP = [12.5, ZJ + 2.4];          // Junie's cocoa (on a fishing hut's bench)

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { DROVE: W(0, 'drove'), SLOWLY: W(0, 'slowly'), DUCK: W(0, 'duck'), OVERTOOK: W(0, 'overtook'),
      FORTY: W(1, 'forty'), PRESENTS: W(1, 'presents'), TWELVE: W(1, 'twelve'),
      MOVE: W(2, 'move'), GRANDMA: W(2, 'grandma'), ROARED: W(2, 'roared'), MARGE: W(2, 'marge'), DIDNT: W(2, 'didnt'),
      TONY: W(3, 'turbo'), SIXTY: W(3, 'sixty'), THREE: W(3, 'three'), LUNCH: W(3, 'lunch'),
      TOWN: W(4, 'town'), CALLED: W(4, 'called'), GRANDMA2: W(4, 'grandma'), BISCUIT: W(4, 'biscuit'), WIND: W(4, 'wind'), EARS: W(4, 'ears'),
      WEIRD: W(5, 'weird'), BEHIND: W(5, 'behind'), BREATHE: W(5, 'breathe'),
      PUCK: W(6, 'puck'), HOPPED: W(6, 'hopped'), UNDER: W(6, 'under'), COCOA: W(6, 'cocoa'), RIPPLE: W(6, 'ripple'),
      LOVES: W(7, 'lake'), SAIDM: W(7, 'said'), WHAT: W(8, 'what'), HUMP: W(8, 'hump'), GROANING: W(8, 'groaning'), WHALE: W(8, 'whale'),
      FAST: W(9, 'fast'), SHOVES: W(9, 'shoves'), WAVE: W(9, 'wave'), TOO: W(9, 'too'), GROWS: W(9, 'grows'),
      BUSIEST: W(10, 'busiest'), HIT: W(10, 'hit'), SHORE: W(10, 'shore'), FLAT: W(10, 'flat'),
      WAVE2: W(11, 'wave'), BEACH: W(11, 'beach'), BURST: W(11, 'burst'), FOUNTAIN: W(11, 'fountain'),
      SANK: W(12, 'sank'), HOLE: W(12, 'hole'), COOKIE: W(12, 'cookie'), MILK: W(12, 'milk'),
      CRAWLED: W(13, 'crawled'), DRY: W(13, 'dry'), BLASTED: W(14, 'blasted'), EARS2: W(14, 'ears'), FINALLY: W(14, 'finally'), WIND2: W(14, 'wind') };
    F.CLIMAX0 = LINES[10][0] - 8;
    // ================= snowy shores, mountains, pines =================
    TER = N.terrain({ w: 240, d: 220, hills: 4, colors: ['#d4dce8', '#c4cedc', '#9aa6b8'], keep: [[-41, 51, -32, 28]], seed: 21, y: -3 });
    N.mountains({ radius: 120, count: 12, h: 26, arc: [0, Math.PI * 2], seed: 9 });
    N.scatter({ x0: -95, x1: -40, z0: -40, z1: 40, h: H, kinds: { dry: 2500, twig: 500, stone: 160, pebble: 900 }, seed: 5 });
    N.scatter({ x0: 50, x1: 90, z0: -40, z1: 40, h: H, kinds: { dry: 1600, twig: 300, stone: 100, pebble: 500 }, seed: 6 });
    N.scatter({ x0: -40, x1: 50, z0: 26, z1: 60, h: H, kinds: { dry: 2500, twig: 400, stone: 120, pebble: 700 }, seed: 7 });
    N.scatter({ x0: -40, x1: 50, z0: -70, z1: -30, h: H, kinds: { dry: 2000, twig: 300, stone: 100, pebble: 600 }, seed: 8 });
    const STAT = K.group();
    const pine = (x, z, s) => { const y = H(x, z); K.cyl(0.18 * s, 0.25 * s, 1.2 * s, K.mat('wood', '#4a3222'), x, y, z, STAT, 8);
      for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry((1.7 - k * 0.35) * s, 1.6 * s, 9), K.mat('grime', ['#1e4a34', '#245a3a', '#1a4030'][k % 3])); c.position.set(x, y + (1.3 + k * 0.85) * s, z); STAT.add(c);
        const sn = new THREE.Mesh(new THREE.ConeGeometry((1.2 - k * 0.27) * s, 0.55 * s, 9), K.mat('plaster', '#f4f8fc')); sn.position.set(x, y + (1.75 + k * 0.85) * s, z); STAT.add(sn); } };
    for (let k = 0; k < 70; k++) { const side = k % 4; let x, z; if (side === 0) { x = -44 - hash(k) * 40; z = -40 + hash(k + 1) * 80; } else if (side === 1) { x = 52 + hash(k) * 35; z = -40 + hash(k + 1) * 80; } else if (side === 2) { x = -40 + hash(k) * 90; z = 30 + hash(k + 1) * 30; } else { x = -40 + hash(k) * 90; z = -34 - hash(k + 1) * 30; }
      if (x < -44 && x > -64 && Math.abs(z) < 16) continue; pine(x, z, 0.9 + hash(k + 2) * 0.8); }
    for (let i = 0; i < 16; i++) { const x = -42 - (i * 7 % 30), z = -30 + (i * 13 % 60); N.rock({ x, y: H(x, z), z, size: 0.5 + (i % 3) * 0.4, seed: i, color: '#8a8a90', moss: false }); }
    // the town on the far shore (warm windows), a jetty, a sign
    for (let k = 0; k < 7; k++) { const b = S.building({ w: 5 + (k % 3), d: 6, floors: 1 + (k % 2), color: ['#c0503a', '#e8c88a', '#5a7a9a', '#d8a050', '#8a4a6a', '#a8d0c8', '#c86a3a'][k], gable: k % 2 ? 'pitched' : 'step', shop: [null, 'BAKERY', null, 'POST', null, 'TOYS', null][k], shutters: '#2a3a4a', seed: k + 3 }, STAT);
      const z = -15 + k * 5.2, x = -52 - (k % 2) * 3; b.position.set(x, H(x, z), z); b.rotation.y = Math.PI / 2; }
    { const sg = S.board('WELCOME TO|PINE HOLLOW', 2.8, 1.2, { frame: '#7a2e34', bg: '#f4ead2', fg: '#7a2e34' }, STAT); sg.position.set(-44, H(-44, 7), 7); sg.rotation.y = Math.PI / 2; }
    SIGN = S.protestSign('GO|GRANDMA!', { bg: '#f2c230', fg: '#c0392b' }, STAT); SIGN.position.set(-43, H(-43, 10.5) - 0.2, 10.5); SIGN.rotation.y = Math.PI / 2 + 0.3;
    // depot shore: a garage + fuel pump + sign
    { const d = S.building({ w: 9, d: 7, floors: 1, color: '#7a8a9a', gable: 'flat', shop: 'ICE ROAD DEPOT', shutters: '#c0392b', seed: 30 }, STAT); d.position.set(58, H(58, -6), -6); d.rotation.y = -Math.PI / 2; }
    // ================= the ice: a glossy bluish sheet with cracks, a plowed road, drifts, markers, fishing huts =================
    const iceTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#9ebcd2'; g.fillRect(0, 0, 512, 512);
      for (let k = 0; k < 160; k++) { g.fillStyle = `rgba(255,255,255,${0.05 + hash(k) * 0.15})`; g.beginPath(); g.ellipse(hash(k + 1) * 512, hash(k + 2) * 512, 20 + hash(k + 3) * 60, 6 + hash(k + 4) * 14, hash(k + 5) * 3, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 1.2; for (let k = 0; k < 40; k++) { let x = hash(k * 3) * 512, y = hash(k * 3 + 1) * 512; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 6; j++) { x += (hash(k * 9 + j) - 0.5) * 70; y += (hash(k * 7 + j) - 0.5) * 70; g.lineTo(x, y); } g.stroke(); }
      g.strokeStyle = 'rgba(40,80,110,0.35)'; for (let k = 0; k < 25; k++) { let x = hash(k * 5 + 99) * 512, y = hash(k * 5 + 98) * 512; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 5; j++) { x += (hash(k * 11 + j) - 0.5) * 50; y += (hash(k * 13 + j) - 0.5) * 50; g.lineTo(x, y); } g.stroke(); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 7); return t; })();
    const ig = new THREE.PlaneGeometry(92, 60, 230, 60); ig.rotateX(-Math.PI / 2); ig.translate(5, 0.02, -2);
    ICEB = Float32Array.from(ig.attributes.position.array);
    ICE = new THREE.Mesh(ig, K.toon({ color: '#ffffff', map: iceTex, kind: 'grime', amt: 0.1, roughness: 0.18, metalness: 0.05 })); ICE.receiveShadow = true; sc.add(ICE);
    ICE.material.transparent = true; ICE.material.side = THREE.DoubleSide;
    // plowed road: two snow berms with marker poles
    { const pos = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), pv = new THREE.Vector3();
      const im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 6), K.mat('plaster', '#f4f8fc'), 420); let n = 0;
      for (let x = -37; x < 50; x += 0.45) for (const z of [ZJ + 2.6, ZT - 2.6]) { if (n >= 420) break; if (Math.abs(x - PK[0]) < 2 && z < 0) continue; pv.set(x + hash(x * 3) * 0.3, 0.02, z + (hash(x * 7 + z) - 0.5) * 0.5); sv.set(0.6 + hash(x) * 0.4, 0.22 + hash(x + 2) * 0.15, 0.5 + hash(x + 5) * 0.3); m4.compose(pv, q, sv); im.setMatrixAt(n++, m4); }
      im.count = n; sc.add(im); }
    for (let x = -36; x < 50; x += 6) for (const z of [ZJ + 3.3, ZT - 3.3]) { K.cyl(0.03, 0.03, 1.4, K.paint('#1a1a1a'), x, 0, z, STAT, 6); K.rbox(0.3, 0.2, 0.02, 0.01, K.paint('#f07a2a'), x + 0.15, 1.25, z, STAT); }
    for (let x = -34; x < 46; x += 3.2) K.rbox(1.2, 0.01, 0.12, 0.005, K.paint('#e8a830', { rough: 0.6 }), x, 0.03, (ZJ + ZT) / 2, STAT);   // painted centre dashes
    // fishing huts with stovepipes
    const huts = [[-14, ZJ + 6.5, '#c0392b', 'BAIT'], [-24, ZT - 7, '#2a62c8', 'GONE|FISHING'], [8, ZT - 8, '#f2c230', 'HOT|COCOA'], [30, ZJ + 7, '#2a8a5a', 'PERCH|PALACE'], [40, ZT - 7.5, '#8a4a6a', 'NO|DUCKS']];
    huts.forEach(([x, z, c, t], k) => { K.rbox(2.2, 2.0, 1.8, 0.06, K.mat('wood', c, { detail: 0.4 }), x, 1.0, z, STAT); const r = K.rbox(2.5, 0.12, 2.1, 0.04, K.paint('#3a2a22'), x, 2.06, z, STAT); r.rotation.z = 0.12;
      K.rbox(0.7, 1.3, 0.04, 0.02, K.mat('wood', '#5a3a22'), x - 0.4, 0.65, z + (z > 0 ? -0.92 : 0.92), STAT); K.cyl(0.08, 0.08, 1.2, K.chrome(), x + 0.7, 2.0, z, STAT, 10);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.5), S.textMat(t, { bg: '#f4ead2', fg: '#3a2418', w: 200, h: 100 })); sg.position.set(x + 0.4, 1.4, z + (z > 0 ? -0.92 : 0.92)); sg.rotation.y = z > 0 ? Math.PI : 0; STAT.add(sg);
      const w = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.4), new THREE.MeshBasicMaterial({ color: '#ffc070' })); w.position.set(x + 0.4, 1.0 - 0.5, z + (z > 0 ? -0.93 : 0.93)); w.position.y = 0.95; w.rotation.y = z > 0 ? Math.PI : 0; STAT.add(w);
      for (let j = 0; j < 3; j++) { const h = K.cyl(0.25, 0.25, 0.02, K.paint('#1a2a3a', { rough: 0.1 }), x - 1.6 + j * 0.3, 0.02, z + (j - 1) * 0.6, STAT, 14); void h; } });
    K.rbox(1.6, 0.08, 0.5, 0.02, K.mat('wood', '#7a5234'), CP[0], 0.5, CP[1], STAT); for (const dx of [-0.65, 0.65]) K.rbox(0.08, 0.5, 0.45, 0.02, K.mat('wood', '#5a3a22'), CP[0] + dx, 0.25, CP[1], STAT);
    // Marge's checkpoint booth
    { K.rbox(2.0, 2.4, 2.0, 0.06, K.paint('#f07a2a', { rough: 0.3 }), MP[0] + 1.8, 1.2, MP[1] + 0.5, STAT); K.rbox(2.3, 0.14, 2.3, 0.05, K.paint('#2a2a30'), MP[0] + 1.8, 2.45, MP[1] + 0.5, STAT);
      const w = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.8), new THREE.MeshBasicMaterial({ color: '#ffd090' })); w.position.set(MP[0] + 1.8, 1.5, MP[1] - 0.51); w.rotation.y = Math.PI; STAT.add(w);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.45), S.textMat('ICE ROAD CONTROL', { bg: '#2a2a30', fg: '#f2c230', w: 400, h: 100 })); sg.position.set(MP[0] + 1.8, 2.15, MP[1] - 0.52); sg.rotation.y = Math.PI; STAT.add(sg);
      const lim = S.board('ICE ROAD|12 MILES', 1.6, 0.9, { frame: '#2a2a30', bg: '#f4ead2', fg: '#c0392b' }, STAT); lim.position.set(MP[0] - 1.4, 0, MP[1] - 0.6); lim.rotation.y = Math.PI; lim.scale.setScalar(0.85); }
    S.bake(STAT);
    // ================= trucks (hero props) =================
    const truck = (col, name, trimCol) => { const g = K.group(); const p = K.paint(col, { rough: 0.18 }), ch = K.chrome(), gd = K.gold(), dk = K.paint('#1a1a1e', { rough: 0.5 }), gl = K.glass();
      // cab (front at -x)
      K.rbox(2.2, 0.9, 2.4, 0.15, p, -3.6, 1.55, 0, g); K.rbox(2.3, 0.14, 2.5, 0.06, p, -3.6, 2.86, 0, g); for (const x of [-4.62, -2.58]) for (const z of [-1.14, 1.14]) K.rbox(0.12, 0.9, 0.12, 0.04, p, x, 2.4, z, g); K.rbox(0.1, 0.9, 2.3, 0.04, p, -2.55, 2.4, 0, g); K.rbox(1.3, 1.0, 2.3, 0.15, p, -5.1, 1.55, 0, g);   // open cab + hood
      K.rbox(0.06, 0.12, 2.0, 0.03, ch, -4.73, 2.78, 0, g); K.rbox(0.06, 0.8, 0.12, 0.03, ch, -4.73, 2.4, 0.95, g); K.rbox(0.06, 0.8, 0.12, 0.03, ch, -4.73, 2.4, -0.95, g);   // open windscreen frame
      for (const z of [-1.21, 1.21]) { K.rbox(1.25, 0.08, 0.06, 0.03, ch, -3.6, 2.72, z, g); const ds = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), S.textMat(name, { bg: trimCol, fg: '#ffffff', w: 320, h: 80, border: false })); ds.position.set(-3.5, 1.55, z * 1.01 + Math.sign(z) * 0.01); ds.rotation.y = z > 0 ? 0 : Math.PI; g.add(ds); }
      K.rbox(0.12, 0.85, 1.9, 0.04, ch, -5.78, 1.45, 0, g); for (let k = 0; k < 7; k++) K.rbox(0.13, 0.05, 1.7, 0.01, dk, -5.8, 1.15 + k * 0.1, 0, g);    // grille
      K.rbox(0.25, 0.25, 2.5, 0.1, ch, -5.85, 0.75, 0, g);   // bumper
      for (const z of [-0.85, 0.85]) { const hl = K.cyl(0.17, 0.17, 0.08, new THREE.MeshBasicMaterial({ color: '#fff4c8' }), -5.84, 1.25, z, g, 16); hl.rotation.z = Math.PI / 2; const rr = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.025, 6, 18), ch); rr.rotation.y = Math.PI / 2; rr.position.set(-5.86, 1.25, z); g.add(rr); }
      for (const z of [-1.0, 1.0]) { K.cyl(0.07, 0.07, 1.6, ch, -2.65, 1.6, z * 1.15, g, 10); }   // exhaust stacks
      K.rbox(0.5, 0.18, 2.2, 0.06, K.paint(trimCol, { rough: 0.2 }), -3.6, 2.9, 0, g);   // roof visor
      for (let k = 0; k < 5; k++) K.sphere(0.06, new THREE.MeshBasicMaterial({ color: '#ffb030' }), -3.6, 3.0, -0.8 + k * 0.4, g);   // roof lights
      // chassis + trailer bed
      K.rbox(9.5, 0.3, 1.6, 0.05, dk, 0.4, 0.85, 0, g); K.rbox(7.6, 0.22, 2.5, 0.06, K.mat('wood', '#7a5234', { detail: 0.4 }), 1.6, 1.15, 0, g);
      for (const z of [-1.27, 1.27]) K.rbox(7.6, 0.12, 0.06, 0.02, p, 1.6, 1.2, z, g);
      const wheels = []; for (const x of [-4.9, -2.6, 2.4, 3.7, 5.0]) for (const z of [-1.1, 1.1]) { const wg = K.group(g); wg.position.set(x, 0.55, z); const t = K.cyl(0.55, 0.55, 0.42, dk, 0, 0, 0, wg, 22); t.rotation.x = Math.PI / 2; const hb = K.cyl(0.28, 0.28, 0.44, ch, 0, 0, 0, wg, 16); hb.rotation.x = Math.PI / 2; for (let j = 0; j < 5; j++) { const n = K.sphere(0.04, gd, Math.cos(j * 1.26) * 0.18, Math.sin(j * 1.26) * 0.18, z > 0 ? 0.23 : -0.23, wg); void n; } wheels.push(wg); }
      g.userData.wheels = wheels; g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g; };
    TJ = truck('#c0392b', "JUNIE'S HAULING", '#2a6a4a'); TT = truck('#2a62c8', 'TURBO TONY', '#f2c230');
    // Junie's load: wrapped presents with gold ribbons (40 tons of Christmas)
    { const cols = ['#c0392b', '#2a8a5a', '#f2c230', '#2a62c8', '#8a4a9a', '#f4ead2']; for (let k = 0; k < 26; k++) { const x = -1.6 + (k % 7) * 1.05, z = -0.75 + (Math.floor(k / 7) % 2) * 1.5, y = 1.26 + (k >= 14 ? 0.85 : 0); const s = 0.75 + hash(k) * 0.25;
        K.rbox(s, s * 0.85, s, 0.06, K.paint(cols[k % 6], { rough: 0.3 }), x, y + s * 0.42, z, TJ); K.rbox(s + 0.02, s * 0.87, 0.1, 0.02, K.gold(), x, y + s * 0.42, z, TJ); K.rbox(0.1, s * 0.87, s + 0.02, 0.02, K.gold(), x, y + s * 0.42, z, TJ);
        const bw = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 6, 12), K.gold()); bw.position.set(x, y + s * 0.85 + 0.02, z); bw.rotation.x = Math.PI / 2; TJ.add(bw); }
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.45), S.textMat('XMAS|PRESENTS', { bg: '#f4ead2', fg: '#c0392b', w: 320, h: 90 })); tag.position.set(5.0, 1.05, 1.3); TJ.add(tag); }
    // Tony's load: crates stamped FAST
    for (let k = 0; k < 8; k++) { const x = -1.5 + (k % 4) * 1.8, z = k < 4 ? -0.6 : 0.6; K.rbox(1.5, 1.1, 1.1, 0.05, K.mat('wood', '#a8703a', { detail: 0.4 }), x, 1.82, z, TT); const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.3), S.textMat('FAST', { bg: '#a8703a', fg: '#c0392b', w: 160, h: 60, border: false })); lb.position.set(x, 1.85, z + (z > 0 ? 0.56 : -0.56)); lb.rotation.y = z > 0 ? 0 : Math.PI; TT.add(lb); }
    LJ = K.lamp(0, 1.4, 0, { color: '#fff0c0', intensity: 10, distance: 16, glowS: 0.6, flicker: 0 });
    LT = K.lamp(0, 1.4, 0, { color: '#fff0c0', intensity: 10, distance: 16, glowS: 0.6, flicker: 0 });
    K.lamp(MP[0] + 1.8, 1.6, MP[1] - 1.2, { color: '#ffb070', intensity: 7, distance: 9, flicker: 0.05, glowS: 0.6 });
    K.lamp(-47, 3.0, 4, { color: '#ffc080', intensity: 12, distance: 16, flicker: 0.04, glowS: 1.0 });
    // props: puck, cocoa cup, the hole, ice chunks, fountain droplets, x-ray
    PUCK = K.cyl(0.12, 0.12, 0.07, K.paint('#111114', { rough: 0.3 }), PK[0], 0.04, PK[1], sc, 18);
    CUP = K.group(); { K.cyl(0.08, 0.065, 0.16, K.paint('#c0392b', { rough: 0.3 }), 0, 0, 0, CUP, 18); const top = K.cyl(0.072, 0.072, 0.005, K.paint('#6a3a1e', { rough: 0.05 }), 0, 0.14, 0, CUP, 18); void top; const hd = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 12), K.paint('#c0392b')); hd.position.set(0.09, 0.08, 0); CUP.add(hd); K.sphere(0.035, K.paint('#fbf6ea'), 0.02, 0.15, 0.01, CUP); }
    CUP.position.set(CP[0], 0.54, CP[1]);
    HOLE = K.group(); HOLE.position.set(BURST[0], 0, BURST[1]); { const w = new THREE.Mesh(new THREE.CircleGeometry(4.2, 40), K.paint('#0e3a5a', { rough: 0.05 })); w.rotation.x = -Math.PI / 2; w.position.y = -0.12; HOLE.add(w); }
    HOLE.visible = false;
    for (let k = 0; k < 14; k++) { const c = K.rbox(0.7 + hash(k) * 0.8, 0.18, 0.6 + hash(k + 1) * 0.7, 0.05, K.paint('#d8ecf8', { rough: 0.15 }), 0, 0, 0, sc); c.visible = false; CHUNKS.push(c); }
    DROPS = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 8, 6), K.paint('#5ab4e8', { rough: 0.05 }), 420); DROPS.count = 0; DROPS.frustumCulled = false; sc.add(DROPS);
    { const dw = new THREE.Mesh(new THREE.PlaneGeometry(92, 60), K.paint('#0c2a48', { rough: 0.3 })); dw.rotation.x = -Math.PI / 2; dw.position.set(5, -2.9, -2); sc.add(dw); }
    DOME = K.group(); { const dm = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), K.paint('#c8e0f0', { rough: 0.12 })); dm.scale.set(3.2, 1, 2.6); DOME.add(dm);
      for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2 + hash(k) * 0.4; const cr = new THREE.Mesh(new THREE.BoxGeometry(1.8 + hash(k + 2), 0.03, 0.05), new THREE.MeshBasicMaterial({ color: '#1a3a5a' })); cr.position.set(Math.cos(a) * 1.2, 0.72, Math.sin(a) * 1.0); cr.rotation.y = -a; cr.rotation.z = 0.35 * Math.cos(a); DOME.add(cr); }
      for (let k = 0; k < 6; k++) { const ch = K.rbox(0.5, 0.08, 0.4, 0.02, K.paint('#e4f2fc', { rough: 0.15 }), Math.cos(k) * 2.2, 0.35, Math.sin(k * 1.3) * 1.8, DOME); ch.rotation.set(0.3, k, 0.2); } }
    DOME.visible = false;
    XR.box = K.holoBox(30, 2.0, 7, -14, -1.7, ZT, sc); XR.box.visible = false;
    XR.wave = new THREE.Mesh(new THREE.PlaneGeometry(30, 0.6, 120, 1), new THREE.MeshBasicMaterial({ color: '#ffa030', transparent: true, opacity: 0.85, side: THREE.DoubleSide })); XR.wave.position.set(-14, -0.5, ZT); sc.add(XR.wave); XR.waveB = Float32Array.from(XR.wave.geometry.attributes.position.array); XR.wave.visible = false;
    XR.arrow = K.trace([[-6, -0.5, ZT + 3.5], [-12, -0.5, ZT + 3.5], [-18, -0.5, ZT + 3.5]], { color: '#ffe060', r: 0.06 });
    // ================= cast =================
    JUNIE = K.stick({ jacket: '#2a6a4a', hairStyle: 'ponytail', hair: '#c86a2a', hat: 'beanie', hatColor: '#c0392b', scarf: '#f2c230', vest: '#f4ead2', gloves: '#c0392b' }, { key: 'junie' });
    TONY = K.stick({ jacket: '#f2c230', hat: 'cap', cap: '#2a62c8', glasses: '#111111', moustache: '#3a2418', scarf: '#2a62c8', belt: '#1a1a1a', pants: '#2a2a30' }, { key: 'tony' });
    MARGE = K.stick({ jacket: '#f07a2a', vest: '#f2e23a', hat: 'beanie', hatColor: '#2a62c8', glasses: true, scarf: '#7a4a9a', hairStyle: 'curly', hair: '#8a4a24', build: 'stout', boots: '#2a2a30' }, { key: 'marge' });
    BISC = K.animal('dog', { name: 'biscuit', color: '#8a909a', scale: 0.95, seed: 4 });
    DUCK = K.animal('duck', { name: 'duck', scale: 2.3 });
    XTR = S.extras(6, { seed: 51 }).map((e) => e.r);
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    // ---------- truck motion ----------
    const jx = f < F.CLIMAX0 ? 26 - f * 0.016 : lerp(-26, -38, sm(F.CRAWLED - 30, F.CRAWLED + 60, f) * 0.6 + sm(F.CLIMAX0, TOTAL, f) * 0.4);
    let tx, tvel;
    if (f < LINES[3][0] - 30) { tx = 80; tvel = 0; }
    else if (f < LINES[4][0] + 30) { tx = 60 - (f - (LINES[3][0] - 30)) * 0.9; tvel = 0.9; }
    else if (f < LINES[5][0] - 20) { tx = 80; tvel = 0; }
    else if (f < LINES[10][0] - 8) { tx = 32 - (f - (LINES[5][0] - 20)) * 0.11; tvel = 0.11; }          // the long run (time-compressed)
    else if (f < F.HIT + 4) { tx = lerp(-14, SHORE + 3.5, sm(LINES[10][0] - 8, F.HIT + 4, f)); tvel = 0.4; }
    else { tx = SHORE + 3.5 + 0.0 * f; tvel = 0; }
    const sunk = sm(F.SANK - 6, F.MILK, f);
    TJ.position.set(jx, 0.02, ZJ); TJ.rotation.set(0, 0, 0);
    TT.position.set(tx, 0.02 - sunk * 1.7, ZT); TT.rotation.set(0, 0, f >= F.SANK - 6 ? 0.22 * sunk : 0); TT.visible = tx < 70;
    for (const w of TJ.userData.wheels) w.rotation.z = (26 - jx) / 0.55; for (const w of TT.userData.wheels) w.rotation.z = (80 - tx) / 0.55;
    LJ.light.position.set(jx - 6.5, 1.3, ZJ); if (LJ.glow) LJ.glow.position.set(jx - 5.9, 1.25, ZJ);
    LT.light.position.set(tx - 6.5, 1.3 - sunk, ZT); if (LT.glow) LT.glow.position.set(tx - 5.9, 1.25 - sunk, ZT); LT.light.intensity = TT.visible ? 10 : 0;
    // ---------- the ice breathes: a hump of water travels behind Tony ----------
    const P = ICE.geometry.attributes.position, A = ICE.geometry.attributes.position.array;
    const wAmp = (f >= LINES[5][0] && f < LINES[10][0] - 8 ? lerp(0.6, 1.3, sm(LINES[5][0], LINES[8][0] + 40, f)) : 0) + (f >= LINES[10][0] - 8 && f < F.BURST ? 0.7 : 0);
    const wc = tx + 9, burst = sm(F.BURST - 4, F.BURST + 4, f);
    for (let i = 0; i < P.count; i++) { const x = ICEB[i * 3], z = ICEB[i * 3 + 2]; let y = ICEB[i * 3 + 1];
      if (wAmp > 0) { const dx = x - wc, dz = (z - ZT) / 5; y += wAmp * Math.exp(-dx * dx / 7 - dz * dz) * (0.75 + 0.25 * Math.sin(f * 0.35 - dx * 0.6)); }
      if (burst > 0) { const d = Math.hypot(x - BURST[0], z - BURST[1]); if (d < 4.2) y = -0.6; }
      A[i * 3 + 1] = y; }
    P.needsUpdate = true; ICE.geometry.computeVertexNormals();
    DOME.visible = wAmp > 0 && f < F.BURST && TT.visible; DOME.position.set(wc, 0.0, ZT); DOME.scale.set(1, Math.max(0.01, wAmp * (0.75 + 0.25 * Math.sin(f * 0.35))), 1);
    const xray = f >= LINES[8][0] + 30 && f < LINES[10][0] - 8; ICE.material.opacity = xray ? 0.3 : 1; ICE.material.depthWrite = !xray;
    XR.box.visible = false; XR.wave.visible = xray; XR.box.position.x = tx + 6; XR.wave.position.x = tx + 6;
    { const wp = XR.wave.geometry.attributes.position, a = wp.array, amp = lerp(0.35, 1.3, sm(F.TOO - 6, F.GROWS + 10, f)); for (let i = 0; i < wp.count; i++) { const x = XR.waveB[i * 3], y0 = XR.waveB[i * 3 + 1]; a[i * 3 + 1] = y0 + (y0 > 0 ? amp * Math.exp(-((x - 3) * (x - 3)) / 6) : 0); } wp.needsUpdate = true; }
    XR.arrow.show(xray ? sm(F.SHOVES - 4, F.WAVE + 8, f) : 0);
    HOLE.visible = burst > 0.5;
    // ---------- the fountain ----------
    let n = 0; const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(1, 1, 1), pv = new THREE.Vector3();
    for (const B of [[F.BURST, 70, 12], [F.BLASTED - 4, 40, 7], [TOTAL - 26, 24, 6]]) { const [b0, dur, vmax] = B; if (f < b0 || f > b0 + dur + 40) continue;
      for (let k = 0; k < 210 && n < 420; k++) { const born = b0 + hash(k * 3 + b0) * dur * 0.5, a = (f - born) / 30; if (a < 0 || a > 2.4) continue;
        const ang = hash(k * 7 + b0) * 6.283, r = hash(k * 5 + b0) * 1.2, vy = vmax * (0.6 + 0.4 * hash(k * 11)), vr = 1.5 + hash(k * 13) * 2.5;
        const y = vy * a - 4.9 * a * a; if (y < -0.2) continue;
        const cx = b0 > F.BURST ? jx - 3.0 : BURST[0], cz = b0 > F.BURST ? ZJ + 1.7 : BURST[1]; pv.set(cx + Math.cos(ang) * (r + vr * a), y, cz + Math.sin(ang) * (r + vr * a) + (b0 > F.BURST ? -a * 2.4 : 0)); const s = (b0 > F.BURST ? 0.3 : 0.6) + hash(k) * (b0 > F.BURST ? 0.45 : 1.2); sv.set(s, s * (1 + Math.min(1.5, Math.abs(vy - 9.8 * a) * 0.12)), s); m4.compose(pv, q, sv); DROPS.setMatrixAt(n++, m4); } }
    DROPS.count = n; DROPS.instanceMatrix.needsUpdate = true;
    CHUNKS.forEach((c, k) => { const t = (f - F.BURST) / 30; c.visible = t > 0; if (!c.visible) return; const ang = k / CHUNKS.length * 6.283, v = 3 + hash(k) * 4, vy = 5 + hash(k + 3) * 5;
      const ya = Math.max(-0.05, vy * t - 4.9 * t * t), land = vy * t - 4.9 * t * t < -0.05; const tt = land ? (vy / 4.9) : t; c.position.set(BURST[0] + Math.cos(ang) * (2.8 + v * Math.min(tt, t) * 0.6), land ? -0.02 + 0.03 * Math.sin(f * 0.1 + k) : ya, BURST[1] + Math.sin(ang) * (2.8 + v * Math.min(tt, t) * 0.6)); c.rotation.set(land ? 0.05 : t * 4 + k, k, land ? 0.04 : t * 3); });
    // puck hops when Tony passes; the cocoa stays still when Junie passes
    const ph = f >= F.HOPPED - 6 && f < F.UNDER ? Math.abs(Math.sin((f - F.HOPPED + 6) * 0.35)) * 0.35 * Math.exp(-(f - F.HOPPED) * 0.03) : 0; PUCK.position.y = 0.04 + ph; PUCK.rotation.x = ph * 3;
    // ---------- characters in the cabs ----------
    const cab = (tr, side) => [tr.position.x - 3.6, tr.position.y + 1.05, tr.position.z + side * 0.4];
    const jc = cab(TJ, -1), tc = cab(TT, -1);
    const jk = [[0, 'sit', { expr: 'deadpan' }], [F.GRANDMA - 2, 'sit', { expr: 'deadpan' }], [F.DIDNT, 'sit', { expr: 'smug' }], [F.TOWN, 'sit', { expr: 'deadpan' }], [F.UNDER - 2, 'sit', { expr: 'smile', R: [0.4, -0.3, 'cup'] }], [F.LOVES, 'sit', { expr: 'deadpan' }], [F.CRAWLED - 4, 'sit', { expr: 'proud' }], [F.DRY, 'sit', { expr: 'grin' }], [F.BLASTED, 'sit', { expr: 'shock' }]];
    const jA = T.act(f, jk, { seed: 3, blink: blink(3) }); jA.opts.mode = 'sit'; JUNIE.set(jA, { x: jc[0], z: jc[2], y: jc[1], yaw: -Math.PI / 2, seat: 0.5 });
    const tk = [[0, 'sit', { expr: 'grin' }], [F.SIXTY - 3, 'sit', { expr: 'laugh', R: [0.5, -0.6, 'open'] }], [F.LUNCH, 'sit', { expr: 'smug' }], [F.HUMP, 'sit', { expr: 'nervous', sweat: true }], [F.HIT - 4, 'sit', { expr: 'scared', sweat: true }], [F.BURST, 'sit', { expr: 'shock' }]];
    if (f < F.SANK - 6) { const tA = T.act(f, tk, { seed: 5, blink: blink(5) }); tA.opts.mode = 'sit'; TONY.set(tA, { x: tc[0], z: tc[2], y: tc[1], yaw: -Math.PI / 2, seat: 0.5, visible: TT.visible }); }
    else { const tA = T.act(f, [[0, 'panic', { expr: 'scared', sweat: true }], [F.COOKIE, 'facepalm', { expr: 'pained' }], [F.CRAWLED, 'shrug', { expr: 'sad' }]], { seed: 5, blink: blink(5) }); TONY.set(tA, { x: TT.position.x - 3.6, z: ZT, y: TT.position.y + 3.0, yaw: Math.PI / 2 + 0.6 }); }
    // Biscuit: head out of Junie's passenger window (+z side) wanting wind
    const earsBack = f >= F.BLASTED - 4;
    BISC.set(f, { x: jx - 3.3, z: ZJ + 0.95, y: 1.62, yaw: 0.25, mode: earsBack ? 'run' : 'sit', expr: earsBack ? 'happy' : f >= F.WIND - 4 && f < F.WEIRD ? 'sad' : 'neutral', look: 0.2 });
    // duck overtakes Junie
    const dx = jx - 1.5 - (f - 0) * 0.022 + 0.0; DUCK.set(f, { x: f < LINES[1][0] + 60 ? lerp(jx - 4.5, jx - 8.5, sm(0, 100, f)) : jx - 8.5 - (f - 160) * 0.03, z: ZJ + 1.75, y: 0.02, yaw: -Math.PI / 2, mode: 'walk', expr: 'happy', visible: f < LINES[2][0] + 40 || f >= F.CLIMAX0 });
    void dx;
    // Marge at the checkpoint (radio + binoculars)
    const mk = [[0, 'hips', { expr: 'stern' }], [F.MOVE - 3, 'yell', { expr: 'yell', talk: true, R: [0.5, -0.9, 'phone'] }], [F.DIDNT, 'facepalm', { expr: 'angry' }], [F.SIXTY, 'cheer', { expr: 'excited' }], [F.TOWN, 'point', { expr: 'laugh' }],
      [F.LOVES - 3, 'cheer', { expr: 'grin', talk: true }], [F.WHAT, 'hips', { expr: 'smile' }], [F.BURST, 'shock', { expr: 'shock' }], [F.COOKIE, 'facepalm', { expr: 'pained' }], [F.DRY, 'clap', { expr: 'smile' }]];
    const mpos = f < F.CLIMAX0 ? { x: MP[0], z: MP[1] - 1.3, yaw: Math.PI } : { x: -43.5, z: 2.5, yaw: Math.PI / 2 - 0.4 };
    MARGE.set(T.act(f, mk, { seed: 7, blink: blink(7) }), { ...mpos, y: f < F.CLIMAX0 ? 0.02 : H(mpos.x, mpos.z) });
    // townsfolk on the far shore (cheering / pointing), hidden until the shore scenes
    XTR.forEach((r, k) => { const x = -44 - (k % 3) * 1.1, z = 6 + k * 1.3 - (k % 2) * 0.6;
      const A2 = T.act(f + k * 11, [[0, ['point', 'cheer', 'laugh', 'wave', 'clap', 'lookAround'][k], { expr: f < F.BURST ? 'laugh' : 'shock' }], [F.BURST, k % 2 ? 'shock' : 'panic', { expr: 'shock' }], [F.DRY, 'cheer', { expr: 'laugh' }]], { seed: 40 + k, blink: blink(40 + k) });
      r.set(A2, { x, z, y: H(x, z), yaw: Math.PI / 2 + (hash(k) - 0.5) * 0.6, visible: (f >= F.TOWN - 8 && f < F.WEIRD - 4) || f >= F.CLIMAX0 }); });
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const L = LINES, s0 = (i) => L[i][0] - 4;
    const tB = (x, z) => [[x - 6.2, 0, z - 1.4], [x + 6.2, 3.3, z + 1.4]];   // a whole truck
    const duckP = () => [DUCK.root.position.x, 0, DUCK.root.position.z];
    if (sh(0, 54)) {             // 1. hook: wide 3/4 front, the duck waddles past the crawling truck (slow push)
      cam = K.fit([[jx - 6.2, 0, ZJ - 1.3], [jx + 1, 3.2, ZJ + 1.3], duckP(), [duckP()[0] - 1, 0.8, duckP()[2]]], { yaw: lerp(168, 162, u), pitch: 8, fov: 40 * K.push(u, 0.05), margin: 1.0, maxDist: 12 }); dof = { focus: 7, cinf: 5 };
    } else if (sh(54, s0(1))) {  // 2. low duck-level tracking shot: the duck pulls ahead ("overtook")
      const d = duckP(); cam = { pos: [d[0] + 2.6, 0.6, d[2] + 1.3], look: [d[0] - 1.2, 0.45, d[2] - 0.2], fov: 46 }; dof = { focus: 3.0, cinf: 8 };
    } else if (sh(s0(1), 150)) { // 3. forty tons of presents (crane over the load)
      cam = { pos: [jx + lerp(6, 3, u), lerp(5.5, 6.5, u), ZJ + 6], look: [jx + 1.5, 1.6, ZJ], fov: 44 }; dof = { focus: 7, cinf: 5 };
    } else if (sh(150, s0(2))) { // 4. twelve miles of ice: huge aerial, the road to the far shore
      cam = { pos: [jx + 10, lerp(14, 18, u), ZJ + 14], look: [jx - 24, 0, -2], fov: 50 }; dof = { focus: 30, cinf: 2 };
    } else if (sh(s0(2), F.DIDNT - 4)) { // 5. "Move it, Grandma!" Marge yells by the booth as Junie crawls past
      cam = K.fit([[MP[0], 0, MP[1] - 1.3], [MP[0], 2.1, MP[1] - 1.3], ...tB(jx, ZJ)], { yaw: lerp(204, 196, u), pitch: 9, fov: 42 * K.punch(f, F.GRANDMA, 0.1, 6), margin: 1.08, maxDist: 14 }); dof = { focus: 8, cinf: 4 };
    } else if (sh(F.DIDNT - 4, s0(3))) { // 6. Junie didn't speed up (close: deadpan in the cab window)
      cam = { pos: [jc[0] - 2.6, jc[1] + 1.35, jc[2] + 0.3], look: [jc[0], jc[1] + 1.3, jc[2]], fov: 40 * K.push(u, 0.08) }; dof = { focus: 2.4, cinf: 12 };
    } else if (sh(s0(3), F.LUNCH - 30)) { // 7. Turbo Tony roars past at sixty (low, Tony whips through frame, motion blur)
      cam = { pos: [jx - 16, 1.8, -10], look: [tx - 3.6, 2.0, ZT], fov: 40, mb: 1 }; dof = { focus: 6, cinf: 6 };
    } else if (sh(F.LUNCH - 30, s0(4))) { // 8. three trips by lunch (Tony's cab tracking, grin)
      cam = K.fit([[tc[0], tc[1] + 0.6, tc[2]], [tc[0], tc[1] + 1.9, tc[2]]], { yaw: lerp(240, 230, u), pitch: 4, fov: 38, margin: 1.7, maxDist: 4 }); dof = { focus: 3, cinf: 10 };
    } else if (sh(s0(4), F.BISCUIT - 6)) { // 9. the town called her Grandma Junie (far shore, the GO GRANDMA sign, crowd)
      cam = K.fit([[-43, 0, 10.5], [-43, 2.2, 10.5], [-44, 0, 6], [-46, 0, 13], [-45, 2, 8]], { yaw: lerp(-20, -8, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 10 }); dof = { focus: 7, cinf: 4 };
    } else if (sh(F.BISCUIT - 6, s0(5))) { // 10. Biscuit, head out the window, wants wind: none (medium on the cab side)
      cam = K.fit([[jx - 4.6, 1.2, ZJ + 1.0], [jx - 2.2, 3.0, ZJ + 1.0]], { yaw: lerp(70, 80, u), pitch: 4, fov: 38 * K.push(u, 0.08), margin: 1.35, maxDist: 6 }); dof = { focus: 4, cinf: 8 };
    } else if (sh(s0(5), F.BEHIND - 6)) { // 11. then something weird happened (sunset; wide, Tony's truck crossing)
      cam = K.fit([...tB(tx, ZT), [tx + 12, 0, ZT]], { yaw: lerp(110, 100, u), pitch: 14, fov: 44, margin: 1.1, maxDist: 18 }); dof = { focus: 12, cinf: 3 };
    } else if (sh(F.BEHIND - 6, s0(6))) { // 12. behind Tony the ice breathes (low over the ice: the hump rising and falling)
      cam = { pos: [wc + 2, 2.2, ZT + 9], look: [wc - 3, 0.6, ZT], fov: 50 * K.push(u, 0.06) }; dof = { focus: 7, cinf: 6 };
    } else if (sh(s0(6), F.UNDER - 4)) { // 13. a puck hopped as Tony passed (insert on the puck, truck blasting by)
      cam = { pos: [PK[0] + 1.4, 0.45, PK[1] - 1.8], look: [PK[0], 0.15, PK[1]], fov: 46 }; dof = { focus: 2.2, cinf: 14 };
    } else if (sh(F.UNDER - 4, s0(7))) { // 14. under Junie, her cocoa didn't ripple (insert on the cup, Junie's truck creeping behind)
      cam = { pos: [CP[0] + 1.2, 0.95, CP[1] + 1.4], look: [CP[0] - 0.4, 0.6, CP[1] - 0.5], fov: 50 }; dof = { focus: 1.8, cinf: 12 };
    } else if (sh(s0(7), s0(8))) { // 15. "The lake loves Tony," said Marge (medium on Marge cheering, booth)
      cam = K.fit([[MP[0], 0, MP[1] - 1.3], [MP[0], 2.1, MP[1] - 1.3], [MP[0] + 1.8, 2.4, MP[1] + 0.5]], { yaw: lerp(326, 334, u), pitch: 6, fov: 38, margin: 1.25, maxDist: 6 }); dof = { focus: 5, cinf: 6 };
    } else if (sh(s0(8), F.HUMP - 4)) { // 16. so what was chasing Tony? (Tony nervous in the mirror; tracking along the cab)
      cam = K.fit([[tc[0] - 0.6, tc[1] + 0.4, tc[2]], [tc[0] + 1.2, tc[1] + 2.0, tc[2]]], { yaw: lerp(260, 250, u), pitch: 6, fov: 40, margin: 1.5, maxDist: 5 }); dof = { focus: 3.5, cinf: 9 };
    } else if (sh(F.HUMP - 4, s0(9))) { // 17. a hump of water, groaning like a whale (wide side tracking: truck + hump, dusk)
      cam = ofs(K.fit([...tB(tx, ZT), [wc + 3, 0.6, ZT]], { yaw: lerp(92, 84, u), pitch: 7, fov: 44, margin: 1.05, maxDist: 18 }), [...K.shake(f, F.GROANING, 0.04, 7), 0]); dof = { focus: 12, cinf: 3 };
    } else if (sh(s0(9), F.TOO - 4)) { // 18. x-ray: the truck shoves a wave under the ice (side view, glowing water box)
      cam = { pos: [tx + 6, 2.6, ZT + 12], look: [tx + 6.5, -0.2, ZT], fov: 50 }; dof = { focus: 12, cinf: 2 };
    } else if (sh(F.TOO - 4, s0(10))) { // 19. too fast, and the wave grows (closer on the growing glowing hump)
      cam = { pos: [tx + 12, 1.8, ZT + 8], look: [tx + 8, -0.3, ZT], fov: 48 * K.punch(f, F.GROWS, 0.1, 6) }; dof = { focus: 10, cinf: 3 };
    } else if (sh(s0(10), F.HIT - 4)) { // 20. busiest day: mist -> morning, Tony flat out toward the town shore (tracking from the front)
      cam = K.fit([...tB(tx, ZT), [SHORE - 2, 2, ZT]], { yaw: lerp(150, 140, u), pitch: 10, fov: 44, margin: 1.05, maxDist: 16 }); cam.mb = 1; dof = { focus: 14, cinf: 3 };
    } else if (sh(F.HIT - 4, s0(11))) { // 21. hits the shore (hard cut, shake)
      cam = ofs(K.fit([...tB(tx, ZT), [SHORE - 2, 0, ZT]], { yaw: lerp(100, 94, u), pitch: 8, fov: 42 * K.punch(f, F.HIT, 0.12, 6), margin: 1.1, maxDist: 15 }), [...K.shake(f, F.HIT, 0.06, 7), 0]); dof = { focus: 10, cinf: 3 };
    } else if (sh(s0(11), s0(12))) { // 22. the wave bursts up through the ice like a fountain (wide from the beach, crane up)
      cam = ofs({ pos: [SHORE - 6, lerp(2.5, 4.5, e3(u)), ZT + 14], look: [BURST[0] + 1, lerp(2, 5.5, e3(u)), BURST[1]], fov: 54 }, [...K.shake(f, F.BURST, 0.08, 7), 0]); dof = { focus: 14, cinf: 3 };
    } else if (sh(s0(12), s0(13))) { // 23. Tony's truck sinks like a dunked cookie (Tony on the roof)
      cam = K.fit([[tx - 6, -0.5, ZT - 1.4], [tx + 6, 3.5, ZT + 1.4], [TT.position.x - 3.6, TT.position.y + 5, ZT]], { yaw: lerp(110, 100, u), pitch: 12, fov: 42 * K.punch(f, F.COOKIE, 0.08, 6), margin: 1.1, maxDist: 15 }); dof = { focus: 10, cinf: 3 };
    } else if (sh(s0(13), F.DRY - 4)) { // 24. Grandma Junie crawls ashore (wide: crowd cheering, her truck creeping onto the beach)
      cam = K.fit([...tB(jx, ZJ), [-44, 0, 6], [-44, 2.1, 10]], { yaw: lerp(52, 60, u), pitch: 10, fov: 44, margin: 1.05, maxDist: 18 }); dof = { focus: 12, cinf: 3 };
    } else if (sh(F.DRY - 4, s0(14))) { // 25. every present dry (crane over the dry presents)
      cam = { pos: [jx + 4, 6, ZJ + 5], look: [jx + 1.5, 1.6, ZJ], fov: 44 }; dof = { focus: 6, cinf: 5 };
    } else {                      // 26. the second burst blasts Biscuit's ears back: finally, wind (ends on the hit)
      cam = ofs({ pos: [jx - 0.8, lerp(2.4, 2.8, u), ZJ + lerp(6.0, 5.4, u)], look: [jx - 3.4, 2.5, ZJ], fov: 50 * K.punch(f, TOTAL - 2, 0.1, 2) }, [...K.shake(f, F.BLASTED, 0.05, 7), 0]);
      const s2 = K.shake(f, TOTAL - 1, 0.05, 7); cam.pos[0] += s2[0]; cam.pos[1] += s2[1]; dof = { focus: 6, cinf: 5 };
    }
    dof = dof || { focus: 6, cinf: 5 };
    // ---------- effects ----------
    if (TT.visible && tvel > 0.3 && !xray) K.steam(f, () => [tx + 6, 0.3, ZT], { rate: 10, size: 1.2, rise: 0.4, drift: [1.5, 0], color: '#f4f8fc', seed: 5 });   // snow spray behind Tony
    K.steam(f, [jx + 5.5, 0.3, ZJ], { rate: 2, size: 0.6, rise: 0.3, drift: [0.3, 0], color: '#f4f8fc', seed: 6 });
    for (const [x, z] of [[-14, ZJ + 6.5], [-24, ZT - 7], [8, ZT - 8], [30, ZJ + 7], [40, ZT - 7.5]]) K.steam(f, [x + 0.7, 2.7, z], { rate: 2, size: 0.5, rise: 1.2, drift: [0.3, 0], dark: 0.2, seed: Math.abs(x) });
    if (f >= F.HIT && f < F.HIT + 20) K.puff(f, F.HIT, SHORE + 0.5, ZT, 14, 0.6, '#f4f8fc');
    K.steam(f, [BURST[0], 1, BURST[1]], { rate: f >= F.BURST && f < F.BURST + 90 ? 10 : 0, size: 2.5, rise: 3, drift: [0.5, 0], color: '#f4fbff', seed: 9 });
    if (wAmp > 0 && TT.visible) K.steam(f, () => [wc, 0.3 + wAmp * 0.8, ZT], { rate: 6, size: 1.0, rise: 0.6, drift: [0.4, 0], color: '#eaf4ff', seed: 12 });
    K.mist(f, F.CLIMAX0 - 2, 12);
    // ---------- graphics ----------
    K.badge(f, F.DUCK, 'SPEED: DUCK', { sx: 0.42, sy: 0.18 }, { icon: 'down', f1: s0(1) });
    K.badge(f, F.FORTY, '40 TONS', { sx: 0.4, sy: 0.17 }, { icon: 'weight', f1: s0(2) });
    K.badge(f, F.TWELVE, '12 MILES OF ICE', { sx: 0.42, sy: 0.23 }, { icon: 'warn', f1: s0(2) });
    K.badge(f, F.SIXTY, '60 MPH', { sx: 0.42, sy: 0.17 }, { icon: 'up', f1: F.LUNCH - 30 });
    K.badge(f, F.THREE, 'TRIPS: 3', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: s0(4) });
    K.badge(f, F.TOO, 'TOO FAST = BIG WAVE', { sx: 0.45, sy: 0.17 }, { style: 'stamp', icon: 'warn', f1: s0(10) });
    K.badge(f, F.DRY, 'PRESENTS: DRY', { sx: 0.42, sy: 0.17 }, { style: 'stamp', icon: 'check', f1: s0(14) });
    K.emote(f, F.GRANDMA, 'anger', MARGE, { dur: 24 });
    K.emote(f, F.WIND, 'dots', () => [BISC.root.position.x, 2.4, BISC.root.position.z], { dur: 30 });
    K.emote(f, F.HOPPED, 'qbang', [PK[0], 0.7, PK[1]], { dur: 22 });
    K.emote(f, F.HUMP, 'sweat', TONY, { dur: 24 });
    K.emote(f, F.BURST, 'bang', MARGE, { dur: 24 });
    K.emote(f, F.FINALLY, 'heart', () => [BISC.root.position.x, 2.5, BISC.root.position.z], { dur: 30 });
    // ---------- light tells the story: golden afternoon -> sunset -> blue dusk for the x-ray -> bright morning climax ----------
    const k1 = sm(LINES[5][0] - 10, LINES[5][0] + 10, f), k2 = sm(LINES[8][0], LINES[8][0] + 30, f), k3 = sm(F.CLIMAX0 - 4, F.CLIMAX0 + 6, f);
    let Lg;
    if (k3 > 0.5) Lg = K.light('morning', { az: 150, el: 22, exposure: 0.82, sat: 0.9, ink: 0.5, fogFar: 260 });
    else if (k2 > 0.5) Lg = K.light('night', { az: 120, el: 25, hemi: 0.9, sunI: 1.3, exposure: 1.8, ink: 0.5, sat: 0.9, fogFar: 200 });
    else Lg = K.light('golden', { az: lerp(150, 165, k1), el: lerp(26, 9, k1), exposure: lerp(0.85, 0.95, k1), sat: 0.9, ink: 0.5, sun: k1 > 0.5 ? '#ffa060' : '#ffc88e', skyHor: k1 > 0.5 ? '#ff9a70' : '#ffd6a6', fogFar: 260 });
    return { light: Lg, cam, dof, actors: [], fx: [] };
  },
};
