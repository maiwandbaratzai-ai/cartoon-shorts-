// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Why AMBULANCE Is Written Backwards" — invented story, engine 5: The Complaint Desk (SCRIPTS.md §000). 64 s TikTok.
// Sign painter Gordy ("Customer's always right!") letters AMBULANCE backwards on Honkton's brand-new ambulance; eleven
// people line up to complain, one is the mayor. Freckles the dalmatian only wants to ride along and howl (he practises in
// the shop window: two more complaints). Gordy "fixes" it. The baker sprains his ankle at the pie contest; the ice cream
// truck ahead reads ECNALUBMA in his mirror ("Soup, probably") and keeps licking at 12 mph. "Too slow!" — Gordy doubles
// the letters; the tuba band's bus sees a giant ECNALUBMA and waves hello. The baker waits forty minutes on one foot.
// Old Ines holds a hand mirror up to Gordy's first (backwards) test board: it reads AMBULANCE. Drivers see you in their
// mirrors; mirrors flip words, so you flip them first. Every complainer gets a mirror; the mayor goes home quietly.
// Next call, cars split like a zipper and Freckles howls the whole way. Real why: mirror lettering reads right in a mirror.
import { TOTAL, LINES, wf } from './ambumirror_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, GORDY, MAYOR, INES, ICEMAN, BAKER, MEDIC, QUEUE = [], FRECK, AMB, LET = [], GLY = {}, LIGHTB = [], ICE, CONE, BUS, TUBAS = [], WAVERS = [], TENT, MIRV, MIRMAT = {}, HANDM, BOARD, DESK, MEGA, PIE, MIRRS = [], TRC, LAMPS = {}, CARS = [], EXTRAS, BIRDS = [];
const PARK = [-3.2, 0, -2.3];     // ambulance parked at the curb in front of Gordy's shop (front faces +x)
const DESKP = [3.2, 0.15, -6.2];  // the complaint desk on the sidewalk
const TENTX = 104;                // the pie contest tent

function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const glyph = (ch, flip, col = '#d8202a') => new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(128, 160, (g, w, h) => { g.clearRect(0, 0, w, h); g.save(); if (flip) { g.translate(w, 0); g.scale(-1, 1); }
  g.font = '900 140px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#ffffff'; g.strokeText(ch, w / 2, h / 2 + 6); g.fillStyle = col; g.fillText(ch, w / 2, h / 2 + 6); g.restore(); }) });
const wordTex = (txt, flip, bg = '#f4f4f0') => canvasTex(512, 160, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.save(); if (flip) { g.translate(w, 0); g.scale(-1, 1); }
  g.font = '900 92px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#d8202a'; g.fillText(txt, w / 2, h / 2 + 4); g.restore(); });

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { PAINTED: W(0, 'painted'), AMB0: W(0, 'ambulance'), BACK: W(0, 'backwards'), NOON: W(1, 'noon'), ELEVEN: W(1, 'eleven'), COMPLAIN: W(1, 'complain'), MAYOR1: W(1, 'mayor'),
      DESK: W(2, 'desk'), CUST2: W(2, 'customers'), RIGHT2: W(2, 'right'), FRECKLES: W(3, 'freckles'), RIDE: W(3, 'ride'), HOWL: W(3, 'howl'),
      PRACT: W(4, 'practiced'), WINDOW: W(4, 'window'), OWOO: W(4, 'owooo'), TWO: W(4, 'two'), NORMAL: W(5, 'normal'), NEAT: W(5, 'neat'), SHINY: W(5, 'shiny'), CORRECT: W(5, 'correct'),
      BAKER: W(6, 'baker'), SPRAINED: W(6, 'sprained'), PIE6: W(6, 'pie'), ICE: W(7, 'ice'), CHECKED: W(7, 'checked'), MIRROR7: W(7, 'mirror'), ECNA: W(7, 'ecnalubma'), SOUP: W(7, 'soup'),
      LICK: W(8, 'licking'), TWELVE: W(8, 'twelve'), TOO: W(9, 'too'), SLOW: W(9, 'slow'), CUST9: W(9, 'customers'), DOUBLED: W(9, 'doubled'), LETTERS: W(9, 'letters'),
      TUBA: W(10, 'tuba'), GIANT: W(10, 'giant'), ECNA10: W(10, 'ecnalubma'), WAVED: W(10, 'waved'), WAITED: W(11, 'waited'), FORTY: W(11, 'forty'), FOOT: W(11, 'foot'),
      INES: W(12, 'ines'), HELD: W(12, 'held'), HMIRROR: W(12, 'mirror'), FIRST13: W(13, 'first'), PERF: W(13, 'perfectly'), AMB13: W(13, 'ambulance'),
      TAPPED: W(14, 'tapped'), SMILED: W(14, 'smiled'), DRIVERS: W(15, 'drivers'), MIRRORS15: W(15, 'mirrors'), FLIP: W(15, 'flip'), FIRST15: W(15, 'first'),
      BACK16: W(16, 'backwards'), HANDED: W(16, 'handed'), MIRROR16: W(16, 'mirror'), MAYOR17: W(17, 'mayor'), OH: W(17, 'oh'), HOME: W(17, 'home'),
      NEXT: W(18, 'next'), SPLIT: W(18, 'split'), ZIPPER: W(18, 'zipper'), FRECK18: W(18, 'freckles'), HOWLED: W(18, 'howled') };
    F.END = TOTAL - 6;

    // ================= Honkton: a long sunny main street =================
    S.street({ len: 160, width: 7, sidewalk: 4.5, crossings: [14, 60], x0: 45 });
    K.slab(-80, 170, -0.2, -0.01, -60, 60, K.mat('grime', '#6a8a4a', { amt: 0.5 }), sc, false);
    let x = -34, i = 0;
    while (x < 124) { const w = 6 + (i * 7 % 3); let shop = [null, 'BAKERY', null, 'CAFE', 'BOOKS', null, 'FLOWERS', null, 'HARDWARE', null, 'TOYS', null][i % 12]; if (x > -5 && x < 3) shop = "GORDY'S SIGNS"; if (x > 6 && x < 14) shop = 'PAINT STORE';
      const b = S.building({ w, d: 9, floors: 2 + (i % 2), seed: i + 1, shop, shutters: i % 3 === 0 ? '#2a5a3a' : null, flowers: i % 2 === 0, kind: i % 5 === 3 ? 'plaster' : 'brick' }); b.position.set(x + w / 2, 0.15, -8); x += w + 0.05; i++; }
    x = -34; i = 30;
    while (x < 124) { const w = 6 + (i * 5 % 3); if (x > TENTX - 12 && x < TENTX + 8) { x += w; i++; continue; } const b = S.building({ w, d: 9, floors: 2 + (i % 3 === 0 ? 1 : 0), seed: i + 1, shop: i % 4 === 0 ? ['CAFE', 'SHOES', 'DINER', 'BARBER'][(i / 4 | 0) % 4] : null, shutters: i % 4 === 1 ? '#7a2a2a' : null, flowers: true }); b.position.set(x + w / 2, 0.15, 8); b.rotation.y = Math.PI; x += w + 0.05; i++; }
    for (let k = -30; k <= 120; k += 9) for (const s of [-1, 1]) { if (Math.abs(k) < 8 && s < 0) continue; const t = S.tree({ h: 4.2, seed: k + s * 7 }); t.position.set(k + (s > 0 ? 4 : 0), 0.15, s * 5.7); }
    for (let k = -24; k <= 120; k += 14) { const l = S.streetLamp(); l.position.set(k, 0.15, -4.1); }
    for (const [kk, sx, sz] of [['yield', 12, 4.2], ['warn', 40, -4.2], ['arrow', 70, 4.2], ['bike', 28, -4.2], ['parking', 52, 4.2]]) { const s = S.sign(kk); s.position.set(sx, 0.15, sz); s.rotation.y = sz > 0 ? Math.PI : 0; }
    for (const [bx, bz, r] of [[-10, -5.6, 0], [22, 5.6, Math.PI], [46, -5.6, 0]]) { const b = S.bench(); b.position.set(bx, 0.15, bz); b.rotation.y = r; }
    for (const [px, pz] of [[-6, -6.2], [16, 6.2], [36, -6.2], [78, 6.2]]) { const p = S.planter(K.scene, px); p.position.set(px, 0.15, pz); }
    for (const [cx, cz, kind, seed] of [[-14, -2.6, 'hatch', 2], [30, 2.6, 'taxi', 4], [48, -2.6, 'hatch', 5], [66, 2.6, 'van', 6], [-20, 2.6, 'hatch', 7]]) { const c = S.car({ kind, seed }); c.g.position.set(cx, 0, cz); if (cz > 0) c.g.rotation.y = Math.PI; }
    for (const [z0, z1] of [[-7.9, -3.7], [3.7, 7.9]]) N.scatter({ x0: -30, x1: 124, z0, z1, h: () => 0.15, kinds: { leaf: 2600, pebble: 1800, twig: 400, flowerR: 300 }, clump: true, seed: z0 < 0 ? 3 : 4 });
    { const bulbM = ['#ffd070', '#ff6a5a', '#8ad0ff', '#a0ff8a'].map((c) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.5) })), flagM = ['#c8202a', '#f2c230', '#2a62c8', '#2a9a4a'].map((c) => K.toon({ color: c, kind: 'fabric' }));
      for (const x0 of [-8, 6, 20, 34, 48, 62, 76, 90, 104]) for (let i = 0; i <= 24; i++) { const t = i / 24; const y = 5.4 - Math.sin(Math.PI * t) * 1.0, z = lerp(-7.6, 7.6, t);
        if (i % 2) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), bulbM[i % 4]); b.position.set(x0, y, z); b.userData.ndSkip = true; sc.add(b); } else { const fl = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 3), flagM[(i / 2) % 4]); fl.rotation.x = Math.PI; fl.position.set(x0, y - 0.18, z); sc.add(fl); } } }
    for (let k = 0; k < 40; k++) { const x = -28 + k * 3.8; for (const s of [-1, 1]) { if (hash(k + s) < 0.5) continue; const p = K.group(sc); p.position.set(x, 0.15, s * 7.4); K.cyl(0.16, 0.12, 0.3, K.paint(['#c0632a', '#2a5a8a', '#8a3a4a'][k % 3], { rough: 0.5 }), 0, 0, 0, p, 12); for (let j = 0; j < 4; j++) K.sphere(0.12, K.toon({ color: j % 2 ? '#3f7a34' : '#e0482a', kind: 'fabric' }), (hash(k * 5 + j) - 0.5) * 0.2, 0.4 + hash(j + k) * 0.1, (hash(k + j * 3) - 0.5) * 0.2, p); } }
    EXTRAS = S.extras(8, { x0: TENTX - 8, len: 16, z: 5.6, spread: 1.0, seed: 90, stillShare: 0.8 }).concat(S.extras(10, { x0: 16, len: 60, z: -5.4, spread: 1.2, seed: 5 }).concat(S.extras(8, { x0: 20, len: 60, z: 5.4, spread: 1.0, seed: 60 })));
    { const b = S.board('HONKTON|PIE CONTEST TODAY!', 3.0, 1.4, { frame: '#c8202a' }); b.position.set(-12, 0.15, 6.0); b.rotation.y = Math.PI; }
    // ================= the complaint desk, the take-a-number pole, Gordy's backwards test board =================
    DESK = K.group(sc); DESK.position.set(...DESKP); { const wd = K.mat('wood', '#8a5a34'); K.rbox(1.8, 1.0, 0.7, 0.05, wd, 0, 0.5, 0, DESK); K.rbox(1.9, 0.06, 0.8, 0.02, K.paint('#2a62c8', { rough: 0.4 }), 0, 1.03, 0, DESK);
      for (const sx of [-0.85, 0.85]) K.cyl(0.04, 0.04, 1.4, wd, sx, 1.0, -0.3, DESK, 8); const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.4), S.textMat('COMPLAINTS', { bg: '#f2c230', fg: '#1a1a1a', w: 600, h: 130, border: false })); sg.position.set(0, 2.45, -0.3); DESK.add(sg); K.rbox(1.9, 0.5, 0.06, 0.03, K.paint('#1a1a1a'), 0, 2.45, -0.34, DESK);
      const nb = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.3), S.textMat('NOW|SERVING: 13', { bg: '#f4ead2', fg: '#c8202a', w: 240, h: 120 })); nb.position.set(0, 0.6, 0.36); DESK.add(nb);
      K.cyl(0.1, 0.1, 0.12, K.paint('#c8202a'), 0.6, 1.06, 0.1, DESK, 16); K.rbox(0.3, 0.02, 0.22, 0.01, K.paint('#f4efe4'), -0.4, 1.07, 0.05, DESK); K.cyl(0.05, 0.05, 0.12, K.paint('#2a2a30'), -0.1, 1.06, 0.15, DESK, 12);
      const tn = K.group(DESK); tn.position.set(1.3, 0, 0.3); K.cyl(0.03, 0.03, 1.2, K.chrome(), 0, 0, 0, tn, 8); K.rbox(0.2, 0.25, 0.15, 0.04, K.paint('#c8202a'), 0, 1.25, 0, tn); }
    BOARD = K.group(sc); { K.rbox(1.6, 0.7, 0.05, 0.02, K.mat('wood', '#c89a5a'), 0, 0, 0, BOARD); const t = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 0.5), new THREE.MeshStandardMaterial({ map: wordTex('AMBULANCE', true, '#e8d8b8'), roughness: 0.7 })); t.position.z = 0.03; BOARD.add(t); }
    BOARD.position.set(-0.9, 0.55, -7.5); BOARD.rotation.set(-0.2, 0, 0);
    // ================= the ambulance (hero prop) =================
    AMB = K.group(sc); { const wht = K.paint('#f6f6f2', { rough: 0.22 }), red = K.paint('#d8202a', { rough: 0.25 }), blk = K.paint('#1d1d22', { rough: 0.6 }), ch = K.chrome(), gl = K.paint('#1f2a36', { rough: 0.05, metal: 0.4, env: 1.8 });
      K.rbox(3.2, 2.1, 2.0, 0.12, wht, -0.9, 1.55, 0, AMB);                                    // box body
      K.rbox(1.6, 1.15, 1.9, 0.18, wht, 1.4, 1.05, 0, AMB);                                    // cab / hood
      K.rbox(0.9, 0.75, 1.8, 0.14, wht, 0.75, 2.0, 0, AMB); K.rbox(0.08, 0.6, 1.6, 0.04, gl, 1.18, 2.0, 0, AMB);   // cab roof + windscreen
      K.rbox(4.9, 0.28, 2.04, 0.06, red, 0.2, 0.95, 0, AMB); K.rbox(0.1, 0.4, 1.5, 0.04, ch, 2.36, 0.78, 0, AMB);  // red stripe, grille
      for (let k = 0; k < 6; k++) K.rbox(0.03, 0.3, 0.06, 0.01, blk, 2.44, 0.78, -0.6 + k * 0.24, AMB);
      for (const z of [-0.75, 0.75]) { K.sphere(0.13, ch, 2.36, 0.85, z * 1.05, AMB); const hl = new THREE.Mesh(new THREE.CircleGeometry(0.1, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff4d0').multiplyScalar(1.4) })); hl.position.set(2.5, 0.85, z * 1.05); hl.rotation.y = Math.PI / 2; AMB.add(hl); }
      for (const z of [-1.08, 1.08]) { K.rbox(0.1, 0.32, 0.08, 0.03, blk, 1.0, 2.0, z, AMB); const m = K.rbox(0.03, 0.26, 0.2, 0.02, ch, 1.05, 2.0, z + (z > 0 ? 0.04 : -0.04), AMB); void m; }
      for (const z of [-1.005, 1.005]) { const t = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.55), new THREE.MeshStandardMaterial({ map: wordTex('AMBULANCE', false, '#f6f6f2'), roughness: 0.4 })); t.position.set(-0.9, 1.75, z); if (z < 0) t.rotation.y = Math.PI; AMB.add(t);
        const st = new THREE.Mesh(new THREE.CircleGeometry(0.32, 6), K.paint('#2a62c8', { rough: 0.3 })); st.position.set(0.3, 1.75, z * 1.001); if (z < 0) st.rotation.y = Math.PI; AMB.add(st); }
      K.rbox(1.3, 0.14, 1.6, 0.05, blk, 0.6, 2.42, 0, AMB);                                    // light bar
      for (let k = 0; k < 4; k++) { const L = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.36), new THREE.MeshBasicMaterial({ color: k % 2 ? '#3a6aff' : '#ff3a3a' })); L.position.set(0.6, 2.56, -0.6 + k * 0.4); AMB.add(L); LIGHTB.push(L); }
      AMB.userData.wheels = []; for (const [wx, wz] of [[1.4, 0.95], [1.4, -0.95], [-1.6, 0.95], [-1.6, -0.95]]) { const w = K.group(AMB); w.position.set(wx, 0.42, wz); const t = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.13, 10, 22), blk); w.add(t); const r = K.cyl(0.2, 0.2, 0.08, ch, 0, -0.04, 0, w, 16); r.rotation.x = Math.PI / 2; r.position.set(0, 0, wz > 0 ? 0.05 : -0.05); AMB.userData.wheels.push(w); }
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.14), S.textMat('HONK-911', { bg: '#f2c230', fg: '#1a1a1a', w: 256, h: 72, border: false })); pl.position.set(2.47, 0.52, 0); pl.rotation.y = Math.PI / 2; AMB.add(pl); }
    // the hood lettering: 9 glyph planes on the front panel (mirrored / normal / doubled)
    const ABC = 'AMBULANCE'; for (const ch of new Set(ABC)) { GLY[ch + 'f'] = glyph(ch, true); GLY[ch + 'n'] = glyph(ch, false); }
    for (let k = 0; k < 9; k++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.24), GLY.Af); p.rotation.y = Math.PI / 2; p.renderOrder = 4; AMB.add(p); LET.push(p); }
    // ================= the ice cream truck (+ giant cone topper), the tuba band bus, the pie tent =================
    ICE = S.car({ kind: 'van', color: '#f4a8c0', plate: 'YUM-12' }); { const g = ICE.g; for (const z of [-0.87, 0.87]) { const t = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.5), S.textMat('ICE CREAM', { bg: '#fdf0f4', fg: '#c8306a', w: 600, h: 140, border: false })); t.position.set(-0.4, 1.35, z); if (z < 0) t.rotation.y = Math.PI; g.add(t); }
      const mir = K.rbox(0.06, 0.35, 0.5, 0.04, K.paint('#2a2a30'), 1.2, 1.6, 0.0, g); void mir; }
    CONE = K.group(sc); { const cn = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.1, 18), K.paint('#d8a05a', { rough: 0.5 })); cn.rotation.x = Math.PI; cn.position.y = 0.55; CONE.add(cn); K.sphere(0.45, K.paint('#f4a8c0', { rough: 0.35 }), 0, 1.2, 0, CONE); K.sphere(0.36, K.paint('#f4efe4', { rough: 0.35 }), 0, 1.6, 0, CONE); K.sphere(0.1, K.paint('#d8202a'), 0, 1.98, 0, CONE); }
    BUS = K.group(sc); { const ylw = K.paint('#f2c230', { rough: 0.25 }), gl = K.paint('#1f2a36', { rough: 0.05, metal: 0.4, env: 1.8 }), blk = K.paint('#1d1d22', { rough: 0.6 });
      K.rbox(7.0, 2.2, 2.2, 0.2, ylw, 0, 1.6, 0, BUS); for (let k = 0; k < 6; k++) for (const z of [-1.11, 1.11]) K.rbox(0.8, 0.6, 0.03, 0.03, gl, -2.6 + k * 1.0, 2.0, z, BUS); K.rbox(0.03, 0.7, 1.6, 0.03, gl, -3.51, 2.0, 0, BUS);
      for (const z of [-1.12, 1.12]) { const t = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.4), S.textMat('HONKTON TUBA BAND', { bg: '#f2c230', fg: '#1a1a1a', w: 800, h: 100, border: false })); t.position.set(0, 1.2, z); if (z < 0) t.rotation.y = Math.PI; BUS.add(t); }
      for (const [bx, bz] of [[2.4, 1.0], [2.4, -1.0], [-2.4, 1.0], [-2.4, -1.0]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.14, 10, 22), blk); t.position.set(bx, 0.45, bz); BUS.add(t); }
      for (let k = 0; k < 4; k++) { const tb = K.group(BUS); tb.position.set(-2.4 + k * 1.4, 2.8, (k % 2 ? 0.5 : -0.5)); const r = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.07, 8, 20), K.gold({ rough: 0.2 })); tb.add(r); const bell = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.4, 18, 1, true), K.gold({ rough: 0.2 })); bell.position.set(0, 0.45, 0); bell.material.side = THREE.DoubleSide; tb.add(bell); TUBAS.push(tb); }
      for (let k = 0; k < 4; k++) { const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.4, 4, 8), K.paint('#3a2418')); BUS.add(a); const hnd = K.sphere(0.07, K.paint('#f6f3ec'), 0, 0, 0, a); hnd.position.y = 0.26; WAVERS.push(a); } }
    TENT = K.group(sc); TENT.position.set(TENTX, 0.15, 6.2); { const st = K.toon({ color: '#ffffff', map: canvasTex(256, 64, (g) => { for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#d8202a' : '#f4efe4'; g.fillRect(k * 32, 0, 32, 64); } }), kind: 'fabric' });
      const roof = new THREE.Mesh(new THREE.ConeGeometry(4.2, 2.0, 8, 1, true), st); roof.position.y = 3.6; roof.material.side = THREE.DoubleSide; TENT.add(roof); for (let k = 0; k < 8; k++) K.cyl(0.05, 0.05, 2.6, K.paint('#f4efe4'), Math.cos(k * 0.785) * 3.8, 0, Math.sin(k * 0.785) * 3.8, TENT, 8);
      const bn = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.5), S.textMat('PIE CONTEST', { bg: '#f2c230', fg: '#c8202a', w: 700, h: 110, border: false })); bn.position.set(0, 2.85, -3.9); bn.rotation.y = Math.PI; TENT.add(bn);
      for (const tx of [-1.6, 1.6]) { K.rbox(1.8, 0.08, 0.8, 0.03, K.paint('#f4efe4'), tx, 0.85, -1.0, TENT); for (const lx of [-0.8, 0.8]) K.cyl(0.03, 0.03, 0.85, K.mat('wood', '#8a5a34'), tx + lx, 0, -1.0, TENT, 6);
        for (let k = 0; k < 3; k++) { K.cyl(0.22, 0.18, 0.08, K.paint('#d8a05a'), tx - 0.55 + k * 0.55, 0.89, -1.0, TENT, 18); K.cyl(0.19, 0.19, 0.02, K.paint(['#8a2a4a', '#e0a030', '#4a2a8a'][k]), tx - 0.55 + k * 0.55, 0.97, -1.0, TENT, 18); } }
      for (let k = 0; k < 3; k++) { const rb = new THREE.Mesh(new THREE.CircleGeometry(0.15, 18), K.paint(['#2a62c8', '#c8202a', '#f2c230'][k])); rb.position.set(-1.0 + k * 1.0, 1.9, -3.85); rb.rotation.y = Math.PI; TENT.add(rb); } }
    PIE = K.group(sc); { K.cyl(0.2, 0.16, 0.07, K.paint('#d8a05a'), 0, 0, 0, PIE, 16); K.cyl(0.17, 0.17, 0.02, K.paint('#8a2a4a'), 0, 0.06, 0, PIE, 16); }
    // mirrors: the ice cream man's mirror insert (shows what he sees), Ines's hand mirror, the complainers' mirrors
    const mirrorPic = (txt) => new THREE.MeshBasicMaterial({ map: canvasTex(256, 320, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9ac8e8'); gr.addColorStop(1, '#d8e8f0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#5a5a62'; g.fillRect(0, h * 0.72, w, h * 0.28); g.fillStyle = '#f6f6f2'; g.fillRect(40, 70, 176, 190); g.fillStyle = '#1f2a36'; g.fillRect(60, 85, 136, 55); g.fillStyle = '#d8202a'; g.fillRect(40, 200, 176, 22);
      g.fillStyle = '#ff3a3a'; g.fillRect(70, 52, 50, 18); g.fillStyle = '#3a6aff'; g.fillRect(136, 52, 50, 18); g.font = '900 30px Arial'; g.textAlign = 'center'; g.fillStyle = '#d8202a'; g.fillText(txt, w / 2, 178); }) });
    MIRMAT.bad = mirrorPic('ECNALUBMA'); MIRMAT.big = mirrorPic('ECNALUBMA'); MIRMAT.good = mirrorPic('AMBULANCE');
    MIRV = K.group(sc); { K.rbox(0.62, 0.42, 0.06, 0.06, K.paint('#1d1d22', { rough: 0.4 }), 0, 0, 0, MIRV); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.34), MIRMAT.bad); s.position.z = 0.035; s.name = 'surf'; MIRV.add(s); K.cyl(0.02, 0.02, 0.3, K.chrome(), 0, 0.2, -0.05, MIRV, 8); }
    const handMirror = (parent) => { const g = K.group(parent); const fr = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 24), K.gold({ rough: 0.25 })); g.add(fr); const s = new THREE.Mesh(new THREE.CircleGeometry(0.155, 24), K.paint('#cfe2ee', { rough: 0.02, metal: 0.9, env: 2 })); s.position.z = 0.003; g.add(s); s.name = 'surf'; K.cyl(0.02, 0.025, 0.22, K.gold(), 0, -0.38, 0, g, 8); return g; };
    HANDM = handMirror(sc); { const t = new THREE.Mesh(new THREE.CircleGeometry(0.15, 24), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e8eef2'; g.fillRect(0, 0, w, h); g.font = '900 40px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#d8202a'; g.fillText('AMBULANCE', w / 2, h / 2); }) })); t.position.z = 0.006; t.name = 'word'; HANDM.add(t); }
    for (let k = 0; k < 6; k++) MIRRS.push(handMirror(sc));
    MEGA = K.group(sc); { const c = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.4, 16, 1, true), K.paint('#f2c230', { rough: 0.3 })); c.rotation.z = Math.PI / 2; c.material.side = THREE.DoubleSide; MEGA.add(c); }
    // explainer: the sight line from the ambulance's hood -> the driver's mirror -> his eyes (drawn in the frame)
    TRC = K.trace([[0, 1.45, 0], [2.6, 1.55, 0.05], [5.3, 1.62, 0.15], [5.0, 1.9, 0.55]], { color: '#7affe8', r: 0.035 });
    // ================= lamps (sunny day: two warm practicals for the shop + desk) =================
    LAMPS.shop = K.lamp(-1.5, 2.6, -7.2, { color: '#ffc070', intensity: 6, distance: 8, glowS: 0.5 });
    // ================= cast =================
    GORDY = K.stick({ jacket: '#f4efe4', pants: '#2a4a8a', hat: 'cap', cap: '#c8202a', apron: '#7ab8e8', bowtie: '#c8202a', moustache: '#3a2418', hairStyle: 'short', hair: '#3a2418', pockets: true }, { key: 'gordy' });
    MAYOR = K.stick({ jacket: '#2a2a40', pants: '#2a2a40', hat: 'tophat', hatColor: '#1a1a22', tie: '#c8202a', moustache: '#d8d4cc', collar: '#ffffff', badge: true, build: 'stout' }, { key: 'mayor' });
    INES = K.stick({ jacket: '#6a4a8a', dress: '#4a3a6a', hairStyle: 'bun', hair: '#e8e4dc', glasses: '#3a2418', scarf: '#e8b04a', apron: '#c8a07a' }, { key: 'ines' });
    ICEMAN = K.stick({ jacket: '#f4efe4', pants: '#f4a8c0', hat: 'cap', cap: '#f4a8c0', bowtie: '#c8306a', moustache: '#5a3a1e', apron: '#ffffff' }, { key: 'iceman' });
    BAKER = K.stick({ jacket: '#f4efe4', pants: '#3a3a40', hat: 'chef', moustache: '#2a1a12', apron: '#f4efe4', scarf: '#c8202a', build: 'stout' }, { key: 'baker' });
    MEDIC = K.stick({ jacket: '#2a62c8', pants: '#2a2a40', hat: 'cap', cap: '#2a62c8', badge: true, belt: '#1a1a1a', glasses: true, hairStyle: 'ponytail', hair: '#5a3a1e' }, { key: 'medic' });
    QUEUE = [0, 1, 2, 3, 4, 5].map((k) => K.stick({ jacket: ['#7a4a9a', '#3a7a4a', '#c0632a', '#2a6a9a', '#d8a830', '#a83a3a'][k], pants: ['#2c3e5a', '#3a2a1e', '#2a2a30', '#5a4a3a'][k % 4], hat: [null, 'beanie', 'cowboy', null, 'cap', null][k], hatColor: '#2a62c8', cap: '#f2c230', hairStyle: ['bun', 'short', 'curly', 'ponytail', 'spiky', 'curly'][k], hair: ['#3a2a1e', '#8a5a34', '#c8c0b8', '#1a1a1a', '#5a3a1e', '#e8c070'][k], glasses: k % 2 === 0, scarf: ['#f2c230', null, '#c8202a', '#2a9a4a', null, '#f08aa8'][k], collar: '#f4efe4' }, { key: 'q' + k }));
    FRECK = K.animal('dog', { name: 'freckles', color: '#f6f3ec', belly: '#ffffff', spots: '#1a1a1a', scale: 1.25 });
    { const sp = K.paint('#1a1a1a', { rough: 0.6 }); for (let k = 0; k < 14; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.035 + hash(k) * 0.025, 8, 6), sp); s.position.set((hash(k + 1) - 0.5) * 0.24, 0.28 + hash(k + 2) * 0.12, (hash(k + 3) - 0.5) * 0.5); s.scale.set(1, 0.4, 1); FRECK.root.add(s); } }
    for (let k = 0; k < 5; k++) BIRDS.push(K.animal('pigeon', { name: 'pg' + k, scale: 1.1 }));
  },

  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s), Y = 0.15;
    const hp = (api, side = 'R') => { const v = new THREE.Vector3(); api.hands[side].getWorldPosition(v); return v; };
    [GORDY, MAYOR, INES, ICEMAN, BAKER, MEDIC, ...QUEUE].forEach((r) => (r.root.visible = false));
    K.set.extrasFrame(f, EXTRAS, T);
    // ---------- hood lettering state ----------
    const mode = f < F.NORMAL - 2 ? 'flip' : f < F.DOUBLED ? 'norm' : f < F.BACK16 - 4 ? 'big' : 'flip';
    const big = mode === 'big' ? 1.3 : 1;
    LET.forEach((p, k) => { const ch = mode === 'flip' ? 'AMBULANCE'[8 - k] : 'AMBULANCE'[k]; p.material = GLY[ch + (mode === 'flip' ? 'f' : 'n')];
      const span = 1.5 * big, zz = span / 2 - (k + 0.5) * span / 9; p.position.set(2.405, 1.42 + (big > 1 ? 0.1 : 0), zz); p.scale.setScalar(big);
      let vis = true; if (f < 108) vis = f >= (8 - k) * 9 - 26; if (mode === 'norm' && f < F.NEAT + 2) vis = f >= F.NORMAL + k * 3; if (mode === 'big' && f < F.LETTERS + 6) vis = f >= F.DOUBLED + k * 2; if (f >= F.BACK16 - 4 && f < F.HANDED) vis = f >= F.BACK16 + (8 - k) * 3; p.visible = vis; });
    // ---------- the ambulance: parked, then the pie-contest run (stuck behind trucks), then the zipper run ----------
    let ax = PARK[0], az = PARK[2], siren = false;
    if (f >= 593 && f < 869) { ax = lerp(8, 30, sm(593, 869, f)); az = -1.6; siren = true; }
    else if (f >= 995 && f < 1194) { ax = lerp(36, 52, sm(995, 1194, f)); az = -1.6; siren = true; }
    else if (f >= 1458 && f < 1571) { ax = 40; az = -1.6; }
    else if (f >= 1756) { ax = lerp(20, 78, sm(1756, 1910, f)); az = -1.6 + 1.0 * sm(1756, 1790, f); siren = true; }
    AMB.position.set(ax, 0, az); AMB.userData.wheels.forEach((w) => (w.rotation.z = -ax / 0.3));
    LIGHTB.forEach((L, k) => (L.visible = !siren || ((Math.floor(f / 5) + k) % 2 === 0)));
    // ---------- the ice cream truck + cone topper ----------
    let ix = 60, iz = -1.6, iv = false;
    if (f >= 671 && f < 869) { iv = true; ix = AMB.position.x + 6.2; }
    else if (f >= 1458 && f < 1571) { iv = true; ix = 46.4; }
    else if (f >= 1756) { iv = true; const u = sm(F.SPLIT - 10, F.SPLIT + 14, f); ix = 62 + (f - 1756) * 0.02; iz = lerp(-1.6, -3.0, u); }
    ICE.g.visible = iv; ICE.g.position.set(ix, 0, iz); ICE.wheels.forEach((w) => (w.rotation.z = -ix / 0.36));
    { const fly = f >= 1756 ? sm(F.SPLIT + 4, F.END, f) : 0; const p0 = new THREE.Vector3(ix - 0.6, 1.75, iz), p1 = new THREE.Vector3(DESKP[0], 2.1, DESKP[2] + 0.1);
      CONE.visible = iv || f >= 1756; CONE.position.set(lerp(p0.x, p1.x, fly), lerp(p0.y, p1.y, fly) + Math.sin(Math.PI * fly) * 5, lerp(p0.z, p1.z, fly)); CONE.rotation.set(fly * 8, 0, fly * 5); CONE.scale.setScalar(0.8);
      if (f >= 1756 && fly <= 0) { CONE.position.set(ix - 0.6, 1.75, iz); } }
    // ---------- the tuba band bus ----------
    { const bv = f >= 995 && f < 1194 || f >= 1756; BUS.visible = bv; const bx = f >= 1756 ? 74 + (f - 1756) * 0.02 : AMB.position.x + 7.4; const u = f >= 1756 ? sm(F.SPLIT - 6, F.SPLIT + 18, f) : 0; BUS.position.set(bx, 0, lerp(-1.6, 2.2, u));
      TUBAS.forEach((t, k) => (t.rotation.z = Math.sin(f * 0.2 + k) * 0.15));
      WAVERS.forEach((a, k) => { const on = f >= F.WAVED - 4 && f < 1194; a.visible = on; a.position.set(-3.0 + k * 1.2, 2.3 + 0.15, -1.15); a.rotation.set(0, 0, 0.6 + Math.sin(f * 0.6 + k) * 0.5); }); }
    // ---------- characters ----------
    // Gordy: painting (0-213), the desk (219-501), repainting (501-593), the desk again (869-995), Ines (1194-1571), handing mirrors (1571-1756)
    { let x = PARK[0] + 2.75, z = PARK[2] + 1.55, yaw = -2.5, k, vis = true;
      const brush = (yb) => ({ R: [0.75, yb + 0.12 * Math.sin(f * 0.7), 'brush'] });
      if (f < 114) k = [[0, 'reach', { expr: 'proud', ...brush(0.05) }], [F.BACK, 'reach', { expr: 'smug', ...brush(0.0) }]];
      else if (f < 219) { x = DESKP[0]; z = DESKP[2] - 0.7; yaw = 0; k = [[114, 'idle', { expr: 'smile' }], [F.ELEVEN, 'shock', { expr: 'shock' }], [F.MAYOR1, 'nervous', { expr: 'nervous' }]]; }
      else if (f < 501) { x = DESKP[0]; z = DESKP[2] - 0.7; yaw = 0; k = [[219, 'hammer', { expr: 'grin', R: [0.5, 0.1 + ((f % 16) < 6 ? 0.25 : 0), 'open'] }], [F.CUST2 - 3, 'cheer', { expr: 'grin', talk: true }], [F.FRECKLES, 'idle', { expr: 'smile' }], [F.TWO, 'facepalm', { expr: 'pained' }]]; }
      else if (f < 593) k = [[501, 'reach', { expr: 'deadpan', ...brush(0.05) }], [F.NEAT, 'show', { expr: 'proud', R: [0.8, -0.1, 'brush'] }], [F.CORRECT, 'cheer', { expr: 'proud' }]];
      else if (f < 869) vis = false;
      else if (f < 995) { if (f < F.DOUBLED - 6) { x = DESKP[0]; z = DESKP[2] - 0.7; yaw = 0; k = [[869, 'shock', { expr: 'nervous' }], [F.CUST9 - 3, 'cheer', { expr: 'grin', talk: true }]]; } else k = [[F.DOUBLED - 6, 'reach', { expr: 'excited', ...brush(0.25) }]]; }
      else if (f < 1194) vis = false;
      else if (f < 1571) { x = PARK[0] + 1.0; z = PARK[2] - 3.6; yaw = 0.8; k = [[1194, 'cross', { expr: 'stern' }], [F.HELD, 'confused', { expr: 'confused' }], [F.PERF - 2, 'shock', { expr: 'shock' }], [F.TAPPED, 'idea', { expr: 'excited' }], [F.DRIVERS, 'point', { expr: 'grin' }]]; }
      else if (f < 1756) { const u = sm(F.HANDED - 6, 1740, f); if (f < F.HANDED - 6) k = [[1571, 'reach', { expr: 'grin', ...brush(0.05) }]]; else { x = lerp(DESKP[0] + 0.8, DESKP[0] + 6.0, u); z = DESKP[2] + 1.4; yaw = Math.PI / 2; k = [[F.HANDED - 6, 'walk', { expr: 'grin', R: [0.6, 0.2, 'open'] }]]; } }
      else vis = false;
      if (vis) GORDY.set(T.act(f, k, { seed: 3, blink: blink(3), phase: (f / 30 * 1.5) % 1 }), { x, y: Y, z, yaw }); GORDY.root.visible = vis; }
    // the queue of complainers + the mayor with a megaphone
    const qOn = (f >= 114 && f < 501) || (f >= 869 && f < 995) || (f >= 1571 && f < 1756);
    QUEUE.forEach((q, k) => { q.root.visible = qOn; if (!qOn) return; const qx = DESKP[0] + 1.2 + k * 0.85, qz = DESKP[2] + 1.4 + (k % 2) * 0.2;
      const kk = [[0, ['cross', 'angry', 'point', 'hips', 'phone', 'cross'][k], { expr: ['angry', 'stern', 'yell', 'stern', 'confused', 'angry'][k] }], [F.OWOO, 'ears', { expr: 'pained' }], [F.TWO + 20, 'cross', { expr: 'stern' }],
        [F.HANDED + k * 8, 'show', { expr: 'confused', R: [0.6, -0.3, 'open'] }], [F.HANDED + k * 8 + 20, 'show', { expr: 'shock', R: [0.5, -0.5, 'open'] }]];
      q.set(T.act(f, kk, { seed: 50 + k, blink: blink(50 + k) }), { x: qx, y: Y, z: qz, yaw: -Math.PI / 2 + 0.2 });
      const m = MIRRS[k]; m.visible = f >= F.HANDED + k * 8 && f < 1756; if (m.visible) { const v = hp(q); m.position.set(v.x, v.y + 0.3, v.z + 0.02); m.rotation.set(0, -Math.PI / 2 + 0.6, 0); m.scale.setScalar(0.8); } });
    MIRRS.forEach((m, k) => { if (!qOn) m.visible = false; });
    MEGA.visible = false;
    if (qOn || (f >= 1675 && f < 1756)) { let mx = DESKP[0] + 6.4, mz = DESKP[2] + 1.7, yaw = -Math.PI / 2 + 0.2;
      if (f >= 1675) { const W = K.walkPath(f, F.HOME - 4, [[mx, mz], [mx + 2.5, mz + 0.2], [mx + 6, mz]], 1.0); mx = W.x; mz = W.z; if (W.moving) yaw = W.yaw; }
      const kk = [[0, 'angry', { expr: 'yell', talk: true, R: [0.5, 0.1, 'open'] }], [F.TOO - 3, 'angry', { expr: 'yell', talk: true, R: [0.6, 0.0, 'open'] }], [F.DOUBLED, 'hips', { expr: 'stern' }], [F.MAYOR17 - 3, 'show', { expr: 'confused', R: [0.55, -0.4, 'open'] }], [F.OH - 2, 'show', { expr: 'shock', R: [0.55, -0.45, 'open'] }], [F.HOME - 4, 'walk', { expr: 'sad' }]];
      MAYOR.set(T.act(f, kk, { seed: 21, blink: blink(21), phase: (f / 30 * 1.3) % 1 }), { x: mx, y: Y, z: mz, yaw }); MAYOR.root.visible = true;
      if (f < 1571) { MEGA.visible = true; const v = hp(MAYOR); MEGA.position.set(v.x - 0.15, v.y + 0.05, v.z); MEGA.rotation.y = 0.3; }
      if (f >= 1571) { const m = MIRRS[5]; m.visible = f >= F.HANDED + 30; if (m.visible) { const v = hp(MAYOR); m.position.set(v.x, v.y + 0.3, v.z); m.rotation.set(0, -Math.PI / 2 + 0.7, 0); m.scale.setScalar(0.8); } } }
    // Freckles the dalmatian
    { let x = PARK[0] + 3.4, z = PARK[2] + 1.6, y = Y, yaw = -2.2, mode = 'sit', expr = 'happy', look = 0, vis = true;
      if (f < 114) { mode = f >= 50 && f < 80 ? 'beg' : 'sit'; expr = f >= 50 ? 'shock' : 'happy'; }
      else if (f < 405) { x = DESKP[0] - 1.6; z = DESKP[2] + 0.6; yaw = -0.9; mode = f >= F.RIDE - 3 ? 'beg' : 'sit'; expr = 'happy'; }
      else if (f < 501) { x = -1.3; z = -7.55; y = 0.65; yaw = 0; mode = 'beg'; expr = f >= F.OWOO - 3 && f < F.TWO ? 'shock' : 'happy'; look = f >= F.OWOO - 3 && f < F.TWO ? -0.6 : 0; }
      else if (f < 593) { x = PARK[0] + 1.2; z = PARK[2] + 1.7; yaw = 0.3; mode = 'wag'; }
      else if (f < 1194) vis = false;
      else if (f < 1756) { x = PARK[0] + 2.0; z = PARK[2] - 2.6; yaw = 0.5; mode = f >= F.TAPPED ? 'wag' : 'sit'; }
      else { const a = AMB.position; x = a.x + 1.2; z = a.z + 1.15; y = 1.55; yaw = Math.PI / 2; mode = 'beg'; expr = 'happy'; look = f >= F.HOWLED - 4 ? -0.7 : 0; }
      FRECK.set(f, { mode, x, y, z, yaw, expr, look }); FRECK.root.visible = vis; }
    // the ice cream man (in his cab), the baker (pie tent), the medic (driving), Ines
    if (ICE.g.visible && f < 1756) { ICEMAN.set(T.act(f, [[0, 'sit', { expr: 'neutral', R: [0.5, 0.4, 'open'] }], [F.CHECKED - 3, 'sit', { expr: 'confused', R: [0.5, 0.9, 'open'] }], [F.SOUP - 3, 'sit', { expr: 'smile', R: [0.4, 0.2 + 0.1 * Math.sin(f * 0.4), 'food'] }]], { seed: 13, blink: blink(13) }), { x: ix + 0.9, y: 0.5, z: iz + 0.3, yaw: Math.PI / 2, seat: 0.0 }); ICEMAN.root.visible = true; }
    if ((f >= 593 && f < 671) || (f >= 1117 && f < 1194)) { const hop = ((f % 14) < 7 ? 0.12 : 0); BAKER.set(T.act(f, [[0, 'scared', { expr: 'pained', dy: hop }], [1117, 'hold', { expr: 'deadpan', R: [0.45, 0.2 + 0.1 * Math.sin(f * 0.3), 'food'] }]], { seed: 31, blink: blink(31) }), { x: TENTX, y: Y + hop, z: 3.6, yaw: Math.PI }); BAKER.root.visible = true; }
    PIE.visible = false;
    if (f >= 593 && f < 869 || f >= 995 && f < 1194 || f >= 1756) { const a = AMB.position; MEDIC.set(T.act(f, [[0, 'sit', { expr: 'nervous', R: [0.5, 0.1, 'open'], L: [0.5, 0.1, 'open'] }], [F.FOOT, 'sit', { expr: 'pained' }], [1756, 'sit', { expr: 'grin', R: [0.5, 0.1, 'open'], L: [0.5, 0.1, 'open'] }]], { seed: 17, blink: blink(17) }), { x: a.x + 1.0, y: 0.6, z: a.z - 0.4, yaw: Math.PI / 2, seat: 0.0 }); MEDIC.root.visible = true; }
    HANDM.visible = false;
    if (f >= 1194 && f < 1571) { const W = K.walkPath(f, 1194, [[PARK[0] + 6, PARK[2] - 2.2], [PARK[0] + 2.4, PARK[2] - 3.4]], 1.0);
      INES.set(T.act(f, [[1194, 'walk', { expr: 'smile' }], [F.HELD - 3, 'show', { expr: 'deadpan', R: [0.55, -0.55, 'open'] }], [F.TAPPED - 2, 'show', { expr: 'deadpan', R: [0.55, -0.6, 'open'], L: [0.4, -0.5, 'point'] }], [F.SMILED, 'show', { expr: 'smile', R: [0.55, -0.6, 'open'] }]], { seed: 23, blink: blink(23), phase: (f / 30 * 1.3) % 1 }),
        { x: W.x, y: Y, z: W.z, yaw: W.moving ? W.yaw : Math.PI - 0.3 }); INES.root.visible = true;
      HANDM.visible = f >= F.HELD - 3; if (HANDM.visible) { const v = hp(INES); HANDM.position.set(v.x, v.y + 0.42, v.z); HANDM.rotation.set(0, -0.3, 0); } }
    // the ice cream man's mirror insert (a picture of what he sees) — hovers in front of his cab when we cut to it
    MIRV.visible = f >= 719 && f < 800 || f >= 1035 && f < 1117; if (MIRV.visible) { const host = f < 900 ? ICE.g.position : BUS.position; MIRV.position.set(host.x + (f < 900 ? 1.15 : -3.7), f < 900 ? 1.75 : 2.6, host.z + (f < 900 ? -1.1 : -1.3)); MIRV.rotation.y = Math.PI / 2; MIRV.getObjectByName('surf').material = f < 900 ? MIRMAT.bad : MIRMAT.big; MIRV.scale.setScalar(f < 900 ? 1 : 1.3); }
    // explainer trace: hood -> mirror -> eyes (placed on the parked scene 1458-1571)
    TRC.mesh.position.set(40 + 2.45, 0, -1.6); TRC.show(f >= F.DRIVERS - 4 && f < 1571 ? sm(F.DRIVERS - 4, F.MIRRORS15 + 10, f) : 0);
    BIRDS.forEach((b, k) => { const a = f * 0.01 + k * 1.3; b.set(f + k * 9, { mode: 'jump', flap: true, x: 30 + Math.cos(a) * (14 + k * 2), y: 9 + k * 0.6, z: Math.sin(a) * 6, yaw: -a }); });
    if (f >= F.END && f < F.END + 6) K.sparks(f, F.END, F.END + 6, [DESKP[0], 2.3, DESKP[2]], { rate: 12, speed: 1.6 });
    K.puff(f, F.END, DESKP[0], DESKP[2] + 0.4, 10, 0.6, '#f4a8c0'); K.puff(f, F.SPLIT, 62, -2.6, 8, 0.5);
    if (siren) K.steam(f, () => [AMB.position.x - 2.6, 0.4, AMB.position.z], { rate: 4, size: 0.3, rise: 0.2, color: '#c8c0b8', seed: 2, alpha: 0.4 });

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P2 = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y - 0.4, p.z], [p.x, p.y + h, p.z]]; };
    const PF = () => { const p = FRECK.root.position; return [[p.x - 0.5, p.y - 0.2, p.z - 0.5], [p.x + 0.5, p.y + 0.9, p.z + 0.5]]; };
    const PA = () => { const p = AMB.position; return [[p.x - 2.6, -0.2, p.z - 1.0], [p.x + 2.4, 2.8, p.z + 1.0]]; };
    const HOOD = () => [AMB.position.x + 2.4, 1.45, AMB.position.z];
    const QL = [[DESKP[0] + 1, -0.2, DESKP[2] + 1.4], [DESKP[0] + 6.6, 2.2, DESKP[2] + 1.7]];
    if (sh(0, 56)) {               // 1. hook: Gordy paints the letters backwards on the hood (front three-quarter, push)
      cam = K.fit([...P2(GORDY), [HOOD()[0], 0, HOOD()[2] - 1], [HOOD()[0], 2.4, HOOD()[2] + 1], ...PF()], { yaw: lerp(22, 30, u), pitch: 8, fov: 40 * K.push(u, 0.06), margin: 1.08, maxDist: 5 });
    } else if (sh(56, 114)) {      // 2. insert: ECNALUBMA on the hood, the dog's head tilts (straight on)
      const h = HOOD(); cam = { pos: [h[0] + lerp(2.6, 2.3, u), 1.55, h[2] - 0.6], look: [h[0], 1.42, h[2] + 0.1], fov: 40 }; dof = { focus: 2.5, cinf: 12 };
    } else if (sh(114, 170)) {     // 3. by noon, eleven complainers line up (wide, glide along the queue)
      cam = K.fit([...QL, ...P2(GORDY), [DESKP[0], 2.8, DESKP[2]]], { yaw: lerp(70, 84, e3(u)), pitch: 10, fov: 44, margin: 1.04, maxDist: 11 });
    } else if (sh(170, 219)) {     // 4. one was the mayor — megaphone (medium, punch)
      cam = K.fit([...P2(MAYOR)], { yaw: lerp(120, 112, u), pitch: 6, fov: 38 * K.punch(f, F.MAYOR1, 0.12, 6), margin: 1.35, maxDist: 4 }); dof = { focus: 3, cinf: 9 };
    } else if (sh(219, 262)) {     // 5. Gordy runs the complaint desk (full)
      cam = K.fit([...P2(GORDY), [DESKP[0] - 1, 0, DESKP[2]], [DESKP[0] + 1, 2.7, DESKP[2]], ...P2(QUEUE[0])], { yaw: lerp(86, 94, u), pitch: 8, fov: 40, margin: 1.1, maxDist: 6 });
    } else if (sh(262, 305)) {     // 6. "Customer's always right!" (reaction close, stamp)
      const p = GORDY.root.position; cam = K.fit([[p.x, p.y + 0.4, p.z], [p.x, p.y + 2.0, p.z], [DESKP[0], 1.1, DESKP[2]]], { yaw: lerp(100, 106, u), pitch: 4, fov: 38 * K.push(u, 0.08), margin: 1.3, maxDist: 3.5 }); dof = { focus: 2.5, cinf: 10 };
    } else if (sh(305, 355)) {     // 7. Freckles, the dalmatian (low, push)
      cam = K.fit([...PF(), ...PA()], { yaw: lerp(60, 52, u), pitch: 4, fov: 40, margin: 1.1, maxDist: 7 }); dof = { focus: 3, cinf: 7 };
    } else if (sh(355, 405)) {     // 8. ... to ride along and howl (close on the dog, head up)
      const p = FRECK.root.position; cam = { pos: [p.x + 1.2, p.y + 0.6, p.z + 1.4], look: [p.x, p.y + 0.5, p.z], fov: 40 * K.push(u, 0.08) }; dof = { focus: 1.9, cinf: 12 };
    } else if (sh(405, 455)) {     // 9. practising in the shop window — Owooo (full on the shop front)
      cam = K.fit([...PF(), [-4, Y, -7.6], [2, 3.0, -7.6]], { yaw: lerp(84, 92, u), pitch: 6, fov: 42, margin: 1.05, maxDist: 7 });
    } else if (sh(455, 501)) {     // 10. two more complaints (queue covers ears, whip)
      cam = K.fit([...QL, ...P2(GORDY)], { yaw: lerp(110, 120, u), pitch: 8, fov: 42, margin: 1.06, maxDist: 9 }); cam.mb = u > 0.8 ? 1 : 0.5;
    } else if (sh(501, 549)) {     // 11. so he paints it the normal way (over the shoulder onto the hood)
      const h = HOOD(); cam = { pos: [h[0] + 2.8, 2.1, h[2] + 2.6], look: [h[0] - 0.2, 1.3, h[2] + 0.5], fov: 42 }; dof = { focus: 3.6, cinf: 8 };
    } else if (sh(549, 593)) {     // 12. neat, shiny, correct (front, sparkle, push)
      const h = HOOD(); cam = { pos: [h[0] + lerp(3.4, 3.0, u), 1.6, h[2] - 0.8], look: [h[0], 1.4, h[2] + 0.2], fov: 40 }; dof = { focus: 3.2, cinf: 10 };
    } else if (sh(593, 640)) {     // 13. MIST: the pie contest — the baker sprains his ankle (wide on the tent)
      cam = K.fit([...P2(BAKER), [TENTX - 4, Y, 6], [TENTX + 4, 4.4, 6]], { yaw: lerp(-100, -90, u), pitch: 10, fov: 44, margin: 1.04, maxDist: 10 });
    } else if (sh(640, 671)) {     // 14. the ambulance roars out, lights flashing (low, it passes the camera)
      const p = AMB.position; cam = { pos: [p.x + 8, 1.0, p.z + 3.4], look: [p.x, 1.3, p.z], fov: 40 }; cam.mb = 1;
    } else if (sh(671, 719)) {     // 15. but the ice cream truck ahead (wide, behind the ambulance)
      cam = K.fit([...PA(), [ix - 2, 0, iz], [ix + 2, 2.6, iz]], { yaw: lerp(150, 140, u), pitch: 10, fov: 44, margin: 1.04, maxDist: 12 });
    } else if (sh(719, 769)) {     // 16. insert: his mirror — ECNALUBMA? (straight at the mirror)
      const m = MIRV.position; cam = { pos: [m.x + 1.2, m.y + 0.05, m.z], look: [m.x, m.y, m.z], fov: 38 }; dof = { focus: 1.2, cinf: 16 };
    } else if (sh(769, 801)) {     // 17. "Soup, probably." the ice cream man shrugs (cab, medium)
      const p = ICEMAN.root.position; cam = { pos: [p.x + 1.6, p.y + 1.5, p.z + 2.6], look: [p.x, p.y + 1.0, p.z], fov: 40 }; dof = { focus: 3.0, cinf: 10 };
    } else if (sh(801, 869)) {     // 18. licking his cone at 12 mph, the ambulance stuck behind (track alongside)
      cam = K.fit([...PA(), [ix + 2, 2.4, iz]], { yaw: lerp(76, 84, u), pitch: 8, fov: 44, margin: 1.05, maxDist: 12 });
    } else if (sh(869, 930)) {     // 19. "Too slow!" — the mayor at the desk with his megaphone (full)
      cam = ofs(K.fit([...P2(MAYOR), ...P2(GORDY), [DESKP[0], 2.7, DESKP[2]]], { yaw: lerp(104, 96, u), pitch: 8, fov: 40 * K.punch(f, F.SLOW, 0.1, 6), margin: 1.1, maxDist: 7 }), shk(F.SLOW, 0.02));
    } else if (sh(930, 995)) {     // 20. Gordy doubles the letters (front of the hood, the giant word)
      const h = HOOD(); cam = { pos: [h[0] + lerp(4.6, 4.2, u), 1.8, h[2] - 0.3], look: [h[0], 1.5, h[2]], fov: 46 }; dof = { focus: 4, cinf: 8 };
    } else if (sh(995, 1035)) {    // 21. the tuba band's bus ahead (wide, behind)
      cam = K.fit([...PA(), [BUS.position.x - 3.5, 0, -1.6], [BUS.position.x + 3.5, 3.5, -1.6]], { yaw: lerp(150, 142, u), pitch: 12, fov: 46, margin: 1.03, maxDist: 14 });
    } else if (sh(1035, 1077)) {   // 22. insert: their mirror — a giant ECNALUBMA
      const m = MIRV.position; cam = { pos: [m.x + 1.4, m.y + 0.05, m.z], look: [m.x, m.y, m.z], fov: 40 }; dof = { focus: 1.4, cinf: 16 };
    } else if (sh(1077, 1117)) {   // 23. ...and waved hello (the bus, tubas, waving arms)
      cam = K.fit([[BUS.position.x - 3.6, 0, -1.6], [BUS.position.x + 3.6, 3.6, -1.6], ...PA()], { yaw: lerp(-110, -100, u), pitch: 10, fov: 44, margin: 1.04, maxDist: 12 });
    } else if (sh(1117, 1194)) {   // 24. the baker waits forty minutes, eating pie on one foot (full, slow push)
      cam = K.fit([...P2(BAKER), [TENTX - 2, 1, 5], [TENTX + 2, 3.2, 5]], { yaw: lerp(-80, -86, u), pitch: 8, fov: 40 * K.push(u, 0.08), margin: 1.12, maxDist: 7 });
    } else if (sh(1194, 1250)) {   // 25. MIST: old Ines walks up with a hand mirror (wide by the shop)
      cam = K.fit([...P2(INES), ...P2(GORDY), [-0.9, 0, -7.5], [-0.9, 1.2, -7.5]], { yaw: lerp(80, 88, u), pitch: 8, fov: 42, margin: 1.08, maxDist: 8 });
    } else if (sh(1250, 1290)) {   // 26. she holds it up to Gordy's first, backwards test board (over her shoulder)
      const p = INES.root.position; cam = { pos: [p.x + 0.9, 2.1, p.z + 2.2], look: [-0.9, 0.9, -7.5], fov: 40 }; dof = { focus: 3.2, cinf: 8 };
    } else if (sh(1290, 1374)) {   // 27. insert: in the mirror it reads AMBULANCE (punch)
      const m = HANDM.position; cam = { pos: [m.x - 0.15, m.y + 0.05, m.z + 0.75], look: [m.x, m.y, m.z], fov: 40 * K.punch(f, F.AMB13, 0.1, 6) }; dof = { focus: 0.8, cinf: 18 };
    } else if (sh(1374, 1458)) {   // 28. she taps the glass and smiles — Gordy gets it (two-shot)
      cam = K.fit([...P2(INES), ...P2(GORDY), ...PF()], { yaw: lerp(60, 68, u), pitch: 6, fov: 40, margin: 1.12, maxDist: 5 });
    } else if (sh(1458, 1571)) {   // 29. explainer: hood -> mirror -> eyes, the glowing sight line (high side view)
      cam = { pos: [lerp(42.2, 43.2, u), 5.2, 6.8], look: [44.0, 1.2, -1.6], fov: 46 }; dof = { focus: 9, cinf: 4 };
    } else if (sh(1571, 1620)) {   // 30. Gordy paints it backwards again (front, letters reappear)
      const h = HOOD(); cam = { pos: [h[0] + 3.0, 1.8, h[2] - 1.0], look: [h[0], 1.4, h[2] + 0.2], fov: 42 }; dof = { focus: 3.2, cinf: 9 };
    } else if (sh(1620, 1675)) {   // 31. ...and hands every complainer a mirror (glide along the queue)
      cam = K.fit([...QL, ...P2(GORDY)], { yaw: lerp(64, 80, e3(u)), pitch: 8, fov: 44, margin: 1.04, maxDist: 10 });
    } else if (sh(1675, 1720)) {   // 32. the mayor looks in his: "Oh." (close reaction)
      const p = MAYOR.root.position; cam = K.fit([[p.x, p.y + 0.3, p.z], [p.x, p.y + 2.1, p.z]], { yaw: lerp(110, 104, u), pitch: 4, fov: 38, margin: 1.35, maxDist: 4 }); dof = { focus: 3, cinf: 9 };
    } else if (sh(1720, 1756)) {   // 33. he goes home quietly (full, walking away)
      cam = K.fit([...P2(MAYOR), ...QL], { yaw: lerp(96, 104, u), pitch: 8, fov: 42, margin: 1.08, maxDist: 9 });
    } else if (sh(1756, 1812)) {   // 34. next call: the traffic splits like a zipper (high, looking down the street)
      cam = { pos: [AMB.position.x - 6, 9, AMB.position.z + 2], look: [AMB.position.x + 14, 0.5, 0], fov: 44 };
    } else if (sh(1812, 1866)) {   // 35. Freckles howls from the passenger window (track alongside, low)
      const p = FRECK.root.position; cam = { pos: [p.x + 2.2, 1.9, p.z + 2.6], look: [p.x, 1.8, p.z], fov: 42 }; cam.mb = 0.4; dof = { focus: 3.4, cinf: 8 };
    } else {                       // 36. the cone topper flies off and splats onto the COMPLAINTS sign — ends on the impact
      cam = ofs(K.fit([[DESKP[0] - 1.2, 0, DESKP[2]], [DESKP[0] + 1.2, 3.0, DESKP[2]], [CONE.position.x, CONE.position.y, CONE.position.z]], { yaw: lerp(70, 78, u), pitch: 8, fov: 42 * K.punch(f, F.END, 0.14, 6), margin: 1.12, maxDist: 12 }), shk(F.END, 0.05));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- graphics ----------
    K.mist(f, 587, 12); K.mist(f, 1188, 12); K.mist(f, 1750, 10);
    K.badge(f, F.ELEVEN, '11 COMPLAINTS', { sx: 0.42, sy: 0.16 }, { icon: 'warn', f1: 219 });
    K.badge(f, F.TWO, '+2 COMPLAINTS', { sx: 0.42, sy: 0.16 }, { icon: 'up', f1: 501 });
    K.badge(f, F.NEAT, 'NEAT', { sx: 0.42, sy: 0.16 }, { f1: F.SHINY }); K.badge(f, F.SHINY, 'SHINY', { sx: 0.42, sy: 0.16 }, { f1: F.CORRECT }); K.badge(f, F.CORRECT, 'CORRECT', { sx: 0.42, sy: 0.16 }, { f1: 593 });
    K.badge(f, F.TWELVE, '12 MPH', { sx: 0.42, sy: 0.16 }, { icon: 'down', f1: 869 });
    K.badge(f, F.FORTY, '40 MINUTES', { sx: 0.42, sy: 0.16 }, { icon: 'clock', f1: 1194 });
    K.badge(f, F.FLIP, 'MIRROR FLIPS IT BACK', { sx: 0.42, sy: 0.24 }, { style: 'stamp', icon: 'check', f1: 1571 });
    const dh = () => { const p = FRECK.root.position; return [p.x, p.y + 1.0, p.z]; };
    K.emote(f, 60, 'q', dh, { dur: 26 }); K.emote(f, F.HOWL, 'heart', dh, { dur: 26 }); K.emote(f, F.OWOO, 'note', dh, { dur: 30 });
    K.emote(f, F.SOUP, 'q', ICEMAN, { dur: 26 }); K.emote(f, F.PERF, 'bulb', GORDY, { dur: 30 }); K.emote(f, F.OH, 'dots', MAYOR, { dur: 30 });
    K.emote(f, F.HOWLED, 'note', dh, { dur: 40 });
    const late = sm(1188, 1250, f) * 0.6 + sm(1740, 1780, f) * 0.4;
    const Lt = K.light('golden', { az: lerp(115, 100, late), el: lerp(34, 18, late), exposure: 1.05, sat: 0.95, con: 0.36, ink: 0.5 });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
