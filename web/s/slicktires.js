// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "He Shaved His Race Tires With a Cheese Grater" — invented story, engine 1: The Upgrade (SCRIPTS.md §000). 64 s TikTok.
// Vince Velvet ("Smooth is fast!") grates every groove off his tires for the Thunder Bowl (first prize: a solid-gold steering
// wheel). It works at first — he corners like a cat on carpet, wins qualifying by six seconds, kisses his tires, shaves his
// bicycle and his grandma's shopping cart. Race day: rain. He taps the brakes, nothing happens; the car surfs like a hockey puck,
// straight through the pit lane and a car wash, skips across the parking lot like a stone into the mud pond. Every groove is a
// tiny drain; with none, the tire floats like a surfboard. Old Maud's grooved minivan wins; Truffle the pig belly-flops in.
import { TOTAL, LINES, wf } from './slicktires_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const R = 30, OC = [0, -30];                              // the oval: a ring of radius 30 around (0, -30)
const ring = (t) => [R * Math.sin(t), OC[1] + R * Math.cos(t)];
const T1 = -0.3, P1 = ring(T1), D1 = [Math.cos(T1), -Math.sin(T1)];   // where the car leaves the track in the rain, and its straight line
const along = (d) => [P1[0] + D1[0] * d, P1[1] + D1[1] * d];
const YAW1 = Math.atan2(-D1[1], D1[0]);
const POND = along(56.5), WASH = along(24), GAR = [-6, 9.5];
let THREE, F = {}, TER, MUD, VINCE, MAUD, TRUF, CREW = [], CAR = {}, VAN, RIVALS = [], CART, BIKE, SPARES = [], TROPHY, GRATER, XR = {}, BRUSH = [], FLAG, CROWD, CURLS = [];

function buildRacer(K, S) {
  const THREE = K.THREE, g = K.group(), body = K.paint('#2a62c8', { rough: 0.15 }), wht = K.paint('#f4efe4', { rough: 0.2 }), gd = K.gold(), ch = K.chrome(), dk = K.paint('#1a1a1e', { rough: 0.5 });
  K.rbox(3.6, 0.4, 1.3, 0.15, body, 0, 0.45, 0, g); const nose = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.2, 4), body); nose.rotation.z = -Math.PI / 2; nose.rotation.x = Math.PI / 4; nose.scale.set(1, 1, 0.5); nose.position.set(2.3, 0.4, 0); g.add(nose);
  K.rbox(3.6, 0.06, 0.35, 0.02, wht, 0, 0.66, 0, g); K.rbox(0.9, 0.08, 2.2, 0.03, body, 2.55, 0.25, 0, g);
  K.rbox(0.8, 0.35, 1.0, 0.15, body, -0.2, 0.75, 0, g); K.rbox(0.5, 0.12, 0.7, 0.05, dk, -0.2, 0.92, 0, g);
  for (const z of [-0.95, 0.95]) K.rbox(0.5, 0.6, 0.05, 0.02, body, -1.75, 0.9, z, g); K.rbox(0.6, 0.06, 2.0, 0.02, wht, -1.75, 1.2, 0, g); K.rbox(0.62, 0.02, 2.02, 0.01, gd, -1.75, 1.23, 0, g);
  for (const z of [-0.66, 0.66]) { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.32), S.textMat('88', { bg: '#f4efe4', fg: '#2a62c8', w: 140, h: 64, border: false })); n.position.set(0.6, 0.45, z * 1.01); if (z < 0) n.rotation.y = Math.PI; g.add(n); }
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.18), S.textMat('VELVET', { bg: '#2a62c8', fg: '#f2c230', w: 200, h: 40, border: false })); sp.position.set(-1.75, 1.0, 1.0); g.add(sp);
  K.rbox(0.2, 0.06, 0.3, 0.02, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2a1a').multiplyScalar(1.0) }), -1.85, 0.5, 0, g);
  const brake = K.rbox(0.05, 0.12, 0.6, 0.02, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2a1a').multiplyScalar(2.5) }), -1.81, 0.55, 0, g);
  const wheels = [], grooves = [];
  for (const x of [1.35, -1.25]) for (const z of [-0.85, 0.85]) { const w = K.group(g); w.position.set(x, 0.38, z); const t = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.42, 28), K.paint('#1c1c20', { rough: 0.55 })); t.rotation.x = Math.PI / 2; w.add(t);
    const r = K.cyl(0.24, 0.24, 0.44, gd, 0, -0.22, 0, w, 18); r.rotation.x = Math.PI / 2; r.position.set(0, 0, 0);
    for (let k = 0; k < 3; k++) { const gr = new THREE.Mesh(new THREE.TorusGeometry(0.385, 0.018, 6, 30), K.paint('#3a3a42', { rough: 0.9 })); gr.position.z = -0.14 + k * 0.14; w.add(gr); grooves.push(gr); }
    wheels.push(w); }
  g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  return { g, wheels, grooves, brake };
}

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { SHAVED: W(0, 'shaved'), GROOVE: W(0, 'groove'), CHEESE: W(0, 'cheese'), THUNDER: W(1, 'thunder'), TOMORROW: W(1, 'tomorrow'), PRIZE: W(1, 'first'), GOLD: W(1, 'solid'), TRUFFLE: W(2, 'truffle'), MUD: W(2, 'mud'),
      SMOOTH: W(3, 'smooth'), GRIN: W(3, 'grinned'), POLISH: W(3, 'polishing'), BOWLING: W(3, 'bowling'), WORKS: W(4, 'works'), GRIPS: W(4, 'grips'), CORNERS: W(4, 'corners'), CAT: W(4, 'cat'),
      WINS: W(5, 'wins'), SIX: W(5, 'six'), KISSES: W(5, 'kisses'), SPARE: W(6, 'spare'), BICYCLE: W(6, 'bicycle'), CART: W(6, 'shopping'), RACEDAY: W(7, 'race'), CLOUDS: W(7, 'clouds'), MOOD: W(7, 'mood'),
      LAP: W(8, 'lap'), RAIN: W(8, 'rain'), TAPS: W(8, 'taps'), NOTHING: W(8, 'nothing'), SURFS: W(9, 'surfs'), HOCKEY: W(9, 'hockey'), STEERS: W(10, 'steers'), STRAIGHT: W(10, 'straight'), PIT: W(10, 'pit'), WASH: W(10, 'wash'),
      WORSE: W(11, 'worse'), SKIPS: W(11, 'skips'), STONE: W(11, 'stone'), WHY: W(12, 'why'), EVERY: W(13, 'every'), DRAIN: W(13, 'drain'), SIDEWAYS: W(13, 'sideways'), NOG: W(14, 'no'), FLOATS: W(14, 'floats'), SURF: W(14, 'surfboard'),
      MAUD: W(15, 'maud'), PUTTERS: W(15, 'putters'), MWINS: W(15, 'wins'), GOLDEN: W(15, 'golden'), GURGLES: W(16, 'gurgles'), SINKING: W(16, 'sinking'), FLOPS: W(17, 'belly'), FINALLY: W(17, 'finally'), BATH: W(17, 'bath') };
    // ================= the Thunder Bowl: oval track, infield, grandstand, pit garages, car wash, parking lot, mud pond =================
    TER = N.terrain({ w: 200, d: 200, hills: 2.4, colors: ['#5f8a3a', '#4f7a32', '#7a6a44'], keep: [[-40, 60, -70, 26]], seed: 21 });
    N.mountains({ radius: 110, count: 10, h: 30, arc: [Math.PI * 0.8, Math.PI * 2.2], seed: 2 });
    const G = K.group();
    { const ringG = new THREE.RingGeometry(R - 4.5, R + 4.5, 120, 1); ringG.rotateX(-Math.PI / 2); const m = new THREE.Mesh(ringG, K.mat('rock', '#3e3e44', { detail: 1.2, amt: 0.15 })); m.position.set(0, 0.03, OC[1]); m.receiveShadow = true; G.add(m);
      for (const r of [R - 4.6, R + 4.6]) { const c = new THREE.Mesh(new THREE.TorusGeometry(r, 0.12, 6, 160), K.paint('#f4efe4')); c.rotation.x = Math.PI / 2; c.position.set(0, 0.06, OC[1]); G.add(c); }
      for (let k = 0; k < 64; k++) { const a = k / 64 * Math.PI * 2, x = (R + 4.8) * Math.sin(a), z = OC[1] + (R + 4.8) * Math.cos(a); K.rbox(0.8, 0.25, 0.3, 0.05, K.paint(k % 2 ? '#c0392b' : '#f4efe4'), x, 0.12, z, G).rotation.y = a; }
      for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2; const d = K.rbox(1.6, 0.01, 0.12, 0.01, K.paint('#f4efe4'), R * Math.sin(a), 0.04, OC[1] + R * Math.cos(a), G); d.rotation.y = a + Math.PI / 2 + Math.PI / 2; }
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.2), S.textMat('▚▚▚▚▚▚▚▚▚▚▚▚', { bg: '#f4efe4', fg: '#1a1a1a', w: 512, h: 64, border: false })); fl.rotation.x = -Math.PI / 2; fl.rotation.z = Math.PI / 2; fl.position.set(R * Math.sin(0.5), 0.045, OC[1] + R * Math.cos(0.5)); fl.rotation.z = Math.PI / 2 - 0.5; G.add(fl); }
    { const gs = K.group(G); gs.position.set(0, 0, -72); for (let r = 0; r < 6; r++) K.rbox(40, 0.4, 1.2, 0.05, K.paint(['#c0392b', '#f4efe4'][r % 2]), 0, 0.5 + r * 0.8, r * -1.2, gs); K.rbox(42, 0.3, 9, 0.05, K.paint('#2a3a5a'), 0, 6.5, -3, gs);
      const b = new THREE.Mesh(new THREE.PlaneGeometry(16, 2.2), S.textMat('THUNDER BOWL 500', { bg: '#1a2a4a', fg: '#ffd870', w: 1024, h: 140 })); b.position.set(0, 8.2, 1.5); gs.add(b); }
    { const bb = S.board('THUNDER BOWL|TOMORROW!', 6, 2.4, { frame: '#c0392b', bg: '#1a2a4a', fg: '#ffd870' }); bb.position.set(-6, 0, -18); }
    // pit garages (three bays) — Vince's is the middle one, a lamp-lit workshop
    { const PG = K.group(G); PG.position.set(GAR[0], 0, GAR[1]); const wl = K.mat('plaster', '#e8dcc0'), tr = K.paint('#2a62c8');
      for (let k = -1; k <= 1; k++) { const x = k * 6; K.slab(x - 3, x - 2.8, 0, 4, -2.5, 3, wl, PG); K.slab(x + 2.8, x + 3, 0, 4, -2.5, 3, wl, PG); K.slab(x - 3, x + 3, 0, 4, 2.8, 3, wl, PG); K.slab(x - 3, x + 3, 4, 4.3, -2.5, 3, tr, PG); K.slab(x - 3, x + 3, -0.02, 0.01, -2.5, 3, K.mat('rock', '#6a6660'), PG, false);
        const s = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.6), S.textMat(['ROCKET', 'VELVET RACING 88', 'MAUD MOTORS'][k + 1], { bg: '#1a2a4a', fg: '#ffd870', w: 600, h: 80 })); s.position.set(x, 3.7, -2.52); s.rotation.y = Math.PI; PG.add(s); }
      // the tool wall, posters, a workbench, a tire rack, a calendar
      for (let k = 0; k < 9; k++) K.rbox(0.08, 0.5, 0.06, 0.02, K.chrome(), -2 + k * 0.4, 2.4 + (k % 3) * 0.1, 2.75, PG);
      K.rbox(4.0, 1.2, 0.05, 0.02, K.paint('#c8a070'), 0, 2.4, 2.78, PG);
      const po = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.6), S.textMat('SMOOTH|IS|FAST!', { bg: '#f2c230', fg: '#2a62c8', w: 200, h: 270 })); po.position.set(2.79, 2.2, 1.0); po.rotation.y = -Math.PI / 2; PG.add(po);
      const ca = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.0), S.textMat('RACE|DAY|SUN', { bg: '#fdf6e4', fg: '#c0392b', w: 160, h: 200 })); ca.position.set(-2.79, 2.0, 0.5); ca.rotation.y = Math.PI / 2; PG.add(ca);
      K.rbox(2.2, 0.1, 0.8, 0.03, K.mat('wood', '#8a5a34'), -1.6, 0.9, 2.2, PG); for (const x of [-2.5, -0.7]) K.rbox(0.08, 0.9, 0.7, 0.02, K.paint('#3a3a42'), x, 0.45, 2.2, PG);
      K.rbox(0.5, 0.5, 0.4, 0.05, K.paint('#c0392b', { rough: 0.3 }), -2.0, 1.2, 2.2, PG); K.cyl(0.08, 0.08, 0.3, K.paint('#2a6a3a'), -1.2, 0.95, 2.3, PG, 10); K.cyl(0.1, 0.1, 0.2, K.paint('#f4efe4'), -0.9, 0.95, 2.1, PG, 10);
      K.rbox(0.9, 0.12, 0.9, 0.04, K.toon({ color: '#e8b04a', kind: 'fabric' }), 2.0, 0.06, 2.0, PG);   // Truffle's cushion
      for (const xx of [-12, 12]) { const r = buildRacer(K, S); r.g.position.set(GAR[0] + xx, 0, GAR[1]); r.g.rotation.y = Math.PI / 2; RIVALS.push(r); } }
    K.lamp(GAR[0], 3.6, GAR[1] + 0.5, { color: '#ffc880', intensity: 14, distance: 10, glowS: 0.6 });
    K.lamp(GAR[0] + 1.5, 1.3, GAR[1] + 2.2, { color: '#ffb060', intensity: 5, distance: 5, glowS: 0.4 });
    // the car wash (brushes on the car's straight line) + sign
    { const C = K.group(G); C.position.set(WASH[0], 0, WASH[1]); C.rotation.y = YAW1; const wm = K.paint('#3aa8c8', { rough: 0.3 }); for (const z of [-2.2, 2.2]) K.rbox(6, 3.2, 0.3, 0.05, wm, 0, 1.6, z, C); K.rbox(6.4, 0.3, 4.8, 0.06, wm, 0, 3.3, 0, C);
      const s = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.8), S.textMat('SUPER SUDS CAR WASH', { bg: '#f4efe4', fg: '#2a8ac8', w: 700, h: 120 })); s.position.set(0, 3.9, 2.45); C.add(s); const s2 = s.clone(); s2.position.z = -2.45; s2.rotation.y = Math.PI; C.add(s2); }
    for (let k = 0; k < 4; k++) { const b = K.group(sc); const d = (k - 1.5) * 1.4; const p = along(24 + d); b.position.set(p[0] + (k % 2 ? 1 : -1) * Math.sin(YAW1) * 1.2, 0, p[1] + (k % 2 ? 1 : -1) * Math.cos(YAW1) * 1.2); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 2.8, 16), K.toon({ color: ['#e8342a', '#2a8ad0'][k % 2], kind: 'fabric', amt: 0.6, bump: 0.02 })); c.position.y = 1.5; b.add(c); BRUSH.push(b); }
    // parking lot + parked cars, the mud pond with reeds
    { const pl = along(40); const lot = K.slab(-9, 9, 0, 0.04, -6, 6, K.mat('rock', '#5a5a60', { detail: 1 }), G, false); lot.position.set(pl[0], 0.02, pl[1]); lot.rotation.y = YAW1; for (let k = 0; k < 6; k++) for (const s2 of [-1, 1]) { const c = S.car({ kind: k % 3 === 2 ? 'van' : 'hatch', color: ['#c0392b', '#e8e8ec', '#3a7a4a', '#f2c230', '#7a4a9a', '#d88a3a'][k], seed: k + 30 }, G); c.g.position.set(pl[0] - 7 + k * 2.6 + s2 * 0.0, 0, pl[1] + s2 * 4.6 + k * 0.4); c.g.rotation.y = Math.PI / 2; } }
    { const mg = new THREE.CircleGeometry(5.6, 48); mg.rotateX(-Math.PI / 2); const P = mg.attributes.position; for (let i = 0; i < P.count; i++) P.setY(i, 0.03 * Math.sin(P.getX(i) * 3) * Math.cos(P.getZ(i) * 2.5)); mg.computeVertexNormals(); const mm = new THREE.Mesh(mg, K.toon({ color: '#5a3a22', kind: 'dirt', amt: 0.3, roughness: 0.35 })); mm.scale.set(1.15, 1, 0.8); mm.position.set(POND[0], 0.06, POND[1]); mm.receiveShadow = true; sc.add(mm); MUD = { update() {} };
      for (let k = 0; k < 18; k++) { const a = hash(k) * 6.28, r = hash(k + 1) * 4.5; K.sphere(0.06 + hash(k + 2) * 0.08, K.paint('#6a4a2a', { rough: 0.2 }), POND[0] + Math.cos(a) * r * 1.1, 0.08, POND[1] + Math.sin(a) * r * 0.75, sc, 1, 0.5, 1); } }
    S.bake(G);
    N.scatter({ x0: -50, x1: 70, z0: -70, z1: 28, h: (x, z) => TER.h(x, z), kinds: { grass: 9000, grass2: 5000, flower: 300, pebble: 900, stone: 70, twig: 150 }, avoid: [[-36, 36, -66, 6], [-12, 0, 6, 13], [10, 50, 0, 22]], clump: true, seed: 6 });
    N.scatter({ x0: POND[0] - 7, x1: POND[0] + 7, z0: POND[1] - 5.5, z1: POND[1] + 5.5, h: () => 0.08, kinds: { reed: 260, cattail: 80 }, avoid: [[POND[0] - 5.6, POND[0] + 5.6, POND[1] - 4.2, POND[1] + 4.2]], seed: 7 });
    for (let i = 0; i < 24; i++) { const a = hash(i) * 6.28, r = 55 + hash(i + 1) * 20; const x = Math.cos(a) * r + 10, z = Math.sin(a) * r - 20; const t = S.tree({ h: 4 + hash(i + 2) * 3, seed: i + 3 }); t.position.set(x, TER.h(x, z), z); }
    // podium with the solid-gold steering wheel; a checkered flag on a pole
    { const pd = K.group(sc); pd.position.set(6, 0, -9); for (const [x, h] of [[-1.1, 0.6], [0, 1.0], [1.1, 0.4]]) K.rbox(1.0, h, 1.0, 0.05, K.paint('#f4efe4'), x, h / 2, 0, pd); TROPHY = K.group(sc); { const gd = K.gold({ rough: 0.15 }); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.05, 12, 36), gd); TROPHY.add(rim); for (let k = 0; k < 3; k++) { const s = K.rbox(0.7, 0.05, 0.05, 0.02, gd, 0, 0, 0, TROPHY); s.rotation.z = k * Math.PI / 3; } K.sphere(0.08, gd, 0, 0, 0, TROPHY); } }
    FLAG = K.group(sc); { K.cyl(0.04, 0.04, 2.0, K.paint('#2a2a2a'), 0, 0, 0, FLAG, 8); const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6, 8, 4), S.textMat('▚▚▚|▚▚▚', { bg: '#f4efe4', fg: '#1a1a1a', w: 120, h: 80, border: false })); fl.material.side = THREE.DoubleSide; fl.position.set(0.45, 1.75, 0); FLAG.add(fl); FLAG.cloth = fl; }
    // hero props: the racer (Vince), Maud's minivan (with grooved tires), the grater, the spare tires, bicycle, shopping cart
    CAR = buildRacer(K, S);
    { VAN = S.car({ kind: 'van', color: '#8ad0b8', plate: 'MAUD 1', seed: 9 }); for (const w of VAN.wheels) for (let k = 0; k < 3; k++) { const gr = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.012, 6, 30), K.paint('#5a5a62', { rough: 0.9 })); gr.position.z = -0.06 + k * 0.06; w.add(gr); } }
    GRATER = K.group(sc); { const ch = K.chrome(); for (const s of [-1, 1]) { const p = K.rbox(0.02, 0.4, 0.18, 0.005, ch, s * 0.08, 0.2, 0, GRATER); p.rotation.z = -s * 0.12; } for (const s of [-1, 1]) { const p = K.rbox(0.18, 0.4, 0.02, 0.005, ch, 0, 0.2, s * 0.08, GRATER); p.rotation.x = s * 0.12; } K.rbox(0.12, 0.06, 0.06, 0.02, K.paint('#1a1a1e'), 0, 0.45, 0, GRATER); for (let k = 0; k < 14; k++) K.sphere(0.012, K.paint('#1a1a1a'), 0.1, 0.05 + (k % 7) * 0.05, -0.05 + Math.floor(k / 7) * 0.1, GRATER); }
    for (let k = 0; k < 30; k++) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.01, 6, 10, 4), K.paint('#1c1c20')); sc.add(c); CURLS.push(c); }
    for (let k = 0; k < 4; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.15, 12, 26), K.paint('#1c1c20', { rough: 0.2 })); t.rotation.x = Math.PI / 2; t.position.set(GAR[0] + 2.2, 0.16 + k * 0.3, GAR[1] + 1.2); t.castShadow = true; sc.add(t); SPARES.push(t); }
    BIKE = S.bike({ color: '#c0392b' }); BIKE.g ? BIKE.g.position.set(GAR[0] - 2.2, 0, GAR[1] + 0.6) : BIKE.position?.set?.(GAR[0] - 2.2, 0, GAR[1] + 0.6);
    CART = K.group(sc); { const ch = K.chrome(); for (const [w, h, d, x, y, z] of [[0.9, 0.02, 0.6, 0, 0.5, 0], [0.02, 0.5, 0.6, -0.45, 0.75, 0], [0.02, 0.5, 0.6, 0.45, 0.75, 0], [0.9, 0.5, 0.02, 0, 0.75, -0.3], [0.9, 0.5, 0.02, 0, 0.75, 0.3]]) K.rbox(w, h, d, 0.005, ch, x, y, z, CART);
      for (let k = 0; k < 8; k++) K.rbox(0.01, 0.5, 0.6, 0.002, ch, -0.4 + k * 0.11, 0.75, 0, CART); K.rbox(0.04, 0.04, 0.7, 0.01, K.paint('#c0392b'), -0.55, 1.05, 0, CART); for (const [x, z] of [[-0.35, -0.25], [0.35, -0.25], [-0.35, 0.25], [0.35, 0.25]]) { K.cyl(0.01, 0.01, 0.4, ch, x, 0.1, z, CART, 6); K.sphere(0.06, K.paint('#1c1c20', { rough: 0.15 }), x, 0.07, z, CART); }
      for (let k = 0; k < 4; k++) K.rbox(0.18, 0.2, 0.15, 0.03, K.paint(['#f2c230', '#2a8ad0', '#c0392b', '#3a9a5a'][k]), -0.25 + k * 0.17, 0.62, 0.05 * (k % 2), CART); }
    // x-ray: a big ghost tire on a film of water, groove channels, water arrows
    XR.g = K.group(sc); XR.g.position.set(-10, 0, -24); { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.2, 32), K.holo('#36e2ff')); t.rotation.x = Math.PI / 2; t.position.y = 0.95; XR.g.add(t); XR.tire = t;
      XR.grooves = [0, 1, 2].map((k) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.91, 0.04, 6, 32), K.holo('#5aff7a')); r.position.set(0, 0.95, -0.4 + k * 0.4); XR.g.add(r); return r; });
      XR.film = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.06, 2.0), K.holo('#4ab8ff')); XR.film.position.y = 0.03; XR.g.add(XR.film);
      XR.arrows = [-1, 1].map((s) => K.trace([[0, 0.12, 0], [0, 0.15, s * 0.6], [0, 0.12, s * 1.6]], { color: '#5aff7a', r: 0.04, parent: XR.g })); }
    // ================= cast =================
    VINCE = K.stick({ jacket: '#2a62c8', pants: '#2a62c8', hat: 'helmet', hatColor: '#f4efe4', moustache: '#3a2418', scarf: '#f2c230', belt: '#f2c230', gloves: '#1a1a1e', boots: '#1a1a1e', glasses: '#c8a030' }, { key: 'vince' });
    MAUD = K.stick({ jacket: '#c86a9a', dress: '#7a4a9a', hairStyle: 'bun', hair: '#d8d4d0', glasses: true, scarf: '#f2c230', collar: '#ffffff', pockets: true }, { key: 'maud' });
    TRUF = K.animal('pig', { name: 'truffle', scale: 1.15 });
    for (let k = 0; k < 2; k++) CREW.push(K.stick({ jacket: ['#f2c230', '#2a62c8'][k], pants: '#2a2a30', hat: 'cap', cap: ['#2a62c8', '#f2c230'][k], hairStyle: 'short', hair: '#3a2a1e', belt: '#3a2418', pockets: true, gloves: '#1a1a1e' }, { key: 'crew' + k }));
    CROWD = S.extras(8, { x0: -14, len: 28, z: -66, spread: 2, seed: 12, stillShare: 1 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    MUD.update(f);
    const raceDay = f >= F.RACEDAY - 8, rain = f >= F.RAIN - 6;
    // ---------- Vince's car ----------
    let cp = { x: 0, z: 0, yaw: 0 }, spin = 0, lift = 0, car = 'garage';
    if (f < F.WORKS - 6) { cp = { x: GAR[0], z: GAR[1] - 0.2, yaw: Math.PI / 2 }; }
    else if (f < 690) { const t = 0.9 + (f - F.WORKS + 6) * 0.012; const [x, z] = ring(t); cp = { x, z, yaw: -t }; car = 'track'; if (f >= F.WINS - 4) { const [x2, z2] = ring(0.42 + (f - F.WINS) * 0.004); cp = { x: x2, z: z2, yaw: -(0.42 + (f - F.WINS) * 0.004) }; } }
    else if (f < F.RACEDAY - 8) { cp = { x: GAR[0], z: GAR[1] - 0.2, yaw: Math.PI / 2 }; }
    else if (f < F.TAPS) { const t = lerp(-1.4, T1 - 0.05, sm(F.RACEDAY - 8, F.TAPS, f)); const [x, z] = ring(t); cp = { x, z, yaw: -t }; car = 'track'; }
    else { const KF = [[F.TAPS, 0], [F.STEERS, 6], [F.PIT + 4, 12], [F.WASH, 24], [F.STONE - 30, 42], [F.STONE + 4, 56.5]]; let d = 56.5; for (let i = 0; i + 1 < KF.length; i++) if (f < KF[i + 1][0]) { d = lerp(KF[i][1], KF[i + 1][1], clamp((f - KF[i][0]) / (KF[i + 1][0] - KF[i][0]), 0, 1)); break; } const dd = Math.min(d, 56.5); const [x, z] = along(dd); cp = { x, z, yaw: YAW1 }; car = 'surf'; spin = f >= F.SURFS && f < F.STEERS ? (f - F.SURFS) * 0.05 : f >= F.STEERS ? (F.STEERS - F.SURFS) * 0.05 : 0;
      if (f >= F.SKIPS - 6 && dd < 56.5) lift = Math.abs(Math.sin((dd - 30) * 0.35)) * 0.9 * clamp((56.5 - dd) / 20, 0, 1); }
    const sink = sm(F.GURGLES - 20, F.FLOPS, f) * 0.45;
    const inPond = f >= F.STONE + 4;
    CAR.g.position.set(cp.x, (inPond ? -0.25 - sink : 0) + lift, cp.z); CAR.g.rotation.set(0, cp.yaw + spin, 0);
    CAR.wheels.forEach((w) => { w.rotation.z = car === 'garage' ? 0 : -f * 0.6; });
    CAR.grooves.forEach((g) => { g.visible = f < F.GROOVE + 30; });
    CAR.brake.visible = f >= F.TAPS && f < F.NOTHING + 20;
    // ---------- Vince ----------
    const seated = car !== 'garage';
    if (seated) { const s = new THREE.Vector3(-0.2, 0.55, 0).applyEuler(CAR.g.rotation).add(CAR.g.position); const A = T.act(f, [[0, 'sit', { expr: 'grin' }], [F.CAT, 'sit', { expr: 'gloat' }], [F.RACEDAY, 'sit', { expr: 'smug' }], [F.TAPS - 2, 'sit', { expr: 'nervous', sweat: true }], [F.NOTHING, 'sit', { expr: 'shock' }], [F.SURFS, 'sit', { expr: 'scared', sweat: true }], [F.STEERS, 'point', { expr: 'scared', sweat: true }], [F.STRAIGHT, 'panic', { expr: 'scared', sweat: true }], [F.WORSE, 'sit', { expr: 'dazed' }], [F.GURGLES - 3, 'sit', { expr: 'grin', talk: true }], [F.FLOPS, 'sit', { expr: 'shock' }]], { seed: 3, blink: blink(3) }); A.opts.mode = 'sit'; VINCE.set(A, { x: s.x, z: s.z, y: s.y - 0.45, yaw: cp.yaw + spin + Math.PI / 2, seat: 0.45 }); }
    else { const vk = [[0, 'dig', { expr: 'grin', R: [0.5, -0.1, 'fist'] }], [F.THUNDER - 4, 'hips', { expr: 'gloat' }], [F.SMOOTH - 3, 'cheer', { expr: 'grin', talk: true }], [F.POLISH - 3, 'reach', { expr: 'gloat', R: [0.55, 0.1, 'paper'] }], [F.SPARE - 4, 'dig', { expr: 'grin', R: [0.5, -0.1, 'fist'] }], [F.CART - 3, 'reach', { expr: 'gloat' }]];
      const atKiss = f >= F.KISSES - 6 && f < 690; const pos = f < 690 ? { x: GAR[0] + 1.6, z: GAR[1] - 1.55, yaw: -Math.PI / 2 } : { x: GAR[0] + 1.3, z: GAR[1] + 0.4, yaw: 0.8 };
      if (f >= F.CART - 10 && f < F.RACEDAY - 8) Object.assign(pos, { x: GAR[0] - 3.6, z: GAR[1] - 3.2, yaw: -0.6 });
      if (atKiss) { const [x, z] = ring(0.42 + (f - F.WINS) * 0.004); Object.assign(pos, { x: x + 1.2, z: z + 1.6, yaw: -2.4 }); }
      VINCE.set(T.act(f, atKiss ? [[0, 'reach', { expr: 'smile' }]] : vk, { seed: 3, blink: blink(3) }), { ...pos, y: 0 }); }
    if (seated && f >= F.KISSES - 6 && f < 690) { const [x, z] = ring(0.42 + (f - F.WINS) * 0.004); VINCE.set(T.act(f, [[0, 'reach', { expr: 'smile' }]], { seed: 3, blink: blink(3) }), { x: x + 0.9, z: z + 1.4, y: 0, yaw: -2.5 }); }
    // the grater + rubber curls flying in the hook
    GRATER.visible = f < F.THUNDER || (f >= F.SPARE - 4 && f < F.BICYCLE); if (GRATER.visible) { const h = VINCE.hands.R.getWorldPosition(new THREE.Vector3()); GRATER.position.set(h.x, h.y - 0.2, h.z); GRATER.rotation.set(0.3 * Math.sin(f * 1.2), 0, 0.4); }
    CURLS.forEach((c, k) => { const ph = ((f * 0.04 + k * 0.137) % 1); const on = f < F.THUNDER || (f >= F.SPARE - 4 && f < F.BICYCLE); c.visible = on; if (!on) return; const w = CAR.wheels[1].getWorldPosition(new THREE.Vector3()); const src = f < F.THUNDER ? w : SPARES[3].position; c.position.set(src.x + (hash(k) - 0.5) * 0.6 + ph * 0.6, src.y + 0.3 + ph * 0.8 - ph * ph * 1.4, src.z - 0.3 - ph * 0.6 * hash(k + 3)); c.rotation.set(f * 0.3 + k, k, f * 0.2); });
    // ---------- Truffle ----------
    let tp = { x: GAR[0] + 2.0, z: GAR[1] + 2.0, yaw: Math.PI, mode: 'sit' };
    if (f >= F.TRUFFLE - 10 && f < F.SMOOTH - 4) tp = { x: POND[0] + 1, z: POND[1] + 6.5, yaw: Math.PI, mode: 'stand' };
    if (raceDay && f < F.FLOPS - 10) tp = { x: POND[0] + 2, z: POND[1] + 6.8, yaw: Math.PI + 0.3, mode: 'stand' };
    if (f >= F.FLOPS - 10) { const u = sm(F.FLOPS - 10, TOTAL - 40, f), j = clamp((f - (TOTAL - 40)) / 32, 0, 1); tp = { x: lerp(POND[0] + 2, POND[0] + 1.2, u), z: lerp(POND[1] + 6.8, POND[1] + 4.4, u) - j * 2.4, yaw: Math.PI + 0.2, mode: j > 0 ? 'jump' : 'run', y: j > 0 ? 1.4 * Math.sin(Math.PI * j) + 0.08 - 0.3 * j : 0 }; }
    TRUF.set(f, { ...tp, y: tp.y ?? 0, expr: f >= F.TRUFFLE && f < F.SMOOTH ? 'happy' : f >= F.FLOPS ? 'happy' : f >= F.SURFS && f < F.WHY ? 'shock' : 'neutral', look: f >= F.MUD - 4 && f < F.SMOOTH ? 0.3 : 0 });
    // ---------- Maud + van ----------
    const vanOn = f >= F.CART - 30 && f < F.RACEDAY - 8 || f >= F.WHY - 10; VAN.g.visible = vanOn;
    let vp = { x: GAR[0] - 9, z: GAR[1] - 2.5, yaw: Math.PI / 2 };
    if (f >= F.WHY - 10) { const t = -0.9 + (f - F.WHY + 10) * 0.004; const [x, z] = ring(t); vp = { x, z, yaw: -t }; if (f >= F.MWINS - 6) { const [x2, z2] = ring(0.5 + (f - F.MWINS + 6) * 0.0012); vp = { x: x2, z: z2, yaw: -(0.5 + (f - F.MWINS + 6) * 0.0012) }; } }
    VAN.g.position.set(vp.x, 0, vp.z); VAN.g.rotation.y = vp.yaw; VAN.wheels.forEach((w) => { w.rotation.z = f >= F.WHY - 10 ? -f * 0.3 : 0; });
    MAUD.root.visible = vanOn || (f >= F.CART - 10 && f < F.RACEDAY - 8);
    if (f >= F.WHY - 10) { const s = new THREE.Vector3(0.2, 0.55, -0.35).applyEuler(VAN.g.rotation).add(VAN.g.position); const A = T.act(f, [[0, 'sit', { expr: 'smile' }], [F.MWINS, 'cheer', { expr: 'grin' }]], { seed: 9, blink: blink(9) }); A.opts.mode = 'sit'; MAUD.set(A, { x: s.x, z: s.z, y: s.y - 0.35, yaw: vp.yaw + Math.PI / 2, seat: 0.45 }); if (f >= F.GOLDEN - 20) { MAUD.set(T.act(f, [[0, 'cheer', { expr: 'laugh' }]], { seed: 9, blink: blink(9) }), { x: 6, z: -9, y: 1.0, yaw: 0.2 }); } }
    else MAUD.set(T.act(f, [[0, 'shock', { expr: 'shock' }], [F.CART + 8, 'angry', { expr: 'angry' }]], { seed: 9, blink: blink(9) }), { x: GAR[0] - 4.6, z: GAR[1] - 2.4, y: 0, yaw: 0.6 });
    MAUD.root.visible = vanOn || (f >= F.CART - 10 && f < F.RACEDAY - 8);
    CART.visible = f >= F.CART - 30 && f < F.RACEDAY - 8; CART.position.set(GAR[0] - 3.9, 0, GAR[1] - 2.2); CART.rotation.y = 0.5;
    SPARES.forEach((t, k) => { t.material.roughness = f >= F.SPARE + k * 3 ? 0.1 : 0.6; });
    // ---------- trophy ----------
    TROPHY.visible = true; const tg = f >= F.GOLDEN - 20; TROPHY.position.set(tg ? 6.25 : 6, tg ? 2.6 + 0.05 * Math.sin(f * 0.2) : 1.4, -9); TROPHY.rotation.set(0, f * 0.03, 0);
    // ---------- pit crew diving out of the way ----------
    CREW.forEach((c, k) => { const p = along(10 + k * 3); const dive = sm(F.PIT - 6 + k * 3, F.PIT + 8 + k * 3, f); const side = k ? 1 : -1; const x = p[0] + side * Math.sin(YAW1) * (1.3 + 2.2 * dive), z = p[1] + side * Math.cos(YAW1) * (1.3 + 2.2 * dive);
      c.set(T.act(f + k * 4, [[0, 'idle', { expr: 'deadpan', R: [0.3, 0.3, 'hammer'] }], [F.PIT - 6, 'jump', { expr: 'scared', sweat: true }], [F.PIT + 10, 'fall', { expr: 'dazed' }]], { seed: 30 + k, blink: blink(30 + k) }), { x, z, y: 0.6 * Math.sin(Math.PI * dive), yaw: YAW1 + side * 1.4 }); c.root.visible = raceDay; });
    BRUSH.forEach((b, k) => { b.rotation.y = f * (k % 2 ? 0.4 : -0.4); });
    FLAG.visible = (f >= F.WINS - 20 && f < F.SPARE) || (f >= F.MAUD && f < F.GOLDEN + 20); { const [x, z] = ring(0.5); FLAG.position.set(x + 5.4, 0, z + 0.6); FLAG.rotation.y = Math.PI / 2; FLAG.cloth.rotation.y = 0.4 * Math.sin(f * 0.5); FLAG.rotation.z = 0.25 * Math.sin(f * 0.35); }
    K.set.extrasFrame(f, CROWD, T);
    // ---------- x-ray ----------
    const xr = f >= F.EVERY - 6 && f < F.MAUD - 10; XR.g.visible = xr; const floatS = f >= F.NOG - 4;
    XR.grooves.forEach((g) => { g.visible = !floatS; }); XR.tire.position.y = 0.95 + (floatS ? 0.22 * sm(F.FLOATS - 4, F.FLOATS + 8, f) : 0); XR.film.scale.y = floatS ? 4 : 1; XR.tire.rotation.z = f * 0.05 * (floatS ? 1 : 1);
    XR.arrows.forEach((a) => a.show(xr && !floatS ? sm(F.SQUEEZE ?? F.DRAIN, F.SIDEWAYS, f) : 0));

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const CPs = () => { const p = CAR.g.position; return [[p.x - 2.3, p.y, p.z - 2.3], [p.x + 2.3, p.y + 1.6, p.z + 2.3]]; };
    const B = (o, h = 1.9, r = 0.35) => { const p = o.root.position; return [[p.x - r, p.y, p.z - r], [p.x + r, p.y + h, p.z + r]]; };
    const GA = (dx, dy, dz) => [GAR[0] + dx, dy, GAR[1] + dz];
    if (sh(0, 52)) {            // 1. hook: in the lamp-lit pit garage, Vince grates a tire with a cheese grater, curls flying; Truffle watches
      cam = K.fit([...CPs(), ...B(VINCE), ...B(TRUF, 0.9, 0.6)], { yaw: lerp(-100, -92, u), pitch: 10, fov: 42, margin: 1.08, maxDist: 7.5 }); dof = { focus: 5, cinf: 5 };
    } else if (sh(52, 106)) {   // 2. glide in to the grater on the tire, then back
      const w = CAR.wheels[1].getWorldPosition(new THREE.Vector3()); const a = Math.sin(Math.PI * u); cam = { pos: [w.x + 0.4, w.y + lerp(1.4, 0.7, a), w.z - lerp(3.2, 1.6, a)], look: [w.x, w.y + 0.3, w.z], fov: 42 }; dof = { focus: lerp(3.4, 1.8, a), cinf: 10 };
    } else if (sh(106, 176)) {  // 3. the Thunder Bowl: high fly-over of the oval with the TOMORROW board
      cam = { pos: [lerp(14, 4, u), 14, lerp(10, 6, u)], look: [-4, 1, -18], fov: 50 }; dof = { focus: 25, cinf: 3 };
    } else if (sh(176, 240)) {  // 4. first prize: the solid-gold steering wheel on the podium (slow orbit)
      cam = { pos: [6 + 2.6 * Math.sin(u * 0.8), 2.2, -9 + 2.6 * Math.cos(u * 0.8)], look: [6, 1.4, -9], fov: 40 * K.punch(f, F.GOLD, 0.08, 6) }; dof = { focus: 2.6, cinf: 12 };
    } else if (sh(240, 335)) {  // 5. Truffle at the fence, staring at the mud pond (wide)
      cam = K.fit([...B(TRUF, 0.9, 0.7), [POND[0], 0, POND[1]]], { yaw: lerp(30, 40, u), pitch: 14, fov: 44, margin: 1.1, maxDist: 10 });
    } else if (sh(335, 400)) {  // 6. "Smooth is fast!" Vince polishes his tires (full in the garage)
      cam = K.fit([...B(VINCE), ...CPs()], { yaw: lerp(-70, -60, u), pitch: 8, fov: 42 * K.punch(f, F.SMOOTH, 0.08, 6), margin: 1.15, maxDist: 7 });
    } else if (sh(400, 446)) {  // 7. insert: the tire gleams like a bowling ball
      const w = CAR.wheels[1].getWorldPosition(new THREE.Vector3()); cam = { pos: [w.x + 0.9 - 0.3 * u, w.y + 0.5, w.z - 1.3], look: [w.x, w.y, w.z], fov: 38 }; dof = { focus: 1.5, cinf: 16 };
    } else if (sh(446, 512)) {  // 8. dry day: the car on the oval (tracking wide, motion blur)
      { const p = CAR.g.position; cam = { pos: [p.x * 0.72, 3.2, p.z * 0.72 - 30 * 0.28], look: [p.x, 0.6, p.z], fov: 44 }; cam.mb = 1; }
    } else if (sh(512, 579)) {  // 9. corners like a cat on carpet: low on the curve, the car glued to it
      const p = CAR.g.position; cam = { pos: [p.x + 5 * Math.cos(f * 0.01), 0.7, p.z + 7], look: [p.x, 0.6, p.z], fov: 40 }; dof = { focus: 8, cinf: 5 };
    } else if (sh(579, 640)) {  // 10. wins qualifying by six seconds: the checkered flag (wide finish line)
      cam = K.fit([...CPs(), [FLAG.position.x, 2.4, FLAG.position.z]], { yaw: lerp(60, 70, u), pitch: 8, fov: 44, margin: 1.15, maxDist: 10 });
    } else if (sh(640, 690)) {  // 11. he kisses his own tires (full)
      cam = K.fit([...B(VINCE), ...CPs()], { yaw: lerp(20, 30, u), pitch: 6, fov: 40, margin: 1.2, maxDist: 7 });
    } else if (sh(690, 745)) {  // 12. so he shaves his spare tires and his bicycle (garage wide)
      cam = { pos: [GAR[0] + 1.0 - 0.6 * u, 2.6, GAR[1] - 9.5], look: [GAR[0] + 0.6, 1.0, GAR[1] + 0.5], fov: 46 }; dof = { focus: 9.5, cinf: 4 };
    } else if (sh(745, 802)) {  // 13. ...and his grandma's shopping cart: Maud in shock (full)
      cam = K.fit([...B(MAUD), ...B(VINCE), [CART.position.x, 1.1, CART.position.z]], { yaw: lerp(-110, -100, u), pitch: 8, fov: 42 * K.punch(f, F.CART, 0.1, 6), margin: 1.15, maxDist: 7 });
    } else if (sh(802, 884)) {  // 14. race day: clouds roll in like a bad mood (high wide of the grid)
      cam = { pos: [lerp(-20, -14, u), 9, 8], look: [-6, 1, -8], fov: 50 }; dof = { focus: 20, cinf: 3 };
    } else if (sh(884, 922)) {  // 15. lap one: rain (tracking the car)
      cam = K.fit([...CPs()], { yaw: lerp(150, 140, u), pitch: 8, fov: 42, margin: 1.35, maxDist: 9 }); cam.mb = 1;
    } else if (sh(922, 959)) {  // 16. he taps the brakes. Nothing happens. (close on Vince, brake light)
      const h = VINCE.head.getWorldPosition(new THREE.Vector3()); const fx = Math.cos(cp.yaw + spin), fz = -Math.sin(cp.yaw + spin); cam = { pos: [h.x + fx * 2.2 + fz * 0.6, h.y + 0.5, h.z + fz * 2.2 - fx * 0.6], look: [h.x, h.y - 0.25, h.z], fov: 40 }; dof = { focus: 2.3, cinf: 10 };
    } else if (sh(959, 1015)) { // 17. the car surfs on a sheet of water, spinning like a hockey puck (high wide)
      const p = CAR.g.position; cam = { pos: [p.x - 2, 9, p.z + 7], look: [p.x, 0.4, p.z], fov: 46 }; dof = { focus: 11, cinf: 4 };
    } else if (sh(1015, 1069)) {// 18. low: spray off the tires, no grip (tracking low)
      cam = K.fit([...CPs()], { yaw: lerp(110, 120, u), pitch: 3, fov: 42, margin: 1.35, maxDist: 8 }); cam.mb = 1;
    } else if (sh(1069, 1120)) {// 19. he steers left; the car goes straight (head-on wide)
      const p = CAR.g.position; cam = { pos: [p.x + D1[0] * 10, 2.0, p.z + D1[1] * 10 + 2], look: [p.x, 0.8, p.z], fov: 42 }; dof = { focus: 10, cinf: 5 };
    } else if (sh(1120, 1154)) {// 20. through the pit lane: the crew dives (wide)
      cam = K.fit([...CPs(), ...CREW.flatMap((c) => B(c))], { yaw: lerp(150, 160, u), pitch: 10, fov: 44, margin: 1.08, maxDist: 10 });
    } else if (sh(1154, 1186)) {// 21. through a car wash: fly-through with the spinning brushes
      const p = along(16 + u * 7); cam = { pos: [p[0], 2.6, p[1]], look: [CAR.g.position.x, 0.6, CAR.g.position.z], fov: 52 }; dof = { focus: 5, cinf: 6 };
    } else if (sh(1186, 1240)) {// 22. skips across the parking lot like a stone (wide side)
      cam = K.fit([...CPs(), [along(36)[0], 0, along(36)[1]]], { yaw: lerp(60, 70, u), pitch: 32, fov: 46, margin: 1.12, maxDist: 13 });
    } else if (sh(1240, 1282)) {// 23. ...into the mud pond (splash, shake)
      cam = ofs(K.fit([...CPs(), [POND[0] - 5, 0, POND[1] - 4], [POND[0] + 5, 1, POND[1] + 4]], { yaw: lerp(30, 38, u), pitch: 28, fov: 44, margin: 1.05, maxDist: 12 }), [...K.shake(f, F.STONE + 4, 0.05, 7), 0]);
    } else if (sh(1282, 1344)) {// 24. so why do grooved tires win? Maud's minivan putters through the rain (tracking)
      cam = K.fit([[VAN.g.position.x - 2.6, 0, VAN.g.position.z - 2.6], [VAN.g.position.x + 2.6, 2.0, VAN.g.position.z + 2.6]], { yaw: lerp(40, 55, u), pitch: 6, fov: 42, margin: 1.3, maxDist: 9 });
    } else if (sh(1344, 1448)) {// 25. x-ray: every groove is a tiny drain, squeezing the water out sideways (macro, blue light)
      const c = XR.g.position; cam = { pos: [c.x + 4.2 - 0.4 * u, 2.4, c.z + 3.4], look: [c.x, 0.6, c.z], fov: 42 }; dof = { focus: 5.4, cinf: 7 };
    } else if (sh(1448, 1551)) {// 26. no grooves: the tire floats on the water like a surfboard (low side)
      const c = XR.g.position; cam = { pos: [c.x - 0.3, 0.7, c.z + 5.2 - 0.4 * u], look: [c.x, 0.7, c.z], fov: 42 }; dof = { focus: 5, cinf: 7 };
    } else if (sh(1551, 1625)) {// 27. old Maud putters past the checkered flag (wide)
      cam = K.fit([[VAN.g.position.x - 2.4, 0, VAN.g.position.z - 2.4], [VAN.g.position.x + 2.4, 2.0, VAN.g.position.z + 2.4], [FLAG.position.x, 2.4, FLAG.position.z]], { yaw: lerp(-70, -60, u), pitch: 10, fov: 44, margin: 1.12, maxDist: 11 });
    } else if (sh(1625, 1685)) {// 28. and wins the golden wheel (Maud on the podium, full)
      cam = K.fit([...B(MAUD), [6, 0, -9], [6.25, 3.0, -9]], { yaw: lerp(80, 90, u), pitch: 6, fov: 40 * K.punch(f, F.GOLDEN, 0.08, 6), margin: 1.35, maxDist: 6 });
    } else if (sh(1685, 1773)) {// 29. "Smooth is fast!" Vince gurgles, sinking in the mud pond (medium wide)
      cam = { pos: [POND[0] + 4.0, 3.8, POND[1] + 7.6 - 0.6 * u], look: [CAR.g.position.x, 0.5, CAR.g.position.z], fov: 42 }; dof = { focus: 6, cinf: 6 };
    } else {                    // 30. Truffle belly-flops in — finally, his mud bath (ends on the splash)
      cam = ofs(K.fit([...CPs(), ...B(TRUF, 0.9, 0.7)], { yaw: lerp(20, 30, u), pitch: 14, fov: 44 * K.punch(f, TOTAL - 8, 0.1, 6), margin: 1.12, maxDist: 10 }), [...K.shake(f, TOTAL - 8, 0.06, 7), 0]);
    }
    { const gy = TER.h(cam.pos[0], cam.pos[2]); if (cam.pos[1] < gy + 0.35) cam.pos[1] = gy + 0.35; }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (rain) K.rain(f, cam.look, { area: 10, count: 600, speed: 13, alpha: 0.33 });
    if (car === 'surf' || (car === 'track' && rain)) for (const w of [CAR.wheels[2], CAR.wheels[3]]) K.steam(f, () => { const p = w.getWorldPosition(new THREE.Vector3()); return [p.x, 0.2, p.z]; }, { rate: inPond ? 0 : 6, size: 0.35, rise: 0.3, color: '#dfe8f0', seed: 4 });
    if (f >= F.WASH - 8 && f < F.WORSE) K.steam(f, [WASH[0], 1.4, WASH[1]], { rate: 10, size: 0.6, rise: 0.4, color: '#ffffff', seed: 7 });
    { const pf = F.STONE + 4; if (f >= pf && f < pf + 24) K.puff(f, pf, POND[0], POND[1], 14, 0.7, '#7a5a3a'); }
    if (f >= TOTAL - 8) K.puff(f, TOTAL - 8, TRUF.root.position.x, TRUF.root.position.z, 14, 0.7, '#7a5a3a');
    if (f < F.THUNDER) K.dust([GAR[0], 1.5, GAR[1]], [4, 2, 3], 40);
    K.mist(f, F.RACEDAY - 16, 16);
    // ---------- graphics ----------
    K.badge(f, F.GOLD, 'FIRST PRIZE: SOLID GOLD', { sx: 0.42, sy: 0.17 }, { icon: 'coin', f1: 238 });
    K.badge(f, F.GRIPS, 'DRY: MORE GRIP', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: 577 });
    K.badge(f, F.SIX, 'QUALIFYING: -6.0 s', { sx: 0.42, sy: 0.17 }, { style: 'stamp', f1: 688 });
    K.badge(f, F.RAIN, 'RAIN', { sx: 0.42, sy: 0.17 }, { icon: 'drop', f1: F.TAPS });
    K.badge(f, F.NOTHING, 'BRAKES: NOTHING', { sx: 0.42, sy: 0.17 }, { icon: 'x', f1: 958 });
    K.hud(f, F.STEERS, { stages: 4, labels: ['TRACK', 'PIT', 'WASH', 'MUD'], u: clamp((f - F.STEERS) / (F.STONE + 4 - F.STEERS), 0, 1), f1: 1280 });
    K.badge(f, F.DRAIN, 'GROOVE = DRAIN', { sx: 0.42, sy: 0.17 }, { icon: 'drop', f1: F.NOG - 4 });
    K.badge(f, F.FLOATS, 'NO GROOVES: FLOATS', { sx: 0.42, sy: 0.17 }, { icon: 'x', f1: 1549 });
    K.badge(f, F.MWINS, 'WINNER: MAUD', { sx: 0.42, sy: 0.17 }, { style: 'stamp', f1: 1683 });
    K.emote(f, F.MUD, 'heart', () => { const h = TRUF.head.getWorldPosition(new THREE.Vector3()); return [h.x, h.y + 0.5, h.z]; }, { dur: 34 });
    K.emote(f, F.CART + 4, 'anger', MAUD, { dur: 26 });
    K.emote(f, F.NOTHING, 'qbang', VINCE, { dur: 26 });
    K.emote(f, F.SURFS + 10, 'stars', VINCE, { dur: 26 });
    K.emote(f, F.PIT, 'bang', CREW[0], { dur: 20 });
    K.emote(f, F.FINALLY, 'heart', () => { const h = TRUF.head.getWorldPosition(new THREE.Vector3()); return [h.x, h.y + 0.5, h.z]; }, { dur: 30 });
    // ---------- light: warm garage / sunny dry day / grey rain; blue x-ray ----------
    let L; const inGarage = (f < 106) || (f >= 335 && f < 446) || (f >= 690 && f < 802);
    const xb = xr ? 1 : 0;
    if (inGarage) L = K.light('interior', { az: 200, el: 40, hemi: 0.55, sunI: 1.0, exposure: 1.55, sat: 0.85, bloom: 0.5, vig: 0.34, ink: 0.5, cardTint: '#fff0e0' });
    else if (!raceDay) L = K.light('golden', { az: 140, el: 34, exposure: 1.0, sat: 0.9, con: 0.4, ink: 0.5 });
    else L = K.light('overcast', { az: 140, el: 40, exposure: lerp(1.0, 0.9, xb), sat: lerp(0.8, 0.65, xb), con: 0.42, ink: 0.5 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
