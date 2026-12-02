// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Sidewalks Have Lines" — invented story, engine 7: The Overconfident Expert (SCRIPTS.md §000).
// Famous Maestro Grout pours one seamless million-dollar plaza ("Lines are for parking lots!") and hands intern Ivy his
// umbrella when she offers a pizza cutter. The slab shrinks in the sun like a sweater in a dryer; a tiny crack opens under the
// mayor's shoe; toothpaste, then frosting; then the crack runs like lightning through the fountain, the cake table and his own
// statue. Ivy rolls lines every six feet into the other half: next morning it cracks too — only inside her lines (like a
// chocolate bar on its grooves). "Lines are for plazas." Turnip the rabbit moves into his new basement: the crack.
import { TOTAL, LINES, WORDS, wf } from './plazacrack_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, GROUT, IVY, MAYOR, BAKER, RAB, EXTRAS, CROWD, CRACK = [], GROOVE = [], GCRACK = [], GAPS = [], STAT = {}, CAKE = {}, FOUNT = {}, CUTTER, CUTTER2, TUBE, BAG, PASTE, FROST, CHOC = {}, XR = {}, UMB, RIBBON, BSIGN;
const FT = [3, 2], STA = [6.2, -5.5], CK = [5.0, -1.5], MY = [1.3, 6.2];
const CP = [[0.4, 8.6], [0.9, 7.2], [1.3, 6.2], [1.7, 5.1], [2.2, 4.0], [2.6, 2.9], [3.0, 2.0], [3.4, 1.1], [3.9, 0.3], [4.5, -0.7], [5.0, -1.5], [5.3, -2.6], [5.7, -3.6], [6.0, -4.6], [6.2, -5.5]];
const H = (x, z) => (TER ? TER.h(x, z) : 0);

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { CRACK0: W(0, 'crack'), RACED: W(0, 'raced'), SPLIT0: W(0, 'splitting'), STATUE0: W(0, 'statue'), MILLION: W(1, 'million'), FOUR: W(1, 'four'),
      MORNING: W(2, 'morning'), POURED: W(2, 'poured'), SLAB: W(2, 'slab'), ICE: W(2, 'ice'), LINES: W(3, 'lines'), PARKING: W(3, 'parking'), IVY: W(4, 'ivy'), PIZZA: W(4, 'pizza'), HANDED: W(4, 'handed'), UMBRELLA: W(4, 'umbrella'),
      TURNIP: W(5, 'turnip'), BASEMENT: W(5, 'basement'), NOON: W(6, 'noon'), SHRANK: W(6, 'shrank'), SWEATER: W(6, 'sweater'), DRYER: W(6, 'dryer'), TINY: W(7, 'tiny'), CRACK7: W(7, 'crack'), SHOE: W(7, 'shoe'),
      TOOTH: W(8, 'toothpaste'), FROSTING: W(8, 'frosting'), RAN: W(9, 'ran'), LIGHTNING: W(9, 'lightning'), FOUNTAIN: W(9, 'fountain'), CAKE: W(9, 'cake'), STATUE9: W(9, 'statue'),
      ROLLED: W(10, 'rolled'), OTHER: W(10, 'other'), SIX: W(10, 'six'), NEXT: W(11, 'next'), CRACKED: W(11, 'cracked'), ONLY: W(11, 'only'), INSIDE: W(11, 'inside'),
      SHRINKS: W(12, 'shrinks'), CRACKS12: W(12, 'cracks'), TELL: W(12, 'tell'), WHERE: W(12, 'where'), CHOC: W(13, 'chocolate'), SNAPS: W(13, 'snaps'), GROOVES: W(13, 'grooves'),
      PLAZAS: W(14, 'plazas'), SAID: W(14, 'said'), FINALLY: W(15, 'finally'), MOVED: W(15, 'moved'), BASE2: W(15, 'basement'), CRACK15: W(15, 'crack') };
    F.MIST1 = 188; F.MIST2 = 945; F.XR0 = 1038; F.XR1 = 1122;
    // ================= the plaza: concrete slab, curbs, brick border, planters, benches, lamps =================
    TER = N.terrain({ w: 160, d: 160, hills: 1.8, colors: ['#4a6a34', '#5a7a3a', '#6a6a3a'], keep: [[-22, 22, -22, 22]], seed: 41 });
    const G = K.group();
    const conc = K.mat('plaster', '#d6cec0', { detail: 1.6, amt: 0.12, grime: 0.25 }), brick = K.mat('brick', '#9a4a32', { detail: 0.5 }), side = K.mat('rock', '#a8a094', { detail: 0.5, grime: 0.4 });
    K.slab(-10, 10, -0.1, 0.08, -9, 9, conc, G, false);
    K.slab(-11, 11, -0.1, 0.07, -10, 10, brick, G, false);
    K.slab(-30, 30, -0.1, 0.0, 10, 16, K.mat('rock', '#3c3c42', { detail: 1.0, amt: 0.22 }), G, false); for (let x = -28; x < 30; x += 4) K.slab(x, x + 2, 0.002, 0.01, 12.9, 13.1, K.paint('#f2c230'), G, false);
    K.slab(-30, 30, -0.1, 0.0, -16, -10, K.mat('rock', '#3c3c42', { detail: 1.0, amt: 0.22 }), G, false);
    K.slab(-30, 30, -0.1, 0.12, 16, 18, side, G, false); K.slab(-30, 30, -0.1, 0.12, -18, -16, side, G, false);
    // buildings all around (shops with signs), trees, lamps, benches, bins, a bus stop
    const row = (z, ry, list, s0) => list.forEach(([s, c], k) => { const b = S.building({ w: 7, d: 6, floors: 2 + (k % 2), color: c, gable: k % 3 === 1 ? 'pitched' : k % 3 === 2 ? 'step' : 'flat', shop: s, shutters: '#2a4a6a', flowers: true, awning: k % 2 ? '#c0392b' : '#2a6a4a', seed: s0 + k }, G); b.position.set(-17.5 + k * 7, 0.12, z); b.rotation.y = ry; });
    row(-19, 0, [['BAKERY', '#e8c88a'], [null, '#a8c0d0'], ['TOWN HALL', '#d8d0c0'], ['HATS', '#c8a8d8'], [null, '#d88a6a'], ['BOOKS', '#b8c8a0']], 80);
    row(19, Math.PI, [['CAFE', '#e8b07a'], [null, '#b8c8a0'], ['TOYS', '#c8a8d8'], ['FLOWERS', '#e8c88a'], [null, '#a8c0d0'], ['SHOES', '#d88a6a']], 90);
    for (const [x, z] of [[-10.5, -9.5], [10.5, -9.5], [-10.5, 9.5], [10.5, 9.5], [-10.5, 0], [10.5, 0]]) { K.rbox(1.3, 0.5, 1.3, 0.06, brick, x, 0.25, z, G); const t = S.tree({ h: 4.4, seed: x * 3 + z | 0, colors: ['#3f8a3a', '#4f9a3a', '#2f7a34'] }, G); t.position.set(x, 0.5, z); }
    for (const [x, z] of [[-9.5, 4], [9.5, -4], [-9.5, -4]]) { const l = S.streetLamp(G, false); l.position?.set?.(x, 0.08, z); }
    for (const [x, z, r] of [[-6, 9.6, 0], [-2, -9.6, Math.PI], [8, 9.6, 0]]) { const b = S.bench(G); b.position?.set?.(x, 0.07, z); b.rotation && (b.rotation.y = r); }
    { const b = S.bin(G); b.position?.set?.(-9.6, 0.07, 7); const b2 = S.bin(G); b2.position?.set?.(9.6, 0.07, 6); }
    for (const [x, sd, col] of [[-22, 3, '#c0392b'], [20, 4, '#2a62c8'], [-14, 5, '#f2c230']]) { const c = S.car({ kind: sd % 2 ? 'hatch' : 'taxi', color: col, seed: sd }, G); c.g.position.set(x, 0, sd % 2 ? 14.5 : -13); }
    N.scatter({ x0: -60, x1: 60, z0: -60, z1: -20, h: H, kinds: { grass: 6000, grass2: 3000, flower: 300, pebble: 400, twig: 200 }, clump: true, seed: 5 });
    N.scatter({ x0: -10.9, x1: 10.9, z0: -9.9, z1: 9.9, h: () => 0.08, kinds: { leaf: 500, pebble: 600, twig: 60 }, avoid: [[-9.95, 9.95, -8.95, 8.95]], seed: 6 });
    N.scatter({ x0: -30, x1: 30, z0: 16, z1: 18, h: () => 0.12, kinds: { leaf: 400, pebble: 300 }, seed: 7 });
    for (const [x, z] of [[-11.2, -5], [11.2, 5], [-11.2, 6]]) N.bush({ x, y: 0.07, z, size: 0.9, seed: x + z | 0 });
    N.mountains({ radius: 110, count: 10, h: 18, arc: [Math.PI * 1.1, Math.PI * 1.9], seed: 11 });
    // the grand-opening ribbon, banner, cake table, fountain
    { for (const x of [-1.6, 1.6]) K.cyl(0.05, 0.05, 1.2, K.gold(), x, 0.08, 9.3, G, 8); const ban = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.8), S.textMat('GRAND OPENING · GROUT PLAZA', { bg: '#7a1e2a', fg: '#ffd870', w: 1100, h: 160 })); ban.position.set(0, 4.6, -15.9); G.add(ban); for (const x of [-2.9, 2.9]) K.cyl(0.06, 0.06, 5, K.mat('wood', '#7a5434'), x, 0, -15.9, G, 8); }
    RIBBON = K.slab(-1.6, 1.6, 1.0, 1.1, 9.28, 9.32, K.paint('#d0202a', { rough: 0.4 }), sc);
    { const B = K.group(G); B.position.set(FT[0], 0.08, FT[1]); const st = K.mat('rock', '#bab2a4', { detail: 0.4 }); const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.18, 10, 32), st); ring.rotation.x = Math.PI / 2; ring.position.y = 0.45; B.add(ring); K.cyl(1.4, 1.45, 0.45, st, 0, 0, 0, B, 32); K.cyl(0.22, 0.3, 1.2, st, 0, 0.4, 0, B, 16); K.cyl(0.6, 0.5, 0.12, st, 0, 1.6, 0, B, 20); K.sphere(0.14, K.gold(), 0, 1.85, 0, B); }
    FOUNT.water = K.cyl(1.25, 1.25, 0.05, K.paint('#4ab0d8', { rough: 0.04 }), FT[0], 0.45, FT[1], sc, 32);
    // cake table
    CAKE.g = K.group(sc); CAKE.g.position.set(CK[0], 0.08, CK[1]); { const C = CAKE.g; CAKE.L = K.group(C); CAKE.R = K.group(C); const cloth = K.toon({ color: '#f4efe4', kind: 'fabric', amt: 0.2 });
      for (const [g, sx] of [[CAKE.L, -1], [CAKE.R, 1]]) { K.rbox(0.8, 0.06, 1.0, 0.02, cloth, sx * 0.4, 0.85, 0, g); K.rbox(0.8, 0.5, 0.04, 0.02, cloth, sx * 0.4, 0.6, 0.5, g); K.cyl(0.03, 0.03, 0.85, K.mat('wood', '#7a5434'), sx * 0.7, 0, 0.4, g, 6); K.cyl(0.03, 0.03, 0.85, K.mat('wood', '#7a5434'), sx * 0.7, 0, -0.4, g, 6); }
      CAKE.cake = K.group(C); for (let k = 0; k < 3; k++) { K.cyl(0.32 - k * 0.08, 0.32 - k * 0.08, 0.2, K.paint(k % 2 ? '#f6c8d8' : '#fdf6e4', { rough: 0.4 }), 0, 0.88 + k * 0.2, 0, CAKE.cake, 24); K.cyl(0.33 - k * 0.08, 0.33 - k * 0.08, 0.03, K.paint('#d0202a', { rough: 0.3 }), 0, 1.06 + k * 0.2, 0, CAKE.cake, 24); } K.sphere(0.05, K.paint('#d0202a'), 0, 1.5, 0, CAKE.cake);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.25), S.textMat('OPENING CAKE', { bg: '#fdf6e4', fg: '#7a1e2a', w: 280, h: 100 })); sg.position.set(0, 0.62, 0.53); CAKE.L.add(sg); }
    // opening-day dressing: red carpet, bunting, balloons, planters, chairs, a lemonade stall
    K.slab(-1.2, 1.2, 0.08, 0.095, 6.5, 9.9, K.toon({ color: '#b0202a', kind: 'fabric', amt: 0.3 }), G, false);
    for (const [z, y] of [[-3, 4.2], [3, 4.0], [7, 3.8]]) for (let k = 0; k < 22; k++) { const t = k / 21; const pn = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 3), K.toon({ color: ['#c0392b', '#f2c230', '#2a62c8', '#3a8a4a', '#f4efe4'][k % 5], kind: 'fabric' })); pn.rotation.x = Math.PI; pn.position.set(-9.5 + t * 19, y - 0.5 * Math.sin(t * Math.PI), z); G.add(pn); }
    for (const [x, z] of [[-8.5, -7.5], [8.5, 7.5], [-8.5, 7.8], [8.6, -7.6], [-3.5, 9.4], [3.5, 9.4]]) { for (let k = 0; k < 5; k++) { const b = K.sphere(0.28, K.paint(['#e0482a', '#f2c230', '#2a62c8', '#f08aa8', '#5aaa42'][k], { rough: 0.25 }), x + Math.cos(k * 1.3) * 0.35, 2.6 + (k % 3) * 0.3, z + Math.sin(k * 1.3) * 0.35, G); b.scale.y = 1.15; } K.cyl(0.006, 0.006, 2.4, K.paint('#f4efe4'), x, 0.08, z, G, 4); }
    for (const [x, z] of [[-9, -2], [-9, 2], [9, 2], [-6, -8.4], [-2, -8.4], [2, -8.4], [9, -1]]) { K.cyl(0.5, 0.4, 0.55, K.mat('rock', '#b8865a', { detail: 0.3 }), x, 0.08, z, G, 16); N.bush({ x, y: 0.6, z, size: 0.55, seed: x * 5 + z | 0, flowers: true, colors: ['#3f8a3a', '#4f9a3a', '#2f7a34'] }); }
    for (let k = 0; k < 12; k++) { const x = -5.6 + (k % 6) * 1.0, z = 7.0 + Math.floor(k / 6) * 0.8; const ch = K.paint(k % 2 ? '#c0392b' : '#f4efe4', { rough: 0.4 }); K.rbox(0.42, 0.05, 0.4, 0.02, ch, x, 0.5, z, G); K.rbox(0.42, 0.45, 0.04, 0.02, ch, x, 0.75, z + 0.2, G); for (const dx of [-0.18, 0.18]) for (const dz of [-0.16, 0.16]) K.cyl(0.012, 0.012, 0.42, K.chrome(), x + dx, 0.08, z + dz, G, 4); }
    { const L = K.group(G); L.position.set(-7.5, 0.08, -5.5); K.rbox(1.6, 1.0, 0.8, 0.06, K.paint('#f2c230', { rough: 0.4 }), 0, 0.5, 0, L); K.rbox(1.8, 0.08, 1.0, 0.03, K.paint('#2a62c8'), 0, 2.0, 0, L); for (const x of [-0.75, 0.75]) K.cyl(0.03, 0.03, 1.0, K.chrome(), x, 1.0, 0.35, L, 6); const t = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.4), S.textMat('LEMONADE 50¢', { bg: '#fdf6e4', fg: '#c0392b', w: 420, h: 120 })); t.position.set(0, 0.6, 0.41); L.add(t); for (let k = 0; k < 4; k++) K.cyl(0.05, 0.05, 0.14, K.glass({ color: '#fff4a0', opacity: 0.7 }), -0.5 + k * 0.3, 1.0, 0.1, L, 10); L.rotation.y = 0.6; }
    N.scatter({ x0: -9.9, x1: 9.9, z0: -8.9, z1: 8.9, h: () => 0.08, kinds: { leaf: 260, pebble: 220 }, avoid: [[-1.3, 1.3, 6.4, 9.9]], seed: 15 });
    S.bake(G);
    // ================= hero prop: the statue of Grout (two bronze halves on a stone pedestal) =================
    { const P = K.group(sc); P.position.set(STA[0], 0.08, STA[1]); P.scale.setScalar(1.35); const st = K.mat('rock', '#c8c0b0', { detail: 0.3 }); K.rbox(1.3, 1.4, 1.3, 0.06, st, 0, 0.7, 0, P); K.rbox(1.5, 0.15, 1.5, 0.04, st, 0, 1.42, 0, P); K.rbox(1.5, 0.15, 1.5, 0.04, st, 0, 0.08, 0, P);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.36), S.textMat('MAESTRO GROUT|GENIUS', { bg: '#3a3028', fg: '#e8c870', w: 300, h: 110 })); pl.position.set(0, 0.85, 0.66); P.add(pl);
      const br = K.paint('#6a8a6a', { rough: 0.35, metal: 0.5 }), br2 = K.paint('#5a7a5a', { rough: 0.35, metal: 0.5 }); STAT.halves = [];
      for (const sx of [-1, 1]) { const g = K.group(P); g.position.y = 1.5; const pr = new THREE.LatheGeometry([0, 0.15, 0.3, 0.45, 0.55, 0.62].map((y, i) => new THREE.Vector2([0.01, 0.34, 0.42, 0.4, 0.3, 0.12][i], y * 1.4)), 20, sx > 0 ? 0 : Math.PI, Math.PI); const body = new THREE.Mesh(pr, br); body.rotation.y = -Math.PI / 2; g.add(body);
        const hd = new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 14, sx > 0 ? 0 : Math.PI, Math.PI), br2); hd.rotation.y = -Math.PI / 2; hd.position.y = 1.2; g.add(hd);
        const arm = K.cyl(0.04, 0.04, 0.7, br, sx * 0.4, 0.75, 0, g, 6); arm.rotation.z = sx * (sx > 0 ? -2.2 : 0.6); arm.position.set(sx * 0.45, sx > 0 ? 1.0 : 0.55, 0.05);
        K.cyl(0.05, 0.05, 0.6, br, sx * 0.15, -0.55, 0, g, 6); K.rbox(0.03, 0.35, 0.02, 0.005, br2, sx * 0.05, 0.6, 0.38, g);
        if (sx > 0) { K.sphere(0.1, br2, 0.75, 1.55, 0.05, g); } else { const ms = K.rbox(0.18, 0.05, 0.04, 0.02, br2, -0.08, 1.1, 0.33, g); void ms; }
        g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); STAT.halves.push(g); }
      STAT.P = P; }
    // ================= the crack (jagged dark segments revealed along a path), Ivy's grooves, edge gaps =================
    const crackM = new THREE.MeshBasicMaterial({ color: '#1a1410' });
    const pts = []; for (let i = 0; i < CP.length - 1; i++) { const [a, b] = [CP[i], CP[i + 1]]; for (let k = 0; k < 4; k++) { const t = k / 4; pts.push([lerp(a[0], b[0], t) + (hash(i * 9 + k) - 0.5) * 0.35, lerp(a[1], b[1], t) + (hash(i * 7 + k + 3) - 0.5) * 0.25]); } } pts.push(CP[CP.length - 1]);
    for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const m = new THREE.Mesh(new THREE.BoxGeometry(L + 0.05, 0.025, 0.12 + 0.08 * hash(i)), crackM); m.position.set((a[0] + b[0]) / 2, 0.085, (a[1] + b[1]) / 2); m.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); sc.add(m); CRACK.push({ m, t: i / (pts.length - 1) });
      if (hash(i + 50) > 0.6) { const br = new THREE.Mesh(new THREE.BoxGeometry(0.5 + hash(i) * 0.5, 0.025, 0.06), crackM); br.position.set(a[0] + 0.15, 0.085, a[1]); br.rotation.y = hash(i + 7) * 3; sc.add(br); CRACK.push({ m: br, t: i / (pts.length - 1) + 0.02 }); } }
    PASTE = K.slab(0, 1, 0.08, 0.12, 0, 1, K.paint('#f4f8ff', { rough: 0.3 }), sc); FROST = K.slab(0, 1, 0.08, 0.13, 0, 1, K.paint('#f6a8c8', { rough: 0.35 }), sc);
    const grooveM = K.paint('#8a8278', { rough: 0.8 }); const gcM = new THREE.MeshBasicMaterial({ color: '#2a2018' });
    for (let x = -1.8; x >= -9.2; x -= 1.8) { const g = K.slab(x - 0.025, x + 0.025, 0.08, 0.087, -9, 9, grooveM, sc, false); GROOVE.push({ m: g, dir: 'z', v: x }); }
    for (let z = -7.2; z <= 7.3; z += 1.8) { const g = K.slab(-10, -0.3, 0.08, 0.087, z - 0.025, z + 0.025, grooveM, sc, false); GROOVE.push({ m: g, dir: 'x', v: z }); }
    for (let k = 0; k < 7; k++) { const x = -1.8 * (1 + (k % 4)), z0 = -9 + k * 2.4; const m = K.slab(x - 0.06, x + 0.06, 0.088, 0.096, z0, z0 + 1.8, gcM, sc, false); GCRACK.push(m); }
    for (const [x0, x1, z0, z1] of [[-10, 10, 8.93, 9.0], [-10, 10, -9.0, -8.93], [9.93, 10, -9, 9]]) GAPS.push(K.slab(x0, x1, 0.081, 0.09, z0, z1, gcM, sc, false));
    // props: the pizza cutters, Grout's umbrella, the toothpaste tube, the piping bag, the chocolate bar, a BASEMENT sign
    const mkCutter = (s) => { const g = K.group(sc); const w = K.cyl(0.32 * s, 0.32 * s, 0.03, K.chrome(), 0, 0, 0, g, 32); w.rotation.x = Math.PI / 2; const hub = K.cyl(0.06 * s, 0.06 * s, 0.06, K.paint('#c0392b'), 0, 0, 0, g, 12); hub.rotation.x = Math.PI / 2; const h = K.rbox(0.06 * s, 0.9 * s, 0.05 * s, 0.02, K.mat('wood', '#a8683a'), 0, 0.5 * s, -0.04, g); h.rotation.x = 0; g.wheel = w; g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g; };
    CUTTER = mkCutter(0.45); CUTTER2 = mkCutter(1.0);
    UMB = K.group(sc); { const c = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.35, 10, 1, true), K.toon({ color: '#2a2a3a', kind: 'fabric', side: 2 })); c.position.y = 1.0; UMB.add(c); K.cyl(0.015, 0.015, 1.0, K.chrome(), 0, 0, 0, UMB, 6); }
    TUBE = K.group(sc); { const t = K.cyl(0.07, 0.09, 0.4, K.paint('#f4f8ff', { rough: 0.3 }), 0, 0, 0, TUBE, 14); void t; K.cyl(0.09, 0.09, 0.08, K.paint('#2a62c8', { rough: 0.3 }), 0, 0.3, 0, TUBE, 14); K.cyl(0.03, 0.03, 0.06, K.paint('#f4f8ff'), 0, -0.05, 0, TUBE, 8); }
    BAG = K.group(sc); { const c = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.42, 12), K.paint('#f6a8c8', { rough: 0.4 })); c.rotation.x = Math.PI; BAG.add(c); }
    CHOC.g = K.group(sc); CHOC.p = []; { const ch = K.paint('#5a2a18', { rough: 0.35 }); for (let k = 0; k < 4; k++) { const p = K.group(CHOC.g); p.position.x = -0.15 + k * 0.1; K.rbox(0.092, 0.03, 0.2, 0.01, ch, 0, 0, 0, p); K.rbox(0.07, 0.01, 0.08, 0.005, ch, 0, 0.02, 0.05, p); K.rbox(0.07, 0.01, 0.08, 0.005, ch, 0, 0.02, -0.05, p); CHOC.p.push(p); } const wr = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.2), S.textMat('CHOCO', { bg: '#c0392b', fg: '#ffd870', w: 120, h: 110 })); wr.rotation.x = -Math.PI / 2; wr.position.set(0.32, 0.0, 0); CHOC.g.add(wr); }
    BSIGN = K.group(sc); { K.cyl(0.015, 0.015, 0.4, K.mat('wood', '#7a5434'), 0, 0, 0, BSIGN, 6); const s2 = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.16), S.textMat('BASEMENT', { bg: '#f4ead2', fg: '#3a2418', w: 220, h: 84 })); s2.position.y = 0.38; BSIGN.add(s2); }
    // x-ray: a slab cross-section with a groove; shrink arrows and the crack hiding in the groove
    XR.g = K.group(sc); XR.g.position.set(-4.5, 1.2, 4.0); XR.box = K.holoBox(2.4, 0.3, 0.6, 0, 0, 0, XR.g); XR.notch = K.rbox(0.08, 0.1, 0.62, 0.01, new THREE.MeshBasicMaterial({ color: '#ffe060' }), 0, 0.12, 0, XR.g);
    XR.l = K.trace([[-4.5 - 1.15, 1.2, 4.35], [-4.5 - 0.3, 1.2, 4.35]], { color: '#ff8a3a', r: 0.02 }); XR.r = K.trace([[-4.5 + 1.15, 1.2, 4.35], [-4.5 + 0.3, 1.2, 4.35]], { color: '#ff8a3a', r: 0.02 });
    XR.c = K.trace([[-4.5, 1.33, 4.31], [-4.52, 1.2, 4.31], [-4.48, 1.06, 4.31]], { color: '#5aff8a', r: 0.018 });
    // lamps (max 4): warm shop pools + a late-sun bounce on the plaza
    K.lamp(-3, 3.0, -15.2, { color: '#ffc070', intensity: 10, distance: 12, glowS: 0.6 });
    K.lamp(4, 3.0, 15.2, { color: '#ffc070', intensity: 10, distance: 12, glowS: 0.6 });
    // ================= cast =================
    GROUT = K.stick({ jacket: '#2a2a3a', pants: '#2a2a30', hairStyle: 'long', hair: '#e8e4dc', moustache: '#e8e4dc', glasses: '#c8a030', scarf: '#c0392b', bowtie: '#f2c230', vest: '#7a1e2a', collar: '#ffffff' }, { key: 'grout' });
    IVY = K.stick({ jacket: '#f2c230', pants: '#2a3a5a', hat: 'cap', cap: '#2a6a9a', hairStyle: 'ponytail', hair: '#5a3420', pockets: true, badge: true, belt: '#3a2418' }, { key: 'ivy' });
    MAYOR = K.stick({ jacket: '#3a3a5a', pants: '#2a2a30', hat: 'tophat', hatColor: '#1a1a22', scarf: '#d0202a', moustache: '#3a2a1e', tie: '#d0202a', build: 'stout', collar: '#ffffff' }, { key: 'mayor' });
    BAKER = K.stick({ jacket: '#f4efe4', pants: '#3a2a1e', hat: 'chef', apron: '#f6c8d8', bowtie: '#d0202a', hairStyle: 'curly', hair: '#8a4a24' }, { key: 'baker' });
    RAB = K.animal('rabbit', { name: 'turnip', scale: 1.4, color: '#c8b8a0' });
    CROWD = S.extras(6, { x0: -6, len: 8, z: 8.4, spread: 1.4, seed: 31, stillShare: 1 });
    EXTRAS = S.extras(5, { x0: -26, len: 52, z: 17.0, spread: 0.6, seed: 37 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const opening = f < F.MIST1 || (f >= 590 && f < F.MIST2 - 120);   // crowd + mayor + cake present
    const morning2 = f >= F.MIST2;
    // ---------- the crack ----------
    let c = 0; if (f < F.MIST1) c = lerp(0.3, 1, sm(0, F.STATUE0 - 4, f)); else if (f >= F.CRACK7 - 4 && f < F.RAN) c = lerp(0.12, 0.2, sm(F.CRACK7 - 4, F.CRACK7 + 6, f)) + 0.06 * sm(F.TOOTH + 6, F.FROSTING - 2, f); else if (f >= F.RAN) c = Math.max(0.26, sm(F.RAN, F.STATUE9 - 2, f));
    CRACK.forEach((s) => { s.m.visible = s.t <= c; });
    const pp = (t) => { const i = Math.min(CP.length - 2, Math.floor(t * (CP.length - 1))), u = t * (CP.length - 1) - i; return [lerp(CP[i][0], CP[i + 1][0], u), lerp(CP[i][1], CP[i + 1][1], u)]; };
    { const a = pp(0.1), b = pp(0.2); PASTE.visible = f >= F.TOOTH && f < F.MIST1 + 9999 && f >= F.MIST1; PASTE.scale.set(Math.hypot(b[0] - a[0], b[1] - a[1]) * sm(F.TOOTH, F.TOOTH + 14, f) + 0.01, 1, 0.12); PASTE.position.set((a[0] + b[0]) / 2, 0.1, (a[1] + b[1]) / 2); PASTE.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); PASTE.visible = f >= F.TOOTH - 2 && f < 2000;
      const a2 = pp(0.2), b2 = pp(0.27); FROST.scale.set(Math.hypot(b2[0] - a2[0], b2[1] - a2[1]) * sm(F.FROSTING, F.FROSTING + 12, f) + 0.01, 1, 0.14); FROST.position.set((a2[0] + b2[0]) / 2, 0.105, (a2[1] + b2[1]) / 2); FROST.rotation.y = -Math.atan2(b2[1] - a2[1], b2[0] - a2[0]); FROST.visible = f >= F.FROSTING - 2; }
    // statue + cake split
    const splitF = f < F.MIST1 ? F.STATUE0 - 2 : F.STATUE9 - 2; const sp = (f < F.MIST1 || f >= F.RAN) ? e3((f - splitF) / 10) : 0;
    STAT.halves.forEach((g, k) => { const sx = k ? 1 : -1; g.position.x = sx * 0.12 * sp; g.rotation.z = -sx * 0.28 * sp; g.position.y = 1.5 - 0.06 * sp; });
    const cs = f >= F.RAN ? e3((f - F.CAKE + 2) / 8) : 0; CAKE.L.rotation.z = 0.12 * cs; CAKE.R.rotation.z = -0.12 * cs; CAKE.L.position.x = -0.1 * cs; CAKE.R.position.x = 0.1 * cs; CAKE.cake.rotation.z = 0.5 * cs; CAKE.cake.position.set(0.25 * cs, -0.25 * cs, 0); CAKE.g.visible = f < F.MIST1 || (f >= F.NOON - 30);
    // edge gaps grow as the slab shrinks (noon on)
    GAPS.forEach((g) => { const a = f >= F.NOON - 6 ? sm(F.SHRANK - 4, F.DRYER, f) : (f < F.MIST1 ? 1 : 0); g.visible = a > 0.01; });
    // Ivy's grooves appear as she rolls (L10), cracks hide inside them next morning
    const roll = sm(F.ROLLED - 4, F.SIX + 6, f);
    GROOVE.forEach((g, k) => { g.m.visible = f >= F.ROLLED - 4 && roll > k / GROOVE.length; });
    GCRACK.forEach((m) => { m.visible = morning2 && f >= F.CRACKED - 2; });
    // ---------- props ----------
    CUTTER.visible = f >= F.IVY - 6 && f < F.MIST1 + 9999 && f < 595 || (f >= 820 && f < F.MIST2 - 4);
    if (f < 595) { const hp = IVY.hands.R.getWorldPosition(new THREE.Vector3()); CUTTER.position.set(hp.x, hp.y - 0.15, hp.z); CUTTER.rotation.set(0, IVY.root.rotation.y, 0); }
    else { const p = IVY.root.position; CUTTER.position.set(p.x + 0.45 * Math.sin(IVY.root.rotation.y), 0.23, p.z + 0.45 * Math.cos(IVY.root.rotation.y)); CUTTER.rotation.set(0, IVY.root.rotation.y + Math.PI / 2, 0); CUTTER.wheel.rotation.z = -f * 0.4; }
    CUTTER2.visible = f >= F.PLAZAS - 40; { const p = GROUT.root.position; CUTTER2.position.set(p.x + 0.7 * Math.sin(GROUT.root.rotation.y), 0.4, p.z + 0.7 * Math.cos(GROUT.root.rotation.y)); CUTTER2.rotation.set(0, GROUT.root.rotation.y + Math.PI / 2, 0); CUTTER2.wheel.rotation.z = -f * 0.25; }
    UMB.visible = f >= F.HANDED - 4 && f < 595; if (UMB.visible) { const hp = (f >= F.HANDED ? IVY : GROUT).hands.R.getWorldPosition(new THREE.Vector3()); UMB.position.set(hp.x, hp.y - 0.1, hp.z); }
    TUBE.visible = f >= F.TOOTH - 10 && f < F.FROSTING - 4; BAG.visible = f >= F.FROSTING - 6 && f < F.RAN; for (const P of [TUBE, BAG]) if (P.visible) { const hp = GROUT.hands.R.getWorldPosition(new THREE.Vector3()); P.position.set(hp.x, hp.y - 0.1, hp.z); P.rotation.z = 1.2; }
    CHOC.g.visible = f >= 1122 && f < 1189; { const hp = IVY.hands.R.getWorldPosition(new THREE.Vector3()); CHOC.g.position.set(hp.x, hp.y + 0.05, hp.z + 0.1); const sn = e3((f - F.SNAPS + 2) / 6); CHOC.p.forEach((p, k) => { p.position.y = 0.02 * sn * (k % 2 ? 1 : -1); p.rotation.z = (k - 1.5) * 0.3 * sn; p.position.x = -0.15 + k * 0.1 + (k - 1.5) * 0.04 * sn; }); }
    BSIGN.visible = f >= TOTAL - 8; { const u = clamp((f - (TOTAL - 8)) / 4, 0, 1); BSIGN.position.set(STA[0] - 0.9, 0.08 + 0.8 * (1 - u * u), STA[1] + 0.9); }
    RIBBON.visible = f < F.MIST1;
    // ---------- x-ray ----------
    const xr = f >= F.XR0 - 4 && f < F.XR1; XR.g.visible = xr; XR.l.show(xr ? sm(F.SHRINKS - 4, F.SHRINKS + 12, f) : 0); XR.r.show(xr ? sm(F.SHRINKS - 4, F.SHRINKS + 12, f) : 0); XR.c.show(xr ? sm(F.TELL - 4, F.WHERE + 4, f) : 0);
    // ---------- characters ----------
    // Grout
    let gx = STA[0] - 1.6, gz = STA[1] + 1.8, gyaw = 0.6;
    const gk = [[0, 'cheer', { expr: 'gloat' }], [F.SPLIT0, 'shock', { expr: 'shock' }], [F.STATUE0 + 4, 'facepalm', { expr: 'pained', sweat: true }],
      [F.MIST1, 'hips', { expr: 'proud' }], [F.POURED - 3, 'push', { expr: 'smug' }], [F.ICE - 2, 'cheer', { expr: 'gloat' }], [F.LINES - 3, 'point', { expr: 'smug', talk: true }], [F.PARKING + 6, 'hips', { expr: 'gloat' }], [F.HANDED - 3, 'show', { expr: 'smug', R: [0.6, 0.0, 'open'] }],
      [F.NOON - 2, 'idle', { expr: 'nervous', sweat: true }], [F.SHRANK, 'shock', { expr: 'shock' }], [F.TINY, 'scared', { expr: 'scared' }], [F.TOOTH - 4, 'crouch', { expr: 'nervous', R: [0.4, 0.4, 'fist'] }], [F.FROSTING - 3, 'crouch', { expr: 'pained', R: [0.5, 0.5, 'fist'] }],
      [F.LIGHTNING, 'panic', { expr: 'scared', sweat: true }], [F.STATUE9 - 2, 'shock', { expr: 'shock' }], [F.ROLLED, 'cross', { expr: 'stern' }], [F.ONLY, 'think', { expr: 'confused' }], [F.WHERE, 'idea', { expr: 'shock' }],
      [F.PLAZAS - 30, 'push', { expr: 'deadpan' }], [F.SAID - 2, 'push', { expr: 'deadpan', talk: true }], [F.FINALLY, 'shrug', { expr: 'sad' }], [TOTAL - 8, 'shock', { expr: 'shock' }]];
    if (f >= F.MIST1 && f < 509) { gx = 2.0; gz = 5.0; gyaw = 0.3; }
    else if (f >= 509 && f < 595) { gx = 2.2; gz = 4.4; gyaw = 0.2; }
    else if (f >= 595 && f < F.RAN) { const p = pp(0.15); gx = p[0] + 0.6; gz = p[1] + 0.2; gyaw = -1.6; }
    else if (f >= F.RAN && f < 820) { gx = 1.8; gz = 3.8; gyaw = -0.6; }
    else if (f >= 820 && f < F.MIST2) { gx = -1.0; gz = 6.0; gyaw = -1.2; }
    else if (f >= F.MIST2 && f < 1189) { gx = -0.8; gz = 2.0; gyaw = -1.0; }
    else if (f >= 1189) { gx = lerp(-1.2, 3.2, sm(1180, 1260, f)); gz = 3.0; gyaw = Math.PI / 2; if (f >= 1240) { gx = 5.0; gz = -3.8; gyaw = 0.4; } }
    GROUT.set(T.act(f, gk, { seed: 3, blink: blink(3) }), { x: gx, z: gz, y: 0.08, yaw: gyaw });
    // Ivy
    let ix = -2.5, iz = 7.0, iyaw = 0.4;
    if (f >= F.MIST1 && f < 595) { ix = 0.7; iz = 6.2; iyaw = -0.4; }
    else if (f >= 595 && f < 820) { ix = -1.4; iz = 6.8; iyaw = 0.5; }
    else if (f >= 820 && f < F.MIST2) { const u = roll; const lane = Math.floor(u * 4), lu = (u * 4) % 1; ix = -1.8 * (lane + 1) - 0.0; iz = lane % 2 ? lerp(-8, 8, lu) : lerp(8, -8, lu); iyaw = lane % 2 ? 0 : Math.PI; }
    else if (f >= F.MIST2) { ix = -2.2; iz = 2.6; iyaw = 0.8; if (f >= 1189) { ix = -1.6; iz = 4.2; iyaw = 0.6; } }
    IVY.set(T.act(f, [[0, 'point', { expr: 'deadpan' }], [F.MIST1, 'idle', { expr: 'smile' }], [F.PIZZA - 3, 'show', { expr: 'excited', R: [0.6, -0.1, 'fist'] }], [F.HANDED + 2, 'idle', { expr: 'deadpan', R: [0.4, -0.2, 'fist'] }], [F.NOON, 'idle', { expr: 'deadpan' }],
      [F.TINY, 'point', { expr: 'deadpan' }], [F.STATUE9, 'facepalm', { expr: 'deadpan' }], [820, 'push', { expr: 'smile' }], [F.MIST2, 'idle', { expr: 'smile' }], [F.ONLY - 2, 'pointDown', { expr: 'smile' }], [F.CHOC - 6, 'show', { expr: 'smile', R: [0.55, -0.15, 'fist'] }], [F.SNAPS - 1, 'show', { expr: 'grin', R: [0.55, -0.1, 'fist'] }], [1189, 'clap', { expr: 'grin' }]], { seed: 5, blink: blink(5) }), { x: ix, z: iz, y: 0.08, yaw: iyaw });
    if (f >= 820 && f < F.MIST2) { const A = T.act(f, [[0, 'push', { expr: 'smile' }]], { seed: 5, blink: blink(5) }); IVY.set(A, { x: ix, z: iz, y: 0.08, yaw: iyaw }); }
    // mayor + baker + crowd (the opening)
    const mv = f < F.MIST1 || (f >= 590 && f < 820);
    MAYOR.set(T.act(f, [[0, 'shock', { expr: 'shock' }], [60, 'panic', { expr: 'scared' }], [590, 'wave', { expr: 'smile' }], [F.TINY, 'shock', { expr: 'shock' }], [F.SHOE, 'scared', { expr: 'scared', sweat: true }], [F.LIGHTNING, 'panic', { expr: 'scared' }], [F.STATUE9, 'facepalm', { expr: 'pained' }]], { seed: 7, blink: blink(7) }), { x: MY[0] - 0.25, z: MY[1], y: 0.08, yaw: 0.3 });
    BAKER.set(T.act(f, [[0, 'panic', { expr: 'scared' }], [590, 'show', { expr: 'proud', R: [0.6, -0.2, 'open'] }], [F.CAKE - 2, 'shock', { expr: 'shock' }], [F.CAKE + 10, 'panic', { expr: 'scared', sweat: true }]], { seed: 9, blink: blink(9) }), { x: CK[0] - 0.4, z: CK[1] + 1.0, y: 0.08, yaw: 0.2 });
    CROWD.forEach((e, k) => { e.r.root.visible = mv; if (!mv) return; const A = T.act(f + k * 5, [[0, k % 2 ? 'panic' : 'shock', { expr: 'shock' }], [590, k % 2 ? 'clap' : 'cheer', { expr: 'smile' }], [F.LIGHTNING + k * 2, k % 2 ? 'panic' : 'shock', { expr: 'scared' }]], { seed: 40 + k, blink: blink(40 + k) }); e.r.set(A, { x: -5.4 + k * 1.0, z: 8.2 + (k % 2) * 0.6, y: 0.08, yaw: Math.PI + (hash(k) - 0.5) * 0.6 }); });
    MAYOR.root.visible = mv; BAKER.root.visible = mv; CROWD.forEach((e) => { e.r.root.visible = mv; });
    K.set.extrasFrame(f, EXTRAS, K.T);
    // Turnip
    { let x = 9.0, z = 8.4, yaw = -2.4, mode = 'eat', expr = 'happy', y = 0.07, vis = true;
      if (f < F.MIST1) { x = STA[0] + 1.2; z = STA[1] + 1.4; yaw = -0.8; mode = 'jump'; expr = 'shock'; }
      else if (f < F.TURNIP - 10) { vis = f >= F.MIST1; x = 7.6; z = 7.6; mode = 'eat'; }
      else if (f < 595) { x = 7.6; z = 7.6; mode = f < F.BASEMENT + 20 ? 'eat' : 'sit'; expr = 'sad'; }
      else if (f < F.MIST2) { x = 8.6; z = 7.6; mode = f >= F.LIGHTNING ? 'beg' : 'sit'; expr = f >= F.STATUE9 ? 'happy' : 'neutral'; yaw = -2.0; }
      else if (f < 1189) { x = 7.0; z = -2.4; mode = 'sit'; yaw = -2.6; }
      else { const u = sm(F.MOVED - 10, F.CRACK15 - 4, f); x = lerp(7.0, STA[0] - 0.4, u); z = lerp(-2.4, STA[1] + 1.3, u); mode = u > 0 && u < 1 ? 'jump' : 'sit'; expr = 'happy'; yaw = -2.6; y = f >= F.CRACK15 - 4 ? 0.07 - 0.35 * sm(F.CRACK15 - 4, F.CRACK15 + 6, f) + 0.32 * sm(TOTAL - 14, TOTAL - 6, f) : 0.07; }
      RAB.set(f, { mode, x, z, yaw, y, expr, visible: vis }); }
    // fountain water ripples
    FOUNT.water.position.y = 0.45 + 0.01 * Math.sin(f * 0.2);
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (fs, amp = 0.04) => { let d = [0, 0]; for (const q of fs) { const v = K.shake(f, q, amp, 7); d = [d[0] + v[0], d[1] + v[1]]; } return [d[0], d[1], 0]; };
    const B2 = (x, z, h = 1.95) => [[x, 0, z], [x, h, z]];
    const tip = pp(Math.max(0.02, c));
    if (sh(0, 60)) {            // 1. hook: the crack races across the new plaza toward the statue (low, follows the tip)
      cam = { pos: [lerp(-0.6, 0.2, u), 5.6, lerp(12.2, 11.4, u)], look: [lerp(2.6, 4.2, u), 0.4, lerp(2.4, -1.5, u)], fov: 46 }; dof = { focus: 11, cinf: 4 };
    } else if (sh(60, 127)) {   // 2. it splits his own statue (full on the statue, Grout + Turnip; shake)
      cam = ofs(K.fit([[STA[0] - 0.8, 0, STA[1]], [STA[0] + 0.9, 3.8, STA[1]], ...B2(STA[0] - 1.6, STA[1] + 1.8), [STA[0] + 1.2, 0, STA[1] + 1.4]], { yaw: lerp(70, 62, u), pitch: 8, fov: 42 * K.punch(f, F.STATUE0 - 2, 0.12, 6), margin: 1.15, maxDist: 9 }), shk([F.STATUE0 - 2], 0.05));
    } else if (sh(127, 188)) {  // 3. high wide: a million dollars, four hours old (crane up over the cracked plaza)
      cam = K.fit([[-10, 0, -9], [10, 0, 9], [STA[0], 3.5, STA[1]]], { yaw: lerp(80, 70, u), pitch: lerp(30, 40, e3(u)), fov: 46, margin: 1.0, maxDist: 24 });
    } else if (sh(188, 256)) {  // 4. that morning: Grout pours one giant smooth slab (wide, low)
      cam = K.fit([...B2(2.0, 5.0), ...B2(0.7, 6.2), [-8, 0, -8], [8, 0, -8]], { yaw: lerp(100, 92, u), pitch: lerp(6, 10, u), fov: 44, margin: 1.06, maxDist: 16 });
    } else if (sh(256, 299)) {  // 5. smooth as an ice rink (glide low across the shiny slab)
      cam = { pos: [lerp(-6, 0, e3(u)), 0.7, 10.6], look: [lerp(-2, 3, e3(u)), 1.0, 3], fov: 42 }; dof = { focus: 7, cinf: 5 };
    } else if (sh(299, 356)) {  // 6. "Lines are for parking lots!" (full on Grout, punch)
      cam = K.fit([...B2(2.0, 5.0), ...B2(0.7, 6.2)], { yaw: lerp(60, 70, u), pitch: 7, fov: 40 * K.punch(f, F.LINES, 0.1, 6), margin: 1.3, maxDist: 6 });
    } else if (sh(356, 461)) {  // 7. Ivy's pizza cutter — he hands her his umbrella (full two-shot, slow orbit)
      cam = K.fit([...B2(2.0, 5.0), ...B2(0.7, 6.2)], { yaw: lerp(105, 120, u), pitch: 7, fov: 40, margin: 1.35, maxDist: 6 });
    } else if (sh(461, 509)) {  // 8. Turnip the rabbit wants a basement (low, digging at the edge)
      cam = K.fit([[7.6, 0, 7.6], [7.6, 0.8, 7.6], [6.6, 0, 6.8], [8.6, 1.2, 8.2]], { yaw: lerp(105, 115, u), pitch: 10, fov: 40, margin: 1.3, maxDist: 5 });
    } else if (sh(509, 552)) {  // 9. noon: the slab shrinks (wide, heat shimmer, gaps open at the edges)
      cam = K.fit([[-6, 0, 4], [8, 0, 4], ...B2(2.2, 4.4)], { yaw: lerp(85, 92, u), pitch: lerp(22, 26, u), fov: 46, margin: 1.05, maxDist: 11 });
    } else if (sh(552, 595)) {  // 10. Grout sweating like a sweater in a dryer (reaction close)
      const hp = GROUT.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + 0.6, hp.y - 0.05, hp.z + 2.0 - 0.15 * u], look: [hp.x, hp.y - 0.35, hp.z], fov: 42 }; dof = { focus: 2.0, cinf: 11 };
    } else if (sh(595, 656)) {  // 11. the opening: a tiny crack under the mayor's shoe (full, glide down)
      cam = K.fit([...B2(MY[0] - 0.25, MY[1]), [pp(0.1)[0], 0, pp(0.1)[1]], [pp(0.2)[0], 0, pp(0.2)[1]], ...B2(-1.4, 6.8)], { yaw: lerp(30, 22, u), pitch: lerp(18, 12, u), fov: 42, margin: 1.25, maxDist: 7 });
    } else if (sh(656, 721)) {  // 12. toothpaste, then frosting (medium low on Grout crouched)
      cam = K.fit([[pp(0.1)[0], 0, pp(0.1)[1]], [pp(0.27)[0], 0, pp(0.27)[1]], ...B2(pp(0.15)[0] + 0.6, pp(0.15)[1] + 0.2, 1.4)], { yaw: lerp(110, 100, u), pitch: 14, fov: 40, margin: 1.35, maxDist: 5 });
    } else if (sh(721, 768)) {  // 13. it runs like lightning (follows the tip, fast)
      cam = K.fit([[tip[0], 0, tip[1]], [tip[0] + 1.5, 1.6, tip[1] - 1.5], [tip[0] - 1.5, 0.5, tip[1] + 1.5]], { yaw: lerp(20, 30, u), pitch: 22, fov: 44, margin: 1.2, maxDist: 7 }); cam.mb = 1;
    } else if (sh(768, 800)) {  // 14. through the fountain and the cake table (wide, shake)
      cam = ofs(K.fit([[FT[0], 0, FT[1]], [CK[0], 1.6, CK[1]], ...B2(CK[0] - 0.4, CK[1] + 1.0), [tip[0], 0, tip[1]]], { yaw: lerp(60, 52, u), pitch: 12, fov: 44, margin: 1.12, maxDist: 9 }), shk([F.FOUNTAIN, F.CAKE], 0.03));
    } else if (sh(800, 826)) {  // 15. the statue splits (hard cut, punch + shake)
      cam = ofs(K.fit([[STA[0] - 0.8, 0, STA[1]], [STA[0] + 0.9, 3.8, STA[1]]], { yaw: lerp(95, 90, u), pitch: 6, fov: 40 * K.punch(f, F.STATUE9 - 2, 0.14, 6), margin: 1.3, maxDist: 7 }), shk([F.STATUE9 - 2], 0.05));
    } else if (sh(826, 900)) {  // 16. sunset: Ivy rolls her pizza cutter, lines every six feet (follows her)
      cam = K.fit([...B2(ix, iz), [-0.3, 0, -8], [-9.5, 0, 8]], { yaw: lerp(120, 112, u), pitch: lerp(24, 30, u), fov: 44, margin: 1.05, maxDist: 15 });
    } else if (sh(900, 948)) {  // 17. high over the half: a neat grid (crane up)
      cam = K.fit([[-10, 0, -9], [-0.3, 0, 9], ...B2(ix, iz)], { yaw: lerp(95, 88, u), pitch: lerp(40, 52, e3(u)), fov: 46, margin: 1.0, maxDist: 20 });
    } else if (sh(948, 1000)) { // 18. next morning: it cracked too (wide, both halves)
      cam = K.fit([[-9, 0, -8], [8, 0, 8], [STA[0], 3.5, STA[1]], ...B2(-0.8, 2.0)], { yaw: lerp(110, 100, u), pitch: lerp(30, 26, u), fov: 46, margin: 1.02, maxDist: 20 });
    } else if (sh(1000, 1038)) {// 19. but only inside her lines (glide low along a cracked groove)
      cam = { pos: [-3.6 - 0.5, 0.7, lerp(6, 1, e3(u))], look: [-3.6, 0.1, lerp(1.5, -3.5, e3(u))], fov: 40 }; dof = { focus: 3.5, cinf: 10 };
    } else if (sh(1038, 1122)) {// 20. x-ray: concrete shrinks, the line tells it where (blue, slow orbit)
      const g = XR.g.position, a = lerp(-0.25, 0.25, u); cam = { pos: [g.x + Math.sin(a) * 4.0, g.y + 1.2, g.z + Math.cos(a) * 4.0], look: [g.x, g.y, g.z], fov: 40 }; dof = { focus: 4.1, cinf: 9 };
    } else if (sh(1122, 1189)) {// 21. like a chocolate bar: it snaps on the grooves (medium on Ivy's hands, then the snap)
      const hp = IVY.hands.R.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + 1.0 - 0.1 * u, hp.y + 0.45, hp.z + 0.95 - 0.1 * u], look: [hp.x, hp.y, hp.z + 0.1], fov: 40 * K.punch(f, F.SNAPS, 0.1, 6) }; dof = { focus: 1.45, cinf: 14 };
    } else if (sh(1189, 1240)) {// 22. "Lines are for plazas," said Grout, rolling the giant cutter (full, tracking)
      cam = K.fit([...B2(gx, gz), [gx + 0.7, 0, gz], ...B2(-1.6, 4.2)], { yaw: lerp(70, 80, u), pitch: 8, fov: 42, margin: 1.2, maxDist: 8 });
    } else {                    // 23. Turnip hops into the crack — his basement; the BASEMENT sign thuds in (last frame)
      cam = ofs(K.fit([[STA[0] - 1.2, 0, STA[1] + 1.4], [STA[0] + 0.8, 3.6, STA[1]], ...B2(5.0, -3.8), [STA[0] - 0.4, 0, STA[1] + 1.3]], { yaw: lerp(75, 68, u), pitch: 9, fov: 42 * K.punch(f, TOTAL - 4, 0.12, 6), margin: 1.15, maxDist: 8 }), shk([TOTAL - 4], 0.04));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if ((f < F.MIST1 || f >= F.RAN) && c > 0.02 && c < 0.99) K.sparks(f, 0, TOTAL, [tip[0], 0.12, tip[1]], { dir: [0, 1, 0], rate: 4, speed: 1.2, life: 8 });
    K.steam(f, [FT[0], 1.9, FT[1]], { rate: 4, size: 0.4, rise: 0.4, color: '#e8f4ff', seed: 2 });
    if (f >= F.FOUNTAIN && f < F.FOUNTAIN + 30) K.steam(f, [FT[0] + 0.5, 0.6, FT[1] - 0.6], { rate: 18, size: 0.5, rise: 2.4, color: '#bfe8ff', seed: 4 });
    if (f >= 509 && f < 595) K.steam(f, [0, 0.2, 2], { rate: 3, size: 1.4, rise: 0.4, color: '#fff4e0', seed: 6 });
    for (const q of [F.STATUE0 - 2, F.STATUE9 - 2]) if (f >= q && f < q + 24) K.puff(f, q, STA[0], STA[1], 12, 0.6, '#c8c0b0');
    if (f >= F.CAKE && f < F.CAKE + 20) K.puff(f, F.CAKE, CK[0] + 0.3, CK[1], 8, 0.4, '#fdf6e4');
    if (f >= TOTAL - 4) K.puff(f, TOTAL - 4, STA[0] - 0.9, STA[1] + 0.9, 6, 0.3);
    K.mist(f, F.MIST1 - 8, 16); K.mist(f, 503, 12); K.mist(f, 589, 12); K.mist(f, 818, 14); K.mist(f, F.MIST2 - 8, 16);
    // ---------- graphics ----------
    K.badge(f, F.MILLION, '$1,000,000', { sx: 0.42, sy: 0.2 }, { icon: 'coin', f1: F.FOUR - 2 });
    K.badge(f, F.FOUR, '4 HOURS OLD', { sx: 0.42, sy: 0.2 }, { icon: 'clock', f1: 188 });
    K.badge(f, F.LINES, 'NO LINES', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: 356 });
    K.badge(f, F.SHRANK, 'SHRINKING', { sx: 0.42, sy: 0.2 }, { icon: 'down', f1: 595 });
    K.badge(f, F.TOOTH, 'FIX 1: TOOTHPASTE', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: F.FROSTING - 2 });
    K.badge(f, F.FROSTING, 'FIX 2: FROSTING', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: 721 });
    K.badge(f, F.SIX, 'LINES EVERY 6 FT', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: 948 });
    K.badge(f, F.INSIDE, 'CRACKS HIDE IN LINES', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: 1038 });
    K.badge(f, F.WHERE - 4, 'LINE = WHERE IT CRACKS', { sx: 0.42, sy: 0.2 }, { style: 'stamp', f1: 1122 });
    K.emote(f, F.STATUE0, 'bang', GROUT, { dur: 24 });
    K.emote(f, F.BASEMENT, 'heart', () => [7.6, 1.2, 7.6], { dur: 28 });
    K.emote(f, F.SHOE, 'qbang', MAYOR, { dur: 24 });
    K.emote(f, F.STATUE9, 'anger', GROUT, { dur: 26 });
    K.emote(f, F.WHERE, 'bulb', GROUT, { dur: 26 });
    K.emote(f, F.CRACK15, 'heart', () => [STA[0] - 0.4, 1.0, STA[1] + 1.3], { dur: 30 });
    // ---------- light: golden afternoon (hook), morning, hot noon, golden opening, sunset lines, next morning, blue x-ray ----------
    let L;
    if (f >= F.XR0 - 4 && f < F.XR1) L = K.light('night', { az: 120, el: 40, hemi: 1.0, sunI: 1.6, sun: '#9ab0ff', exposure: 1.9, sat: 0.7, ink: 0.5 });
    else if (f < F.MIST1 || (f >= 590 && f < 818)) L = K.light('golden', { az: 60, el: 26, exposure: 0.95, sat: 1.0, con: 0.45, ink: 0.52, shadowExt: 24 });
    else if (f < 503) L = K.light('morning', { az: 70, el: 24, exposure: 0.92, sat: 1.0, con: 0.45, ink: 0.52, shadowExt: 24 });
    else if (f < 590) L = K.light('day', { az: 100, el: 60, exposure: 1.0, sat: 1.0, con: 0.45, ink: 0.5, shadowExt: 24 });
    else if (f < F.MIST2) L = K.light('golden', { az: 100, el: 9, exposure: 1.0, sat: 0.9, ink: 0.52, sun: '#ff9a5a', skyHor: '#ff9a6a', skyTop: '#4a5a8a', shadowExt: 26 });
    else L = K.light('morning', { az: 70, el: 22, exposure: 0.92, sat: 1.0, con: 0.45, ink: 0.52, shadowExt: 24 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
