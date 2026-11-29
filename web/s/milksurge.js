// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "The Milk Truck That Wouldn't Stop" — invented story, engine 1: The Upgrade (SCRIPTS.md §000).
// Dairy boss Mr. Pratt ("More milk, less wall!") saws every wall out of his milk tanker for nine hundred extra gallons. At a red
// light the truck stops, the milk doesn't: eight tons shove it across the crossing. It skateboards a corner on two wheels, gets
// punched forward like a giant fist, rocks down Cheese Hill like a rocking horse nine times and one giant wave rolls it into the
// roundabout fountain. Real tanks have walls full of holes: the milk squeezes through in little splashes instead of one giant
// wave. "More wall, less fountain." Margo the cow, who only wanted to see the city, sees it upside down.
import { TOTAL, LINES, wf } from './milksurge_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TRK, PIV, BODY, TANK, HOLO, MILK, WALLS = [], LID, WHEELS = [], PRATT, MARGO, PED = [], EXTRAS, BIN, XA = {}, XB = {}, TORCH;
const DY = [0, 0, -160];     // dairy yard
const HILL = [160, 0, 0];    // Cheese Hill (road descends toward +x)
const RB = [-160, 0, 0];     // roundabout + fountain
const EXP = [0, 0, 160];     // x-ray explainer stage
const SLOPE = 0.16;
const hillY = (x) => -SLOPE * (x - HILL[0]);

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { STOPPED: W(0, 'stopped'), RED: W(0, 'red'), MILK0: W(0, 'milk'), DIDNT: W(0, 'didnt'), EIGHT: W(1, 'eight'), SLAMMED: W(1, 'slammed'), SHOVED: W(1, 'shoved'), CROSSING: W(1, 'crossing'),
      MORNING: W(2, 'morning'), SAWED: W(2, 'sawed'), EVERY: W(2, 'every'), WALL: W(2, 'wall'), TANK: W(2, 'tank'), LESS: W(3, 'less'), NINE: W(3, 'nine'), GALLONS: W(3, 'gallons'),
      MARGO: W(4, 'margo'), BACK: W(4, 'back'), CITY: W(4, 'city'), CORNER: W(5, 'corner'), SWUNG: W(5, 'swung'), TWO: W(5, 'two'), SKATE: W(5, 'skateboarder'),
      BRAKED: W(6, 'braked'), GENTLY: W(6, 'gently'), PUNCHED: W(6, 'punched'), FIST: W(6, 'fist'), DOWN: W(7, 'down'), ROCKED: W(7, 'rocked'), HORSE: W(7, 'horse'), NINE7: W(7, 'nine'),
      ROUND: W(8, 'roundabout'), WAVE: W(8, 'wave'), ROLLED: W(8, 'rolled'), FOUNTAIN: W(8, 'fountain'), WHY: W(9, 'why'), REAL: W(10, 'real'), WALLS: W(10, 'walls'), HOLES: W(10, 'holes'),
      SQUEEZES: W(11, 'squeezes'), SPLASHES: W(11, 'splashes'), GIANT: W(11, 'giant'), PUT: W(12, 'put'), WALL2: W(12, 'wall'), FINALLY: W(13, 'finally'), UPSIDE: W(13, 'upside') };
    // ================= Main Street crossing (origin): two streets, buildings, traffic lights, lamps, trees, people =================
    const st1 = S.street({ len: 90, width: 7 }); void st1; const st2 = S.street({ len: 90, width: 7 }); st2.rotation.y = Math.PI / 2; st2.position.set(1.8 - 1.8, 0.005, 0);
    for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) { const x = sx * (12 + i * 7.5), w = 7; const b = S.building({ w, d: 7, floors: 2 + ((i + (sx > 0 ? 1 : 0)) % 3), seed: i + (sx > 0 ? 10 : 0), color: ['#f2c26a', '#7ac0c8', '#f28a6a', '#e8e0c8', '#a8d8a0'][i], gable: ['step', 'flat', 'pitched', 'bell', 'flat'][i], shop: ['BAKERY', 'CHEESE', null, 'HATS', 'BOOKS'][i], awning: i % 2 ? '#c0392b' : '#2a6a9a', shutters: '#2a4a6a', flowers: true });
      b.position.set(x, 0, -11.5); const b2 = S.building({ w, d: 7, floors: 2 + (i % 2), seed: i + 30 + (sx > 0 ? 5 : 0), color: ['#e8d8b8', '#d88a6a', '#a8c8e8', '#f2d08a', '#c8a8d8'][i], gable: ['pitched', 'step', 'flat', 'bell', 'pitched'][i], shop: [null, 'CAFE', 'TOYS', null, 'FLOWERS'][i], awning: '#3a7a4a', shutters: '#7a2e34', flowers: true }); b2.position.set(x, 0, 11.5); b2.rotation.y = Math.PI; }
    for (const sz of [-1, 1]) for (let i = 0; i < 4; i++) { const z = sz * (12 + i * 7.5); const b = S.building({ w: 7, d: 7, floors: 2 + (i % 2), seed: i + 60 + (sz > 0 ? 7 : 0), color: ['#f2c26a', '#a8d8a0', '#e8e0c8', '#f28a6a'][i], gable: ['flat', 'pitched', 'step', 'bell'][i], shop: [null, 'POST', null, 'SHOES'][i], shutters: '#2a4a6a', flowers: true }); b.position.set(11.5, 0, z); b.rotation.y = -Math.PI / 2; const c = S.building({ w: 7, d: 7, floors: 2 + ((i + 1) % 2), seed: i + 80, color: ['#d8c8a8', '#7ac0c8', '#c8a8d8', '#f2d08a'][i], gable: ['pitched', 'flat', 'bell', 'step'][i], shutters: '#7a2e34', flowers: true }); c.position.set(-11.5, 0, z); c.rotation.y = Math.PI / 2; }
    PED.tl = []; for (const [x, z, r] of [[-4.6, -4.6, 0], [4.6, 4.6, Math.PI], [4.6, -4.6, -Math.PI / 2], [-4.6, 4.6, Math.PI / 2]]) { const t = S.trafficLight(); t.g.position.set(x, 0, z); t.g.rotation.y = r; PED.tl.push(t); }
    for (const [x, z] of [[-20, -5.6], [20, -5.6], [-20, 5.6], [20, 5.6], [-5.6, -20], [5.6, -20]]) { const l = S.streetLamp(); l.position?.set?.(x, 0, z); }
    for (const [x, z] of [[-28, -6], [-36, 6], [28, 6], [36, -6], [6, -28], [-6, -36]]) { const t = S.tree({ h: 4.5, seed: Math.abs(x + z) }); t.position.set(x, 0.15, z); }
    for (const [x, z] of [[-14, -6.2], [16, 6.2], [-6.2, -14]]) { const b = S.bench(); b.position?.set?.(x, 0.15, z); }
    BIN = K.group(); { K.cyl(0.3, 0.26, 0.9, K.paint('#2a6a4a'), 0, 0, 0, BIN, 16); K.cyl(0.33, 0.33, 0.08, K.paint('#1a4a34'), 0, 0.9, 0, BIN, 16); } BIN.position.set(4.3, 0.15, -32);
    for (let k = 0; k < 4; k++) { const c = S.car({ kind: ['hatch', 'taxi', 'hatch', 'van'][k], seed: k + 2 }); c.g.position.set([-30, -18, 24, 34][k], 0, [-1.8, 1.8, 1.8, 1.8][k]); c.g.rotation.y = k === 0 ? 0 : Math.PI; }
    EXTRAS = S.extras(8, { x0: -30, len: 60, z: -5.6, spread: 1.0, seed: 3 }).concat(S.extras(8, { x0: -30, len: 60, z: 5.6, spread: 1.0, seed: 40 }));
    for (let k = 0; k < 2; k++) PED.push(K.stick([{ jacket: '#7a4a9a', hat: 'beanie', hatColor: '#f2c230', scarf: '#3a7a4a', glasses: true }, { jacket: '#c0632a', hairStyle: 'bun', hair: '#2a1a12', scarf: '#f4efe4', dress: '#c0632a' }][k], { key: 'ped' + k }));
    // ================= the hero prop: Pratt's Moo-Fresh milk tanker (front = +x) =================
    TRK = K.group(); PIV = K.group(TRK); BODY = K.group(PIV);
    { const red = K.paint('#d0302a'), ch = K.chrome(), gd = K.gold(), blk = K.paint('#1d1d22', { rough: 0.7 }), wht = K.paint('#f4f1ea');
      K.rbox(7.4, 0.3, 1.6, 0.05, blk, 0, 0.75, 0, BODY);                                                  // chassis
      K.rbox(1.7, 0.75, 2.0, 0.2, red, 2.75, 1.28, 0, BODY); K.rbox(0.3, 0.7, 2.0, 0.1, red, 1.98, 1.9, 0, BODY); K.rbox(1.0, 0.8, 2.0, 0.2, red, 3.4, 1.25, 0, BODY);   // cab + hood
      const ws = K.rbox(0.05, 0.45, 1.8, 0.03, K.glass({ opacity: 0.35 }), 3.4, 1.85, 0, BODY); ws.rotation.z = -0.3; K.rbox(0.06, 0.06, 1.9, 0.02, K.chrome(), 3.48, 2.08, 0, BODY);
      for (const s of [-1, 1]) { const mir = K.rbox(0.05, 0.25, 0.15, 0.02, ch, 3.0, 2.0, s * 1.15, BODY); void mir; }
      for (let k = 0; k < 6; k++) K.rbox(0.04, 0.6, 0.06, 0.01, ch, 3.92, 1.2, -0.5 + k * 0.2, BODY); K.rbox(0.1, 0.25, 2.1, 0.06, ch, 3.95, 0.75, 0, BODY);
      for (const s of [-1, 1]) { const hl = K.sphere(0.16, new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2c0').multiplyScalar(1.4), toneMapped: false }), 3.92, 1.35, s * 0.75, BODY); hl.userData.ndSkip = true; const rim = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 8, 20), ch); rim.rotation.y = Math.PI / 2; rim.position.set(3.93, 1.35, s * 0.75); BODY.add(rim); }
      const dl = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.35), S.textMat('PRATT', { bg: '#f2c230', fg: '#2a1a12', w: 240, h: 90, border: false })); dl.position.set(2.75, 1.4, 1.01); BODY.add(dl);
      // tank
      TANK = K.group(BODY); TANK.position.set(-1.0, 2.0, 0); { const tk = K.cyl(1.0, 1.0, 4.8, ch, 0, -2.4, 0, TANK, 40); tk.rotation.z = Math.PI / 2; tk.position.set(0, 0, 0);
        for (const sx of [-1, 1]) K.sphere(1.0, ch, sx * 2.4, 0, 0, TANK, 0.35, 1, 1);
        for (let k = 0; k < 5; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.01, 0.04, 8, 40), gd); r.rotation.y = Math.PI / 2; r.position.x = -2 + k; TANK.add(r); }
        for (const s of [-1, 1]) { const lb = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.7), S.textMat('MOO-FRESH MILK', { bg: '#f4f1ea', fg: '#1f4a8a', w: 600, h: 140, border: true })); lb.position.set(0, 0.1, s * 1.02); if (s < 0) lb.rotation.y = Math.PI; TANK.add(lb); }
        LID = K.group(TANK); LID.position.set(0.6, 1.0, 0); K.cyl(0.35, 0.35, 0.12, ch, 0, 0, 0, LID, 24); K.sphere(0.06, gd, 0, 0.14, 0, LID); K.cyl(0.36, 0.36, 0.1, gd, 0.6, 0.9, 0, TANK, 24); }
      HOLO = new THREE.Mesh(new THREE.CylinderGeometry(1.03, 1.03, 4.84, 40), K.holo('#36e2ff')); HOLO.rotation.z = Math.PI / 2; TANK.add(HOLO);
      MILK = K.rbox(4.6, 1.3, 1.7, 0.4, K.paint('#fbf8f0', { rough: 0.25 }), 0, -0.3, 0, TANK);
      for (let k = 0; k < 4; k++) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.05, 32), K.holo('#ffb050')); w.rotation.z = Math.PI / 2; w.position.x = -1.8 + k * 1.2; TANK.add(w); WALLS.push(w); }
      // wheels
      for (const x of [-3.0, -1.9, 2.9]) for (const s of [-1, 1]) { const wg = K.group(BODY); wg.position.set(x, 0.55, s * 0.9); const t = K.cyl(0.55, 0.55, 0.4, blk, 0, -0.2, 0, wg, 24); t.rotation.x = Math.PI / 2; t.position.set(0, 0, 0); const h = K.cyl(0.25, 0.25, 0.42, ch, 0, -0.21, 0, wg, 16); h.rotation.x = Math.PI / 2; h.position.set(0, 0, 0); WHEELS.push(wg); }
      // Margo's VIP seat at the back
      K.rbox(1.0, 0.5, 1.5, 0.06, K.mat('wood', '#a8703a'), -3.8, 1.15, 0, BODY); const vip = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.25), S.textMat('VIP', { bg: '#c0392b', fg: '#fff', w: 160, h: 64, border: false })); vip.position.set(-4.31, 1.2, 0); vip.rotation.y = -Math.PI / 2; BODY.add(vip);
      BODY.traverse((o) => { if (o.isMesh && !o.material.transparent) o.castShadow = true; }); }
    // ================= the dairy yard (flashback) =================
    const TD = N.terrain({ x: DY[0], z: DY[2], w: 120, d: 120, hills: 2.0, keep: [[DY[0] - 12, DY[0] + 12, DY[2] - 10, DY[2] + 10]], seed: 5 });
    N.scatter({ x0: DY[0] - 40, x1: DY[0] + 40, z0: DY[2] - 40, z1: DY[2] + 30, h: TD.h, kinds: { grass: 9000, grass2: 5000, flower: 400, flowerW: 300, pebble: 600, hay: 900, twig: 200, mushroom: 40 }, avoid: [[DY[0] - 5, DY[0] + 5, DY[2] - 3, DY[2] + 3]], clump: true, seed: 6 });
    { const b = S.building({ w: 9, d: 8, floors: 2, color: '#b03a2e', gable: 'pitched', shutters: '#f4efe4', shop: null, seed: 5 }); b.position.set(DY[0] - 3, TD.h(DY[0] - 3, DY[2] - 11), DY[2] - 11);
      const sg = S.board('MOO-FRESH|DAIRY', 2.2, 1.2, { frame: '#3a2418', bg: '#f4ead2', fg: '#1f4a8a' }); sg.position.set(DY[0] + 6, TD.h(DY[0] + 6, DY[2] + 2), DY[2] + 2); sg.rotation.y = -0.5;
      for (let k = 0; k < 4; k++) { const c = K.animal('cow', { name: 'cow' + k, seed: k + 3 }); c.set(k * 40, { mode: 'eat', x: DY[0] - 14 + k * 3.5, z: DY[2] - 4 - (k % 2) * 3, yaw: 1.2 + k, y: TD.h(DY[0] - 14 + k * 3.5, DY[2] - 4 - (k % 2) * 3) }); }
      for (let x = -20; x <= 20; x += 2) { const y = TD.h(DY[0] + x, DY[2] + 8); K.cyl(0.06, 0.07, 1.1, K.mat('wood', '#8a6a4a'), DY[0] + x, y, DY[2] + 8, sc, 8); K.slab(DY[0] + x, DY[0] + x + 2, y + 0.7, y + 0.8, DY[2] + 7.97, DY[2] + 8.03, K.mat('wood', '#8a6a4a')); }
      for (let k = 0; k < 6; k++) { const x = DY[0] + 8 + (k % 3) * 0.8, z = DY[2] - 3 + Math.floor(k / 3) * 0.8; K.cyl(0.3, 0.3, 0.9, K.paint('#c8ccd0', { metal: 0.7, rough: 0.3 }), x, TD.h(x, z), z, sc, 16); }
      N.mountains({ cx: DY[0], cz: DY[2], radius: 80, count: 8, h: 30, arc: [Math.PI * 1.1, Math.PI * 1.9], seed: 2 });
      for (let k = 0; k < 7; k++) { const x = DY[0] - 30 + k * 10, z = DY[2] + 40; const b = S.building({ w: 5, d: 5, floors: 4 + (k % 3), seed: k + 90, color: ['#c8d0e0', '#e8d8b8', '#a8c0d8'][k % 3], gable: 'flat' }); b.position.set(x, TD.h(x, z), z); b.rotation.y = Math.PI; } }   // the city on the horizon
    TORCH = K.group(); { K.cyl(0.05, 0.05, 0.5, K.paint('#2a2a30'), 0, 0, 0, TORCH, 8); K.sphere(0.07, K.chrome(), 0, 0.5, 0, TORCH); }
    // ================= Cheese Hill: a steep street down toward +x =================
    { const g = K.group(); g.position.set(HILL[0], 0, HILL[2]); g.rotation.z = -Math.atan(SLOPE); S.street({ len: 70, width: 7 }, g);
      const grass = K.mat('grime', '#5a8a3a', { amt: 0.3 }); const gr = K.slab(-50, 50, -0.4, -0.05, -40, 40, grass, g, false); void gr;
      N.scatter({ x0: HILL[0] - 32, x1: HILL[0] + 32, z0: -30, z1: 30, h: (x) => hillY(x) - 0.05, kinds: { grass: 7000, grass2: 4000, flower: 500, flowerR: 200, pebble: 500, twig: 200 }, avoid: [[HILL[0] - 40, HILL[0] + 40, -7.6, 7.6]], clump: true, seed: 9 });
      for (let i = 0; i < 6; i++) { const x = HILL[0] - 25 + i * 9.5; for (const s of [-1, 1]) { const b = S.building({ w: 6.5, d: 6, floors: 2 + ((i + (s > 0 ? 1 : 0)) % 2), seed: i + 120 + (s > 0 ? 9 : 0), color: ['#f2d08a', '#e8a86a', '#f4e0b0', '#d8c060', '#f2c26a', '#e8d8b8'][i], gable: ['step', 'pitched', 'bell', 'flat', 'pitched', 'step'][i], shop: s < 0 ? ['CHEESE', null, 'GOUDA & CO', null, 'FONDUE', null][i] : null, shutters: '#7a2e34', flowers: true }); b.position.set(x, hillY(x) - 0.3, s * 11.3); if (s > 0) b.rotation.y = Math.PI; } }
      const hs = S.board('CHEESE|HILL', 1.8, 1.0, { frame: '#3a2418', bg: '#f2d040', fg: '#2a1a12' }); hs.position.set(HILL[0] - 18, hillY(HILL[0] - 18), -5.8);
      const ws = S.sign('warn'); ws.position?.set?.(HILL[0] - 14, hillY(HILL[0] - 14) + 0.1, 5.8);
      for (let k = 0; k < 5; k++) { const x = HILL[0] - 28 + k * 14; const t = S.tree({ h: 4.5, seed: k + 50 }); t.position.set(x, hillY(x), (k % 2 ? 1 : -1) * 17); } }
    // ================= the roundabout + fountain =================
    K.slab(RB[0] - 40, RB[0] + 40, -0.06, -0.01, -40, 40, K.mat('rock', '#b8a890', { detail: 0.8 }), sc, false); N.scatter({ x0: RB[0] - 30, x1: RB[0] + 30, z0: -30, z1: 30, h: () => 0, kinds: { pebble: 1200, leaf: 1200, twig: 200 }, avoid: [[RB[0] - 13, RB[0] + 13, -13, 13]], seed: 14 });
    { const g = K.group(); g.position.set(...RB); K.cyl(13, 13, 0.02, new THREE.MeshStandardMaterial({ color: '#4a4a50', roughness: 0.9 }), 0, 0, 0, g, 64);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(9.0, 0.06, 6, 64), K.paint('#f4f1ea')); ring.rotation.x = Math.PI / 2; ring.position.y = 0.03; g.add(ring);
      K.cyl(5.2, 5.4, 0.25, K.mat('rock', '#b8b0a0'), 0, 0, 0, g, 48); K.cyl(5.0, 5.0, 0.27, K.mat('grime', '#5a8a3a', { amt: 0.3 }), 0, 0, 0, g, 48);
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; K.sphere(0.35, K.paint(['#e84a6a', '#f2c230', '#f4f1ea'][k % 3], { rough: 0.6 }), Math.cos(a) * 4.5, 0.4, Math.sin(a) * 4.5, g, 1, 0.7, 1); }
      K.cyl(3.0, 3.2, 0.7, K.mat('rock', '#d8d0c0', { detail: 0.4 }), 0, 0.2, 0, g, 40); K.cyl(2.8, 2.8, 0.05, K.paint('#4ab0d8', { rough: 0.05, coat: 1 }), 0, 0.8, 0, g, 40);
      K.cyl(0.35, 0.5, 2.2, K.mat('rock', '#d8d0c0'), 0, 0.8, 0, g, 20); K.cyl(1.2, 0.6, 0.3, K.mat('rock', '#d8d0c0'), 0, 3.0, 0, g, 24); K.sphere(0.3, K.gold(), 0, 3.5, 0, g);
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.2; const b = S.building({ w: 7, d: 6, floors: 2 + (i % 3), seed: i + 200, color: ['#f2c26a', '#7ac0c8', '#f28a6a', '#e8e0c8', '#a8d8a0', '#c8a8d8', '#f2d08a', '#d88a6a'][i], gable: ['step', 'flat', 'pitched', 'bell'][i % 4], shop: ['CITY HALL', null, 'CAFE', null, 'MUSEUM', null, 'HOTEL', null][i], shutters: '#2a4a6a', flowers: true }, g); b.position.set(Math.cos(a) * 19, 0, Math.sin(a) * 19); b.rotation.y = -a - Math.PI / 2; }
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.5; const t = S.tree({ h: 4, seed: i + 70 }, g); t.position.set(Math.cos(a) * 14.5, 0, Math.sin(a) * 14.5); }
      N.scatter({ x0: RB[0] - 5, x1: RB[0] + 5, z0: -5, z1: 5, h: () => 0.27, kinds: { grass: 2500, flower: 300, flowerW: 200 }, avoid: [[RB[0] - 3.3, RB[0] + 3.3, -3.3, 3.3]], seed: 12 }); }
    // ================= x-ray explainer: two clear tanks, no walls vs walls with holes =================
    { const g = K.group(); g.position.set(...EXP); K.cyl(9, 9, 0.1, K.paint('#1f2a44', { rough: 0.4 }), 0, 0, 0, g, 64); for (const r of [4.5, 8.6]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.04, 8, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color('#36e2ff').multiplyScalar(1.6), toneMapped: false })); t.rotation.x = Math.PI / 2; t.position.y = 0.12; t.userData.ndSkip = true; g.add(t); } }
    const mkX = (z, walls) => { const o = { g: K.group() }; o.g.position.set(EXP[0], 1.6, EXP[2] + z); const sh = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 4.6, 40, 1, true), K.holo('#36e2ff')); sh.rotation.z = Math.PI / 2; o.g.add(sh);
      o.milk = K.rbox(4.4, 1.2, 1.6, 0.35, K.paint('#fbf8f0', { rough: 0.25 }), 0, -0.35, 0, o.g); o.parts = [];
      if (walls) { for (let k = 0; k < 4; k++) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.98, 0.06, 32), K.holo('#ffb050')); w.rotation.z = Math.PI / 2; w.position.x = -1.65 + k * 1.1; o.g.add(w); for (let h = 0; h < 5; h++) { const d = new THREE.Mesh(new THREE.CircleGeometry(0.12, 12), K.paint('#1a2a44')); d.position.set(-1.65 + k * 1.1 + 0.035, -0.4 + (h % 3) * 0.35, -0.4 + Math.floor(h / 3) * 0.8 + (h % 3) * 0.1); d.rotation.y = Math.PI / 2; o.g.add(d); } } o.milk.visible = false; for (let k = 0; k < 5; k++) { const m = K.rbox(0.95, 1.2, 1.6, 0.3, K.paint('#fbf8f0', { rough: 0.25 }), -2.2 + k * 1.1, -0.35, 0, o.g); o.parts.push(m); } }
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), K.set.textMat(walls ? 'WALLS WITH HOLES' : 'NO WALLS', { bg: walls ? '#2a6a4a' : '#c0392b', fg: '#fff', w: 520, h: 100 })); lb.position.set(0, 1.5, 0); o.g.add(lb); return o; };
    XA = mkX(-2.8, false); XB = mkX(2.8, true);
    // ================= cast =================
    PRATT = K.stick({ jacket: '#f4f1ea', build: 'stout', hat: 'cap', cap: '#1f4a8a', bowtie: '#c0392b', moustache: '#6a4a2a', vest: '#1f4a8a', glasses: true, belt: '#3a2418' }, { key: 'pratt' });
    MARGO = K.animal('cow', { name: 'margo', scale: 0.75, seed: 7 });
    K.addClouds(10, 500, 140);
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const yard = (f >= 192 && f < 469) || (f >= 1166 && f < 1249), hill = f >= 737 && f < 838, round = (f >= 838 && f < 1003) || f >= 1249, exp = f >= 1003 && f < 1166, town = !yard && !hill && !round && !exp;
    // ---------- truck kinematics ----------
    let p = [0, 0, -1.8], hd = 0, roll = 0, side = 1, pitch = 0, surge = 0, sway = 0, spin = 0, vis = true;   // hd: heading angle (0 = +x)
    if (f < 192) { const stopF = F.STOPPED + 6; let x;
      if (f < stopF) x = lerp(-26, -8, e3((f - 0 + 40) / (stopF + 40))); else x = -8 + 15 * sm(F.MILK0 - 4, F.CROSSING + 10, f) + 0.25 * Math.sin((f - F.MILK0) * 0.6) * Math.exp(-Math.max(0, f - F.MILK0) / 12) * (f > F.MILK0 ? 1 : 0);
      p = [x, 0, -1.8]; surge = f < stopF ? 0 : (f < F.MILK0 - 4 ? sm(stopF - 4, stopF + 6, f) : 1 - sm(F.SHOVED, F.CROSSING + 10, f) * 0.6); spin = x; pitch = f > F.MILK0 - 4 && f < F.CROSSING ? -0.03 * Math.sin((f - F.MILK0) * 0.5) : 0; }
    else if (yard) { p = [DY[0] + 1, 0, DY[2] + 0.5]; hd = 0; if (f >= 375 && f < 469) { const u = sm(F.CITY - 4, 469, f); p = [DY[0] + 1 + 14 * u * u, 0, DY[2] + 0.5]; spin = p[0]; } }
    else if (f < 737) { const C = [-4.4, -8.0], r = 6.2;
      if (f < 520) { p = [lerp(-26, -4.4, sm(469, 520, f) * 0.6 + (f - 469) / 51 * 0.4), 0, -1.8]; hd = 0; }
      else if (f < 578) { const u = (f - 520) / 58, ph = Math.PI / 2 * (1 - u); p = [C[0] + r * Math.cos(ph), 0, C[1] + r * Math.sin(ph)]; hd = Math.PI / 2 * u; }
      else { const z0 = -8.0; if (f < 615) p = [1.8, 0, z0 - 12 * (f - 578) / 37]; else { const zs = -20 - 6 * e3((f - 615) / 26); p = [1.8, 0, f < F.PUNCHED - 4 ? zs : -26 - 5.5 * e3((f - F.PUNCHED + 4) / 12)]; } hd = Math.PI / 2; }
      roll = (f >= 520 && f < 615 ? 0.42 * Math.sin(Math.PI * sm(F.SWUNG - 6, 606, f)) : 0); side = 1;   // tips onto the outer (left, -z local) wheels
      sway = f >= 500 && f < 615 ? sm(F.SWUNG - 6, F.SWUNG + 10, f) * (1 - sm(590, 612, f)) : 0;
      surge = f >= 615 && f < 737 ? (f < F.GENTLY + 4 ? sm(F.BRAKED, F.GENTLY + 4, f) : 1 - sm(F.PUNCHED + 6, 737, f)) : 0; spin = f < 578 ? p[0] : -p[2];
      pitch = f >= F.PUNCHED - 4 && f < F.PUNCHED + 14 ? -0.06 * Math.sin(Math.PI * (f - F.PUNCHED + 4) / 18) : 0; }
    else if (hill) { const u = (f - 743) / 95, s0 = lerp(-22, 18, u), osc = Math.sin(u * Math.PI * 2 * 4.5); const x = HILL[0] + s0 + 1.8 * osc;
      p = [x, hillY(x), -1.8]; hd = 0; pitch = -Math.atan(SLOPE) + 0.1 * osc; surge = 0.5 + 0.5 * Math.cos(u * Math.PI * 2 * 4.5); spin = x; }
    else if (round) { const wv = sm(F.WAVE - 2, F.FOUNTAIN + 6, f); const x = f < F.WAVE - 2 ? lerp(RB[0] - 26, RB[0] - 11, e3((f - 838) / (F.WAVE - 840))) : lerp(RB[0] - 11, RB[0] - 0.5, wv);
      p = [x, 0.6 * Math.sin(Math.PI * wv) + 0.5 * wv, -1.8 * (1 - wv)]; hd = 0; roll = Math.PI * wv; side = -1; surge = f < F.WAVE - 2 ? sm(F.ROUND, F.WAVE - 2, f) : 1; spin = f < F.WAVE ? x : RB[0] - 11;
      if (f >= 1249) { p = [RB[0] - 0.5, 0.5, 0]; roll = Math.PI; } }
    else vis = false;
    TRK.visible = vis; TRK.position.set(...p); TRK.rotation.set(0, hd, 0);
    PIV.position.set(0, 0, side * 0.95); PIV.rotation.set(-side * roll, 0, pitch); BODY.position.set(0, 0, -side * 0.95);
    if (round && roll > Math.PI / 2) { PIV.position.set(0, 0, 0); BODY.position.set(0, 0, 0); PIV.rotation.set(roll, 0, 0); TRK.position.y = p[1] + 2.0 * Math.sin(roll) + 3.0 * sm(Math.PI / 2, Math.PI, roll); }
    WHEELS.forEach((w) => { w.rotation.z = -spin / 0.55; });
    // milk inside (seen through the x-ray shell): slides forward/back as one wave
    const xray = (f >= F.MILK0 - 6 && f < 192) || (f >= F.SWUNG - 8 && f < 737) || hill || (round && f < 1003) || (yard && f >= F.SAWED - 6 && f < 375);
    HOLO.visible = xray; MILK.visible = xray && !(yard && f < F.LESS);
    MILK.position.set(0.25 * surge + 0.0, -0.3 - 0.05 * Math.abs(surge), 0.35 * sway * side); MILK.rotation.set(0.4 * sway, 0, -0.35 * surge);
    WALLS.forEach((w, k) => { w.visible = yard && f >= F.SAWED - 6 && f < F.EVERY + 6 + k * 5 ? true : (f >= 1166 && f < 1249 && f >= F.PUT + k * 8); w.position.y = (f >= 1166 && f < 1249) ? 2.5 * (1 - e3((f - F.PUT - k * 8) / 10)) : 0; });
    LID.position.y = 1.0 + (f >= TOTAL - 4 ? 0.9 * (f - TOTAL + 4) : 0); LID.rotation.z = f >= TOTAL - 4 ? (f - TOTAL + 4) * 0.5 : 0;
    // ---------- Pratt: in the cab (seat), outside in the yard and at the fountain ----------
    const cab = new THREE.Vector3(2.6, 0.95, 0.45); TRK.updateMatrixWorld(true); const cw = BODY.localToWorld(cab.clone());
    let pp = { x: cw.x, y: cw.y, z: cw.z, yaw: hd + Math.PI / 2, seat: 0.5 }, pmode = 'sit';
    if (yard && f < 375) { pp = { x: DY[0] - 1.0, y: 0, z: DY[2] + 2.2, yaw: Math.PI * 0.9 }; pmode = 'stand'; }
    if (yard && f >= 1166) { pp = { x: DY[0] - 0.4, y: 0, z: DY[2] + 2.0, yaw: Math.PI * 0.95 }; pmode = 'stand'; }
    if (round && f >= F.FOUNTAIN + 6 && f < 1003) { pp = { x: RB[0] - 3.6, y: 0.3, z: 1.4, yaw: 1.2 }; pmode = 'stand'; }
    if (f >= 1249) { pp = { x: RB[0] - 3.4, y: 0.3, z: 2.0, yaw: 1.4 }; pmode = 'stand'; }
    const pk = [[0, 'sit', { expr: 'whistle' }], [F.MILK0 - 2, 'sit', { expr: 'shock', R: [0.5, -0.4, 'open'] }], [F.SHOVED, 'sit', { expr: 'scared', sweat: true }],
      [192, 'hammer', { expr: 'grin', R: [0.4, 0.4, 'hammer'] }], [F.LESS - 6, 'pointUp', { expr: 'gloat', talk: true }], [F.GALLONS - 2, 'hips', { expr: 'proud' }], [375, 'sit', { expr: 'smile' }],
      [F.SWUNG - 4, 'sit', { expr: 'shock' }], [F.TWO, 'sit', { expr: 'scared', sweat: true }], [F.BRAKED - 3, 'sit', { expr: 'nervous', sweat: true }], [F.PUNCHED, 'sit', { expr: 'shock' }],
      [743, 'sit', { expr: 'dazed' }], [F.HORSE, 'sit', { expr: 'scared', sweat: true }], [838, 'sit', { expr: 'nervous' }], [F.WAVE, 'sit', { expr: 'scared' }], [F.FOUNTAIN + 6, 'shrug', { expr: 'dazed' }],
      [1166, 'hammer', { expr: 'stern', R: [0.4, 0.4, 'hammer'] }], [F.WALL2 + 10, 'point', { expr: 'grin', talk: true }], [1249, 'shrug', { expr: 'dazed' }], [F.UPSIDE, 'facepalm', { expr: 'pained' }]];
    const pA = T.act(f, pk, { seed: 4, blink: blink(4) }); if (pmode === 'sit' && pA.opts) pA.opts.mode = 'sit'; if (pmode === 'stand' && pA.opts && pA.opts.mode === 'sit') pA.opts.mode = 'stand';
    PRATT.set(pA, { ...pp, visible: !exp && (pmode === 'stand' || (vis && roll < 1.2)) });
    // ---------- Margo: VIP seat at the back of the tank ----------
    const vs = BODY.localToWorld(new THREE.Vector3(-3.8, 1.4, 0)); let mp = { x: vs.x, y: vs.y, z: vs.z, yaw: hd + Math.PI / 2, mode: 'sit', expr: 'happy', look: 0.2 };
    if (round && roll > 1.2) { mp = { x: vs.x, y: vs.y - 1.2, z: vs.z, yaw: hd + Math.PI / 2, mode: 'sit', expr: 'happy' }; }
    if (yard && f < 375) mp = { x: DY[0] + 4, y: 0, z: DY[2] + 2.5, yaw: -2.6, mode: 'stand', expr: 'neutral' };
    if (yard && f >= 1166) mp = { x: DY[0] + 3.4, y: 0, z: DY[2] + 2.2, yaw: -2.4, mode: 'stand', expr: 'happy' };
    if (f < 192) mp.expr = f > F.MILK0 ? 'shock' : 'happy';
    MARGO.set(f, { ...mp, visible: !exp });
    if (MARGO.root && round && roll > 1.2) { MARGO.root.rotation.z = Math.PI; MARGO.root.position.y = vs.y + 0.2; } else if (MARGO.root) MARGO.root.rotation.z = 0;
    // ---------- town people ----------
    if (town) K.set.extrasFrame(f, EXTRAS, T); EXTRAS.forEach((e) => { e.r.root.visible = town; });
    PED.forEach((c, k) => { const ac = T.act(f, [[0, 'walk', { expr: 'neutral' }], [F.SHOVED - 6 + k * 3, 'shock', { expr: 'shock' }], [F.CROSSING, 'panic', { expr: 'scared' }]], { seed: 50 + k, blink: blink(50 + k), phase: (f / 30 * 1.5) % 1 });
      const z = f < F.SHOVED - 6 ? lerp(-4, 4, (f + k * 30) / 260) : lerp(-4, 4, (F.SHOVED - 6 + k * 30) / 260); c.set(ac, { x: 1.2 + k * 1.0, y: ac.opts.mode === 'shock' ? 0.3 * Math.sin(Math.PI * clamp((f - F.SHOVED + 6) / 12, 0, 1)) : 0, z: z + (f > F.SHOVED ? (k ? 1 : -1) * 1.2 * sm(F.SHOVED, F.SHOVED + 10, f) : 0), yaw: 0.1, visible: f < 192 }); });
    PED.tl.forEach((t) => t.set(f < F.CROSSING + 10 ? 'red' : 'green'));
    BIN.rotation.z = f >= F.PUNCHED + 6 ? -1.4 * e3((f - F.PUNCHED - 6) / 8) : 0; BIN.position.x = 4.3 + (f >= F.PUNCHED + 6 ? 0.8 * e3((f - F.PUNCHED - 6) / 8) : 0);
    // ---------- x-ray explainer ----------
    const stop = (g) => sm(F.SQUEEZES - 4, F.SQUEEZES + 10, g) - 0.0;
    XA.g.visible = XB.g.visible = exp; const wA = stop(f), osc = Math.sin((f - F.SQUEEZES) * 0.25) * Math.exp(-Math.max(0, f - F.SQUEEZES) / 20);
    XA.milk.position.set(0.8 * wA * (f > F.SQUEEZES ? 0.8 + 0.4 * osc : 1), -0.35, 0); XA.milk.rotation.z = -0.4 * wA * (0.8 + 0.3 * osc); XA.g.position.x = EXP[0] + 0.5 * wA * (1 - Math.exp(-Math.max(0, f - F.SQUEEZES) / 6));
    XB.parts.forEach((m, k) => { m.position.y = -0.35 + 0.06 * Math.sin(f * 0.5 + k) * wA; m.rotation.z = -0.06 * wA * Math.sin(f * 0.3 + k); });
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const TB = (m = 0.6) => { const a = BODY.localToWorld(new THREE.Vector3(4.2, 0, 0)), b = BODY.localToWorld(new THREE.Vector3(-4.4, 3.4, 0)); return [[a.x, a.y, a.z], [b.x, b.y, b.z], [a.x, a.y + 0.5, a.z + m], [b.x, b.y, b.z - m]]; };
    if (sh(0, 50)) {             // 1. hook: the milk truck brakes at the red light (wide from the corner, traffic light in front)
      cam = K.fit([...TB(), [-4.6, 3.2, -4.6], [-4.6, 0, -4.6]], { yaw: lerp(40, 46, u), pitch: 6, fov: 44 * K.push(u, 0.04), margin: 1.05, maxDist: 14 });
    } else if (sh(50, 97)) {     // 2. "The milk didn't": x-ray side view, the milk wave crashes forward, the truck lurches (punch + shake)
      cam = ofs(K.fit(TB(0.2), { yaw: 88, pitch: 4, fov: 40 * K.punch(f, F.DIDNT, 0.1, 6), margin: 1.1, maxDist: 11 }), [...K.shake(f, F.MILK0, 0.05, 7), 0]);
    } else if (sh(97, 150)) {    // 3. eight tons shove it into the crossing (low, head-on, people jump)
      cam = { pos: [17, 1.2, -3.2], look: [p[0], 1.6, -1.8], fov: 44 }; dof = { focus: Math.abs(17 - p[0]), cinf: 5 };
    } else if (sh(150, 192)) {   // 4. ...right across the crossing (crane up, follow)
      cam = K.fit([...TB(), [1.2, 0, -4], [2.2, 0, 4]], { yaw: lerp(110, 130, e3(u)), pitch: lerp(14, 26, u), fov: 44, margin: 1.05, maxDist: 15 });
    } else if (sh(192, 250)) {   // 5. that morning: Pratt saws out every wall (yard, x-ray tank)
      cam = K.fit([...TB(0.2), [pp.x, 0, pp.z], [pp.x, 1.9, pp.z]], { yaw: lerp(80, 72, u), pitch: 10, fov: 42, margin: 1.05, maxDist: 12 });
    } else if (sh(250, 290)) {   // 6. inside the tank: the walls come out (insert on the x-ray)
      const c = TANK.localToWorld(new THREE.Vector3(0, 0, 0)); cam = { pos: [c.x + 2.0, c.y + 1.2, c.z + 4.2], look: [c.x, c.y, c.z], fov: 42 * K.punch(f, F.TANK, 0.08, 6) }; dof = { focus: 4.7, cinf: 9 };
    } else if (sh(290, 375)) {   // 7. "More milk, less wall!" Pratt, proud, nine hundred extra gallons (full shot)
      cam = K.fit([[pp.x, 0, pp.z], [pp.x, 2.0, pp.z], ...TB(0.2)], { yaw: lerp(100, 110, u), pitch: 8, fov: 40 * K.punch(f, F.GALLONS, 0.08, 6), margin: 1.1, maxDist: 12 });
    } else if (sh(375, 469)) {   // 8. Margo rides in the back, she only wants to see the city (follows the truck out, city on the horizon)
      const a = BODY.localToWorld(new THREE.Vector3(-3.8, 1.4, 0)); cam = { pos: [a.x - 4.5, a.y + 1.6, a.z + 3.2], look: [a.x + 2, a.y + 0.6, a.z], fov: 46 }; dof = { focus: 5.5, cinf: 5 };
    } else if (sh(469, 530)) {   // 9. the first corner (wide from above the crossing)
      cam = { pos: [lerp(-13, -11, u), 7.0, 6.2], look: [p[0] + 1.5, 0.8, p[2] - 1.0], fov: 52 };
    } else if (sh(530, 615)) {   // 10. two wheels, like a skateboarder (low, head-on-ish, x-ray milk swings)
      cam = { pos: [lerp(2.6, 2.2, u), 1.4, -19], look: [p[0], 1.6, p[2]], fov: 48 * K.punch(f, F.SKATE, 0.08, 6) };
    } else if (sh(615, 665)) {   // 11. Pratt brakes gently (inside-ish: over the hood at Pratt)
      cam = { pos: [3.4, 2.4, p[2] - 9], look: [1.8, 1.6, p[2]], fov: 46 * K.push(u, 0.05) };
    } else if (sh(665, 743)) {   // 12. the milk punches the truck forward like a giant fist (side, shake, the bin flies)
      cam = ofs({ pos: [-5.6, 1.7, lerp(-27, -29, u)], look: [2.4, 1.4, -28.5], fov: 60 * K.punch(f, F.FIST, 0.1, 6) }, [...K.shake(f, F.PUNCHED + 4, 0.05, 7), 0]);
    } else if (sh(743, 800)) {   // 13. down Cheese Hill (wide, from down the hill, cheese shops)
      cam = { pos: [p[0] + 11, p[1] + 2.4, 5.0], look: [p[0], p[1] + 1.6, -1.8], fov: 48 };
    } else if (sh(800, 838)) {   // 14. rocking horse, nine times (side x-ray)
      cam = K.fit(TB(0.3), { yaw: 92, pitch: 6, fov: 42 * K.punch(f, F.NINE7, 0.08, 6), margin: 1.15, maxDist: 12 });
    } else if (sh(838, 880)) {   // 15. the roundabout (high wide: fountain, buildings)
      cam = K.fit([...TB(), [RB[0] + 3, 3.5, 0], [RB[0] - 3, 0, 3]], { yaw: lerp(95, 85, u), pitch: lerp(38, 30, u), fov: 50, margin: 1.0, maxDist: 12 });
    } else if (sh(880, 940)) {   // 16. one giant wave rolls the truck into the fountain (low wide, shake on the splash)
      cam = ofs({ pos: [RB[0] - 7, 3.2, 16.5], look: [RB[0] - 4, 1.8, 0], fov: 48 }, [...K.shake(f, F.FOUNTAIN, 0.06, 7), 0]); cam.fov *= K.punch(f, F.FOUNTAIN, 0.1, 6);
    } else if (sh(940, 1003)) {  // 17. so why don't real milk trucks do this? (wide on the upside-down truck, Pratt dazed)
      cam = K.fit([[RB[0] - 5, 0, -3], [RB[0] + 4, 3.5, 3], [pp.x, 1.9, pp.z]], { yaw: lerp(70, 80, u), pitch: 12, fov: 44 * K.push(u, 0.05), margin: 1.05, maxDist: 15 });
    } else if (sh(1003, 1068)) { // 18. explainer: real tanks have walls inside, full of holes (x-ray stage, orbit)
      cam = K.fit([[EXP[0] - 2.6, 0.4, EXP[2] - 3], [EXP[0] + 2.6, 3.4, EXP[2] + 3]], { yaw: lerp(60, 80, u), pitch: 14, fov: 42, margin: 1.0, maxDist: 12 });
    } else if (sh(1068, 1166)) { // 19. little splashes instead of one giant wave (both tanks brake: side view)
      cam = K.fit([[EXP[0] - 2.8, 0.4, EXP[2] - 4], [EXP[0] + 3.2, 3.4, EXP[2] + 4]], { yaw: lerp(55, 45, u), pitch: 12, fov: 42 * K.punch(f, F.GIANT, 0.06, 6), margin: 1.0, maxDist: 12 });
    } else if (sh(1166, 1249)) { // 20. Pratt puts every wall back: "More wall, less fountain." (yard, walls drop into the x-ray tank)
      cam = K.fit([[pp.x, 0, pp.z], [pp.x, 2.0, pp.z], ...TB(0.2)], { yaw: lerp(70, 80, u), pitch: 10, fov: 42, margin: 1.05, maxDist: 12 });
    } else {                     // 21. Margo finally sees the city — upside down (fountain, ends on the lid pop + splash)
      const a = new THREE.Vector3(); MARGO.root.getWorldPosition(a); cam = ofs(K.fit([[a.x - 1.2, a.y - 1, a.z], [a.x + 1.2, a.y + 1, a.z], [RB[0] - 4, 0, 1], [RB[0] + 3, 3.5, 0]], { yaw: lerp(150, 140, u), pitch: 8, fov: 44 * K.punch(f, TOTAL - 4, 0.08, 4), margin: 1.1, maxDist: 13 }), [...K.shake(f, TOTAL - 4, 0.05, 7), 0]);
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 4 };
    // ---------- effects ----------
    if (f >= F.STOPPED && f < F.STOPPED + 20) K.puff(f, F.STOPPED, p[0] + 2.9, p[2], 8, 0.4);
    if (f >= F.PUNCHED + 4 && f < F.PUNCHED + 24) K.puff(f, F.PUNCHED + 4, 1.8, -29, 10, 0.5);
    if (round && f >= F.FOUNTAIN - 2) { K.steam(f, [RB[0], 1.0, 0], { rate: 14, size: 0.8, rise: 2.2, drift: [0, 0], color: '#f4f8ff', seed: 2 }); if (f < F.FOUNTAIN + 20) K.puff(f, F.FOUNTAIN, RB[0], 0, 14, 1.2, '#ffffff'); }
    if (round) K.steam(f, [RB[0], 3.5, 0], { rate: 4, size: 0.25, rise: 0.5, drift: [0, 0], color: '#dff4ff', seed: 5 });   // fountain spray
    if (f >= TOTAL - 4) K.puff(f, TOTAL - 4, RB[0] - 0.5, 0, 12, 1.0, '#fbf8f0');
    if (yard && f >= 1166) K.sparks(f, 1166, 1249, () => { const w = TANK.localToWorld(new THREE.Vector3(-0.6 + 0.6 * Math.sin(f * 0.1), 0.9, 0.6)); return [w.x, w.y, w.z]; }, { dir: [0, 1, 0.5], spread: 1, rate: 8, speed: 2, life: 10, seed: 4 });
    if (yard && f >= F.SAWED - 4 && f < F.TANK + 10) K.sparks(f, F.SAWED - 4, F.TANK + 4, () => { const w = TANK.localToWorld(new THREE.Vector3(-1.2, 0.9, 0.6)); return [w.x, w.y, w.z]; }, { dir: [0, 1, 0.3], spread: 1, rate: 6, speed: 1.5, life: 10, seed: 8 });
    if (hill) K.steam(f, [p[0] - 3, p[1] + 0.4, -1.8], { rate: 4, size: 0.5, rise: 0.3, drift: [-0.5, 0], color: '#d8c8a8', seed: 6 });
    K.mist(f, 186, 12); K.mist(f, 463, 12); K.mist(f, 731, 12); K.mist(f, 832, 12); K.mist(f, 997, 12); K.mist(f, 1160, 12); K.mist(f, 1243, 12);
    // ---------- graphics ----------
    K.badge(f, F.RED, 'RED LIGHT', { sx: 0.45, sy: 0.18 }, { icon: 'warn', f1: F.MILK0 - 2 });
    K.badge(f, F.EIGHT, '8 TONS OF MILK', { sx: 0.45, sy: 0.18 }, { icon: 'weight', f1: 190 });
    K.badge(f, F.EVERY, 'WALLS: SAWED OUT', { sx: 0.45, sy: 0.18 }, { icon: 'x', f1: 288 });
    K.badge(f, F.NINE, '+900 GALLONS', { sx: 0.45, sy: 0.18 }, { icon: 'up', f1: 373 });
    K.badge(f, F.CITY, "MARGO'S WISH: THE CITY", { sx: 0.45, sy: 0.18 }, { icon: 'check', f1: 467 });
    K.badge(f, F.TWO, 'CORNER: 2 WHEELS', { sx: 0.45, sy: 0.18 }, { icon: 'warn', f1: 613 });
    K.badge(f, F.PUNCHED, 'BRAKE: TRUCK GOES FASTER', { sx: 0.45, sy: 0.18 }, { icon: 'x', f1: 741 });
    K.badge(f, F.NINE7, 'ROCKS: 9', { sx: 0.45, sy: 0.18 }, { icon: 'warn', f1: 836 });
    K.badge(f, F.FOUNTAIN, 'IN THE FOUNTAIN', { sx: 0.45, sy: 0.2 }, { style: 'stamp', f1: 1001 });
    K.badge(f, F.HOLES, 'WALLS WITH HOLES', { sx: 0.45, sy: 0.18 }, { icon: 'check', f1: F.SQUEEZES - 2 });
    K.badge(f, F.SPLASHES, 'LITTLE SPLASHES, NOT ONE WAVE', { sx: 0.45, sy: 0.18 }, { icon: 'drop', f1: 1164 });
    K.badge(f, F.WALL2, 'MORE WALL, LESS FOUNTAIN', { sx: 0.45, sy: 0.18 }, { style: 'stamp', f1: 1247 });
    K.emote(f, F.MILK0, 'bang', PRATT, { dur: 22 });
    K.emote(f, F.CITY - 6, 'heart', () => { const v = new THREE.Vector3(); MARGO.root.getWorldPosition(v); return [v.x, v.y + 1.4, v.z]; }, { dur: 28 });
    K.emote(f, F.TWO, 'sweat', PRATT, { dur: 24 });
    K.emote(f, F.HORSE, 'stars', PRATT, { dur: 26 });
    K.emote(f, F.WHY, 'stars', PRATT, { dur: 30 });
    K.emote(f, F.UPSIDE + 4, 'heart', () => { const v = new THREE.Vector3(); MARGO.root.getWorldPosition(v); return [v.x, v.y + 0.6, v.z]; }, { dur: 30 });
    // ---------- light: sunny morning town -> golden yard -> night-blue x-ray stage ----------
    let L;
    if (exp) L = K.light('night', { az: 120, el: 40, exposure: 1.35, ink: 0.5 });
    else if (yard) L = K.light('morning', { az: 60, el: 18, exposure: 1.1, ink: 0.5, sat: 0.9 });
    else L = K.light('golden', { az: 130, el: 34, exposure: 1.08, ink: 0.5, sat: 0.9, shadowExt: 30 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
