// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Traffic Lights Lost Their Hats at Sunset" — invented story, engine 4: Fish Out of Water (SCRIPTS.md §000).
// Bolt, a brand-new robot handyman ("Make Main Street shinier"), unscrews the little hats off forty traffic lights and wears
// one ("Shiny means safe!"); Gus the pigeon, who lived in the red light's hat, now lives on Bolt. The bare lights glow like
// candy — until the sun sinks right behind them: red, yellow and green glow at once; half the drivers stop, half go, one bus
// does both; Bolt flashes his own eyes in the crossing and a tuba player drives around him twice. A low sun shines into the
// glass like a flashlight into a mirror; a little hat keeps it out. Hats back on by moonrise ("Shady means safe"); Gus moves
// back in for one breadcrumb.
// Real why: signal visors shade the lenses so a low sun can't make unlit lamps look lit (sun phantom) and aim the light.
import { TOTAL, LINES, wf } from './lighthats_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let LMX, THREE, F = {}, BOLT, TUBA, GUS, LIGHTS = [], CARS = [], BUS, TCAR, LADDER, HAT, SUN, MOON, EYES = [], XR = {}, CARD, CRUMB, EXTRAS;
const HERO = [3.2, 3.6];   // the hero light's corner (x, z): faces -x (toward traffic coming along +x... see build)
const H0 = 2.3;            // housing bottom height

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { TOOK: W(0, 'took'), HAT0: W(0, 'hat'), WORE: W(0, 'wore'), RUSH: W(1, 'rush'), TEN: W(1, 'ten'), SUNSET: W(1, 'sunset'), ELEVEN: W(1, 'eleven'),
      CARD: W(2, 'card'), SHINIER: W(2, 'shinier'), SHINY: W(3, 'shiny'), POLISHED: W(3, 'polished'), FORTY: W(3, 'forty'), GUS: W(4, 'gus'), LIVED: W(4, 'lived'), NOW: W(4, 'now'), BOLT4: W(4, 'bolt'),
      FIRST: W(5, 'first'), CANDY: W(5, 'candy'), HONKED: W(5, 'honked'), SANK: W(6, 'low'), BEHIND: W(6, 'lights'), RED: W(7, 'red'), ONCE: W(7, 'once'),
      STOPPED: W(8, 'stopped'), WENT: W(8, 'went'), BUS: W(8, 'bus'), BOTH: W(8, 'both'), FIX: W(9, 'fix'), CROSSING: W(9, 'crossing'), FLASHED: W(9, 'flashed'), EYES: W(9, 'eyes'),
      TUBA: W(10, 'tuba'), AROUND: W(10, 'around'), TWICE: W(10, 'twice'), HOW: W(11, 'how'), DARK: W(11, 'dark'), LOW: W(12, 'low'), GLASS: W(12, 'glass'), FLASH: W(12, 'flashlight'), MIRROR: W(12, 'mirror'),
      HATB: W(13, 'hat'), OUT: W(13, 'out'), REAL: W(13, 'real'), SCREWED: W(14, 'screwed'), MOON: W(14, 'moon'), SHADY: W(15, 'shady'), MOVED: W(16, 'moved'), RENT: W(16, 'rent'), CRUMB: W(16, 'breadcrumb') };
    F.PH0 = F.SANK + 6; F.PH1 = F.SCREWED + 20; F.XR0 = 958; F.XR1 = 1154;
    // ================= Main Street crossroads at sunset: two streets, shops, lamps, trees, extras =================
    const G = K.group();
    S.street({ len: 90, width: 7, sidewalk: 4, x0: 0, crossings: [-5.2, 5.2] }, G);
    { const g2 = K.group(G); S.street({ len: 70, width: 7, sidewalk: 0.01, x0: 0, crossings: [] }, g2); g2.rotation.y = Math.PI / 2; g2.position.y = 0.002; }
    const shops = [['BAKERY', '#e8c88a', -12, -1], ['BARBER', '#a8c0d0', 12, -1], ['TOYS', '#e8b07a', -12, 1], ['DINER', '#d88a6a', 12, 1], ['BOOKS', '#c8a8d8', -22, -1], ['FLOWERS', '#b8c8a0', 22, -1], ['HATS', '#c8b8a0', -22, 1], ['BANK', '#e8d8b8', 22, 1]];
    shops.forEach(([s2, c, x, side], k) => { const b = S.building({ w: 8.6, d: 7, floors: 2 + (k % 2), color: c, gable: ['step', 'flat', 'bell', 'pitched'][k % 4], shop: s2, shutters: '#2a4a6a', flowers: true, awning: [['#c0392b', '#2a6a3a', '#2a62c8', '#f08a24'][k % 4], '#f4efe4'], seed: k + 31 }, G); b.position.set(x, 0.15, side * 7.5); b.rotation.y = side > 0 ? Math.PI : 0;
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd890').multiplyScalar(0.95) })); gl.position.set(x, 1.4, side * 7.56); gl.rotation.y = side > 0 ? Math.PI : 0; G.add(gl); });
    // the town clock on the corner (rush hour)
    { const c = K.group(G); c.position.set(-6.2, 0.15, -5.4); K.cyl(0.08, 0.1, 3.0, K.paint('#2a4a3a', { metal: 0.5 }), 0, 0, 0, c, 12); const face = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.12, 32), K.paint('#f4efe4')); face.rotation.x = Math.PI / 2; face.position.set(0, 3.3, 0); c.add(face);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.05, 8, 32), K.gold()); rim.position.set(0, 3.3, 0.02); c.add(rim); const t = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.18), S.textMat('4:50', { bg: '#f4efe4', fg: '#2a1a12', w: 160, h: 48, border: false })); t.position.set(0, 3.3, 0.07); c.add(t); }
    for (const [x, z] of [[-16, -4.1], [16, -4.1], [-16, 4.1], [16, 4.1], [-30, -4.1], [30, 4.1]]) { const l = S.streetLamp(G, true); l.position?.set?.(x, 0.15, z); }
    for (const [x, z] of [[-9, -5.6], [-28, 5.6], [28, -5.6]]) { const t = S.tree({ h: 4.2, seed: x + 70, colors: ['#4a7a2a', '#5a8a30', '#3a6a28'] }, G); t.position.set(x, 0.15, z); }
    { const b = S.bin(G); b.position?.set?.(-7, 0.15, 4.6); const p = S.planter(G); p.position?.set?.(7.6, 0.15, -4.6); const bn = S.bench(G); bn.position?.set?.(-14, 0.15, -4.7); const p2 = S.planter(G); p2.position?.set?.(-7.6, 0.15, -4.6); }
    { const sg = S.board('MAIN ST|SLOW DOWN', 1.1, 0.6, { frame: '#1f7a3a', bg: '#1f7a3a', fg: '#ffffff' }, G); sg.position.set(-5.0, -0.4, 4.6); }
    N.scatter({ x0: -45, x1: 45, z0: -40, z1: 40, h: (x, z) => (Math.abs(z) > 3.5 && Math.abs(x) > 3.5 ? 0.15 : 0.01), kinds: { leaf: 1600, pebble: 1000, twig: 160 }, avoid: [[-45, 45, -3.4, 3.4], [-3.4, 3.4, -40, 40]], seed: 9 });
    const TER = N.terrain({ w: 200, d: 200, hills: 1.6, colors: ['#4a6a34', '#5a7a3a', '#6a6a3a'], keep: [[-46, 46, -12, 12], [-12, 12, -46, 46]], seed: 61 });
    N.scatter({ x0: -90, x1: 90, z0: -90, z1: 90, h: TER.h, kinds: { grass: 14000, grass2: 6000, flower: 600, pebble: 600, twig: 200 }, avoid: [[-47, 47, -13, 13], [-13, 13, -47, 47]], clump: true, seed: 62 });
    N.mountains({ radius: 110, count: 12, h: 20, arc: [Math.PI * 0.6, Math.PI * 1.4], seed: 3 });
    S.bake(G);
    // ================= the traffic light (hero prop): glossy yellow housing, black backplate, three lenses, three little hats =================
    const lensM = (c) => ({ off: new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiplyScalar(0.25), roughness: 0.15, metalness: 0.1 }),
      on: new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.6) }), ghost: new THREE.MeshBasicMaterial({ color: new THREE.Color(c).lerp(new THREE.Color('#fff4d0'), 0.35).multiplyScalar(1.05) }) });
    const LM = { r: lensM('#ff3a2a'), y: lensM('#ffb020'), g: lensM('#2aff6a') }; LMX = LM;
    const makeLight = (x, z, yaw, s = 1) => { const g = K.group(sc); g.position.set(x, 0.15, z); g.rotation.y = yaw; g.scale.setScalar(s);
      K.cyl(0.07, 0.09, H0 + 1.4, K.paint('#2a4a3a', { metal: 0.5, rough: 0.35 }), 0, 0, 0, g, 12); K.cyl(0.16, 0.2, 0.2, K.paint('#2a4a3a', { metal: 0.5 }), 0, 0, 0, g, 14);
      const hous = K.group(g); hous.position.set(0, H0, 0.15);
      K.rbox(0.62, 1.55, 0.06, 0.05, K.paint('#1a1a1a', { rough: 0.5 }), 0, 0.75, -0.2, hous); K.rbox(0.46, 1.4, 0.36, 0.06, K.paint('#f2c230', { rough: 0.2 }), 0, 0.75, 0, hous);
      const lenses = {}, hats = K.group(hous);
      [['r', 1.2], ['y', 0.75], ['g', 0.3]].forEach(([k, y]) => { const l = K.sphere(0.15, LM[k].off, 0, y, 0.17, hous, 1, 1, 0.45); lenses[k] = l; const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 8, 24), K.paint('#1a1a1a')); ring.position.set(0, y, 0.19); hous.add(ring);
        const v = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.34, 20, 1, true, -Math.PI / 2, Math.PI), K.paint('#1a1a1a', { rough: 0.5, side: THREE.DoubleSide })); v.material.side = THREE.DoubleSide; v.rotation.x = Math.PI / 2; v.position.set(0, y + 0.0, 0.35); hats.add(v); });
      for (let k = 0; k < 6; k++) K.sphere(0.018, K.chrome(), (k % 2 ? 0.2 : -0.2), 0.2 + Math.floor(k / 2) * 0.55, 0.18, hous);
      g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return { g, lenses, hats, hous }; };
    // hero light on the near corner facing traffic coming down Main Street (+x direction drivers look toward -x... we face it toward +x)
    LIGHTS.push(makeLight(HERO[0], HERO[1], Math.PI / 2, 1.0));
    LIGHTS.push(makeLight(-3.2, -3.6, -Math.PI / 2, 1.0)); LIGHTS.push(makeLight(-3.2, 3.6, Math.PI, 1.0)); LIGHTS.push(makeLight(3.2, -3.6, 0, 1.0));
    for (let k = 0; k < 4; k++) LIGHTS.push(makeLight(-26 + k * 17 + (k > 1 ? 18 : 0), k % 2 ? 3.6 : -3.6, Math.PI / 2, 0.9));
    // the ladder Bolt stands on
    LADDER = K.group(sc); { const wd = K.paint('#c0392b', { rough: 0.4 }); for (const z of [-0.25, 0.25]) { const r = K.rbox(0.06, 1.6, 0.06, 0.02, wd, 0, 0.8, z, LADDER); r.rotation.x = 0; } for (let k = 0; k < 5; k++) K.rbox(0.06, 0.04, 0.5, 0.01, K.paint('#d8d4cc'), 0, 0.2 + k * 0.32, 0, LADDER); }
    LADDER.position.set(HERO[0] + 0.75, 0.15, HERO[1] + 0.0);
    // Bolt's own hat (one visor on his head) + glowing eyes + job card
    HAT = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.34, 20, 1, true, -Math.PI / 2, Math.PI), K.paint('#1a1a1a', { rough: 0.5 })); HAT.material.side = THREE.DoubleSide; sc.add(HAT);
    for (let k = 0; k < 2; k++) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), new THREE.MeshBasicMaterial({ color: '#ff3a2a' })); e.userData.ndSkip = true; sc.add(e); EYES.push(e); }
    CARD = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.34), S.textMat('JOB #1|MAKE MAIN ST|SHINIER', { bg: '#fdf6e4', fg: '#1f3a6a', w: 300, h: 200 })); sc.add(CARD);
    CRUMB = K.sphere(0.05, K.mat('dirt', '#d8a050', { detail: 0.05 }), 0, 0, 0, sc, 1.3, 0.8, 1);
    // the sun (sinks right behind the lights, seen down Main Street toward +x) + moon
    SUN = new THREE.Mesh(new THREE.CircleGeometry(6, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb050').multiplyScalar(1.6), fog: false })); SUN.userData.ndSkip = true; SUN.rotation.y = -Math.PI / 2; sc.add(SUN);
    MOON = new THREE.Mesh(new THREE.CircleGeometry(3, 32), new THREE.MeshBasicMaterial({ color: '#fff3c8', fog: false })); MOON.userData.ndSkip = true; MOON.rotation.y = Math.PI / 2; MOON.position.set(-120, 20, 10); sc.add(MOON);
    // traffic: cars along Main Street (lane z = +1.75 heading -x, lane z = -1.75 heading +x), cross traffic, the bus, the tuba car
    const cc = ['#2a6a9a', '#e8e8ec', '#3a7a4a', '#7a4a9a', '#c0392b', '#2a9ab8'];
    for (let k = 0; k < 6; k++) { const c = S.car({ kind: k === 3 ? 'van' : 'hatch', color: cc[k], seed: k + 11 }); CARS.push(c); }
    BUS = K.group(sc); { const y = K.paint('#f2c230', { rough: 0.25 }); K.rbox(9.0, 2.4, 2.4, 0.3, y, 0, 1.55, 0, BUS); for (let k = 0; k < 7; k++) for (const z of [-1.21, 1.21]) K.rbox(0.9, 0.7, 0.04, 0.05, K.paint('#1f2a36', { rough: 0.05, metal: 0.4 }), -3.6 + k * 1.15, 2.05, z, BUS);
      K.rbox(0.06, 1.0, 2.0, 0.05, K.paint('#1f2a36', { rough: 0.05, metal: 0.4 }), 4.52, 2.0, 0, BUS); K.rbox(9.1, 0.12, 2.45, 0.04, K.paint('#1a1a1a'), 0, 0.9, 0, BUS);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.34), S.textMat('LINE 9', { bg: '#1a1a1a', fg: '#ffb020', w: 320, h: 68, border: false })); sg.position.set(4.56, 2.72, 0); sg.rotation.y = Math.PI / 2; BUS.add(sg);
      const sd = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.4), S.textMat('MAPLE CORNERS TRANSIT', { bg: '#f2c230', fg: '#2a1a12', w: 720, h: 80, border: false })); sd.position.set(0, 1.25, 1.23); BUS.add(sd);
      BUS.wheels = []; for (const x of [-3.0, 3.0]) for (const z of [-1.15, 1.15]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.16, 10, 24), K.paint('#1a1a1a', { rough: 0.6 })); w.position.set(x, 0.5, z); BUS.add(w); BUS.wheels.push(w); }
      BUS.traverse((o) => { if (o.isMesh) o.castShadow = true; }); }
    TCAR = S.car({ kind: 'hatch', color: '#e8742a', seed: 31 });
    // x-ray: a big ghost signal head with sun rays bouncing back out of the lenses
    XR.g = K.group(sc); XR.box = K.holoBox(0.6, 1.6, 0.5, 0, 0.75, 0, XR.g); XR.hat = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.5, 20, 1, true, -Math.PI / 2, Math.PI), K.holo ? K.holo('#7ae8ff') : K.paint('#7ae8ff')); XR.hat.material.side = THREE.DoubleSide; XR.hat.rotation.x = Math.PI / 2; XR.hat.position.set(0, 1.2, 0.4); XR.g.add(XR.hat);
    XR.lens = []; [['#ff3a2a', 1.2], ['#ffb020', 0.75], ['#2aff6a', 0.3]].forEach(([c, y]) => { XR.lens.push(K.sphere(0.15, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(0.4) }), 0, y, 0.18, XR.g, 1, 1, 0.45)); });
    XR.rayIn = K.trace([[0.0, 2.6, 2.6], [0.0, 1.95, 1.4], [0, 1.2, 0.22]], { parent: XR.g, color: '#ffd84a', r: 0.025 });
    XR.rayOut = K.trace([[0, 1.2, 0.22], [0.0, 1.0, 1.4], [0.0, 0.8, 2.8]], { parent: XR.g, color: '#ff8a4a', r: 0.025 });
    XR.rayBlk = K.trace([[0.0, 2.6, 2.6], [0.0, 1.95, 1.4], [0, 1.45, 0.6]], { parent: XR.g, color: '#ffd84a', r: 0.025 });
    XR.g.position.set(-6, 0, 30);
    // lamps (max 4): shop window pools + a warm lamp at the hero corner
    K.lamp(HERO[0] + 1.2, 3.6, HERO[1] + 1.2, { color: '#ffc070', intensity: 10, distance: 10, glowS: 0.6 });
    K.lamp(-12, 3.2, 4.3, { color: '#ffd090', intensity: 8, distance: 10, glowS: 0.5 });
    K.lamp(12, 3.2, -4.3, { color: '#ffd090', intensity: 8, distance: 10, glowS: 0.5 });
    // ================= cast =================
    BOLT = K.stick({ jacket: '#a8b0b8', pants: '#7a8088', hat: 'hardhat', hatColor: '#f08a24', belt: '#3a3a40', pockets: true, glasses: '#2a9ab8', gloves: '#e8e8ec', vest: '#f2c230', badge: true }, { key: 'bolt' });
    TUBA = K.stick({ jacket: '#c0392b', pants: '#1a1a1a', hat: 'cap', cap: '#c0392b', moustache: '#3a2418', bowtie: '#f2c230' }, { key: 'tuba' });
    GUS = K.animal('pigeon', { name: 'gus', scale: 1.2 });
    EXTRAS = S.extras(6, { x0: -30, len: 60, z: -5.4, spread: 0.6, seed: 41 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const phantom = f >= F.PH0 && f < F.PH1;
    const night = f >= F.MOON - 10;
    // ---------- the lights: cycle green/red; at sunset (no hats) all three glow; hats come back one by one at the end ----------
    LIGHTS.forEach((L, k) => { const cyc = Math.floor((f + k * 40) / 90) % 3, st = ['g', 'y', 'r'][cyc === 1 ? 1 : cyc === 0 ? 0 : 2];
      const hatsOn = f < F.TOOK - 8 ? true : f >= F.SCREWED + k * 3 - 6; L.hats.visible = hatsOn && !(k === 0 && f >= F.TOOK - 8 && f < F.SCREWED);
      if (k === 0 && f >= F.TOOK - 8 && f < F.TOOK + 4) { L.hats.visible = true; L.hats.children[0].position.y = 1.2 + sm(F.TOOK - 8, F.TOOK + 4, f) * 0.3; L.hats.children[0].position.z = 0.35 + sm(F.TOOK - 8, F.TOOK + 4, f) * 0.5; L.hats.children.forEach((h, j) => { if (j) h.visible = false; }); }
      else { L.hats.children.forEach((h, j) => { h.visible = true; h.position.y = [1.2, 0.75, 0.3][j]; h.position.z = 0.35; }); }
      for (const c of ['r', 'y', 'g']) L.lenses[c].material = phantom && !L.hats.visible ? (c === st ? LMX[c].on : LMX[c].ghost) : (c === st ? LMX[c].on : LMX[c].off); });
    // ---------- sun + moon ----------
    { const u = sm(F.SANK - 40, F.BEHIND + 10, f), set = sm(F.SCREWED - 30, F.MOON, f); SUN.position.set(110, lerp(22, 3.5, u) - set * 10, 3.6); SUN.visible = !night || f < F.MOON + 10; MOON.visible = night; MOON.position.y = lerp(8, 20, sm(F.MOON - 10, TOTAL, f)); }
    // ---------- traffic ----------
    const jam = f >= F.STOPPED - 10 && f < F.SCREWED;
    CARS.forEach((c, k) => { const lane = k % 2 ? 1.75 : -1.75, dir = k % 2 ? -1 : 1; let x;
      if (!jam) x = (((k * 17 + f * 0.12 * (k % 3 + 2)) % 80) + 80) % 80 - 40; else x = dir > 0 ? -6 - k * 2.6 + (k % 4 === 0 ? sm(F.WENT - 6, F.WENT + 30, f) * 9 : 0) : 6 + k * 2.6 - (k % 4 === 1 ? sm(F.WENT - 6, F.WENT + 30, f) * 9 : 0);
      if (dir < 0) x = -x; c.g.position.set(x, 0, lane); c.g.rotation.y = dir > 0 ? 0 : Math.PI; c.wheels?.forEach((w) => { w.rotation.z = -x * 2.5; }); });
    { let x = -20 + f * 0.04, rock = 0; if (jam) { x = -9.5 + 1.2 * Math.sin((f - F.STOPPED) * 0.25) * sm(F.BUS - 6, F.BUS + 6, f) + sm(F.WENT - 6, F.WENT + 30, f) * 1.5; rock = 0.05 * Math.sin((f - F.BUS) * 0.5) * sm(F.BUS - 6, F.BUS + 6, f); } BUS.position.set(x, 0.0, -1.75); BUS.rotation.z = rock; BUS.visible = f >= F.STOPPED - 10; BUS.wheels.forEach((w) => { w.rotation.z = -x * 2; }); }
    { const on = f >= F.TUBA - 10 && f < 935; TCAR.g.visible = on; const a = (f - F.TUBA + 10) * 0.11; const c = BOLT.root.position; TCAR.g.position.set(c.x + Math.cos(a) * 3.2, 0, c.z + Math.sin(a) * 2.6); TCAR.g.rotation.y = -a - Math.PI / 2; TCAR.wheels?.forEach((w) => { w.rotation.z = -a * 8; }); }
    // ---------- Bolt ----------
    let bx = HERO[0] + 0.75, bz = HERO[1] + 0.15, by = 0.15 + 1.45, byaw = -0.6, bk;
    const top = f < 50 || (f >= F.SCREWED - 4 && f < 1244);
    if (f < 97) bk = [[0, 'reach', { expr: 'grin', R: [0.3, 0.9, 'open'], L: [0.4, 0.3, 'open'] }], [F.TOOK, 'reach', { expr: 'proud', R: [0.5, 0.6, 'open'] }], [F.WORE - 4, 'hips', { expr: 'smug' }]];
    else if (f < 178) { bx = -4.6; bz = -4.8; by = 0.15; byaw = 0.6; bk = [[97, 'point', { expr: 'neutral', look: [0.6, 0.4] }], [F.TEN, 'idle', { expr: 'smile' }], [F.SUNSET, 'think', { expr: 'confused' }]]; }
    else if (f < 275) { bx = -4.0; bz = 4.6; by = 0.15; byaw = 0.4; bk = [[178, 'read', { expr: 'neutral', item: 'paper' }], [F.SHINIER - 3, 'read', { expr: 'excited', item: 'paper' }]]; }
    else if (f < 369) { bx = -3.2 + 0.7; bz = 3.6 + 0.6; by = 0.15; byaw = Math.PI + 0.5; bk = [[275, 'cheer', { expr: 'laugh', talk: true }], [F.POLISHED - 3, 'reach', { expr: 'grin', R: [0.6, 0.35, 'open'], scribble: 1 }]]; }
    else if (f < 473) { bx = HERO[0] + 1.2; bz = HERO[1] + 1.2; by = 0.15; byaw = -0.8; bk = [[369, 'idle', { expr: 'neutral' }], [F.NOW - 2, 'shock', { expr: 'shock' }], [F.BOLT4 + 6, 'shrug', { expr: 'deadpan' }]]; }
    else if (f < 769) { bx = 5.6; bz = 5.0; by = 0.15; byaw = -0.9; bk = [[473, 'wave', { expr: 'grin' }], [F.SANK, 'idle', { expr: 'neutral' }], [F.ONCE - 3, 'shock', { expr: 'shock' }], [F.STOPPED, 'panic', { expr: 'scared' }], [F.BOTH - 2, 'facepalm', { expr: 'pained' }]]; }
    else if (f < 1158) { bx = 0.6; bz = 0.0; by = 0.15; byaw = Math.PI / 2; bk = [[769, 'stop', { expr: 'stern' }], [F.FLASHED - 3, 'stop', { expr: 'yell' }], [F.TUBA, 'shock', { expr: 'dazed' }], [F.TWICE, 'shrug', { expr: 'dazed' }], [F.HOW, 'think', { expr: 'confused' }], [F.LOW, 'idle', { expr: 'neutral' }], [F.HATB, 'idea', { expr: 'excited' }]]; }
    else if (f < 1244) { bk = [[1158, 'reach', { expr: 'grin', R: [0.3, 0.9, 'open'] }], [F.MOON, 'cheer', { expr: 'proud' }]]; }
    else { bx = HERO[0] + 1.5; bz = HERO[1] + 1.4; by = 0.15; byaw = -0.7; bk = [[1244, 'hips', { expr: 'proud', talk: true }], [F.MOVED, 'point', { expr: 'smile', look: [0.3, 0.5] }], [F.RENT, 'reach', { expr: 'grin', R: [0.5, 0.4, 'open'] }], [F.CRUMB, 'celebrate', { expr: 'laugh' }]]; }
    if (top) by = 0.15 + 1.32;
    BOLT.set(T.act(f, bk, { seed: 3, blink: blink(3) }), { x: bx, z: bz, y: by, yaw: byaw });
    LADDER.visible = top;
    const hp = BOLT.head.getWorldPosition(new THREE.Vector3());
    HAT.visible = f >= F.WORE - 4 && f < F.SCREWED; HAT.position.set(hp.x, hp.y + 0.42, hp.z); HAT.rotation.set(-0.3, byaw, 0);
    if (f >= F.TOOK - 2 && f < F.WORE - 4) { HAT.visible = true; HAT.position.set(hp.x + 0.35 * Math.sin(byaw) + 0.2, hp.y + 0.3, hp.z + 0.35 * Math.cos(byaw)); HAT.rotation.set(Math.PI / 2, byaw, 0); }
    EYES.forEach((e, k) => { const on = f >= F.FLASHED - 2 && f < 853; e.visible = on; const fw = [Math.sin(byaw), 0, Math.cos(byaw)], sd = [Math.cos(byaw), 0, -Math.sin(byaw)], o = (k ? 1 : -1) * 0.08;
      e.position.set(hp.x + fw[0] * 0.27 + sd[0] * o, hp.y + 0.03, hp.z + fw[2] * 0.27 + sd[2] * o); e.material.color.set(Math.floor(f / 8) % 2 ? '#ff3a2a' : '#2aff6a'); e.scale.setScalar(1.6); });
    CARD.visible = f >= 178 && f < 275; { const fw = [Math.sin(byaw), Math.cos(byaw)]; CARD.position.set(bx + fw[0] * 0.42, 1.45, bz + fw[1] * 0.42); CARD.rotation.y = byaw; }
    // ---------- Gus the pigeon ----------
    { let x, z, y, yaw = byaw, mode = 'stand', expr = 'neutral', flap = false;
      const L0 = LIGHTS[0].g.position;
      if (f < F.TOOK) { x = L0.x + 0.6; z = L0.z; y = H0 + 1.75; mode = 'sleep'; yaw = Math.PI / 2; }
      else if (f < 369) { x = hp.x; z = hp.z; y = hp.y + 0.62 + (f < F.WORE + 6 ? (1 - sm(F.TOOK, F.WORE + 6, f)) * 0.8 : 0); flap = f < F.WORE + 6; mode = flap ? 'jump' : 'stand'; expr = 'angry'; }
      else if (f < F.MOVED - 4) { x = hp.x; z = hp.z; y = hp.y + (HAT.visible ? 0.62 : 0.42); expr = f < F.NOW ? 'sad' : 'angry'; mode = f >= F.FLASHED && f < 853 ? 'jump' : 'stand'; flap = mode === 'jump'; if (f >= F.TUBA && f < 935) expr = 'shock'; }
      else { const u = sm(F.MOVED - 4, F.MOVED + 20, f); x = lerp(hp.x, L0.x + 0.6, u); z = lerp(hp.z, L0.z, u); y = lerp(hp.y + 0.42, H0 + 0.15 + 1.75, u) + Math.sin(Math.PI * u) * 0.6; flap = u < 1; mode = flap ? 'jump' : 'sit'; expr = 'happy'; yaw = Math.PI / 2; }
      GUS.set(f, { mode, x, z, y, yaw, expr, flap }); }
    CRUMB.visible = f >= F.RENT - 4; { const L0 = LIGHTS[0].g.position, u = e3((f - F.RENT) / 12); CRUMB.position.set(lerp(hp.x + 0.3, L0.x + 0.7, u), lerp(hp.y, H0 + 0.15 + 1.75, u) + Math.sin(Math.PI * u) * 0.5, lerp(hp.z + 0.3, L0.z + 0.1, u)); }
    // ---------- tuba player ----------
    { const p = TCAR.g.position; TUBA.set(T.act(f, [[0, 'sit', { expr: 'deadpan', item: 'cup' }]], { seed: 9, blink: blink(9) }), { x: p.x, z: p.z, y: 0.35, yaw: TCAR.g.rotation.y + Math.PI / 2, seat: 0.55 }); TUBA.root.visible = f >= F.TUBA - 10 && f < 935; }
    K.set.extrasFrame(f, EXTRAS, K.T);
    // ---------- x-ray ----------
    const xr = f >= F.XR0 && f < F.XR1; XR.g.visible = xr;
    XR.hat.visible = f >= F.HATB - 4; XR.lens.forEach((l, k) => { l.material.color.set(k === 0 || (f < F.HATB - 4 && f >= F.MIRROR - 6) ? ['#ff3a2a', '#ffb020', '#2aff6a'][k] : ['#401010', '#402a08', '#0a3a1a'][k]); if (f >= F.HATB - 4 && k > 0) l.material.color.set(['#ff3a2a', '#402a08', '#0a3a1a'][k]); });
    XR.rayIn.show(xr && f < F.HATB - 4 ? sm(F.LOW, F.GLASS + 6, f) : 0); XR.rayOut.show(xr && f < F.HATB - 4 ? sm(F.FLASH, F.MIRROR + 4, f) : 0); XR.rayBlk.show(xr && f >= F.HATB - 4 ? sm(F.HATB - 4, F.HATB + 10, f) : 0);
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (fs, amp = 0.04) => { let d = [0, 0]; for (const q of fs) { const v = K.shake(f, q, amp, 7); d = [d[0] + v[0], d[1] + v[1]]; } return [d[0], d[1], 0]; };
    const bp = BOLT.root.position, B2 = (p, h = 1.95) => [[p.x, p.y, p.z], [p.x, p.y + h, p.z]], L0 = LIGHTS[0].g.position;
    const LT = [[L0.x, 0.15, L0.z], [L0.x, H0 + 1.8, L0.z]];
    if (sh(0, 50)) {            // 1. hook: Bolt on the ladder pulling the hat off; Gus flaps up (full, slow push)
      cam = K.fit([...LT, ...B2(bp), [bp.x, 0.15, bp.z]], { yaw: lerp(30, 38, u), pitch: 6, fov: 40 * K.push(u, 0.06), margin: 1.02, maxDist: 5 });
    } else if (sh(50, 97)) {    // 2. he wears it — glide out to the bare lights down the street (pull back)
      cam = K.fit([...LT, ...B2(bp), [LIGHTS[4].g.position.x, 3.6, LIGHTS[4].g.position.z]], { yaw: lerp(30, 44, e3(u)), pitch: lerp(6, 12, e3(u)), fov: 44, margin: 1.05, maxDist: 12 });
    } else if (sh(97, 178)) {   // 3. rush hour in ten minutes: the town clock, the low sun (wide)
      cam = K.fit([...B2(bp), [-6.2, 3.8, -5.4], [-6.2, 0, -5.4], [3, 0, 2]], { yaw: lerp(20, 30, u), pitch: 8, fov: 44, margin: 1.08, maxDist: 10 });
    } else if (sh(178, 230)) {  // 4. his job card (full on Bolt reading)
      cam = K.fit([...B2(bp), [CARD.position.x, 1.6, CARD.position.z]], { yaw: lerp(70, 62, u), pitch: 6, fov: 38, margin: 1.35, maxDist: 6 });
    } else if (sh(230, 275)) {  // 5. insert: MAKE MAIN ST SHINIER
      const c = CARD.position; cam = { pos: [c.x + Math.sin(CARD.rotation.y) * 0.9, c.y + 0.05, c.z + Math.cos(CARD.rotation.y) * 0.9 - 0.05 * u], look: [c.x, c.y, c.z], fov: 40 }; dof = { focus: 0.9, cinf: 18 };
    } else if (sh(275, 369)) {  // 6. "Shiny means safe!" polishing bare lights (full, glide)
      cam = K.fit([...B2(bp), [LIGHTS[2].g.position.x, 3.9, LIGHTS[2].g.position.z], [LIGHTS[2].g.position.x, 0.15, LIGHTS[2].g.position.z]], { yaw: lerp(110, 96, u), pitch: 8, fov: 40, margin: 1.15, maxDist: 7 });
    } else if (sh(369, 420)) {  // 7. Gus's old home: the empty spot on the light (low, looking up)
      cam = { pos: [L0.x + 2.4, H0 + 1.3, L0.z + 0.9 - 0.15 * u], look: [L0.x, H0 + 1.5, L0.z], fov: 40 }; dof = { focus: 2.6, cinf: 10 };
    } else if (sh(420, 473)) {  // 8. now he lives on Bolt (close reaction, pigeon on the head)
      cam = { pos: [hp.x + Math.sin(byaw) * 2.0, hp.y + 0.15, hp.z + Math.cos(byaw) * 2.0 - 0.1 * u], look: [hp.x, hp.y + 0.15, hp.z], fov: 40 }; dof = { focus: 2.0, cinf: 12 };
    } else if (sh(473, 526)) {  // 9. lights glow like candy, cars honk thank you (wide crossroads, crane)
      cam = K.fit([[-8, 0, -4], [8, 0, 4], ...LT, ...B2(bp)], { yaw: lerp(40, 52, u), pitch: lerp(22, 16, u), fov: 46, margin: 1.04, maxDist: 16 });
    } else if (sh(526, 579)) {  // 10. tracking a car past the glowing lights
      cam = K.fit([[-6, 0, -1.75], [6, 1.6, 1.75], ...LT], { yaw: lerp(-16, -6, u), pitch: 8, fov: 42, margin: 1.06, maxDist: 12 });
    } else if (sh(579, 626)) {  // 11. the sun sinks right behind the lights (driver's view down the street, long lens)
      cam = { pos: [L0.x - 3.2, H0 + 0.9, L0.z + 1.4], look: [60, 6 - 3 * u, 3.4], fov: 40 }; dof = { focus: 30, cinf: 3 };
    } else if (sh(626, 673)) {  // 12. red, yellow and green glow at once (close on the hero light, punch)
      cam = ofs({ pos: [L0.x + 3.0, H0 + 1.0, L0.z + 0.6], look: [L0.x, H0 + 0.9, L0.z], fov: 40 * K.punch(f, F.ONCE, 0.14, 6) }, shk([F.ONCE], 0.03)); dof = { focus: 3, cinf: 10 };
    } else if (sh(673, 769)) {  // 13. half stop, half go, the bus does both (high wide on the jam)
      cam = K.fit([[-16, 0, -3], [14, 0, 3], [BUS.position.x, 3, -1.75], ...B2(bp)], { yaw: lerp(62, 74, u), pitch: lerp(26, 20, u), fov: 46, margin: 1.03, maxDist: 20 });
    } else if (sh(769, 853)) {  // 14. Bolt in the crossing flashing his eyes (full, push)
      cam = K.fit([...B2(bp), [bp.x - 1.2, 0, bp.z], [bp.x + 1.2, 0, bp.z]], { yaw: lerp(30, 20, u), pitch: 6, fov: 38 * K.push(u, 0.08), margin: 1.25, maxDist: 6 });
    } else if (sh(853, 920)) {  // 15. the tuba player drives around him twice (high, orbiting)
      cam = K.fit([[bp.x - 3.6, 0, bp.z - 3], [bp.x + 3.6, 0, bp.z + 3], ...B2(bp)], { yaw: lerp(40, 70, u), pitch: lerp(36, 30, u), fov: 44, margin: 1.05, maxDist: 12 });
    } else if (sh(920, 958)) {  // 16. "So how does a dark light glow?" (close on Bolt + Gus)
      cam = { pos: [hp.x + Math.sin(byaw) * 1.9, hp.y + 0.1, hp.z + Math.cos(byaw) * 1.9 + 0.1 * u], look: [hp.x, hp.y + 0.1, hp.z], fov: 40 }; dof = { focus: 1.9, cinf: 12 };
    } else if (sh(958, 1079)) { // 17. x-ray: the sunbeam goes in and bounces back out (orbit)
      const g = XR.g.position, a = lerp(-0.9, -0.5, u); cam = { pos: [g.x + Math.sin(a) * 4.6, 1.5, g.z + Math.cos(a) * 4.6], look: [g.x, 1.15, g.z + 0.6], fov: 40 }; dof = { focus: 4.6, cinf: 8 };
    } else if (sh(1079, 1158)) {// 18. a little hat keeps the sun out — only the real lamp shines (closer)
      const g = XR.g.position, a = lerp(-0.6, -0.8, u); cam = { pos: [g.x + Math.sin(a) * 3.6, 1.4, g.z + Math.cos(a) * 3.6], look: [g.x, 1.1, g.z + 0.5], fov: 40 }; dof = { focus: 3.6, cinf: 9 };
    } else if (sh(1158, 1244)) {// 19. screwing forty hats back on as the moon comes up (wide, crane)
      cam = K.fit([...LT, ...B2(bp)], { yaw: lerp(22, 34, e3(u)), pitch: lerp(8, 14, u), fov: 44, margin: 1.06, maxDist: 7 });
    } else if (sh(1244, 1288)) {// 20. "Shady means safe" (full on Bolt with the light)
      cam = K.fit([...B2(bp), ...LT], { yaw: lerp(56, 64, u), pitch: 6, fov: 40, margin: 1.15, maxDist: 7 });
    } else {                    // 21. Gus moves back into his hat, breadcrumb rent — ends on the crumb landing
      cam = ofs(K.fit([[L0.x, H0 + 1.2, L0.z], [L0.x + 0.6, H0 + 2.3, L0.z], ...B2(bp)], { yaw: lerp(40, 50, u), pitch: 6, fov: 40 * K.punch(f, TOTAL - 6, 0.12, 6), margin: 1.12, maxDist: 6 }), shk([TOTAL - 6], 0.03));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (f >= F.POLISHED && f < 369) K.sparks(f, F.POLISHED, 360, [LIGHTS[2].g.position.x, H0 + 1.2, LIGHTS[2].g.position.z], { dir: [0, 1, 0], rate: 3, speed: 0.4 });
    if (f >= F.SCREWED && f < 1240) K.sparks(f, F.SCREWED, 1236, [L0.x, H0 + 1.4, L0.z + 0.3], { dir: [0, 1, 0], rate: 4, speed: 0.5 });
    if (f >= TOTAL - 6) K.puff(f, TOTAL - 6, L0.x + 0.6, L0.z, 5, 0.2, '#f4efe4');
    K.leaves(f, cam.look, { count: 24 });
    K.mist(f, 952, 12); K.mist(f, 1152, 12);
    // ---------- graphics ----------
    K.badge(f, F.TEN, 'RUSH HOUR: 10 MIN', { sx: 0.42, sy: 0.18 }, { icon: 'clock', f1: 178 });
    K.badge(f, F.ELEVEN, 'SUNSET: 11 MIN', { sx: 0.42, sy: 0.24 }, { icon: 'clock', f1: 178 });
    K.badge(f, F.FORTY, '40 LIGHTS · 0 HATS', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: 369 });
    K.badge(f, F.ONCE, 'ALL 3 ON?!', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'warn', f1: 673 });
    K.badge(f, F.MIRROR, 'SUN IN = GLOW OUT', { sx: 0.42, sy: 0.18 }, { icon: 'warn', f1: 1079 });
    K.badge(f, F.OUT, 'HAT = SHADE', { sx: 0.42, sy: 0.18 }, { style: 'stamp', icon: 'check', f1: 1158 });
    K.emote(f, F.TOOK + 4, 'anger', () => [GUS.root.position.x, GUS.root.position.y + 0.5, GUS.root.position.z], { dur: 26 });
    K.emote(f, F.ONCE + 2, 'qbang', BOLT, { dur: 26 });
    K.emote(f, F.TWICE, 'stars', BOLT, { dur: 30 });
    K.emote(f, F.HATB, 'bulb', BOLT, { dur: 28 });
    K.emote(f, F.CRUMB - 4, 'heart', () => [GUS.root.position.x, GUS.root.position.y + 0.5, GUS.root.position.z], { dur: 30 });
    // ---------- light: golden afternoon -> sunset behind the lights -> blue x-ray -> moonlit night ----------
    const sunset = sm(F.SANK - 40, F.BEHIND + 10, f), xb = sm(F.XR0 - 6, F.XR0 + 4, f) * (1 - sm(F.XR1 - 6, F.XR1 + 2, f));
    let L;
    if (night && !xr) L = K.light('night', { az: 250, el: 34, hemi: 1.2, sunI: 1.5, sun: '#a8b8ff', exposure: 2.4, sat: 0.8, bloom: 0.7, con: 0.42, vig: 0.36, ink: 0.55, cardTint: '#fff0e0', fog: '#141a26', fogNear: 30, fogFar: 110 });
    else L = K.light('golden', { az: lerp(150, 175, sunset), el: lerp(30, 8, sunset), exposure: lerp(lerp(1.1, 0.95, sunset), 0.75, xb), sat: lerp(0.88, 0.6, xb), ink: 0.5, shadowExt: 30, sun: xb > 0.5 ? '#9ab8ff' : sunset > 0.5 ? '#ff9a50' : '#ffd6a0', skyHor: sunset > 0.5 ? '#ff9a6a' : '#ffe0b0', ...(sunset > 0.5 ? { skyTop: '#5a6aa8' } : {}) });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
