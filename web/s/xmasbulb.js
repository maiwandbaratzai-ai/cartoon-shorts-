// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "You Invented Christmas Lights. A Mouse Didn't Care." — invented story, engine 9: The Ladder (SCRIPTS.md §000).
// Second person: you climb from one giant roof bulb (Nutmeg the mouse rolls it home as a glowing cheese — it jams in his
// door) to 400 bulbs on one wire (one bite and the conga line stops), to a wire for every bulb (glowing spaghetti, you're
// stuck in it), to the tiny bridge wire hidden in every bulb: six mice bite, still glowing. You win the golden reindeer;
// Nutmeg finally gets his glowing cheese — its shiny nose — and chomps it on the last frame.
// Real why: old series strings went dark when one filament broke; each modern mini bulb hides a shunt the power hops across.
import { TOTAL, LINES, WORDS, wf } from './xmasbulb_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const wn = (li, str, k) => WORDS.filter((x) => x[2] === li && x[0].toLowerCase().replace(/[^a-z]/g, '').startsWith(str))[k][1];
let THREE, F = {}, TER, YOU, J1, J2, NUT, COUS = [], EXTRAS, BULBS = [], WIRES = [], WIN = [], SPAG = [], LOOPS = [], GB = {}, RD = {}, XB = {}, CONGA, POWER, LADDER, PODIUM;
let BITE = 0, MICE_T = [];
const TREE = [-6.2, 3.2], HOLE = [-4.55, 3.55], BUSH = [3.5, 1.45], PBOX = [1.6, 4.4], YOUL = [0.6, 4.9], POD = [-2.3, 10.25];
const H = (x, z) => (TER ? TER.h(x, z) : 0);

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { BIT: W(0, 'bit'), WHOLE: W(0, 'whole'), WENT: W(0, 'went'), DARK: W(0, 'dark'), JUDGES: W(1, 'judges'), EIGHT: W(1, 'eight'), PRIZE: W(1, 'prize'), GOLDEN: W(1, 'golden'),
      HOUR: W(2, 'hour'), HANG: W(2, 'hang'), GIANT: W(2, 'giant'), THINKS: W(3, 'thinks'), CHEESE: W(3, 'cheese'), ROLLS: W(3, 'rolls'), HOME: W(3, 'home'),
      STRING: W(4, 'string'), FOUR: W(4, 'four'), WIRE1: W(4, 'wire'), PERF1: W(4, 'perfect'), BITES: W(5, 'bites'), POP1: W(5, 'pop'), ALL1: W(5, 'all'), DIE: W(5, 'die'),
      POWER: W(6, 'power'), RUNS: W(6, 'runs'), CONGA: W(6, 'conga'), ONE: W(6, 'one'), FALLS: W(6, 'falls'), STOP: W(6, 'stop'),
      GIVE: W(7, 'give'), OWN: W(7, 'own'), PERF2: W(7, 'perfect'), EXCEPT: W(8, 'except'), SPAG: W(8, 'spaghetti'), STUCK: W(8, 'stuck'),
      WORSE: W(9, 'worse'), BROUGHT: W(9, 'brought'), FIVE: W(9, 'five'), HIDE: W(10, 'hide'), BRIDGE: W(10, 'bridge'), INSIDE: W(10, 'inside'),
      BREAKS: W(11, 'breaks'), HOPS: W(11, 'hops'), BRIDGE2: W(11, 'bridge'), CONGA2: W(11, 'conga'), DANCING: W(11, 'dancing'),
      SIX: W(12, 'six'), BITE6: W(12, 'bite'), POPS: [0, 1, 2].map((k) => wn(12, 'pop', k)), STILL: W(12, 'still'),
      CONGRATS: W(13, 'congratulations'), BUILT: W(13, 'built'), WIN: W(13, 'win'), REIN: W(13, 'reindeer'),
      FINALLY: W(14, 'finally'), GCHEESE: W(14, 'cheese'), SHINY: W(14, 'shiny'), NOSE: W(14, 'nose') };
    // ================= ground: rolling winter lawn with thousands of blades, leaves, pebbles; a road and sidewalks =================
    TER = N.terrain({ w: 140, d: 140, hills: 1.6, colors: ['#3e5230', '#4a5c34', '#5a5236'], keep: [[-16, 16, -9, 9.4]], seed: 12 });
    N.scatter({ x0: -15, x1: 15, z0: -0.2, z1: 9.0, h: H, kinds: { grass: 9000, grass2: 5000, dry: 2500, leaf: 1500, pebble: 700, twig: 260, stone: 30, mushroom: 30, flowerW: 160 }, avoid: [[-0.75, 0.75, 1.6, 9.2], [-5.2, 5.2, -7.5, 0.1]], clump: true, seed: 3 });
    N.scatter({ x0: -40, x1: 40, z0: -30, z1: -2, h: H, kinds: { grass: 5000, dry: 3000, leaf: 900, twig: 200, pebble: 400 }, avoid: [[-5.2, 5.2, -7.5, 0.2], [-16, -9, -6, 1], [9, 16, -6, 1]], clump: true, seed: 5 });
    const G = K.group();
    const path = K.mat('rock', '#8a8278', { detail: 0.4, amt: 0.3, grime: 0.6 });
    for (let z = 1.7; z < 9; z += 0.62) K.slab(-0.6 + hash(z) * 0.08, 0.6, H(0, z) - 0.04, H(0, z) + 0.05, z, z + 0.54, path, G, false);
    K.slab(-40, 40, -0.1, 0.12, 9.4, 11.0, K.mat('rock', '#a39a8c', { detail: 0.5, grime: 0.4 }), G, false); K.slab(-40, 40, 0.1, 0.16, 10.95, 11.1, K.paint('#d8cdb4'), G);
    K.slab(-40, 40, -0.1, 0.0, 11.1, 18.5, K.mat('rock', '#34343a', { detail: 1.0, amt: 0.2 }), G, false);
    for (let x = -38; x < 40; x += 4) K.slab(x, x + 2, 0.002, 0.01, 14.7, 14.9, K.paint('#f2c230'), G, false);
    K.slab(-40, 40, -0.1, 0.12, 18.5, 20.5, K.mat('rock', '#a39a8c', { detail: 0.5 }), G, false);
    // ================= the house: two floors, pitched roof, chimney, porch roof on posts, warm windows =================
    const house = S.building({ w: 9.6, d: 7, floors: 2, kind: 'plaster', color: '#d9b98e', gable: 'pitched', roof: '#5a2e2a', shutters: '#2a5a3a', flowers: true, seed: 22 }, G); house.position.set(0, 0, 0);
    const trim = K.paint('#f4efe4', { rough: 0.5 }), wood = K.mat('wood', '#6a4028');
    K.slab(-1.6, 1.6, 2.6, 2.75, 0, 1.75, K.mat('wood', '#5a2e2a'), G); for (const x of [-1.5, 1.5]) K.cyl(0.07, 0.08, 2.6, trim, x, 0, 1.65, G, 10);
    K.slab(-1.65, 1.65, 2.75, 2.82, 1.6, 1.8, trim, G);
    K.slab(-1.6, 1.6, 0, 0.18, 0, 1.75, K.mat('wood', '#8a6040'), G, false);
    { const wr = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.09, 10, 24), K.toon({ color: '#2f5a30', kind: 'fabric', amt: 0.4 })); wr.position.set(-0.04, 1.75, 0.06); G.add(wr); for (let k = 0; k < 8; k++) K.sphere(0.035, K.paint(k % 2 ? '#c0392b' : '#f2c230', { rough: 0.3 }), -0.04 + Math.cos(k * 0.8) * 0.32, 1.75 + Math.sin(k * 0.8) * 0.32, 0.14, G); K.rbox(0.18, 0.12, 0.05, 0.02, K.paint('#c0392b'), -0.04, 1.43, 0.12, G); }
    { const no = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.22), S.textMat('No. 12', { bg: '#2a5a3a', fg: '#f4efe4', w: 200, h: 90 })); no.position.set(1.2, 2.25, 0.05); G.add(no); }
    // warm windows (curtains, glow) — they go dark in the hook
    for (const fl of [0, 1]) for (const x of [-4.0, -2.4, 0.8, 2.4, 4.0, -0.8]) { if (fl === 0 && Math.abs(x) < 1) continue;
      const g = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(hash(x + fl) > 0.5 ? '#ffc070' : '#ffb060').multiplyScalar(1.15) })); g.position.set(x, fl * 3 + 1.56, -0.02); sc.add(g); WIN.push(g);
      for (const sx of [-1, 1]) K.slab(x + sx * 0.39 - 0.12, x + sx * 0.39 + 0.12, fl * 3 + 0.8, fl * 3 + 2.35, -0.015, 0.0, K.toon({ color: fl ? '#a8302a' : '#2a5a6a', kind: 'fabric', amt: 0.4 }), G, false); }
    // ladder
    LADDER = K.group(sc); { const lw = K.mat('wood', '#a8783a'); for (const sx of [-0.25, 0.25]) { const r = K.rbox(0.07, 6.0, 0.07, 0.02, lw, sx, 3.0, 0, LADDER); void r; } for (let k = 0; k < 16; k++) K.rbox(0.5, 0.05, 0.05, 0.015, lw, 0, 0.3 + k * 0.37, 0, LADDER); LADDER.position.set(-2.9, 0, 0.75); LADDER.rotation.x = -0.12; }
    // picket fence with a gate gap, mailbox, a sign with words
    const fenceM = K.paint('#efe6d6', { rough: 0.6 });
    for (const [a, b] of [[-14, -0.9], [0.9, 14]]) { for (let x = a; x <= b; x += 0.32) K.rbox(0.09, 1.05, 0.05, 0.02, fenceM, x, H(x, 9) + 0.52, 9.0, G); for (const y of [0.35, 0.82]) K.slab(a, b, H(0, 9) + y, H(0, 9) + y + 0.08, 8.95, 8.98, fenceM, G); }
    for (const x of [-0.95, 0.95]) { K.rbox(0.16, 1.35, 0.16, 0.03, fenceM, x, 0.68, 9.0, G); K.sphere(0.1, fenceM, x, 1.42, 9.0, G); }
    { K.cyl(0.04, 0.04, 1.1, wood, 2.2, 0, 9.5, G, 8); K.rbox(0.28, 0.24, 0.48, 0.1, K.paint('#2a4a8a', { rough: 0.3 }), 2.2, 1.2, 9.5, G); const mb = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.14), S.textMat('THE NUTSONS', { bg: '#2a4a8a', fg: '#f4efe4', w: 300, h: 100, border: false })); mb.position.set(2.2, 1.2, 9.75); G.add(mb); K.rbox(0.03, 0.18, 0.1, 0.01, K.paint('#c0392b'), 2.36, 1.38, 9.4, G); }
    { const sg = S.board('BEST LIGHTS|ON ELM ST.', 1.4, 0.9, { frame: '#2a5a3a', bg: '#f4ead2', fg: '#a8302a' }, G); sg.position.set(-4.0, H(-4, 8.3) - 0.5, 8.3); sg.rotation.y = 0.15; }
    // the fir tree + Nutmeg's tiny house (door + sign) in a stump at its foot
    { const T = K.group(G); T.position.set(TREE[0], H(TREE[0], TREE[1]), TREE[1]); K.cyl(0.18, 0.24, 1.2, K.mat('wood', '#4a3020'), 0, 0, 0, T, 10);
      for (let k = 0; k < 5; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.75 - k * 0.3, 1.6, 12), K.toon({ color: k % 2 ? '#2a5230' : '#24482a', kind: 'fabric', amt: 0.5, bump: 0.02 })); c.position.y = 1.2 + k * 0.78; c.castShadow = true; T.add(c); }
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), K.gold({ rough: 0.2 })); star.position.y = 5.3; star.scale.set(1, 1.3, 0.4); T.add(star); }
    { const M = K.group(G); M.position.set(HOLE[0], H(HOLE[0], HOLE[1]), HOLE[1]); M.rotation.y = 0.7; K.cyl(0.42, 0.48, 0.55, K.mat('wood', '#7a5434'), 0, 0, 0, M, 14); K.cyl(0.43, 0.43, 0.04, K.mat('wood', '#c8a070'), 0, 0.55, 0, M, 14);
      K.rbox(0.24, 0.3, 0.05, 0.06, K.paint('#a8302a', { rough: 0.4 }), 0, 0.17, 0.44, M); K.sphere(0.018, K.gold(), 0.07, 0.17, 0.48, M);
      const ns = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.13), S.textMat('NUTMEG', { bg: '#f4ead2', fg: '#3a2418', w: 260, h: 80 })); ns.position.set(0, 0.42, 0.47); M.add(ns); }
    // bushes, a snowman-ish lawn reindeer (wood), neighbour houses with their own lights, street lamps, the far side of the street
    for (const [x, z, s] of [[BUSH[0], BUSH[1], 0.8], [-2.6, 1.6, 1.1], [5.6, 1.7, 1.0], [-9, 8.2, 1.2], [9.5, 8.0, 1.1]]) N.bush({ x, y: H(x, z), z, size: s, seed: x * 3 | 0, colors: ['#2f5a30', '#3a6a34', '#26482a'] });
    for (const [x, ry, c, sd] of [[-14.5, 0.25, '#b8c8d8', 31], [14.5, -0.25, '#c8a8a0', 33]]) { const b = S.building({ w: 8, d: 7, floors: 2, kind: 'plaster', color: c, gable: 'pitched', shutters: '#7a2a2a', seed: sd }, G); b.position.set(x, 0, -1.5); b.rotation.y = ry; }
    const far = [['BAKERY', '#e8c88a'], [null, '#a8c0d0'], ['TOYS', '#c8a8d8'], [null, '#d88a6a'], ['CAFE', '#b8c8a0']];
    far.forEach(([s, c], k) => { const b = S.building({ w: 7, d: 6, floors: 2, color: c, gable: k % 2 ? 'pitched' : 'flat', shop: s, shutters: '#2a4a6a', flowers: true, seed: k + 40 }, G); b.position.set(-16 + k * 8, 0.12, 24.5); b.rotation.y = Math.PI; });
    for (const x of [-9, 7]) { const l = S.streetLamp(G, true); l.position?.set?.(x, 0.12, 10.6); }
    for (const [x, sd, kind, col] of [[-12, 3, 'hatch', '#7a2a2a'], [10, 4, 'van', '#2a5a7a']]) { const c = S.car({ kind, color: col, seed: sd }, G); c.g.position.set(x, 0, 12.4); }
    for (const x of [-20, 18]) { const t = S.tree({ h: 4.4, seed: x + 50, colors: ['#3a5a2a', '#2f4a26', '#4a6a30'] }, G); t.position.set(x, 0.12, 19.6); }
    N.scatter({ x0: -30, x1: 30, z0: 9.4, z1: 20.4, h: (x, z) => (z < 11.1 || z > 18.5 ? 0.12 : 0), kinds: { leaf: 1300, pebble: 700, twig: 120 }, avoid: [[-30, 30, 11.2, 18.4]], seed: 11 });
    N.mountains({ radius: 95, count: 9, h: 14, arc: [Math.PI * 1.15, Math.PI * 1.85], seed: 4, rock: '#4a4a5a', rock2: '#3a3a48' });
    // neighbours' lights (always on, static)
    const nOn = ['#ff4a3a', '#5aff7a', '#ffd040', '#4aa0ff'].map((c) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.6) }));
    for (const [x0, ry] of [[-14.5, 0.25], [14.5, -0.25]]) for (let k = 0; k < 26; k++) { const t = k / 25, lx = (t - 0.5) * 8; const s = K.sphere(0.06, nOn[k % 4], 0, 0, 0, G); s.position.set(x0 + lx * Math.cos(ry), 6.1 - 0.12 * Math.sin((t * 6 % 1) * Math.PI), -1.5 + 0.3 - lx * Math.sin(ry)); }
    // power box with a sign
    POWER = K.group(sc); { K.rbox(0.7, 0.5, 0.45, 0.06, K.paint('#4a5058', { rough: 0.35, metal: 0.4 }), 0, 0.25, 0, POWER); const t = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.16), S.textMat('POWER', { bg: '#f2c230', fg: '#1a1a1a', w: 200, h: 64, border: false })); t.position.set(0, 0.36, 0.23); POWER.add(t); for (let k = 0; k < 4; k++) K.rbox(0.08, 0.08, 0.02, 0.02, K.paint('#1a1a1a'), -0.24 + k * 0.16, 0.16, 0.235, POWER); POWER.position.set(PBOX[0], H(PBOX[0], PBOX[1]), PBOX[1]); }
    S.bake(G);
    // ================= hero prop: the light strings (glossy bulbs, sockets, a dark green wire) =================
    const COLS = ['#ff3a2a', '#3aff6a', '#ffc83a', '#3a8aff', '#ff7ad0'];
    const MON = COLS.map((c) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.7) }));
    const MOFF = COLS.map((c) => K.paint(new THREE.Color(c).multiplyScalar(0.35).getStyle(), { rough: 0.15 }));
    const sock = K.paint('#1f4a26', { rough: 0.5 }), wireM = K.paint('#1a3a20', { rough: 0.6 });
    const bulbGeo = new THREE.SphereGeometry(0.075, 12, 8); bulbGeo.scale(1, 1.55, 1);
    const strand = (pts, step) => { const out = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(L / step)); for (let k = 0; k < n; k++) { const t = k / n; out.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t) - 0.1 * Math.sin(Math.PI * ((t * Math.max(1, Math.round(L / 1.1))) % 1)) * (Math.abs(b[1] - a[1]) < 0.5 ? 1 : 0), lerp(a[2], b[2], t)]); } } out.push(pts[pts.length - 1]); return out; };
    const paths = [
      strand([[-4.95, 6.15, 0.32], [4.95, 6.15, 0.32]], 0.3),
      strand([[4.95, 6.05, 0.32], [4.95, 0.7, 0.32], [4.4, 0.75, 1.6], [4.0, 0.95, 2.45], [3.4, 0.7, 2.75], [2.9, 0.75, 2.6], [2.4, 0.9, 2.2]], 0.3),
      strand([[-1.65, 2.62, 1.82], [1.65, 2.62, 1.82]], 0.28),
      strand([[-4.95, 6.05, 0.32], [-4.95, 0.7, 0.32], [-3.6, 0.85, 1.6], [-2.3, 0.8, 2.2]], 0.3),
      (() => { const o = []; for (let k = 0; k <= 36; k++) { const t = k / 36, a = t * Math.PI * 6 + 0.6, r = 1.6 * (1 - t) + 0.3; o.push([TREE[0] + r * Math.cos(a), H(TREE[0], TREE[1]) + 1.0 + t * 3.9, TREE[1] + r * Math.sin(a)]); } return o; })(),
      strand([[1.2, 1.0, 8.94], [9, 1.0, 8.94]], 0.32), strand([[-9, 1.0, 8.94], [-1.2, 1.0, 8.94]], 0.32)];
    let ord = 0;
    paths.forEach((pts, pi) => { const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1] + 0.05, p[2]))), pts.length * 3, 0.012, 5), wireM); sc.add(tube); WIRES.push({ m: tube, pi, n: tube.geometry.index.count });
      pts.forEach((p, k) => { const g = K.group(sc); g.position.set(p[0], p[1], p[2]); const s = K.cyl(0.022, 0.026, 0.07, sock, 0, -0.02, 0, g, 8); void s; const c = (k + pi * 2) % COLS.length; const b = new THREE.Mesh(bulbGeo, MON[c]); b.position.y = -0.13; g.add(b);
        BULBS.push({ g, b, c, pi, k, p, ord: ord++ }); }); });
    // the bitten bulb (bush strand, low enough for a mouse)
    { let best = 0, bd = 1e9; BULBS.forEach((B, i) => { if (B.pi !== 1) return; const d = Math.hypot(B.p[0] - 3.2, B.p[2] - 2.65); if (d < bd) { bd = d; best = i; } }); BITE = best; }
    { const cand = BULBS.map((B, i) => [B, i]).filter(([B]) => (B.pi === 1 && B.p[1] < 1.2 && B.p[2] > 0.8) || (B.pi === 3 && B.p[1] < 1.0 && B.p[2] > 0.8)); MICE_T = [0, 3, 6, 9, 12, 15].map((k) => cand[Math.min(cand.length - 1, k)][1]); }
    CONGA = K.trace(BULBS.filter((B) => B.pi === 0 || B.pi === 1).map((B) => [B.p[0], B.p[1] + 0.07, B.p[2] + 0.03]), { color: '#fff3b0', r: 0.03 });
    // "a wire for every bulb": glowing spaghetti from bulbs to the power box
    const SPM = COLS.map((c) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.05) }));
    for (let k = 0; k < 64; k++) { const B = BULBS[Math.floor(hash(k * 7 + 1) * BULBS.length)]; const pts = [new THREE.Vector3(...B.p)];
      for (let j = 0; j < 3; j++) pts.push(new THREE.Vector3(lerp(B.p[0], PBOX[0], (j + 1) / 4) + (hash(k * 13 + j) - 0.5) * 4, Math.max(0.15, lerp(B.p[1], 0.3, (j + 1) / 4) + (hash(k * 17 + j) - 0.5) * 2.5), lerp(B.p[2], PBOX[1], (j + 1) / 4) + (hash(k * 19 + j) - 0.5) * 2));
      pts.push(new THREE.Vector3(PBOX[0] + (hash(k) - 0.5) * 0.4, 0.2, PBOX[1] + 0.1));
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.022, 5), SPM[k % SPM.length]); sc.add(m); SPAG.push({ m, n: m.geometry.index.count, k }); }
    for (let k = 0; k < 3; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.3 - k * 0.03, 0.025, 6, 28), SPM[(k + 1) % 5]); t.rotation.x = Math.PI / 2 + (k - 1) * 0.3; t.position.set(YOUL[0], 0.55 + k * 0.42, YOUL[1]); sc.add(t); LOOPS.push(t); }
    // ================= hero prop 2: the giant bulb (glass, chrome screw base, glowing filament) =================
    GB.g = K.group(sc); { const glass = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe9a0').multiplyScalar(1.35) })); glass.scale.y = 1.12; GB.g.add(glass); GB.glass = glass;
      GB.off = K.glass({ color: '#fff4c8', opacity: 0.55 }); GB.on = glass.material;
      const nk = K.cyl(0.2, 0.26, 0.22, K.glass({ color: '#fff4c8', opacity: 0.5 }), 0, 0.38, 0, GB.g, 18); void nk;
      for (let k = 0; k < 5; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.03, 8, 22), K.chrome()); r.rotation.x = Math.PI / 2; r.position.y = 0.6 + k * 0.06; GB.g.add(r); }
      K.cyl(0.17, 0.17, 0.32, K.chrome(), 0, 0.56, 0, GB.g, 18); K.sphere(0.06, K.gold(), 0, 0.92, 0, GB.g); }
    GB.cord = K.cyl(0.015, 0.015, 1, K.paint('#1a3a20'), 0, 0, 0, sc, 6);
    GB.lamp = K.lamp(1.0, 1.6, 2.0, { color: '#ffd890', intensity: 0, distance: 12, glowS: 2.4 });
    // ================= hero prop 3: the golden reindeer on a velvet podium =================
    PODIUM = K.group(sc); { const vel = K.toon({ color: '#8a1a2a', kind: 'fabric', amt: 0.4 }), gd = K.gold({ rough: 0.22 });
      K.rbox(0.9, 0.85, 0.7, 0.06, vel, 0, 0.42, 0, PODIUM); K.rbox(0.98, 0.06, 0.78, 0.02, gd, 0, 0.86, 0, PODIUM); K.rbox(0.98, 0.06, 0.78, 0.02, gd, 0, 0.03, 0, PODIUM);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.24), S.textMat('BEST LIGHTS', { bg: '#f2d070', fg: '#5a1a1a', w: 280, h: 96 })); pl.position.set(0, 0.5, 0.36); PODIUM.add(pl);
      RD.g = K.group(PODIUM); RD.g.position.y = 0.89; const R = RD.g;
      const bd = K.sphere(0.2, gd, 0, 0.5, 0, R); bd.scale.set(1.0, 0.75, 1.6); K.sphere(0.07, gd, 0, 0.55, -0.32, R);
      for (const [x, z] of [[-0.1, -0.2], [0.1, -0.2], [-0.1, 0.2], [0.1, 0.2]]) K.cyl(0.03, 0.035, 0.38, gd, x, 0.0, z, R, 8);
      const nk = K.cyl(0.06, 0.08, 0.3, gd, 0, 0.62, 0.28, R, 10); nk.rotation.x = 0.5; const hd = K.sphere(0.1, gd, 0, 0.82, 0.38, R); hd.scale.set(0.9, 0.85, 1.3);
      for (const sx of [-1, 1]) { const a = K.cyl(0.015, 0.018, 0.28, gd, sx * 0.07, 0.92, 0.33, R, 6); a.rotation.z = -sx * 0.5; for (let k = 0; k < 2; k++) { const b = K.cyl(0.01, 0.013, 0.12, gd, sx * (0.12 + k * 0.04), 1.0 + k * 0.05, 0.33, R, 6); b.rotation.z = sx * 0.6; } }
      RD.nose = K.sphere(0.055, K.paint('#d0202a', { rough: 0.12 }), 0, 0.8, 0.52, R); RD.noseOn = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb040').multiplyScalar(1.8) }); RD.noseOff = RD.nose.material;
      for (const [x, y, z] of [[0, 0.85, 0.47]]) { void x; void y; void z; } }
    PODIUM.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    // ================= x-ray hero bulb for the explanation =================
    XB.g = K.group(sc); XB.g.position.set(2.6, 1.35, 6.6); { const g = XB.g;
      const shell = new THREE.Mesh(new THREE.SphereGeometry(0.2, 28, 18), K.glass({ color: '#bfe8ff', opacity: 0.25 })); shell.scale.y = 1.6; shell.position.y = 0.05; g.add(shell);
      const base = K.cyl(0.11, 0.11, 0.26, K.chrome(), 0, -0.48, 0, g, 18); void base; for (let k = 0; k < 4; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.012, 6, 20), K.chrome()); r.rotation.x = Math.PI / 2; r.position.y = -0.44 + k * 0.05; g.add(r); }
      for (const sx of [-1, 1]) K.cyl(0.006, 0.006, 0.42, K.chrome(), sx * 0.07, -0.25, 0, g, 6);
      const fil = (sx) => { const pts = []; for (let k = 0; k <= 8; k++) pts.push(new THREE.Vector3(sx * (0.07 - k * 0.0087), 0.17 + 0.03 * (k % 2 ? 1 : -1), 0)); return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.006, 5), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd070').multiplyScalar(2) })); };
      XB.fL = fil(-1); XB.fR = fil(1); g.add(XB.fL); g.add(XB.fR);
      const hel = []; for (let k = 0; k <= 60; k++) { const t = k / 60, a = t * Math.PI * 10; hel.push(new THREE.Vector3(lerp(-0.07, 0.07, t), -0.06 + 0.012 * Math.sin(a), 0.012 * Math.cos(a))); }
      XB.bridge = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hel), 90, 0.005, 5), K.gold({ rough: 0.15 })); g.add(XB.bridge);
      XB.box = K.holoBox(0.62, 0.95, 0.5, 0, -0.12, 0, g);
      XB.pA = K.trace([[-0.11, -0.6, 0.02], [-0.07, -0.45, 0.02], [-0.07, 0.17, 0.02], [0.07, 0.17, 0.02], [0.07, -0.45, 0.02], [0.11, -0.6, 0.02]].map((p) => [p[0] + 2.6, p[1] + 1.35, p[2] + 6.6]), { color: '#fff070', r: 0.009 });
      XB.pB = K.trace([[-0.11, -0.6, 0.03], [-0.07, -0.45, 0.03], [-0.07, -0.06, 0.03], [0.07, -0.06, 0.03], [0.07, -0.45, 0.03], [0.11, -0.6, 0.03]].map((p) => [p[0] + 2.6, p[1] + 1.35, p[2] + 6.6]), { color: '#5aff8a', r: 0.012 }); }
    // ================= lamps (max 4): porch, street, the giant bulb, a warm pool by the tree =================
    K.lamp(-0.04, 2.45, 1.0, { color: '#ffc070', intensity: 9, distance: 9, glowS: 0.5 });
    K.lamp(-9, 4.1, 10.6, { color: '#ffb860', intensity: 18, distance: 16, glowS: 1.0 });
    GB.tl = K.lamp(TREE[0] + 1.2, 2.6, TREE[1] + 1.2, { color: '#ffd0a0', intensity: 7, distance: 7, glowS: 0.01, glowA: 0 });
    // ================= cast =================
    YOU = K.stick({ jacket: '#b8262a', pants: '#2a3048', hat: 'beanie', hatColor: '#2a7a3a', scarf: '#f2c230', glasses: true, belt: '#3a2418', pockets: true, hairStyle: 'short', hair: '#5a3420' }, { key: 'you' });
    J1 = K.stick({ jacket: '#2a2a3a', pants: '#2a2a30', hat: 'tophat', bowtie: '#c0392b', vest: '#c8a030', moustache: '#4a3020', collar: '#ffffff', build: 'stout' }, { key: 'j1' });
    J2 = K.stick({ jacket: '#5a3a7a', pants: '#3a2a1e', hairStyle: 'bun', hair: '#c8c4c0', glasses: '#c8a030', scarf: '#2a7a6a', collar: '#ffffff', belt: '#3a2418' }, { key: 'j2' });
    NUT = K.animal('mouse', { name: 'nutmeg', scale: 2.4, color: '#b08a6a', belly: '#f2e6d6' });
    { const cap = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.16, 12), K.toon({ color: '#c0392b', kind: 'fabric', amt: 0.3 })); cap.position.set(0, 0.16, -0.02); cap.rotation.x = -0.4; NUT.head.add(cap); K.sphere(0.03, K.paint('#ffffff'), 0, 0.24, -0.08, NUT.head); }
    for (let k = 0; k < 5; k++) COUS.push(K.animal('mouse', { name: 'c' + k, scale: 2.0 + hash(k) * 0.4, color: ['#a4a2b0', '#8a7a6a', '#c8b8a8', '#7a6a5a', '#b0a090'][k] }));
    EXTRAS = S.extras(3, { x0: -14, len: 28, z: 19.6, spread: 0.6, seed: 9 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    // ---------- light-string state ----------
    const earlier = f >= 186 && f < 341;                        // an hour earlier: no strings yet
    const grow = (B) => f < 341 ? 1 : f < 420 ? sm(352 + B.ord * 0.32, 358 + B.ord * 0.32, f) : 1;
    const allOn = (f < F.WHOLE) || (f >= 341 && f < F.ALL1) || (f >= 520 && f < F.STOP) || (f >= F.OWN && f < 856) || f >= 856;
    const dead = new Set(); if ((f >= F.BIT + 6 && f < 186) || (f >= F.POP1 && f < 520) || (f >= F.FALLS && f < 629) || (f >= 941)) dead.add(BITE);
    F.POPS.forEach((p, k) => { if (f >= p) { dead.add(MICE_T[k * 2]); dead.add(MICE_T[k * 2 + 1]); } });
    const dance = (f >= 560 && f < F.STOP) || (f >= 1000 && f < 1120);
    BULBS.forEach((B, i) => { const gr = grow(B); B.g.visible = !earlier && gr > 0.01; B.g.scale.setScalar(Math.max(0.01, gr));
      const on = allOn && !dead.has(i) && gr > 0.9; B.b.material = on ? K.__MON?.[B.c] || B.b.material : B.b.material;
      B.on = on; B.g.rotation.z = dance ? 0.35 * Math.sin(f * 0.35 - B.ord * 0.5) : 0.05 * Math.sin(f * 0.05 + i);
      if (i === BITE && f >= F.FALLS && f < 629) { const u = clamp((f - F.FALLS) / 8, 0, 1); B.b.position.y = -0.13 - 0.5 * u * u; } else B.b.position.y = -0.13; });
    if (!K.__MON) { K.__MON = []; K.__MOFF = []; BULBS.forEach((B) => { if (!K.__MON[B.c]) { K.__MON[B.c] = B.b.material; K.__MOFF[B.c] = new THREE.MeshStandardMaterial({ color: B.b.material.color.clone().multiplyScalar(0.18), roughness: 0.15, metalness: 0.1 }); } }); }
    BULBS.forEach((B) => { B.b.material = B.on ? K.__MON[B.c] : K.__MOFF[B.c]; });
    WIRES.forEach((w) => { w.m.visible = !earlier; w.m.geometry.setDrawRange(0, f >= 341 && f < 430 ? Math.floor(w.n * sm(350, 412, f) / 3) * 3 : w.n); });
    WIN.forEach((w) => { w.visible = !(f >= F.WENT && f < 186); });
    // spaghetti: half on "own wire", the rest on "spaghetti"; gone after the mist into the x-ray
    SPAG.forEach((s) => { const a = s.k < 32 ? sm(F.GIVE, F.OWN + 4, f) : sm(F.EXCEPT, F.SPAG + 6, f); const vis = f >= F.GIVE && f < 852 && a > 0.01; s.m.visible = vis; if (vis) s.m.geometry.setDrawRange(0, Math.floor(s.n * a / 3) * 3); });
    LOOPS.forEach((t, k) => { const a = e3((f - F.STUCK + 4 - k * 3) / 7); t.visible = f >= F.STUCK - 4 && f < 852; t.scale.setScalar(Math.max(0.01, a)); });
    POWER.visible = f >= F.GIVE - 20;
    // ---------- the giant bulb: lowers on its cord, glows, drops, rolls home and jams in Nutmeg's door ----------
    const gbOn = f >= F.GIANT - 2; GB.g.visible = f >= 190; GB.cord.visible = f >= 190 && f < 300;
    let gp = [1.0, 1.65, 2.05], roll = 0;
    if (f < 300) gp = [1.0, lerp(2.9, 1.65, e3((f - F.HANG + 6) / 14)), 2.05];
    else if (f < 306) gp = [1.0, lerp(1.65, 0.5, ((f - 300) / 6) ** 2), 2.05];
    else { const u = sm(F.ROLLS - 2, 345, f); gp = [lerp(1.0, HOLE[0] + 0.55, u), 0.5, lerp(2.05, HOLE[1] + 0.35, u)]; roll = u * 9; }
    GB.g.position.set(gp[0], gp[1] + H(gp[0], gp[2]) * (f >= 300 ? 1 : 0), gp[2]); GB.g.rotation.set(f < 306 ? 0 : Math.PI / 2 * sm(300, 306, f), 0, f >= 306 ? roll : 0);
    if (f >= 306) GB.g.rotation.set(0.3, 0, Math.PI / 2 + roll);
    GB.cord.position.set(1.0, (2.7 + gp[1] + 0.9) / 2, 2.05); GB.cord.scale.y = Math.max(0.05, 2.7 - gp[1] - 0.9 + 0.01); GB.cord.position.y = gp[1] + 0.9;
    GB.glass.material = gbOn ? GB.on : GB.off;
    GB.lamp.base = gbOn && GB.g.visible ? 14 : 0; GB.lamp.light.position.set(gp[0], gp[1] + 0.4, gp[2] + 0.3); if (GB.lamp.glow) { GB.lamp.glow.position.copy(GB.lamp.light.position); GB.lamp.glow.visible = gbOn && GB.g.visible; }
    // ---------- the reindeer nose glows at the end ----------
    RD.nose.material = f >= F.SHINY - 4 ? RD.noseOn : RD.noseOff; RD.nose.scale.setScalar(f >= TOTAL - 5 ? 0.6 : 1);
    PODIUM.visible = f < 186 || f >= 1110; PODIUM.position.set(POD[0], 0.12, POD[1]);
    // ---------- x-ray bulb ----------
    const xr = f >= 852 && f < 1004; XB.g.visible = xr;
    if (xr) { XB.bridge.scale.setScalar(Math.max(0.01, e3((f - F.BRIDGE + 4) / 10))); const br = f >= F.BREAKS; XB.fL.rotation.z = br ? -0.5 * e3((f - F.BREAKS) / 8) : 0; XB.fR.rotation.z = br ? 0.6 * e3((f - F.BREAKS) / 8) : 0;
      XB.fL.position.y = br ? -0.08 * e3((f - F.BREAKS) / 10) : 0; XB.fR.position.y = br ? -0.05 * e3((f - F.BREAKS) / 10) : 0;
      XB.fL.material.color.setScalar(br ? 0.25 : 1); XB.g.rotation.y = 0.25 * Math.sin(f * 0.03); }
    XB.pA.show(xr && f < F.BREAKS ? sm(F.HIDE - 6, F.HIDE + 18, f) : 0); XB.pB.show(xr && f >= F.HOPS - 6 ? sm(F.HOPS - 6, F.BRIDGE2 + 4, f) : 0);
    CONGA.show(f >= F.RUNS - 6 && f < F.STOP ? (f < F.FALLS ? sm(F.RUNS - 6, F.FALLS - 4, f) * 0.62 : 0.62) : 0);
    // ---------- Nutmeg ----------
    const nk = [];
    let nx = 3.2, nz = 3.25, nyaw = Math.PI, nmode = 'beg', nexpr = 'happy', ny = H(3.2, 3.25), nlook = 0;
    if (f < 186) { nmode = f < F.BIT - 4 ? 'beg' : f < F.WHOLE ? 'eat' : 'beg'; nexpr = f >= F.WHOLE ? 'shock' : 'happy'; }
    else if (f < 248) { nx = HOLE[0] + 0.7; nz = HOLE[1] + 0.6; nyaw = 0.6; nmode = 'sit'; nexpr = 'sleepy'; }
    else if (f < 306) { const u = sm(F.THINKS + 4, F.CHEESE - 2, f); nx = lerp(HOLE[0] + 0.7, 1.0, u); nz = lerp(HOLE[1] + 0.6, 2.55, u); nyaw = u > 0 && u < 1 ? Math.atan2(1.0 - HOLE[0], 2.55 - HOLE[1] - 0.6) : 0.6; nmode = u > 0 && u < 1 ? 'run' : f >= F.CHEESE - 2 ? (f < 306 ? 'jump' : 'beg') : 'beg'; nexpr = 'happy'; }
    else if (f < 360) { const u = sm(F.ROLLS - 2, 345, f); nx = lerp(1.0, HOLE[0] + 0.55, u) + 0.55; nz = lerp(2.55, HOLE[1] + 0.35, u) + 0.35; nyaw = -2.2; nmode = u > 0 && u < 1 ? 'walk' : 'beg'; nexpr = f > 345 ? 'sad' : 'happy'; }
    else if (f < 440) { nx = 3.25; nz = 3.3; nyaw = Math.PI; nmode = 'stand'; nexpr = 'neutral'; nlook = 0.4 * Math.sin(f * 0.05); }
    else if (f < 782) { nx = 3.2; nz = 3.25; nyaw = Math.PI; nmode = f >= F.BITES - 3 && f < F.POP1 + 6 ? 'eat' : 'beg'; nexpr = f >= F.POP1 ? 'shock' : 'happy'; if (f >= 700) { nx = 2.2; nz = 5.4; nyaw = -0.6; nmode = 'sit'; nexpr = 'happy'; } }
    else if (f < 1042) { nx = 1.4 - 0.2 * Math.sin(f * 0.05); nz = 6.8; nyaw = 0.8; nmode = f >= F.FIVE - 2 ? 'beg' : 'stand'; nexpr = 'happy'; }
    else if (f < 1110) { const B = BULBS[MICE_T[0]]; nx = B.p[0]; nz = B.p[2] + 0.55; nyaw = Math.PI; nmode = f >= F.BITE6 - 3 && f < F.STILL ? 'eat' : 'beg'; nexpr = f >= F.STILL ? 'shock' : 'happy'; }
    else { const u = sm(F.FINALLY - 10, F.GCHEESE, f); nx = lerp(-0.6, POD[0], u); nz = lerp(9.9, POD[1] - 0.02, u); ny = lerp(0.12, 0.12 + 0.89 + 0.6, e3(u)); nyaw = u < 1 ? -2.6 : 0; nmode = u > 0 && u < 1 ? 'run' : f >= TOTAL - 8 ? 'eat' : 'beg'; nexpr = f >= F.GCHEESE ? 'happy' : 'neutral'; if (f < F.FINALLY - 10) { nx = -0.6; nz = 9.9; ny = 0.12; nmode = 'beg'; nyaw = Math.PI; } }
    if (f >= 186 && f < 360 || f >= 1110) {} else ny = H(nx, nz);
    NUT.set(f, { mode: nmode, x: nx, z: nz, yaw: nyaw, y: ny, expr: nexpr, look: nlook, wag: true, visible: !(f >= 852 && f < 1004) }); NUT.root.scale.setScalar(f >= 1212 ? 0.75 : 1);
    // ---------- the five cousins: a conga line of mice through the gate; then all six bite ----------
    COUS.forEach((c, k) => { let x, z, yaw, mode = 'walk', expr = 'happy', vis = f >= 800;
      if (f < 1042) { const s = (f - F.BROUGHT + 10) * 0.07 - k * 0.75; const u = clamp(s / 9, 0, 1); x = lerp(0.2, 2.4 + k * 0.1, sm(0.55, 1, u)) + 0.12 * Math.sin(f * 0.3 + k); z = lerp(12.5, 5.4 - k * 0.4, u); yaw = -2.6 - 0.4 * sm(0.55, 1, u); mode = u >= 1 ? 'beg' : 'walk'; }
      else { const B = BULBS[MICE_T[k + 1]]; x = B.p[0] + 0.05; z = B.p[2] + 0.5; yaw = Math.PI + (k % 2 ? 0.2 : -0.2); mode = f >= F.BITE6 - 3 + k && f < F.STILL ? 'eat' : 'beg'; expr = f >= F.STILL ? 'shock' : 'happy'; }
      vis = vis && !(f >= 852 && f < 1004); c.set(f + k * 9, { mode, x, z, yaw, y: H(x, z), expr, visible: vis }); c.root && (c.root.visible = vis); });
    // ---------- You ----------
    let yx = -1.1, yz = 5.8, yyaw = 0, yy = 0;
    const yk = [[0, 'cheer', { expr: 'grin' }], [F.WHOLE - 2, 'shock', { expr: 'shock' }], [F.DARK, 'facepalm', { expr: 'pained', sweat: true }],
      [186, 'point', { expr: 'grin', R: [0.4, -0.95, 'open'] }], [F.GIANT - 3, 'cheer', { expr: 'excited' }], [F.THINKS, 'idle', { expr: 'smug' }], [F.CHEESE, 'shock', { expr: 'shock' }], [F.ROLLS, 'panic', { expr: 'scared' }],
      [341, 'reach', { expr: 'deadpan', R: [0.3, -0.9, 'open'], L: [0.3, -0.7, 'open'] }], [F.PERF1 - 3, 'cheer', { expr: 'proud' }],
      [F.BITES - 2, 'idle', { expr: 'smile' }], [F.POP1 - 1, 'shock', { expr: 'shock' }], [F.ALL1 + 6, 'facepalm', { expr: 'sad' }], [F.POWER, 'think', { expr: 'confused' }], [F.STOP, 'shrug', { expr: 'sad' }],
      [F.GIVE - 3, 'reach', { expr: 'deadpan', R: [0.5, 0.1, 'open'] }], [F.PERF2 - 3, 'cheer', { expr: 'proud' }], [F.EXCEPT, 'idle', { expr: 'nervous' }], [F.STUCK - 2, 'panic', { expr: 'scared', sweat: true }],
      [F.WORSE - 2, 'panic', { expr: 'scared' }], [F.FIVE - 2, 'shock', { expr: 'shock' }], [F.HIDE, 'idea', { expr: 'grin' }],
      [F.SIX - 2, 'scared', { expr: 'nervous', sweat: true }], [F.STILL, 'celebrate', { expr: 'laugh' }], [F.CONGRATS - 2, 'cheer', { expr: 'excited' }], [F.WIN - 3, 'celebrate', { expr: 'laugh' }], [F.FINALLY, 'clap', { expr: 'grin' }], [TOTAL - 6, 'shock', { expr: 'shock' }]];
    if (f >= 186 && f < 341) { yx = 1.9; yz = 3.4; yyaw = -0.3; }
    else if (f >= 341 && f < 437) { yx = -2.9; yz = 1.45; yy = 2.2; yyaw = 0.15; }
    else if (f >= 437 && f < 856) { yx = YOUL[0]; yz = YOUL[1]; yyaw = 0.1; }
    else if (f >= 856 && f < 1116) { yx = 0.6; yz = 5.2; yyaw = 0.3; }
    else if (f >= 1116) { yx = -0.9; yz = 10.35; yy = 0.12; yyaw = 0.5; }
    YOU.set(T.act(f, yk, { seed: 3, blink: blink(3) }), { x: yx, z: yz, y: yy + (yy ? 0 : H(yx, yz)), yaw: yyaw }); YOU.root.visible = !(f >= 852 && f < 1004);
    // ---------- judges ----------
    const jv = f < 186 || f >= 1110; J1.root.visible = jv; J2.root.visible = jv;
    J1.set(T.act(f, [[0, 'read', { expr: 'stern', item: 'paper' }], [F.EIGHT - 2, 'read', { expr: 'stern', item: 'paper' }], [F.PRIZE - 3, 'show', { expr: 'proud', R: [0.6, -0.2, 'open'] }], [1110, 'clap', { expr: 'smile' }], [F.WIN - 3, 'show', { expr: 'grin', R: [0.7, -0.2, 'open'] }], [F.FINALLY, 'clap', { expr: 'laugh' }], [TOTAL - 6, 'shock', { expr: 'shock' }]], { seed: 7, blink: blink(7) }), { x: POD[0] - 0.95, z: POD[1] + 0.15, y: 0.12, yaw: 0.35 });
    J2.set(T.act(f, [[0, 'write', { expr: 'deadpan' }], [F.DARK - 4, 'write', { expr: 'stern' }], [F.EIGHT, 'cross', { expr: 'stern' }], [1110, 'clap', { expr: 'smile' }], [F.WIN, 'cheer', { expr: 'laugh' }], [TOTAL - 6, 'shock', { expr: 'shock' }]], { seed: 9, blink: blink(9) }), { x: POD[0] - 1.9, z: POD[1] + 0.5, y: 0.12, yaw: 0.7 });
    J1.root.visible = jv; J2.root.visible = jv;
    K.set.extrasFrame(f, EXTRAS, K.T);

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (fs, amp = 0.04) => { let d = [0, 0]; for (const q of fs) { const v = K.shake(f, q, amp, 7); d = [d[0] + v[0], d[1] + v[1]]; } return [d[0], d[1], 0]; };
    const B2 = (x, z, h = 1.95, y0 = 0) => [[x, y0, z], [x, y0 + h, z]];
    const BP = (i) => BULBS[i].p; const HOUSE = [[-5, 0, 0], [5, 0, 0], [0, 8.4, -1]];
    if (sh(0, 50)) {           // 1. hook: low by the bush, Nutmeg bites one bulb; the lit house and you behind
      cam = { pos: [lerp(5.9, 5.6, u), 1.15, lerp(7.4, 7.0, u)], look: [lerp(1.6, 1.5, u), lerp(2.6, 2.7, u), 0.6], fov: 50 }; dof = { focus: 4.6, cinf: 5 };
    } else if (sh(50, 94)) {   // 2. pull back: the whole house goes dark (shake on "whole"), you in shock on the lawn
      cam = ofs(K.fit([...HOUSE, ...B2(-1.1, 5.8), [3.2, 0, 3.4]], { yaw: lerp(70, 84, e3(u * 1.4)), pitch: lerp(6, 10, u), fov: 44, margin: 1.06, maxDist: 15 }), shk([F.WHOLE], 0.05));
    } else if (sh(94, 137)) {  // 3. the sidewalk: the judges arrive with the podium; the dark house behind (8:00)
      cam = K.fit([...B2(POD[0] - 0.95, POD[1] + 0.15, 1.95, 0.12), ...B2(POD[0] - 1.9, POD[1] + 0.5, 1.95, 0.12), [POD[0], 2.0, POD[1]], [POD[0] + 1.2, 0, POD[1] - 1.5]], { yaw: lerp(52, 60, u), pitch: 7, fov: 42, margin: 1.2, maxDist: 9 });
    } else if (sh(137, 174)) { // 4. insert: the golden reindeer gleams
      cam = { pos: [POD[0] + 0.9 - 0.3 * u, 1.9, POD[1] + 2.0], look: [POD[0], 1.55, POD[1] + 0.1], fov: 40 }; dof = { focus: 2.2, cinf: 16 };
    } else if (sh(174, 192)) { // 5. whip from the judges' frowns toward the house (mist into "an hour earlier")
      const a = e3(u); cam = { pos: [POD[0] + 1.6, 1.7, POD[1] + 2.2], look: [lerp(POD[0] - 1.4, 0, a), lerp(1.55, 3, a), lerp(POD[1], 0, a)], fov: 40 }; cam.mb = 1;
    } else if (sh(192, 248)) { // 6. an hour earlier: the giant bulb lowers from the porch and lights the whole yard (wide)
      cam = K.fit([...B2(1.9, 3.4), [1.0, 2.8, 2.05], ...HOUSE.slice(0, 2), [HOLE[0], 0, HOLE[1]]], { yaw: lerp(82, 94, u), pitch: 8, fov: 44, margin: 1.06, maxDist: 13 });
    } else if (sh(248, 300)) { // 7. Nutmeg sees a glowing cheese and dashes over (follows the mouse)
      cam = K.fit([[nx - 0.6, 0, nz], [nx + 0.6, 1.0, nz], [1.0, 2.3, 2.05], ...B2(1.9, 3.4)], { yaw: lerp(60, 70, u), pitch: 8, fov: 42, margin: 1.2, maxDist: 8 });
    } else if (sh(300, 345)) { // 8. the cord snaps, the bulb drops and rolls home — the camera follows the bulb to the tree
      cam = ofs(K.fit([[gp[0] - 1.1, 0, gp[2]], [gp[0] + 1.6, 1.3, gp[2] + 0.4], [HOLE[0], 0.6, HOLE[1]]], { yaw: lerp(78, 92, u), pitch: 10, fov: 42, margin: 1.2, maxDist: 9 }), shk([306], 0.04));
    } else if (sh(345, 390)) { // 9. the bulb jams in Nutmeg's tiny door; you up the ladder stringing bulbs (wide, low)
      cam = K.fit([[HOLE[0], 0, HOLE[1]], ...B2(-2.9, 1.45, 1.95, 2.2), [-4.95, 6.3, 0.3], [2, 6.3, 0.3]], { yaw: lerp(70, 62, u), pitch: lerp(4, 9, u), fov: 44, margin: 1.06, maxDist: 12 });
    } else if (sh(390, 440)) { // 10. crane up: 400 bulbs on one wire, "Perfect."
      cam = K.fit([...HOUSE, ...B2(-2.9, 1.45, 1.95, 2.2), [TREE[0], 5, TREE[1]], [6, 0, 3]], { yaw: lerp(96, 90, u), pitch: lerp(8, 16, e3(u)), fov: 44, margin: 1.04, maxDist: 16 });
    } else if (sh(440, 478)) { // 11. Nutmeg bites one bulb at the bush (medium; glide in)
      cam = K.fit([[2.3, 0, 2.3], [4.4, 1.1, 2.5], [3.2, 0, 3.5], [3.2, 0.9, 3.5]], { yaw: lerp(62, 54, e3(u)), pitch: 14, fov: 40, margin: 1.4, maxDist: 6 }); dof = { focus: 3.4, cinf: 8 };
    } else if (sh(478, 518)) { // 12. hard cut wide: all four hundred die (shake), you in shock
      cam = ofs(K.fit([...HOUSE, ...B2(YOUL[0], YOUL[1]), [3.2, 0, 3.4]], { yaw: lerp(104, 100, u), pitch: 9, fov: 44, margin: 1.05, maxDist: 15 }), shk([F.ALL1], 0.05));
    } else if (sh(518, 590)) { // 13. the power runs bulb to bulb like a conga line (tracks along the eave and down the corner)
      cam = K.fit([[-5, 3, 0.3], [5, 6.3, 0.3], [5, 0.5, 0.3], [3.2, 0, 3.3]], { yaw: lerp(68, 104, e3(u)), pitch: lerp(18, 10, u), fov: 44, margin: 1.06, maxDist: 12 });
    } else if (sh(590, 629)) { // 14. one falls, all stop: the broken bulb drops, the whole house goes dark again
      cam = ofs(K.fit([[2.2, 0, 2.0], [5.2, 3.0, 0.3], [3.2, 0, 3.4], ...B2(YOUL[0], YOUL[1])], { yaw: lerp(70, 75, u), pitch: 10, fov: 42, margin: 1.2, maxDist: 9 }), shk([F.STOP], 0.03));
    } else if (sh(629, 702)) { // 15. a wire for every bulb: wires snake to the power box, "Perfect." (wide)
      cam = K.fit([...HOUSE, ...B2(YOUL[0], YOUL[1]), [PBOX[0], 0, PBOX[1]]], { yaw: lerp(76, 86, u), pitch: lerp(10, 13, u), fov: 44, margin: 1.05, maxDist: 15 });
    } else if (sh(702, 755)) { // 16. glowing spaghetti everywhere (crane from the gate)
      cam = K.fit([...HOUSE, [-6, 0, 4], [6, 0, 5], ...B2(YOUL[0], YOUL[1])], { yaw: lerp(100, 108, u), pitch: lerp(14, 20, u), fov: 46, margin: 1.03, maxDist: 16 });
    } else if (sh(755, 782)) { // 17. reaction: you're stuck in it (close, sweating)
      cam = { pos: [YOUL[0] + 0.55, 1.55, YOUL[1] + 2.3 - 0.2 * u], look: [YOUL[0], 1.2, YOUL[1]], fov: 42 * K.push(u, 0.08) }; dof = { focus: 2.4, cinf: 12 };
    } else if (sh(782, 856)) { // 18. it got worse: a conga line of five cousins marches through the gate (low, follows the line)
      const lead = COUS[0].root ? COUS[0].root.position : { x: 1, z: 9 };
      cam = K.fit([[lead.x, 0, lead.z], [lead.x, 0.8, lead.z + 1.6], ...B2(YOUL[0], YOUL[1]), [1.4, 0.6, 6.8]], { yaw: lerp(20, 30, u), pitch: 9, fov: 42, margin: 1.12, maxDist: 7 });
    } else if (sh(856, 940)) { // 19. x-ray (night blue): a tiny bridge wire hidden inside every bulb
      const g = XB.g.position; cam = { pos: [g.x + 0.3 - 0.4 * u, g.y + 0.1, g.z + 2.0 - 0.2 * u], look: [g.x, g.y - 0.1, g.z], fov: 40 }; dof = { focus: 1.9, cinf: 14 };
    } else if (sh(940, 1004)) { // 20. the filament breaks; the power hops the bridge (orbit)
      const g = XB.g.position, a = lerp(-0.4, 0.5, e3(u)); cam = ofs({ pos: [g.x + Math.sin(a) * 1.7, g.y + 0.1, g.z + Math.cos(a) * 1.7], look: [g.x, g.y - 0.1, g.z], fov: 40 * K.punch(f, F.HOPS, 0.12, 6) }, shk([F.BREAKS], 0.012)); dof = { focus: 1.7, cinf: 14 };
    } else if (sh(1004, 1042)) { // 21. pull out: the string keeps dancing with one dark bulb
      cam = K.fit([[2.0, 0.4, 1.6], [5.0, 3.5, 0.3], [3.0, 0, 3.4], ...B2(0.6, 5.2)], { yaw: lerp(58, 66, e3(u)), pitch: 9, fov: 42, margin: 1.15, maxDist: 10 });
    } else if (sh(1042, 1088)) { // 22. six mice bite: pop, pop, pop (low wide, shake on each pop)
      cam = ofs(K.fit([[1.8, 0, 2.0], [5.1, 1.4, 2.0], [3.4, 0, 3.6], ...B2(0.6, 5.2)], { yaw: lerp(75, 82, u), pitch: 5, fov: 42, margin: 1.15, maxDist: 8 }), shk(F.POPS, 0.03));
    } else if (sh(1088, 1116)) { // 23. still glowing: the mice look up, confused (medium)
      cam = { pos: [6.2 - 0.2 * u, 1.3, 4.9 - 0.2 * u], look: [3.1, 0.75, 2.9], fov: 42 }; dof = { focus: 3.6, cinf: 9 };
    } else if (sh(1116, 1170)) { // 24. congratulations: big crane from the street, the whole house blazing, the judges at the gate
      cam = K.fit([...HOUSE, ...B2(-0.9, 10.35, 1.95, 0.12), [POD[0], 2, POD[1]], [TREE[0] - 1.5, 0, TREE[1]]], { yaw: lerp(78, 92, u), pitch: lerp(6, 14, e3(u)), fov: 46, margin: 1.04, maxDist: 17 });
    } else if (sh(1170, 1212)) { // 25. you win the reindeer (full, punch on "reindeer")
      cam = K.fit([...B2(-0.9, 10.35, 1.95, 0.12), ...B2(POD[0] - 0.95, POD[1] + 0.15, 1.95, 0.12), [POD[0], 2.1, POD[1]]], { yaw: lerp(70, 78, u), pitch: 8, fov: 40 * K.punch(f, F.REIN, 0.12, 6), margin: 1.2, maxDist: 8 });
    } else if (sh(1212, 1268)) { // 26. Nutmeg runs up the podium to the reindeer (follows him)
      cam = K.fit([[nx, ny, nz], [POD[0], 2.1, POD[1]], [POD[0], 0, POD[1]], ...B2(-0.9, 10.35, 1.95, 0.12)], { yaw: lerp(110, 100, u), pitch: 10, fov: 40, margin: 1.25, maxDist: 6 });
    } else {                   // 27. his glowing cheese: the shiny nose — he chomps it on the last frame (punch + shake)
      cam = ofs({ pos: [POD[0] + 1.5 - 0.2 * u, 2.0, POD[1] + 1.7 - 0.15 * u], look: [POD[0], 1.7, POD[1] + 0.25], fov: 42 * K.punch(f, TOTAL - 4, 0.14, 6) }, shk([TOTAL - 4], 0.04)); dof = { focus: 2.9, cinf: 8 };
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    const popAt = (i, f0) => { if (f >= f0 && f < f0 + 12) K.sparks(f, f0, f0 + 5, [BULBS[i].p[0], BULBS[i].p[1] - 0.1, BULBS[i].p[2] + 0.05], { dir: [0, 1, 0.4], rate: 20, speed: 2.2 }); };
    popAt(BITE, F.BIT + 6); popAt(BITE, F.POP1); F.POPS.forEach((p, k) => { popAt(MICE_T[k * 2], p); popAt(MICE_T[k * 2 + 1], p); });
    if (f >= 306 && f < 330) K.puff(f, 306, 1.0, 2.05, 10, 0.5);
    if (f >= 345 && f < 368) K.puff(f, 345, HOLE[0] + 0.5, HOLE[1] + 0.4, 8, 0.4);
    if (xr && f >= F.BREAKS && f < F.BREAKS + 10) K.sparks(f, F.BREAKS, F.BREAKS + 5, [XB.g.position.x, XB.g.position.y + 0.17, XB.g.position.z], { dir: [0, 1, 0.3], rate: 18, speed: 0.8 });
    K.steam(f, [-0.2 + 2.4, 8.2, -4.2], { rate: 3, size: 0.6, rise: 0.5, dark: 0.3, seed: 4 });   // chimney smoke
    K.mist(f, 182, 16); K.mist(f, 848, 14);
    // ---------- graphics ----------
    K.badge(f, F.EIGHT, '8:00 PM · JUDGING', { sx: 0.42, sy: 0.2 }, { icon: 'clock', f1: 174 });
    K.badge(f, F.HOUR, '7:00 PM', { sx: 0.42, sy: 0.17 }, { icon: 'clock', f1: 248 });
    K.badge(f, F.GIANT, 'STEP 1: ONE GIANT BULB', { sx: 0.42, sy: 0.22 }, { icon: 'bolt', f1: 300 });
    K.badge(f, F.FOUR, 'STEP 2: 400 BULBS · 1 WIRE', { sx: 0.42, sy: 0.2 }, { icon: 'bolt', f1: 440 });
    K.badge(f, F.FALLS, '1 BREAKS = ALL STOP', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: 629 });
    K.badge(f, F.OWN, 'STEP 3: 400 WIRES', { sx: 0.42, sy: 0.2 }, { icon: 'bolt', f1: 755 });
    K.badge(f, F.FIVE, '+5 COUSINS', { sx: 0.42, sy: 0.2 }, { icon: 'warn', f1: 852 });
    K.badge(f, F.BRIDGE, 'STEP 4: BRIDGE WIRE', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: 1004 });
    K.badge(f, F.STILL, '6 BITES · STILL ON', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'check', f1: 1116 });
    K.badge(f, F.WIN, 'WINNER', [POD[0], 2.35, POD[1]], { style: 'stamp', f1: 1212 });
    if (f >= 341 && f < 1116) K.hud(f, 341, { stages: 3, labels: ['1 WIRE', 'OWN WIRES', 'BRIDGE'], u: f < F.GIVE ? 0.15 : f < F.HIDE ? 0.5 : 0.95, f1: 1110 });
    K.emote(f, F.DARK - 2, 'q', YOU, { dur: 26 });
    K.emote(f, F.THINKS + 2, 'heart', () => [nx, ny + 0.8, nz], { dur: 30 });
    K.emote(f, F.ALL1 + 2, 'bang', YOU, { dur: 22 });
    K.emote(f, F.FIVE, 'bang', YOU, { dur: 22 });
    K.emote(f, F.STILL, 'q', () => [3.3, 1.35, 3.4], { dur: 24 });
    K.emote(f, F.GCHEESE, 'heart', () => [POD[0], 2.55, POD[1] + 0.3], { dur: 34 });
    // ---------- light: a cold blue night with warm windows, porch and string light; bluer for the x-ray ----------
    const xb = sm(848, 860, f) * (1 - sm(998, 1006, f));
    const dk = f >= F.WHOLE && f < 186 ? 1 : 0;
    const L = K.light('night', { az: 120, el: 34, hemi: lerp(1.05, 0.8, dk), sunI: 1.4, sun: '#a8b8ff', exposure: lerp(lerp(2.2, 1.9, dk), 2.0, xb), sat: lerp(0.8, 0.66, xb), bloom: 0.7, con: 0.42, vig: 0.36, ink: 0.55, cardTint: '#fff0e0', fog: '#141a26', fogNear: 22, fogFar: 80 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
