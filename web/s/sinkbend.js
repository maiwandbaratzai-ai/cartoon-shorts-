// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Sink Pipes Bend for a Smelly Reason" — invented story, engine 1: The Upgrade (SCRIPTS.md §000).
// Mr. Posh ("Straight is great!") yanks the bends out of all 300 sink pipes in the Grand Swan Hotel like noodles, the night
// before the world's fussiest critic checks in. By night the roses faint; at midnight a green smell crawls out of every drain
// (wallpaper peels, the cake leans away, the goldfish holds its breath). Forty bottles of perfume make it roses dipped in a
// garbage truck, and a sewer mouse climbs out of sink twelve and orders room service. The bend keeps a little cup of water
// trapped inside: that puddle is a cork. Pipes back by dawn; she sniffs — five stars. Bubbles the pig gets his bubble bath.
// Real why: the U-bend (trap) under a sink always holds water, which seals the drain so sewer gas can't rise into the room.
import { TOTAL, LINES, wf } from './sinkbend_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, POSH, CRITIC, GUESTS = [], PIG, MOUSE, SINKS = [], ROSES = [], CAKE, PEEL, FISH, BOTTLES = [], PILE, CARD, BILL, FOAM = [], XR = {}, CLOCKH, WIN = [];
const SX = [-3.3, -1.1, 1.1, 3.3];   // sink x positions on the back wall (z = -3.6)
const SZ = -3.35;
const SUITE = 40;                    // honeymoon suite offset (x)
const TUB = [SUITE + 0.6, 0, -1.8];

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { STRAIGHT0: W(0, 'straightened'), PIPES0: W(0, 'pipes'), NIGHT: W(0, 'night'), ROSES: W(0, 'roses'), FAINT: W(0, 'fainted'), CRITIC: W(1, 'critic'), SNIFF1: W(1, 'sniff'), CLOSE: W(1, 'close'),
      GREAT2: W(2, 'great'), YANK: W(2, 'yanking'), NOODLES: W(2, 'noodles'), BUBBLES3: W(3, 'bubbles'), PIG: W(3, 'pig'), BATH3: W(3, 'bubble'), SUITE: W(3, 'honeymoon'),
      MIDNIGHT: W(4, 'midnight'), GREEN: W(4, 'green'), CRAWLED: W(4, 'crawled'), DRAIN: W(4, 'drain'), PEELED: W(5, 'peeled'), CAKE: W(5, 'cake'), LEANED: W(5, 'leaned'), GOLDFISH: W(5, 'goldfish'), BREATH: W(5, 'breath'),
      POURED: W(6, 'poured'), FORTY: W(6, 'forty'), PERFUME: W(6, 'perfume'), ROSES7: W(7, 'roses'), GARBAGE: W(7, 'garbage'), WORSE: W(8, 'worse'), MOUSE: W(8, 'mouse'), CLIMBED: W(8, 'climbed'), TWELVE: W(8, 'twelve'), ORDERED: W(8, 'ordered'), SERVICE: W(8, 'service'),
      SQUEAK: W(9, 'squeaked'), NOSE: W(9, 'nose'), WIGGLE: W(10, 'wiggle'), BEND: W(11, 'bend'), CUP: W(11, 'cup'), WATER: W(11, 'water'), PUDDLE: W(12, 'puddle'), CORK: W(12, 'cork'), CLIMB12: W(12, 'climb'),
      BENT: W(13, 'bent'), TAXI: W(13, 'taxi'), SNIFFED: W(14, 'sniffed'), FIVE: W(14, 'five'), STARS: W(14, 'stars'), BUB15: W(15, 'bubbles'), BATH15: W(15, 'bath'), MOUSE15: W(15, 'mouse'), BILL15: W(15, 'bill') };
    const canvasTex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
    const damask = (base, ink) => canvasTex(256, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); g.strokeStyle = ink; g.lineWidth = 4; for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { const ox = x + (y % 128 ? 32 : 0); g.beginPath(); g.ellipse(ox, y + 32, 12, 22, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(ox, y + 32, 4, 0, 7); g.fillStyle = ink; g.fill(); } }, [6, 2]);
    const check = (a, b) => canvasTex(256, 256, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 32, y * 32, 32, 32); } }, [7, 7]);
    const nightTex = canvasTex(128, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#0a1430'); gr.addColorStop(1, '#2a3a70'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.fillStyle = '#fff6cc'; for (let k = 0; k < 40; k++) g.fillRect(hash(k) * 128, hash(k + 9) * 80, 1.5, 1.5); g.fillStyle = '#ffd890'; for (let k = 0; k < 10; k++) g.fillRect(10 + k * 11, 96 + (k % 3) * 6, 5, 7); });
    const hang = (t, w, h, x, y, z, ry, o, P) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), S.textMat(t, o)); p.position.set(x, y, z); p.rotation.y = ry; P.add(p); return p; };
    const trim = K.paint('#f4e8c8', { rough: 0.4 }), gold = K.gold({ rough: 0.3 }), porc = K.paint('#f8f6f0', { rough: 0.12 });
    // ---------- a grand room (open front) ----------
    const room = (ox, o) => { const G = K.group(); const wp = K.toon({ color: '#ffffff', map: damask(...o.paper), kind: 'plaster', amt: 0.12 }), wain = K.mat('wood', o.wain, { detail: 0.5 });
      K.slab(ox - 5.2, ox + 5.2, -0.1, 0.012, -3.9, 5, K.toon({ color: '#ffffff', map: check(...o.floor), kind: 'grime', amt: 0.15 }), G, false);
      K.slab(ox - 5.2, ox + 5.2, 0, 3.8, -4.1, -3.9, wp, G);
      for (const s of [-1, 1]) { const x = ox + s * 5.3; K.slab(x - 0.1, x + 0.1, 0, 3.8, -4.1, 5, wp, G);
        // a tall window in each side wall with a night view
        K.slab(x - 0.12, x + 0.12, 1.0, 1.08, -0.6, 1.0, trim, G); K.slab(x - 0.12, x + 0.12, 3.0, 3.08, -0.6, 1.0, trim, G);
        const w = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.9), new THREE.MeshBasicMaterial({ map: nightTex })); w.position.set(x - s * 0.12, 2.04, 0.2); w.rotation.y = -s * Math.PI / 2; w.userData.ndSkip = true; G.add(w); WIN.push(w);
        for (const z of [-0.85, 1.25]) K.rbox(0.1, 2.6, 0.45, 0.04, K.toon({ color: o.curtain, kind: 'fabric', amt: 0.3 }), x - s * 0.18, 1.9, z, G); }
      for (const [a, b] of [[-5.2, 5.2]]) { K.slab(ox + a, ox + b, 0, 1.0, -3.92, -3.85, wain, G); K.slab(ox + a, ox + b, 1.0, 1.07, -3.93, -3.82, trim, G); K.slab(ox + a, ox + b, 3.6, 3.8, -3.95, -3.75, trim, G); }
      for (const x of [-5.2, 5.12]) { K.slab(ox + x, ox + x + 0.08, 0, 1.0, -3.9, 5, wain, G); K.slab(ox + x - 0.01, ox + x + 0.09, 1.0, 1.07, -3.9, 5, trim, G); }
      K.slab(ox - 5.4, ox + 5.4, 3.8, 3.95, -4.1, 5, K.paint(o.ceil, { rough: 0.6 }), G, false);
      for (let x = -4.5; x <= 4.5; x += 1.5) K.slab(ox + x - 0.06, ox + x + 0.06, 3.65, 3.8, -3.9, 5, trim, G, false);
      // chandelier
      { const c = K.group(G); c.position.set(ox, 3.0, 0.4); K.cyl(0.02, 0.02, 0.8, gold, 0, 0.0, 0, c, 6); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.03, 8, 30), gold); ring.rotation.x = Math.PI / 2; c.add(ring);
        for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; K.cyl(0.03, 0.03, 0.12, porc, Math.cos(a) * 0.55, 0, Math.sin(a) * 0.55, c, 8); const b = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe8b0' })); b.position.set(Math.cos(a) * 0.55, 0.16, Math.sin(a) * 0.55); b.userData.ndSkip = true; c.add(b);
          const cr = K.cyl(0.0, 0.025, 0.12, K.glass ? K.glass() : porc, Math.cos(a + 0.4) * 0.48, -0.16, Math.sin(a + 0.4) * 0.48, c, 6); cr.rotation.x = Math.PI; } }
      // rug runner + framed swan paintings
      K.cyl(1.3, 1.3, 0.02, K.toon({ color: o.rug[0], kind: 'fabric', amt: 0.3 }), ox, 0, 1.2, G, 48); K.cyl(1.05, 1.05, 0.025, K.toon({ color: o.rug[1], kind: 'fabric' }), ox, 0, 1.2, G, 48); K.cyl(0.8, 0.8, 0.03, K.toon({ color: o.rug[0], kind: 'fabric' }), ox, 0, 1.2, G, 48);
      return G;
    };
    // ================= the Grand Swan washroom-lobby (night) =================
    const G = room(0, { paper: ['#7a1e2a', '#c8a050'], floor: ['#1a1a1e', '#f0ece4'], wain: '#3a2418', curtain: '#c8a050', ceil: '#3a2a22', rug: ['#2a4a6a', '#c8a050'] });
    hang('GRAND SWAN HOTEL', 3.2, 0.5, 0, 3.35, -3.84, 0, { bg: '#2a1a12', fg: '#e8c870', w: 800, h: 120 }, G);
    // four wall-hung sinks with gold mirrors, soap dishes, little number plaques (sink twelve!)
    SX.forEach((x, k) => { K.rbox(0.9, 0.18, 0.55, 0.08, porc, x, 0.9, SZ, G); K.cyl(0.32, 0.26, 0.1, K.paint('#e8e6e0', { rough: 0.1 }), x, 0.92, SZ + 0.02, G, 24);
      K.rbox(0.88, 1.15, 0.06, 0.06, gold, x, 1.95, -3.84, G); K.rbox(0.74, 1.0, 0.02, 0.02, K.paint('#9ab0c0', { rough: 0.02, metal: 0.9 }), x, 1.95, -3.8, G);
      hang(['9', '10', '11', '12'][k], 0.2, 0.2, x, 2.65, -3.83, 0, { bg: '#e8c870', fg: '#2a1a12', w: 64, h: 64 }, G);
      K.rbox(0.18, 0.04, 0.1, 0.02, gold, x + 0.32, 1.0, SZ - 0.15, G); K.sphere(0.04, K.paint(['#f08aa8', '#7ae8c8', '#f2c230', '#a8c8f8'][k], { rough: 0.3 }), x + 0.32, 1.05, SZ - 0.15, G, 1.4, 0.6, 1);
      const sp = K.cyl(0.025, 0.025, 0.2, gold, x, 1.0, SZ - 0.18, G, 10); void sp; });
    // the old bent pipes pile (all 300!) in the corner
    PILE = K.group(G); { const cu = K.chrome(); for (let k = 0; k < 24; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 8, 16, Math.PI), cu); t.position.set(-4.4 + hash(k) * 0.9, 0.08 + Math.floor(k / 6) * 0.1, -2.6 + hash(k + 3) * 0.9); t.rotation.set(hash(k + 1) * 3, hash(k + 2) * 3, 0); PILE.add(t); } }
    hang('OLD BENDS|(SILLY)', 0.7, 0.4, -4.2, 0.95, -1.75, 0.6, { bg: '#f4ead2', fg: '#7a1e2a', w: 200, h: 114 }, G);
    // roses on a pedestal (they faint), wedding cake cart, goldfish bowl, reception desk + bell, palms, grandfather clock, critic easel
    K.cyl(0.25, 0.3, 1.0, K.mat('rock', '#e8e0d0', { detail: 0.3 }), -4.0, 0, 0.6, G, 20); K.cyl(0.14, 0.1, 0.35, K.glass ? K.glass() : porc, -4.0, 1.0, 0.6, G, 16);
    for (let k = 0; k < 6; k++) { const r = K.group(sc); r.position.set(-4.0 + (k % 3 - 1) * 0.05, 1.3, 0.6 + (k > 2 ? 0.05 : -0.05)); K.cyl(0.008, 0.008, 0.45, K.paint('#3a7a3a'), 0, 0, 0, r, 6); K.sphere(0.07, K.paint('#c8203a', { rough: 0.4 }), 0, 0.48, 0, r); K.sphere(0.05, K.paint('#3a7a3a'), 0.05, 0.25, 0, r, 1.4, 0.4, 1); r.userData.a = (k - 2.5) * 0.12; ROSES.push(r); }
    CAKE = K.group(sc); { K.rbox(0.9, 0.7, 0.6, 0.05, K.mat('wood', '#8a5a34'), 0, 0.35, 0, CAKE); for (let k = 0; k < 4; k++) { K.cyl(0.32 - k * 0.07, 0.32 - k * 0.07, 0.22, K.paint('#f8f2e8', { rough: 0.5 }), 0, 0.72 + k * 0.22, 0, CAKE, 24); const fr = new THREE.Mesh(new THREE.TorusGeometry(0.32 - k * 0.07, 0.025, 6, 24), K.paint('#f08aa8', { rough: 0.5 })); fr.rotation.x = Math.PI / 2; fr.position.y = 0.72 + k * 0.22; CAKE.add(fr); }
      K.sphere(0.06, K.paint('#c8203a'), 0, 1.66, 0, CAKE); } CAKE.position.set(-3.4, 0, 2.4);
    { const t = K.group(G); t.position.set(2.2, 0, 1.9); K.cyl(0.35, 0.35, 0.04, K.mat('wood', '#6a3a22'), 0, 0.8, 0, t, 24); K.cyl(0.05, 0.12, 0.8, K.mat('wood', '#4a2a18'), 0, 0, 0, t, 10); }
    { const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), new THREE.MeshPhysicalMaterial({ color: '#cfeaf8', transparent: true, opacity: 0.35, roughness: 0.05 })); b.position.set(2.2, 1.04, 1.9); sc.add(b); }
    FISH = K.group(sc); { K.sphere(0.06, K.paint('#f08a24', { rough: 0.3 }), 0, 0, 0, FISH, 1.3, 1, 0.8); const tl = K.cyl(0.0, 0.05, 0.07, K.paint('#f08a24'), 0, 0, 0, FISH, 3); tl.rotation.z = Math.PI / 2; tl.position.set(-0.1, 0, 0); for (const s of [-1, 1]) K.sphere(0.012, K.paint('#1a1a1a'), 0.06, 0.02, s * 0.03, FISH); } FISH.position.set(2.2, 1.02, 1.9);
    { const d = K.group(G); d.position.set(4.0, 0, 0.6); K.rbox(1.2, 1.05, 2.4, 0.06, K.mat('wood', '#5a2a1e', { detail: 0.4 }), 0, 0.53, 0, d); K.rbox(1.3, 0.06, 2.5, 0.03, K.paint('#2a1a12', { rough: 0.3 }), 0, 1.08, 0, d);
      K.sphere(0.09, gold, -0.3, 1.12, -0.6, d, 1, 0.7, 1); hang('RECEPTION', 1.8, 0.3, -0.61, 0.75, 0, -Math.PI / 2, { bg: '#5a2a1e', fg: '#e8c870', w: 512, h: 86, border: false }, d);
      for (let k = 0; k < 12; k++) K.rbox(0.08, 0.14, 0.02, 0.01, gold, 0.5 + 0, 2.0 + Math.floor(k / 6) * 0.3, -0.8 + (k % 6) * 0.3, d); }
    for (const [x, z] of [[-4.6, -3.0], [4.6, -3.0], [-4.6, 3.6]]) { const p = K.group(G); p.position.set(x, 0, z); K.cyl(0.25, 0.2, 0.45, K.paint('#c86a3a', { rough: 0.5 }), 0, 0, 0, p, 16); for (let k = 0; k < 7; k++) { const l = K.sphere(0.18, K.toon({ color: '#3f7a3a', kind: 'fabric' }), Math.cos(k) * 0.2, 0.7 + (k % 3) * 0.25, Math.sin(k) * 0.2, p, 1.6, 0.4, 0.8); l.rotation.z = Math.cos(k) * 0.6; } }
    { const c = K.group(G); c.position.set(-4.7, 0, -1.0); K.rbox(0.6, 2.3, 0.4, 0.05, K.mat('wood', '#4a2a18'), 0, 1.15, 0, c); const face = K.cyl(0.22, 0.22, 0.04, porc, 0, 0, 0, c, 28); face.rotation.z = Math.PI / 2; face.position.set(0.3, 1.85, 0);
      CLOCKH = K.group(c); CLOCKH.position.set(0.33, 1.85, 0); K.rbox(0.01, 0.17, 0.02, 0.005, K.paint('#1a1a1a'), 0, 0.08, 0, CLOCKH); }
    { const e = S.board('CRITIC VISIT|TOMORROW · ONE SNIFF', 1.4, 0.8, { frame: '#c8a050', bg: '#2a1a12', fg: '#e8c870' }, G); e.position.set(-1.4, -0.6, 3.4); e.rotation.y = 0.3; }
    { const e = S.board('HOTELS SHE|CLOSED: 12', 0.9, 0.6, { frame: '#7a1e2a', bg: '#f4ead2', fg: '#7a1e2a' }, G); e.position.set(-0.2, -0.9, 3.6); e.rotation.y = 0.2; }
    // extra set dressing: sconces, side-wall paintings, luggage cart, bench, towels, WET FLOOR sign, coat rack, confetti
    for (const x of [-4.4, -2.2, 0, 2.2, 4.4]) { K.rbox(0.12, 0.25, 0.1, 0.04, gold, x, 2.75, -3.82, G); const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe0a0' })); b.position.set(x, 2.92, -3.76); b.userData.ndSkip = true; G.add(b); }
    for (const [z, c, t] of [[-2.6, '#2a4a6a', 'SWAN|LAKE'], [2.6, '#7a4a2a', 'FOUNDER|1899'], [3.8, '#2a5a3a', 'NO|SMELLS']]) for (const s of [-1, 1]) { K.rbox(0.06, 0.8, 0.65, 0.02, gold, s * 5.15, 2.3, z, G); hang(t, 0.52, 0.66, s * 5.1, 2.3, z, -s * Math.PI / 2, { bg: c, fg: '#fbf6ea', w: 140, h: 180 }, G); }
    { const lc = K.group(G); lc.position.set(3.2, 0, 3.4); K.rbox(1.2, 0.06, 0.6, 0.02, gold, 0, 0.35, 0, lc); for (const x of [-0.55, 0.55]) { K.cyl(0.02, 0.02, 1.6, gold, x, 0.35, 0, lc, 6); } const bar = K.cyl(0.02, 0.02, 1.1, gold, 0, 0, 0, lc, 6); bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.95, 0); for (let k = 0; k < 4; k++) K.rbox(0.45, 0.32, 0.22, 0.05, K.paint(['#7a2a2a', '#2a5a7a', '#c8a050', '#3a6a3a'][k], { rough: 0.4 }), -0.3 + (k % 2) * 0.55, 0.55 + Math.floor(k / 2) * 0.34, 0, lc); for (let k = 0; k < 4; k++) K.cyl(0.05, 0.05, 0.03, K.paint('#1a1a1a'), (k % 2 ? 0.5 : -0.5), 0.0, (k > 1 ? 0.25 : -0.25), lc, 10); }
    { const bn = S.bench(G); bn.position.set(-4.6, 0, 1.8); bn.rotation.y = Math.PI / 2; }
    SX.forEach((x) => { K.cyl(0.015, 0.015, 0.5, gold, 0, 0, 0, G, 6).position.set(x + 0.5, 1.3, -3.82); K.rbox(0.3, 0.45, 0.05, 0.03, K.toon({ color: '#f4efe4', kind: 'fabric' }), x + 0.62, 1.15, -3.78, G); });
    { const w = K.group(G); w.position.set(2.9, 0, -1.4); for (const s of [-1, 1]) { const l = K.rbox(0.45, 0.85, 0.03, 0.03, K.paint('#f2c230', { rough: 0.4 }), 0, 0.42, s * 0.12, w); l.rotation.x = s * 0.25; } hang('WET|FLOOR', 0.36, 0.3, 0, 0.5, 0.17, 0, { bg: '#f2c230', fg: '#1a1a1a', w: 100, h: 84, border: false }, w); }
    { const cr = K.group(G); cr.position.set(4.6, 0, 3.0); K.cyl(0.03, 0.05, 1.9, K.mat('wood', '#4a2a18'), 0, 0, 0, cr, 8); for (let k = 0; k < 3; k++) { const h = K.sphere(0.16, K.paint(['#1a1a1a', '#7a2a2a', '#c8a050'][k], { rough: 0.5 }), Math.cos(k * 2) * 0.18, 1.85 - k * 0.15, Math.sin(k * 2) * 0.18, cr, 1, 0.6, 1); void h; } }
    K.leafLitter(-4.6, 4.6, -1.0, 4.5, 900, 0.02, ['#f08aa8', '#f2c230', '#7ae8c8', '#ffffff', '#c8a8f8']);
    K.leafLitter(SUITE - 4.6, SUITE + 4.6, -3.0, 4.0, 900, 0.02, ['#c8203a', '#f08aa8', '#ffffff']);
    // the peeling wallpaper strip (left wall)
    PEEL = K.group(sc); { const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.6), K.paint('#e8dcc0', { rough: 0.9 })); patch.position.set(-4.6, 2.25, -3.885); sc.add(patch); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.6), K.toon({ color: '#ffffff', map: damask('#7a1e2a', '#c8a050'), kind: 'plaster' })); m.material.side = THREE.DoubleSide; m.position.set(-0.55, -1.3, 0); PEEL.add(m); } PEEL.position.set(-4.05, 3.55, -3.86);
    // the hero prop: the chrome U-bend under each sink (straight pipe after Posh), animated per sink
    const cu = K.chrome();
    SX.forEach((x, k) => { const g = K.group(sc); g.position.set(x, 0.82, SZ);
      const tail = K.cyl(0.035, 0.035, 0.25, cu, 0, -0.25, 0, g, 12); void tail;
      const bend = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 10, 20, Math.PI), cu); bend.rotation.z = Math.PI; bend.position.set(0.11, -0.25, 0); g.add(bend);
      const up = K.cyl(0.035, 0.035, 0.18, cu, 0.22, -0.25, 0, g, 12); void up; const arm = K.cyl(0.035, 0.035, 0.3, cu, 0.22, -0.07, 0, g, 12); arm.rotation.x = Math.PI / 2; arm.position.set(0.22, -0.08, -0.15);
      const nut = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.015, 8, 16), gold); nut.rotation.x = Math.PI / 2; nut.position.set(0, -0.25, 0); g.add(nut);
      const straight = K.cyl(0.035, 0.035, 0.8, cu, 0, -0.82, 0, g, 12); const s2 = []; s2.push(straight);
      SINKS.push({ g, bend: [bend, up, arm], straight: s2, drain: [x, 0.92, SZ + 0.02] }); });
    // perfume bottles on a cart
    { const c = K.group(sc); c.position.set(0.0, 0, -2.3); K.rbox(1.2, 0.06, 0.6, 0.02, gold, 0, 0.8, 0, c); for (const y of [0.3]) K.rbox(1.2, 0.04, 0.6, 0.02, gold, 0, y, 0, c); for (const [sx, sz] of [[-0.55, -0.25], [0.55, -0.25], [-0.55, 0.25], [0.55, 0.25]]) K.cyl(0.015, 0.015, 0.8, gold, sx, 0, sz, c, 6);
      for (let k = 0; k < 24; k++) { const b = K.group(c); b.position.set(-0.5 + (k % 8) * 0.14, 0.83 + (k >= 16 ? -0.5 : 0), -0.2 + Math.floor((k % 16) / 8) * 0.3); K.cyl(0.045, 0.045, 0.14, K.paint(['#f08aa8', '#a85ad8', '#f2c230', '#7ae8c8'][k % 4], { rough: 0.08, metal: 0.1 }), 0, 0, 0, b, 12); K.sphere(0.03, gold, 0, 0.17, 0, b); BOTTLES.push(b); }
      BOTTLES.cart = c; }
    // room service card + the bill
    CARD = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.22), S.textMat('ROOM SERVICE|1 CHEESE|SINK 12', { bg: '#fdf6e4', fg: '#7a1e2a', w: 256, h: 176 })); CARD.material.side = THREE.DoubleSide; sc.add(CARD);
    BILL = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.6), S.textMat('BILL|CHEESE $40|BATH $9|TOTAL $49', { bg: '#fdf6e4', fg: '#2a1a12', w: 200, h: 400 })); BILL.material.side = THREE.DoubleSide; sc.add(BILL);
    // ================= honeymoon suite: pink damask, heart bed, clawfoot tub =================
    const Gs = room(SUITE, { paper: ['#d88aa0', '#f4d8a0'], floor: ['#c86a7a', '#f4ead8'], wain: '#7a3a4a', curtain: '#f4efe4', ceil: '#5a2a3a', rug: ['#c8203a', '#f4d8a0'] });
    hang('HONEYMOON SUITE', 2.6, 0.45, SUITE, 3.35, -3.84, 0, { bg: '#7a1e3a', fg: '#ffe0e8', w: 700, h: 120 }, Gs);
    { const b = K.group(Gs); b.position.set(SUITE - 3.0, 0, -2.2); K.rbox(2.2, 0.5, 1.8, 0.1, K.toon({ color: '#f4efe4', kind: 'fabric' }), 0, 0.45, 0, b); K.rbox(2.3, 0.2, 1.9, 0.08, K.mat('wood', '#7a3a2a'), 0, 0.15, 0, b);
      for (const s of [-1, 1]) K.sphere(0.5, K.paint('#c8203a', { rough: 0.4 }), s * 0.32, 1.4, -0.85, b, 1, 1, 0.2); const tip = K.cyl(0.0, 0.62, 0.7, K.paint('#c8203a', { rough: 0.4 }), 0, 0, 0, b, 4); tip.rotation.z = Math.PI; tip.rotation.y = Math.PI / 4; tip.position.set(0, 1.25, -0.85); tip.scale.z = 0.25;
      for (const x of [-0.6, 0.6]) K.rbox(0.6, 0.18, 0.4, 0.08, K.toon({ color: '#f8d8e0', kind: 'fabric' }), x, 0.8, -0.6, b); }
    for (let k = 0; k < 4; k++) { const fr = K.rbox(0.06, 0.6, 0.5, 0.02, gold, SUITE + 5.18, 2.2, -2.6 + k * 0.8, Gs); void fr; hang(['ME', 'YOU', 'US', 'DUCK'][k], 0.4, 0.5, SUITE + 5.14, 2.2, -2.6 + k * 0.8, -Math.PI / 2, { bg: '#f8e0e8', fg: '#7a1e3a', w: 100, h: 124 }, Gs); }
    { const t = K.group(Gs); t.position.set(SUITE + 3.0, 0, -2.8); K.cyl(0.2, 0.2, 0.9, K.mat('wood', '#7a3a2a'), 0, 0, 0, t, 16); K.sphere(0.25, K.paint('#f4c8d8', { rough: 0.3 }), 0, 1.1, 0, t); }
    { const T2 = K.group(sc); T2.position.set(...TUB); const en = K.paint('#f8f6f0', { rough: 0.1 });
      const tubm = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 1.0, 8, 24), en); tubm.rotation.z = Math.PI / 2; tubm.scale.set(1, 1, 1.2); tubm.position.y = 0.7; T2.add(tubm);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 8, 32), gold); rim.scale.set(1.5, 1, 1.08); rim.rotation.x = Math.PI / 2; rim.position.y = 1.05; T2.add(rim);
      const water = K.cyl(0.42, 0.42, 0.04, K.paint('#bfe4ff', { rough: 0.05, metal: 0.2 }), 0, 0.95, 0, T2, 28); water.scale.set(1.6, 1, 1.15);
      for (const [x, z] of [[-0.6, -0.35], [0.6, -0.35], [-0.6, 0.35], [0.6, 0.35]]) { K.sphere(0.08, gold, x, 0.18, z, T2); K.cyl(0.03, 0.05, 0.25, gold, x, 0.18, z, T2, 8); }
      K.cyl(0.03, 0.03, 0.5, gold, -0.85, 1.0, 0, T2, 8); const sp = K.cyl(0.03, 0.03, 0.25, gold, 0, 0, 0, T2, 8); sp.rotation.z = Math.PI / 2; sp.position.set(-0.75, 1.48, 0);
      for (let k = 0; k < 18; k++) { const b = K.sphere(0.1 + hash(k) * 0.08, K.paint('#ffffff', { rough: 0.25 }), -0.6 + hash(k + 1) * 1.2, 1.05, -0.35 + hash(k + 2) * 0.7, T2); FOAM.push(b); } }
    // ================= x-ray: the U-bend (water cork) vs a straight pipe =================
    XR.g = K.group(sc); XR.g.position.set(0, 0, 70); XR.g.scale.setScalar(0.6);
    { const bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.MeshBasicMaterial({ color: '#081226', fog: false })); bg.position.set(0, 2, -6); bg.userData.ndSkip = true; XR.g.add(bg); const gr = new THREE.GridHelper(20, 40, '#1e4a7a', '#12304e'); XR.g.add(gr); }
    const glassM = new THREE.MeshBasicMaterial({ color: '#7ae8ff', transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false });
    { const B = K.group(XR.g); B.position.set(-0.9, 0, 0); const v1 = K.cyl(0.18, 0.18, 1.4, glassM, 0, 2.0, 0, B, 20); void v1; const u = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.18, 12, 28, Math.PI), glassM); u.rotation.z = Math.PI; u.position.set(0.45, 2.0, 0); B.add(u); K.cyl(0.18, 0.18, 0.7, glassM, 0.9, 2.0, 0, B, 20); const arm = K.cyl(0.18, 0.18, 1.2, glassM, 0, 0, 0, B, 20); arm.rotation.z = Math.PI / 2; arm.position.set(1.5, 2.7, 0);
      const wtr = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.15, 12, 28, Math.PI * 0.62), new THREE.MeshBasicMaterial({ color: '#3a9aff' })); wtr.rotation.z = Math.PI + Math.PI * 0.19; wtr.position.set(0.45, 2.0, 0); B.add(wtr); XR.water = wtr; XR.bendG = B; }
    XR.smell = []; for (let k = 0; k < 8; k++) { const s = K.sphere(0.12, new THREE.MeshBasicMaterial({ color: '#8ad04a' }), 0, 0, 0, XR.g); XR.smell.push(s); }
    XR.cork = K.trace([[0.05, 1.35, 0.3], [-0.45, 1.25, 0.3], [-0.95, 1.35, 0.3]], { parent: XR.g, color: '#ffe86a', r: 0.03 });
    // lamps (4): chandelier, sink row, reception, the suite
    K.lamp(0, 2.7, 0.4, { color: '#ffc880', intensity: 11, distance: 12, glowS: 0.9 });
    K.lamp(0, 2.6, -2.6, { color: '#ffd090', intensity: 7, distance: 7, glowS: 0.01 });
    K.lamp(4.0, 2.2, 0.6, { color: '#ffb870', intensity: 6, distance: 7, glowS: 0.4 });
    K.lamp(SUITE, 2.7, -0.6, { color: '#ffc0a0', intensity: 11, distance: 12, glowS: 0.9 });
    // ================= cast =================
    POSH = K.stick({ jacket: '#2a2a40', pants: '#2a2a30', vest: '#c8a050', bowtie: '#7a1e2a', moustache: '#3a2418', glasses: true, hairStyle: 'short', hair: '#1a1a1a', collar: '#ffffff', pockets: true }, { key: 'posh' });
    CRITIC = K.stick({ jacket: '#4a6a5a', pants: '#2a2a30', hairStyle: 'bun', hair: '#3a2a1e', scarf: '#c8203a', glasses: '#1a1a1a', hat: 'beanie', hatColor: '#c8a050', collar: '#ffffff' }, { key: 'critic' });
    const gst = [{ jacket: '#7a4a9a', pants: '#2a2a30', hairStyle: 'curly', hair: '#8a5a34', bowtie: '#f2c230' }, { jacket: '#c0632a', pants: '#3a2a1e', hairStyle: 'ponytail', hair: '#1a1a1a', scarf: '#2a7a4a' }, { jacket: '#c8302a', pants: '#1a1a1a', hat: 'cap', cap: '#c8302a', bowtie: '#1a1a1a', badge: true }];
    gst.forEach((o, k) => GUESTS.push(K.stick(o, { key: 'guest' + k })));
    PIG = K.animal('pig', { name: 'bubbles', scale: 1.1 });
    MOUSE = K.animal('mouse', { name: 'mouse', scale: 1.8 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s), V3 = (x, y, z) => new THREE.Vector3(x, y, z);
    const SET = (f >= 355 && f < 474) || f >= 1356 ? 'suite' : f >= 1070 && f < 1227 ? 'xr' : 'hall';
    const dawn = f >= 1227;
    WIN.forEach((w) => { w.material.color.set(dawn ? '#ffd8b0' : '#ffffff'); });
    // ---------- pipes: straight (Posh) until he bends them back at dawn ----------
    SINKS.forEach((s, k) => { const back = f >= F.BENT - 6 + k * 6; const straight = !back && (f >= F.STRAIGHT0 - 6 + (k === 0 ? 0 : -40) || f < 0);
      let showBend = !straight; if (f < F.STRAIGHT0 - 4 && k === 0) showBend = true; // sink one is being straightened in the hook
      if (f >= 260 && f < 355 && k === 1) showBend = f < F.NOODLES - 4;          // the flashback yank
      s.bend.forEach((m) => { m.visible = showBend; }); s.straight.forEach((m) => { m.visible = !showBend; m.scale.y = 1; }); });
    // ---------- the smell: green clouds from every drain from midnight until the pipes go back; pink perfume ----------
    const smelly = f >= F.GREEN - 10 && f < F.BENT + 30 && SET === 'hall';
    if (smelly) SINKS.forEach((s, k) => K.steam(f, s.drain, { rate: 5, life: 70, size: 0.7, rise: 1.4, drift: [0.1 * (k - 1.5), 0.3], color: '#8ad04a', seed: k + 2, alpha: 0.7 }));
    if (f >= F.POURED - 4 && f < F.BENT + 30 && SET === 'hall') K.steam(f, [SX[1], 1.0, SZ + 0.1], { rate: 6, life: 60, size: 0.8, rise: 1.2, drift: [0.3, 0.4], color: '#f08ad0', seed: 9, alpha: 0.6 });
    // ---------- roses faint, wallpaper peels, cake leans, goldfish puffs ----------
    ROSES.forEach((r) => { const fa = sm(F.FAINT - 4, F.FAINT + 8, f) * (1 - sm(F.BENT, F.BENT + 40, f)); r.rotation.set(0, 0, r.userData.a + fa * (r.userData.a > 0 ? 1.3 : -1.3) + fa * 0.1 * Math.sin(f * 0.2)); });
    PEEL.rotation.set(0, 0, 0); PEEL.rotation.z = sm(F.PEELED - 6, F.PEELED + 8, f) * 0.75 * (1 - sm(F.BENT, F.BENT + 40, f));
    CAKE.rotation.x = sm(F.LEANED - 6, F.LEANED + 6, f) * 0.35 * (1 - sm(F.BENT, F.BENT + 40, f));
    { const puff = sm(F.BREATH - 6, F.BREATH + 2, f) * (1 - sm(F.BENT, F.BENT + 40, f)); FISH.scale.set(1 + puff * 0.6, 1 + puff * 0.6, 1 + puff * 0.6); FISH.position.set(2.2 + Math.sin(f * 0.08) * 0.08 * (1 - puff), 1.02, 1.9 + Math.cos(f * 0.08) * 0.08 * (1 - puff)); FISH.rotation.y = f * 0.08 * (1 - puff); }
    if (SET === 'hall') { CLOCKH.rotation.x = f >= F.MIDNIGHT - 10 && !dawn ? 0 : dawn ? Math.PI : 1.6; }
    // perfume bottles tip into sink 10 one after another
    BOTTLES.forEach((b, k) => { const t0 = F.POURED - 6 + k * 2; const u = sm(t0, t0 + 10, f); b.visible = f < t0 + 14 || f >= F.BENT; b.rotation.z = u * 2.2; });
    PILE.visible = f >= 260;
    // ---------- Bubbles the pig ----------
    { let x = SUITE + 2.2, z = -0.8, y = 0, yaw = -1.8, mode = 'stand', expr = 'sad';
      if (f < 355) { x = 3.0; z = 2.8; yaw = -2.4; mode = f >= F.FAINT ? 'stand' : 'eat'; expr = f >= F.FAINT ? 'shock' : 'happy'; }
      else if (f < 474) { const u = sm(F.BATH3 - 10, F.SUITE, f); x = lerp(SUITE + 2.6, TUB[0] + 1.3, u); z = lerp(0.6, TUB[2] + 0.5, u); mode = u > 0 && u < 1 ? 'walk' : 'beg'; expr = 'happy'; yaw = -2.2; }
      else if (f < 1356) { x = 3.4; z = 2.6; yaw = -2.6; mode = smelly ? 'sit' : 'stand'; expr = smelly ? 'sad' : 'happy'; if (f >= F.GARBAGE - 4 && f < 830) expr = 'shock'; }
      else { const u = sm((TOTAL - 23), (TOTAL - 7), f); x = lerp(TUB[0] + 1.6, TUB[0], u); z = lerp(TUB[2] + 0.6, TUB[2], u); y = Math.sin(Math.PI * u) * 0.9 + u * 0.55; mode = u <= 0 ? 'beg' : u < 1 ? 'jump' : 'sit'; expr = 'happy'; yaw = -1.6; if (f >= TOTAL - 8) expr = 'happy'; }
      PIG.set(f, { mode, x, y, z, yaw, expr, speed: 0.8 }); PIG.root.visible = (SET === 'suite') === (f >= 355 && f < 474 || f >= 1356) && SET !== 'xr'; }
    FOAM.forEach((b, k) => { const sp = f >= (TOTAL - 7) ? e3((f - TOTAL + 7) / 8) : 0; b.scale.setScalar(1 + sp * 0.6 + 0.08 * Math.sin(f * 0.2 + k)); b.position.y = 1.05 + sp * (0.2 + hash(k) * 0.5) * Math.max(0, 1 - (f - TOTAL + 7) / 30); });
    // ---------- the sewer mouse ----------
    { const vis = (f >= F.CLIMBED - 10 && f < 1070) || f >= 1356; let x = SX[3], y = 0.92, z = SZ + 0.05, yaw = 0.2, mode = 'stand', expr = 'happy';
      if (f < 1070) { const u = sm(F.CLIMBED - 10, F.CLIMBED + 8, f); y = lerp(0.75, 0.98, u); if (f >= F.ORDERED - 6) { const u2 = sm(F.ORDERED - 6, F.ORDERED + 10, f); x = lerp(SX[3], 3.5, u2); z = lerp(SZ + 0.05, -0.2, u2); y = lerp(0.98, 1.11, u2) + Math.sin(Math.PI * u2) * 0.4; mode = u2 < 1 ? 'jump' : 'sit'; yaw = 1.2; } }
      else { x = TUB[0] - 1.4; z = TUB[2] + 0.9; y = 0; yaw = 0.6; mode = 'sit'; expr = f >= F.BILL15 ? 'shock' : 'happy'; }
      MOUSE.set(f, { mode, x, y, z, yaw, expr }); MOUSE.root.visible = vis;
      const hp = MOUSE.head.getWorldPosition(V3(0, 0, 0)); CARD.visible = vis && f < 1070 && f >= F.ORDERED - 6; CARD.position.set(hp.x + 0.15, hp.y + 0.05, hp.z + 0.12); CARD.rotation.y = 0.4;
      BILL.visible = vis && f >= 1356; BILL.position.set(hp.x + 0.12, hp.y - 0.1, hp.z + 0.18); BILL.rotation.set(0, 0.5, 0); BILL.scale.y = 1 + sm(F.BILL15 - 4, F.BILL15 + 6, f) * 1.2; }
    // ---------- Posh ----------
    { let x = f < 140 ? SX[0] - 0.62 : SX[0] + 0.75, z = f < 140 ? -2.85 : -2.6, yaw = f < 140 ? 1.7 : -2.6, k, y = 0, vis = SET === 'hall';
      if (f < 140) k = [[0, 'crouch', { expr: 'grin', R: [0.55, 0.25, 'open'], L: [0.5, 0.3, 'open'] }], [F.STRAIGHT0, 'grab', { expr: 'gloat' }], [F.PIPES0 + 8, 'cheer', { expr: 'proud' }], [F.ROSES, 'idle', { expr: 'smile' }], [F.FAINT, 'shock', { expr: 'shock' }]];
      else if (f < 260) { x = 1.0; z = 2.4; yaw = -1.2; k = [[140, 'reach', { expr: 'nervous', R: [0.5, 0.2, 'open'], scribble: 1 }], [F.CRITIC, 'point', { expr: 'nervous' }], [F.SNIFF1 - 3, 'scared', { expr: 'scared' }]]; }
      else if (f < 355) { x = SX[1] + 0.7; z = -2.6; yaw = -2.4; k = [[260, 'cheer', { expr: 'laugh', talk: true }], [F.YANK - 3, 'grab', { expr: 'gloat' }], [F.NOODLES, 'celebrate', { expr: 'proud' }]]; }
      else if (f < 668) { x = 0.6; z = 0.2; yaw = 0.3; k = [[474, 'idle', { expr: 'neutral' }], [F.GREEN, 'shock', { expr: 'shock' }], [F.PEELED, 'scared', { expr: 'scared' }], [F.GOLDFISH, 'facepalm', { expr: 'pained' }]]; }
      else if (f < 945) { x = SX[1] + 0.55; z = -2.4; yaw = -2.6; k = [[668, 'reach', { expr: 'nervous', R: [0.6, 0.3, 'open'] }], [F.FORTY, 'reach', { expr: 'grin', R: [0.6, 0.4, 'open'], scribble: 1 }], [F.GARBAGE - 3, 'shock', { expr: 'pained' }], [F.WORSE, 'scared', { expr: 'scared' }], [F.SERVICE, 'shock', { expr: 'shock' }]]; }
      else if (f < 1070) { x = -2.8; z = -0.8; yaw = 0.4; k = [[945, 'ears', { expr: 'pained', talk: true }], [F.SQUEAK, 'ears', { expr: 'nervous', talk: true }], [1018, 'think', { expr: 'confused' }], [F.WIGGLE, 'reach', { expr: 'excited', R: [0.6, -0.2, 'open'] }]]; if (f >= 1018) { x = -3.4; z = -1.0; yaw = -2.0; } }
      else if (f < 1356) { x = SX[Math.min(3, Math.floor((f - F.BENT) / 10 + 0.5))] + 0.55; if (f < F.BENT) x = SX[0] + 0.55; z = -2.5; yaw = -2.6; k = [[1227, 'hammer', { expr: 'stern' }], [F.TAXI, 'run', { expr: 'scared' }], [F.SNIFFED - 4, 'idle', { expr: 'nervous', sweat: true }], [F.FIVE, 'celebrate', { expr: 'laugh' }]]; if (f >= F.TAXI) { x = 1.6; z = 0.4; yaw = -0.6; } }
      else vis = false;
      if (f >= 1070 && f < 1227) vis = false;
      if (k) POSH.set(T.act(f, k, { seed: 3, blink: blink(3) }), { x, y, z, yaw }); POSH.root.visible = vis; }
    // ---------- the critic: walks in at dawn, sniffs, five stars ----------
    { const vis = SET === 'hall' && f >= F.TAXI - 4 && f < 1356; CRITIC.root.visible = vis;
      if (vis) { const u = sm(F.TAXI - 4, F.SNIFFED - 6, f); CRITIC.set(T.act(f, [[0, u < 1 ? 'walk' : 'idle', { expr: 'stern', R: [0.3, 0.4, 'book'] }], [F.SNIFFED - 3, 'think', { expr: 'stern', R: [0.3, 0.4, 'book'] }], [F.FIVE - 2, 'cheer', { expr: 'grin' }]], { seed: 6, blink: blink(6), phase: (f / 30 * 1.6) % 1 }), { x: lerp(-1.8, 0.2, u), z: lerp(4.2, 1.0, u), yaw: lerp(2.6, 2.2, u) }); } }
    // ---------- guests: flee holding their noses ----------
    GUESTS.forEach((g, k) => { const vis = SET === 'hall' && ((f >= 553 && f < 945) || (f >= 1310 && f < 1356)); g.root.visible = vis; if (!vis) return;
      const flee = f >= F.GARBAGE - 6 && f < 945; const bx = [-2.8, 1.0, 3.0][k], bz = [2.4, 2.6, 0.8][k];
      const x = flee ? bx + (f - F.GARBAGE + 6) * 0.03 * (k - 1) : bx, z = flee ? bz + (f - F.GARBAGE + 6) * 0.03 : bz;
      g.set(T.act(f, [[0, f >= 1310 ? 'clap' : flee ? 'run' : 'ears', { expr: f >= 1310 ? 'smile' : 'pained' }]], { seed: k + 20, blink: blink(k + 20), phase: (f / 30 * 2.2) % 1 }), { x, z, yaw: flee ? 0.2 : -2.6 + k * 0.4 }); });
    // ---------- x-ray ----------
    { const xr = SET === 'xr'; XR.g.visible = xr; const u = clamp((f - F.PUDDLE) / 40, 0, 1);
      XR.smell.forEach((s, k) => { const ph = ((f - 1070) * 0.02 + k / 8) % 1; const y = 0.3 + ph * 1.2; const bounce = f >= F.CORK - 10; s.position.set(-0.45 + Math.sin(k * 2 + f * 0.1) * 0.1, bounce ? 0.3 + Math.abs(Math.sin(ph * Math.PI * 2)) * 0.75 : y, Math.cos(k) * 0.1); s.scale.setScalar(0.8 + 0.3 * Math.sin(f * 0.2 + k)); s.visible = xr && f >= F.BEND; });
      XR.cork.show(sm(F.CORK - 6, F.CORK + 8, f)); XR.water.material.color.set(f >= F.WATER - 4 ? '#3a9aff' : '#1a4a80'); void u; }
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y, p.z], [p.x, p.y + h, p.z]]; };
    const pp = PIG.root.position, PIGP = [[pp.x - 0.7, pp.y, pp.z - 0.5], [pp.x + 0.7, pp.y + 1.0, pp.z + 0.5]];
    if (sh(0, 46)) {            // 1. hook: Posh yanks the U-bend under sink 9 straight (full, push)
      cam = K.fit([...P(POSH), [SX[0], 0.3, SZ], [SX[0], 1.6, SZ]], { yaw: lerp(64, 72, u), pitch: 10, fov: 40 * K.push(u, 0.06), margin: 1.15, maxDist: 4 });
    } else if (sh(46, 96)) {    // 2. glide along all the straight pipes (low dolly)
      cam = { pos: [lerp(-1.6, 2.8, e3(u)), 1.15, -0.8], look: [lerp(-1.0, 3.4, e3(u)), 0.65, SZ], fov: 44 }; dof = { focus: 2, cinf: 8 };
    } else if (sh(96, 140)) {   // 3. the roses faint (medium on the vase, Posh behind, shake)
      cam = ofs(K.fit([[-4.0, 0.9, 0.6], [-4.0, 2.0, 0.6], ...P(POSH)], { yaw: lerp(30, 38, u), pitch: 6, fov: 40, margin: 1.15, maxDist: 5 }), shk(F.FAINT, 0.03));
    } else if (sh(140, 200)) {  // 4. the critic sign: tomorrow (Posh nervous, polishing; wide)
      cam = K.fit([...P(POSH), [-1.4, 2.4, 3.4], [-0.2, 0, 3.6]], { yaw: lerp(70, 80, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 6 });
    } else if (sh(200, 260)) {  // 5. insert: HOTELS SHE CLOSED: 12 (push)
      cam = { pos: [-0.3, 0.75, 5.0 - 0.2 * u], look: [-0.2, 0.62, 3.6], fov: 40 }; dof = { focus: 1.5, cinf: 14 };
    } else if (sh(260, 310)) {  // 6. flashback: "Straight is great!" yanking the bends out like noodles (full)
      cam = K.fit([...P(POSH), [SX[1], 0.3, SZ], [SX[1], 2.4, SZ]], { yaw: lerp(56, 64, u), pitch: 8, fov: 40, margin: 1.2, maxDist: 5 });
    } else if (sh(310, 355)) {  // 7. low on the pipe going straight (insert-medium)
      cam = { pos: [SX[1] - 0.8, 0.6, SZ + 1.4 - 0.2 * u], look: [SX[1] + 0.1, 0.6, SZ], fov: 40 }; dof = { focus: 1.7, cinf: 12 };
    } else if (sh(355, 410)) {  // 8. MIST to the honeymoon suite: Bubbles wants a bubble bath (wide)
      cam = K.fit([...PIGP, [TUB[0] - 1.2, 0, TUB[2]], [TUB[0] + 1.2, 1.5, TUB[2]], [SUITE - 3, 1.6, -2.2]], { yaw: lerp(80, 90, u), pitch: 12, fov: 44, margin: 1.06, maxDist: 7 });
    } else if (sh(410, 474)) {  // 9. Bubbles begs at the empty tub (full, push)
      cam = K.fit([...PIGP, [TUB[0] - 1.0, 0, TUB[2]], [TUB[0] + 1.0, 1.3, TUB[2]]], { yaw: lerp(50, 44, u), pitch: 10, fov: 40 * K.push(u, 0.06), margin: 1.2, maxDist: 5 });
    } else if (sh(474, 515)) {  // 10. midnight: a green smell crawls out of every drain (wide hall)
      cam = K.fit([[-4.4, 0, -3.4], [4.4, 0, -3.4], [0, 2.8, -3.6], ...P(POSH)], { yaw: lerp(92, 86, u), pitch: 10, fov: 46, margin: 1.03, maxDist: 7 });
    } else if (sh(515, 556)) {  // 11. the drain close: tendrils rising (low, looking up)
      cam = { pos: [SX[2] + 0.3, 1.6, SZ + 1.2], look: [SX[2], 1.1, SZ], fov: 42 }; dof = { focus: 1.3, cinf: 12 };
    } else if (sh(556, 592)) {  // 12. the wallpaper peels (left wall, medium)
      cam = { pos: [-3.0, 1.9, -0.4 - 0.2 * u], look: [-4.5, 2.6, -3.5], fov: 44 }; dof = { focus: 3.2, cinf: 8 };
    } else if (sh(592, 625)) {  // 13. the cake leans away (full)
      cam = K.fit([[-2.4, 0, 1.6], [-1.6, 1.8, 1.6]], { yaw: lerp(30, 38, u), pitch: 6, fov: 40, margin: 1.5, maxDist: 4 });
    } else if (sh(625, 668)) {  // 14. the goldfish holds its breath (insert)
      cam = { pos: [2.2 + 0.25, 1.1, 1.9 + 0.95 - 0.1 * u], look: [2.2, 1.03, 1.9], fov: 40 }; dof = { focus: 0.95, cinf: 18 };
    } else if (sh(668, 750)) {  // 15. forty bottles of perfume down the drains (full)
      cam = K.fit([...P(POSH), [-0.5, 0, -2.3], [0.5, 1.2, -2.3], [SX[1], 2.4, SZ]], { yaw: lerp(70, 80, u), pitch: 10, fov: 42, margin: 1.12, maxDist: 6 });
    } else if (sh(750, 826)) {  // 16. roses in a garbage truck: guests flee, Bubbles shocked (wide crane)
      cam = K.fit([...GUESTS.flatMap((g) => P(g)), ...P(POSH), [3.4, 0, 2.6]], { yaw: lerp(96, 84, u), pitch: lerp(18, 12, u), fov: 46, margin: 1.05, maxDist: 8 });
    } else if (sh(826, 886)) {  // 17. it got worse: a sewer mouse climbs out of sink twelve (medium)
      cam = K.fit([[SX[3] - 0.4, 0.6, SZ], [SX[3] + 0.4, 1.6, SZ]], { yaw: lerp(76, 70, u), pitch: 14, fov: 40, margin: 1.5, maxDist: 3 }); dof = { focus: 2.2, cinf: 10 };
    } else if (sh(886, 945)) {  // 18. ...and orders room service at the desk bell (follow)
      cam = K.fit([[3.3, 0.9, -0.3], [3.8, 1.6, 0.4], [SX[3], 1.0, SZ]], { yaw: lerp(116, 124, u), pitch: 12, fov: 40, margin: 1.4, maxDist: 4 });
    } else if (sh(945, 1018)) { // 19. "Straight is great," holding his nose (medium close, he squeaks)
      const p = POSH.root.position; cam = K.fit([[p.x, 0.5, p.z], [p.x, 2.0, p.z]], { yaw: lerp(70, 64, u), pitch: 4, fov: 38, margin: 1.3, maxDist: 4 }); dof = { focus: 2.6, cinf: 10 };
    } else if (sh(1018, 1070)) {// 20. so why did the old pipes wiggle? the pile of 300 bends (full)
      cam = K.fit([...P(POSH), [-4.6, 0, -2.6], [-3.6, 1.2, -1.6]], { yaw: lerp(60, 70, u), pitch: 14, fov: 40, margin: 1.2, maxDist: 5 });
    } else if (sh(1070, 1146)) {// 21. x-ray: the bend keeps a cup of water (orbit)
      const g = XR.g.position, a = lerp(-0.3, 0.05, u); cam = { pos: [g.x - 0.1 + Math.sin(a) * 4.2, 1.2, g.z + Math.cos(a) * 4.2], look: [g.x - 0.1, 1.05, g.z], fov: 40 }; dof = { focus: 4.2, cinf: 7 };
    } else if (sh(1146, 1227)) {// 22. the puddle is a cork: the smell bounces off it (closer)
      const g = XR.g.position; cam = { pos: [g.x - 0.3, 1.0, g.z + lerp(3.0, 2.7, u)], look: [g.x - 0.3, 0.85, g.z], fov: 40 }; dof = { focus: 2.9, cinf: 9 };
    } else if (sh(1227, 1275)) {// 23. dawn: Posh bends all 300 back (fast glide along the sinks, sparks)
      cam = K.fit([...P(POSH), [SX[0], 0.4, SZ], [SX[3], 2.4, SZ]], { yaw: lerp(76, 96, u), pitch: 10, fov: 44, margin: 1.05, maxDist: 7 });
    } else if (sh(1275, 1317)) {// 24. the critic walks in from her taxi (full)
      cam = K.fit([...P(CRITIC), ...P(POSH)], { yaw: lerp(60, 70, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 7 });
    } else if (sh(1317, 1356)) {// 25. she sniffs. Five stars. (medium, punch on "five")
      cam = K.fit([...P(CRITIC), ...P(POSH)], { yaw: lerp(110, 104, u), pitch: 4, fov: 38 * K.punch(f, F.FIVE, 0.14, 6), margin: 1.2, maxDist: 5 });
    } else if (sh(1356, 1420)) {// 26. MIST: the suite — Bubbles at his bubble bath, the mouse with his bill (wide)
      cam = K.fit([...PIGP, ...P(MOUSE, 0.6), [TUB[0] - 1.2, 0, TUB[2]], [TUB[0] + 1.2, 1.6, TUB[2]]], { yaw: lerp(70, 78, u), pitch: 12, fov: 42, margin: 1.12, maxDist: 6 });
    } else {                    // 27. Bubbles cannonballs into the bubbles — ends on the splash
      cam = ofs(K.fit([[TUB[0] - 1.3, 0, TUB[2]], [TUB[0] + 1.6, 2.2, TUB[2] + 0.5], ...P(MOUSE, 0.6)], { yaw: lerp(56, 50, u), pitch: 10, fov: 40 * K.punch(f, (TOTAL - 7), 0.14, 6), margin: 1.12, maxDist: 5 }), shk((TOTAL - 7), 0.04));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (f >= 1227 && f < 1275) K.sparks(f, 1227, 1272, () => [POSH.root.position.x - 0.5, 0.6, SZ + 0.1], { dir: [0, 1, 0.6], rate: 4, speed: 2 });
    if (f >= F.STRAIGHT0 - 2 && f < 46) K.sparks(f, F.STRAIGHT0 - 2, F.STRAIGHT0 + 4, [SX[0], 0.6, SZ + 0.1], { dir: [0, 1, 0.6], rate: 4, speed: 2 });
    if (f >= (TOTAL - 7)) K.steam(f, [TUB[0], 1.2, TUB[2]], { rate: 14, life: 40, size: 0.9, rise: 1.5, color: '#ffffff', seed: 6, alpha: 0.85 });
    K.mist(f, 349, 12); K.mist(f, 468, 12); K.mist(f, 1064, 12); K.mist(f, 1221, 12); K.mist(f, 1350, 12);
    // ---------- graphics ----------
    K.badge(f, F.PIPES0, '300 PIPES · ALL STRAIGHT', { sx: 0.42, sy: 0.18 }, { icon: 'check', f1: 140 });
    K.badge(f, F.SNIFF1, '1 SNIFF = CLOSED', { sx: 0.42, sy: 0.18 }, { style: 'stamp', icon: 'warn', f1: 260 });
    K.badge(f, F.MIDNIGHT, '12:00 AM', { sx: 0.42, sy: 0.18 }, { icon: 'clock', f1: 556 });
    K.badge(f, F.FORTY, '40 PERFUMES', { sx: 0.42, sy: 0.18 }, { icon: 'drop', f1: 750 });
    K.badge(f, F.WATER, 'WATER CUP', { sx: 0.42, sy: 0.18 }, { icon: 'drop', f1: 1146 });
    K.badge(f, F.CORK, 'WATER = A CORK', { sx: 0.42, sy: 0.24 }, { style: 'stamp', icon: 'check', f1: 1227 });
    K.badge(f, F.BENT, '300 BENT BACK', { sx: 0.42, sy: 0.18 }, { icon: 'clock', f1: 1317 });
    K.badge(f, F.FIVE, '★★★★★', { sx: 0.42, sy: 0.2 }, { style: 'stamp', f1: 1356 });
    K.emote(f, F.FAINT, 'qbang', POSH, { dur: 26 });
    K.emote(f, F.SUITE - 4, 'heart', () => [PIG.root.position.x, PIG.root.position.y + 1.1, PIG.root.position.z], { dur: 30 });
    K.emote(f, F.GREEN, 'bang', POSH, { dur: 24 });
    K.emote(f, F.ORDERED, 'note', () => [MOUSE.root.position.x, MOUSE.root.position.y + 0.6, MOUSE.root.position.z], { dur: 26 });
    K.emote(f, F.WIGGLE, 'bulb', POSH, { dur: 28 });
    K.emote(f, F.BILL15, 'sweat', () => [MOUSE.root.position.x, MOUSE.root.position.y + 0.6, MOUSE.root.position.z], { dur: 30 });
    // ---------- light: warm chandelier night, green-tinged midnight, cool x-ray, golden dawn ----------
    let Lt;
    if (SET === 'xr') Lt = K.light('interior', { az: 110, el: 55, hemi: 0.3, sunI: 0.4, sun: '#9ab8ff', exposure: 0.95, sat: 0.55, bloom: 0.6, vig: 0.4, ink: 0.4, cardTint: '#e0e8ff', fog: '#0a1428', fogNear: 6, fogFar: 16 });
    else if (dawn) Lt = K.light('interior', { az: 100, el: 30, hemi: 0.55, sunI: 1.4, sun: '#ffc890', exposure: 1.25, sat: 0.8, bloom: 0.65, vig: 0.34, ink: 0.55, cardTint: '#fff0e0', fog: '#2a2018', fogNear: 14, fogFar: 40 });
    else { const mid = smelly && f < F.BENT ? 1 : 0; Lt = K.light('interior', { az: 120, el: 55, hemi: 0.42, sunI: 0.8, sun: mid ? '#c8e8a0' : '#ffd6a8', exposure: 1.2, sat: 0.76, bloom: 0.6, vig: 0.36, ink: 0.55, cardTint: mid ? '#f0ffe0' : '#fff0e0', fog: mid ? '#1a2a14' : '#2a2018', fogNear: 12, fogFar: 40 }); }
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
