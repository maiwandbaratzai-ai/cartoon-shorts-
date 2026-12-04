// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Fire Hydrants Have Five-Sided Nuts" — invented story, engine 11: The Loophole (SCRIPTS.md §000), 64 s TikTok.
// Every hot night Slick Sal ("Splash for cash!") cracks open a fire hydrant on Elm Street and sells the splash, a dollar each;
// Peanut the elephant holds the cash but never gets a splash. The old square nut fits any wrench. Gold sunglasses, a velvet
// float, a hot tub shaped like his face. Elm Street gets a fountain, the bakery soup, the library a waterfall; cousin Benny
// opens twelve at once; they sell the same puddle twice; Fire Chief Ruth's forty tickets become paper boats. Then the bakery
// oven smokes and the fire hose gives one sad dribble — twelve open hydrants drained the street. One quiet morning a new
// hydrant: Sal's wrench spins and spins. Ruth points: five sides. Only the firefighters' wrench fits. Peanut finally gets his
// splash — from the fire truck, with Sal in it. "And that's how the five-sided nut was invented."
// Real why: a wrench grips two parallel flats; a pentagon has none, so only the fire department's pentagon socket opens it.
import { TOTAL, LINES, wf } from './hydrantnut_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let COLS = [], THREE, F = {}, TER, SAL, BENNY, RUTH, FIREMAN, BAKER, PEANUT, EXTRAS, HYD = [], NEWH, WRENCH, FWRENCH, CASH, SHADES, FLOAT, TUB, TOWELS = [], BOATS = [], DROPS = [], WATER, TRUCK = {}, XR = {}, PUD = [], DOLLARS = [];
const H0 = [0, 0, -4.0];   // Sal's corner hydrant
const HX = [[-25, -4], [-15, -4], [-6, -4], [6, -4], [15, -4], [25, -4], [-25, 4], [-15, 4], [-6, 4], [6, 4], [15, 4], [25, 4]];
const BAKERY = -10, LIBRARY = 11;
const H = (x, z) => (TER ? TER.h(x, z) : 0);

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { CRACKED: W(0, 'cracked'), HYDRANT: W(0, 'hydrant'), SOLD: W(0, 'sold'), DOLLAR: W(1, 'dollar'), PEANUT: W(1, 'peanut'), CASH: W(1, 'cash'), NEVER: W(1, 'never'),
      SQUARE: W(2, 'square'), WRENCH2: W(2, 'wrench'), TWIST: W(2, 'twists'), WHOOSH: W(2, 'whoosh'), AUGUST: W(3, 'august'), SUNGLASSES: W(3, 'sunglasses'), FLOAT: W(3, 'float'), TUB: W(3, 'tub'), FACE: W(3, 'face'),
      SPLASH4: W(4, 'splash'), AGAIN: W(4, 'again'), ELM: W(5, 'elm'), FOUNTAIN: W(5, 'fountain'), BAKERY: W(5, 'bakery'), SOUP: W(5, 'soup'), LIBRARY: W(5, 'library'), WATERFALL: W(5, 'waterfall'),
      BENNY: W(6, 'benny'), TWELVE: W(6, 'twelve'), WORSE: W(7, 'worse'), TOWELS: W(7, 'towels'), TICKETS7: W(7, 'tickets'), PUDDLE: W(7, 'puddle'), TWICE: W(7, 'twice'),
      RUTH: W(8, 'ruth'), FORTY: W(8, 'forty'), BOATS: W(8, 'boats'), SHRUG: W(9, 'shrugged'), SQUARE9: W(9, 'square'), LOSE: W(9, 'lose'),
      OVEN: W(10, 'oven'), SMOKED: W(10, 'smoked'), HOSE: W(10, 'hose'), DRIBBLE: W(10, 'dribble'), DRAINED: W(11, 'drained'), QUIET: W(12, 'quiet'), NEW: W(12, 'new'), CORNER: W(12, 'corner'),
      FITTED: W(13, 'fitted'), PULLED: W(13, 'pulled'), SPUN: W(13, 'spun'), WORD: W(14, 'word'), POINTED: W(14, 'pointed'), FIVE: W(14, 'five'),
      GRIPS: W(15, 'grips'), FACE15: W(15, 'face'), NEVER15: W(15, 'never'), FIREF: W(16, 'firefighters'), FITS: W(16, 'fits'), PEANUT17: W(17, 'peanut'), SPLASH17: W(17, 'splash'), TRUCK17: W(17, 'truck'), SAL17: W(17, 'sal'),
      INVENTED: W(18, 'invented') };
    F.MORNING = 1265; F.LAND = TOTAL - 7;
    const hang = (t, w, h, x, y, z, ry, o, P) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), S.textMat(t, o)); p.position.set(x, y, z); p.rotation.y = ry; P.add(p); return p; };
    // ================= Elm Street at night: brownstones, shops, lamps, trees, verges =================
    TER = N.terrain({ w: 160, d: 120, hills: 1.6, colors: ['#3e5230', '#4a5c34', '#5a5236'], keep: [[-46, 46, -20, 20]], seed: 22 });
    const G = K.group();
    S.street({ len: 90, width: 7, sidewalk: 4, x0: 0, crossings: [-20, 20] }, G);
    const shops = [['BAKERY', '#e8c88a', BAKERY, -1], ['LIBRARY', '#c8a8d8', LIBRARY, -1], ['ICE CREAM', '#f4c8d8', -22, -1], ['LAUNDRY', '#a8c0d0', 22, -1], ['BARBER', '#d88a6a', -12, 1], ['TOYS', '#e8b07a', 0, 1], ['DINER', '#c8b8a0', 12, 1], ['HATS', '#b8c8a0', 24, 1], [null, '#b8603e', 0, -1], [null, '#a85a44', -32, -1], [null, '#c0684a', 33, 1]];
    shops.forEach(([nm, c, x, side], k) => { const b = S.building({ w: nm === 'LIBRARY' ? 10 : 9, d: 8, floors: 3 + (k % 2), color: c, kind: k % 3 === 0 ? 'plaster' : 'brick', gable: ['flat', 'step', 'bell', 'pitched'][k % 4], shop: nm, shutters: '#2a4a6a', flowers: true, awning: nm ? [['#c0392b', '#2a6a3a', '#2a62c8', '#f08a24'][k % 4], '#f4efe4'] : null, seed: k + 50 }, G);
      b.position.set(x, 0.15, side * 7.6); b.rotation.y = side > 0 ? Math.PI : 0;
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd890').multiplyScalar(0.95) })); gl.position.set(x, 1.4, side * 7.66); gl.rotation.y = side > 0 ? Math.PI : 0; G.add(gl);
      for (let fl = 1; fl < 3; fl++) for (const dx of [-2.6, 2.6]) { if (hash(k * 7 + fl * 3 + dx) < 0.45) continue; const w = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.2), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc870').multiplyScalar(0.9) })); w.position.set(x + dx, 1.6 + fl * 3, side * 7.62); w.rotation.y = side > 0 ? Math.PI : 0; G.add(w); } });
    // library steps (the waterfall) + bakery chimney
    for (let k = 0; k < 4; k++) K.slab(LIBRARY - 2.4, LIBRARY + 2.4, 0.15 + k * 0.15, 0.3 + k * 0.15, -7.5 + k * 0.0 - (3 - k) * 0.35, -7.5, K.mat('rock', '#d8d0c0', { detail: 0.4 }), G);
    K.slab(BAKERY + 2.2, BAKERY + 3.0, 9, 11, -10.5, -9.7, K.mat('brick', '#8a4a3a'), G);
    for (const [x, z] of [[-18, -3.9], [-4, -3.9], [8, -3.9], [18, -3.9], [-10, 3.9], [4, 3.9], [20, 3.9]]) { const l = S.streetLamp(G, true); l.position.set(x, 0.15, z); if (z > 0) l.rotation.y = Math.PI; }
    for (const [x, z] of [[-14, -5.6], [14, -5.6], [-6, 5.6], [6, 5.6], [-28, 5.6]]) { const t = S.tree({ h: 4.6, seed: x + 9, colors: ['#3a6a2a', '#4a7a30', '#2f5a26'] }, G); t.position.set(x, 0.15, z); }
    for (const [x, z] of [[-3, -6.2], [9, 6.2]]) { const b = S.bench(G); b.position.set(x, 0.15, z); if (z > 0) b.rotation.y = Math.PI; }
    for (const [x, z] of [[-8, -6.6], [16, 6.6]]) { const p = S.planter(G); p.position.set(x, 0.15, z); }
    { const b = S.bin(G); b.position.set(2.2, 0.15, -6.6); }
    { const sg = S.board('HEAT WAVE|101°F', 1.4, 0.8, { frame: '#c0392b', bg: '#f4ead2', fg: '#c0392b' }, G); sg.position.set(-1.8, -0.4, -6.4); }
    { const sg = S.board('ELM ST', 1.0, 0.3, { frame: '#1f7a3a', bg: '#1f7a3a', fg: '#ffffff' }, G); sg.position.set(-20.5, 1.4, -4.2); }
    // Sal's stand: SPLASH $1 sign, a cash table, a striped umbrella, lawn chairs + a kiddie pool
    { const st = K.group(G); st.position.set(-2.4, 0.15, -5.2); K.rbox(1.4, 0.06, 0.7, 0.02, K.mat('wood', '#a8703a'), 0, 0.8, 0, st); for (const [x, z] of [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]]) K.cyl(0.03, 0.03, 0.8, K.mat('wood', '#6a4a2a'), x, 0, z, st, 6);
      hang('SPLASH $1|SAL\'S', 1.3, 0.5, 0, 1.15, 0.36, 0, { bg: '#2a62c8', fg: '#f2c230', w: 400, h: 154 }, st); K.cyl(0.03, 0.03, 2.2, K.paint('#f4efe4'), 0.8, 0, -0.2, st, 6);
      for (let k = 0; k < 8; k++) { const seg = new THREE.Mesh(new THREE.ConeGeometry(1.0, 0.4, 3, 1, true, k * Math.PI / 4, Math.PI / 4), K.paint(k % 2 ? '#c0392b' : '#f4efe4', { rough: 0.4 })); seg.material.side = THREE.DoubleSide; seg.position.set(0.8, 2.3, -0.2); st.add(seg); } }
    for (const [x, c] of [[3.0, '#2a8ac8'], [4.4, '#f08a24']]) { const ch = K.group(G); ch.position.set(x, 0.15, -6.6); K.rbox(0.5, 0.05, 0.5, 0.02, K.toon({ color: c, kind: 'fabric' }), 0, 0.35, 0, ch); const bk = K.rbox(0.5, 0.6, 0.05, 0.02, K.toon({ color: c, kind: 'fabric' }), 0, 0.6, -0.25, ch); bk.rotation.x = -0.3; }
    S.bake(G);
    N.scatter({ x0: -70, x1: 70, z0: -55, z1: 55, h: H, kinds: { grass: 12000, grass2: 5000, flower: 500, pebble: 900, twig: 200, leaf: 500 }, avoid: [[-47, 47, -21, 21]], clump: true, seed: 23 });
    N.scatter({ x0: -45, x1: 45, z0: -7.4, z1: 7.4, h: () => 0.16, kinds: { leaf: 900, pebble: 500, twig: 80 }, avoid: [[-46, 46, -3.4, 3.4]], seed: 24 });
    N.mountains({ radius: 120, count: 10, h: 22, arc: [Math.PI * 1.05, Math.PI * 1.95], seed: 7 });
    // ================= hero: fire hydrants (old square nut ×13, the new five-sided one) =================
    const hydrant = (x, z, sides, col, parent) => { const g = K.group(parent || sc); g.position.set(x, 0.15, z); const red = K.paint(col, { rough: 0.2 }), ch = K.chrome();
      K.cyl(0.24, 0.26, 0.08, red, 0, 0, 0, g, 24); K.cyl(0.17, 0.19, 0.62, red, 0, 0.08, 0, g, 24); const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.03, 8, 24), red); r1.rotation.x = Math.PI / 2; r1.position.y = 0.7; g.add(r1);
      K.sphere(0.18, red, 0, 0.72, 0, g, 1, 0.75, 1); K.cyl(0.07, 0.08, 0.06, red, 0, 0.84, 0, g, 16);
      const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.08, sides), K.paint('#d8d4cc', { metal: 0.8, rough: 0.25 })); nut.position.y = 0.94; if (sides === 4) nut.rotation.y = Math.PI / 4; g.add(nut); g.userData.nut = nut;
      for (const s of [-1, 1]) { const o = K.cyl(0.07, 0.07, 0.12, red, 0, 0, 0, g, 16); o.rotation.z = Math.PI / 2; o.position.set(s * 0.22, 0.48, 0); const c = K.cyl(0.075, 0.075, 0.04, ch, 0, 0, 0, g, 16); c.rotation.z = Math.PI / 2; c.position.set(s * 0.3, 0.48, 0);
        const cn = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.006, 6, 10), ch); cn.position.set(s * 0.24, 0.36, 0.06); g.add(cn); }
      const fr = K.cyl(0.09, 0.09, 0.14, red, 0, 0, 0, g, 16); fr.rotation.x = Math.PI / 2; fr.position.set(0, 0.42, 0.2);
      g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); return g; };
    HYD.push(hydrant(H0[0], H0[2], 4, '#d0302a')); HX.forEach(([x, z], k) => HYD.push(hydrant(x, z, 4, k % 2 ? '#e8b020' : '#d0302a')));
    NEWH = hydrant(H0[0], H0[2], 5, '#d01c24'); NEWH.scale.setScalar(1.05);
    { const pl = hang('NEW!', 0.3, 0.14, 0, 0.56, 0.2, 0, { bg: '#f2c230', fg: '#c0392b', w: 120, h: 56, border: false }, NEWH); pl.position.z = 0.195; }
    // the wrenches: Sal's adjustable + the firefighters' pentagon socket wrench
    const mkWrench = (col) => { const g = K.group(sc); const ch = K.chrome(); K.rbox(0.7, 0.06, 0.03, 0.02, ch, 0.35, 0, 0, g); K.rbox(0.2, 0.05, 0.035, 0.02, K.paint(col, { rough: 0.4 }), 0.62, 0, 0, g); K.rbox(0.08, 0.16, 0.04, 0.02, ch, 0, 0.05, 0, g); K.rbox(0.1, 0.035, 0.04, 0.01, ch, -0.03, 0.12, 0, g); K.rbox(0.1, 0.035, 0.04, 0.01, ch, -0.03, -0.02, 0, g); return g; };
    WRENCH = mkWrench('#c0392b');
    FWRENCH = K.group(sc); { const ch = K.paint('#f2c230', { metal: 0.6, rough: 0.3 }); K.rbox(0.9, 0.06, 0.04, 0.02, ch, 0.45, 0, 0, FWRENCH); const sk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.1, 5, 1, true), K.paint('#3a3a40', { metal: 0.8 })); sk.material.side = THREE.DoubleSide; sk.rotation.x = Math.PI / 2; FWRENCH.add(sk); hang('FIRE DEPT', 0.3, 0.06, 0.5, 0.0, 0.025, 0, { bg: '#f2c230', fg: '#c0392b', w: 160, h: 32, border: false }, FWRENCH); }
    // Sal's riches: gold sunglasses, a velvet pool float, a hot tub shaped like his face
    SHADES = K.group(sc); { const gold = K.gold({ rough: 0.2 }); for (const s of [-1, 1]) { const l = K.cyl(0.07, 0.07, 0.02, K.paint('#1a1a1a', { rough: 0.05 }), 0, 0, 0, SHADES, 16); l.rotation.x = Math.PI / 2; l.position.set(s * 0.09, 0, 0); const r = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.012, 8, 20), gold); r.position.set(s * 0.09, 0, 0.005); SHADES.add(r); } K.rbox(0.06, 0.015, 0.015, 0.005, gold, 0, 0.02, 0, SHADES); }
    FLOAT = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.18, 14, 30), K.toon({ color: '#6a2a8a', kind: 'fabric', amt: 0.15 })); FLOAT.rotation.x = Math.PI / 2; FLOAT.castShadow = true; sc.add(FLOAT);
    TUB = K.group(sc); { const wood = K.paint('#f4efe4', { rough: 0.3 }); K.cyl(1.0, 1.0, 0.7, wood, 0, 0, 0, TUB, 40); K.cyl(0.92, 0.92, 0.02, K.paint('#7ac8e8', { rough: 0.05, metal: 0.2 }), 0, 0.62, 0, TUB, 40);
      const face = K.group(TUB); face.position.set(0, 0.35, 1.0); for (const s of [-1, 1]) K.sphere(0.09, K.paint('#1a1a1a'), s * 0.3, 0.12, 0, face, 1, 1, 0.3); const mo = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 8, 20, Math.PI), K.paint('#1a1a1a')); mo.rotation.z = Math.PI; mo.position.y = -0.05; face.add(mo); K.rbox(0.5, 0.06, 0.04, 0.02, K.paint('#3a2418'), 0, 0.05, 0.02, face);
      for (const s of [-1, 1]) K.sphere(0.18, K.paint('#f4efe4', { rough: 0.3 }), s * 1.0, 0.35, 0, TUB, 0.4, 0.6, 0.6); hang('SAL', 0.5, 0.18, 0, 0.62, -0.95, Math.PI, { bg: '#f2c230', fg: '#2a1a12', w: 160, h: 56, border: false }, TUB); }
    TUB.position.set(4.6, 0.15, -6.0);
    CASH = K.rbox(0.36, 0.2, 0.26, 0.04, K.paint('#2a7a4a', { rough: 0.3 }), 0, 0, 0, sc); hang('$', 0.12, 0.12, 0, 0.0, 0.135, 0, { bg: '#2a7a4a', fg: '#f2c230', w: 64, h: 64, border: false }, CASH);
    for (let k = 0; k < 10; k++) { const d = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.09), K.paint('#7aa86a', { rough: 0.6 })); d.material.side = THREE.DoubleSide; sc.add(d); DOLLARS.push(d); }
    for (let k = 0; k < 6; k++) { const t = K.rbox(0.5, 0.02, 0.8, 0.01, K.toon({ color: ['#f08a24', '#2a8ac8', '#e84a6a'][k % 3], kind: 'fabric' }), 0, 0, 0, sc); TOWELS.push(t); }
    for (let k = 0; k < 8; k++) { const b = K.group(sc); const p = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.12, 4), K.paint('#fdf6e4', { rough: 0.7 })); p.rotation.y = Math.PI / 4; p.scale.set(1.4, 1, 0.6); p.position.y = 0.05; b.add(p); K.rbox(0.28, 0.04, 0.1, 0.01, K.paint('#fdf6e4'), 0, 0.0, 0, b); BOATS.push(b); }
    // water: droplets for the geysers + a shallow flooded street + puddle discs
    for (let k = 0; k < 240; k++) { const d = K.sphere(0.035 + hash(k) * 0.03, K.paint('#bfe4ff', { rough: 0.05 }), 0, 0, 0, sc); d.visible = false; DROPS.push(d); }
    for (let k = 0; k < 8; k++) { const c = K.cyl(0.07, 0.22, 3.2, K.paint('#cfeaff', { rough: 0.05 }), 0, 0, 0, sc, 14); c.material.transparent = true; c.material.opacity = 0.6; c.visible = false; COLS.push(c); }
    { const wm = K.paint('#5aa8d8', { rough: 0.05, metal: 0.2 }); wm.transparent = true; wm.opacity = 0.75; const wf2 = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.6), wm); wf2.position.set(LIBRARY, 0.55, -7.0); wf2.rotation.x = -0.75; sc.add(wf2); COLS.fall = wf2; const sp2 = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.2), wm); sp2.rotation.x = -Math.PI / 2; sp2.position.set(BAKERY, 0.2, -6.4); sc.add(sp2); COLS.soup = sp2; for (let k = 0; k < 5; k++) { const br = K.sphere(0.12, K.paint('#d8a050', { rough: 0.6 }), BAKERY - 1 + k * 0.5, 0.22, -6.4 + (k % 2) * 0.5, sc, 1.6, 0.6, 1); COLS['b' + k] = br; } }
    WATER = N.water({ w: 70, d: 7, seg: 50, y: 0.0, waves: 0.02, color: '#6ab8d8', deep: '#2a6a9a', opacity: 0.8 });
    for (let k = 0; k < 6; k++) { const p = new THREE.Mesh(new THREE.CircleGeometry(1, 28), K.paint('#3a6a8a', { rough: 0.04, metal: 0.3 })); p.material.transparent = true; p.material.opacity = 0.7; p.rotation.x = -Math.PI / 2; sc.add(p); PUD.push(p); }
    // fire truck
    TRUCK.g = K.group(sc); { const red = K.paint('#c8201a', { rough: 0.22 }), ch = K.chrome(); K.rbox(6.0, 1.4, 2.2, 0.15, red, 0, 1.3, 0, TRUCK.g); K.rbox(1.6, 1.3, 2.2, 0.2, red, 3.6, 1.55, 0, TRUCK.g);
      K.rbox(0.05, 0.8, 1.9, 0.05, K.paint('#1f2a36', { rough: 0.05, metal: 0.4 }), 4.42, 1.95, 0, TRUCK.g); K.rbox(6.2, 0.15, 2.3, 0.04, ch, 0, 0.6, 0, TRUCK.g);
      for (const y of [2.15, 2.4]) K.rbox(5.4, 0.06, 0.06, 0.02, ch, -0.2, y, 0.7, TRUCK.g); for (let k = 0; k < 10; k++) K.rbox(0.05, 0.3, 0.05, 0.01, ch, -2.6 + k * 0.55, 2.28, 0.7, TRUCK.g);
      const reel = K.cyl(0.4, 0.4, 0.5, K.paint('#f2c230'), 0, 0, 0, TRUCK.g, 20); reel.rotation.x = Math.PI / 2; reel.position.set(-1.5, 1.6, 1.12);
      hang('FIRE DEPT · ENGINE 9', 3.2, 0.36, 0, 1.4, 1.11, 0, { bg: '#c8201a', fg: '#ffffff', w: 800, h: 90, border: false }, TRUCK.g);
      TRUCK.lights = []; for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.15, 0.3), new THREE.MeshBasicMaterial({ color: s > 0 ? '#ff3a2a' : '#3a8aff' })); l.position.set(3.6, 2.3, s * 0.6); l.userData.ndSkip = true; TRUCK.g.add(l); TRUCK.lights.push(l); }
      TRUCK.wheels = []; for (const x of [-2.0, 2.6]) for (const z of [-1.1, 1.1]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.18, 10, 24), K.paint('#1a1a1a', { rough: 0.7 })); w.position.set(x, 0.55, z); TRUCK.g.add(w); TRUCK.wheels.push(w); }
      TRUCK.g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); }
    TRUCK.hose = new THREE.Mesh(new THREE.BufferGeometry(), K.paint('#e8dcc0', { rough: 0.6 })); sc.add(TRUCK.hose);
    // ================= x-ray: a wrench on a square nut vs a five-sided nut =================
    XR.g = K.group(sc); XR.g.position.set(0, 0, 80);
    { const bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.MeshBasicMaterial({ color: '#081226', fog: false })); bg.position.set(0, 2, -6); bg.userData.ndSkip = true; XR.g.add(bg); const gr = new THREE.GridHelper(20, 40, '#1e4a7a', '#12304e'); XR.g.add(gr); }
    const nutM = (c) => new THREE.MeshBasicMaterial({ color: c });
    XR.sq = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.2, 4), nutM('#7ae8ff')); XR.sq.rotation.set(Math.PI / 2, Math.PI / 4, 0); XR.sq.position.set(-0.85, 1.6, 0); XR.g.add(XR.sq);
    XR.pe = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.2, 5), nutM('#ffe86a')); XR.pe.rotation.set(Math.PI / 2, 0, 0); XR.pe.position.set(0.85, 1.6, 0); XR.g.add(XR.pe);
    XR.jawL = K.group(XR.g); XR.jawR = K.group(XR.g);
    for (const J of [XR.jawL, XR.jawR]) { for (const s of [-1, 1]) K.rbox(0.9, 0.08, 0.1, 0.02, nutM('#ff8a4a'), 0, s * 0.34, 0.15, J); K.rbox(0.08, 0.76, 0.1, 0.02, nutM('#ff8a4a'), -0.45, 0, 0.15, J); K.rbox(1.2, 0.14, 0.1, 0.03, nutM('#ff8a4a'), -1.05, 0, 0.15, J); }
    XR.jawL.position.set(-0.85 + 0.3, 1.6, 0); XR.jawR.position.set(0.85 + 0.3, 1.6, 0);
    // lamps (4): Sal's corner, the bakery, the library, the stand
    K.lamp(0.6, 3.2, -3.4, { color: '#ffc070', intensity: 10, distance: 11, glowS: 0.5 });
    K.lamp(BAKERY, 3.0, -5.6, { color: '#ffb860', intensity: 8, distance: 10, glowS: 0.4 });
    K.lamp(LIBRARY, 3.0, -5.6, { color: '#ffd090', intensity: 8, distance: 10, glowS: 0.4 });
    K.lamp(-2.4, 2.2, -4.6, { color: '#ffc880', intensity: 6, distance: 7, glowS: 0.3 });
    // ================= cast =================
    SAL = K.stick({ jacket: '#7a2a8a', pants: '#2a2a30', vest: '#f2c230', tie: '#c0392b', moustache: '#1a1a1a', hairStyle: 'spiky', hair: '#1a1a1a', belt: '#2a1a12', collar: '#ffffff', pockets: true }, { key: 'sal' });
    BENNY = K.stick({ jacket: '#3a7a4a', pants: '#3a3028', build: 'stout', hat: 'beanie', hatColor: '#c0392b', scarf: '#f2c230', hairStyle: 'curly', hair: '#5a3a22' }, { key: 'benny' });
    RUTH = K.stick({ jacket: '#3a3a44', pants: '#2a2a30', hat: 'helmet', hatColor: '#c8201a', badge: true, belt: '#f2c230', hairStyle: 'ponytail', hair: '#8a4a24', collar: '#f2c230' }, { key: 'ruth' });
    FIREMAN = K.stick({ jacket: '#5a4a2a', pants: '#3a3028', hat: 'helmet', hatColor: '#f2c230', gloves: '#3a2418', belt: '#f2c230', moustache: '#8a5a34' }, { key: 'fireman' });
    BAKER = K.stick({ jacket: '#f4efe4', pants: '#3a3a5a', hat: 'chef', apron: '#ffffff', bowtie: '#c0392b', moustache: '#3a2418' }, { key: 'baker' });
    PEANUT = K.animal('elephant', { name: 'peanut', scale: 0.85 });
    EXTRAS = S.extras(10, { x0: -16, len: 24, z: -5.6, spread: 0.8, seed: 51, stillShare: 0.7 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s), V3 = (x, y, z) => new THREE.Vector3(x, y, z);
    const XRAY = f >= 1527 && f < 1646;
    const morning = f >= F.MORNING;
    // ---------- which hydrants gush ----------
    const sal = (f < 488) || (f >= 488 && f < 1080);           // Sal's corner hydrant gushing (nights)
    const benny = f >= F.TWELVE - 4 && f < 1259;                  // twelve at once
    const strength = (k) => { if (k === 0 && f >= 238 && f < F.WHOOSH) return 0; if (k === 0) return sal ? (f < F.CRACKED - 2 ? 0.3 : 1) * (1 - sm(1201, 1259, f)) : 0; if (!benny) return 0; return (1 - sm(F.DRAINED - 30, F.DRAINED + 10, f)) * sm(F.TWELVE - 4 + k * 2, F.TWELVE + 4 + k * 2, f); };
    HYD.forEach((h, k) => { h.visible = !(k === 0 && morning) && !XRAY; });
    NEWH.visible = morning && !XRAY;
    // geysers: droplet arcs from the active hydrants (pool shared)
    let di = 0; const activeList = []; HYD.forEach((h, k) => { const s = strength(k); if (s > 0.02) activeList.push([h.position, s, k]); });
    // the fountain / soup / waterfall extras use Sal's hydrant direction
    for (const [p, s, k] of activeList.slice(0, 6)) { const n = Math.floor(40 * s); for (let i = 0; i < n && di < DROPS.length; i++, di++) { const d = DROPS[di]; const life = 26, ph = ((f + i * 2.3 + k * 5) % life) / life, t = ph * 0.9; const a = hash(i + k * 13) * 6.28, sp = 0.6 + hash(i + 7) * 1.0, up = 4.2 * s;
      d.visible = !XRAY; d.position.set(p.x + Math.cos(a) * sp * t * (k === 0 ? 1.4 : 1), 0.95 + up * t - 4.9 * t * t, p.z + Math.sin(a) * sp * t); if (d.position.y < 0.16) d.position.y = 0.16; } }
    if (f >= 1702 && !XRAY) { const hp = FIREMAN.hands.R.getWorldPosition(V3(0, 0, 0)), tg = PEANUT.root.position; for (let i = 0; i < 90 && di < DROPS.length; i++, di++) { const d = DROPS[di]; const t = ((f * 0.06 + i / 90) % 1); d.visible = true; d.position.set(lerp(hp.x, tg.x, t) + (hash(i) - 0.5) * 0.2, lerp(hp.y + 0.2, tg.y + 2.4, t) + Math.sin(Math.PI * t) * 1.2 + (hash(i + 5) - 0.5) * 0.2, lerp(hp.z, tg.z, t) + (hash(i + 9) - 0.5) * 0.2); } }
    for (; di < DROPS.length; di++) DROPS[di].visible = false;
    { const on = !XRAY && f >= F.FOUNTAIN && f < F.DRAINED + 10; COLS.fall.visible = on && f >= F.LIBRARY - 6; COLS.soup.visible = on && f >= F.BAKERY - 6; for (let k = 0; k < 5; k++) { const b = COLS['b' + k]; b.visible = COLS.soup.visible; b.position.y = 0.22 + Math.sin(f * 0.12 + k) * 0.03; } COLS.fall.material.opacity = 0.65 + 0.1 * Math.sin(f * 0.5); }
    COLS.forEach((c, i) => { const a2 = activeList[i]; c.visible = !!a2 && !XRAY; if (a2) { c.position.set(a2[0].x, 0.95, a2[0].z); c.scale.set(1, Math.max(0.05, a2[1] * (1.0 + 0.08 * Math.sin(f * 0.9 + i))), 1); c.rotation.y = f * 0.3; } });
    if (!XRAY) for (const [p, s, k] of activeList.slice(0, 4)) K.steam(f, [p.x, 1.4, p.z], { rate: 6 * s, life: 30, size: 0.9 * s, rise: 2.4, color: '#dff2ff', seed: k + 3, alpha: 0.55, drift: [0.1, 0] });
    // the flooded street (fills while Benny's twelve gush, drains after)
    const flood = sm(F.ELM - 20, F.WORSE, f) * 0.06 + sm(F.TWELVE, F.PUDDLE, f) * 0.08 - sm(F.DRAINED - 20, F.DRAINED + 20, f) * 0.12 - (morning ? 0.2 : 0);
    WATER.mesh.visible = flood > 0.005 && !XRAY; WATER.mesh.position.y = 0.0 + Math.max(0, flood); WATER.update(f);
    PUD.forEach((p, k) => { const x = [-1.5, 1.8, -6, 5.5, BAKERY + 0.5, LIBRARY][k], z = [-2.0, 1.6, 2.2, -1.2, -5.6, -6.0][k]; const s = sm(F.CRACKED, F.SOLD + 20, f) * (1 - sm(F.DRAINED - 20, F.DRAINED + 10, f)) * (morning ? 0 : 1); p.visible = s > 0.02 && !XRAY; p.scale.set(0.3 + s * 0.7, 0.3 + s * 0.45, 1); p.position.set(x, 0.17 + k * 0.002, z); });
    // towels, boats, dollars
    TOWELS.forEach((t, k) => { t.visible = f >= F.TOWELS - 6 && f < 853 && !XRAY; t.position.set(-2.4 - 0.5 + (k % 3) * 0.5, 0.15 + 0.86 + Math.floor(k / 3) * 0.03, -5.2 + (k > 2 ? 0.1 : -0.1)); });
    BOATS.forEach((b, k) => { const t0 = F.BOATS - 10 + k * 3; b.visible = f >= t0 && f < 1201 && !XRAY; const drift = Math.max(0, f - t0) * 0.012; b.position.set(-1.0 + k * 0.6 + drift, 0.2 + Math.max(0, flood) + Math.sin(f * 0.15 + k) * 0.02, 0.6 + (k % 3) * 0.7); b.rotation.y = k + f * 0.01; });
    DOLLARS.forEach((d, k) => { const t0 = F.SOLD - 6 + k * 9; const u = clamp((f - t0) / 14, 0, 1); d.visible = f >= t0 && u < 1 && f < 330 && !XRAY; const fromx = -0.6 + (k % 4) * 0.5, tox = -1.6; d.position.set(lerp(fromx, tox, u), 1.1 + Math.sin(Math.PI * u) * 0.5, lerp(-2.6, -4.6, u)); d.rotation.set(f * 0.2 + k, f * 0.15, 0); });
    // ---------- Peanut the elephant (holds the cash box with his trunk; never gets a splash... until the end) ----------
    { let x = -3.6, z = -5.5, yaw = 0.6, mode = 'stand', expr = 'sad';
      if (f < 1080) { expr = f >= F.NEVER - 4 && f < 330 ? 'sad' : f >= F.AUGUST && f < 488 ? 'neutral' : 'sad'; if (f >= F.BENNY && f < 853) expr = 'shock'; }
      else if (f < F.MORNING) { x = -3.6; z = -5.5; expr = 'shock'; }
      else { x = 2.2; z = -5.8; yaw = -0.4; expr = f >= F.SPLASH17 - 4 ? 'happy' : 'neutral'; mode = f >= F.SPLASH17 ? 'jump' : 'stand'; }
      PEANUT.set(f, { mode, x, y: 0.15, z, yaw, expr, speed: 0.6 }); PEANUT.root.visible = !XRAY;
      const hp = PEANUT.head.getWorldPosition(V3(0, 0, 0)); CASH.visible = !XRAY && f < F.MORNING; CASH.position.set(hp.x + Math.sin(yaw) * 0.75, hp.y - 0.55, hp.z + Math.cos(yaw) * 0.75); CASH.rotation.y = yaw; }
    // ---------- the fire truck: arrives at the smoking bakery; returns in the morning and sprays Peanut + Sal ----------
    { let x = 60, vis = false; if (f >= 1100 && f < 1265) { vis = true; x = lerp(40, BAKERY + 4, e3((f - 1100) / 50)); } else if (f >= 1640) { vis = true; x = lerp(26, 6.5, e3((f - 1640) / 40)); }
      TRUCK.g.visible = vis && !XRAY; TRUCK.g.position.set(x, 0.15, 1.75); TRUCK.g.rotation.y = Math.PI; TRUCK.wheels.forEach((w) => { w.rotation.z = x * 1.4; }); TRUCK.lights.forEach((l, k) => { l.material.color.set(Math.floor(f / 6 + k) % 2 ? '#ff3a2a' : '#3a8aff'); }); }
    // ---------- people ----------
    const sp = SAL.root.position;
    { let x = H0[0] + 0.6, z = H0[2] + 0.5, yaw = -2.2, k, y = 0.15, vis = !XRAY;
      if (f < 238) k = [[0, 'reach', { expr: 'gloat', R: [0.55, 0.45, 'fist'], L: [0.55, 0.5, 'fist'] }], [F.CRACKED, 'cheer', { expr: 'laugh' }], [F.SOLD - 4, 'reach', { expr: 'grin', R: [0.6, 0.1, 'money'] }], [F.DOLLAR, 'show', { expr: 'smug', R: [0.6, 0.1, 'money'] }]];
      else if (f < 329) k = [[238, 'reach', { expr: 'smug', R: [0.55, 0.45, 'fist'] }], [F.WHOOSH, 'cheer', { expr: 'laugh' }]];
      else if (f < 488) { x = 4.6; z = -6.0; y = 0.55; yaw = 0.3; k = [[329, 'sit', { expr: 'smug' }], [F.FLOAT, 'sit', { expr: 'gloat' }], [F.FACE, 'cheer', { expr: 'laugh' }]]; if (f < F.FLOAT + 30) { x = 0.8; z = -1.8; y = 0.15 + 0.1; yaw = 0.2; } }
      else if (f < 853) { x = H0[0] - 0.8; z = H0[2] + 0.6; yaw = 0.4; k = [[488, 'cheer', { expr: 'laugh', talk: true }], [F.AGAIN, 'point', { expr: 'grin' }], [F.ELM, 'hips', { expr: 'smug' }], [F.TOWELS, 'show', { expr: 'grin', item: 'box' }], [F.TWICE, 'point', { expr: 'gloat' }]]; }
      else if (f < 1080) { x = -0.8; z = -0.2; yaw = 0.3; k = [[853, 'hips', { expr: 'smug' }], [F.BOATS - 10, 'crouch', { expr: 'grin', R: [0.5, 0.6, 'paper'] }], [F.SHRUG, 'shrug', { expr: 'smug', talk: true }], [F.LOSE, 'cross', { expr: 'gloat' }]]; }
      else if (f < F.MORNING) { x = -1.2; z = -1.0; yaw = 1.4; k = [[1080, 'idle', { expr: 'neutral' }], [F.SMOKED, 'shock', { expr: 'shock' }], [F.DRIBBLE, 'scared', { expr: 'nervous' }], [F.DRAINED, 'facepalm', { expr: 'pained' }]]; }
      else if (f < 1640) { x = H0[0] + 0.55; z = H0[2] + 0.45; yaw = -2.3; k = [[F.MORNING, 'walk', { expr: 'smug' }], [F.FITTED - 4, 'reach', { expr: 'grin', R: [0.55, 0.45, 'fist'], L: [0.55, 0.5, 'fist'] }], [F.PULLED, 'push', { expr: 'stern', R: [0.6, 0.4, 'fist'], L: [0.6, 0.45, 'fist'] }], [F.SPUN, 'shock', { expr: 'nervous', sweat: true }], [F.POINTED, 'shock', { expr: 'shock' }]]; }
      else { x = 2.9; z = -5.0; yaw = 0.5; y = 0.15 + 0.12; k = [[1640, 'sit', { expr: 'dazed' }], [F.SAL17, 'panic', { expr: 'shock' }], [F.LAND, 'fall', { expr: 'dazed' }]]; }
      SAL.set(T.act(f, k, { seed: 3, blink: blink(3), phase: (f / 30 * 1.6) % 1 }), { x, z, y, yaw }); SAL.root.visible = vis; }
    // gold sunglasses on Sal from "sunglasses" on; the float + tub
    { const hp = SAL.head.getWorldPosition(V3(0, 0, 0)); const yaw = SAL.root.rotation.y; SHADES.visible = f >= F.SUNGLASSES - 2 && f < F.MORNING && !XRAY; SHADES.position.set(hp.x + Math.sin(yaw) * 0.27, hp.y + 0.05, hp.z + Math.cos(yaw) * 0.27); SHADES.rotation.y = yaw;
      FLOAT.visible = f >= F.FLOAT - 4 && !XRAY; if (f < 488) FLOAT.position.set(sp.x, 0.5 + 0.12, sp.z); else if (f >= 1640) FLOAT.position.set(sp.x, 0.3, sp.z); else FLOAT.position.set(5.6, 0.25, -5.0);
      TUB.visible = f >= F.TUB - 8 && !XRAY; TUB.scale.setScalar(sm(F.TUB - 8, F.TUB + 4, f)); }
    // wrench placement on Sal's hydrant (square nut: fits / new nut: spins)
    { const n = (morning ? NEWH : HYD[0]); const np = V3(H0[0], 1.09, H0[2]); WRENCH.visible = !XRAY && ((f < 330 && f >= 0) || (f >= F.FITTED - 4 && f < 1527)); const spin = f >= F.SPUN - 4 && f < 1527 ? (f - F.SPUN + 4) * 0.5 : 0;
      const twist = f < 330 ? -sm(F.TWIST - 6, F.WHOOSH, f) * 1.6 - sm(0, F.CRACKED, f) * 0.8 : 0; WRENCH.position.copy(np); WRENCH.rotation.set(Math.PI / 2, 0, 0.6 + twist + spin); void n;
      FWRENCH.visible = !XRAY && f >= F.FIREF - 6 && f < 1702; FWRENCH.position.copy(np).add(V3(0, 0.02, 0)); FWRENCH.rotation.set(Math.PI / 2, 0, -0.4 - sm(F.FITS - 4, F.FITS + 10, f) * 0.9); }
    // Benny
    { const vis = !XRAY && f >= 694 && f < 1080; BENNY.root.visible = vis; if (vis) BENNY.set(T.act(f, [[694, 'run', { expr: 'grin', R: [0.4, 0.5, 'hammer'] }], [F.TWELVE, 'cheer', { expr: 'laugh' }], [F.TOWELS, 'show', { expr: 'grin', item: 'box' }], [F.RUTH, 'shrug', { expr: 'smug' }]], { seed: 11, blink: blink(11), phase: (f / 30 * 2.2) % 1 }), { x: f < F.TWELVE ? lerp(8, 3.4, sm(694, F.TWELVE, f)) : 2.8, z: -1.0, yaw: f < F.TWELVE ? -1.6 : -0.4 }); }
    // Ruth: forty tickets (night), silent + points (morning), opens with the fire wrench
    { let vis = !XRAY && ((f >= 853 && f < 960) || (f >= 1080 && f < 1265) || (f >= 1271 && f < 1702)); let x = 0.6, z = 0.6, yaw = -2.6, k;
      if (f < 960) { x = -0.2; z = -1.8; yaw = 0.6; k = [[853, 'write', { expr: 'stern', item: 'paper' }], [F.BOATS, 'facepalm', { expr: 'angry' }]]; }
      else if (f < 1265) { x = BAKERY + 3.0; z = 3.0; yaw = -2.4; k = [[1080, 'run', { expr: 'scared' }], [F.DRIBBLE, 'shock', { expr: 'shock' }]]; }
      else { x = H0[0] - 0.9; z = H0[2] + 1.1; yaw = 2.6; k = [[1271, 'cross', { expr: 'deadpan' }], [F.POINTED - 3, 'pointDown', { expr: 'deadpan' }], [F.FIREF - 6, 'reach', { expr: 'smug', R: [0.55, 0.35, 'fist'] }]]; if (f >= F.FIREF - 6) { x = H0[0] - 0.55; z = H0[2] + 0.5; } }
      if (vis) RUTH.set(T.act(f, k, { seed: 13, blink: blink(13), phase: (f / 30 * 2) % 1 }), { x, z, yaw }); RUTH.root.visible = vis; }
    // the fireman: holds the dribbling hose (night) and the big spray (end)
    { const vis = !XRAY && ((f >= 1150 && f < 1265) || f >= 1690); FIREMAN.root.visible = vis; let x = BAKERY + 2.4, z = -2.2, yaw = -2.6; if (f >= 1690) { x = 6.0; z = -1.6; yaw = -2.0; }
      if (vis) FIREMAN.set(T.act(f, [[0, 'hold', { expr: f >= 1690 ? 'grin' : 'nervous', R: [0.5, 0.2, 'fist'], L: [0.5, 0.25, 'fist'] }], [F.DRIBBLE, 'shrug', { expr: 'pained' }]], { seed: 17, blink: blink(17) }), { x, z, yaw });
      const hp = FIREMAN.hands.R.getWorldPosition(V3(0, 0, 0)); TRUCK.hose.visible = vis; if (vis) { const tg = TRUCK.g.position; const pts = [V3(tg.x + (f >= 1690 ? -1.5 : -1.5), 1.6, 0.6), V3((tg.x + hp.x) / 2, 0.2, (0.6 + hp.z) / 2), hp.clone()]; TRUCK.hose.geometry.dispose(); TRUCK.hose.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.05, 8, false); } }
    // the baker (smoking oven) waves a towel
    { const vis = !XRAY && f >= 1080 && f < 1265; BAKER.root.visible = vis; if (vis) BAKER.set(T.act(f, [[1080, 'panic', { expr: 'scared' }]], { seed: 19, blink: blink(19) }), { x: BAKERY - 1.2, z: -6.6, yaw: 0.2 }); }
    // extras on the sidewalk (night only; in line for splashes)
    K.set.extrasFrame(f, EXTRAS, K.T); EXTRAS.forEach((e) => { e.r.root.visible = !XRAY && !morning; });
    // ---------- x-ray ----------
    { XR.g.visible = XRAY; const grip = sm(F.GRIPS - 4, F.GRIPS + 8, f); XR.jawL.position.x = -0.85 + 0.3 + (1 - grip) * 0.8; XR.jawR.position.x = 0.85 + 0.3 + (1 - grip) * 0.8;
      XR.jawL.rotation.z = f >= F.FACE15 ? -sm(F.FACE15, F.FACE15 + 20, f) * 0.6 : 0; XR.pe.rotation.y = 0; XR.jawR.rotation.z = f >= F.NEVER15 ? -((f - F.NEVER15) * 0.25) : 0; XR.jawR.position.y = 1.6 + (f >= F.NEVER15 ? Math.sin((f - F.NEVER15) * 0.25) * 0.08 : 0); }
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y, p.z], [p.x, p.y + h, p.z]]; };
    const pn = PEANUT.root.position, PEAP = [[pn.x - 1.1, 0.15, pn.z - 0.6], [pn.x + 1.1, 2.0, pn.z + 0.6]];
    const HYDP = [[H0[0] - 0.4, 0.15, H0[2]], [H0[0] + 0.4, 1.2, H0[2]]];
    if (sh(0, 40)) {             // 1. hook: Sal cranks the hydrant and it bursts into a geyser (full, low)
      cam = ofs(K.fit([...P(SAL), ...HYDP, [H0[0], 3.6, H0[2]]], { yaw: lerp(60, 66, u), pitch: 4, fov: 42 * K.push(u, 0.05), margin: 1.12, maxDist: 6 }), shk(F.CRACKED, 0.03));
    } else if (sh(40, 80)) {     // 2. glide out: neighbours splashing, the line, dollars flying (wide crane)
      cam = K.fit([...P(SAL), ...HYDP, [-6, 0, -5], [4, 0, 2], [H0[0], 4, H0[2]]], { yaw: lerp(70, 84, e3(u)), pitch: lerp(10, 18, e3(u)), fov: 46, margin: 1.02, maxDist: 8 });
    } else if (sh(80, 117)) {    // 3. Sal sells the splash (medium on him, money in hand)
      cam = K.fit([...P(SAL), [H0[0] - 1.6, 1.0, H0[2] + 1.5]], { yaw: lerp(110, 100, u), pitch: 6, fov: 40, margin: 1.25, maxDist: 5 });
    } else if (sh(117, 175)) {   // 4. a dollar a splash: Peanut holds the cash box (full on the elephant)
      cam = K.fit([...PEAP, ...P(SAL)], { yaw: lerp(64, 72, u), pitch: 8, fov: 40, margin: 1.15, maxDist: 7 });
    } else if (sh(175, 238)) {   // 5. ...but never gets a splash (medium on Peanut, sad, push)
      cam = K.fit(PEAP, { yaw: lerp(40, 34, u), pitch: 6, fov: 40 * K.push(u, 0.06), margin: 1.2, maxDist: 5 });
    } else if (sh(238, 290)) {   // 6. insert: the old square nut — any wrench fits
      cam = { pos: [H0[0] - 0.45, 1.45, H0[2] + 0.7 - 0.08 * u], look: [H0[0], 1.0, H0[2]], fov: 40 }; dof = { focus: 0.9, cinf: 18 };
    } else if (sh(290, 329)) {   // 7. two twists: whoosh (low, geyser up, shake)
      cam = ofs(K.fit([...HYDP, [H0[0], 4.2, H0[2]], ...P(SAL)], { yaw: lerp(30, 24, u), pitch: -4, fov: 44, margin: 1.1, maxDist: 6 }), shk(F.WHOOSH, 0.04));
    } else if (sh(329, 380)) {   // 8. by August: gold sunglasses (medium close, Sal on his float)
      cam = K.fit([[sp.x, sp.y + 0.6, sp.z], [sp.x, sp.y + 2.0, sp.z]], { yaw: lerp(84, 92, u), pitch: 4, fov: 38, margin: 1.35, maxDist: 4 }); dof = { focus: 2.8, cinf: 10 };
    } else if (sh(380, 430)) {   // 9. a velvet float (full)
      cam = K.fit([...P(SAL), [sp.x - 0.7, 0.2, sp.z], [sp.x + 0.7, 0.8, sp.z]], { yaw: lerp(60, 52, u), pitch: 14, fov: 40, margin: 1.25, maxDist: 5 });
    } else if (sh(430, 488)) {   // 10. plus a hot tub shaped like his face (crane up to the reveal)
      cam = K.fit([[TUB.position.x - 1.1, 0.15, TUB.position.z - 1.1], [TUB.position.x + 1.1, 2.6, TUB.position.z + 1.1], ...PEAP], { yaw: lerp(78, 92, e3(u)), pitch: lerp(10, 22, u), fov: 42, margin: 1.1, maxDist: 7 });
    } else if (sh(488, 565)) {   // 11. "Splash for cash!" — next night, again (MIST, full on Sal + geyser)
      cam = K.fit([...P(SAL), ...HYDP, [H0[0], 4, H0[2]]], { yaw: lerp(116, 104, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 6 });
    } else if (sh(565, 612)) {   // 12. Elm Street got a fountain (wide down the street)
      cam = { pos: [-12, 2.2, 2.4], look: [H0[0], 1.6, H0[2]], fov: 44 }; dof = { focus: 12, cinf: 4 };
    } else if (sh(612, 650)) {   // 13. the bakery got soup (bakery door awash)
      cam = { pos: [BAKERY + 2.4, 1.6, -1.0 - 0.3 * u], look: [BAKERY, 1.0, -7.4], fov: 44 }; dof = { focus: 6.5, cinf: 6 };
    } else if (sh(650, 694)) {   // 14. the library got a waterfall (steps)
      cam = { pos: [LIBRARY - 1.6, 2.6, -1.4 - 0.3 * u], look: [LIBRARY, 0.6, -7.2], fov: 44 }; dof = { focus: 6, cinf: 6 };
    } else if (sh(694, 752)) {   // 15. cousin Benny opens twelve at once (very wide, high)
      cam = { pos: [lerp(-16, -13, u), 5.2, 5.4], look: [8, 0.6, -2], fov: 50 }; dof = { focus: 16, cinf: 3 };
    } else if (sh(752, 800)) {   // 16. it got worse: towels and tickets (full at the stand)
      cam = K.fit([[-3.4, 0.15, -5.6], [-1.4, 2.2, -4.8], ...P(SAL), ...P(BENNY)], { yaw: lerp(70, 78, u), pitch: 8, fov: 42, margin: 1.1, maxDist: 7 });
    } else if (sh(800, 853)) {   // 17. the same puddle sold twice (puddle insert-ish, medium)
      cam = K.fit([...P(SAL), [-1.5, 0.15, -2.0], [-1.5, 0.6, -2.0]], { yaw: lerp(40, 50, u), pitch: 20, fov: 40, margin: 1.25, maxDist: 5 });
    } else if (sh(853, 905)) {   // 18. Fire Chief Ruth writes forty tickets (two-shot)
      cam = K.fit([...P(RUTH), ...P(SAL)], { yaw: lerp(70, 64, u), pitch: 6, fov: 40, margin: 1.2, maxDist: 5 });
    } else if (sh(905, 960)) {   // 19. ...he makes paper boats (low over the flooded street)
      cam = { pos: [0.6 + 0.5 * u, 0.6, 3.4], look: [1.0, 0.25, 0.8], fov: 42 }; dof = { focus: 2.8, cinf: 10 };
    } else if (sh(960, 1015)) {  // 20. "Splash for cash," Sal shrugs (medium)
      cam = K.fit([[sp.x, 0.6, sp.z], [sp.x, 2.1, sp.z]], { yaw: lerp(64, 58, u), pitch: 4, fov: 38, margin: 1.3, maxDist: 4 }); dof = { focus: 2.8, cinf: 10 };
    } else if (sh(1015, 1080)) { // 21. every nut in town is square — he can't lose (glide past hydrants)
      cam = { pos: [lerp(-4, 8, e3(u)), 1.3, -1.2], look: [lerp(-6, 6, e3(u)) + 1.2, 0.9, -4.0], fov: 44 }; dof = { focus: 3.0, cinf: 8 };
    } else if (sh(1080, 1140)) { // 22. the bakery oven smokes (wide at the bakery, the truck rolls in)
      cam = { pos: [BAKERY + 5 - u, 2.4, 3.0], look: [BAKERY, 3.2, -7], fov: 50 }; dof = { focus: 10, cinf: 4 };
    } else if (sh(1140, 1201)) { // 23. the fire hose gives one sad dribble (full on the fireman, punch)
      cam = { pos: [BAKERY - 1.6, 1.7, -0.4 - 0.2 * u], look: [BAKERY + 2.2, 1.1, -2.4], fov: 42 * K.punch(f, F.DRIBBLE, 0.12, 6) }; dof = { focus: 4, cinf: 7 };
    } else if (sh(1201, 1265)) { // 24. twelve open hydrants drained the street (high wide, geysers die)
      cam = { pos: [lerp(12, 9, u), 5.6, 5.4], look: [0, 0.4, -2.5], fov: 52 }; dof = { focus: 13, cinf: 3 };
    } else if (sh(1265, 1367)) { // 25. one quiet morning: a new hydrant on Sal's corner (MIST, slow push)
      cam = K.fit([...HYDP, ...P(SAL), ...P(RUTH)], { yaw: lerp(76, 70, u), pitch: 8, fov: 40 * K.push(u, 0.06), margin: 1.15, maxDist: 6 });
    } else if (sh(1367, 1410)) { // 26. he fits his wrench and pulls (medium)
      cam = K.fit([...P(SAL), ...HYDP], { yaw: lerp(30, 38, u), pitch: 6, fov: 40, margin: 1.25, maxDist: 4.5 });
    } else if (sh(1410, 1443)) { // 27. it spins. and spins. (insert on the nut)
      cam = { pos: [H0[0] - 0.4, 1.5, H0[2] + 0.7 - 0.06 * u], look: [H0[0], 1.05, H0[2]], fov: 40 }; dof = { focus: 0.9, cinf: 18 };
    } else if (sh(1443, 1490)) { // 28. Ruth says nothing. She points. (two-shot, sweat)
      cam = K.fit([...P(RUTH), ...P(SAL), ...HYDP], { yaw: lerp(96, 90, u), pitch: 6, fov: 40, margin: 1.15, maxDist: 5 });
    } else if (sh(1490, 1527)) { // 29. insert: FIVE SIDES (top-down, punch)
      cam = { pos: [H0[0] + 0.12, 1.75, H0[2] + 0.28], look: [H0[0], 1.0, H0[2]], fov: 40 * K.punch(f, F.FIVE, 0.14, 6) }; dof = { focus: 0.8, cinf: 18 };
    } else if (sh(1527, 1590)) { // 30. x-ray: a wrench grips two faces (orbit)
      const g = XR.g.position, a = lerp(-0.2, 0.05, u); cam = { pos: [g.x - 0.6 + Math.sin(a) * 5.0, 1.8, g.z + Math.cos(a) * 5.0], look: [g.x - 0.6, 1.6, g.z], fov: 40 }; dof = { focus: 7.0, cinf: 6 };
    } else if (sh(1590, 1646)) { // 31. five sides never do — it slips (closer on the pentagon)
      const g = XR.g.position; cam = { pos: [g.x + 0.8, 1.75, g.z + lerp(4.8, 4.4, u)], look: [g.x + 0.8, 1.6, g.z], fov: 40 }; dof = { focus: 4.6, cinf: 8 };
    } else if (sh(1646, 1702)) { // 32. only the firefighters' wrench fits (MIST back, full)
      cam = K.fit([...P(RUTH), ...HYDP, ...P(SAL)], { yaw: lerp(70, 78, u), pitch: 6, fov: 40, margin: 1.2, maxDist: 5 });
    } else if (sh(1702, 1794)) { // 33. Peanut finally gets his splash — from the fire truck, with Sal in it (wide)
      cam = { pos: [-3.2 + 0.6 * u, 2.4, 3.0], look: [3.4, 1.1, -4.0], fov: 46 }; dof = { focus: 8, cinf: 4 };
    } else {                     // 34. tag: Peanut showers in the spray, Sal tumbles off his float — ends on the splash impact
      cam = ofs(K.fit([...PEAP, ...P(SAL)], { yaw: lerp(56, 48, u), pitch: 8, fov: 40 * K.punch(f, F.LAND, 0.14, 6), margin: 1.15, maxDist: 6 }), shk(F.LAND, 0.04));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (!XRAY && f >= F.OVEN - 10 && f < F.MORNING) K.steam(f, [BAKERY + 2.6, 11.2, -10.1], { rate: 8, life: 70, size: 1.6, rise: 2.5, dark: 0.75, seed: 8 });
    if (!XRAY && f >= F.OVEN && f < F.MORNING) K.steam(f, [BAKERY, 2.2, -7.4], { rate: 6, life: 50, size: 1.0, rise: 1.4, dark: 0.6, seed: 9, drift: [0.3, 0.6] });
    if (!XRAY && f >= F.DRIBBLE - 4 && f < F.MORNING) { const hp = FIREMAN.hands.R.getWorldPosition(V3(0, 0, 0)); K.sparks(f, F.DRIBBLE - 4, F.DRIBBLE + 40, [hp.x, hp.y, hp.z], { dir: [0, -1, 0], rate: 1, speed: 0.4, size: 0.6 }); }
    if (!XRAY && f >= 1702) { const hp = FIREMAN.hands.R.getWorldPosition(V3(0, 0, 0)); K.steam(f, (g) => [lerp(hp.x, pn.x, ((f - g) % 20) / 20), 2.0, lerp(hp.z, pn.z, ((f - g) % 20) / 20)], { rate: 10, life: 26, size: 0.6, rise: 0.4, color: '#bfe4ff', seed: 12, alpha: 0.5 }); }
    if (f >= F.LAND) K.puff(f, F.LAND, sp.x, sp.z, 8, 0.4, '#dff2ff');
    if (f >= F.PULLED && f < F.POINTED) K.sparks(f, F.PULLED, F.POINTED - 4, [H0[0], 1.1, H0[2]], { dir: [1, 0.4, 0], rate: 2, speed: 2 });
    K.mist(f, 482, 12); K.mist(f, 1259, 14); K.mist(f, 1521, 12); K.mist(f, 1640, 12);
    // ---------- graphics ----------
    K.badge(f, F.DOLLAR, '$1 A SPLASH', { sx: 0.42, sy: 0.2 }, { icon: 'coin', f1: 238 });
    K.badge(f, F.SQUARE, 'SQUARE NUT · ANY WRENCH', { sx: 0.42, sy: 0.18 }, { icon: 'check', f1: 329 });
    K.badge(f, F.TWELVE, '12 HYDRANTS OPEN', { sx: 0.42, sy: 0.18 }, { icon: 'drop', f1: 752 });
    K.badge(f, F.FORTY, '40 TICKETS', { sx: 0.42, sy: 0.2 }, { icon: 'warn', f1: 960 });
    K.badge(f, F.DRIBBLE, 'NO WATER LEFT!', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'x', f1: 1265 });
    K.badge(f, F.FIVE, '5 SIDES', { sx: 0.42, sy: 0.18 }, { style: 'stamp', icon: 'x', f1: 1527 });
    K.badge(f, F.FACE15, 'FACES MATCH = GRIP', { sx: 0.42, sy: 0.18 }, { icon: 'check', f1: 1646 });
    K.badge(f, F.NEVER15, 'NO MATCH = SLIP', { sx: 0.42, sy: 0.24 }, { icon: 'x', f1: 1646 });
    K.emote(f, F.NEVER, 'sweat', () => [pn.x, pn.y + 2.3, pn.z], { dur: 30 });
    K.emote(f, F.FACE, 'heart', SAL, { dur: 26 });
    K.emote(f, F.BOATS, 'anger', RUTH, { dur: 28 });
    K.emote(f, F.SPUN, 'qbang', SAL, { dur: 28 });
    K.emote(f, F.SPLASH17, 'heart', () => [pn.x, pn.y + 2.4, pn.z], { dur: 34 });
    K.emote(f, F.LAND + 1, 'stars', SAL, { dur: 30 });
    // ---------- light: hot summer night under street lamps, cool x-ray, warm quiet morning ----------
    let Lt;
    if (XRAY) Lt = K.light('interior', { az: 110, el: 55, hemi: 0.3, sunI: 0.4, sun: '#9ab8ff', exposure: 0.95, sat: 0.55, bloom: 0.6, vig: 0.4, ink: 0.4, cardTint: '#e0e8ff', fog: '#0a1428', fogNear: 6, fogFar: 16 });
    else if (morning) Lt = K.light('morning', { az: 140, el: 22, exposure: 1.05, ink: 0.5, shadowExt: 30 });
    else Lt = K.light('night', { az: 160, el: 38, hemi: 1.6, sunI: 1.8, sun: '#b8c4ff', exposure: 2.9, sat: 0.82, bloom: 0.7, con: 0.42, vig: 0.36, ink: 0.55, cardTint: '#fff0e0', fog: '#141a2a', fogNear: 35, fogFar: 120 });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
