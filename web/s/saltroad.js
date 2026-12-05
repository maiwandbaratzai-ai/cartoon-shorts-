// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Trucks Throw Salt on Icy Roads" — invented story, engine 2: Remove It and See (SCRIPTS.md §000), 64 s TikTok.
// Mayor Glitter ("Keep it sparkly!") hates the gray slush, bans road salt, locks the salt trucks away and hides the key in a
// snowman — on Winter Parade day, in a town on one giant hill. By ten the roads are glass (Grandpa Ole walks to the bakery
// and arrives at the fire station), by eleven the mail truck does figure eights, then the number nine bus slides down Main
// Street sideways honking like a nervous goose. Sand blows into the cinnamon rolls; forty hair dryers black out the town; the
// mayor slides past her office on her belly. Salt doesn't heat ice: it sneaks into the thin wet skin on top and salty water
// won't freeze until it's much colder (two ice cubes prove it). At 4:59 the town digs up the snowman, the salt trucks roar
// downhill, the parade is gray, slushy and on time — and Dumpling the pig finally gets his sled ride: the mayor's float,
// straight into the pond (ends on the splash).
import { TOTAL, LINES, wf } from './saltroad_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const SL = 0.1;                                    // street slope (rad): +x is downhill
const GY = (x) => -Math.tan(SL) * x;               // street surface height at x
let THREE, F = {}, TER, WAT, MAY, OLE, MAIL, BAKER, TOWN = [], PIG, BUS, MAILT, TRUCKS = [], FLOAT, ICE, SLUSH, SNOWMAN, KEY, SHEDDOOR, DRYERS = [], SAND = [], CUBES = {}, XR = {}, LAMPS = [], WINLIT = [], SLED;
const SHED = [-26, -4.2], POND = 46;
const H = (x, z) => (TER ? TER.h(x, z) : 0) + GY(x);

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { BANNED: W(0, 'banned'), SALT0: W(0, 'salt'), NOON: W(0, 'noon'), BUS0: W(0, 'bus'), SKATE: W(0, 'ice'), PARADE: W(1, 'parade'), FIVE: W(1, 'five'), HILL: W(1, 'hill'),
      MORNING: W(2, 'morning'), FROWNED: W(2, 'frowned'), SLUSH: W(2, 'slush'), KEEP2: W(2, 'keep'), LOCKED: W(3, 'locked'), TRUCKS3: W(3, 'trucks'), HID: W(3, 'hid'), KEY: W(3, 'key'), SNOWMAN: W(3, 'snowman'),
      DUMPLING: W(4, 'dumpling'), SLED4: W(4, 'sled'), NOBODY: W(4, 'nobody'), TEN: W(5, 'ten'), GLASS: W(5, 'glass'), OLE: W(5, 'ole'), WALKED: W(5, 'walked'), BAKERY: W(5, 'bakery'), ARRIVED: W(5, 'arrived'), FIRE: W(5, 'fire'),
      ELEVEN: W(6, 'eleven'), MAILT: W(6, 'mail'), FIGURE: W(6, 'figure'), WAVED: W(6, 'waved'), TWICE: W(6, 'twice'), WORSE: W(7, 'worse'), NINE: W(7, 'nine'), SLID: W(7, 'slid'), SIDEWAYS: W(7, 'sideways'), HONK: W(7, 'honking'), GOOSE: W(7, 'goose'),
      SAND: W(8, 'sand'), BLEW: W(8, 'blew'), ROLLS: W(8, 'rolls'), DRYERS: W(9, 'dryers'), FORTY: W(9, 'forty'), POWER: W(9, 'power'), OUT: W(9, 'out'),
      KEEP10: W(10, 'keep'), SLIDING: W(10, 'sliding'), OFFICE: W(10, 'office'), BELLY: W(10, 'belly'), PINCH: W(11, 'pinch'), BEAT: W(11, 'beat'),
      HEAT: W(12, 'heat'), SNEAKS: W(12, 'sneaks'), SKIN: W(12, 'skin'), FREEZE: W(13, 'freeze'), COLDER: W(13, 'colder'), SLUSH13: W(13, 'slush'),
      CUBES: W(14, 'cubes'), SALTED: W(14, 'salted'), PLAIN: W(14, 'plain'), SWEATS: W(14, 'sweats'), PUDDLE: W(14, 'puddle'),
      FIFTY: W(15, 'fifty'), DUG: W(15, 'dug'), ROARED: W(15, 'roared'), WENT: W(16, 'went'), GRAY: W(16, 'gray'), TIME: W(16, 'time'),
      DUMP17: W(17, 'dumpling'), RIDE: W(17, 'ride'), FLOAT: W(17, 'float'), POND: W(17, 'pond') };
    F.SPLASH = TOTAL - 6;
    // ================= a snowy hillside town: Main Street runs downhill to a pond =================
    TER = N.terrain({ w: 240, d: 200, hills: 2.4, colors: ['#f2f5fa', '#e2eaf4', '#c8d2e0'], keep: [[-70, 70, -11, 16]], seed: 14, y: -0.35 });
    TER.mesh.rotation.z = -SL;
    N.mountains({ radius: 175, count: 12, h: 60, arc: [Math.PI * 1.05, Math.PI * 1.95], seed: 6, snow: 0.35 });
    const St = K.group(sc); St.rotation.z = -SL; S.street({ len: 130, width: 7, sidewalk: 4, x0: 0, crossings: [-12, 18] }, St);
    // ice sheet (glass) + gray slush lumps (morning, and again after the salt)
    ICE = K.slab(-60, 60, 0.012, 0.03, -3.5, 3.5, K.glass({ color: '#bfe2ff', opacity: 0.5 }), St, false);
    SLUSH = K.group(St); for (let i = 0; i < 160; i++) { const x = -60 + hash(i) * 120, z = (hash(i + 1) - 0.5) * 6.6; K.sphere(0.25 + hash(i + 2) * 0.35, K.mat('grime', ['#8a8a8e', '#7a7470', '#9a9a9e'][i % 3], { amt: 0.4 }), x, 0.0, z, SLUSH, 1.4, 0.25, 1); }
    // snowbanks along the sidewalks
    for (let i = 0; i < 70; i++) { const x = -64 + i * 1.9, s = -1; K.sphere(0.7 + hash(i) * 0.4, K.mat('plaster', '#f4f7fc', { amt: 0.05 }), x, GY(x) + 0.1, s * (3.9 + hash(i + 3) * 0.3), sc, 1.4, 0.45, 0.8); }
    // the shops (north side), stepped down the hill on stone plinths
    const shops = [['CITY HALL', '#c8a06a', -36], ['SALT SHED', null, -26], ['SLED RENTAL', '#4a7aa8', -17], ['BAKERY', '#d8b080', -8], ['TOYS', '#c0684a', 1], [null, '#a85a44', 10], ['POST', '#b8603e', 19], ['FIRE STATION', '#c0392b', 28], ['DINER', '#d0906a', 37]];
    shops.forEach(([nm, c, x], k) => { if (nm === 'SALT SHED') return; const b = S.building({ w: 7.6, d: 7, floors: nm === 'CITY HALL' ? 3 : 2, color: c, kind: k % 2 ? 'plaster' : 'brick', gable: ['bell', 'pitched', 'step', 'flat'][k % 4], shop: nm, shutters: '#2a4a6a', flowers: false, awning: nm ? [['#c0392b', '#2a6a3a', '#2a62c8', '#f08a24'][k % 4], '#f4efe4'] : null, seed: k + 120 }, sc);
      const yb = GY(x - 3.8); b.position.set(x, yb, -7.8); K.rbox(7.8, yb - GY(x + 3.8) + 0.6, 7.2, 0.05, K.mat('rock', '#7a7a80', { detail: 0.4 }), x, (yb + GY(x + 3.8)) / 2 - 0.3, -11.4, sc);
      for (let i = 0; i < 9; i++) { const ic = K.cyl(0.0, 0.07, 0.3 + hash(i + k) * 0.4, K.paint('#e8f4ff', { rough: 0.05, metal: 0.2 }), x - 3.5 + i * 0.85, 0, -7.7, sc, 6); ic.rotation.x = Math.PI; ic.position.y = yb + (nm === 'CITY HALL' ? 9 : 6) - 0.05; }
      const wl = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.2), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc870').multiplyScalar(1.2), toneMapped: false })); wl.position.set(x, yb + 4.5, -7.72); wl.userData.ndSkip = true; wl.visible = false; sc.add(wl); WINLIT.push(wl);
      const wr = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.12, 8, 20), K.toon({ color: '#2a6a3a', kind: 'fabric', amt: 0.3 })); wr.position.set(x + 2.6, yb + 2.2, -7.6); sc.add(wr); K.sphere(0.08, K.paint('#c0392b'), x + 2.6, yb + 1.8, -7.5, sc); });
    // the salt shed with big doors and a SALT sign; salt trucks inside
    { const g = K.group(sc); g.position.set(SHED[0], GY(SHED[0] - 4), -7.8); K.rbox(8, 4.2, 7, 0.08, K.mat('wood', '#7a5a3a', { detail: 0.5 }), 0, 2.1, -3.5, g); const rf = K.cyl(0.01, 5.4, 2.2, K.mat('wood', '#5a3a22'), 0, 4.2, -3.5, g, 4); rf.rotation.y = Math.PI / 4; rf.scale.z = 0.75;
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.9), S.textMat('SALT', { bg: '#f2c230', fg: '#1a1a1a', w: 600, h: 140 })); sg.position.set(0, 3.6, 0.05); g.add(sg);
      SHEDDOOR = [-1, 1].map((s) => { const d = K.group(g); d.position.set(s * 3.0, 0, 0.06); K.rbox(3.0, 3.0, 0.12, 0.04, K.mat('wood', '#a8402a', { detail: 0.4 }), -s * 1.5, 1.5, 0, d); K.rbox(3.0, 0.14, 0.14, 0.03, K.mat('wood', '#e8dcc0'), -s * 1.5, 1.5, 0.04, d); const x1 = K.rbox(3.6, 0.12, 0.13, 0.03, K.mat('wood', '#e8dcc0'), -s * 1.5, 1.5, 0.05, d); x1.rotation.z = s * 0.8; return d; });
      const lk = K.rbox(0.25, 0.3, 0.12, 0.04, K.gold(), 0, 1.4, 0.25, g); SHEDDOOR.lock = lk; }
    for (let k = 0; k < 2; k++) { const t = S.car({ kind: 'van', color: '#f08a24', seed: k }, sc); const plow = K.rbox(0.25, 0.8, 2.4, 0.05, K.paint('#f2c230'), 2.5, 0.6, 0, t.g); void plow; K.cyl(0.6, 0.4, 0.9, K.paint('#c8c8cc'), -1.4, 1.6, 0, t.g, 14); const lb = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.4), S.textMat('SALT', { bg: '#f08a24', fg: '#ffffff', w: 300, h: 90, border: false })); lb.position.set(0, 1.0, 0.87); t.g.add(lb); TRUCKS.push(t); }
    // snowman with the key (and a top hat), snowy trees, lamp posts, benches, a sled rack ("NO PIGS")
    SNOWMAN = K.group(sc); { const sn = K.mat('plaster', '#f8fbff', { amt: 0.05 }); K.sphere(0.6, sn, 0, 0.55, 0, SNOWMAN); K.sphere(0.45, sn, 0, 1.4, 0, SNOWMAN); K.sphere(0.32, sn, 0, 2.05, 0, SNOWMAN);
      for (const s of [-1, 1]) K.sphere(0.04, K.paint('#1a1a1a'), s * 0.11, 2.12, 0.29, SNOWMAN); const nose = K.cyl(0.0, 0.05, 0.25, K.paint('#f08a24'), 0, 2.05, 0.32, SNOWMAN, 8); nose.rotation.x = Math.PI / 2;
      K.cyl(0.25, 0.25, 0.04, K.paint('#1a1a1a'), 0, 2.32, 0, SNOWMAN, 18); K.cyl(0.17, 0.17, 0.35, K.paint('#1a1a1a'), 0, 2.33, 0, SNOWMAN, 18); const sc2 = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.07, 8, 20), K.toon({ color: '#c0392b', kind: 'fabric' })); sc2.rotation.x = Math.PI / 2; sc2.position.y = 1.78; SNOWMAN.add(sc2); }
    SNOWMAN.position.set(-22, GY(-22) + 0.12, -5.0);
    KEY = K.group(sc); { const kr = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 8, 16), K.gold()); KEY.add(kr); K.rbox(0.25, 0.04, 0.03, 0.01, K.gold(), 0.17, 0, 0, KEY); K.rbox(0.03, 0.06, 0.03, 0.01, K.gold(), 0.26, -0.04, 0, KEY); }
    for (let k = 0; k < 24; k++) { const x = -60 + k * 5.2 + hash(k) * 2, z = -16 - (k % 3) * 3; const t = S.tree({ h: 4 + hash(k) * 2, seed: k + 3, colors: ['#e8eef6', '#2f5a3a', '#f4f7fc', '#3a6a44'] }); t.position.set(x, H(x, z), z); }
    for (let k = 0; k < 16; k++) { const x = -56 + k * 7.4, z = 22 + (k % 3) * 3; const t = S.tree({ h: 3.6 + hash(k + 9) * 2, seed: k + 30, colors: ['#e8eef6', '#2f5a3a', '#f4f7fc'] }); t.position.set(x, H(x, z), z); }
    for (const x of [-30, -12, 6, 24, 40]) { const l = S.streetLamp(sc, true); l.position.set(x, GY(x) + 0.15, -5.4); }
    { const r = K.group(sc); r.position.set(-15.2, GY(-15.2) + 0.15, -5.2); for (let k = 0; k < 5; k++) { const sl = K.rbox(0.5, 0.06, 1.4, 0.04, K.paint(['#c0392b', '#2a62c8', '#f2c230', '#2a8a4a', '#c0392b'][k]), -1.0 + k * 0.5, 0.5, 0, r); sl.rotation.z = 1.2; }
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.45), S.textMat('SLEDS · NO PIGS', { bg: '#f4ead2', fg: '#c0392b', w: 400, h: 110 })); sg.position.set(0, 1.4, 0.3); r.add(sg); }
    { const bn = S.board('WINTER PARADE|TODAY 5 PM', 2.6, 1.3, { frame: '#2a62c8', bg: '#f4ead2', fg: '#c0392b' }, sc); bn.position.set(-3, GY(-3) - 0.2, -5.4); bn.rotation.y = 0.15; }
    N.scatter({ x0: -70, x1: 70, z0: -40, z1: -10.5, h: H, kinds: { pebble: 600, twig: 500, stone: 120, dry: 900 }, avoid: shops.map(([, , x]) => [x - 4, x + 4, -15, -7]), clump: true, seed: 8 });
    N.scatter({ x0: -70, x1: 70, z0: 10.5, z1: 40, h: H, kinds: { pebble: 400, twig: 300, stone: 60, dry: 600 }, clump: true, seed: 9 });
    // the pond at the bottom of the hill (open water, ice floes, reeds)
    WAT = N.water({ x: POND + 6, z: 0, w: 14, d: 14, y: GY(POND + 6) + 0.06, waves: 0.05 }); WAT.mesh.rotation.z = -SL;
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; N.rock({ x: POND + 6 + Math.cos(a) * 7.2, y: GY(POND + 6 + Math.cos(a) * 7.2), z: Math.sin(a) * 7.2, size: 0.5 + hash(i) * 0.5, seed: i, moss: false, color: '#9aa0aa' }); }
    for (let i = 0; i < 6; i++) K.cyl(0.6 + hash(i) * 0.5, 0.6 + hash(i) * 0.5, 0.08, K.paint('#eef6ff', { rough: 0.1 }), POND + 3 + hash(i + 1) * 6, GY(POND + 3 + hash(i + 1) * 6) + 0.05, (hash(i + 2) - 0.5) * 9, sc, 7);
    // ================= vehicles =================
    BUS = K.group(sc); { const y = K.paint('#f2c230'); K.rbox(8.0, 2.2, 2.4, 0.3, y, 0, 1.55, 0, BUS); for (let k = 0; k < 7; k++) K.rbox(0.8, 0.7, 2.44, 0.05, K.paint('#1f2a36', { rough: 0.05, metal: 0.4 }), -3.0 + k * 1.0, 2.0, 0, BUS);
      K.rbox(0.05, 1.0, 2.0, 0.05, K.paint('#1f2a36', { rough: 0.05, metal: 0.4 }), 4.02, 1.95, 0, BUS); K.rbox(8.1, 0.1, 2.46, 0.03, K.paint('#1a1a1a'), 0, 1.0, 0, BUS);
      const nm = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.5), S.textMat('9', { bg: '#1a1a1a', fg: '#ffb030', w: 120, h: 60, border: false })); nm.position.set(4.04, 2.65, 0); nm.rotation.y = Math.PI / 2; BUS.add(nm);
      const sd = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.4), S.textMat('MAIN ST LINE', { bg: '#f2c230', fg: '#1a1a1a', w: 500, h: 60, border: false })); sd.position.set(0, 1.25, 1.22); BUS.add(sd);
      BUS.userData.wh = []; for (const x of [-2.6, 2.6]) for (const z of [-1.2, 1.2]) { const w = K.cyl(0.5, 0.5, 0.3, K.paint('#1a1a1a', { rough: 0.6 }), x, 0.5, z, BUS, 18); w.rotation.x = Math.PI / 2; w.position.set(x, 0.5, z); BUS.userData.wh.push(w); } }
    MAILT = S.car({ kind: 'van', color: '#f4f4f0', seed: 3 }, sc); { const lb = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), S.textMat('MAIL', { bg: '#2a62c8', fg: '#ffffff', w: 300, h: 76, border: false })); lb.position.set(0, 1.1, 0.87); MAILT.g.add(lb); const st = K.rbox(1.6, 0.12, 0.02, 0.01, K.paint('#c0392b'), 0, 0.85, 0.87, MAILT.g); void st; }
    // the mayor's sparkly parade float (pink, glitter, a giant snowflake)
    FLOAT = K.group(sc); { const pk = K.paint('#f08ab8', { rough: 0.2 }); K.rbox(4.6, 0.9, 2.4, 0.2, pk, 0, 0.8, 0, FLOAT); for (let k = 0; k < 40; k++) K.sphere(0.06, K.paint(['#ffffff', '#f2c230', '#7ad8ff'][k % 3], { rough: 0.1, metal: 0.6 }), -2.2 + hash(k) * 4.4, 1.27, -1.1 + hash(k + 1) * 2.2, FLOAT);
      const fl = K.group(FLOAT); fl.position.set(0, 2.4, 0); for (let k = 0; k < 6; k++) { const arm = K.rbox(0.12, 1.6, 0.08, 0.03, K.paint('#f4fbff', { rough: 0.05, metal: 0.4 }), 0, 0, 0, fl); arm.rotation.z = k * Math.PI / 3; } FLOAT.userData.flake = fl;
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.5), S.textMat('KEEP IT SPARKLY', { bg: '#f08ab8', fg: '#ffffff', w: 600, h: 90, border: false })); sg.position.set(0, 0.8, 1.22); FLOAT.add(sg);
      for (const x of [-1.7, 1.7]) for (const z of [-1.1, 1.1]) { const w = K.cyl(0.32, 0.32, 0.2, K.paint('#1a1a1a'), x, 0.33, z, FLOAT, 14); w.rotation.x = Math.PI / 2; w.position.set(x, 0.33, z); } }
    // forty hair dryers on a long cord; the sand bucket; a cinnamon-roll tray
    for (let k = 0; k < 14; k++) { const d = K.group(sc); K.rbox(0.28, 0.16, 0.14, 0.05, K.paint(['#f08ab8', '#7ad8ff', '#f2c230', '#ffffff'][k % 4], { rough: 0.2 }), 0, 0, 0, d); K.cyl(0.05, 0.05, 0.2, K.paint('#2a2a30'), -0.05, -0.2, 0, d, 8); const n2 = K.cyl(0.07, 0.07, 0.12, K.paint('#2a2a30'), 0.18, 0, 0, d, 10); n2.rotation.z = Math.PI / 2; DRYERS.push(d); }
    for (let k = 0; k < 90; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.025, 5, 4), K.paint('#d8b070')); sc.add(m); SAND.push(m); }
    SLED = K.rbox(0.7, 0.08, 1.4, 0.04, K.paint('#c0392b'), 0, 0, 0, sc);
    // ================= explainer: macro ice + two ice cubes on a plate =================
    XR.g = K.group(sc); XR.g.position.set(0, 0, 135);
    { const bg = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.MeshBasicMaterial({ color: '#0a1830', fog: false })); bg.position.set(0, 2, -5); bg.userData.ndSkip = true; XR.g.add(bg);
      const tb = K.rbox(6, 0.3, 3, 0.05, K.mat('wood', '#7a4a2a'), 0, 0.7, 0, XR.g); void tb;
      const iceB = K.rbox(2.2, 0.8, 1.4, 0.06, K.glass({ color: '#cfe8ff', opacity: 0.7 }), -1.3, 1.25, 0, XR.g); XR.iceB = iceB;
      XR.skin = K.rbox(2.2, 0.06, 1.4, 0.03, new THREE.MeshBasicMaterial({ color: new THREE.Color('#5ac8ff').multiplyScalar(1.3) }), -1.3, 1.68, 0, XR.g);
      XR.grains = []; for (let k = 0; k < 16; k++) { const gr = K.rbox(0.06, 0.06, 0.06, 0.01, K.paint('#ffffff'), 0, 0, 0, XR.g); XR.grains.push(gr); }
      const pl = K.cyl(0.9, 0.8, 0.05, K.paint('#f4f0e4'), 1.8, 0.85, 0, XR.g, 28); void pl;
      XR.cubeA = K.rbox(0.45, 0.45, 0.45, 0.06, K.glass({ color: '#d8f0ff', opacity: 0.75 }), 1.45, 1.12, 0, XR.g); XR.cubeB = K.rbox(0.45, 0.45, 0.45, 0.06, K.glass({ color: '#d8f0ff', opacity: 0.75 }), 2.15, 1.12, 0, XR.g);
      XR.pud = K.cyl(0.3, 0.3, 0.01, K.paint('#8ac8f0', { rough: 0.02, metal: 0.3 }), 1.45, 0.9, 0, XR.g, 24);
      for (const [t, x] of [['SALTED', 1.45], ['PLAIN', 2.15]]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.18), S.textMat(t, { bg: '#0a1830', fg: '#ffd24a', w: 200, h: 60, border: false })); l.position.set(x, 1.6, 0.3); XR.g.add(l); }
      XR.trace = K.trace([[-2.4, 1.72, 0.72], [-1.3, 1.74, 0.72], [-0.2, 1.72, 0.72]], { parent: XR.g, color: '#7ae8ff', r: 0.025 }); }
    // lamps (4): two warm street pools (on at dusk), the parade float, the explainer
    LAMPS = [K.lamp(-24, GY(-24) + 4.5, -4.5, { color: '#ffc070', intensity: 10, distance: 14, glowS: 0.01 }), K.lamp(20, GY(20) + 4.5, -4.5, { color: '#ffc070', intensity: 10, distance: 14, glowS: 0.01 }), K.lamp(POND - 4, GY(POND) + 4, 2, { color: '#ffb0d0', intensity: 10, distance: 12, glowS: 0.01 }), K.lamp(0, 4, 139, { color: '#bcd8ff', intensity: 10, distance: 12, glowS: 0.01 })];
    // ================= cast =================
    MAY = K.stick({ jacket: '#f08ab8', pants: '#2a2a40', hat: 'tophat', hatColor: '#f4f4f0', scarf: '#c0392b', glasses: '#f2c230', bowtie: '#7ad8ff', hairStyle: 'curly', hair: '#f2c230', badge: true }, { key: 'mayor' });
    OLE = K.stick({ jacket: '#3a6a4a', pants: '#3a2a1e', hat: 'beanie', hatColor: '#c0392b', moustache: '#f4f4f0', scarf: '#f2c230', glasses: true, hairStyle: 'short', hair: '#e8e4dc', vest: '#7a4a2a' }, { key: 'ole' });
    MAIL = K.stick({ jacket: '#2a62c8', pants: '#1e2a40', hat: 'cap', cap: '#2a62c8', tie: '#c0392b', moustache: '#3a2418', belt: '#2a1a12' }, { key: 'mail' });
    BAKER = K.stick({ jacket: '#f4f0e4', pants: '#3a3a40', hat: 'chef', bowtie: '#c0392b', apron: '#f4ead2', moustache: '#8a5a34', build: 'stout' }, { key: 'baker' });
    TOWN = S.extras(6, { x0: -20, len: 30, z: 4.6, spread: 1, seed: 50, stillShare: 1 });
    PIG = K.animal('pig', { name: 'dumpling', scale: 1.15 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s); WAT.update(f);
    const xr = f >= 1263 && f < 1614;
    const morning = f >= 171 && f < 468, dusk = f >= 1614;
    const iceOn = f < 171 || (f >= 468 && f < F.ROARED + 20);
    ICE.visible = iceOn; SLUSH.visible = morning || f >= F.ROARED + 10;
    // ---------- vehicles ----------
    const place = (g, x, z, yaw, lift = 0) => { g.position.set(x, GY(x) + lift, z); g.rotation.set(0, yaw, 0); g.rotateOnWorldAxis(new THREE.Vector3(0, 0, 1), -SL); };
    // the bus: hook (spinning slide) and L7 (sideways slide down Main Street)
    { let vis = false, x = 0, z = 0, yaw = 0;
      if (f < 103) { vis = true; const t = f / 30; x = -6 + t * t * 2.2 + t * 2; z = 0.8 * Math.sin(t * 2); yaw = t * 1.1 + 0.3; }
      else if (f >= 749 && f < 896) { vis = true; const t = (f - 749) / 30; x = -24 + t * 4.2 + t * t * 1.2; z = 0.5 * Math.sin(t * 1.5); yaw = Math.PI / 2 + 0.15 * Math.sin(t * 3); }
      BUS.visible = vis; if (vis) place(BUS, x, z, yaw); BUS.userData.x = x; BUS.userData.z = z; }
    // the mail truck: figure eights (lemniscate) around x = 14
    { const vis = f >= 625 && f < 749; MAILT.g.visible = vis; if (vis) { const t = (f - 625) / 30 * 1.4; const x = 14 + 5 * Math.sin(t), z = 2.2 * Math.sin(2 * t); const dx = 5 * Math.cos(t), dz = 4.4 * Math.cos(2 * t); place(MAILT.g, x, z, -Math.atan2(dz, dx)); MAILT.wheels && MAILT.wheels.forEach((w) => { w.rotation.z = -f * 0.4; }); } }
    // salt trucks: in the shed, then roaring downhill spraying salt at 4:59
    TRUCKS.forEach((t, k) => { const go = f >= F.ROARED - 6; const u = (f - F.ROARED + 6) / 30; const x = go ? SHED[0] + 1 + u * 7 + k * -5 : SHED[0] - 2 + k * 3.4, z = go ? (k ? -1.6 : 1.6) : -9.5; t.g.visible = f >= 1614 || f < 342; place(t.g, x, z, 0, 0); if (go && t.g.visible) K.sparks(f, F.ROARED - 6, TOTAL, [x - 2.2, GY(x) + 1.2, z], { dir: [-0.5, 0.6, 0], rate: 6, speed: 2.5, color: '#ffffff' }); });
    SHEDDOOR.forEach((d, s) => { const open = f < F.LOCKED - 4 ? 1 : f >= F.ROARED - 20 ? 1 : 1 - sm(F.LOCKED - 4, F.LOCKED + 8, f); d.rotation.y = (s ? -1 : 1) * open * 1.4; }); SHEDDOOR.lock.visible = f >= F.LOCKED + 8 && f < F.ROARED - 20;
    // the float: parade at dusk, then Dumpling rides it into the pond
    { const vis = f >= 1726; FLOAT.visible = vis; let x = 8 + (f - 1726) * 0.03; if (f >= F.RIDE - 6) { const t = (f - F.RIDE + 6) / 30; x = 8 + (F.RIDE - 6 - 1726) * 0.03 + t * t * 6 + t * 4; } x = Math.min(x, POND + 3); const sink = f >= F.SPLASH - 4 ? Math.min(0.8, (f - F.SPLASH + 4) * 0.08) : 0; place(FLOAT, x, 0, 0, -sink); FLOAT.userData.flake.rotation.z = f * 0.05; FLOAT.userData.x = x; }
    // ---------- props ----------
    SNOWMAN.visible = f < F.DUG + 10; SNOWMAN.position.y = GY(-22) + 0.12 - (f >= F.DUG - 4 ? sm(F.DUG - 4, F.DUG + 10, f) * 2.6 : 0);
    { let kp = null; if (f >= F.HID - 6 && f < F.SNOWMAN + 8) { const v = new THREE.Vector3(); MAY.hands.R.getWorldPosition(v); kp = [lerp(v.x, -22, sm(F.KEY, F.SNOWMAN + 4, f)), lerp(v.y, GY(-22) + 1.4, sm(F.KEY, F.SNOWMAN + 4, f)), lerp(v.z, -4.6, sm(F.KEY, F.SNOWMAN + 4, f))]; } else if (f >= F.DUG && f < F.ROARED) { const v = new THREE.Vector3(); OLE.hands.R.getWorldPosition(v); kp = [v.x, v.y + 0.05, v.z]; }
      KEY.visible = !!kp; if (kp) { KEY.position.set(...kp); KEY.rotation.set(0, f * 0.1, 0.3); } }
    DRYERS.forEach((d, k) => { const vis = f >= F.DRYERS - 8 && f < 1263; d.visible = vis; const x = -9 + k * 0.6; d.position.set(x, GY(x) + 0.9 + 0.05 * Math.sin(f * 0.8 + k), -2.6 + (k % 2) * 0.3); d.rotation.set(0, 0, -0.3); });
    if (f >= F.DRYERS && f < F.OUT) K.steam(f, [-5, GY(-5) + 0.9, -1.8], { rate: 8, life: 30, size: 0.7, rise: 0.2, drift: [0, 0.5], color: '#ffffff', seed: 3, alpha: 0.4 });
    if (f >= F.OUT && f < F.OUT + 8) K.sparks(f, F.OUT, F.OUT + 6, [-1, GY(-1) + 0.9, -2.5], { dir: [0, 1, 0], rate: 12, speed: 3 });
    SAND.forEach((m, k) => { const t = (f - F.SAND - (k % 30) * 0.6) / 30; m.visible = f >= F.SAND && f < 984 && t > 0 && t < 1.8; if (!m.visible) return; const v0 = [-11, GY(-11) + 1.4, -1.0]; m.position.set(v0[0] + t * (1.8 + hash(k) * 1.6), v0[1] + t * 1.6 - t * t * 0.8 + hash(k + 1) * 0.4, v0[2] - t * (3.0 + hash(k + 2) * 2)); });
    WINLIT.forEach((w) => { w.visible = dusk || (f >= 984 && f < F.OUT); });
    SLED.visible = f >= F.RIDE - 10; { const v = PIG.root.position; SLED.position.set(v.x, v.y - 0.02, v.z); SLED.rotation.set(0, Math.PI / 2, -SL); }
    // ---------- the pig ----------
    { let x = -15.5, z = -3.6, y = null, yaw = -0.3, mode = 'stand', expr = 'happy', look = 0;
      if (f < 103) { x = 2; z = 3.4; yaw = -1.2; mode = 'run'; expr = 'shock'; }
      else if (f < 348) { x = -20; z = 3.6; yaw = -2.6; mode = 'stand'; expr = 'neutral'; }
      else if (f < 468) { mode = f < F.NOBODY ? 'beg' : 'sit'; expr = f < F.NOBODY ? 'happy' : 'sad'; }
      else if (f < 1726) { x = 12; z = 4.6; yaw = -2.0; mode = f >= 749 && f < 896 ? 'jump' : 'stand'; expr = f >= 749 && f < 896 ? 'shock' : 'happy'; }
      else if (f < F.RIDE - 6) { x = 6; z = 3.2; yaw = 1.2; mode = 'beg'; expr = 'happy'; }
      else { const fx = FLOAT.userData.x; x = fx - 0.6; z = 0; y = GY(fx) + 1.3 - (f >= F.SPLASH - 4 ? Math.min(0.8, (f - F.SPLASH + 4) * 0.08) : 0); yaw = Math.PI / 2; mode = 'sit'; expr = 'happy'; }
      PIG.set(f, { mode, x, y: y ?? GY(x) + 0.15, z, yaw, expr, look }); PIG.root.visible = !xr; }
    // ---------- people ----------
    { let x = -19, z = -2.4, yaw = 0.6, k, y = null, vis = !xr;
      if (f < 103) { x = -2; z = 3.0; yaw = -0.9; k = [[0, 'scared', { expr: 'scared' }], [F.SKATE, 'shock', { expr: 'shock' }]]; }
      else if (f < 171) { x = -8; z = -3.2; yaw = 0.3; k = [[103, 'point', { expr: 'nervous' }]]; }
      else if (f < 348) { x = -21; z = -2.6; yaw = -0.4; k = [[171, 'idle', { expr: 'neutral' }], [F.FROWNED - 3, 'cross', { expr: 'angry' }], [F.KEEP2 - 3, 'pointUp', { expr: 'gloat', talk: true }], [F.LOCKED - 3, 'push', { expr: 'stern' }], [F.HID - 3, 'reach', { expr: 'smug', R: [0.8, 0.1, 'open'] }]]; if (f < F.LOCKED - 10) { x = -14; z = 1.0; } }
      else if (f < 896) vis = false;
      else if (f < 984) { x = -11.6; z = -0.6; yaw = -2.2; k = [[896, 'throw', { expr: 'excited' }], [F.ROLLS - 3, 'facepalm', { expr: 'pained' }]]; }
      else if (f < 1073) { x = -10.4; z = -1.2; yaw = 0.2; k = [[984, 'cheer', { expr: 'grin' }], [F.OUT - 2, 'shock', { expr: 'shock' }]]; }
      else if (f < 1185) { const u = sm(F.SLIDING - 10, 1180, f); x = lerp(-40, -26, u); z = 2.4; yaw = Math.PI / 2; y = GY(x) + 0.1; k = [[1073, 'fall', { expr: 'yell', talk: true }]]; }
      else if (f < 1263) { x = -6.6; z = 0.4; yaw = 0.4; k = [[1185, 'show', { expr: 'confused', R: [0.6, -0.35, 'cup'] }]]; }
      else if (f < 1614) vis = false;
      else if (f < 1726) { x = -20.5; z = -2.2; yaw = 0.4; k = [[1614, 'idle', { expr: 'sad' }], [F.ROARED, 'facepalm', { expr: 'pained' }]]; }
      else { x = FLOAT.userData.x + 0.8; z = 0.2; yaw = Math.PI / 2; y = GY(x) + 1.25 - (f >= F.SPLASH - 4 ? Math.min(0.8, (f - F.SPLASH + 4) * 0.08) : 0); k = [[1726, 'wave', { expr: 'smile' }], [F.RIDE, 'shock', { expr: 'shock' }], [F.POND, 'scared', { expr: 'scared' }]]; }
      if (k) MAY.set(T.act(f, k, { seed: 2, blink: blink(2) }), { x, y: y ?? GY(x), z, yaw }); MAY.root.visible = vis && !!k; }
    { let x = -9, z = 2.4, yaw = Math.PI / 2, k = [[0, 'idle', { expr: 'neutral' }]], vis = false, y = null;
      if (f >= 468 && f < 625) { vis = true; const u = sm(F.WALKED - 6, F.FIRE + 4, f); x = lerp(-10, 28, e3(u)); z = 3.0; yaw = Math.PI / 2; k = [[468, 'walk', { expr: 'neutral' }], [F.WALKED + 6, 'panic', { expr: 'scared' }], [F.FIRE, 'shrug', { expr: 'confused' }]]; if (f >= F.FIRE) { x = 28; z = 3.0; yaw = 0.3; } }
      else if (f >= 1614 && f < 1726) { vis = true; x = -22.6; z = -3.4; yaw = 0.8; k = [[1614, 'dig', { expr: 'excited' }], [F.DUG + 6, 'show', { expr: 'grin', R: [0.6, -0.4, 'open'] }]]; }
      else if (f >= 1726) { vis = true; x = 10 + (f - 1726) * 0.0; z = 4.2; yaw = -2.6; k = [[1726, 'cheer', { expr: 'grin' }], [F.POND, 'shock', { expr: 'shock' }]]; }
      if (vis) OLE.set(T.act(f, k, { seed: 5, blink: blink(5), phase: (f / 30 * 1.6) % 1 }), { x, y: y ?? GY(x) + 0.15, z, yaw }); OLE.root.visible = vis && !xr; }
    { const vis = f >= 625 && f < 749; if (vis) { const p = MAILT.g.position; MAIL.set(T.act(f, [[0, 'wave', { expr: 'scared' }], [F.TWICE, 'wave', { expr: 'nervous', sweat: true }]], { seed: 8, blink: blink(8) }), { x: p.x, y: p.y + 1.6, z: p.z + 0.95, yaw: 0 }); } MAIL.root.visible = vis; }
    { const vis = f >= 896 && f < 984; if (vis) BAKER.set(T.act(f, [[896, 'carry', { expr: 'smile', item: 'box' }], [F.BLEW + 4, 'shock', { expr: 'shock', item: 'box' }]], { seed: 9, blink: blink(9) }), { x: -8, y: GY(-8) + 0.15, z: -5.6, yaw: 0.2 }); BAKER.root.visible = vis; }
    TOWN.forEach((e, k) => { const r = e.r, vis = !xr && (f < 171 || f >= 1726 || (f >= 1614 && f < 1726)); r.visible = vis; const x = f >= 1726 ? 2 + k * 2.4 : f >= 1614 ? -24 + k * 1.2 : -6 + k * 2, z = f >= 1726 ? (k % 2 ? 4.4 : -4.4) : 4.4 + (k % 2) * 0.6;
      r.set(T.act(f, f < 171 ? [[0, 'scared', { expr: 'shock' }], [40 + k * 6, 'point', { expr: 'shock' }]] : f < 1726 ? [[0, 'dig', { expr: 'excited' }], [F.DUG + 8, 'cheer', { expr: 'grin' }]] : [[0, 'clap', { expr: 'smile' }], [F.POND, 'shock', { expr: 'shock' }], [F.SPLASH, 'laugh', { expr: 'laugh' }]], { seed: 50 + k, blink: blink(50 + k) }), { x, y: GY(x) + 0.15, z, yaw: f >= 1726 ? (k % 2 ? -2.6 : -0.6) : f >= 1614 ? 0.6 : -2.8 }); r.root.visible = vis; });
    // ---------- explainer ----------
    XR.g.visible = xr; { XR.skin.visible = f >= F.SKIN - 4; XR.trace.show(sm(F.SKIN - 4, F.SKIN + 12, f)); XR.grains.forEach((gr, k) => { const t = clamp((f - F.SNEAKS + 6 - k * 1.5) / 30, 0, 1); gr.position.set(-2.1 + (k % 8) * 0.22, 2.6 - t * 0.95 + (t >= 1 ? -0.04 * k / 16 : 0), -0.4 + Math.floor(k / 8) * 0.5); gr.visible = f >= F.SNEAKS - 6; });
      const melt = sm(F.SWEATS - 6, F.PUDDLE + 10, f); XR.cubeA.scale.set(1 - melt * 0.6, 1 - melt * 0.75, 1 - melt * 0.6); XR.cubeA.position.y = 1.12 - melt * 0.17; XR.pud.scale.setScalar(0.3 + melt * 1.6); XR.pud.visible = f >= F.CUBES; XR.cubeA.visible = XR.cubeB.visible = f >= F.CUBES - 6; }
    // ---------- lamps ----------
    LAMPS[0].base = dusk ? 10 : 0; LAMPS[1].base = dusk ? 10 : 0; LAMPS[2].base = f >= 1726 ? 10 : 0; LAMPS[3].base = xr ? 10 : 0; LAMPS.forEach((l) => { l.light.intensity = l.base; if (l.glow) l.glow.visible = l.base > 0; });
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.05) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P2 = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y, p.z], [p.x, p.y + h, p.z]]; };
    const pp = PIG.root.position, PIGP = [[pp.x - 0.6, pp.y, pp.z - 0.6], [pp.x + 0.6, pp.y + 1.0, pp.z + 0.6]];
    const bx = BUS.userData.x, bz = BUS.userData.z, BUSP = [[bx - 4, GY(bx), bz - 1.3], [bx + 4, GY(bx) + 2.8, bz + 1.3]];
    if (sh(0, 50)) {              // 1. hook: the bus ice-skating down Main Street, the mayor + a pig scrambling (wide, push)
      cam = K.fit([...BUSP, ...P2(MAY), ...PIGP], { yaw: lerp(70, 78, u), pitch: 8, fov: 44 * K.push(u, 0.05), margin: 1.05, maxDist: 10 });
    } else if (sh(50, 103)) {     // 2. follow the spinning bus (track, low)
      cam = K.fit([...BUSP, [bx + 5, GY(bx + 5), bz]], { yaw: lerp(40, 30, u), pitch: 6, fov: 44, margin: 1.12, maxDist: 10 });
    } else if (sh(103, 171)) {    // 3. the Winter Parade at five, down one giant hill (crane down the street)
      cam = { pos: [-34, GY(-34) + lerp(9, 6, e3(u)), 5.5], look: [10, GY(10) + 1.0, -1], fov: 46 }; dof = { focus: 30, cinf: 2 };
    } else if (sh(171, 235)) {    // 4. MIST: that morning — the mayor frowns at the gray slush (full)
      cam = K.fit([...P2(MAY), [-15, GY(-15), 2.6], [-12, GY(-12), -1]], { yaw: lerp(64, 72, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 7 });
    } else if (sh(235, 267)) {    // 5. "Keep it sparkly!" (medium on the mayor, punch)
      cam = K.fit(P2(MAY), { yaw: lerp(60, 66, u), pitch: 4, fov: 38 * K.punch(f, F.KEEP2, 0.14, 6), margin: 1.35, maxDist: 4 });
    } else if (sh(267, 309)) {    // 6. she locks the salt trucks away (wide on the shed doors closing)
      cam = K.fit([...P2(MAY), [SHED[0] - 3.5, GY(SHED[0]) + 4, -7.8], [SHED[0] + 3.5, GY(SHED[0]), -7.8]], { yaw: lerp(74, 82, u), pitch: 6, fov: 44, margin: 1.06, maxDist: 10 });
    } else if (sh(309, 348)) {    // 7. ...and hides the key in a snowman (follow the key, full)
      cam = K.fit([...P2(MAY), [-22, GY(-22), -5], [-22, GY(-22) + 2.6, -5]], { yaw: lerp(56, 64, u), pitch: 6, fov: 42, margin: 1.15, maxDist: 6 });
    } else if (sh(348, 408)) {    // 8. Dumpling the pig only wants one sled ride (full on the pig + the sled rack)
      cam = K.fit([...PIGP, [-15.2 - 1.5, GY(-15.2), -5.2], [-15.2 + 1.5, GY(-15.2) + 1.8, -5.2]], { yaw: lerp(66, 74, u), pitch: 8, fov: 42, margin: 1.2, maxDist: 6 });
    } else if (sh(408, 468)) {    // 9. nobody would lend him a sled ("SLEDS · NO PIGS", push on the sad pig)
      cam = { pos: [pp.x + 0.6, pp.y + 1.1, pp.z + 2.4 - 0.3 * u], look: [pp.x - 0.1, pp.y + 0.7, pp.z - 0.8], fov: 42 }; dof = { focus: 2.5, cinf: 10 };
    } else if (sh(468, 530)) {    // 10. by ten the roads are glass (low, along the shiny street)
      cam = { pos: [lerp(-20, -14, e3(u)), GY(-14) + 0.6, 2.0], look: [10, GY(10) + 0.4, 0], fov: 44 }; dof = { focus: 14, cinf: 3 };
    } else if (sh(530, 625)) {    // 11. Grandpa Ole walks to the bakery... arrives at the fire station (track the slide)
      const p = OLE.root.position; cam = K.fit([[p.x - 1.5, p.y, p.z], [p.x + 1.5, p.y + 1.9, p.z], [p.x + 3, GY(p.x + 3), -4]], { yaw: lerp(80, 74, u), pitch: 8, fov: 44, margin: 1.15, maxDist: 9 }); cam.mb = 0.8;
    } else if (sh(625, 690)) {    // 12. by eleven: the mail truck does figure eights (high wide)
      cam = K.fit([[9, GY(9), -2.4], [19, GY(19), 2.4], [14, GY(14) + 3, 0]], { yaw: lerp(76, 86, u), pitch: lerp(30, 24, u), fov: 44, margin: 1.05, maxDist: 10 });
    } else if (sh(690, 749)) {    // 13. the mailman waves, twice, each time (follow the van, medium)
      const p = MAILT.g.position; cam = K.fit([[p.x - 2.4, p.y, p.z], [p.x + 2.4, p.y + 2.6, p.z]], { yaw: 82, pitch: 8, fov: 42, margin: 1.15, maxDist: 8 });
    } else if (sh(749, 820)) {    // 14. the number nine bus slides sideways (wide, track)
      cam = ofs(K.fit([...BUSP, [bx + 6, GY(bx + 6), 0]], { yaw: lerp(70, 62, u), pitch: 8, fov: 44, margin: 1.08, maxDist: 10 }), [0.02 * Math.sin(f * 1.3), 0.02 * Math.cos(f * 1.7), 0]);
    } else if (sh(820, 896)) {    // 15. honking like a nervous goose (front of the bus coming at the camera, the pig leaps)
      cam = { pos: [bx + 10, GY(bx + 10) + 1.6, 4.6], look: [bx, GY(bx) + 1.6, 0], fov: 44 }; dof = { focus: 10, cinf: 4 };
    } else if (sh(896, 948)) {    // 16. so she tried sand (full on the mayor throwing)
      cam = K.fit([...P2(MAY), ...P2(BAKER), [-9, GY(-9) + 1, -2]], { yaw: lerp(70, 64, u), pitch: 6, fov: 42, margin: 1.12, maxDist: 8 });
    } else if (sh(948, 984)) {    // 17. it blew into the bakery's cinnamon rolls (insert-medium, baker shocked)
      cam = K.fit(P2(BAKER), { yaw: lerp(76, 82, u), pitch: 4, fov: 40 * K.punch(f, F.ROLLS, 0.12, 6), margin: 1.35, maxDist: 4 });
    } else if (sh(984, 1040)) {   // 18. forty hair dryers (glide along the cord)
      cam = { pos: [lerp(-12, -4, e3(u)), GY(-8) + 1.6, 2.6], look: [lerp(-8, -2, e3(u)), GY(-6) + 0.9, -2.4], fov: 42 }; dof = { focus: 5, cinf: 6 };
    } else if (sh(1040, 1073)) {  // 19. the power goes out (wide, shake)
      cam = ofs(K.fit([...P2(MAY), [-9, GY(-9), -7.8], [1, GY(1) + 6, -7.8]], { yaw: lerp(84, 88, u), pitch: 6, fov: 44, margin: 1.05, maxDist: 10 }), shk(F.OUT, 0.04));
    } else if (sh(1073, 1185)) {  // 20. "Keep it sparkly!" — belly-sliding past City Hall (track the mayor)
      const p = MAY.root.position; cam = K.fit([[p.x - 1.4, p.y, p.z], [p.x + 2.4, p.y + 2.0, p.z]], { yaw: lerp(76, 84, u), pitch: 8, fov: 42, margin: 1.15, maxDist: 6 }); cam.mb = 0.7;
    } else if (sh(1185, 1263)) {  // 21. one pinch of salt vs forty hair dryers (insert: a pinch above the glass road)
      cam = K.fit([...P2(MAY), [-8, GY(-8) + 0.9, -2.6], [-5, GY(-5) + 0.9, -2.6]], { yaw: lerp(70, 64, u), pitch: 6, fov: 40 * K.push(u, 0.06), margin: 1.2, maxDist: 5 });
    } else if (sh(1263, 1375)) {  // 22. MIST: macro ice — salt sneaks into the thin wet skin (orbit)
      const g = XR.g.position, a = lerp(-0.3, 0.1, u); cam = { pos: [g.x - 1.3 + Math.sin(a) * 6.0, 2.8, g.z + Math.cos(a) * 6.0], look: [g.x - 1.3, 1.5, g.z], fov: 40 }; dof = { focus: 6, cinf: 6 };
    } else if (sh(1375, 1490)) {  // 23. salty water won't freeze until much colder (closer, push)
      const g = XR.g.position; cam = { pos: [g.x - 1.1, 2.4, g.z + 4.6 - 0.3 * u], look: [g.x - 1.3, 1.5, g.z], fov: 40 }; dof = { focus: 4.6, cinf: 8 };
    } else if (sh(1490, 1614)) {  // 24. two ice cubes: the salted one sweats into a puddle (insert)
      const g = XR.g.position; cam = { pos: [g.x + 1.8, 2.2, g.z + 3.6 - 0.2 * u], look: [g.x + 1.8, 1.2, g.z], fov: 40 }; dof = { focus: 3.7, cinf: 9 };
    } else if (sh(1614, 1680)) {  // 25. MIST: 4:59 — the town digs up the snowman (full, dusk)
      cam = K.fit([...P2(OLE), ...P2(MAY), [-22, GY(-22), -5]], { yaw: lerp(70, 78, u), pitch: 8, fov: 42, margin: 1.12, maxDist: 8 });
    } else if (sh(1680, 1726)) {  // 26. the salt trucks roar downhill (low, trucks coming at the camera)
      const t0 = TRUCKS[0].g.position; cam = { pos: [t0.x + 9, GY(t0.x + 9) + 1.2, 4.2], look: [t0.x, GY(t0.x) + 1.2, 0], fov: 44 }; dof = { focus: 9, cinf: 4 };
    } else if (sh(1726, 1798)) {  // 27. the parade went on: gray, slushy, right on time (wide)
      cam = K.fit([[FLOAT.userData.x - 2.5, GY(FLOAT.userData.x), -2], [FLOAT.userData.x + 2.5, GY(FLOAT.userData.x) + 3.5, 2], ...P2(OLE)], { yaw: lerp(70, 80, u), pitch: 10, fov: 44, margin: 1.05, maxDist: 10 });
    } else if (sh(1798, 1880)) {  // 28. Dumpling finally gets his sled ride: the mayor's float (track it down the hill)
      const fx = FLOAT.userData.x; cam = K.fit([[fx - 2.6, GY(fx), -1.5], [fx + 2.6, GY(fx) + 3.6, 1.5]], { yaw: lerp(64, 56, u), pitch: 8, fov: 44, margin: 1.1, maxDist: 10 }); cam.mb = 0.7;
    } else {                      // 29. straight into the pond — ends on the splash
      cam = ofs(K.fit([[POND - 2, GY(POND), -3], [POND + 4, GY(POND) + 3.0, 3], ...PIGP], { yaw: lerp(70, 64, u), pitch: 10, fov: 44 * K.punch(f, F.SPLASH, 0.14, 6), margin: 1.05, maxDist: 10 }), shk(F.SPLASH, 0.05));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 4 };
    if (f >= F.SPLASH - 2) K.steam(f, [POND + 2, GY(POND + 2) + 0.3, 0], { rate: 18, life: 40, size: 1.0, rise: 2.0, color: '#ffffff', seed: 7, alpha: 0.85 });
    K.mist(f, 165, 12); K.mist(f, 1257, 12); K.mist(f, 1608, 12);
    if (!xr) K.leaves(f, cam.look, { area: 14, count: 120, colors: ['#ffffff', '#f4f8ff'], fall: 0.5 });
    // ---------- graphics ----------
    K.badge(f, F.BANNED, 'SALT: BANNED', { sx: 0.42, sy: 0.17 }, { style: 'stamp', icon: 'x', f1: 103 });
    K.badge(f, F.FIVE, 'PARADE 5:00 PM', { sx: 0.42, sy: 0.17 }, { icon: 'clock', f1: 171 });
    K.badge(f, F.TEN, '10:00 AM · GLASS', { sx: 0.42, sy: 0.17 }, { icon: 'clock', f1: 625 });
    K.badge(f, F.ELEVEN, '11:00 AM', { sx: 0.42, sy: 0.17 }, { icon: 'clock', f1: 749 });
    K.badge(f, F.FORTY, '40 HAIR DRYERS', { sx: 0.42, sy: 0.17 }, { icon: 'bolt', f1: 1073 });
    K.badge(f, F.SKIN, 'THIN WET SKIN', { sx: 0.42, sy: 0.17 }, { icon: 'drop', f1: 1375 });
    K.badge(f, F.FREEZE, 'SALTY WATER: NO FREEZE', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: 1490 });
    K.badge(f, F.FIFTY, '4:59 PM', { sx: 0.42, sy: 0.17 }, { icon: 'clock', f1: 1726 });
    K.badge(f, F.TIME, 'RIGHT ON TIME', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'check', f1: 1798 });
    K.emote(f, F.FROWNED, 'anger', MAY, { dur: 28 });
    K.emote(f, F.SLED4, 'heart', () => [pp.x, pp.y + 1.2, pp.z], { dur: 28 });
    K.emote(f, F.FIRE, 'q', OLE, { dur: 26 });
    K.emote(f, F.ROLLS, 'bang', BAKER, { dur: 24 });
    K.emote(f, F.OUT, 'stars', MAY, { dur: 26 });
    K.emote(f, F.RIDE, 'heart', () => [pp.x, pp.y + 1.2, pp.z], { dur: 28 });
    // ---------- light: crisp morning, bright noon, cool explainer, dusk with warm lamps ----------
    let Lt;
    if (xr) Lt = K.light('night', { az: 120, el: 50, exposure: 1.2, ink: 0.4, cardTint: '#e0e8ff' });
    else if (dusk) Lt = K.light('golden', { az: 75, el: 6, exposure: 1.05, sat: 0.85, ink: 0.5, sun: '#ff9a60', skyHor: '#ff9a7a', skyTop: '#4a4a8a' });
    else if (morning) Lt = K.light('morning', { az: 70, el: 22, exposure: 1.0, ink: 0.5 });
    else Lt = K.light('day', { az: 65, el: 38, exposure: f >= F.OUT && f < 1185 ? 0.9 : 1.0, ink: 0.5, sat: 0.85 });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
