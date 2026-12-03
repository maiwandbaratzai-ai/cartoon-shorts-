// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Road Line Glitter: The Worst Diamond Heist" — invented story, engine 6: The Heist (SCRIPTS.md §000). TikTok, 64 s.
// Carla's gang robs the road-paint depot for forty sacks of "diamonds" — the sparkly stuff the truck sprinkles on fresh road
// lines ("Littering money!"). Twitch cuts the fence, Carla grabs the sacks, Bongo the monkey lookout (wants one, for a ring)
// eats a sandwich. That night the town paints Highway Six with plain paint. Getaway at midnight, headlights off ("Nobody sees
// the dark!"): nine seconds, then a mailbox, a cornfield and a birthday cake; headlights on — the new lines are still
// invisible. One sack has a hole: twelve miles of "diamonds" like a leaky salt shaker. Sheriff Dot switches on her headlights
// and a glowing trail lights up all the way to the hideout. They were tiny glass balls: light goes in, bounces off the back,
// comes straight home to the driver, like a cat's eyes in a flashlight. Carla sighs in Dot's car; Bongo gets his glass ring.
// Real why: road-marking paint is dusted with glass beads that retroreflect headlights back to the driver.
import { TOTAL, LINES, wf } from './glowlines_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, CARLA, TWITCH, DOT, BONGO, CAT, VAN, PCAR, PTRUCK, SACKS = [], CSACK, TRAIL = [], TRAILM = {}, BEAMS = {}, NEWL = [], OLDM, NEWM, XR = {}, MAILBOX, CORN = [], CAKE, RING, SPRK = [], BEADS = [], FLASH, CATEYES = [];
const DEP = [-62, -9];      // depot yard (north side)
const HIDE = [62, 9];       // the hideout barn (south side)
const STN = [-70, 9];       // sheriff's station (south side)
const NEWX = -40;           // Highway Six repainted (plain paint) from here on
const LZ = -1.75;           // the van's lane
const H = (x, z) => (TER ? TER.h(x, z) : 0);

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene, N = K.nature;
    const W = (l, w) => wf(l, w);
    F = { ROBBED: W(0, 'robbed'), TRUCK0: W(0, 'truck'), FORTY: W(0, 'forty'), DIAMONDS: W(0, 'diamonds'), BONGO: W(1, 'bongo'), ONE1: W(1, 'one'), RING: W(1, 'ring'),
      EVERY: W(2, 'every'), SPRINKLED: W(2, 'sprinkled'), LINES2: W(2, 'lines'), LITTER: W(3, 'littering'), PLAN: W(3, 'plan'), TWITCH: W(4, 'twitch'), CARLA4: W(4, 'carla'), BONGO4: W(4, 'bongo'),
      SAME: W(5, 'same'), PAINTED: W(5, 'painted'), PLAIN: W(5, 'plain'), GETAWAY: W(6, 'getaway'), OFF: W(6, 'off'), NOBODY: W(6, 'nobody'), NINE: W(7, 'nine'),
      ATE: W(8, 'ate'), MAILBOX: W(8, 'mailbox'), CORNFIELD: W(8, 'cornfield'), CAKE: W(8, 'cake'), SWITCHED: W(9, 'switched'), STILL: W(9, 'still'), HOLE: W(10, 'hole'),
      TWELVE: W(11, 'twelve'), TRICKLED: W(11, 'trickled'), SALT: W(11, 'salt'), STATION: W(12, 'station'), DOT: W(12, 'dot'), HEAD12: W(12, 'headlights'),
      GLOWING: W(13, 'glowing'), HIDEOUT: W(13, 'hideout'), HERES: W(14, 'heres'), WERENT: W(14, 'werent'), GLASS14: W(14, 'glass'), GOES: W(15, 'goes'), BOUNCES: W(15, 'bounces'), HOME: W(15, 'home'), DRIVER: W(15, 'driver'),
      CATS: W(16, 'cats'), FLASHL: W(16, 'flashlight'), THATS: W(17, 'thats'), GLOW17: W(17, 'glow'), STOLE: W(18, 'stole'), SIGHED: W(18, 'sighed'), DOTS: W(18, 'dots'), GOT: W(19, 'got'), BEAD: W(19, 'bead'), HAPPIER: W(19, 'happier') };
    F.XR0 = 1384; F.XR1 = 1505;
    // ================= Highway Six at night: farmland, cornfield, fences, trees, mountains, the moon =================
    TER = N.terrain({ w: 240, d: 120, hills: 1.8, colors: ['#3e5230', '#4a5c34', '#5a5236'], keep: [[-110, 110, -5.5, 5.5], [DEP[0] - 12, DEP[0] + 12, -18, -3], [HIDE[0] - 9, HIDE[0] + 9, 3, 18], [STN[0] - 9, STN[0] + 9, 3, 16], [-24, 0, 3, 16], [2, 12, 3, 9]], seed: 81 });
    const G = K.group();
    const asph = K.mat('rock', '#34343a', { detail: 1.0, amt: 0.2, grime: 0.4 });
    K.slab(-110, 110, -0.1, 0.02, -3.6, 3.6, asph, G, false); for (const s of [-1, 1]) K.slab(-110, 110, -0.1, 0.0, s > 0 ? 3.6 : -5.2, s > 0 ? 5.2 : -3.6, K.mat('dirt', '#5a4a36', { detail: 0.4 }), G, false);
    // lines: the old part (beaded = glows in light), the repainted part (plain)
    OLDM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff6d8').multiplyScalar(1.25) }); NEWM = K.paint('#8a8a84', { rough: 0.9 });
    const yOld = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd040').multiplyScalar(1.2) }), yNew = K.paint('#7a6a3a', { rough: 0.9 });
    for (let x = -109; x < 110; x += 6) { const old = x < NEWX; const m = K.slab(x, x + 3, 0.021, 0.03, -0.09, 0.09, old ? yOld : yNew, G, false); void m; }
    for (const z of [-3.35, 3.35]) { K.slab(-110, NEWX, 0.021, 0.03, z - 0.07, z + 0.07, OLDM, G, false); K.slab(NEWX, 110, 0.021, 0.03, z - 0.07, z + 0.07, NEWM, G, false); }
    N.scatter({ x0: -110, x1: 110, z0: -58, z1: 58, h: H, kinds: { grass: 22000, grass2: 10000, flower: 700, flowerW: 500, pebble: 1500, stone: 160, twig: 500, fern: 300, mushroom: 80, leaf: 600 }, avoid: [[-111, 111, -5.4, 5.4], [-24, 0, 3, 16], [DEP[0] - 12, DEP[0] + 12, -18, -3]], clump: true, seed: 82 });
    for (let k = 0; k < 30; k++) { const x = -105 + k * 7.1 + hash(k) * 3, z = (k % 2 ? 1 : -1) * (12 + hash(k + 5) * 16); const t = S.tree({ h: 4 + hash(k + 2) * 2.5, seed: k + 120, colors: ['#2f4a26', '#3a5a2a', '#26402a'] }, G); t.position.set(x, H(x, z), z); }
    for (let x = -105; x < 105; x += 2.4) { if (x > DEP[0] - 13 && x < DEP[0] + 13) continue; const z = -6.2; K.cyl(0.05, 0.06, 1.0, K.mat('wood', '#6a4a2a'), x, H(x, z), z, G, 6); K.slab(x, x + 2.4, H(x, z) + 0.6, H(x, z) + 0.68, z - 0.03, z + 0.03, K.mat('wood', '#6a4a2a'), G); }
    N.mountains({ radius: 120, count: 12, h: 22, arc: [Math.PI * 0.05, Math.PI * 1.95], seed: 15, rock: '#3a3a4a', rock2: '#2e2e3c' });
    { const m = K.sphere(3.0, new THREE.MeshBasicMaterial({ color: '#fff3c8', fog: false }), 30, 34, -100, sc); m.userData.ndSkip = true; }
    // ---- the paint depot: fence, floodlight, a shed with a sign, stacked sacks ----
    { const D = K.group(G); D.position.set(DEP[0], 0, DEP[1]);
      for (let x = -11; x <= -5; x += 0.25) K.cyl(0.012, 0.012, 2.0, K.chrome(), x, 0, 5.8, D, 4);
      K.slab(-11, -5, 1.95, 2.0, 5.78, 5.82, K.chrome(), D); K.slab(-11, -5, 1.0, 1.04, 5.78, 5.82, K.chrome(), D);
      const sh = S.building({ w: 9, d: 6, floors: 1, color: '#7a8a9a', gable: 'flat', shop: 'ROAD PAINT DEPOT', signBg: '#1f3a6a', signFg: '#ffe8a0', shutters: '#2a3a4a', seed: 61 }, D); sh.position.set(-2, 0, -2);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.6), S.textMat('KEEP OUT|NO DIAMONDS HERE', { bg: '#f2c230', fg: '#1a1a1a', w: 320, h: 120 })); sg.position.set(4, 1.3, 5.9); D.add(sg);
      K.cyl(0.08, 0.1, 5, K.paint('#3a4048', { metal: 0.5 }), 8, 0, 0, D, 10); K.rbox(0.8, 0.4, 0.5, 0.1, K.paint('#2a2a2a'), 8, 5, 0.3, D);
      for (let k = 0; k < 10; k++) K.rbox(2, 0.3, 1.2, 0.05, K.mat('wood', '#8a6a3a'), -8 + (k % 2) * 2.2, 0.15 + Math.floor(k / 2) * 0.32, 2.5, D); }
    // ---- the mailbox, the cornfield, the birthday party, the station, the hideout barn ----
    MAILBOX = K.group(sc); { K.cyl(0.05, 0.05, 1.0, K.mat('wood', '#5a3a22'), 0, 0, 0, MAILBOX, 6); K.rbox(0.28, 0.25, 0.5, 0.1, K.paint('#2a62c8'), 0, 1.1, 0, MAILBOX); const t = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.12), S.textMat('THE PIKES', { bg: '#2a62c8', fg: '#ffffff', w: 160, h: 48, border: false })); t.position.set(0.15, 1.1, 0); t.rotation.y = Math.PI / 2; MAILBOX.add(t); }
    MAILBOX.position.set(-30, 0, 4.0);
    { const C = K.group(G); const stalk = K.toon({ color: '#5a8a30', kind: 'fabric' }), leaf = K.toon({ color: '#6a9a34', kind: 'fabric' }), cob = K.paint('#f2c230', { rough: 0.6 });
      for (let k = 0; k < 420; k++) { const x = -23 + (k % 30) * 0.75 + hash(k) * 0.3, z = 5.4 + Math.floor(k / 30) * 0.75 + hash(k + 1) * 0.3; if (z > 15.5) continue; if (x > -16 && x < -12 && z < 9) continue; const h = 1.8 + hash(k + 2) * 0.6; K.cyl(0.025, 0.035, h, stalk, x, 0, z, C, 5); const l = K.rbox(0.5, 0.02, 0.08, 0.01, leaf, x + 0.2, h * 0.6, z, C); l.rotation.z = 0.4; if (k % 3 === 0) K.sphere(0.05, cob, x + 0.05, h * 0.7, z + 0.04, C, 1, 2.4, 1); } }
    for (let k = 0; k < 14; k++) { const g = K.group(sc); K.cyl(0.025, 0.035, 2.0, K.toon({ color: '#5a8a30', kind: 'fabric' }), 0, -1.0, 0, g, 5); K.sphere(0.05, K.paint('#f2c230'), 0.05, 0.4, 0, g, 1, 2.4, 1); CORN.push(g); }
    { const P = K.group(G); P.position.set(7, 0, 5.8); K.rbox(2.0, 0.08, 1.0, 0.03, K.paint('#f4efe4'), 0, 0.8, 0, P); for (const [a, b] of [[-0.9, -0.4], [0.9, -0.4], [-0.9, 0.4], [0.9, 0.4]]) K.cyl(0.04, 0.04, 0.8, K.mat('wood', '#7a5a3a'), a, 0, b, P, 6);
      const bn = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.45), S.textMat('HAPPY 90TH GRANDPA', { bg: '#e84a6a', fg: '#ffffff', w: 480, h: 90 })); bn.position.set(0, 2.1, -0.6); P.add(bn); for (const x of [-1.2, 1.2]) K.cyl(0.03, 0.03, 2.2, K.mat('wood', '#7a5a3a'), x, 0, -0.6, P, 6);
      for (let k = 0; k < 4; k++) K.sphere(0.2, K.paint(['#e84a6a', '#2a62c8', '#f2c230', '#3a9a4a'][k], { rough: 0.2 }), -1.2 + (k % 2) * 2.4 + (k > 1 ? 0.2 : -0.2), 2.6, -0.6, P, 1, 1.2, 1); }
    CAKE = K.group(sc); { const w = K.paint('#fbf6ea', { rough: 0.4 }), pk = K.paint('#f4a0c0', { rough: 0.4 }); K.cyl(0.35, 0.35, 0.22, w, 0, 0, 0, CAKE, 24); K.cyl(0.26, 0.26, 0.18, pk, 0, 0.22, 0, CAKE, 24); K.cyl(0.17, 0.17, 0.16, w, 0, 0.4, 0, CAKE, 24); for (let k = 0; k < 6; k++) K.cyl(0.012, 0.012, 0.12, K.paint('#2a62c8'), Math.cos(k) * 0.1, 0.56, Math.sin(k) * 0.1, CAKE, 5); }
    CAKE.position.set(7, 0.84, 5.8);
    { const st = S.building({ w: 9, d: 7, floors: 2, color: '#c8b8a0', gable: 'step', shop: "SHERIFF", signBg: '#1f3a6a', signFg: '#ffffff', shutters: '#2a3a4a', flowers: true, seed: 71 }, G); st.position.set(STN[0], 0, STN[1] + 3); st.rotation.y = Math.PI;
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.5), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd890').multiplyScalar(1.0) })); gl.position.set(STN[0], 1.3, STN[1] + 2.94); gl.rotation.y = Math.PI; G.add(gl); }
    { const b = S.building({ w: 8, d: 8, floors: 1, color: '#a8452e', gable: 'pitched', shutters: '#f4efe4', seed: 72 }, G); b.position.set(HIDE[0], 0, HIDE[1] + 2.5); b.rotation.y = Math.PI;
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.6), S.textMat('TOTALLY NOT A HIDEOUT', { bg: '#f4ead2', fg: '#7a1e2a', w: 600, h: 120 })); sg.position.set(HIDE[0], 3.2, HIDE[1] + 2.44); sg.rotation.y = Math.PI; G.add(sg);
      for (let k = 0; k < 4; k++) N.rock({ x: HIDE[0] - 6 + k * 4, y: 0, z: HIDE[1] + 6, size: 0.6, seed: k + 300 }); }
    S.bake(G);
    // ================= the trail of "diamonds" (dull until Dot's headlights hit them) =================
    TRAILM.dull = K.paint('#6a6a70', { rough: 0.4 }); TRAILM.glow = new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff4c0').multiplyScalar(1.5) });
    const geo = new THREE.SphereGeometry(0.035, 6, 4);
    for (let k = 0; k < 420; k++) { const x = -54 + k * 0.27 + hash(k) * 0.15; let z = LZ - 1.2 + (hash(k + 3) - 0.5) * 0.25; if (x > -33 && x < 8) z = LZ - 1.2 + 6.6 * Math.sin(Math.PI * clamp((x + 33) / 41, 0, 1)); if (x > 54) z = LZ - 1.2 + (x - 54) * 1.1;
      const m = new THREE.Mesh(geo, TRAILM.dull); m.position.set(x, 0.05, z); sc.add(m); TRAIL.push(m); }
    // ================= vehicles: the getaway van, the paint truck, Dot's car =================
    VAN = S.car({ kind: 'van', color: '#4a2a5a', seed: 21 }); { const rm = []; VAN.g.children.forEach((m) => { if (m.isMesh && m.position.y > 1.1) rm.push(m); }); rm.forEach((m) => VAN.g.remove(m)); K.rbox(0.06, 0.45, 1.5, 0.02, K.paint('#cfe8f4', { rough: 0.05, metal: 0.3 }), 0.9, 1.3, 0, VAN.g); } { const t = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.4), S.textMat('SPARKLE CLEANERS', { bg: '#4a2a5a', fg: '#f2c230', w: 480, h: 80, border: false })); t.position.set(-0.3, 1.25, 0.86); VAN.g.add(t); }
    for (let k = 0; k < 5; k++) { const s = K.sphere(0.28, K.toon({ color: '#d8c8a0', kind: 'fabric', amt: 0.3 }), -1.0 + (k % 3) * 0.55, 1.95 + Math.floor(k / 3) * 0.3, (k % 2 - 0.5) * 0.5, VAN.g, 1, 1.2, 1); void s; }
    CSACK = K.group(sc); { K.sphere(0.32, K.toon({ color: '#d8c8a0', kind: 'fabric', amt: 0.3 }), 0, 0, 0, CSACK, 1, 1.25, 1); const l = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.18), S.textMat('SPARKLE', { bg: '#d8c8a0', fg: '#2a62c8', w: 168, h: 72, border: false })); l.position.set(0, 0, 0.33); CSACK.add(l); }
    const beam = (len = 9, r = 2.2) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, len, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#fff2c0', transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); m.rotation.z = Math.PI / 2; m.position.x = len / 2; m.userData.ndSkip = true; const g = new THREE.Group(); g.add(m); return g; };
    BEAMS.van = beam(); VAN.g.add(BEAMS.van); BEAMS.van.position.set(2.2, 0.75, 0);
    PCAR = S.car({ kind: 'hatch', color: '#e8e8ec', seed: 22, plate: 'SHERIFF' }); { const rm = []; PCAR.g.children.forEach((m) => { if (m.isMesh && m.position.y > 1.08) rm.push(m); }); rm.forEach((m) => PCAR.g.remove(m)); K.rbox(0.06, 0.42, 1.4, 0.02, K.paint('#cfe8f4', { rough: 0.05, metal: 0.3 }), 0.55, 1.28, 0, PCAR.g); K.rbox(0.08, 0.6, 0.08, 0.02, K.chrome(), -0.2, 1.4, -0.7, PCAR.g); K.rbox(0.08, 0.6, 0.08, 0.02, K.chrome(), -0.2, 1.4, 0.7, PCAR.g); K.rbox(0.1, 0.06, 1.5, 0.02, K.chrome(), -0.2, 1.7, 0, PCAR.g); } { const bar = K.group(PCAR.g); bar.position.set(-0.2, 1.75, 0); PCAR.red = K.rbox(0.12, 0.1, 0.4, 0.03, new THREE.MeshBasicMaterial({ color: '#ff2a2a' }), 0, 0, -0.25, bar); PCAR.blue = K.rbox(0.12, 0.1, 0.4, 0.03, new THREE.MeshBasicMaterial({ color: '#2a6aff' }), 0, 0, 0.25, bar);
      const t = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.3), S.textMat('SHERIFF', { bg: '#e8e8ec', fg: '#1f3a6a', w: 280, h: 60, border: false })); t.position.set(0, 0.85, 0.87); PCAR.g.add(t); }
    BEAMS.dot = beam(22, 4.5); PCAR.g.add(BEAMS.dot); BEAMS.dot.position.set(1.9, 0.7, 0);
    PTRUCK = K.group(sc); { const w = K.paint('#f2c230', { rough: 0.25 }); K.rbox(1.6, 1.4, 1.9, 0.15, w, 1.6, 1.0, 0, PTRUCK); K.rbox(3.0, 0.9, 1.9, 0.1, K.paint('#e8e2d4', { rough: 0.3 }), -0.8, 0.9, 0, PTRUCK); K.cyl(0.5, 0.5, 1.2, K.paint('#f4f4f0', { rough: 0.2 }), -0.4, 1.35, 0, PTRUCK, 18);
      K.cyl(0.35, 0.15, 0.6, K.chrome(), -1.4, 1.35, 0, PTRUCK, 14); K.cyl(0.04, 0.04, 0.9, K.chrome(), -2.1, 0.2, -0.9, PTRUCK, 6);
      for (const [x, z] of [[1.6, -0.9], [1.6, 0.9], [-1.4, -0.9], [-1.4, 0.9]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.12, 8, 20), K.paint('#1a1a1a')); t.position.set(x, 0.38, z); PTRUCK.add(t); }
      const t = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.4), S.textMat('HIGHWAY PAINT', { bg: '#e8e2d4', fg: '#c0392b', w: 440, h: 80, border: false })); t.position.set(-0.8, 0.9, 0.96); PTRUCK.add(t);
      for (let k = 0; k < 8; k++) K.sphere(0.06, new THREE.MeshBasicMaterial({ color: '#ffb020' }), 0.8 + k * 0.1, 1.75, 0, PTRUCK); }
    for (let k = 0; k < 50; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(1.6) })); s.userData.ndSkip = true; sc.add(s); SPRK.push(s); }
    for (let k = 0; k < 30; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff4c0').multiplyScalar(1.4) })); s.userData.ndSkip = true; sc.add(s); BEADS.push(s); }
    for (let k = 0; k < 4; k++) { const s = K.group(sc); K.sphere(0.32, K.toon({ color: '#d8c8a0', kind: 'fabric', amt: 0.3 }), 0, 0, 0, s, 1, 1.25, 1); SACKS.push(s); }
    // flashlight beam + the cat on the fence with glowing eyes
    FLASH = beam(6, 0.9); sc.add(FLASH);
    for (let k = 0; k < 2; k++) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color('#d8ff6a').multiplyScalar(1.6) })); e.userData.ndSkip = true; sc.add(e); CATEYES.push(e); }
    // Bongo's ring: one glass bead on a loop of string
    RING = K.group(sc); { const r = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 16), K.paint('#c8a070')); RING.add(r); const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 14, 10), new THREE.MeshPhysicalMaterial({ color: '#e8f6ff', roughness: 0.02, metalness: 0, transmission: 0.6, emissive: '#8ac8ff', emissiveIntensity: 0.6 })); b.position.y = 0.06; RING.add(b); }
    // x-ray glass ball: ray in, bounce off the back, straight home
    XR.g = K.group(sc); XR.ball = new THREE.Mesh(new THREE.SphereGeometry(0.8, 40, 28), new THREE.MeshPhysicalMaterial({ color: '#cfe8f4', transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.1 })); XR.g.add(XR.ball); XR.box = K.holoBox(1.7, 1.7, 1.7, 0, 0, 0, XR.g);
    XR.paint = K.rbox(2.6, 0.2, 1.4, 0.05, K.paint('#f4f4f0', { rough: 0.8 }), 0, -0.75, 0, XR.g);
    XR.inn = K.trace([[3.4, 1.0, 0.6], [0.7, 0.25, 0.2], [-0.62, -0.3, 0.0]], { parent: XR.g, color: '#ffd84a', r: 0.03 });
    XR.out = K.trace([[-0.62, -0.3, 0.0], [0.7, 0.45, 0.1], [3.4, 1.15, 0.5]], { parent: XR.g, color: '#ff8a4a', r: 0.03 });
    XR.g.position.set(-90, 1.5, -20);
    // lamps (max 4): depot floodlight, the station porch, the hideout, a moon fill over the cornfield
    K.lamp(DEP[0] + 8, 4.8, DEP[1] + 0.8, { color: '#ffe0b0', intensity: 22, distance: 18, glowS: 0.9 });
    K.lamp(STN[0], 3.2, STN[1] + 1.8, { color: '#ffc880', intensity: 12, distance: 12, glowS: 0.6 });
    K.lamp(HIDE[0], 3.4, HIDE[1] + 1.6, { color: '#ffb870', intensity: 12, distance: 12, glowS: 0.6 });
    K.lamp(-10, 6, 4, { color: '#9ab0ff', intensity: 10, distance: 26, glowS: 0.01 });
    // ================= cast =================
    CARLA = K.stick({ jacket: '#6a2a7a', pants: '#2a2a3a', hat: 'beanie', hatColor: '#c0392b', hairStyle: 'ponytail', hair: '#1a1a1a', scarf: '#f2c230', gloves: '#1a1a1a', belt: '#3a2418', build: 'stout' }, { key: 'carla' });
    TWITCH = K.stick({ jacket: '#2a5a7a', pants: '#3a3a4a', hat: 'cap', cap: '#1a1a1a', hairStyle: 'spiky', hair: '#c8a060', glasses: true, vest: '#3a3a3a', pockets: true, build: 'kid' }, { key: 'twitch' });
    DOT = K.stick({ jacket: '#c8a060', pants: '#3a2a1e', hat: 'cowboy', hatColor: '#5a3a22', badge: true, tie: '#1f3a6a', hairStyle: 'bun', hair: '#8a4a24', belt: '#2a1a12', glasses: '#c8a030' }, { key: 'dot' });
    BONGO = K.animal('monkey', { name: 'bongo', scale: 0.8 });
    CAT = K.animal('cat', { name: 'cat', color: '#2a2a2a', scale: 0.9 });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    // ---------- the van: depot -> road -> swerve through mailbox / cornfield / cake -> hideout ----------
    let vx = DEP[0] + 3, vz = DEP[1] + 2.2, vyaw = Math.PI / 2;    // parked in the yard facing the gate (+z)
    if (f >= 606) { const u = sm(606, 722, f); vx = lerp(DEP[0] + 3, -40, u); vz = f < 640 ? lerp(DEP[1] + 2.2, LZ, sm(606, 640, f)) : LZ; vyaw = f < 640 ? lerp(-Math.PI / 2 + Math.PI, 0, sm(606, 640, f)) : 0; vyaw = f < 640 ? Math.PI / 2 * (1 - sm(606, 640, f)) * -1 + 0 : 0; }
    if (f >= 722) { vx = -40 + (Math.min(f, 767) - 722) * 0.16; vz = LZ; vyaw = 0; }
    if (f >= 767) { const u = sm(767, 845, f); vx = lerp(-32.8, 8, u); vz = LZ + 6.6 * Math.sin(Math.PI * u); vyaw = -Math.atan2(6.6 * Math.PI * Math.cos(Math.PI * u), 40.8) ; }
    if (f >= 845) { const u = sm(845, 1124, f); vx = lerp(8, 56, u); vz = LZ; vyaw = 0; if (f >= 1080) { const w = sm(1080, 1124, f); vz = lerp(LZ, HIDE[1] - 1.5, w); vyaw = -1.0 * Math.sin(Math.PI * w); } }
    if (f >= 1124) { vx = 58; vz = HIDE[1] - 1.5; vyaw = 0; }
    VAN.g.position.set(vx, 0, vz); VAN.g.rotation.y = vyaw; VAN.wheels?.forEach((w) => { w.rotation.z = -vx * 2.6; });
    const lightsOn = f >= F.SWITCHED - 2 && f < 1124; BEAMS.van.visible = lightsOn && !(f >= 851 && f < 900);
    // ---------- the paint truck: parked at the depot; sprinkling (flashback, old road); painting plain lines ----------
    PTRUCK.visible = true; let px = DEP[0] - 9, pz = DEP[1] - 1.5, pyaw = 0;
    if (f >= 189 && f < 302) { px = -80 + (f - 189) * 0.06; pz = 3.35 + 0.9; pyaw = 0; } else if (f >= 471 && f < 606) { px = -12 + (f - 471) * 0.05; pz = 3.35 + 0.9; pyaw = 0; }
    PTRUCK.position.set(px, 0, pz); PTRUCK.rotation.y = pyaw;
    SPRK.forEach((s, k) => { const on = f >= F.SPRINKLED - 4 && f < 302; s.visible = on; if (!on) return; const t = ((f + k * 3) % 18) / 18; s.position.set(px - 1.4 - t * 0.2 + (hash(k) - 0.5) * 0.3, 1.0 - t * 0.95, pz - 0.9 + (hash(k + 1) - 0.5) * 0.3); });
    // ---------- sacks: carried out of the depot into the van ----------
    SACKS.forEach((s, k) => { const on = (f < 189 && k > 0) || (f >= 363 && f < 471); s.visible = on || (k === 0 && f < 189); const t = ((f + k * 22) % 88) / 88; s.position.set(lerp(DEP[0] - 6, DEP[0] + 2.2, t), 0.35 + Math.sin(Math.PI * t) * 0.4, DEP[1] + 0.8 + k * 0.3); });
    CSACK.visible = f >= F.HOLE - 6 && f < 1124; CSACK.position.set(vx - 2.35 * Math.cos(vyaw), 0.95, vz + 2.35 * Math.sin(vyaw)); CSACK.rotation.y = vyaw;
    BEADS.forEach((b, k) => { const on = f >= F.HOLE - 4 && f < 1124; b.visible = on; if (!on) return; const t = ((f + k * 2) % 14) / 14; b.position.set(CSACK.position.x - t * 0.4, 0.8 - t * 0.75, CSACK.position.z + (hash(k) - 0.5) * 0.2); });
    // ---------- the trail ----------
    { const lit0 = F.GLOWING - 8; TRAIL.forEach((m, k) => { const x = m.position.x; m.visible = f >= 606 && (x < vx - 1.5 || f >= 1124); const t = lit0 + (x + 54) * 0.35; m.material = f >= t ? TRAILM.glow : TRAILM.dull; m.scale.setScalar(f >= t ? 3.6 : 1); }); }
    // ---------- mailbox, corn, cake ----------
    { const hit = F.MAILBOX; const u = sm(hit, hit + 16, f); MAILBOX.position.set(-30 + u * 3, u > 0 ? Math.sin(Math.PI * u) * 2.5 : 0, 4.0 + u * 1.5); MAILBOX.rotation.set(u * 4, 0, u * 6); }
    CORN.forEach((c, k) => { const t = f - F.CORNFIELD - k * 0.8; c.visible = t > 0 && t < 50; c.position.set(-15 + (hash(k) - 0.5) * 3 + t * 0.12, Math.max(0, 1.0 + t * 0.12 - t * t * 0.006), 6.5 + (hash(k + 1) - 0.5) * 3); c.rotation.set(t * 0.2 * (hash(k) - 0.5), 0, t * 0.15); });
    { const u = sm(F.CAKE, F.CAKE + 12, f); CAKE.position.set(7 + u * 1.5, 0.84 + Math.sin(Math.PI * u) * 1.2 - (u >= 1 ? 0.84 : 0), 5.8 + u * 1.2); CAKE.rotation.z = u * 3; CAKE.scale.set(1 + (u >= 1 ? 0.6 : 0), u >= 1 ? 0.3 : 1, 1 + (u >= 1 ? 0.6 : 0)); }
    // ---------- Dot's car: parked at the station; follows the trail to the hideout ----------
    let cx = STN[0] + 3, cz = STN[1] - 2.2, cyaw = 0;
    if (f >= 1279) { const u = sm(1279, 1604, f); cx = lerp(STN[0] + 3, HIDE[0] - 6, u); cz = lerp(STN[1] - 2.2, HIDE[1] - 1.6, sm(0.85, 1, u)); }
    PCAR.g.position.set(cx, 0, cz); PCAR.g.rotation.y = cyaw; BEAMS.dot.visible = f >= F.HEAD12 - 2 && f < 1384; PCAR.wheels?.forEach((w) => { w.rotation.z = -cx * 2.6; });
    { const on = f >= F.HEAD12 && Math.floor(f / 6) % 2; PCAR.red.material.color.set(on ? '#ff2a2a' : '#4a0a0a'); PCAR.blue.material.color.set(!on && f >= F.HEAD12 ? '#2a6aff' : '#0a1a4a'); }
    // ---------- Carla ----------
    let ax = DEP[0], az = DEP[1] + 1, ay = 0, ayaw = Math.PI / 2, ak, seat = 0;
    if (f < 189) { const t = (f % 88) / 88; ax = lerp(DEP[0] - 6, DEP[0] + 2.2, Math.min(1, f / 60)); az = DEP[1] + 1.2; ak = [[0, 'run', { expr: 'gloat', item: 'box' }], [F.DIAMONDS, 'cheer', { expr: 'laugh' }], [F.BONGO, 'hips', { expr: 'smug' }], [F.RING - 2, 'stop', { expr: 'stern' }]]; void t; }
    else if (f < 363) { ax = DEP[0] + 1; az = DEP[1] + 3.5; ayaw = 0.6; ak = [[189, 'point', { expr: 'shock' }], [F.LITTER - 3, 'shock', { expr: 'shock', talk: true }], [F.PLAN - 3, 'think', { expr: 'evil' }]]; }
    else if (f < 471) { ax = DEP[0] - 3 + sm(400, 430, f) * 4; az = DEP[1] + 1.2; ak = [[363, 'idle', { expr: 'smug' }], [F.CARLA4 - 3, 'carry', { expr: 'gloat', item: 'box' }]]; }
    else if (f < 606) { ax = DEP[0] + 1; az = DEP[1] + 3; ayaw = 0.4; ak = [[471, 'cross', { expr: 'smug' }]]; }
    else if (f < 1124) { ax = vx + 0.9 * Math.cos(vyaw) - 0.35 * Math.sin(vyaw); az = vz - 0.9 * Math.sin(vyaw) - 0.35 * Math.cos(vyaw); ay = 0.3; ayaw = vyaw + Math.PI / 2; seat = 0.55;
      ak = [[606, 'sit', { expr: 'gloat', talk: true }], [F.NINE, 'sit', { expr: 'smug' }], [F.ATE - 3, 'sit', { expr: 'shock' }], [F.CAKE, 'sit', { expr: 'scared', sweat: true }], [F.SWITCHED - 3, 'sit', { expr: 'nervous' }], [F.STILL, 'sit', { expr: 'confused' }], [F.HOLE, 'sit', { expr: 'smug' }]]; }
    else if (f < 1604) { ax = HIDE[0] + 1; az = HIDE[1] - 2.8; ak = [[1124, 'cheer', { expr: 'laugh' }], [F.GLOWING + 20, 'shock', { expr: 'shock' }], [F.HIDEOUT + 6, 'panic', { expr: 'scared' }], [1384, 'stop', { expr: 'nervous', sweat: true }]]; }
    else { ax = PCAR.g.position.x - 0.6; az = PCAR.g.position.z - 0.2; ay = 0.3; ayaw = Math.PI / 2; seat = 0.55; ak = [[1604, 'sit', { expr: 'sad' }], [F.SIGHED - 3, 'sit', { expr: 'pained', talk: true }]]; }
    CARLA.set(T.act(f, ak, { seed: 3, blink: blink(3) }), { x: ax, z: az, y: ay, yaw: ayaw, seat });
    if (f < 189) { const c = CARLA.root.position; SACKS[0].position.set(c.x + 0.25, 2.3, c.z + 0.1); }
    // ---------- Twitch ----------
    { let x = DEP[0] - 2, z = DEP[1] + 4.8, yaw = 0, k = [[0, 'carry', { expr: 'grin', item: 'box' }]], vis = f < 606 || (f >= 1124 && f < 1604);
      if (f < 189) { const t = ((f + 30) % 88) / 88; x = lerp(DEP[0] - 6, DEP[0] + 2.2, t); z = DEP[1] + 0.2; yaw = Math.PI / 2; }
      else if (f < 363) { x = DEP[0] - 1.0; z = DEP[1] + 3.2; yaw = 0.3; k = [[189, 'idle', { expr: 'neutral' }], [F.LITTER, 'cheer', { expr: 'laugh' }]]; }
      else if (f < 400) { x = DEP[0] - 7.5; z = DEP[1] + 5.3; yaw = 0; k = [[363, 'push', { expr: 'grin' }], [F.TWITCH, 'hammer', { expr: 'gloat' }]]; }
      else if (f < 606) { x = DEP[0] - 2; z = DEP[1] + 3; yaw = 0.3; k = [[400, 'idle', { expr: 'smug' }]]; }
      else { x = HIDE[0] - 1; z = HIDE[1] - 2.4; yaw = 0.2; k = [[1124, 'celebrate', { expr: 'laugh' }], [F.GLOWING + 20, 'shock', { expr: 'shock' }], [F.HIDEOUT + 6, 'scared', { expr: 'scared' }]]; }
      TWITCH.set(T.act(f, k, { seed: 5, blink: blink(5) }), { x, z, y: 0, yaw }); TWITCH.root.visible = vis; }
    // ---------- Dot ----------
    { let x = STN[0] + 1.4, z = STN[1] - 0.6, yaw = -0.4, y = 0, seat = 0, k = [[1124, 'sit', { expr: 'neutral' }], [F.HEAD12 - 4, 'sit', { expr: 'stern' }]];
      if (f < 1279) { x = PCAR.g.position.x + 0.2; z = PCAR.g.position.z - 0.35; y = 0.3; yaw = Math.PI / 2; seat = 0.55; }
      else if (f < 1604) { x = PCAR.g.position.x + 0.2; z = PCAR.g.position.z - 0.35; y = 0.3; yaw = Math.PI / 2; seat = 0.55; if (f >= 1290) { x = HIDE[0] - 4.2; z = HIDE[1] - 3.2; y = 0; seat = 0; yaw = -0.3; k = [[1290, 'crouch', { expr: 'neutral', R: [0.4, -0.5, 'open'] }], [F.GLASS14 - 4, 'show', { expr: 'smile', R: [0.45, 0.25, 'open'] }], [F.CATS - 6, 'point', { expr: 'grin', R: [0.8, 0.1, 'torch'] }], [F.THATS, 'hips', { expr: 'proud' }]]; } }
      else { x = PCAR.g.position.x + 2.6; z = PCAR.g.position.z + 1.2; yaw = 0.4; k = [[1604, 'cross', { expr: 'smug' }], [F.GOT, 'clap', { expr: 'laugh' }]]; }
      DOT.set(T.act(f, k, { seed: 7, blink: blink(7) }), { x, z, y, yaw, seat }); DOT.root.visible = f >= 1124; }
    // ---------- flashlight + cat ----------
    { const on = false; FLASH.visible = on; const dp = DOT.root.position; FLASH.position.set(dp.x + 0.4, 1.3, dp.z + 0.4); FLASH.rotation.set(0, -0.35, -0.12); }
    { const cxp = HIDE[0] - 0.5, czp = HIDE[1] - 4.8; CAT.set(f, { mode: 'sit', x: cxp, z: czp, y: 0, yaw: Math.PI / 2 + 0.2, expr: 'neutral' }); CAT.root.visible = f >= 1384;
      CATEYES.forEach((e, k) => { e.visible = f >= F.CATS - 2 && f < 1553; e.position.set(cxp + 0.3, 0.5, czp + (k ? 0.05 : -0.05)); }); }
    // ---------- Bongo ----------
    { let x = DEP[0] + 4.5, z = DEP[1] + 5.6, y = 2.0, yaw = -0.4, mode = 'sit', expr = 'happy';
      if (f < 189) { mode = f >= F.BONGO - 4 && f < F.RING + 20 ? 'beg' : 'sit'; expr = f >= F.RING ? 'sad' : 'happy'; }
      else if (f < 363) { x = DEP[0] + 2.4; z = DEP[1] + 3.8; y = 0; mode = 'eat'; }
      else if (f < 606) { x = DEP[0] + 0.8; z = DEP[1] + 4.0; y = 0; mode = f >= 430 && f < 471 ? 'eat' : 'sit'; yaw = 0.6; }
      else if (f < 1124) { x = vx - 0.6 * Math.cos(vyaw); z = vz + 0.6 * Math.sin(vyaw); y = 2.0; yaw = vyaw + Math.PI / 2; mode = 'sit'; expr = f >= F.ATE && f < F.SWITCHED ? 'shock' : 'happy'; }
      else if (f < 1604) { x = HIDE[0] + 2.2; z = HIDE[1] - 2.6; y = 0; mode = f >= F.GLOWING + 20 ? 'jump' : 'sit'; expr = 'shock'; yaw = -0.3; }
      else { x = PCAR.g.position.x - 1.2; z = PCAR.g.position.z - 2.0; y = 0; mode = f >= F.GOT ? 'beg' : 'sit'; expr = 'happy'; yaw = 2.4; }
      BONGO.set(f, { mode, x, z, y, yaw, expr }); }
    RING.visible = f >= F.GOT - 4; { const bp = BONGO.root.position; RING.position.set(bp.x + 0.24, bp.y + 0.72 + 0.02 * Math.sin(f * 0.3), bp.z - 0.26); RING.rotation.set(0.3, 2.4, 0); RING.scale.setScalar(2.4); }
    // ---------- x-ray ----------
    const xr = f >= F.XR0 && f < F.XR1; XR.g.visible = xr; XR.inn.show(xr ? sm(F.GOES - 6, F.BOUNCES + 4, f) : 0); XR.out.show(xr ? sm(F.BOUNCES + 2, F.DRIVER + 4, f) : 0);
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (fs, amp = 0.04) => { let d = [0, 0]; for (const q of fs) { const v = K.shake(f, q, amp, 7); d = [d[0] + v[0], d[1] + v[1]]; } return [d[0], d[1], 0]; };
    const B2 = (p, h = 1.95) => [[p.x, p.y, p.z], [p.x, p.y + h, p.z]];
    const cp = CARLA.root.position, tp = TWITCH.root.position, dp = DOT.root.position, bp = BONGO.root.position;
    const vanP = [[vx - 2.4, 0, vz], [vx + 2.4, 2.4, vz]], BG = [[bp.x - 0.4, bp.y, bp.z], [bp.x + 0.4, bp.y + 0.9, bp.z]];
    if (sh(0, 60)) {            // 1. hook: Carla runs a sack across the yard under the floodlight (tracking)
      cam = K.fit([...B2(cp, 2.4), ...B2(tp)], { yaw: lerp(72, 80, u), pitch: 7, fov: 40, margin: 1.0, maxDist: 6 });
    } else if (sh(60, 110)) {   // 2. FORTY SACKS of diamonds into the van (glide, high)
      cam = K.fit([...B2(cp), [DEP[0] + 3, 2.6, DEP[1] + 2.2], [DEP[0] - 6, 0, DEP[1]], [PTRUCK.position.x, 2, PTRUCK.position.z]], { yaw: lerp(96, 86, e3(u)), pitch: lerp(18, 13, u), fov: 44, margin: 1.05, maxDist: 12 });
    } else if (sh(110, 189)) {  // 3. Bongo on the fence wants one, for a ring (full on the monkey + Carla)
      cam = K.fit([...BG, ...B2(cp)], { yaw: lerp(60, 50, u), pitch: 8, fov: 40, margin: 1.2, maxDist: 7 });
    } else if (sh(189, 250)) {  // 4. flashback: the paint truck sprinkling sparkle onto fresh lines (tracking low)
      cam = K.fit([[px - 2.6, 0, pz], [px + 2.4, 2, pz], [px - 4, 0, 3.35]], { yaw: lerp(-40, -30, u), pitch: 6, fov: 40, margin: 1.15, maxDist: 8 });
    } else if (sh(250, 302)) {  // 5. insert: the sparkle landing on the white line (macro)
      cam = { pos: [px - 6.5, 1.1, 1.4], look: [px - 1.7, 0.3, 3.35], fov: 40 }; dof = { focus: 5, cinf: 10 };
    } else if (sh(302, 363)) {  // 6. "Littering money!" Carla's shocked face (close reaction)
      const hp = CARLA.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + Math.sin(0.6) * 1.9, hp.y + 0.05, hp.z + Math.cos(0.6) * 1.9 - 0.1 * u], look: [hp.x, hp.y - 0.3, hp.z], fov: 40 }; dof = { focus: 1.9, cinf: 12 };
    } else if (sh(363, 400)) {  // 7. Twitch cuts the fence (sparks, full)
      cam = ofs(K.fit([...B2(tp), [tp.x - 1.5, 0, DEP[1] + 5.8], [tp.x + 1.5, 2, DEP[1] + 5.8]], { yaw: lerp(70, 62, u), pitch: 8, fov: 40, margin: 1.2, maxDist: 6 }), shk([F.TWITCH], 0.02));
    } else if (sh(400, 432)) {  // 8. Carla grabs the sacks (whip)
      cam = K.fit([...B2(cp), [cp.x + 1.5, 0.4, cp.z]], { yaw: lerp(110, 98, e3(u)), pitch: 8, fov: 40, margin: 1.2, maxDist: 6 }); cam.mb = 0.6;
    } else if (sh(432, 471)) {  // 9. Bongo eats a sandwich (low, punch)
      cam = K.fit([...BG, [bp.x + 1, 0, bp.z]], { yaw: lerp(50, 60, u), pitch: 4, fov: 40 * K.punch(f, F.BONGO4 + 6, 0.1, 6), margin: 1.3, maxDist: 4 });
    } else if (sh(471, 540)) {  // 10. that same night: the town paints Highway Six — plain paint (tracking)
      cam = K.fit([[px - 2.6, 0, pz], [px + 2.4, 2, pz], [px - 6, 0, 3.35], [px + 2, 0, 0]], { yaw: lerp(-55, -45, u), pitch: 10, fov: 42, margin: 1.1, maxDist: 10 });
    } else if (sh(540, 606)) {  // 11. the old line glows, the new one doesn't (low along the edge line, sliding across the join)
      cam = { pos: [lerp(NEWX - 9, NEWX - 4, u), 0.7, 2.0], look: [NEWX + 3, 0.1, 3.35], fov: 40 }; dof = { focus: 7, cinf: 6 };
    } else if (sh(606, 680)) {  // 12. midnight getaway, headlights off — "Nobody sees the dark!" (tracking the van)
      cam = K.fit([...vanP, ...B2(cp, 1.5)], { yaw: lerp(-70, -60, u), pitch: 8, fov: 42, margin: 1.1, maxDist: 9 });
    } else if (sh(680, 726)) {  // 13. Carla grinning at the wheel (close)
      const hp = CARLA.head.getWorldPosition(new THREE.Vector3()); cam = { pos: [hp.x + 2.0, hp.y + 0.3, hp.z - 1.2], look: [hp.x, hp.y - 0.25, hp.z], fov: 40 }; dof = { focus: 2.3, cinf: 12 };
    } else if (sh(726, 767)) {  // 14. nine seconds (high, the van a dark shape on the dark road)
      cam = K.fit([...vanP, [vx + 12, 0, 0]], { yaw: lerp(-100, -90, u), pitch: 26, fov: 44, margin: 1.05, maxDist: 16 });
    } else if (sh(767, 794)) {  // 15a. the van eats a mailbox (shake)
      cam = ofs(K.fit([...vanP, [-30, 0, 4], [-28, 2, 5.5]], { yaw: lerp(60, 52, u), pitch: 8, fov: 42, margin: 1.1, maxDist: 10 }), shk([F.MAILBOX], 0.05));
    } else if (sh(794, 820)) {  // 15b. ... a cornfield (corn flying)
      cam = ofs(K.fit([...vanP, [-12, 0, 8], [-18, 2.5, 6]], { yaw: lerp(30, 40, u), pitch: 12, fov: 44, margin: 1.06, maxDist: 12 }), shk([F.CORNFIELD], 0.04));
    } else if (sh(820, 851)) {  // 15c. ... and somebody's birthday cake (punch)
      cam = ofs(K.fit([...vanP, [7, 0, 5.8], [7, 2.8, 5.8]], { yaw: lerp(70, 62, u), pitch: 10, fov: 42 * K.punch(f, F.CAKE, 0.14, 6), margin: 1.1, maxDist: 10 }), shk([F.CAKE], 0.05));
    } else if (sh(851, 900)) {  // 16. headlights on (driver's view over Carla's shoulder: the new lines stay invisible)
      cam = { pos: [vx - 2.2, 2.7, vz + 1.1], look: [vx + 14, 0.2, vz + 0.6], fov: 44 }; dof = { focus: 8, cinf: 4 };
    } else if (sh(900, 955)) {  // 17. "Still invisible" — Carla confused (full, glide)
      cam = K.fit([...vanP, ...B2(cp, 1.5)], { yaw: lerp(50, 60, u), pitch: 6, fov: 40, margin: 1.12, maxDist: 8 });
    } else if (sh(955, 999)) {  // 18. meanwhile: one sack had a hole (insert behind the van)
      const s = CSACK.position; cam = { pos: [s.x - 5.2, 1.7, s.z + 2.8], look: [s.x + 0.5, 0.6, s.z], fov: 40 }; dof = { focus: 6, cinf: 8 };
    } else if (sh(999, 1062)) { // 19. twelve miles of trail behind the van (high, tracking)
      cam = K.fit([...vanP, [vx - 18, 0, vz - 1.2]], { yaw: lerp(-120, -108, u), pitch: lerp(24, 18, u), fov: 44, margin: 1.05, maxDist: 16 });
    } else if (sh(1062, 1130)) {// 20. the van pulls in at the hideout (wide)
      cam = K.fit([...vanP, [HIDE[0] - 4, 0, HIDE[1] + 2.5], [HIDE[0] + 4, 4, HIDE[1] + 2.5], ...B2(cp), ...B2(tp)], { yaw: lerp(-70, -80, u), pitch: 10, fov: 44, margin: 1.05, maxDist: 14 });
    } else if (sh(1130, 1209)) {// 21. the station: Sheriff Dot switches on her headlights (full, push)
      cam = K.fit([[cx - 2.2, 0, cz], [cx + 2.2, 1.8, cz], [STN[0], 3.4, STN[1] + 3]], { yaw: lerp(-60, -70, u), pitch: 8, fov: 40 * K.push(u, 0.06), margin: 1.1, maxDist: 9 });
    } else if (sh(1209, 1285)) {// 22. the glowing trail lights up all the way to the hideout (huge high pull-back, punch)
      cam = { pos: [STN[0] + 4, lerp(4.5, 6.5, u), -6.5], look: [HIDE[0], 0, 2], fov: 50 * K.punch(f, F.HIDEOUT, 0.08, 6) }; dof = { focus: 40, cinf: 2 };
    } else if (sh(1285, 1384)) {// 23. Dot picks one up: a tiny glass ball (full, then the gang panics)
      cam = K.fit([...B2(dp), ...B2(cp), ...B2(tp), ...BG], { yaw: lerp(-70, -78, u), pitch: 8, fov: 42, margin: 1.1, maxDist: 9 });
    } else if (sh(1384, 1505)) {// 24. x-ray glass ball on the paint: light in, bounce, straight home (orbit)
      const g = XR.g.position, a = lerp(1.2, 1.6, u); cam = { pos: [g.x + Math.sin(a) * 5.2, g.y + 0.8, g.z + Math.cos(a) * 5.2], look: [g.x + 0.6, g.y, g.z], fov: 40 }; dof = { focus: 5.2, cinf: 6 };
    } else if (sh(1505, 1553)) {// 25. like a cat's eyes in a flashlight (low on the cat)
      cam = { pos: [HIDE[0] + 1.4, 0.7, HIDE[1] - 4.4], look: [HIDE[0] - 0.6, 0.5, HIDE[1] - 4.8], fov: 40 }; dof = { focus: 2.0, cinf: 12 };
    } else if (sh(1553, 1604)) {// 26. that's why road lines glow at night (low along the old glowing line, lights behind)
      cam = { pos: [-70, 0.8, 4.4], look: [-50, 0.0, 3.35], fov: 40 }; dof = { focus: 8, cinf: 5 };
    } else if (sh(1604, 1763)) {// 27. Carla sighs from the back of Dot's car (full two-shot, lights flashing)
      cam = K.fit([[cx - 2.2, 0, cz], [cx + 2.2, 1.9, cz], ...B2(dp), ...BG], { yaw: lerp(-62, -72, u), pitch: 8, fov: 42, margin: 1.08, maxDist: 8 });
    } else {                    // 28. Bongo's glass ring — ends on the sparkle
      cam = ofs({ pos: [bp.x + lerp(1.9, 1.6, u), 0.95, bp.z - lerp(2.1, 1.8, u)], look: [bp.x, 0.6, bp.z], fov: 40 * K.punch(f, TOTAL - 8, 0.12, 6) }, shk([TOTAL - 8], 0.03)); dof = { focus: 2.5, cinf: 10 };
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- effects ----------
    if (f >= F.TWITCH && f < F.TWITCH + 24) K.sparks(f, F.TWITCH, F.TWITCH + 16, [tp.x, 1.0, DEP[1] + 5.8], { dir: [0, 1, 0], rate: 10, speed: 0.7 });
    if (f >= F.MAILBOX && f < F.MAILBOX + 24) K.puff(f, F.MAILBOX, -30, 4, 8, 0.4, '#8a7a5a');
    if (f >= F.CAKE && f < F.CAKE + 24) K.puff(f, F.CAKE, 7.5, 6.5, 10, 0.4, '#fbf6ea');
    if (f >= 606 && f < 1124) K.steam(f, () => [vx - 2.3 * Math.cos(vyaw), 0.3, vz + 2.3 * Math.sin(vyaw)], { rate: 3, size: 0.3, rise: 0.2, dark: 0.4, seed: 5 });
    if (f >= TOTAL - 8) K.sparks(f, TOTAL - 8, TOTAL, [RING.position.x, RING.position.y + 0.06, RING.position.z], { dir: [0, 1, 0], rate: 12, speed: 0.5 });
    if (f >= F.GLOWING - 8 && f < 1285) K.sparks(f, F.GLOWING - 8, 1285, [HIDE[0] - 6, 0.2, HIDE[1] - 3], { dir: [0, 1, 0], rate: 3, speed: 0.3 });
    K.mist(f, 183, 12); K.mist(f, 296, 12); K.mist(f, 465, 12); K.mist(f, 600, 14); K.mist(f, 1124, 12); K.mist(f, 1378, 12); K.mist(f, 1598, 12);
    // ---------- graphics ----------
    K.badge(f, F.FORTY, '40 SACKS', { sx: 0.42, sy: 0.2 }, { icon: 'up', f1: 189 });
    K.badge(f, F.LITTER, 'LITTERING MONEY?!', { sx: 0.42, sy: 0.2 }, { icon: 'coin', f1: 363 });
    K.badge(f, F.PLAIN, 'PLAIN PAINT · NO SPARKLE', { sx: 0.42, sy: 0.2 }, { icon: 'x', f1: 606 });
    K.badge(f, F.OFF, 'HEADLIGHTS: OFF', { sx: 0.42, sy: 0.2 }, { icon: 'warn', f1: 726 });
    K.badge(f, F.NINE, '9 SECONDS', { sx: 0.42, sy: 0.2 }, { icon: 'clock', f1: 767 });
    K.badge(f, F.TWELVE, '12 MILES', { sx: 0.42, sy: 0.2 }, { icon: 'down', f1: 1130 });
    K.badge(f, F.GLASS14, 'TINY GLASS BALL', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'check', f1: 1384 });
    K.badge(f, F.HOME, 'LIGHT IN → STRAIGHT BACK', { sx: 0.42, sy: 0.2 }, { icon: 'check', f1: 1505 });
    K.emote(f, F.RING, 'heart', () => [bp.x, bp.y + 1.0, bp.z], { dur: 28 });
    K.emote(f, F.LITTER, 'bang', CARLA, { dur: 24 });
    K.emote(f, F.CAKE + 2, 'stars', CARLA, { dur: 28 });
    K.emote(f, F.STILL, 'q', CARLA, { dur: 26 });
    K.emote(f, F.HIDEOUT + 4, 'qbang', TWITCH, { dur: 26 });
    K.emote(f, F.SIGHED, 'sweat', CARLA, { dur: 28 });
    K.emote(f, F.HAPPIER - 6, 'heart', () => [bp.x, bp.y + 1.0, bp.z], { dur: 30 });
    // ---------- light: moonlit night everywhere, blue x-ray ----------
    const xb = sm(F.XR0 - 6, F.XR0 + 4, f) * (1 - sm(F.XR1 - 6, F.XR1 + 2, f));
    const L = K.light('night', { az: 200, el: 34, hemi: lerp(1.6, 1.2, xb), sunI: 2.2, sun: '#a8b8ff', exposure: lerp(3.4, 2.6, xb), sat: 0.85, bloom: 0.7, con: 0.42, vig: 0.36, ink: 0.55, cardTint: '#f4f0ff', fog: '#121828', fogNear: 30, fogFar: 120 });
    return { light: L, cam, dof, actors: [], fx: [] };
  },
};
