// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why Elevators Can't Fall" — invented story, engine 6: The Heist (SCRIPTS.md §000).
// The Velvet Gang saw through their elevator's cable while riding it, with the 900-pound penthouse safe aboard: Boss Velma's
// plan is "no stairs, no buttons, no witnesses — Gravity does the lifting!" Noodle the dachshund only wants to press one
// button. Snap: the cable shoots up the shaft like a startled snake; Velma waves goodbye to floor fourteen; then something bites
// — screech — they stop dead between twelve and thirteen. Jumping, stomping, a hammer, Big Moose trampolining on the safe:
// nothing. Every elevator hides steel jaws beside its rails (like a seatbelt that locks when you yank it). Noodle finally
// presses the big red ALARM; the police take the stairs.
// Real why: elevator safety gear (triggered by an overspeed governor) wedges onto the guide rails, so a falling car stops.
import { TOTAL, LINES, wf } from './liftbrake_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, CAR, CABLE, SNAKE = [], JAWS = [], SAFE, VEL, TWI, MOO, DOG, COPS = [], LAMPC, DOOR13 = [], ALARM, SAW, XR = {}, BTNS = [];
const FL = (n) => (n - 12) * 3.4;      // floor height (floor 12 at y = 0)
const RAILX = 1.62;
const CY0 = FL(16), CY1 = FL(12) + 1.7; // car floor: starts at floor 16, stops between 12 and 13

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { SAWED: W(0, 'sawed'), CABLE0: W(0, 'cable'), RIDING: W(0, 'riding'), SAFE1: W(1, 'safe'), NINE: W(1, 'nine'), DIAMONDS: W(1, 'diamonds'),
      PLAN: W(2, 'plan'), STAIRS: W(2, 'stairs'), BUTTONS: W(2, 'buttons'), WITNESS: W(2, 'witnesses'), GRAVITY: W(2, 'gravity'), LIFTING: W(2, 'lifting'),
      NOODLE: W(3, 'noodle'), PRESS: W(3, 'press'), ANY: W(3, 'any'), TWITCH: W(4, 'twitch'), STRAND: W(4, 'strand'), SNAP: W(4, 'snap'), SHOT: W(4, 'shot'), SNAKE: W(4, 'snake'),
      DROPPED: W(5, 'dropped'), WAVED: W(5, 'waved'), FOURTEEN: W(5, 'fourteen'), BIT: W(6, 'bit'), SCREECH: W(6, 'screech'), STOPPED: W(6, 'stopped'), TWELVE: W(6, 'twelve'),
      JUMPED: W(7, 'jumped'), STOMPED: W(7, 'stomped'), HAMMER: W(7, 'hammer'), NOTHING: W(7, 'nothing'), MOOSE: W(8, 'moose'), BOUNCED: W(8, 'bounced'), TRAMP: W(8, 'trampoline'), STILL: W(8, 'still'),
      GRUDGE: W(9, 'grudge'), TURNS: W(10, 'turns'), JAWS: W(10, 'jaws'), RAILS: W(10, 'rails'), FALL: W(10, 'fall'), BITE: W(10, 'bite'), SEATBELT: W(11, 'seatbelt'), LOCKS: W(11, 'locks'), YANK: W(11, 'yank'),
      GRAV12: W(12, 'gravity'), WHISP: W(12, 'whispered'), LAUGHED: W(12, 'laughed'), NOODLE13: W(13, 'noodle'), PRESSED: W(13, 'pressed'), RED: W(13, 'red'), ALARM: W(13, 'alarm'),
      POLICE: W(14, 'police'), FOUR: W(14, 'four'), TOOK: W(14, 'took'), STAIRS14: W(14, 'stairs') };
    F.BITE0 = F.BIT;
    const canvasTex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
    // ================= the shaft of the Grand Pinnacle Hotel (cutaway: front wall removed) =================
    const G = K.group();
    const brick = K.mat('brick', '#7a4a3a', { detail: 0.4 }), conc = K.mat('rock', '#6a6a70', { detail: 0.6 }), steel = K.mat('metal', '#5a6068');
    K.slab(-1.9, 1.9, FL(10), FL(24), -1.6, -1.4, brick, G); K.slab(-2.1, -1.9, FL(10), FL(24), -1.6, 1.6, brick, G); K.slab(1.9, 2.1, FL(10), FL(24), -1.6, 1.6, brick, G); K.slab(-2.1, 2.1, FL(24), FL(24) + 0.3, -1.6, 1.6, conc, G); K.rbox(1.2, 0.8, 1.0, 0.05, K.paint('#3a3a40', { metal: 0.5 }), 0, FL(24) - 0.4, -0.3, G);
    K.slab(-1.9, 1.9, FL(10) - 0.2, FL(10), -1.6, 1.6, conc, G);
    for (const s of [-1, 1]) { K.rbox(0.12, FL(24) - FL(10), 0.18, 0.02, steel, s * (RAILX + 0.06), (FL(24) + FL(10)) / 2, -0.2, G); K.rbox(0.04, FL(24) - FL(10), 0.3, 0.01, steel, s * (RAILX + 0.13), (FL(24) + FL(10)) / 2, -0.2, G);
      for (let n = 10; n < 24; n++) for (const dy of [0.6, 2.4]) K.rbox(0.14, 0.12, 0.22, 0.02, steel, s * (RAILX + 0.12), FL(n) + dy, -0.2, G); }
    // landings: brass doors, floor numbers, a cage lamp, stencils; a pipe and a ladder run up the side wall
    const brass = K.gold({ rough: 0.3 });
    for (let n = 10; n <= 22; n++) { const y = FL(n);
      K.slab(-1.9, 1.9, y - 0.12, y, -1.4, -1.2, conc, G);
      for (const s of [-1, 1]) { const d = K.rbox(0.62, 2.1, 0.05, 0.02, K.paint(n === 13 ? '#a8823a' : '#8a6a3a', { rough: 0.3, metal: 0.4 }), s * 0.32, y + 1.05, -1.37, G); if (n === 13) DOOR13.push(d); }
      K.rbox(1.4, 0.08, 0.06, 0.02, brass, 0, y + 2.16, -1.36, G);
      const num = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.45), S.textMat(String(n), { bg: '#f2c230', fg: '#1a1a1a', w: 160, h: 100 })); num.position.set(-1.25, y + 2.7, -1.39); G.add(num);
      const st = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.24), S.textMat(['DANGER|SHAFT', 'NO|DIVING', 'FLOOR ' + n, 'WATCH|YOUR STEP'][n % 4], { bg: '#1a1a1a', fg: '#f2c230', w: 300, h: 80 })); st.position.set(1.15, y + 2.75, -1.39); G.add(st);
      K.cyl(0.06, 0.06, 0.18, K.paint('#2a2a2a'), 0.75, y + 2.5, -1.3, G, 10); K.sphere(0.07, new THREE.MeshBasicMaterial({ color: '#ffd890' }), 0.75, y + 2.45, -1.28, G); }
    { const p = K.cyl(0.07, 0.07, FL(24) - FL(10), K.paint('#7a2a2a', { rough: 0.4, metal: 0.3 }), -1.8, FL(10), -1.0, G, 10); void p; for (let k = 0; k < 18; k++) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.02, 6, 14), steel); c.rotation.x = Math.PI / 2; c.position.set(-1.8, FL(10) + k * 1.7, -1.0); G.add(c); } }
    for (const z of [0.6, 1.0]) K.cyl(0.02, 0.02, FL(24) - FL(10), steel, 1.82, FL(10), z, G, 6); for (let k = 0; k < 60; k++) K.rbox(0.03, 0.03, 0.42, 0.005, steel, 1.82, FL(10) + k * 0.5, 0.8, G);
    for (let k = 0; k < 30; k++) { const w = K.cyl(0.012, 0.012, 1.2, K.paint('#1a1a1a'), -1.86, FL(10) + 0.5 + k * 1.05, 0.2 + (k % 3) * 0.3, G, 4); w.rotation.x = 0.5 + (k % 2) * 0.4; }
    // cobwebs-ish dust + the counterweight (on its own rails at the back left)
    { const cw = K.rbox(0.5, 1.6, 0.25, 0.03, K.mat('metal', '#3a3a40'), -1.25, FL(15), -1.0, G); void cw; const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.2), S.textMat('2 TONS', { bg: '#3a3a40', fg: '#f2c230', w: 120, h: 60, border: false })); lb.position.set(-1.25, FL(15), -0.87); G.add(lb); }
    // extra shaft dressing: junction boxes, conduit clamps, fire-hose boxes, buckets left by the repair crew
    for (let n = 10; n <= 22; n++) { const y = FL(n); K.rbox(0.35, 0.45, 0.12, 0.03, K.paint('#8a8a90', { metal: 0.5 }), 1.55, y + 1.2, -1.3, G); const jb = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.1), S.textMat('HIGH|VOLTAGE', { bg: '#f2c230', fg: '#1a1a1a', w: 120, h: 50, border: false })); jb.position.set(1.55, y + 1.3, -1.23); G.add(jb);
      for (let k = 0; k < 4; k++) K.rbox(0.05, 0.08, 0.05, 0.01, steel, -1.8, y + 0.4 + k * 0.7, -0.92, G); K.rbox(0.5, 0.6, 0.18, 0.04, K.paint('#c0392b', { rough: 0.3 }), -1.55, y + 1.0, -1.3, G); K.cyl(0.12, 0.1, 0.22, K.paint(['#2a62c8', '#f2c230', '#2a8a4a'][n % 3]), 1.2 + (n % 2) * 0.3, y, -1.15, G, 12); }
    K.dust([0, FL(14), 0], [3.4, 14, 2.6], 260, '#ffe8c0', 0.03);
    // ================= the elevator car (the hero object) =================
    CAR = K.group(sc); const wood = K.mat('wood', '#7a3a24', { detail: 0.4 });
    const carpet = canvasTex(128, 128, (g) => { g.fillStyle = '#8a1a24'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#e8b04a'; g.lineWidth = 6; g.strokeRect(10, 10, 108, 108); g.fillStyle = '#e8b04a'; g.beginPath(); g.arc(64, 64, 16, 0, 7); g.fill(); });
    K.rbox(3.0, 0.16, 2.1, 0.04, K.mat('metal', '#3a3a40'), 0, -0.08, 0, CAR); K.slab(-1.42, 1.42, 0, 0.02, -0.95, 0.95, K.toon({ color: '#ffffff', map: carpet, kind: 'fabric' }), CAR, false);
    K.rbox(2.9, 2.6, 0.08, 0.02, wood, 0, 1.3, -1.0, CAR);                        // back wall (with the car doors)
    for (const s of [-1, 1]) { K.rbox(0.66, 2.1, 0.04, 0.02, K.chrome(), s * 0.34, 1.05, -0.94, CAR); }
    for (const s of [-1, 1]) { K.rbox(0.08, 2.6, 2.0, 0.02, wood, s * 1.45, 1.3, 0, CAR); K.rbox(0.06, 0.08, 2.0, 0.02, brass, s * 1.4, 1.0, 0, CAR); K.rbox(0.06, 0.08, 2.0, 0.02, brass, s * 1.4, 2.4, 0, CAR); }
    { const mir = K.rbox(0.02, 1.3, 1.2, 0.02, K.paint('#a8c0d0', { rough: 0.02, metal: 0.9 }), -1.4, 1.7, -0.2, CAR); void mir; K.rbox(0.03, 1.4, 1.3, 0.02, brass, -1.41, 1.7, -0.2, CAR); }
    K.rbox(3.0, 0.14, 2.1, 0.04, K.mat('metal', '#3a3a40'), 0, 2.67, 0, CAR);
    { const lp = K.cyl(0.3, 0.3, 0.05, new THREE.MeshBasicMaterial({ color: '#fff0c8' }), 0, 2.58, 0, CAR, 24); lp.userData.ndSkip = false; }
    // button panel (right wall) with many buttons + the big red ALARM
    { const pn = K.group(CAR); pn.position.set(1.39, 1.25, 0.45); pn.rotation.y = -Math.PI / 2; K.rbox(0.36, 0.95, 0.03, 0.02, brass, 0, 0, 0, pn);
      for (let r = 0; r < 7; r++) for (let c = 0; c < 3; c++) { const b = K.cyl(0.035, 0.035, 0.02, K.paint('#f4efe4', { rough: 0.3 }), -0.1 + c * 0.1, 0.38 - r * 0.1, 0.02, pn, 14); b.rotation.x = Math.PI / 2; b.position.z = 0.025; BTNS.push(b); }
      ALARM = K.cyl(0.07, 0.07, 0.04, K.paint('#d82a2a', { rough: 0.2 }), 0, -0.38, 0.03, pn, 20); ALARM.rotation.x = Math.PI / 2; ALARM.position.z = 0.03;
      const al = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.06), S.textMat('ALARM', { bg: '#d82a2a', fg: '#ffffff', w: 120, h: 34, border: false })); al.position.set(0, -0.28, 0.02); pn.add(al); }
    { const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.3), S.textMat('MAX 8 PEOPLE|NO SAFES', { bg: '#f4ead2', fg: '#7a1a1a', w: 260, h: 100 })); sg.position.set(0.9, 2.15, -0.95); CAR.add(sg); }
    { const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), S.textMat('GRAND PINNACLE', { bg: '#2a1a12', fg: '#e8c870', w: 400, h: 100 })); sg.position.set(0, 2.55, -0.95); CAR.add(sg); }
    // the crosshead on the roof + the hitch where the cable is tied
    K.rbox(2.9, 0.18, 0.3, 0.03, K.paint('#2a2a30', { metal: 0.4, rough: 0.4 }), 0, 2.95, -0.2, CAR); for (const s of [-1, 1]) K.rbox(0.14, 0.45, 0.3, 0.03, K.paint('#2a2a30', { metal: 0.4 }), s * 1.4, 2.7, -0.2, CAR); K.cyl(0.08, 0.1, 0.25, brass, 0, 3.0, -0.2, CAR, 14);
    // the safety jaws (hidden beside the rails, under the car): a wedge each side of each rail
    for (const s of [-1, 1]) { const blk = K.rbox(0.3, 0.4, 0.42, 0.03, K.paint('#c8a030', { rough: 0.3, metal: 0.5 }), s * (RAILX - 0.12), -0.3, -0.2, CAR); void blk;
      for (const sz of [-1, 1]) { const j = K.rbox(0.12, 0.32, 0.06, 0.02, K.paint('#e8e8f0', { metal: 0.8, rough: 0.2 }), s * (RAILX + 0.06), -0.3, -0.2 + sz * 0.2, CAR); JAWS.push({ m: j, sz }); } }
    // the cable (above the car) + the recoiling "snake" after the snap
    CABLE = K.cyl(0.045, 0.045, 30, K.mat('metal', '#3a3a40'), 0, 0, 0, sc, 8);
    for (let k = 0; k < 24; k++) { const seg = K.cyl(0.045, 0.045, 0.6, K.mat('metal', '#3a3a40'), 0, 0, 0, sc, 8); SNAKE.push(seg); }
    // the safe (900 pounds of diamonds)
    SAFE = K.group(CAR); SAFE.position.set(0.55, 0.02, -0.25); { K.rbox(0.9, 1.0, 0.75, 0.06, K.paint('#2a4a3a', { rough: 0.25, metal: 0.3 }), 0, 0.5, 0, SAFE); K.rbox(0.72, 0.82, 0.04, 0.04, K.paint('#1e3a2e', { rough: 0.3 }), 0, 0.5, 0.38, SAFE);
      const dial = K.cyl(0.13, 0.13, 0.05, brass, 0, 0, 0, SAFE, 24); dial.rotation.x = Math.PI / 2; dial.position.set(-0.1, 0.55, 0.41); K.rbox(0.05, 0.25, 0.06, 0.02, K.chrome(), 0.2, 0.55, 0.41, SAFE);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.14), S.textMat('PENTHOUSE', { bg: '#1e3a2e', fg: '#e8c870', w: 200, h: 56, border: false })); lb.position.set(0, 0.86, 0.405); SAFE.add(lb);
      const lb2 = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.12), S.textMat('900 LBS', { bg: '#1e3a2e', fg: '#f4efe4', w: 160, h: 48, border: false })); lb2.position.set(0, 0.2, 0.405); SAFE.add(lb2); }
    // the saw
    SAW = K.group(sc); { K.rbox(0.5, 0.12, 0.01, 0.01, K.chrome(), 0.3, 0, 0, SAW); K.rbox(0.12, 0.16, 0.05, 0.03, K.mat('wood', '#8a4a24'), 0, 0.02, 0, SAW); }
    // ================= x-ray explainer: the car, the rails, the jaws; a seatbelt beside it =================
    XR.g = K.group(sc); XR.g.position.set(30, 0, 0);
    { const bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.MeshBasicMaterial({ color: '#0a1428', fog: false })); bg.position.set(0, 4, -4); bg.userData.ndSkip = true; XR.g.add(bg); const gr = new THREE.GridHelper(16, 32, '#1e4a7a', '#12304e'); XR.g.add(gr);
      const hb = K.holoBox(2.6, 2.4, 1.8, 0, 2.4, 0, XR.g, '#7ae8ff'); XR.box = hb;
      for (const s of [-1, 1]) { K.rbox(0.12, 6.5, 0.18, 0.02, K.paint('#c0c4cc', { metal: 0.8, rough: 0.3 }), s * 1.5, 3.2, 0, XR.g); }
      XR.jaws = []; for (const s of [-1, 1]) for (const sz of [-1, 1]) { const j = K.rbox(0.2, 0.55, 0.12, 0.02, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd24a').multiplyScalar(1.4) }), s * 1.5, 1.4, sz * 0.24, XR.g); XR.jaws.push({ m: j, sz }); }
      XR.trace = K.trace([[-1.5, 3.6, 0.2], [-1.5, 1.5, 0.2]], { parent: XR.g, color: '#ff6a5a', r: 0.03 });
      // seatbelt analogy: a seat with a strap that locks
      const st = K.group(XR.g); st.position.set(4.0, 0, 0); XR.seat = st; K.rbox(1.0, 0.25, 0.9, 0.08, K.paint('#3a3a40'), 0, 0.6, 0, st); K.rbox(1.0, 1.3, 0.22, 0.08, K.paint('#3a3a40'), 0, 1.3, -0.4, st);
      XR.belt = K.rbox(0.12, 1.4, 0.03, 0.01, K.paint('#c0392b'), 0.2, 1.3, -0.25, st); XR.belt.rotation.z = 0.6;
      const lk = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), S.textMat('YANK = LOCK', { bg: '#0a1428', fg: '#ffd24a', w: 400, h: 100, border: false })); lk.position.set(0, 2.4, 0.1); st.add(lk); }
    // lamps (4): the car ceiling lamp (moves with the car), two shaft cage lamps, the x-ray
    LAMPC = K.lamp(0, CY0 + 2.3, 0.2, { color: '#ffd8a0', intensity: 10, distance: 8, glowS: 0.01, flicker: 0.02 });
    K.lamp(0.75, FL(13) + 2.4, -0.9, { color: '#ffc070', intensity: 7, distance: 7, glowS: 0.5 });
    K.lamp(0.75, FL(16) + 2.4, -0.9, { color: '#ffc070', intensity: 7, distance: 7, glowS: 0.5 });
    K.lamp(30, 5, 3, { color: '#bcd8ff', intensity: 12, distance: 12, glowS: 0.01 });
    // ================= cast =================
    VEL = K.stick({ jacket: '#5a1e6a', pants: '#1a1a24', hat: 'beanie', hatColor: '#1a1a24', scarf: '#c8a050', glasses: '#1a1a1a', hairStyle: 'ponytail', hair: '#c83a2a', gloves: '#1a1a1a', collar: '#ffffff' }, { key: 'velma' });
    TWI = K.stick({ jacket: '#2a2a40', pants: '#1a1a24', hat: 'cap', cap: '#c0392b', moustache: '#3a2418', gloves: '#e8b04a', belt: '#3a2418', hairStyle: 'spiky', hair: '#3a2a1e' }, { key: 'twitch' });
    MOO = K.stick({ jacket: '#6a4a2a', pants: '#2a2a30', hat: 'beanie', hatColor: '#c0392b', bowtie: '#f2c230', vest: '#3a3a40', hairStyle: 'short', hair: '#1a1a1a', build: 'stout' }, { key: 'moose' });
    COPS = [0, 1].map((k) => K.stick({ jacket: '#1e3a6a', pants: '#1a2440', hat: 'police', hatColor: '#1e3a6a', badge: true, tie: '#1a1a1a', moustache: k ? '#5a3a1e' : undefined, glasses: !k }, { key: 'cop' + k }));
    DOG = K.animal('dog', { name: 'noodle', scale: 0.8, color: '#8a4a24' });
  },
  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const xr = f >= F.TURNS - 6 && f < 1217;
    // ---------- car height ----------
    const T0 = F.DROPPED - 4, T1 = F.BIT; const a = (CY0 - CY1) / Math.pow((T1 - T0) / 30, 2);
    let cy = CY0 + 0.02 * Math.sin(f * 0.3) * (f < F.SNAP ? 1 : 0);
    if (f >= T0 && f < T1) { const t = (f - T0) / 30; cy = CY0 - a * t * t; } else if (f >= T1) { cy = CY1 - 0.06 * Math.exp(-(f - T1) / 5) * Math.cos((f - T1) * 0.9); }
    let jig = 0; if (f >= F.JUMPED && f < F.STILL + 10) jig = 0.015 * Math.sin(f * 2.1);
    CAR.position.set(0, cy + jig, 0);
    LAMPC.light.position.set(0, cy + 2.3, 0.2);
    // jaws: open, then bite on "bit"
    JAWS.forEach((j) => { const c = sm(T1 - 2, T1 + 1, f); j.m.position.z = -0.2 + j.sz * lerp(0.2, 0.1, c); });
    if (f >= T1 && f < T1 + 14) for (const s of [-1, 1]) K.sparks(f, T1, T1 + 12, [s * (RAILX + 0.06), cy - 0.3, -0.2], { dir: [0, 1, 0.5], rate: 10, speed: 3 });
    // cable: attached to the roof until the snap, then a snake of segments recoils up the shaft
    CABLE.visible = f < F.SNAP; CABLE.position.set(0, cy + 3.05, -0.2);
    SNAKE.forEach((s, k) => { const t = (f - F.SNAP) / 30; s.visible = f >= F.SNAP && t < 2.5; if (!s.visible) return; const y = CY0 + 3.1 + k * 0.6 + t * t * 9 + t * 6; s.position.set(0.25 * Math.sin(k * 0.8 + t * 14), y, -0.2 + 0.2 * Math.cos(k * 0.7 + t * 11)); s.rotation.set(0.5 * Math.sin(k + t * 10), 0, 0.6 * Math.cos(k * 0.9 + t * 12)); });
    // ---------- the gang ----------
    const inCar = (x, z) => ({ x, y: CAR.position.y, z });
    { // Twitch: on the roof sawing until the snap, then inside
      let p, k; if (f < F.SNAP + 4) { p = { x: -0.35, y: CAR.position.y + 3.04, z: 0.15 }; k = [[0, 'reach', { expr: 'grin', R: [0.45, -0.25 + 0.12 * Math.sin(f * 1.2), 'open'], L: [0.4, -0.3, 'open'] }], [F.SNAP, 'shock', { expr: 'shock' }]]; }
      else { p = inCar(-0.55, 0.35); k = [[F.SNAP + 4, 'scared', { expr: 'scared' }], [F.BIT, 'shock', { expr: 'shock' }], [F.JUMPED - 2, 'jump', { expr: 'angry' }], [F.HAMMER - 4, 'hammer', { expr: 'angry' }], [F.TRAMP, 'shock', { expr: 'confused' }], [F.GRAV12, 'idle', { expr: 'deadpan' }], [F.ALARM, 'shock', { expr: 'shock' }], [F.STAIRS14, 'facepalm', { expr: 'pained' }]]; }
      TWI.set(T.act(f, k, { seed: 4, blink: blink(4) }), { ...p, yaw: f < F.SNAP + 4 ? 0.3 : 0.25 }); TWI.root.visible = !xr; }
    { const k = [[0, 'cheer', { expr: 'gloat' }], [F.PLAN - 3, 'show', { expr: 'smug', R: [0.6, -0.3, 'paper'] }], [F.GRAVITY - 3, 'pointUp', { expr: 'gloat', talk: true }], [F.SNAP, 'shock', { expr: 'shock' }], [F.WAVED - 3, 'wave', { expr: 'grin' }],
        [F.BIT - 1, 'shock', { expr: 'shock' }], [F.JUMPED, 'jump', { expr: 'angry' }], [F.STOMPED - 2, 'angry', { expr: 'angry' }], [F.GRUDGE - 6, 'think', { expr: 'confused' }], [F.WHISP - 3, 'pointUp', { expr: 'nervous', talk: true }], [F.LAUGHED, 'idle', { expr: 'sad' }], [F.ALARM, 'scared', { expr: 'scared' }], [F.POLICE, 'facepalm', { expr: 'pained' }]];
      VEL.set(T.act(f, k, { seed: 2, blink: blink(2) }), { ...inCar(-0.15, 0.2), yaw: 0 }); VEL.root.visible = !xr; }
    { const bounce = f >= F.BOUNCED - 4 && f < F.STILL + 6; const k = [[0, 'hips', { expr: 'grin' }], [F.SNAP, 'scared', { expr: 'scared' }], [F.BIT, 'shock', { expr: 'shock' }], [F.STOMPED, 'angry', { expr: 'angry' }], [F.BOUNCED - 4, 'jump', { expr: 'excited' }], [F.STILL, 'shrug', { expr: 'confused' }], [F.LAUGHED, 'idle', { expr: 'deadpan' }], [F.ALARM, 'shock', { expr: 'shock' }], [F.TOOK, 'facepalm', { expr: 'sad' }]];
      const by = bounce ? 1.02 + Math.abs(Math.sin((f - F.BOUNCED) * 0.28)) * 0.5 : 0; MOO.set(T.act(f, k, { seed: 6, blink: blink(6) }), { x: bounce ? 0.55 : 0.85, y: CAR.position.y + by, z: bounce ? -0.25 : 0.45, yaw: -0.25 }); MOO.root.visible = !xr; }
    // Noodle: begs at the button panel, finally presses ALARM (jumps)
    { const press = f >= F.PRESSED - 4 && f < F.ALARM + 8; DOG.set(f, { mode: press ? 'jump' : f < F.SNAP ? 'beg' : f < F.BIT ? 'sit' : 'beg', x: 1.05, y: CAR.position.y + (press ? 0.25 : 0), z: 0.6, yaw: Math.PI / 2 - 0.25, expr: f >= F.ALARM ? 'happy' : f >= F.BIT && f < F.GRUDGE ? 'shock' : 'happy', wag: true, look: 0.4 }); DOG.root.visible = !xr; }
    ALARM.scale.y = f >= F.ALARM && f < F.ALARM + 8 ? 0.4 : 1;
    BTNS.forEach((b, k) => { b.material.emissive && b.material.emissive.set(f >= F.ALARM && (Math.floor(f / 4) + k) % 2 ? '#ff4040' : '#000000'); });
    // the police: the floor-13 doors slide open above the car; they look down
    { const op = sm(F.POLICE - 6, F.POLICE + 10, f); DOOR13.forEach((d, s) => { d.position.x = (s ? 1 : -1) * (0.32 + op * 0.6); });
      COPS.forEach((c, k) => { const vis = f >= F.POLICE - 6 && !xr; c.root.visible = vis; c.set(T.act(f, [[0, 'point', { expr: 'stern' }], [F.TOOK, 'hips', { expr: 'smug' }]], { seed: 30 + k, blink: blink(30 + k) }), { x: -0.35 + k * 0.7, y: FL(13), z: -1.15 + 0.0 * k, yaw: 0 }); c.root.visible = vis; }); }
    // the saw in Twitch's hand
    SAW.visible = f < F.SNAP + 2; { const v = new THREE.Vector3(); TWI.hands.R.getWorldPosition(v); SAW.position.copy(v); SAW.rotation.set(0, -0.3, -0.3); }
    if (f < F.SNAP) K.sparks(f, 0, F.SNAP, () => [0, CAR.position.y + 3.25, -0.2], { dir: [0.4, 1, 0.5], rate: 3, speed: 1.6 });
    // x-ray
    XR.g.visible = xr; { const bite = sm(F.BITE - 3, F.BITE + 2, f); XR.jaws.forEach((j) => { j.m.position.z = j.sz * lerp(0.28, 0.13, bite); j.m.position.y = 1.4 + (1 - bite) * 0; }); XR.box.position.y = 2.4 - (f < F.FALL ? 0 : Math.min(0.9, 0.9 * sm(F.FALL, F.BITE, f))) * 0; XR.trace.show(sm(F.JAWS, F.RAILS + 6, f)); XR.belt.rotation.z = 0.6 + (f >= F.YANK - 2 ? 0.08 * Math.exp(-(f - F.YANK) / 4) * Math.cos(f) : 0.15 * Math.sin(f * 0.2) * (f >= F.SEATBELT ? 1 : 0)); }
    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.05) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const cyy = CAR.position.y, CARP = [[-1.45, cyy, 0], [1.45, cyy + 2.7, 0]], ROOF = [[-0.6, cyy + 3.0, 0], [0.4, cyy + 5.0, 0]];
    const C = (y, z = 5.6, x = 0.4) => ({ pos: [x, y, z], look: [0, y - 0.1, -0.3], fov: 42 });
    if (sh(0, 56)) {              // 1. hook: Twitch saws the cable from the roof, the gang + safe inside (full, push)
      cam = K.fit([...CARP, ...ROOF], { yaw: lerp(78, 84, u), pitch: 6, fov: 42 * K.push(u, 0.05), margin: 1.05, maxDist: 7.5 });
    } else if (sh(56, 111)) {     // 2. up to the roof: sawing, sparks (medium, low on the saw)
      cam = K.fit([...ROOF, [0, cyy + 2.9, 0]], { yaw: lerp(66, 74, u), pitch: -4, fov: 40, margin: 1.35, maxDist: 4 }); dof = { focus: 3, cinf: 8 };
    } else if (sh(111, 168)) {    // 3. tilt down: the penthouse safe (glide)
      cam = { pos: [lerp(1.2, 0.9, u), cyy + lerp(2.8, 1.4, e3(u)), 3.2], look: [0.55, cyy + 0.6, -0.25], fov: 40 }; dof = { focus: 3.4, cinf: 8 };
    } else if (sh(168, 217)) {    // 4. 900 pounds of diamonds (insert on the safe label, push)
      cam = { pos: [0.6, cyy + 0.75, 1.6 - u * 0.2], look: [0.55, cyy + 0.5, -0.25], fov: 40 }; dof = { focus: 1.8, cinf: 14 };
    } else if (sh(217, 300)) {    // 5. Velma's plan (full, push on "gravity")
      cam = K.fit([...CARP], { yaw: lerp(70, 80, u), pitch: 4, fov: 42 * K.push(u, 0.06), margin: 1.02, maxDist: 6 });
    } else if (sh(300, 357)) {    // 6. "Gravity does the lifting!" (medium on Velma, punch)
      const p = VEL.root.position; cam = K.fit([[p.x, p.y, p.z], [p.x, p.y + 2.0, p.z]], { yaw: lerp(64, 70, u), pitch: 4, fov: 38 * K.punch(f, F.GRAVITY, 0.14, 6), margin: 1.35, maxDist: 4 });
    } else if (sh(357, 450)) {    // 7. Noodle wants one button. Any button. (insert-medium on the dog + panel)
      const p = DOG.root.position; cam = { pos: [p.x - 0.4, p.y + 1.0, p.z + 2.0 - 0.2 * u], look: [p.x + 0.15, p.y + 0.6, p.z - 0.1], fov: 44 }; dof = { focus: 2.1, cinf: 10 };
    } else if (sh(450, 500)) {    // 8. Twitch saws the last strand (roof, full)
      cam = K.fit([...ROOF, [0, cyy + 2.8, 0]], { yaw: lerp(100, 94, u), pitch: 4, fov: 40, margin: 1.25, maxDist: 5 });
    } else if (sh(500, 590)) {    // 9. SNAP — the cable shoots up the shaft like a startled snake (tilt up the shaft)
      cam = ofs({ pos: [0.3, cyy + 1.6, 4.8], look: [0, cyy + lerp(3.4, 9, e3(u)), -0.4], fov: 46 }, shk(F.SNAP, 0.05));
    } else if (sh(590, 640)) {    // 10. the elevator drops (wide; camera falls with it, lagging)
      cam = { pos: [0.3, cyy + 2.2 + (f - 590) * 0.02, 6.6], look: [0, cyy + 1.3, -0.3], fov: 48, mb: 1 };
    } else if (sh(640, 689)) {    // 11. Velma waves goodbye to floor fourteen (follow, medium)
      cam = K.fit(CARP, { yaw: 92, pitch: 4, fov: 44, margin: 1.0, maxDist: 6 }); cam.mb = 1;
    } else if (sh(689, 740)) {    // 12. SCREECH — the jaws bite the rail (low insert on the jaw, sparks, shake)
      cam = ofs({ pos: [1.1, cyy - 1.0, 1.7], look: [RAILX, cyy - 0.3, -0.2], fov: 42 * K.punch(f, F.BIT, 0.16, 6) }, shk(F.BIT, 0.06)); dof = { focus: 2.0, cinf: 12 };
    } else if (sh(740, 795)) {    // 13. stopped dead between twelve and thirteen (wide, both numbers)
      cam = K.fit([...CARP, [-1.25, FL(13) + 2.9, -1.4], [-1.25, FL(12) + 2.5, -1.4]], { yaw: lerp(84, 90, u), pitch: 2, fov: 44, margin: 1.02, maxDist: 8 });
    } else if (sh(795, 840)) {    // 14. they jump, they stomp (full, shake)
      cam = ofs(K.fit(CARP, { yaw: lerp(60, 66, u), pitch: 6, fov: 42, margin: 1.05, maxDist: 6 }), [0.01 * Math.sin(f * 2), 0.012 * Math.sin(f * 2.4), 0]);
    } else if (sh(840, 893)) {    // 15. Twitch hits the floor with a hammer. Nothing. (medium, low)
      const p = TWI.root.position; cam = K.fit([[p.x, p.y, p.z], [p.x, p.y + 1.9, p.z], [p.x + 0.6, p.y, p.z + 0.4]], { yaw: lerp(110, 104, u), pitch: 8, fov: 40, margin: 1.35, maxDist: 4 });
    } else if (sh(893, 960)) {    // 16. Big Moose trampolines on the safe (full, follows his bounces)
      cam = K.fit([...CARP.map((q) => [q[0] * 0.7, q[1], q[2]]), [0.55, cyy + 3.0, 0]], { yaw: lerp(96, 88, u), pitch: 4, fov: 42, margin: 1.02, maxDist: 6 });
    } else if (sh(960, 1005)) {   // 17. holding a grudge? (outside the car, looking at the shaft from below)
      cam = { pos: [0.6, cyy - 1.6, 4.2], look: [0, cyy + 1.2, -0.4], fov: 46 }; dof = { focus: 4.4, cinf: 6 };
    } else if (sh(1005, 1100)) {  // 18. x-ray: steel jaws beside the rails; fall too fast and they bite (orbit)
      const g = XR.g.position, an = lerp(-0.25, 0.25, u); cam = { pos: [g.x + 1.3 + Math.sin(an) * 5.2, 2.4, g.z + Math.cos(an) * 5.2], look: [g.x + 1.4, 2.0, g.z], fov: 44 }; dof = { focus: 5.2, cinf: 5 };
    } else if (sh(1100, 1160)) {  // 19. jaws close-up in the x-ray (push)
      const g = XR.g.position; cam = { pos: [g.x - 0.6, 1.9, g.z + 2.6 - 0.3 * u], look: [g.x - 1.5, 1.4, g.z], fov: 40 * K.punch(f, F.BITE, 0.14, 6) }; dof = { focus: 2.7, cinf: 10 };
    } else if (sh(1160, 1217)) {  // 20. like a seatbelt that locks when you yank it (x-ray seat)
      const g = XR.g.position; cam = { pos: [g.x + 4.4, 1.9, g.z + 3.2], look: [g.x + 4.0, 1.4, g.z], fov: 40 }; dof = { focus: 3.3, cinf: 8 };
    } else if (sh(1217, 1300)) {  // 21. "Gravity does the lifting," whispered. Nobody laughed. (medium, the gang)
      cam = K.fit([...CARP.map((q) => [q[0] * 0.8, q[1], q[2]])], { yaw: lerp(76, 70, u), pitch: 2, fov: 40 * K.push(u, 0.06), margin: 1.0, maxDist: 5 });
    } else if (sh(1300, 1394)) {  // 22. Noodle presses the big red ALARM (insert, then full with flashing)
      const p = DOG.root.position; cam = f < 1360 ? { pos: [p.x - 0.8, p.y + 1.0, p.z + 1.5], look: [p.x + 0.3, p.y + 0.6, p.z - 0.15], fov: 40 * K.punch(f, F.ALARM, 0.12, 6) } : K.fit(CARP, { yaw: lerp(80, 86, u), pitch: 4, fov: 42 * K.punch(f, F.ALARM, 0.14, 6), margin: 1.02, maxDist: 6 }); dof = f < 1360 ? { focus: 1.8, cinf: 12 } : null;
    } else if (sh(1394, 1456)) {  // 23. the police arrive: doors of 13 slide open above them (tilt up)
      cam = K.fit([...CARP, [-0.6, FL(13), -1.2], [0.6, FL(13) + 2.0, -1.2]], { yaw: lerp(86, 92, u), pitch: lerp(2, 10, u), fov: 44, margin: 1.02, maxDist: 8 });
    } else {                      // 24. they took the stairs (medium on the cops looking down, push)
      cam = K.fit([...COPS.flatMap((c) => { const p = c.root.position; return [[p.x, p.y, p.z], [p.x, p.y + 2, p.z]]; }), [0, cyy + 2.7, 0]], { yaw: lerp(80, 76, u), pitch: 12, fov: 40 * K.push(u, 0.08), margin: 1.1, maxDist: 6 });
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    K.mist(f, 999, 12); K.mist(f, 1211, 12);
    // ---------- graphics ----------
    K.badge(f, F.NINE, '900 LBS', [0.55, cyy + 1.3, -0.25], { icon: 'weight', f1: 217 });
    K.badge(f, F.STAIRS, 'NO STAIRS · NO BUTTONS', { sx: 0.42, sy: 0.17 }, { icon: 'x', f1: 357 });
    K.badge(f, F.FOURTEEN, 'FLOOR 14 ↓', { sx: 0.42, sy: 0.17 }, { icon: 'down', f1: 689 });
    K.badge(f, F.TWELVE, 'STUCK: 12½', { sx: 0.42, sy: 0.17 }, { style: 'stamp', icon: 'warn', f1: 893 });
    K.badge(f, F.BITE, 'TOO FAST = BITE', { sx: 0.42, sy: 0.17 }, { icon: 'check', f1: 1217 });
    K.badge(f, F.LOCKS, 'LOCKS', { sx: 0.42, sy: 0.2 }, { style: 'stamp', icon: 'check', f1: 1217 });
    K.emote(f, F.NOODLE, 'heart', () => { const p = DOG.root.position; return [p.x, p.y + 0.9, p.z]; }, { dur: 26 });
    K.emote(f, F.SNAP, 'bang', VEL, { dur: 22 });
    K.emote(f, F.BIT, 'qbang', MOO, { dur: 24 });
    K.emote(f, F.GRUDGE - 4, 'anger', TWI, { dur: 28 });
    K.emote(f, F.ALARM, 'bang', () => { const p = DOG.root.position; return [p.x, p.y + 0.9, p.z]; }, { dur: 24 });
    const alarm = f >= F.ALARM && !xr && (Math.floor(f / 5) % 2 === 0);
    const Lt = xr ? K.light('night', { az: 120, el: 50, exposure: 1.2, ink: 0.4, cardTint: '#e0e8ff' })
      : K.light('interior', { az: 110, el: 60, hemi: 0.5, sunI: 1.0, sun: alarm ? '#ff7a6a' : '#ffd6a8', exposure: 1.35, sat: 0.8, bloom: 0.6, vig: 0.4, ink: 0.55, cardTint: alarm ? '#ffe0e0' : '#fff0e0', fog: '#140e0c', fogNear: 10, fogFar: 30 });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
