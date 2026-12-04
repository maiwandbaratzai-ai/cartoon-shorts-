// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Taps Left Dripping on the Coldest Night" — invented story, engine 10: The Weird Choice That Was Right (SCRIPTS.md §000).
// Wren, the youngest renter on Frostbite Lane, leaves all nine taps dripping on the coldest night in fifty years; her duck
// Puddles holds an umbrella over the sink. Landlord Grubb ("You're watering the sink!") tapes them shut; she peels the tape
// off. Next door Duke Frost cranks his taps shut with a giant wrench and frames his $0 water bill. Two frozen soda bottles on
// her porch: the open one grows an ice candle, the capped one shoots Grubb's hat off. Duke's walls groan; at 3 a.m. his
// kitchen ceiling sprays like a shaken soda. By morning his living room is an ice rink: Puddles finally has a pond.
// Real why: water grows when it freezes; an ice plug traps the water in a shut pipe and the pipe splits. An open, dripping
// tap gives the water a way out (and keeps it moving).
import { TOTAL, LINES, WORDS, wf } from './driptap_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, WREN, GRUBB, DUKE, DUCK, EXTRAS, UMB, GHAT, SNOWMAN = {}, TAPS = [], DROPS = [], TAPE = [], WRENCH, BILL, BOTTLES = {}, BATH, XR = {}, DK = {}, ICE, SPRAY = [], WINM = {};
const DX = -40;                 // Duke's room offset (x)
const X0 = 60;                  // Frostbite Lane offset (x)
const TAP = [1.4, 1.02, -3.05]; // Wren's kitchen tap spout
const DTAP = [DX + 1.4, 1.02, -3.05];
const H = (x, z) => (TER ? TER.h(x, z) : 0);

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { NINE: W(0, 'nine'), DRIP0: W(0, 'dripping'), DUCK0: W(0, 'duck'), UMB: W(0, 'umbrella'), COLD: W(1, 'coldest'), FIFTY: W(1, 'fifty'), SNOW: W(1, 'snowman'), ASK: W(1, 'asked'),
      GRUBB: W(2, 'grubb'), COUNTS: W(2, 'counts'), SINK: W(2, 'sink'), ROAR: W(2, 'roared'), TAPED: W(3, 'taped'), PEEL: W(3, 'peeled'), DRIP3: W(3, 'drip'),
      NEXT: W(4, 'next'), CRANK: W(4, 'cranked'), WRENCH: W(4, 'wrench'), BILL: W(5, 'bill'), ZERO: W(5, 'zero'), FRAMED: W(5, 'framed'),
      CALLED: W(6, 'called'), DRIPPY: W(6, 'drippy'), PUDDLES: W(6, 'puddles'), POND: W(6, 'pond'), WEIRD: W(7, 'weird'), TWO: W(7, 'two'), FROZE: W(7, 'froze'), PORCH: W(7, 'porch'),
      OPEN: W(8, 'open'), CANDLE: W(8, 'candle'), CAPPED: W(8, 'capped'), SHOT: W(8, 'shot'), HAT: W(8, 'hat'), PORCH9: W(9, 'porch'), ROAR9: W(9, 'roared'),
      MEAN: W(10, 'meanwhile'), WALLS: W(10, 'walls'), GROAN: W(10, 'groaned'), WALRUS: W(10, 'walrus'), THREE: W(11, 'three'), CEIL: W(11, 'ceiling'), SPRAY: W(11, 'sprayed'), SODA: W(11, 'soda'),
      GROWS: W(12, 'grows'), FREEZE: W(12, 'freezes'), SHUT: W(12, 'shut'), NOWHERE: W(12, 'nowhere'), GROW2: WORDS.filter((w) => w[2] === 12).slice(-1)[0][1], DRIPT: W(13, 'dripping'), DOOR: W(13, 'door'),
      MORNING: W(14, 'morning'), RINK: W(14, 'rink'), PUD15: W(15, 'puddles'), POND15: W(15, 'pond'), SLID: W(15, 'slid'), BACK: W(15, 'back') };
    // ---------- shared materials ----------
    const canvasTex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
    const paper = (base, stripe, dot) => canvasTex(256, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 32) { g.fillStyle = stripe; g.fillRect(x, 0, 9, 256); } for (let y = 16; y < 256; y += 64) for (let x = 16; x < 256; x += 64) { g.fillStyle = dot; g.beginPath(); g.arc(x + (y % 128 ? 16 : 0), y, 6, 0, 7); g.fill(); } }, [6, 2]);
    const check = (a, b) => canvasTex(256, 256, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 32, y * 32, 32, 32); } }, [6, 6]);
    const nightTex = canvasTex(128, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#0a1430'); gr.addColorStop(1, '#2a3a70'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.fillStyle = '#fff6cc'; for (let k = 0; k < 40; k++) g.fillRect(hash(k) * 128, hash(k + 9) * 80, 1.5, 1.5); });
    const dayTex = canvasTex(128, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#8ab8e8'); gr.addColorStop(1, '#ffe8cc'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
    const trim = K.paint('#f4efe4', { rough: 0.5 }), wood = K.mat('wood', '#7a4a2a'), dark = K.mat('wood', '#3a2418');
    const hang = (t, w, h, x, y, z, ry, o, P) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), S.textMat(t, o)); p.position.set(x, y, z); p.rotation.y = ry; P.add(p); return p; };
    // ---------- one painted room (open front at +z): floor, wallpaper, wainscot, window hole, beams ----------
    const room = (ox, o) => { const G = K.group(); const wp = K.toon({ color: '#ffffff', map: paper(...o.paper), kind: 'plaster', amt: 0.15 }), wain = K.mat('wood', o.wain, { detail: 0.5 });
      K.slab(ox - 4.2, ox + 4.2, -0.1, 0.012, -3.6, 5, K.toon({ color: '#ffffff', map: check(...o.floor), kind: 'grime', amt: 0.2 }), G, false);
      K.slab(ox - 4.2, ox - 2.6, 0, 3.3, -3.75, -3.55, wp, G); K.slab(ox - 1.0, ox + 4.2, 0, 3.3, -3.75, -3.55, wp, G); K.slab(ox - 2.6, ox - 1.0, 0, 1.1, -3.75, -3.55, wp, G); K.slab(ox - 2.6, ox - 1.0, 2.4, 3.3, -3.75, -3.55, wp, G);
      for (const [a, b, c, d] of [[-2.7, -2.55, 1.05, 2.45], [-1.05, -0.9, 1.05, 2.45], [-2.7, -0.9, 1.0, 1.12], [-2.7, -0.9, 2.38, 2.5], [-1.85, -1.75, 1.1, 2.4]]) K.slab(ox + a, ox + b, c, d, -3.6, -3.48, trim, G);
      K.slab(ox - 2.75, ox - 0.85, 1.0, 1.06, -3.6, -3.38, trim, G);
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.3), new THREE.MeshBasicMaterial({ map: nightTex })); win.position.set(ox - 1.8, 1.75, -6.5); win.scale.setScalar(2.6); win.userData.ndSkip = true; G.add(win);
      K.slab(ox - 4.4, ox - 4.2, 0, 3.3, -3.75, 5, wp, G); K.slab(ox + 4.2, ox + 4.4, 0, 3.3, -3.75, 5, wp, G);
      for (const [a, b] of [[-4.2, -2.6], [-1.0, 4.2]]) { K.slab(ox + a, ox + b, 0, 0.9, -3.57, -3.5, wain, G); K.slab(ox + a, ox + b, 0.9, 0.96, -3.58, -3.48, trim, G); }
      for (const x of [-4.2, 4.12]) { K.slab(ox + x, ox + x + 0.08, 0, 0.9, -3.6, 5, wain, G); K.slab(ox + x - 0.01, ox + x + 0.09, 0.9, 0.96, -3.6, 5, trim, G); }
      K.slab(ox - 4.4, ox + 4.4, 3.3, 3.45, -3.75, 5, K.mat('wood', '#3a2418'), G, false);
      for (let x = -3.6; x <= 3.6; x += 1.2) K.slab(ox + x - 0.07, ox + x + 0.07, 3.1, 3.3, -3.6, 5, K.mat('wood', '#2a1a10'), G, false);
      // kitchen counter + sink + cabinets along the back wall (x 0.4..3.6)
      K.rbox(3.2, 0.9, 0.7, 0.03, K.paint(o.cab, { rough: 0.45 }), ox + 2.0, 0.45, -3.2, G); K.rbox(3.3, 0.06, 0.78, 0.02, K.mat('rock', '#d8d0c0', { detail: 0.3 }), ox + 2.0, 0.93, -3.18, G);
      for (let k = 0; k < 4; k++) { K.rbox(0.7, 0.7, 0.02, 0.02, K.paint(o.cab2, { rough: 0.4 }), ox + 0.8 + k * 0.8, 0.45, -2.84, G); K.sphere(0.025, K.gold(), ox + 1.05 + k * 0.8, 0.62, -2.82, G); }
      K.rbox(0.9, 0.08, 0.55, 0.03, K.paint('#c8ccd0', { rough: 0.15, metal: 0.6 }), ox + 1.4, 0.9, -3.15, G);
      K.slab(ox + 0.4, ox + 3.6, 1.9, 1.95, -3.55, -3.25, wood, G); K.slab(ox + 0.4, ox + 3.6, 2.5, 2.55, -3.55, -3.25, wood, G);
      for (let k = 0; k < 7; k++) { const c = ['#c0392b', '#2a8ac8', '#f2c230', '#5aaa42', '#e8e2d4', '#a85ad8', '#f08a24'][(k + o.seed) % 7]; K.rbox(0.22, 0.26 + (k % 3) * 0.05, 0.2, 0.04, K.paint(c, { rough: 0.35 }), ox + 0.6 + k * 0.42, 2.09 + (k % 3) * 0.025, -3.4, G); }
      for (let k = 0; k < 5; k++) { const p = K.cyl(0.13, 0.1, 0.1, K.paint(['#e8e2d4', '#2a62c8', '#c0392b', '#f2c230', '#5aaa42'][k], { rough: 0.3 }), ox + 0.7 + k * 0.55, 2.55, -3.4, G, 16); void p; }
      // stove + kettle, fridge, table + chairs, rug, framed pictures, clock, calendar
      K.rbox(0.9, 0.9, 0.7, 0.04, K.paint('#efe8d8', { rough: 0.25 }), ox - 0.2, 0.45, -3.2, G); for (let k = 0; k < 4; k++) K.cyl(0.12, 0.12, 0.02, K.paint('#2a2a2a'), ox - 0.4 + (k % 2) * 0.4, 0.9, -3.35 + (k > 1 ? 0.3 : 0), G, 12);
      K.cyl(0.14, 0.16, 0.22, K.paint(o.kettle, { rough: 0.2 }), ox - 0.4, 0.92, -3.05, G, 16);
      K.cyl(0.9, 0.9, 0.03, K.toon({ color: o.rug[0], kind: 'fabric', amt: 0.3 }), ox - 0.6, 0, 0.9, G, 40); K.cyl(0.68, 0.68, 0.035, K.toon({ color: o.rug[1], kind: 'fabric' }), ox - 0.6, 0, 0.9, G, 40); K.cyl(0.46, 0.46, 0.04, K.toon({ color: o.rug[0], kind: 'fabric' }), ox - 0.6, 0, 0.9, G, 40);
      for (const [z, c, t] of o.pics) { K.rbox(0.06, 0.85, 0.7, 0.02, K.gold({ rough: 0.4 }), ox - 4.15, 2.15, z, G); hang(t, 0.56, 0.7, ox - 4.1, 2.15, z, Math.PI / 2, { bg: c, fg: '#fbf6ea', w: 140, h: 180 }, G); }
      { const c = K.cyl(0.3, 0.3, 0.05, K.paint('#f4efe4'), 0, 0, 0, G, 32); c.rotation.x = Math.PI / 2; c.position.set(ox + 0.2, 2.75, -3.5); const r = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.03, 8, 32), K.paint('#c0392b')); r.position.set(ox + 0.2, 2.75, -3.47); G.add(r); hang('3:00', 0.3, 0.12, ox + 0.2, 2.75, -3.46, 0, { bg: '#f4efe4', fg: '#2a1a12', w: 120, h: 48, border: false }, G); }
      hang(o.sign, 1.2, 0.55, ox - 3.2, 2.6, -3.53, 0, { bg: '#f4ead2', fg: '#7a1e2a', w: 300, h: 136 }, G);
      for (const [x, z] of [[-3.2, -1.2], [-3.4, 1.6]]) { const hp = K.cyl(0.03, 0.03, 0.6, K.chrome(), ox + x + 0.6, 0, z, G, 8); void hp; }
      K.cyl(0.45, 0.45, 0.05, K.mat('wood', '#8a5a34'), ox - 3.0, 0.75, -1.2, G, 28); K.cyl(0.06, 0.12, 0.75, K.mat('wood', '#5a3a22'), ox - 3.0, 0, -1.2, G, 10);
      K.cyl(0.1, 0.12, 0.2, K.paint('#c86a3a'), ox - 3.0, 0.8, -1.2, G, 12); K.sphere(0.16, K.toon({ color: '#3f8a3a', kind: 'fabric' }), ox - 3.0, 1.08, -1.2, G);
      return { G, win };
    };
    // ================= Wren's kitchen (night): mustard paper, red check floor =================
    const RA = room(0, { paper: ['#e8c87a', '#d4a85a', '#b8503a'], floor: ['#b8443a', '#efe4cc'], wain: '#6a3a22', cab: '#3a7a6a', cab2: '#2f6a5a', kettle: '#c0392b', rug: ['#8a2a2e', '#e8b04a'], seed: 0,
      pics: [[-0.6, '#6a8aa8', 'MOM &|DUCK'], [1.8, '#a87a5a', 'HOME|SWEET HOME']], sign: 'DRIP DRIP|HOORAY' });
    WINM.wren = RA.win;
    // a laundry tub + bathroom sink on the right side: more dripping taps
    const tapMesh = (x, y, z, P, s = 1) => { const g = K.group(P); g.position.set(x, y, z); g.scale.setScalar(s); const ch = K.chrome();
      K.cyl(0.05, 0.06, 0.3, ch, 0, 0, -0.1, g, 16); const arc = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 10, 24, Math.PI), ch); arc.position.set(0, 0.3, 0.06); arc.rotation.y = Math.PI / 2; g.add(arc);
      const sp = K.cyl(0.04, 0.03, 0.1, ch, 0, 0.17, 0.22, g, 12); void sp;
      for (const [sx, c] of [[-1, '#d0302a'], [1, '#2a62c8']]) { K.cyl(0.03, 0.03, 0.12, ch, sx * 0.17, 0, -0.1, g, 10); K.sphere(0.06, K.paint(c, { rough: 0.15 }), sx * 0.17, 0.14, -0.1, g, 1, 0.7, 1); K.rbox(0.16, 0.035, 0.035, 0.01, ch, sx * 0.17, 0.2, -0.1, g); }
      g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); return g; };
    TAPS.push(tapMesh(TAP[0], 0.94, -3.3, sc));
    { TAPS.push(tapMesh(3.0, 0.94, -3.3, sc, 0.8)); }
    for (let k = 0; k < 9; k++) { const d = K.sphere(0.022, K.glass ? K.glass() : K.paint('#bfe4ff', { rough: 0.05 }), 0, 0, 0, sc, 1, 1.4, 1); d.visible = false; DROPS.push(d); }
    // tape X on the tap (Grubb)
    for (let k = 0; k < 2; k++) { const t = K.rbox(0.42, 0.05, 0.012, 0.005, K.paint('#a8a49a', { rough: 0.8 }), 0, 0, 0, sc); t.visible = false; TAPE.push(t); }
    // outside the kitchen window: snow ground, a dark yard, trees, and the snowman
    { const O = K.group(); K.slab(-6, 6, -0.2, 0.0, -14, -3.8, K.mat('plaster', '#e8eef6', { detail: 0.5, amt: 0.1 }), O, false);
      for (let k = 0; k < 6; k++) { const t = S.tree({ h: 3 + hash(k) * 1.5, seed: k + 5, colors: ['#2a4a3a', '#e8eef4', '#34584a'] }, O); t.position.set(-5 + k * 2.2, 0, -9 - hash(k + 2) * 3); }
      const bk = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.MeshBasicMaterial({ map: nightTex, fog: false })); bk.position.set(0, 6, -15); bk.userData.ndSkip = true; O.add(bk); S.bake(O); }
    SNOWMAN.g = K.group(sc); { const sn = K.paint('#f4f6fa', { rough: 0.85 }), g = SNOWMAN.g; K.sphere(0.5, sn, 0, 0.45, 0, g); K.sphere(0.36, sn, 0, 1.15, 0, g); K.sphere(0.26, sn, 0, 1.68, 0, g);
      for (const s of [-1, 1]) K.sphere(0.035, K.paint('#1a1a1a'), s * 0.09, 1.74, 0.23, g); const nose = K.cyl(0.0, 0.04, 0.2, K.paint('#f08a24'), 0, 0, 0, g, 10); nose.rotation.x = Math.PI / 2; nose.position.set(0, 1.66, 0.34);
      for (let k = 0; k < 3; k++) K.sphere(0.035, K.paint('#1a1a1a'), 0, 1.0 + k * 0.15, 0.35, g); K.cyl(0.22, 0.24, 0.12, K.toon({ color: '#c0392b', kind: 'fabric' }), 0, 1.42, 0, g, 20);
      K.cyl(0.2, 0.2, 0.04, K.paint('#1a1a1a'), 0, 1.9, 0, g, 18); K.cyl(0.14, 0.14, 0.24, K.paint('#1a1a1a'), 0, 1.92, 0, g, 18);
      SNOWMAN.arm = K.group(g); SNOWMAN.arm.position.set(0.3, 1.2, 0); const a = K.cyl(0.02, 0.025, 0.7, K.mat('wood', '#5a3a22'), 0, 0, 0, SNOWMAN.arm, 6); a.rotation.z = -1.2; }
    SNOWMAN.g.position.set(-1.8, 0, -4.7);
    // ================= hero prop close-up: Puddles' umbrella =================
    UMB = K.group(sc); { for (let k = 0; k < 8; k++) { const seg = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.2, 3, 1, true, k * Math.PI / 4, Math.PI / 4), K.paint(k % 2 ? '#d0302a' : '#f4efe4', { rough: 0.35 })); seg.material.side = THREE.DoubleSide; seg.position.y = 0.55; UMB.add(seg); }
      K.cyl(0.012, 0.012, 0.55, K.paint('#3a2418'), 0, 0, 0, UMB, 8); K.sphere(0.025, K.gold(), 0, 0.66, 0, UMB); }
    // ================= Duke's room (fancy green + gold) =================
    const RB = room(DX, { paper: ['#2f5a46', '#26483a', '#d8b060'], floor: ['#3a2a22', '#c8b48a'], wain: '#3a2418', cab: '#6a2a3a', cab2: '#5a2232', kettle: '#d8b060', rug: ['#5a2a6a', '#d8b060'], seed: 3,
      pics: [[-0.6, '#7a2a4a', 'DUKE|FROST'], [1.8, '#2a4a6a', 'DUKE|AGAIN']], sign: 'NOT ONE|DROP!' });
    WINM.duke = RB.win;
    TAPS.push(tapMesh(DTAP[0], 0.94, -3.3, sc));
    // armchair + sofa
    const chair = (x, z, ry, w, col) => { const g = K.group(sc); g.position.set(x, 0, z); g.rotation.y = ry; const c = K.toon({ color: col, kind: 'fabric', amt: 0.2 });
      K.rbox(w, 0.42, 0.85, 0.1, c, 0, 0.32, 0, g); K.rbox(w, 0.7, 0.22, 0.1, c, 0, 0.75, -0.36, g); for (const s of [-1, 1]) K.rbox(0.2, 0.55, 0.85, 0.08, c, s * (w / 2 - 0.08), 0.5, 0, g); for (const s of [-1, 1]) for (const t of [-1, 1]) K.cyl(0.03, 0.025, 0.12, K.gold(), s * (w / 2 - 0.1), 0, t * 0.32, g, 8); return g; };
    DK.chair = chair(DX - 1.4, 0.6, 0.6, 1.0, '#7a2a4a'); DK.sofa = chair(DX - 3.5, 2.0, Math.PI / 2, 2.0, '#2a4a6a');
    // the ceiling pipe (bursts) + the bulging wall pipe
    DK.pipe = K.group(sc); { const cu = K.paint('#b87333', { metal: 0.8, rough: 0.3 }); const p = K.cyl(0.07, 0.07, 6.5, cu, 0, 0, 0, DK.pipe, 14); p.rotation.z = Math.PI / 2; p.position.set(3.25, 0, 0);
      for (let k = 0; k < 4; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.02, 8, 18), cu); r.rotation.y = Math.PI / 2; r.position.set(0.5 + k * 1.6, 0, 0); DK.pipe.add(r); }
      const v = K.cyl(0.07, 0.07, 2.2, cu, 0, -2.2, 0, DK.pipe, 14); void v; }
    DK.pipe.position.set(DX - 1.8, 2.95, -3.35);
    DK.bulge = K.sphere(0.16, K.paint('#d8ecff', { rough: 0.2 }), DX + 0.6, 2.95, -3.35, sc);
    DK.hole = K.sphere(0.4, K.paint('#1a1210', { rough: 1 }), DX + 0.6, 3.31, -2.6, sc, 1, 0.08, 1); DK.tile = K.rbox(0.9, 0.06, 0.9, 0.02, K.mat('wood', '#3a2418'), 0, 0, 0, sc);
    DK.column = K.cyl(0.18, 0.32, 3.3, K.paint('#9fd4ff', { rough: 0.05, metal: 0.1 }), DX + 0.6, 0, -2.6, sc, 18); DK.column.material.transparent = true; DK.column.material.opacity = 0.75;
    for (let k = 0; k < 70; k++) { const d = K.sphere(0.04 + hash(k) * 0.03, K.paint('#bfe4ff', { rough: 0.05 }), 0, 0, 0, sc); d.visible = false; SPRAY.push(d); }
    // giant wrench
    WRENCH = K.group(sc); { const ch = K.chrome(); const h = K.rbox(1.5, 0.09, 0.05, 0.03, ch, 0.75, 0, 0, WRENCH); void h; K.rbox(0.3, 0.07, 0.07, 0.03, K.paint('#c0392b', { rough: 0.4 }), 1.35, 0, 0, WRENCH);
      K.rbox(0.12, 0.3, 0.06, 0.03, ch, 0, 0.1, 0, WRENCH); K.rbox(0.18, 0.06, 0.06, 0.02, ch, -0.06, 0.24, 0, WRENCH); K.rbox(0.18, 0.06, 0.06, 0.02, ch, -0.06, -0.02, 0, WRENCH); }
    // framed water bill
    BILL = K.group(sc); K.rbox(0.9, 0.7, 0.05, 0.03, K.gold({ rough: 0.35 }), 0, 0, 0, BILL); hang('WATER BILL|$0.00|PAID: NOTHING', 0.74, 0.54, 0, 0, 0.03, 0, { bg: '#fdf6e4', fg: '#2a4a6a', w: 300, h: 220 }, BILL);
    // the ice rink (morning): glossy floor, icicles, frozen column, ice on the sofa
    ICE = K.group(sc); { const im = K.paint('#d6ecfa', { rough: 0.04, metal: 0.2 }); K.slab(DX - 4.2, DX + 4.2, 0.0, 0.07, -3.55, 5, im, ICE, false);
      for (let k = 0; k < 26; k++) { const x = DX - 3.9 + k * 0.31, z = -3.4 + (k % 3) * 0.05; const ic = K.cyl(0.05 + hash(k) * 0.04, 0.0, 0.2 + hash(k + 3) * 0.5, K.paint('#e8f6ff', { rough: 0.05 }), x, 0, z, ICE, 6); ic.rotation.x = Math.PI; ic.position.y = 3.12; }
      for (let k = 0; k < 10; k++) { const ic = K.cyl(0.03, 0.0, 0.2 + hash(k + 9) * 0.2, K.paint('#e8f6ff', { rough: 0.05 }), DX + 1.0 + k * 0.28, 0, -2.84, ICE, 6); ic.rotation.x = Math.PI; ic.position.y = 0.92; }
      const col = K.cyl(0.25, 0.55, 3.3, K.paint('#bfe4ff', { rough: 0.04 }), DX + 0.6, 0, -2.6, ICE, 20); col.material.transparent = true; col.material.opacity = 0.85;
      for (let k = 0; k < 12; k++) K.sphere(0.25 + hash(k) * 0.2, K.paint('#e8f6ff', { rough: 0.1 }), DX - 3 + hash(k + 1) * 6, 0.05, -2 + hash(k + 2) * 5, ICE, 1, 0.25, 1); }
    // ================= Frostbite Lane (night): snow terrain, two houses, porch, birdbath, lamps, trees =================
    TER = N.terrain({ x: X0, w: 100, d: 110, hills: 1.8, colors: ['#e4ecf6', '#d8e2ee', '#f2f6fb'], keep: [[X0 - 26, X0 + 26, -16, 8]], seed: 41 });
    const L = K.group();
    S.street({ len: 70, width: 6, sidewalk: 3.2, x0: X0, crossings: [] }, L);
    const houseW = S.building({ w: 6, d: 5, floors: 1, color: '#c8743e', gable: 'pitched', roof: '#eef2f8', shutters: '#2a4a6a', flowers: false, seed: 4 }, L); houseW.position.set(X0 - 4.5, 0, -7.2);
    const houseD = S.building({ w: 8, d: 6, floors: 2, color: '#6a7a8a', kind: 'plaster', gable: 'bell', roof: '#eef2f8', shutters: '#7a2a3a', flowers: false, seed: 9 }, L); houseD.position.set(X0 + 4.5, 0, -7.6);
    for (const [x, z, w2] of [[X0 - 6.2, -7.18, 1.0], [X0 - 2.8, -7.18, 1.0], [X0 + 2.0, -7.58, 1.1], [X0 + 7.0, -7.58, 1.1], [X0 + 2.0, -7.58, 1.1]]) { const gl = new THREE.Mesh(new THREE.PlaneGeometry(w2, 1.0), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc870').multiplyScalar(1.05) })); gl.position.set(x, 1.55, z + 0.02); L.add(gl); }
    for (const [x, z] of [[X0 + 2.0, -7.58], [X0 + 7.0, -7.58]]) { const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.0), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd890').multiplyScalar(0.9) })); gl.position.set(x, 4.5, z + 0.02); L.add(gl); }
    // Wren's porch: deck, steps, posts, rail
    K.slab(X0 - 7.2, X0 - 1.8, 0, 0.3, -7.2, -5.6, K.mat('wood', '#8a5a34', { detail: 0.4 }), L); K.slab(X0 - 5.2, X0 - 3.8, 0, 0.15, -5.6, -5.1, K.mat('wood', '#7a4a2a'), L);
    for (const x of [-7.1, -5.3, -3.7, -1.9]) K.cyl(0.06, 0.06, 2.2, K.paint('#f4efe4', { rough: 0.5 }), X0 + x, 0.3, -5.65, L, 10);
    K.slab(X0 - 7.2, X0 - 5.3, 1.0, 1.08, -5.72, -5.58, K.paint('#f4efe4'), L); K.slab(X0 - 3.7, X0 - 1.8, 1.0, 1.08, -5.72, -5.58, K.paint('#f4efe4'), L); K.slab(X0 - 7.3, X0 - 1.7, 2.45, 2.55, -7.2, -5.5, K.mat('wood', '#5a3a22'), L);
    K.slab(X0 - 7.4, X0 - 1.6, 2.55, 2.62, -7.3, -5.4, K.paint('#eef2f8', { rough: 0.9 }), L);
    // thermometer on the post, mailboxes with names, fence, birdbath, snowman #2 (front yard), signs
    { const th = K.group(L); th.position.set(X0 - 3.7, 1.5, -5.55); K.rbox(0.14, 0.6, 0.03, 0.03, K.paint('#f4efe4'), 0, 0, 0, th); K.cyl(0.02, 0.02, 0.45, K.paint('#2a62c8'), 0, -0.22, 0.02, th, 8); K.sphere(0.035, K.paint('#2a62c8'), 0, -0.24, 0.02, th); hang('-30', 0.12, 0.08, 0, 0.22, 0.02, 0, { bg: '#f4efe4', fg: '#2a62c8', w: 60, h: 40, border: false }, th); }
    for (const [x, nm, c] of [[X0 - 1.2, 'WREN', '#c0392b'], [X0 + 0.8, 'D. FROST', '#2a4a6a']]) { K.cyl(0.04, 0.04, 1.0, K.mat('wood', '#5a3a22'), x, 0, -3.6, L, 6); K.rbox(0.45, 0.25, 0.25, 0.08, K.paint(c, { rough: 0.3 }), x, 1.1, -3.6, L); hang(nm, 0.42, 0.12, x, 1.1, -3.47, 0, { bg: c, fg: '#ffffff', w: 200, h: 56, border: false }, L); }
    for (let x = X0 - 12; x < X0 + 12; x += 0.5) { if (x > X0 - 5.4 && x < X0 - 3.6) continue; K.slab(x, x + 0.1, 0, 0.8, -4.05, -3.95, K.paint('#f4efe4', { rough: 0.6 }), L); if (Math.round(x * 2) % 2 === 0) K.slab(x, x + 0.5, 0.55, 0.62, -4.05, -3.95, K.paint('#f4efe4'), L); }
    { const b = K.group(L); b.position.set(X0 - 8.4, 0, -4.6); K.cyl(0.08, 0.14, 0.8, K.mat('rock', '#9a9aa4'), 0, 0, 0, b, 12); K.cyl(0.45, 0.3, 0.16, K.mat('rock', '#a8a8b4'), 0, 0.8, 0, b, 20); K.cyl(0.4, 0.4, 0.02, K.paint('#cfe8f8', { rough: 0.05, metal: 0.2 }), 0, 0.93, 0, b, 20); }
    for (const [x, t] of [[X0 + 8.6, 'NO|DRIPPING!'], [X0 - 10.5, 'FROSTBITE|LANE']]) { const sg = S.board(t, 1.1, 0.6, { frame: '#2a4a6a', bg: '#f4ead2', fg: '#7a1e2a' }, L); sg.position.set(x, -0.6, -3.7); }
    for (const x of [X0 - 13, X0 + 12]) { const l = S.streetLamp(L, true); l.position.set(x, 0, -3.4); }
    S.protestSign('DRIPPY|WREN', { bg: '#f4ead2', fg: '#2a62c8' }, L).position.set(X0 - 9.6, 0, -1.9);
    S.bake(L);
    for (let k = 0; k < 18; k++) { const x = X0 + (k % 2 ? -1 : 1) * (10 + hash(k) * 22), z = -12 - hash(k + 3) * 22; const t = S.tree({ h: 4 + hash(k + 1) * 2.5, seed: k + 60, colors: ['#26402e', '#e8eef4', '#2f4a36'] }); t.position.set(x, H(x, z), z); }
    for (let i = 0; i < 12; i++) { const x = X0 - 24 + hash(i + 50) * 48, z = -10 - hash(i + 60) * 20; if (Math.abs(x - X0) < 11 && z > -14) continue; N.rock({ x, y: H(x, z), z, size: 0.4 + hash(i) * 0.5, seed: i + 70, moss: false, color: '#8a8a96' }); }
    for (let i = 0; i < 8; i++) { const x = X0 - 12 + i * 3.4, z = -12.8; N.bush({ x, y: H(x, z), z, size: 0.9, seed: i + 80, colors: ['#2f4a36', '#e8eef4', '#26402e'] }); }
    N.scatter({ x0: X0 - 40, x1: X0 + 40, z0: -40, z1: 30, h: H, kinds: { dry: 5000, pebble: 1600, stone: 120, twig: 600, leaf: 500, hay: 600, grass2: 1200 }, avoid: [[X0 - 36, X0 + 36, -3.3, 3.3], [X0 - 7.4, X0 - 1.6, -7.4, -5.0], [X0 - 1.6, X0 + 9, -7.8, -4.2]], clump: true, seed: 42 });
    N.mountains({ radius: 95, count: 10, h: 18, arc: [Math.PI * 1.1, Math.PI * 1.9], seed: 6 });
    // porch soda bottles (hero proof)
    const bottle = (x) => { const g = K.group(sc); g.position.set(x, 1.08, -5.65); const gl = K.paint('#3a9a5a', { rough: 0.06, metal: 0.15 });
      K.cyl(0.07, 0.07, 0.26, gl, 0, 0, 0, g, 18); K.cyl(0.03, 0.07, 0.1, gl, 0, 0.26, 0, g, 16); K.cyl(0.03, 0.03, 0.05, gl, 0, 0.36, 0, g, 12);
      const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.1, 18, 1, true), S.textMat('FIZZ', { bg: '#f2c230', fg: '#c0392b', w: 128, h: 48, border: false })); lb.position.y = 0.12; g.add(lb); return g; };
    BOTTLES.open = bottle(X0 - 3.0); BOTTLES.cap = bottle(X0 - 2.5);
    BOTTLES.candle = K.cyl(0.028, 0.035, 0.4, K.paint('#e4f4ff', { rough: 0.1 }), 0, 0, 0, sc, 10); BOTTLES.capM = K.cyl(0.035, 0.035, 0.04, K.paint('#d0302a', { rough: 0.25, metal: 0.4 }), 0, 0, 0, sc, 12);
    BATH = [X0 - 8.4, 0.95, -4.6];
    // ================= x-ray: two pipes (shut vs dripping) =================
    XR.g = K.group(sc); XR.g.position.set(-20, 0, 40); XR.g.scale.setScalar(0.6);
    const holoM = K.holo('#7ae8ff'); { const bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.MeshBasicMaterial({ color: '#081226', fog: false })); bg.position.set(0, 2, -8); bg.userData.ndSkip = true; XR.g.add(bg); const gr = new THREE.GridHelper(20, 40, '#1e4a7a', '#12304e'); gr.position.set(0, -0.6, 0); XR.g.add(gr); }
    for (const [y, nm] of [[2.0, 'top'], [0.8, 'bot']]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 3.4, 24, 1, true), holoM); p.rotation.z = Math.PI / 2; p.position.set(0, y, 0); p.userData.ndSkip = true; XR.g.add(p); XR[nm] = p;
      const w = K.cyl(0.19, 0.19, 3.3, new THREE.MeshBasicMaterial({ color: '#2a7ad8' }), 0, 0, 0, XR.g, 18); w.rotation.z = Math.PI / 2; w.position.set(0, y, 0); XR[nm + 'W'] = w;
      const ice = K.cyl(0.2, 0.2, 1, new THREE.MeshBasicMaterial({ color: '#f4fbff' }), 0, 0, 0, XR.g, 18); ice.rotation.z = Math.PI / 2; ice.position.set(-1.2, y, 0); XR[nm + 'I'] = ice;
      const tg = tapMesh(1.75, y - 0.1, 0, XR.g, 1.3); tg.rotation.y = Math.PI / 2; }
    XR.crack = K.trace([[0.6, 2.22, 0.05], [0.75, 2.4, 0.05], [0.9, 2.28, 0.05], [1.05, 2.45, 0.05]], { parent: XR.g, color: '#ff5a3a', r: 0.025 });
    XR.flow = K.trace([[-1.0, 0.8, 0.25], [0.6, 0.8, 0.25], [1.75, 0.95, 0.25], [2.0, 0.5, 0.25], [2.0, 0.0, 0.25]], { parent: XR.g, color: '#ffe86a', r: 0.03 });
    XR.drip = K.sphere(0.06, new THREE.MeshBasicMaterial({ color: '#9fd8ff' }), 0, 0, 0, XR.g, 1, 1.4, 1);
    XR.pieces = []; for (let k = 0; k < 10; k++) { const s = K.sphere(0.05, new THREE.MeshBasicMaterial({ color: '#bfe8ff' }), 0, 0, 0, XR.g); s.visible = false; XR.pieces.push(s); }
    // lamps (4): Wren's kitchen, Duke's room, Wren's porch, Duke's door
    K.lamp(0.6, 2.8, -1.2, { color: '#ffc070', intensity: 9, distance: 10, glowS: 0.7 });
    K.lamp(DX + 0.2, 2.8, -0.6, { color: '#ffc880', intensity: 9, distance: 10, glowS: 0.7 });
    K.lamp(X0 - 4.5, 2.3, -5.9, { color: '#ffb860', intensity: 9, distance: 9, glowS: 0.6 });
    K.lamp(X0 + 4.5, 2.6, -6.9, { color: '#ffc880', intensity: 7, distance: 9, glowS: 0.5 });
    // ================= cast =================
    WREN = K.stick({ jacket: '#2a7a8a', pants: '#3a3a5a', hat: 'beanie', hatColor: '#e8742a', scarf: '#f2c230', hairStyle: 'ponytail', hair: '#c0632a', pockets: true, belt: '#3a2418' }, { key: 'wren' });
    GRUBB = K.stick({ jacket: '#6a5a3a', pants: '#3a3028', build: 'stout', glasses: true, moustache: '#d8d4cc', hairStyle: 'short', hair: '#c8c0b8', vest: '#8a2a2e', bowtie: '#f2c230', belt: '#2a1a12' }, { key: 'grubb' });
    DUKE = K.stick({ jacket: '#7a2a4a', pants: '#2a2a30', hat: 'tophat', hatColor: '#1a1a1a', vest: '#d8b060', bowtie: '#1a1a1a', moustache: '#3a2418', scarf: '#d8b060', collar: '#ffffff' }, { key: 'duke' });
    GHAT = K.group(sc); { const hm = K.paint('#2a2018', { rough: 0.5 }); K.sphere(0.17, hm, 0, 0.0, 0, GHAT, 1, 0.75, 1); K.cyl(0.27, 0.27, 0.025, hm, 0, -0.02, 0, GHAT, 24); K.cyl(0.175, 0.175, 0.04, K.paint('#c0392b'), 0, 0.0, 0, GHAT, 24); }
    DUCK = K.animal('duck', { name: 'puddles', scale: 1.7 });
    EXTRAS = S.extras(5, { x0: X0 - 12, len: 24, z: -4.6, spread: 0.4, seed: 23, stillShare: 0.6 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const SET = f < 94 ? 'wren' : f < 140 ? 'lane' : f < 384 ? 'wren' : f < 550 ? 'duke' : f < 886 ? 'lane' : f < 1052 ? 'duke' : f < 1201 ? 'xr' : 'duke';
    const morning = f >= 1201;
    WINM.duke.material.map = null; WINM.duke.material.color.set(morning ? '#cfe4f8' : '#ffffff'); WINM.duke.material.map = morning ? null : WINM.wren.material.map; WINM.duke.material.needsUpdate = true;
    // ---------- taps + drips (Wren's taps drip all night; Duke's shut) ----------
    const tapped = f >= F.TAPED - 2 && f < F.PEEL + 4;
    DROPS.forEach((d, k) => { const src = k < 4 ? [TAP[0], 0.94 + 0.17, -3.3 + 0.22] : k < 7 ? [3.0, 0.94 + 0.14, -3.3 + 0.18] : [TAP[0], 0.94 + 0.17, -3.3 + 0.22];
      const per = 22, ph = ((f + k * 7) % per) / per; const stop = tapped && k < 4; d.visible = !stop && SET === 'wren'; d.position.set(src[0], src[1] - ph * ph * (k < 7 && k >= 4 ? 0.5 : 0.25), src[2]); });
    TAPE.forEach((t, k) => { t.visible = tapped; const peel = sm(F.PEEL - 2, F.PEEL + 10, f); t.position.set(TAP[0] + 0.02, 1.05 + (k ? peel * 0.25 : 0), -3.3 + 0.24 + (k ? peel * 0.15 : 0)); t.rotation.set(k ? -peel * 1.2 : 0, 0, k ? -0.7 + peel * 0.8 : 0.7); });
    // ---------- Puddles (duck) ----------
    { let x, y, z, yaw, mode = 'stand', expr = 'neutral', look = 0, flap = false, umb = true;
      if (f < 384) { x = TAP[0]; y = 0.82; z = -3.0; yaw = 0.3; expr = f >= F.ASK && f < F.GRUBB ? 'shock' : f >= F.TAPED && f < F.PEEL ? 'sad' : 'happy'; look = Math.sin(f * 0.05) * 0.3; if (f >= 140 && f < 182) { yaw = -0.8; } }
      else if (f < 886) { x = X0 - 4.8; z = -6.2; y = 0.3; yaw = 0.4; if (f >= 600 && f < 642) { const u = sm(600, 624, f); x = lerp(X0 - 6.2, BATH[0] + 0.5, u); z = lerp(-4.9, BATH[2] + 0.2, u); y = H(x, z) + sm(624, 632, f) * 0.62; mode = u < 1 ? 'walk' : 'eat'; yaw = -1.6; expr = 'sad'; umb = false; } else if (f >= 642) { x = X0 - 3.5; z = -6.0; y = 0.3; yaw = 0.2; expr = f >= F.SHOT ? 'shock' : 'neutral'; } }
      else if (f < 1201) { x = DX + 3.0; z = -1.5; y = 0; yaw = -1.2; umb = false; }
      else { const u = sm(1201, 1260, f), u2 = sm(F.PUD15 - 10, F.SLID, f); x = DX - 2.5 + u * 1.2 + u2 * 3.4 + Math.sin(f * 0.07) * 0.2; z = 1.2 - u2 * 1.4; y = 0.07; yaw = Math.PI / 2 + Math.sin(f * 0.07) * 0.4; mode = f >= F.PUD15 - 10 ? 'walk' : 'stand'; expr = 'happy'; flap = f >= F.POND15 - 4 && f < F.POND15 + 18; }
      DUCK.set(f, { mode, x, y, z, yaw, expr, look, flap, speed: 0.6 });
      UMB.visible = umb && SET !== 'xr'; const hp = DUCK.head.getWorldPosition(new THREE.Vector3()); UMB.position.set(hp.x, hp.y - 0.1, hp.z); UMB.rotation.set(0.15 * Math.sin(f * 0.1), 0, 0.2);
      if (f >= F.POND15 - 4 && morning) { UMB.rotation.z = 0.2 + Math.sin(f * 0.4) * 0.2; } }
    // ---------- snowman ----------
    SNOWMAN.arm.rotation.z = f >= F.ASK - 6 && f < F.GRUBB ? 0.9 + Math.sin(f * 0.9) * 0.35 : 0;
    SNOWMAN.g.rotation.y = f >= F.ASK - 6 && f < F.GRUBB ? 0.15 : 0;
    // ---------- Wren ----------
    { let x = 0.4, z = -2.55, yaw = 1.95, k;
      if (f < 384) k = [[0, 'reach', { expr: 'smile', R: [0.55, 0.15, 'open'] }], [F.DRIP0 - 3, 'reach', { expr: 'grin', R: [0.6, 0.05, 'open'], scribble: 1 }], [F.UMB - 3, 'hips', { expr: 'smug' }],
        [F.SNOW - 3, 'shock', { expr: 'shock' }], [F.ASK + 6, 'wave', { expr: 'grin' }], [F.GRUBB, 'idle', { expr: 'neutral' }], [F.ROAR - 3, 'shrug', { expr: 'deadpan' }], [F.TAPED, 'cross', { expr: 'deadpan' }], [F.PEEL - 4, 'reach', { expr: 'smug', R: [0.6, 0.2, 'open'] }], [F.DRIP3 - 2, 'hips', { expr: 'grin' }]];
      else { x = X0 - 4.2; z = -6.4; yaw = 0.25; k = [[384, 'idle', { expr: 'smile' }], [F.CALLED - 3, 'shrug', { expr: 'deadpan' }], [F.POND - 6, 'idle', { expr: 'sad' }], [F.WEIRD - 3, 'point', { expr: 'excited', look: [0.6, 0.2] }], [F.CANDLE - 3, 'show', { expr: 'grin' }], [F.SHOT, 'shock', { expr: 'shock' }], [F.SHOT + 14, 'laugh', { expr: 'laugh' }], [F.PORCH9, 'shrug', { expr: 'smug' }]]; if (f >= 642) { x = X0 - 3.6; z = -6.35; yaw = -0.3; } }
      if (f >= 140 && f < 182) yaw = Math.PI - 0.3;
      WREN.set(T.act(f, k, { seed: 3, blink: blink(3) }), { x, z, y: f >= 384 ? 0.3 : 0, yaw }); WREN.root.visible = SET === 'wren' || SET === 'lane'; }
    // ---------- Grubb ----------
    let ghead;
    { let x = 2.6, z = -2.3, yaw = f >= 230 && f < 284 ? 0.7 : -2.0, y = 0, k, vis = SET === 'wren' && f >= 182;
      if (f < 384) { const wIn = sm(182, 205, f); x = lerp(3.3, 2.6, wIn); k = [[182, 'walk', { expr: 'stern', R: [0.3, 0.4, 'file'] }], [205, 'read', { expr: 'stern', item: 'file' }], [F.COUNTS, 'point', { expr: 'stern', look: [-0.3, -0.3] }], [F.SINK - 6, 'angry', { expr: 'yell', talk: true }], [F.TAPED - 4, 'reach', { expr: 'stern', R: [0.55, 0.1, 'tape'] }], [F.PEEL, 'shock', { expr: 'shock' }], [F.DRIP3, 'facepalm', { expr: 'pained' }]]; }
      else { vis = SET === 'lane' && f >= 642; x = X0 - 2.2; z = -6.3; yaw = -0.6; y = 0.3; k = [[642, 'hips', { expr: 'stern' }], [F.OPEN, 'think', { expr: 'confused' }], [F.SHOT, 'shock', { expr: 'shock' }], [F.SHOT + 10, 'angry', { expr: 'angry' }], [F.PORCH9 - 8, 'angry', { expr: 'yell', talk: true }]]; }
      if (morning) { vis = f >= F.SLID - 30; const u = sm(F.SLID - 20, TOTAL - 4, f); x = DX - 4.6 + u * 5.2; z = 2.6 - u * 1.6; y = 0.1; yaw = Math.PI / 2; k = [[0, 'fall', { expr: 'dazed' }], [TOTAL - 5, 'fall', { expr: 'shock' }]]; }
      GRUBB.set(T.act(f, k, { seed: 7, blink: blink(7) }), { x, z, y, yaw }); GRUBB.root.visible = vis;
      ghead = GRUBB.head.getWorldPosition(new THREE.Vector3());
      const fly = f >= F.SHOT && f < 886 ? e3((f - F.SHOT) / 16) : 0;
      GHAT.visible = vis && !(f >= F.SHOT + 16 && f < 886);
      GHAT.position.set(ghead.x - fly * 0.8, ghead.y + 0.36 + fly * 1.2 - fly * fly * 0.6, ghead.z - fly * 0.6); GHAT.rotation.set(-0.15 - fly * 4, yaw, 0); }
    // ---------- Duke ----------
    { let x = DX + 2.4, z = -2.4, yaw = -2.2, y = 0, k, seat;
      if (f < 550) { k = [[384, 'push', { expr: 'gloat', R: [0.6, 0.3, 'fist'], L: [0.6, 0.35, 'fist'] }], [F.CRANK, 'push', { expr: 'evil', R: [0.7, 0.35, 'fist'], L: [0.7, 0.4, 'fist'], tilt: 8 }], [F.WRENCH, 'cheer', { expr: 'proud' }],
        [476, 'reach', { expr: 'smug', R: [0.55, 0.6, 'open'], L: [0.55, 0.6, 'open'] }], [F.ZERO, 'hips', { expr: 'gloat' }], [F.FRAMED, 'reach', { expr: 'grin', R: [0.5, 0.3, 'open'], scribble: 1 }]];
        if (f >= 476) { x = DX + 2.0; z = -2.6; yaw = -2.4; } }
      else if (f < 1201) { x = DX - 1.4; z = 0.6; yaw = 0.6; seat = 0.42; k = [[886, 'sit', { expr: 'sleepy' }], [F.SPRAY - 4, 'jump', { expr: 'shock' }], [F.SPRAY + 20, 'panic', { expr: 'scared' }]];
        if (f >= F.SPRAY - 4) { seat = undefined; const u = sm(F.SPRAY - 4, F.SPRAY + 10, f); y = Math.sin(Math.PI * clamp(u, 0, 1)) * 0.6; } }
      else { x = DX + 1.2; z = 1.0; yaw = -0.4; y = 0.07; k = [[1201, 'shrug', { expr: 'dazed' }], [F.PUD15, 'scared', { expr: 'nervous' }], [F.SLID, 'shock', { expr: 'shock' }]]; }
      DUKE.set(T.act(f, k, { seed: 11, blink: blink(11) }), { x, z, y, yaw, seat }); DUKE.root.visible = SET === 'duke'; }
    // wrench: jaws on the tap handle, swinging as he cranks
    { const a = f < F.CRANK ? 0.1 : f < F.WRENCH ? -0.6 * sm(F.CRANK, F.WRENCH, f) : -0.6; WRENCH.visible = f >= 384 && f < 476; WRENCH.position.set(DTAP[0] + 0.17, 1.14, -3.4); WRENCH.rotation.set(0, -2.0 + a, 0.0); }
    BILL.visible = f >= 476 && f < 1201 && SET === 'duke'; BILL.position.set(DX + 0.9, lerp(1.2, 1.85, e3((f - F.FRAMED + 4) / 10)), -3.48);
    // ---------- porch bottles ----------
    { const op = BOTTLES.open.position, cp = BOTTLES.cap.position; const g = sm(F.CANDLE - 14, F.CANDLE + 6, f); BOTTLES.candle.visible = f >= F.OPEN - 10 && f < 886; BOTTLES.candle.position.set(op.x, op.y + 0.38, op.z); BOTTLES.candle.scale.set(1, Math.max(0.01, g), 1);
      const fly = f >= F.SHOT - 2 ? e3((f - F.SHOT + 2) / 10) : 0; BOTTLES.capM.position.set(lerp(cp.x, ghead.x, fly), cp.y + 0.38 + Math.sin(Math.PI * fly) * 0.6 + fly * (ghead.y + 0.3 - cp.y - 0.38), lerp(cp.z, ghead.z, fly)); BOTTLES.capM.visible = f < 886 && (f < F.SHOT + 12); }
    // ---------- Duke's ceiling: groan, burst, spray ----------
    { const groan = sm(F.WALLS - 10, F.CEIL, f) * (f < F.SPRAY ? 1 : 0); DK.bulge.scale.setScalar(0.3 + groan * (1.1 + 0.15 * Math.sin(f * 0.8))); DK.bulge.visible = !morning && f >= 886 && f < F.SPRAY + 2;
      DK.pipe.scale.set(1, 1 + groan * 0.06 * Math.sin(f * 0.9), 1);
      const bu = f >= F.SPRAY - 2; DK.hole.visible = bu; const tf = sm(F.SPRAY - 2, F.SPRAY + 14, f); DK.tile.visible = bu && !morning; DK.tile.position.set(DX + 0.6 + tf * 0.4, 3.3 - tf * tf * 3.2, -2.6 + tf * 0.3); DK.tile.rotation.set(tf * 1.5, 0, tf * 0.6);
      DK.column.visible = bu && !morning && f < 1052; DK.column.scale.set(1, sm(F.SPRAY - 2, F.SPRAY + 4, f), 1); DK.column.position.y = 3.3 - 3.3 * sm(F.SPRAY - 2, F.SPRAY + 4, f); DK.column.rotation.y = f * 0.3;
      SPRAY.forEach((d, k) => { const on = bu && !morning && f < 1052; d.visible = on; if (!on) return; const life = 24, ph = ((f - F.SPRAY) + k * 3) % life, t = ph / 30, a = hash(k) * 6.28, v = 1.2 + hash(k + 1) * 2.0;
        d.position.set(DX + 0.6 + Math.cos(a) * v * t, Math.max(0.03, 0.4 + 3.2 * t - 4.9 * t * t * 3), -2.6 + Math.sin(a) * v * t); });
      ICE.visible = morning; }
    if (SET === 'duke' && !morning && f >= F.SPRAY) K.steam(f, [DX + 0.6, 0.3, -2.6], { rate: 14, life: 40, size: 1.2, rise: 1.0, color: '#d8eeff', seed: 5, alpha: 0.6 });
    // ---------- x-ray ----------
    { const xr = SET === 'xr'; XR.g.visible = xr; const gi = sm(F.FREEZE - 6, F.NOWHERE, f); XR.topI.scale.set(1, 0.6 + gi * 1.6, 1); XR.topI.position.x = -1.3 + gi * 0.4; XR.botI.scale.set(1, 0.6 + gi * 1.0, 1); XR.botI.position.x = -1.3 + gi * 0.2;
      const burst = f >= F.GROW2 - 2; XR.top.scale.set(1 + (burst ? 0.25 : gi * 0.12 * (1 + Math.sin(f * 1.2) * 0.3)), 1, 1 + (burst ? 0.25 : gi * 0.12)); XR.crack.show(burst ? sm(F.GROW2 - 2, F.GROW2 + 6, f) : 0);
      XR.pieces.forEach((s, k) => { const u = (f - F.GROW2 + 2) / 30; s.visible = xr && burst && u < 1; s.position.set(0.8 + Math.cos(k) * u * 1.5, 2.2 + Math.sin(k * 1.7) * u * 1.2 + u * 0.5 - u * u * 1.5, Math.sin(k) * u); });
      XR.flow.show(f >= F.DRIPT - 6 ? sm(F.DRIPT - 6, F.DOOR, f) : 0); const dp = ((f - F.DRIPT) % 16) / 16; XR.drip.visible = xr && f >= F.DRIPT; XR.drip.position.set(2.0, 0.6 - dp * 0.6, 0.25); }
    K.set.extrasFrame(f, EXTRAS, K.T); EXTRAS.forEach((e) => { e.r.root.visible = SET === 'lane'; });
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y, p.z], [p.x, p.y + h, p.z]]; };
    const dp = DUCK.root.position, DUCKP = [[dp.x - 0.4, dp.y, dp.z - 0.3], [dp.x + 0.4, dp.y + 1.0, dp.z + 0.3]];
    if (sh(0, 48)) {           // 1. hook: Wren turns the tap, drips fall, Puddles holds an umbrella in the sink (full, slow push)
      cam = K.fit([...P(WREN), ...DUCKP, [TAP[0], 1.3, -3.3]], { yaw: lerp(72, 80, u), pitch: 8, fov: 40 * K.push(u, 0.06), margin: 1.12, maxDist: 5 });
    } else if (sh(48, 94)) {   // 2. glide out + rise: the whole kitchen, taps dripping, the snowy window
      cam = K.fit([...P(WREN), ...DUCKP, [3.0, 0.8, -3.3], [-1.8, 2.4, -3.6]], { yaw: lerp(78, 96, e3(u)), pitch: lerp(8, 14, e3(u)), fov: 46, margin: 1.05, maxDist: 6.5 });
    } else if (sh(94, 140)) {  // 3. Frostbite Lane at night, snow falling, -30 (wide crane down)
      cam = { pos: [X0 - 1.5 + u * 0.8, lerp(3.4, 2.2, e3(u)), lerp(10, 8.5, u)], look: [X0 - 2.6, 2.4, -7], fov: 50 }; dof = { focus: 12, cinf: 4 };
    } else if (sh(140, 182)) { // 4. the snowman taps the window; Wren and Puddles turn (from inside, over the counter)
      cam = { pos: [-0.2 + 0.2 * u, 1.55, -1.0], look: [-1.8, 1.55, -4.2], fov: 44 }; dof = { focus: 3.4, cinf: 6 };
    } else if (sh(182, 236)) { // 5. Grubb walks in with his clipboard, counting drops (full two-shot)
      cam = K.fit([...P(WREN), ...P(GRUBB, 1.8), [TAP[0], 1.2, -3.3]], { yaw: lerp(80, 86, u), pitch: 8, fov: 42, margin: 1.12, maxDist: 4.6 });
    } else if (sh(236, 284)) { // 6. "You're watering the sink!" (medium on Grubb, angry, Wren deadpan behind)
      const g = GRUBB.root.position; cam = K.fit([[g.x, g.y + 0.4, g.z], [g.x, g.y + 2.0, g.z], [TAP[0], 1.0, -3.3]], { yaw: lerp(62, 56, u), pitch: 4, fov: 38 * K.push(u, 0.08), margin: 1.2, maxDist: 3.6 }); dof = { focus: 2.6, cinf: 9 };
    } else if (sh(284, 330)) { // 7. he tapes every tap shut (full, glide)
      cam = K.fit([...P(GRUBB, 1.8), ...P(WREN), ...DUCKP], { yaw: lerp(100, 88, u), pitch: 10, fov: 40, margin: 1.12, maxDist: 5.5 });
    } else if (sh(330, 384)) { // 8. Wren peels the tape off — drip (medium over the sink)
      cam = K.fit([[TAP[0], 0.8, -3.3], [TAP[0], 1.5, -3.0], ...P(WREN)], { yaw: lerp(60, 52, u), pitch: 14, fov: 38, margin: 1.15, maxDist: 4 }); dof = { focus: 2.6, cinf: 8 };
    } else if (sh(384, 430)) { // 9. next door: Duke cranks his taps shut with a giant wrench (wide room)
      cam = K.fit([...P(DUKE, 2.2), [DTAP[0], 1.2, -3.3], [DX - 2.5, 0, 0.2], [DX - 1.8, 2.6, -3.4]], { yaw: lerp(70, 62, u), pitch: 10, fov: 44, margin: 1.06, maxDist: 6.5 });
    } else if (sh(430, 476)) { // 10. low angle on the giant wrench, shake on "wrench"
      cam = ofs(K.fit([...P(DUKE, 2.2), [DTAP[0], 1.1, -3.3]], { yaw: lerp(56, 66, u), pitch: -4, fov: 40, margin: 1.15, maxDist: 3.6 }), shk(F.WRENCH, 0.03));
    } else if (sh(476, 514)) { // 11. he hangs the framed bill (full)
      cam = K.fit([...P(DUKE, 2.2), [DX + 0.9, 2.3, -3.5]], { yaw: lerp(84, 92, u), pitch: 8, fov: 40, margin: 1.2, maxDist: 5 });
    } else if (sh(514, 550)) { // 12. insert: WATER BILL $0.00 (push)
      const b = BILL.position; cam = { pos: [b.x + 0.1, b.y - 0.05, b.z + lerp(1.4, 1.2, u)], look: [b.x, b.y, b.z], fov: 40 }; dof = { focus: 1.3, cinf: 16 };
    } else if (sh(550, 600)) { // 13. the street calls her Drippy Wren (wide, extras + sign, Wren on her porch)
      cam = { pos: [X0 - 4 - u * 0.6, 1.7, lerp(4.0, 3.4, u)], look: [X0 - 6.5, 1.3, -4.6], fov: 46 }; dof = { focus: 8, cinf: 4 };
    } else if (sh(600, 642)) { // 14. Puddles waddles to the frozen birdbath: he wants a pond (follow)
      cam = K.fit([...DUCKP, [BATH[0], 0, BATH[2]], [BATH[0], 1.3, BATH[2]]], { yaw: lerp(70, 82, u), pitch: 26, fov: 40, margin: 1.4, maxDist: 4.5 });
    } else if (sh(642, 700)) { // 15. the porch: Wren, Grubb, two frozen soda bottles (full)
      cam = K.fit([...P(WREN), ...P(GRUBB, 1.8), [X0 - 3.0, 1.1, -5.65], [X0 - 2.5, 1.5, -5.65]], { yaw: lerp(104, 96, u), pitch: 8, fov: 40, margin: 1.12, maxDist: 6 });
    } else if (sh(700, 730)) { // 16. push to the bottles on the rail
      cam = K.fit([[X0 - 3.2, 1.0, -5.65], [X0 - 2.3, 1.6, -5.65], ...P(GRUBB, 1.8)], { yaw: lerp(110, 116, u), pitch: 6, fov: 40, margin: 1.2, maxDist: 4 }); dof = { focus: 2.4, cinf: 8 };
    } else if (sh(730, 772)) { // 17. the open one grows an ice candle (insert, slow push)
      const p = BOTTLES.open.position; cam = { pos: [p.x + 0.25, p.y + 0.3, p.z + lerp(1.9, 1.7, u)], look: [p.x + 0.25, p.y + 0.28, p.z], fov: 40 }; dof = { focus: 1.8, cinf: 14 };
    } else if (sh(772, 834)) { // 18. the capped one shoots Grubb's hat off (wide, shake + punch)
      cam = ofs(K.fit([...P(WREN), ...P(GRUBB, 2.4), [X0 - 2.5, 1.1, -5.65], [X0 - 3.3, 3.0, -6.6]], { yaw: lerp(90, 84, u), pitch: 8, fov: 42 * K.punch(f, F.SHOT, 0.15, 6), margin: 1.08, maxDist: 6 }), shk(F.SHOT, 0.04));
    } else if (sh(834, 886)) { // 19. "You're watering the porch!" (medium on Grubb, hatless)
      const g = GRUBB.root.position; cam = K.fit([[g.x, g.y + 0.3, g.z], [g.x, g.y + 2.0, g.z], [X0 - 2.5, 1.3, -5.65]], { yaw: lerp(70, 62, u), pitch: 4, fov: 38, margin: 1.25, maxDist: 4 }); dof = { focus: 2.6, cinf: 9 };
    } else if (sh(886, 936)) { // 20. meanwhile: Duke asleep in his chair, the pipe bulges in the dark (wide)
      cam = K.fit([...P(DUKE, 1.5), [DX - 2.6, 0, 0.8], [DX + 0.6, 3.2, -3.4], [DX + 1.4, 0, -3.0]], { yaw: lerp(66, 76, u), pitch: 8, fov: 44 * K.push(u, 0.05), margin: 1.2, maxDist: 6.5 });
    } else if (sh(936, 980)) { // 21. insert: the pipe groans like a walrus (low, looking up)
      cam = { pos: [DX + 0.2, 2.0, -1.6 + 0.15 * u], look: [DX + 0.6, 2.95, -3.35], fov: 42 }; dof = { focus: 2.2, cinf: 12 };
    } else if (sh(980, 1052)) {// 22. 3 a.m.: the ceiling sprays like a shaken soda (wide, shake + punch)
      cam = ofs(K.fit([...P(DUKE, 2.2), [DX - 2.6, 0, 0.8], [DX + 0.6, 3.3, -2.6], [DX + 0.6, 0, -2.6], [DX + 2.4, 0, -1.0]], { yaw: lerp(76, 70, u), pitch: 10, fov: 46 * K.punch(f, F.SPRAY, 0.16, 6), margin: 1.2, maxDist: 6.5 }), shk(F.SPRAY, 0.05));
    } else if (sh(1052, 1104)) {// 23. x-ray: two pipes; ice grows in both (orbit)
      const g = XR.g.position, a = lerp(-0.25, 0.05, u); cam = { pos: [g.x + Math.sin(a) * 6.2, 0.9, g.z + Math.cos(a) * 6.2], look: [g.x + 0.12, 0.82, g.z], fov: 40 }; dof = { focus: 6.2, cinf: 6 };
    } else if (sh(1104, 1153)) {// 24. the shut pipe has nowhere to grow — it splits (closer on the top pipe, shake)
      const g = XR.g.position; cam = ofs({ pos: [g.x + 0.3, 1.35, g.z + lerp(4.6, 4.2, u)], look: [g.x + 0.2, 1.2, g.z], fov: 40 }, shk(F.GROW2, 0.03)); dof = { focus: 4.4, cinf: 8 };
    } else if (sh(1153, 1201)) {// 25. the dripping tap leaves it a door (bottom pipe, the flow line draws out)
      const g = XR.g.position; cam = { pos: [g.x + 0.5, 0.55, g.z + lerp(4.6, 4.2, u)], look: [g.x + 0.4, 0.42, g.z], fov: 40 }; dof = { focus: 4.4, cinf: 8 };
    } else if (sh(1201, 1270)) {// 26. morning: Duke's living room is an ice rink (wide crane)
      cam = K.fit([...P(DUKE, 2.2), ...DUCKP, [DX - 3.6, 0, 2.5], [DX + 0.6, 3.3, -2.6], [DX + 3.4, 0, -3]], { yaw: lerp(96, 84, e3(u)), pitch: lerp(18, 12, u), fov: 46, margin: 1.03, maxDist: 7 });
    } else if (sh(1270, 1330)) {// 27. Puddles skates his pond with the umbrella (follow)
      cam = K.fit([...DUCKP, ...P(DUKE, 2.2)], { yaw: lerp(110, 100, u), pitch: 8, fov: 40, margin: 1.4, maxDist: 5 });
    } else {                    // 28. Grubb slides in on his back — ends on the impact
      cam = ofs(K.fit([...P(GRUBB, 1.0), ...P(DUKE, 2.2), ...DUCKP], { yaw: lerp(86, 80, u), pitch: 12, fov: 42 * K.punch(f, TOTAL - 7, 0.14, 6), margin: 1.12, maxDist: 6 }), shk(TOTAL - 7, 0.04));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (SET === 'lane' || (SET === 'wren' && f >= 140 && f < 182)) K.rain(f, cam.look, { count: 700, speed: 1.3, len: 0.05, slant: 0.4, alpha: 0.9, area: 14 });
    if (f >= F.CRANK && f < F.WRENCH + 10) K.sparks(f, F.CRANK, F.WRENCH + 6, [DTAP[0] + 0.17, 1.2, -3.3], { dir: [0, 1, 0.5], rate: 3, speed: 2 });
    if (f >= TOTAL - 8) K.puff(f, TOTAL - 7, GRUBB.root.position.x + 0.4, GRUBB.root.position.z, 6, 0.25, '#e8f6ff');
    if (f >= F.SHOT && f < F.SHOT + 16) K.puff(f, F.SHOT, X0 - 2.5, -5.65, 5, 0.18, '#e8f4ff');
    K.mist(f, 384, 12); K.mist(f, 546, 12); K.mist(f, 882, 12); K.mist(f, 1046, 12); K.mist(f, 1196, 12);
    // ---------- graphics ----------
    K.badge(f, F.NINE, '9 TAPS · DRIP DRIP', { sx: 0.42, sy: 0.2 }, { icon: 'drop', f1: 94 });
    K.badge(f, F.FIFTY, '-30° · COLDEST IN 50 YEARS', { sx: 0.42, sy: 0.18 }, { icon: 'warn', f1: 182 });
    K.badge(f, F.ZERO, 'WATER BILL: $0', { sx: 0.42, sy: 0.2 }, { icon: 'coin', f1: 550 });
    K.badge(f, F.CANDLE, 'OPEN = ICE CANDLE', { sx: 0.42, sy: 0.18 }, { icon: 'check', f1: 772 });
    K.badge(f, F.SHOT, 'CAPPED = POP!', { sx: 0.42, sy: 0.24 }, { style: 'stamp', icon: 'warn', f1: 834 });
    K.badge(f, F.SHUT, 'SHUT PIPE: NO ROOM', { sx: 0.42, sy: 0.18 }, { icon: 'x', f1: 1153 });
    K.badge(f, F.DOOR, 'DRIP = A DOOR', { sx: 0.42, sy: 0.18 }, { style: 'stamp', icon: 'check', f1: 1201 });
    K.emote(f, F.SNOW, 'bang', () => [DUCK.root.position.x, DUCK.root.position.y + 0.9, DUCK.root.position.z], { dur: 26 });
    K.emote(f, F.SINK - 2, 'anger', GRUBB, { dur: 30 });
    K.emote(f, F.POND - 2, 'heart', () => [DUCK.root.position.x, DUCK.root.position.y + 0.95, DUCK.root.position.z], { dur: 28 });
    K.emote(f, F.SHOT + 2, 'qbang', GRUBB, { dur: 26 });
    K.emote(f, 900, 'zzz', DUKE, { dur: 60 });
    K.emote(f, F.SPRAY + 2, 'bang', DUKE, { dur: 26 });
    K.emote(f, TOTAL - 7, 'stars', GRUBB, { dur: 30 });
    // ---------- light: warm lamp-lit night inside, blue moonlit snow outside, cool x-ray, bright snowy morning ----------
    let Lt;
    if (SET === 'lane') Lt = K.light('night', { az: 200, el: 34, hemi: 1.2, sunI: 1.6, sun: '#a8b8ff', exposure: 2.6, sat: 0.82, bloom: 0.65, con: 0.42, vig: 0.36, ink: 0.55, cardTint: '#e8ecff', fog: '#141a2a', fogNear: 30, fogFar: 110 });
    else if (SET === 'xr') Lt = K.light('interior', { az: 110, el: 55, hemi: 0.3, sunI: 0.4, sun: '#9ab8ff', exposure: 0.9, sat: 0.5, bloom: 0.6, vig: 0.4, ink: 0.4, cardTint: '#e0e8ff', fog: '#0a1428', fogNear: 6, fogFar: 16 });
    else if (morning) Lt = K.light('interior', { az: 150, el: 40, hemi: 0.75, sunI: 1.4, sun: '#fff0dc', exposure: 1.3, sat: 0.78, bloom: 0.7, vig: 0.3, ink: 0.55, cardTint: '#f4f8ff', fog: '#2a2a34', fogNear: 14, fogFar: 40 });
    else Lt = K.light('interior', { az: 120, el: 55, hemi: 0.42, sunI: 0.9, sun: '#ffd6a8', exposure: 1.2, sat: 0.74, bloom: 0.6, vig: 0.36, ink: 0.55, cardTint: '#fff0e0', fog: '#2a2018', fogNear: 12, fogFar: 40 });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
