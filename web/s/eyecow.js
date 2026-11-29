// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// 12-second example (2026-11-28): every new tool in one short — K.nature savanna (terrain + thousands of dry grass
// blades), golden light that turns to sunset for the explanation, K.fit wide framing, glides that follow the lion,
// K.emote reaction icons, a glowing sight-line (K.trace), badges, punch + shake on the freeze, and a lion (new animal).
// Real why: ambush hunters like lions give up when they think they've been seen — painted eyes on a cow's rump fool them.
import { TOTAL, LINES, wf } from './eyecow_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

let TER, OLGA, DAISY, COW2, COW3, LION, DOG, SIGHT, BUCKET;
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const H = (x, z) => (TER ? TER.h(x, z) : 0);

// lion: creeps in from the bush behind Daisy, freezes when it meets the painted eyes, then bolts back
let F_CREPT = 115, F_FROZE = 186, F_HUNT = 200;
const lionX = (f) => f < F_CREPT ? -7.4 : f < F_FROZE - 14 ? lerp(-7.4, -4.2, sm(F_CREPT, F_FROZE - 14, f)) : f < F_HUNT + 30 ? -4.2 : -4.2 - Math.pow(Math.max(0, f - F_HUNT - 30), 1.35) * 0.09;
const lionZ = (f) => lerp(-1.6, -0.5, sm(F_CREPT, F_FROZE - 14, f));
// dog: trots in at the end, sees Olga's brush and runs
let F_DOG = 300;
const dogX = (f) => f < F_DOG + 8 ? 3.5 : 3.5 + Math.pow(f - F_DOG - 8, 1.3) * 0.08;

export default {
  TOTAL, look: 'rich',
  build(K) {
    const { THREE } = K, N = K.nature;
    // savanna: rolling dry ground, distant mountains, acacia-like trees, rocks and bushes, thousands of dry grass blades
    TER = N.terrain({ w: 150, d: 150, hills: 2.2, colors: ['#a8984e', '#968a46', '#8a6a40'], keep: [[-12, 8, -6, 6]], seed: 7 });
    N.mountains({ radius: 95, count: 10, h: 16, arc: [Math.PI * 0.6, Math.PI * 1.9], seed: 3 });
    for (let k = 0; k < 14; k++) { const x = -46 + k * 7 + (k % 3) * 2, z = -16 - (k % 4) * 5; const t = K.set.tree({ h: 3.4 + (k % 3), seed: k + 20, colors: ['#5a7a2a', '#6a8a30', '#4a6a24'] }); t.position.set(x, H(x, z), z); t.scale.set(1.4, 0.8, 1.4); }
    for (let i = 0; i < 16; i++) { const x = -38 + (i * 31 % 76), z = -24 + (i * 19 % 34); if (x > -13 && x < 9 && Math.abs(z) < 7) continue; N.rock({ x, y: H(x, z), z, size: 0.4 + (i % 4) * 0.3, seed: i, moss: false, color: '#9a8a70' }); }
    N.bush({ x: -8.4, y: H(-8.4, -2.0), z: -2.0, size: 1.5, seed: 4, colors: ['#5a6a2a', '#4a5a24', '#6a7a30'] });   // the lion's hiding bush
    for (let i = 0; i < 10; i++) { const x = -30 + (i * 13 % 60), z = -12 - (i * 7 % 12); N.bush({ x, y: H(x, z), z, size: 0.9 + (i % 3) * 0.3, seed: i + 9, colors: ['#5a6a2a', '#6a7a30', '#4a5a24'] }); }
    N.scatter({ x0: -40, x1: 30, z0: -30, z1: 14, h: H, kinds: { dry: 11000, grass: 4000, grass2: 2500, hay: 1500, pebble: 900, stone: 90, twig: 300, flowerW: 160, flowerR: 70 }, avoid: [[-1.4, 1.4, -0.7, 0.7]], clump: true, seed: 5 });
    // farm: barn, fence line, a sign with words
    const barn = K.set.building({ w: 7, d: 7, floors: 1, color: '#a8452e', gable: 'pitched', shop: null, shutters: '#f4efe4', seed: 8 }); barn.position.set(9, H(9, -9), -9); barn.rotation.y = -0.5;
    const wood = K.mat('wood', '#7a5a3a');
    for (let x = -14; x <= 10; x += 1.6) { K.cyl(0.06, 0.07, 1.1, wood, x, H(x, -5.5) + 0.55, -5.5); K.slab(x, x + 1.6, H(x, -5.5) + 0.7, H(x, -5.5) + 0.8, -5.53, -5.47, wood); K.slab(x, x + 1.6, H(x, -5.5) + 0.35, H(x, -5.5) + 0.45, -5.53, -5.47, wood); }
    const sign = K.set.board("OLGA'S|COWS", 1.7, 0.9, { frame: '#a8452e', bg: '#f4ead2', fg: '#3a2418' }); sign.position.set(5.2, H(5.2, -5.2) - 0.6, -5.2); sign.rotation.y = -0.3;
    // hero prop: a glossy red paint can with a chrome rim, gold label band and a dripping lid
    BUCKET = K.group(); const red = K.paint('#d0302a'), chrome = K.chrome(), gold = K.gold();
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.16, 0.3, 32), red); can.position.y = 0.15; BUCKET.add(can);
    for (const y of [0.01, 0.3]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.012, 10, 36), chrome); r.rotation.x = Math.PI / 2; r.position.y = y; BUCKET.add(r); }
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.168, 0.09, 32, 1, true), gold); band.position.y = 0.16; BUCKET.add(band);
    const paintTop = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.01, 28), K.paint('#f4f4f0', { rough: 0.15 })); paintTop.position.y = 0.295; BUCKET.add(paintTop);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.008, 8, 30, Math.PI), chrome); handle.position.y = 0.3; handle.rotation.y = 0.4; BUCKET.add(handle);
    for (let i = 0; i < 3; i++) { const d = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.05 + i * 0.02, 4, 8), K.paint('#f4f4f0', { rough: 0.15 })); d.position.set(Math.cos(i * 2) * 0.172, 0.25 - i * 0.02, Math.sin(i * 2) * 0.172); BUCKET.add(d); }
    BUCKET.position.set(-1.55, H(-1.55, 1.15), 1.15);
    // cast
    OLGA = K.stick({ jacket: '#3a7a4a', pants: '#3a2a1e', hat: 'cap', cap: '#e8a030', scarf: '#d0302a', vest: '#8a5a34', belt: '#3a2418', hairStyle: 'bun', hair: '#8a4a24' }, { key: 'olga' });
    DAISY = K.animal('cow', { name: 'daisy', rumpEyes: true });
    COW2 = K.animal('cow', { name: 'cow2', rumpEyes: true, color: '#8a5a3a', spots: '#f4f1ea' });
    COW3 = K.animal('cow', { name: 'cow3', rumpEyes: true });
    LION = K.animal('lion', { name: 'lion', scale: 1.25 });
    DOG = K.animal('dog', { name: 'dog' });
    SIGHT = K.trace([[-0.6, 0.95, -0.05], [-2.2, 1.15, -0.3], [-3.6, 1.0, -0.45]], { color: '#fff3b0', r: 0.025 });
  },
  frame(f, K) {
    const T = K.T;
    const EYES = wf(0, 'eyes'), BUTT = wf(0, 'butt'), FUR = wf(1, 'furious'), LIONW = wf(1, 'lion'), CREPT = wf(1, 'crept'), BEHIND = wf(1, 'behind');
    const SAW = wf(2, 'saw'), FROZE = wf(2, 'froze'), HUNT = wf(3, 'hunt'), SEE = wf(3, 'see'), PEACE = wf(4, 'peace'), GRAB = wf(4, 'grabbed'), DOGW = wf(4, 'dog');
    F_CREPT = CREPT - 6; F_FROZE = FROZE; F_HUNT = HUNT; F_DOG = DOGW;
    // cows (Daisy grazes; furious on "furious"; calm again on "peace")
    DAISY.set(f, { mode: f < FUR || f >= PEACE ? 'eat' : 'stand', look: f >= FUR && f < PEACE ? -0.4 : 0, x: 0, z: 0, yaw: Math.PI / 2, y: H(0, 0) });
    COW2.set(f + 90, { mode: 'eat', x: 4.2, z: -2.8, yaw: 1.9, y: H(4.2, -2.8) });
    COW3.set(f + 200, { mode: f % 140 < 90 ? 'eat' : 'stand', x: -2.6, z: -3.6, yaw: 1.2, y: H(-2.6, -3.6) });
    // lion: sneaks (walk), freezes (stand, looking at the eyes), then runs off
    const lx = lionX(f), lz = lionZ(f), lmode = f < F_CREPT ? 'stand' : f < FROZE - 14 ? 'walk' : f < HUNT + 30 ? 'stand' : 'run';
    LION.set(f, { mode: lmode, speed: lmode === 'walk' ? 0.7 : 1, look: f >= FROZE - 14 && f < HUNT + 30 ? 0.15 : 0, x: lx, z: lz, yaw: f < HUNT + 30 ? Math.PI / 2 : -Math.PI / 2, y: H(lx, lz) });
    // dog: wags, then runs from the brush
    const dx = dogX(f); DOG.set(f, { mode: f < DOGW + 8 ? 'wag' : 'run', x: dx, z: 0.2, yaw: f < DOGW + 8 ? -2.4 : Math.PI / 2, y: H(dx, 0.2) });
    // Olga: paints the eye (frame 0 is already mid-stroke), proud, nervous when the lion comes, points at the eyes, then the dog
    const brush = { R: [0.3, -0.7, 'brush'] };
    if (f < 88) OLGA.set(T.act(f, [[0, 'reach', { expr: 'grin', L: [0.3, 0.5, 'open'], R: [0.8, -0.05, 'brush'], scribble: 1, tilt: 5 }], [BUTT, 'hips', { expr: 'smug', R: [0.4, -0.3, 'brush'] }]], { seed: 3, blink: blinkAt(f, 3) }), { x: -0.9, z: 0.42, yaw: 2.3, y: H(-0.9, 0.42) });
    else OLGA.set(T.act(f, [[88, 'hips', { expr: 'smug', R: [0.4, -0.3, 'brush'] }], [LIONW, 'scared', {}], [FROZE, 'shock', {}], [HUNT, 'point', { expr: 'grin', R: [0.92, -0.2, 'open'] }], [PEACE, 'hips', { expr: 'smile' }], [GRAB, 'reach', { expr: 'grin', R: [0.92, -0.38, 'brush'] }]], { seed: 3, blink: blinkAt(f, 3) }),
      { x: 2.6, z: -1.3, yaw: f < GRAB ? -1.6 : 0.9, y: H(2.6, -1.3) });
    // sight line: the painted eyes "look" at the lion during the explanation
    SIGHT.show(sm(HUNT - 6, HUNT + 16, f) * (f < PEACE ? 1 : 0));
    K.steam(f, [-8.0, H(-8.0, -1.8) + 0.2, -1.8], { rate: f >= F_CREPT - 4 && f < F_CREPT + 10 ? 10 : 0, size: 0.8, rise: 0.6, color: '#c8b48a', seed: 2 });   // dust as the lion leaves the bush
    K.puff && f === HUNT + 31 && K.puff([lx, H(lx, lz), lz]);

    // ---- shots: glides that follow the action, cuts only on the freeze and the dog ----
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const e = (x) => 1 - Math.pow(1 - x, 3);   // ease-out burst
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    if (sh(0, 50)) {          // 1. Olga painting a giant eye on Daisy's butt (medium, slow push)
      cam = K.fit([[-0.78, 0, 0.62], [-0.78, 2.0, 0.62], [-0.5, 1.2, 0], [0.5, 0.2, 0]], { yaw: lerp(-168, -158, u), pitch: 9, fov: 38 * K.push(u, 0.08), margin: 1.2 });
      dof = { focus: 3.2, cinf: 8 };
    } else if (sh(50, 88)) {  // 2. pull back: the whole herd with eyes on their butts (glide out + rise)
      cam = K.fit([[-2.6, 0, -3.6], [0, 0, 0], [-0.78, 2, 0.62], [0.4, 1.4, 0]], { yaw: lerp(-165, -140, e(u)), pitch: lerp(9, 15, e(u)), fov: 44, margin: 1.15 });
      dof = { focus: 7, cinf: 4 };
    } else if (sh(88, 158)) { // 3. Daisy furious -> the lion creeps out of the bush; the camera glides along with it
      cam = K.fit([[0.7, 0, 0], [0.7, 1.5, 0], [-0.6, 0, 0], [lionX(f) - 0.9, 0, lionZ(f)], [lionX(f) + 1.1, 1.4, lionZ(f)]], { yaw: lerp(100, 90, e(u)), pitch: 12, fov: 40, margin: 1.15 });
      dof = { focus: 7, cinf: 4 };
    } else if (sh(158, FROZE - 2)) { // 4a. over the lion's shoulder: the giant painted eyes stare right back (slow push)
      cam = { pos: [-3.7, 1.55, lerp(-1.75, -1.6, u)], look: [-0.5, 0.95, 0], fov: 34 * K.push(u, 0.1) }; dof = { focus: 3.3, cinf: 9 };
    } else if (sh(FROZE - 2, 196)) { // 4b. the lion freezes: medium on its face, punch + shake on "froze"
      const [sx, sy] = K.shake(f, FROZE, 0.03, 9);
      cam = ofs(K.fit([[lionX(f) - 0.8, 0, lionZ(f)], [lionX(f) + 1.1, 0, lionZ(f)], [lionX(f) + 0.9, 1.9, lionZ(f)]], { yaw: lerp(32, 26, u), pitch: 6, fov: 38 * K.punch(f, FROZE, 0.2, 7), margin: 1.25 }), [sx, sy, 0]);
      dof = { focus: 3.5, cinf: 8 };
    } else if (sh(196, 254)) {// 5. sunset explanation: a wide orbit, the glowing sight line from the eyes to the lion
      cam = K.fit([[0.6, 0, 0], [lionX(f), 0, lionZ(f)], [lionX(f), 1.4, lionZ(f)], [0, 1.6, 0], [2.6, 1.9, -1.3]], { yaw: lerp(72, 92, u), pitch: lerp(12, 18, u), fov: 44, margin: 1.2 });
      dof = { focus: 7, cinf: 4 };
    } else if (sh(254, DOGW - 6)) { // 6. Daisy grazing in peace (glide past her, wide)
      cam = K.fit([[-0.6, 0, 0], [0.9, 1.6, 0], [-2.6, 0, -3.6], [-2.6, 1.3, -3.6]], { yaw: lerp(95, 110, u), pitch: 10, fov: 40, margin: 1.2 });
      dof = { focus: 6, cinf: 5 };
    } else {                  // 7. Olga turns to the dog with the brush; the dog bolts (hard cut, full shot)
      cam = K.fit([[2.6, 0, -1.3], [2.6, 1.9, -1.3], [3.5, 0, 0.2], [Math.min(dogX(f), 6.5), 0.6, 0.2]], { yaw: lerp(80, 70, u), pitch: 8, fov: 40, margin: 1.25 });
      const [sx, sy] = K.shake(f, DOGW + 8, 0.02, 8); cam = ofs(cam, [sx, sy, 0]); dof = { focus: 4, cinf: 7 };
    }
    // graphics: badges, reaction icons
    K.badge(f, EYES + 2, 'EYE PAINT', [-1.55, H(-1.55, 1.15) + 0.75, 1.15], { icon: 'check', f1: 50, size: 0.9 });
    K.emote(f, FUR, 'anger', [0.7, H(0, 0) + 1.75, 0], { dur: 28 });
    K.emote(f, LIONW + 2, 'bang', OLGA, { dur: 22 });
    K.emote(f, FROZE, 'qbang', () => [lionX(f) + 0.3, H(lionX(f), lionZ(f)) + 1.75, lionZ(f)], { dur: 26, size: 1.2 });
    K.badge(f, SEE, 'SPOTTED = NO HUNT', { sx: 0.5, sy: 0.22 }, { style: 'stamp', icon: 'x', f1: PEACE, size: 1.05 });
    K.emote(f, PEACE + 2, 'heart', [0.9, H(0, 0) + 1.9, 0], { dur: 34 });
    K.emote(f, DOGW + 2, 'bang', () => [dogX(f) + 0.1, H(dogX(f), 0.2) + 1.05, 0.2], { dur: 24 });
    // light tells the story: golden afternoon -> sunset for the explanation
    const sunset = sm(HUNT - 20, HUNT + 10, f) * (1 - sm(PEACE - 10, PEACE + 10, f) * 0.5);
    const light = K.light('golden', { exposure: 1.1, sat: 0.92, con: 0.38, tone: 0.45, ink: 0.5, az: lerp(105, 95, sunset), el: lerp(30, 12, sunset), sun: sunset > 0.5 ? '#ffb070' : '#ffc88e', skyHor: sunset > 0.5 ? '#ffb88a' : '#ffd6a6' });
    return { light, cam, dof, actors: [], fx: [] };
  },
};
