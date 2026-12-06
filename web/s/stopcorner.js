// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "She Cut the Corners Off 300 Stop Signs" — invented story, engine 10: The Weird Choice That Was Right (SCRIPTS.md §000).
// Wren, the youngest painter at Muddleton Sign Co., saws the corners off 300 brand-new stop signs and never explains.
// Boss Gus: "You turned my signs into cookies!" Big Barry keeps perfect squares, wins Best Sign, the town calls her
// "Cookie Girl". Mud season: a tractor splashes a sign — half the word gone by lunch, all of it by Friday. Gus: "Muddy
// cookies!" Barry's STOP, SLOW and PIES AHEAD turn into identical brown squares. On the muddiest night a hay truck stops
// at Wren's eight muddy sides; at Barry's corner a milk truck, a pizza van and the mayor's limo meet like a sandwich.
// Truffle the pig (wants to be crossing guard) finally blows a whistle. Real why: the octagon means STOP and nothing
// else, so drivers know it even when mud, snow or dirt hides the word.
import { TOTAL, LINES, wf } from './stopcorner_timing.js';
import { blinkAt, lerp, clamp } from '../motion.js';
export { TOTAL };

const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const e3 = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
let THREE, F = {}, TER, WREN, GUS, BARRY, FARMER, MAYOR, EXTRAS = [], TRUFFLE, CROW = [], SAW, CUP, BENCHSQ, BENCHOCT, CORNERS = [], PILE, STACKN, STACKO,
  WSIGN, BSIGNS = [], RIBBON, TRACTOR, SPLASH = [], HAY, MILK, PIZZA, LIMO, DEBRIS = [], WHISTLE, TRO, TRS, LAMPS = {}, PUDDLES = [], BUNT;
const BX = 40;                                   // Barry's corner (x); Wren's corner is x = 0
const WS_ = [-4.3, 0, 4.4];                      // Wren's corner stop sign (faces +z, the hay truck comes from +z)
const BENCH = [-8.3, 0, -5.6];                   // Wren's workbench (in front of the sign shop)

function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const signTex = (txt, oct) => canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#c8202a'; if (oct) { g.beginPath(); for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; g.lineTo(w / 2 + Math.cos(a) * 120, h / 2 + Math.sin(a) * 120); } g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.beginPath(); for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; g.lineTo(w / 2 + Math.cos(a) * 108, h / 2 + Math.sin(a) * 108); } g.closePath(); g.stroke(); }
  else { g.fillRect(10, 10, w - 20, h - 20); g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.strokeRect(22, 22, w - 44, h - 44); }
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = txt.split('|'); const fs = L.length > 1 ? 56 : 74; g.font = `900 ${fs}px Arial`; L.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (L.length - 1) / 2) * fs * 1.05)); });
const mudTex = () => canvasTex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); for (let k = 0; k < 220; k++) { const x = hash(k) * w, y = hash(k + 7) * h, r = 8 + hash(k + 3) * 26; g.fillStyle = ['#5a3a1e', '#6a4424', '#4a2e16', '#7a5030'][k % 4]; g.beginPath(); g.ellipse(x, y, r, r * (0.6 + hash(k + 9) * 0.6), hash(k + 2) * 3, 0, 7); g.fill(); } });

export default {
  TOTAL, look: 'rich',
  build(K) {
    THREE = K.THREE; const S = K.set, N = K.nature, sc = K.scene;
    const W = (l, w) => wf(l, w);
    F = { SAWED: W(0, 'sawed'), CORNERS: W(0, 'corners'), N300: W(0, '300'), BOSS: W(1, 'boss'), DROPPED: W(1, 'dropped'), COFFEE: W(1, 'coffee'), TURNED: W(1, 'turned'), COOKIES: W(1, 'cookies'),
      YOUNGEST: W(2, 'youngest'), NEVER: W(2, 'never'), TRUFFLE: W(3, 'truffle'), GUARD: W(3, 'guard'), NOW: W(3, 'no'), WHISTLE3: W(3, 'whistle'),
      BARRY: W(4, 'barry'), SQUARES: W(4, 'squares'), WON: W(5, 'won'), BEST: W(5, 'best'), CALLED: W(5, 'called'), COOKIE: W(5, 'cookie'),
      WEIRD: W(6, 'weird'), MUD: W(6, 'mud'), TRACTOR: W(7, 'tractor'), SPLASHED: W(7, 'splashed'), LUNCH: W(7, 'lunch'), HALF: W(7, 'half'), FRIDAY: W(7, 'friday'), ALL7: W(7, 'all'),
      SEE: W(8, 'see'), GUS8: W(8, 'gus'), MUDDY8: W(8, 'muddy'), BROWN: W(9, 'brown'), STOP9: W(9, 'stop'), SLOW: W(9, 'slow'), PIES: W(9, 'pies'), IDENT: W(9, 'identical'),
      MUDDIEST: W(10, 'muddiest'), ROLLED: W(10, 'rolled'), HAYT: W(11, 'hay'), SAW11: W(11, 'saw'), EIGHT: W(11, 'eight'), STOPPED: W(11, 'stopped'),
      UNDER: W(12, 'under'), WORD: W(12, 'word'), DISAPPEARS: W(12, 'disappears'), SHAPE: W(12, 'shape'),
      BCORNER: W(13, 'corner'), MILKW: W(13, 'milk'), PIZZAW: W(13, 'pizza'), LIMOW: W(13, 'limo'), KEPT: W(13, 'kept'),
      MET: W(14, 'met'), MIDDLE: W(14, 'middle'), SANDWICH: W(14, 'sandwich'), TRUFFLE14: W(14, 'truffle'), BLEW: W(14, 'blew'), WHISTLE14: W(14, 'whistle') };
    F.CRASH = F.SANDWICH; F.END = TOTAL - 6;

    // ================= Muddleton: rolling farmland, a main road along x, dirt cross roads at x=0 (Wren) and x=40 (Barry) =================
    TER = N.terrain({ w: 220, d: 200, hills: 2.4, colors: ['#6a8a3a', '#5a7a32', '#7a6a3e'], keep: [[-80, 110, -9, 9], [-9, 9, -80, 80], [BX - 9, BX + 9, -80, 80]], seed: 8 });
    N.mountains({ radius: 120, count: 10, h: 34, arc: [Math.PI * 1.05, Math.PI * 1.95], seed: 5 });
    const road = K.mat('grime', '#4a4a52', { amt: 0.25 }), dirt = K.mat('dirt', '#7a5a38', { amt: 0.4 }), paintW = new THREE.MeshStandardMaterial({ color: '#f2efe4', roughness: 0.6 });
    const R = K.group();
    K.slab(-80, 110, 0.0, 0.02, -3.4, 3.4, road, R, false);
    for (let x = -78; x < 108; x += 3) if (Math.abs(x) > 4 && Math.abs(x - BX) > 4) K.slab(x, x + 1.6, 0.02, 0.025, -0.07, 0.07, paintW, R, false);
    for (const cx of [0, BX]) { K.slab(cx - 3, cx + 3, 0.0, 0.018, -80, -3.4, dirt, R, false); K.slab(cx - 3, cx + 3, 0.0, 0.018, 3.4, 80, dirt, R, false);
      for (const s of [-1, 1]) K.slab(cx - 3, cx + 3, 0.018, 0.024, s * 4.0 - 0.15, s * 4.0 + 0.15, paintW, R, false); }
    // fences along the fields, hay bales, a barn, farmhouses, the sign shop, trees, rocks, bushes
    const wood = K.mat('wood', '#8a6a44');
    for (const [x0, x1, z] of [[-60, -12, -9.5], [8, 32, -9.5], [48, 90, -9.5], [-60, -6, 9.5], [6, 32, 9.5], [48, 90, 9.5]]) for (let x = x0; x <= x1; x += 2) { K.cyl(0.06, 0.07, 1.1, wood, x, 0, z, R, 6); K.slab(x, x + 2, 0.75, 0.85, z - 0.03, z + 0.03, wood, R); K.slab(x, x + 2, 0.4, 0.5, z - 0.03, z + 0.03, wood, R); }
    for (let k = 0; k < 10; k++) { const x = 12 + k * 2.2 + (k % 3), z = 14 + (k % 4) * 3; const b = K.cyl(0.6, 0.6, 1.0, K.toon({ color: '#d8b050', kind: 'fabric', amt: 0.3 }), x, TER.h(x, z), z, R, 18); b.rotation.x = Math.PI / 2; b.position.set(x, TER.h(x, z) + 0.6, z); }
    S.bake(R);
    { const b = S.building({ w: 8, d: 7, floors: 1, floorH: 3.6, color: '#a83a2a', gable: 'pitched', shutters: '#f4efe4', seed: 31 }); b.position.set(BX + 14, 0, -12); b.rotation.y = -0.3; }
    [[-22, -10, 1, 3], [-32, -10, 2, 5], [20, -10, 4, 6], [58, -10, 6, 7], [-18, 10, 8, 2], [24, 10, 9, 4], [62, 10, 10, 2]].forEach(([x, z, s, fl]) => { const b = S.building({ w: 6, d: 8, floors: fl > 4 ? 2 : 1 + (s % 2), seed: s, flowers: true, shutters: s % 2 ? '#2a5a3a' : '#7a2a2a', gable: s % 3 ? 'pitched' : 'bell', kind: s % 2 ? 'plaster' : 'brick', color: s % 2 ? '#e8d8b8' : null }); b.position.set(x, 0, z); if (z > 0) b.rotation.y = Math.PI; });
    { const b = S.building({ w: 9, d: 7, floors: 2, seed: 21, shop: 'MUDDLETON SIGN CO.', awning: ['#c8202a', '#f4efe4'], flowers: true }); b.position.set(-10, 0, -7.2); }
    { const b = S.building({ w: 7, d: 7, floors: 2, seed: 22, shop: 'PIE SHOP', awning: ['#2a7a4a', '#f4efe4'], flowers: true }); b.position.set(BX + 3, 0, -9.6); }
    { const b = S.building({ w: 7, d: 7, floors: 2, seed: 23, shop: 'GENERAL STORE', awning: ['#2a62c8', '#f4efe4'] }); b.position.set(BX - 9, 0, -9.6); }
    for (let k = 0; k < 22; k++) { const x = -60 + k * 7.5 + (k % 3) * 2, z = (k % 2 ? 1 : -1) * (13 + (k % 4) * 3); if (Math.abs(x) < 10 || Math.abs(x - BX) < 10) continue; const t = S.tree({ h: 4 + (k % 3), seed: k + 3 }); t.position.set(x, TER.h(x, z), z); }
    for (let i = 0; i < 16; i++) { const x = -50 + (i * 37 % 140), z = (i % 2 ? 1 : -1) * (12 + (i * 7 % 14)); N.rock({ x, y: TER.h(x, z), z, size: 0.4 + (i % 3) * 0.3, seed: i }); N.bush({ x: x + 2, y: TER.h(x + 2, z + 1), z: z + 1, size: 0.8 + (i % 3) * 0.3, seed: i, flowers: i % 2 ? '#f08aa8' : null }); }
    N.scatter({ x0: -60, x1: 90, z0: -40, z1: 40, h: TER.h, kinds: { grass: 9000, grass2: 6000, flower: 400, flowerW: 300, pebble: 900, stone: 80, twig: 250, hay: 600 }, avoid: [[-80, 110, -3.6, 3.6], [-3.2, 3.2, -80, 80], [BX - 3.2, BX + 3.2, -80, 80]], clump: true, seed: 6 });
    N.scatter({ x0: -6, x1: 46, z0: -60, z1: 60, h: () => 0.02, kinds: { pebble: 700, stone: 40, twig: 120 }, avoid: [[-80, 110, -3.4, 3.4], [3.2, BX - 3.2, -80, 80]], clump: true, seed: 9 });
    for (const [x, z] of [[-4.6, -4.4], [4.6, 4.6], [BX - 4.6, -4.4], [BX + 4.6, 4.6]]) { const l = S.streetLamp(); l.position.set(x, 0, z); if (z > 0) l.rotation.y = Math.PI; }
    for (const [x, z, k] of [[-5.0, -4.4, 'warn'], [8, 4.2, 'arrow'], [BX + 6, -4.4, 'yield']]) { const s = S.sign(k); s.position.set(x, 0, z); s.rotation.y = z > 0 ? Math.PI : 0; }
    { const b = S.board('WELCOME TO|MUDDLETON', 2.8, 1.4, { frame: '#2a7a4a' }); b.position.set(-16, 0, 5.8); b.rotation.y = Math.PI; }

    // ================= signs: Wren's octagons, Barry's squares, with a mud layer that grows =================
    const mudM = new THREE.MeshStandardMaterial({ map: mudTex(), transparent: true, roughness: 0.9, alphaTest: 0.05 });
    const mkSign = (txt, oct, parent = sc, s = 1) => { const g = K.group(parent); const pole = K.mat('metal', '#8a9098');
      K.cyl(0.04, 0.04, 2.2 * s, pole, 0, 0, 0, g, 8);
      const face = oct ? new THREE.Mesh(new THREE.CylinderGeometry(0.42 * s, 0.42 * s, 0.025, 8), [new THREE.MeshStandardMaterial({ color: '#9aa0a8', metalness: 0.5, roughness: 0.4 }), new THREE.MeshStandardMaterial({ map: signTex(txt, true), roughness: 0.45 }), new THREE.MeshStandardMaterial({ color: '#9aa0a8', metalness: 0.5, roughness: 0.4 })])
        : new THREE.Mesh(new THREE.BoxGeometry(0.8 * s, 0.8 * s, 0.025), [0, 0, 0, 0, 1, 2].map((i) => i === 1 ? new THREE.MeshStandardMaterial({ map: signTex(txt, false), roughness: 0.45 }) : new THREE.MeshStandardMaterial({ color: '#9aa0a8', metalness: 0.5, roughness: 0.4 })));
      if (oct) { face.rotation.x = Math.PI / 2; face.rotation.y = Math.PI / 8; face.geometry.groups.forEach(() => {}); }
      face.position.set(0, 2.2 * s, 0.04); g.add(face); face.castShadow = true;
      const mud = new THREE.Mesh(oct ? new THREE.CircleGeometry(0.44 * s, 8, Math.PI / 8) : new THREE.PlaneGeometry(0.84 * s, 0.84 * s), mudM); mud.position.set(0, 2.2 * s, 0.06); g.add(mud);
      g.userData.mud = (lv) => { mud.visible = lv > 0.01; const h = lv; mud.scale.set(1, Math.max(0.01, h), 1); mud.position.y = 2.2 * s - 0.42 * s * (1 - h); };
      g.userData.mud(0); return g; };
    // fix the octagon cap UVs: CylinderGeometry caps map the texture radially, so draw the face as a textured circle instead
    const octFace = (txt, s = 1) => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.44 * s, 8, Math.PI / 8), new THREE.MeshStandardMaterial({ map: signTex(txt, true), roughness: 0.45 }));
      const uv = m.geometry.attributes.uv, P = m.geometry.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5 + P.getX(i) / (0.44 * s) * 0.47, 0.5 + P.getY(i) / (0.44 * s) * 0.47); return m; };
    const mkOct = (txt, parent = sc, s = 1) => { const g = mkSign(txt, true, parent, s); const f = octFace(txt, s); f.position.set(0, 2.2 * s, 0.056); g.add(f); return g; };
    WSIGN = mkOct('STOP'); WSIGN.position.set(...WS_);
    for (const [x, z, ry] of [[4.3, -4.4, Math.PI], [-4.3, -4.6, Math.PI / 2], [4.4, 4.6, -Math.PI / 2]]) { const s = mkOct('STOP'); s.position.set(x, 0, z); s.rotation.y = ry; }
    BSIGNS = [['STOP', BX - 4.3, 4.4, 0], ['SLOW', BX - 5.4, 4.6, 0], ['PIES|AHEAD', BX - 6.5, 4.8, 0], ['STOP', BX + 4.3, -4.4, Math.PI], ['STOP', BX - 4.4, -4.4, Math.PI / 2], ['STOP', BX + 4.6, 4.4, -Math.PI / 2]].map(([t, x, z, ry]) => { const s = mkSign(t, false); s.position.set(x, 0, z); s.rotation.y = ry; return s; });
    RIBBON = K.group(BSIGNS[0]); { const r = new THREE.Mesh(new THREE.CircleGeometry(0.16, 20), K.paint('#2a62c8', { rough: 0.3 })); r.position.set(0.32, 2.5, 0.09); RIBBON.add(r); for (const s of [-1, 1]) { const t = K.rbox(0.08, 0.3, 0.01, 0.01, K.paint('#2a62c8'), 0.32 + s * 0.05, 2.28, 0.085, RIBBON); t.rotation.z = s * 0.25; }
      const tx = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.1), S.textMat('BEST|SIGN', { bg: '#2a62c8', fg: '#f2c230', w: 128, h: 64, border: false })); tx.position.set(0.32, 2.5, 0.1); RIBBON.add(tx); }
    BUNT = K.group(sc); { const cols = ['#c8202a', '#f2c230', '#2a62c8', '#2a9a4a']; for (const [a, b] of [[[BX - 8, 4.5, -5], [BX + 6, 4.5, -5]], [[BX - 7, 4.2, 6.5], [BX + 7, 4.2, 6.5]]]) for (let i = 0; i < 26; i++) { const t = i / 25; const fl = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.3, 3), K.toon({ color: cols[i % 4], kind: 'fabric' })); fl.rotation.x = Math.PI; fl.position.set(lerp(a[0], b[0], t), a[1] - Math.sin(Math.PI * t) * 0.8, a[2]); BUNT.add(fl); } }
    // ================= Wren's yard: workbench, brand-new square blanks, finished octagons, the corner pile =================
    { const G = K.group(); const wd = K.mat('wood', '#8a5a34');
      K.rbox(1.8, 0.08, 0.8, 0.03, wd, BENCH[0], 0.9, BENCH[2], G); for (const [x, z] of [[-0.8, -0.32], [0.8, -0.32], [-0.8, 0.32], [0.8, 0.32]]) K.cyl(0.05, 0.05, 0.9, wd, BENCH[0] + x, 0, BENCH[2] + z, G, 8);
      K.rbox(0.18, 0.2, 0.18, 0.02, K.paint('#c8202a'), BENCH[0] + 0.6, 1.0, BENCH[2] - 0.2, G); K.cyl(0.06, 0.06, 0.2, K.paint('#2a62c8'), BENCH[0] - 0.7, 0.94, BENCH[2] - 0.25, G, 10);
      for (let k = 0; k < 7; k++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.025), [0, 0, 0, 0, 1, 0].map((i) => i ? new THREE.MeshStandardMaterial({ map: signTex('STOP', false), roughness: 0.45 }) : new THREE.MeshStandardMaterial({ color: '#9aa0a8' }))); p.position.set(-11.3 + k * 0.04, 0.42, -6.3 + k * 0.06); p.rotation.x = -0.25; G.add(p); }
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.3), S.textMat('300 NEW|SIGNS', { bg: '#f4ead2', fg: '#c8202a', w: 256, h: 90 })); lb.position.set(-11.3, 0.95, -5.7); G.add(lb);
      K.rbox(0.6, 1.2, 0.05, 0.02, K.mat('wood', '#6a4028'), -6.4, 1.2, -6.9, G); for (let k = 0; k < 4; k++) K.rbox(0.18, 0.06, 0.12, 0.02, K.paint('#8a9098', { metal: 0.6 }), -6.4 + (k - 1.5) * 0.12, 1.4 + (k % 2) * 0.2, -6.84, G);
      for (let k = 0; k < 5; k++) K.cyl(0.12, 0.12, 0.25, K.paint(['#c8202a', '#f4efe4', '#2a62c8', '#f2c230', '#2a9a4a'][k], { rough: 0.4 }), -12.8 + k * 0.3, 0, -5.0, G, 12);
      S.bake(G); }
    STACKO = K.group(sc); for (let k = 0; k < 8; k++) { const o = octFace('STOP', 1); o.position.set(-6.4 + k * 0.05, 0.45, -6.3 + k * 0.06); o.rotation.x = -0.25; STACKO.add(o); }
    BENCHSQ = mkSign('STOP', false); BENCHSQ.scale.setScalar(1); BENCHOCT = mkOct('STOP');
    for (let k = 0; k < 12; k++) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.16, 3), K.paint('#c8202a', { rough: 0.4 })); c.material.side = THREE.DoubleSide; sc.add(c); CORNERS.push(c); }
    PILE = K.group(sc); for (let k = 0; k < 60; k++) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.14, 3), K.paint(k % 5 ? '#c8202a' : '#f4efe4', { rough: 0.4 })); c.material.side = THREE.DoubleSide; const a = hash(k) * 6.28, r = Math.sqrt(hash(k + 1)) * 0.55; c.position.set(Math.cos(a) * r, 0.02 + (0.55 - r) * 0.6 * hash(k + 4), Math.sin(a) * r); c.rotation.set(-Math.PI / 2 + (hash(k + 2) - 0.5), hash(k + 3) * 3, 0); PILE.add(c); }
    PILE.position.set(BENCH[0] + 0.2, 0, BENCH[2] + 0.9);
    const lbp = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.2), S.textMat('1,200|CORNERS', { bg: '#f4ead2', fg: '#3a2418', w: 200, h: 70 })); lbp.position.set(0.5, 0.35, 0.3); lbp.rotation.y = -0.5; PILE.add(lbp);
    SAW = K.group(sc); { const bl = K.rbox(0.55, 0.12, 0.01, 0.005, K.chrome(), 0.3, 0, 0, SAW); void bl; for (let k = 0; k < 14; k++) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.03, 3), K.chrome()); t.position.set(0.05 + k * 0.038, -0.07, 0); t.rotation.z = Math.PI; SAW.add(t); } K.rbox(0.14, 0.14, 0.05, 0.03, K.mat('wood', '#c8803a'), -0.02, 0.02, 0, SAW); }
    CUP = K.group(sc); { K.cyl(0.05, 0.04, 0.11, K.paint('#f4efe4'), 0, 0, 0, CUP, 14); K.cyl(0.045, 0.045, 0.005, K.paint('#4a2a14'), 0, 0.1, 0, CUP, 14); const h = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 6, 10), K.paint('#f4efe4')); h.position.set(0.055, 0.06, 0); CUP.add(h); }
    // ================= tractor (mud season) =================
    TRACTOR = K.group(sc); { const grn = K.paint('#2a8a3a', { rough: 0.3 }), ylw = K.paint('#f2c230', { rough: 0.3 }), blk = K.paint('#1d1d22', { rough: 0.7 });
      K.rbox(1.8, 0.8, 0.8, 0.12, grn, 0.4, 1.1, 0, TRACTOR); K.rbox(0.9, 1.0, 1.0, 0.1, grn, -0.6, 1.6, 0, TRACTOR); K.rbox(0.8, 0.7, 0.95, 0.05, K.glass({ opacity: 0.3 }), -0.6, 1.85, 0, TRACTOR); K.rbox(1.0, 0.06, 1.1, 0.03, grn, -0.6, 2.35, 0, TRACTOR);
      K.cyl(0.05, 0.05, 0.9, K.chrome(), 0.9, 1.4, -0.25, TRACTOR, 8); K.rbox(0.1, 0.3, 0.7, 0.03, K.chrome(), 1.32, 1.0, 0, TRACTOR);
      TRACTOR.userData.wheels = []; for (const [x, r, z] of [[-0.7, 0.75, 0.62], [-0.7, 0.75, -0.62], [0.9, 0.42, 0.5], [0.9, 0.42, -0.5]]) { const w = K.group(TRACTOR); w.position.set(x, r, z); const t = new THREE.Mesh(new THREE.TorusGeometry(r * 0.72, r * 0.3, 10, 24), blk); w.add(t); const hub = K.cyl(r * 0.45, r * 0.45, 0.2, ylw, 0, -0.1, 0, w, 16); hub.rotation.x = Math.PI / 2; hub.position.set(0, 0, 0); for (let k = 0; k < 10; k++) { const lug = K.rbox(0.08, 0.08, 0.32, 0.02, blk, Math.cos(k * 0.63) * r, Math.sin(k * 0.63) * r, 0, w); lug.rotation.z = k * 0.63; } TRACTOR.userData.wheels.push(w); }
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.25), S.textMat('MUD KING', { bg: '#2a8a3a', fg: '#f2c230', w: 300, h: 80, border: false })); lb.position.set(0.4, 1.15, 0.41); TRACTOR.add(lb); }
    for (let k = 0; k < 40; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06 + hash(k) * 0.07, 6, 4), K.toon({ color: ['#5a3a1e', '#6a4424', '#4a2e16'][k % 3], plain: true })); sc.add(m); SPLASH.push(m); }
    for (let k = 0; k < 12; k++) { const p = new THREE.Mesh(new THREE.CircleGeometry(0.6 + hash(k) * 0.9, 18), K.paint('#4a3420', { rough: 0.08, metal: 0.2, env: 1.6 })); p.rotation.x = -Math.PI / 2; p.scale.set(1.6, 1, 1); const x = (k < 6 ? 0 : BX) + (hash(k + 2) - 0.5) * 12, z = (hash(k + 5) - 0.5) * 10; p.position.set(x, 0.03, z); sc.add(p); PUDDLES.push(p); }
    // ================= night vehicles: hay truck (Wren's corner), milk truck, pizza van, the mayor's limo (Barry's corner) =================
    const bales = (g) => { for (let k = 0; k < 6; k++) K.rbox(0.8, 0.5, 0.6, 0.1, K.toon({ color: '#d8b050', kind: 'fabric', amt: 0.3 }), -0.8 + (k % 3) * 0.75, 1.35 + Math.floor(k / 3) * 0.5, 0, g); };
    const truck = (col, txt, opt = {}) => { const c = S.car({ kind: 'van', color: col, plate: opt.plate || 'MUD-1' }); const g = c.g; if (txt) for (const z of [-0.87, 0.87]) { const t = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.55), S.textMat(txt, { bg: opt.bg || '#f4f1ea', fg: opt.fg || '#2a62c8', w: 600, h: 160, border: false })); t.position.set(-0.4, 1.4, z); if (z < 0) t.rotation.y = Math.PI; g.add(t); } return c; };
    HAY = S.car({ kind: 'van', color: '#c8602a', plate: 'HAY-8' }); bales(HAY.g);
    MILK = truck('#f4f1ea', 'MILK', { fg: '#2a62c8' }); { const cow = new THREE.Mesh(new THREE.CircleGeometry(0.3, 16), K.toon({ color: '#1a1a1a', plain: true })); cow.position.set(0.9, 1.5, 0.88); MILK.g.add(cow); }
    PIZZA = truck('#c8202a', 'PIZZA!', { bg: '#f2c230', fg: '#c8202a' }); { const top = K.rbox(0.9, 0.35, 0.5, 0.06, K.paint('#f2c230'), -0.6, 2.25, 0, PIZZA.g); void top; }
    LIMO = S.car({ kind: 'hatch', color: '#1a1a22', plate: 'MAYOR' }); LIMO.g.scale.set(1.7, 1, 1); for (const z of [-0.2, 0.2]) { const fl = K.cyl(0.01, 0.01, 0.4, K.chrome(), 2.9 / 1.7, 1.1, z, LIMO.g, 6); void fl; const fg = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.1), K.toon({ color: '#c8202a', plain: true })); fg.position.set(2.9 / 1.7 + 0.07, 1.45, z); fg.material.side = THREE.DoubleSide; LIMO.g.add(fg); }
    for (let k = 0; k < 30; k++) { const kind = k % 3; const m = kind === 0 ? new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.05, 0.35), K.paint('#f4ead2', { rough: 0.6 })) : kind === 1 ? new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 })) : new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.4, 3), K.toon({ color: '#e0c060', plain: true })); sc.add(m); DEBRIS.push(m); }
    WHISTLE = K.group(sc); { K.cyl(0.03, 0.03, 0.09, K.chrome(), 0, 0, 0, WHISTLE, 12).rotation.z = Math.PI / 2; K.sphere(0.04, K.chrome(), -0.03, 0.02, 0, WHISTLE); }
    // explainer: glowing outlines that draw themselves — 8 sides on Wren's sign, a square on Barry's
    { const pts = []; for (let k = 0; k <= 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; pts.push([WS_[0] + Math.cos(a) * 0.47, 2.2 + Math.sin(a) * 0.47, WS_[2] + 0.09]); } TRO = K.trace(pts, { color: '#fff07a', r: 0.025 }); }
    { const b = BSIGNS[0].position; TRS = K.trace([[b.x - 0.44, 1.76, b.z + 0.09], [b.x + 0.44, 1.76, b.z + 0.09], [b.x + 0.44, 2.64, b.z + 0.09], [b.x - 0.44, 2.64, b.z + 0.09], [b.x - 0.44, 1.76, b.z + 0.09]], { color: '#ff8a7a', r: 0.025 }); }
    // ================= lamps =================
    LAMPS.w = K.lamp(-4.0, 4.0, -3.8, { color: '#ffb868', intensity: 14, distance: 16, glowS: 1.0 });
    LAMPS.b = K.lamp(BX - 4.0, 4.0, -3.8, { color: '#ffb868', intensity: 14, distance: 16, glowS: 1.0 });
    LAMPS.h1 = K.lamp(0, 1.0, 20, { color: '#fff0c8', intensity: 0, distance: 18, glowS: 0.8, flicker: 0 });
    LAMPS.h2 = K.lamp(BX, 1.0, 20, { color: '#fff0c8', intensity: 0, distance: 18, glowS: 0.8, flicker: 0 });
    // ================= cast =================
    WREN = K.stick({ jacket: '#2a62c8', pants: '#3a2a1e', apron: '#c89a5a', hairStyle: 'ponytail', hair: '#4a2412', scarf: '#f2c230', glasses: '#3a2418' }, { key: 'wren' });
    GUS = K.stick({ jacket: '#8a5a34', pants: '#2a2a30', hat: 'hardhat', hatColor: '#f2c230', moustache: '#5a3a1e', vest: '#c8202a', belt: '#3a2418', build: 'stout' }, { key: 'gus' });
    BARRY = K.stick({ jacket: '#c8202a', pants: '#2a2a30', hat: 'cowboy', hatColor: '#f4efe4', bowtie: '#2a62c8', moustache: '#2a1a12', belt: '#3a2418', build: 'stout' }, { key: 'barry' });
    FARMER = K.stick({ jacket: '#3a7a4a', pants: '#2c3e5a', hat: 'cap', cap: '#f2c230', scarf: '#c8202a', vest: '#8a5a34' }, { key: 'farmer' });
    MAYOR = K.stick({ jacket: '#2a2a40', pants: '#2a2a40', hat: 'tophat', hatColor: '#1a1a22', tie: '#c8202a', moustache: '#d8d4cc', collar: '#ffffff' }, { key: 'mayor' });
    EXTRAS = [{ jacket: '#7a4a9a', dress: '#7a4a9a', hairStyle: 'bun', hair: '#3a2a1e', scarf: '#f2c230' }, { jacket: '#c0632a', pants: '#2a2a30', hat: 'beanie', hatColor: '#2a62c8', glasses: true }, { jacket: '#2a9a8a', pants: '#3a2a1e', hairStyle: 'curly', hair: '#1a1a1a', bowtie: '#c8202a' }, { jacket: '#d8a830', pants: '#2c3e5a', hat: 'cowboy', hatColor: '#7a4a2a', vest: '#8a5a34' }].map((o, k) => K.stick(o, { key: 'ex' + k }));
    TRUFFLE = K.animal('pig', { name: 'truffle', scale: 1.15 });
    for (let k = 0; k < 4; k++) CROW.push(K.animal('chicken', { name: 'hen' + k, scale: 0.9 }));
  },

  frame(f, K) {
    const T = K.T, blink = (s) => blinkAt(f, s);
    const H = (x, z) => TER.h(x, z);
    const NIGHT = f >= 900, MUDS = f >= 534 && f < 900;
    const hp = (api, side = 'R') => { const v = new THREE.Vector3(); api.hands[side].getWorldPosition(v); return v; };
    [WREN, GUS, BARRY, FARMER, MAYOR, ...EXTRAS].forEach((r) => (r.root.visible = false));
    // ---------- mud levels ----------
    const wMud = f < F.SPLASHED ? 0 : f < F.LUNCH ? 0.2 : f < F.FRIDAY ? lerp(0.2, 0.55, sm(F.LUNCH, F.HALF + 6, f)) : f < 900 ? lerp(0.55, 1, sm(F.FRIDAY, F.ALL7 + 4, f)) : 1;
    WSIGN.userData.mud(wMud);
    const bMud = f < 757 ? 0 : lerp(0.3, 1, sm(F.BROWN - 14, F.BROWN + 4, f)); BSIGNS.forEach((s) => s.userData.mud(bMud));
    RIBBON.visible = f >= F.WON - 6 && f < 757; RIBBON.scale.setScalar(RIBBON.visible ? e3((f - F.WON + 6) / 8) : 1);
    BUNT.visible = f >= 443 && f < 534;
    PUDDLES.forEach((p) => (p.visible = f >= 534));
    // ---------- Wren sawing (0-280) ----------
    const cyc = 22, sawing = f < 286, ph = (f % cyc) / cyc, cut = Math.floor(f / cyc);
    BENCHSQ.visible = sawing && ph < 0.75; BENCHOCT.visible = sawing && ph >= 0.75;
    for (const s of [BENCHSQ, BENCHOCT]) { s.position.set(BENCH[0], 0.92 - 2.2 + 0.45, BENCH[2]); s.scale.setScalar(1); s.children[0].visible = false; }
    CORNERS.forEach((c, k) => { const t0 = (cut - (k % 3)) * cyc + 0.75 * cyc + (k % 4) * 1.5, a = (f - t0) / 18; c.visible = sawing && a > 0 && a < 1;
      if (!c.visible) return; const sx = (k % 2 ? 1 : -1) * 0.35, sy = k % 4 < 2 ? 0.35 : -0.35;
      c.position.set(BENCH[0] + sx + sx * a * 1.4, 1.17 + sy + Math.sin(Math.PI * a) * 0.6 - a * 1.4, BENCH[2] + 0.1 + a * 0.9); c.rotation.set(f * 0.4 + k, f * 0.3, k); });
    PILE.visible = f < 900; PILE.scale.setScalar(0.7 + 0.3 * sm(0, 200, f));
    STACKO.children.forEach((o, k) => (o.visible = k < 2 + Math.floor(f / 30)));
    if (f < 286) { WREN.set(T.act(f, [[0, 'push', { expr: 'deadpan', R: [0.55, -0.05 + 0.14 * Math.sin(f * 0.9), 'open'], L: [0.4, 0.2, 'open'] }], [F.NEVER - 2, 'push', { expr: 'deadpan', R: [0.55, -0.05 + 0.14 * Math.sin(f * 0.9), 'open'] }]], { seed: 4, blink: blink(4) }), { x: BENCH[0] - 0.95, y: 0, z: BENCH[2] + 0.05, yaw: Math.PI / 2 - 0.7 }); WREN.root.visible = true; }
    SAW.visible = f < 286; if (SAW.visible) { const v = hp(WREN); SAW.position.set(v.x, v.y, v.z + 0.05); SAW.rotation.set(0, -0.25, -0.3 + 0.1 * Math.sin(f * 0.9)); }
    // Gus: drops the coffee on "dropped", the insult on "cookies"
    if (f >= 96 && f < 286) { GUS.set(T.act(f, [[96, 'hold', { expr: 'neutral', R: [0.4, 0.3, 'open'] }], [F.DROPPED - 3, 'shock', { expr: 'shock' }], [F.TURNED - 3, 'point', { expr: 'yell', talk: true }], [F.COOKIES, 'angry', { expr: 'angry', talk: true }], [F.YOUNGEST, 'cross', { expr: 'stern' }], [F.NEVER, 'facepalm', { expr: 'pained' }]], { seed: 7, blink: blink(7) }), { x: BENCH[0] + 1.9, y: 0, z: BENCH[2] + 1.2, yaw: -2.0 }); GUS.root.visible = true; }
    CUP.visible = f >= 96 && f < 286; if (CUP.visible) { if (f < F.DROPPED) { const v = hp(GUS); CUP.position.set(v.x, v.y - 0.02, v.z); CUP.rotation.set(0, 0, 0); } else { const u = e3((f - F.DROPPED) / 10); const v0 = CUP.userData.p || (CUP.userData.p = [BENCH[0] + 1.75, 1.05, BENCH[2] + 1.45]); CUP.position.set(v0[0] + u * 0.2, lerp(v0[1], 0.05, u), v0[2] + u * 0.2); CUP.rotation.set(u * 1.6, 0, u * 0.6); } }
    if (f >= F.DROPPED + 6 && f < F.DROPPED + 22) K.steam(f, [BENCH[0] + 1.9, 0.1, BENCH[2] + 1.6], { rate: 10, size: 0.3, rise: 0.5, color: '#6a4a2a', seed: 5 });
    // ---------- Wren later: fair (443-534), mud (593-757), night (980+) ----------
    if (f >= 443 && f < 534) { WREN.set(T.act(f, [[443, 'cross', { expr: 'deadpan' }], [F.COOKIE - 2, 'shrug', { expr: 'deadpan' }]], { seed: 4, blink: blink(4) }), { x: BX - 3.0, y: 0, z: 6.6, yaw: -2.4 }); WREN.root.visible = true; }
    if (f >= 714 && f < 757) { WREN.set(T.act(f, [[714, 'hips', { expr: 'deadpan' }]], { seed: 4, blink: blink(4) }), { x: WS_[0] + 1.5, y: 0, z: WS_[2] + 1.0, yaw: -0.8 }); WREN.root.visible = true; }
    if (f >= 980 && f < 1144) { WREN.set(T.act(f, [[980, 'idle', { expr: 'deadpan' }], [F.STOPPED, 'hips', { expr: 'smile' }]], { seed: 4, blink: blink(4) }), { x: WS_[0] - 1.1, y: 0, z: WS_[2] + 0.6, yaw: 0.6 }); WREN.root.visible = true; }
    if (f >= 714 && f < 757) { GUS.set(T.act(f, [[714, 'point', { expr: 'gloat', talk: true }], [F.MUDDY8 - 3, 'cheer', { expr: 'laugh', talk: true }]], { seed: 7, blink: blink(7) }), { x: WS_[0] + 0.2, y: 0, z: WS_[2] + 1.6, yaw: 2.6 }); GUS.root.visible = true; }
    // ---------- Barry + the fair crowd (375-534), his brown signs (757-900), the crash (1144+) ----------
    if (f >= 375 && f < 534) { BARRY.set(T.act(f, [[375, 'show', { expr: 'proud', R: [0.8, -0.2, 'open'] }], [F.WON - 3, 'celebrate', { expr: 'laugh' }], [F.CALLED - 3, 'point', { expr: 'gloat' }]], { seed: 9, blink: blink(9) }), { x: BX - 4.2, y: 0, z: 5.6, yaw: f < F.CALLED - 3 ? 0.2 : -1.2 }); BARRY.root.visible = true;
      EXTRAS.forEach((e, k) => { if (f < 443) return; e.set(T.act(f, [[443, 'clap', { expr: 'grin' }], [F.COOKIE - 3, k % 2 ? 'point' : 'laugh', { expr: 'laugh' }]], { seed: 40 + k, blink: blink(40 + k) }), { x: BX - 6.5 + k * 1.1, y: 0, z: 7.4 + (k % 2) * 0.6, yaw: Math.PI + 0.3 - k * 0.2 }); e.root.visible = true; }); }
    if (f >= 757 && f < 906) { BARRY.set(T.act(f, [[757, 'hips', { expr: 'smug' }], [F.STOP9 - 3, 'point', { expr: 'confused' }], [F.IDENT - 3, 'shrug', { expr: 'nervous' }]], { seed: 9, blink: blink(9) }), { x: BX - 4.0, y: 0, z: 6.4, yaw: -2.6 }); BARRY.root.visible = true; }
    if (f >= 1144) { BARRY.set(T.act(f, [[1144, 'hips', { expr: 'smug' }], [F.MET - 3, 'shock', { expr: 'shock' }], [F.SANDWICH + 4, 'facepalm', { expr: 'pained' }]], { seed: 9, blink: blink(9) }), { x: BX - 6.0, y: 0, z: 6.4, yaw: -0.6 }); BARRY.root.visible = true; }
    // ---------- tractor + mud splash (593-708) ----------
    { const t0 = F.TRACTOR - 30, u = (f - t0) / 70; TRACTOR.visible = f >= t0 && f < 714; const x = lerp(18, -14, clamp(u, 0, 1)); TRACTOR.position.set(x, 0, 2.0); TRACTOR.rotation.y = Math.PI; TRACTOR.userData.wheels.forEach((w, i) => (w.rotation.z = x / (i < 2 ? 0.75 : 0.42)));
      FARMER.root.visible = TRACTOR.visible; if (TRACTOR.visible) FARMER.set(T.act(f, [[0, 'sit', { expr: 'grin', R: [0.5, 0.2, 'open'], L: [0.5, 0.2, 'open'] }], [F.SPLASHED, 'sit', { expr: 'shock' }]], { seed: 13, blink: blink(13) }), { x: x + 0.6, y: 1.25, z: 2.0, yaw: -Math.PI / 2, seat: 0.0 });
      SPLASH.forEach((m, k) => { const a = (f - F.SPLASHED + 6 - (k % 5)) / 16; m.visible = a > 0 && a < 1; if (!m.visible) return; const sx = -0.5 + hash(k) * 1.0;
        m.position.set(lerp(WS_[0] + 3.4 + sx, WS_[0] + (hash(k + 1) - 0.5) * 0.8, a), 0.3 + Math.sin(Math.PI * a) * 1.2 + a * 1.6 * hash(k + 2), lerp(2.0, WS_[2] + 0.1, a)); }); }
    // ---------- Truffle the pig ----------
    { let x = 0.4, z = 1.2, yaw = Math.PI / 2, mode = 'stand', expr = 'happy', lift = 0, vis = false, y;
      if (f >= 286 && f < 375) { vis = true; mode = 'stand'; lift = (f % 14) < 7 ? 1 : 0.3; expr = f >= F.NOW ? 'sad' : 'happy'; yaw = 0.3; }
      else if (f >= 443 && f < 534) { vis = true; x = BX - 2.0; z = 6.2; yaw = -2.4; mode = 'sit'; expr = 'neutral'; }
      else if (f >= 593 && f < 714) { vis = true; x = WS_[0] + 2.0; z = WS_[2] + 1.6; yaw = 0.6; mode = f >= F.SPLASHED + 4 ? 'wag' : 'stand'; expr = f >= F.SPLASHED + 4 ? 'shock' : 'happy'; }
      else if (f >= 980 && f < 1144) { vis = true; x = WS_[0] - 0.5; z = WS_[2] + 1.5; yaw = 0.9; mode = f >= F.STOPPED ? 'wag' : 'stand'; expr = 'happy'; }
      else if (f >= 1144) { vis = true; x = BX - 5.0; z = 5.6; yaw = -0.7; mode = f >= F.BLEW - 2 ? 'beg' : 'stand'; expr = f >= F.SANDWICH ? 'shock' : 'happy'; if (f >= F.BLEW) expr = 'happy'; }
      TRUFFLE.set(f, { mode, x, y: H(x, z) * 0, z, yaw, expr, lift }); TRUFFLE.root.visible = vis; }
    WHISTLE.visible = f >= F.BLEW - 4; if (WHISTLE.visible) { const h = TRUFFLE.head.getWorldPosition(new THREE.Vector3()); WHISTLE.position.set(h.x + 0.12, h.y - 0.04, h.z + 0.12); WHISTLE.rotation.y = -0.7; }
    // background hens peck around the yard by day
    CROW.forEach((c, k) => { const day = f < 900; c.root.visible = day; if (!day) return; const x = (k < 2 ? -6 : BX + 5) + k * 0.6 + Math.sin(f * 0.02 + k) * 0.4, z = -5.0 - (k % 2) * 0.8; c.set(f + k * 40, { mode: (f + k * 13) % 50 < 30 ? 'eat' : 'walk', x, z, yaw: 1.2 + k, y: 0 }); });
    // ---------- night vehicles ----------
    { const stopAt = F.STOPPED - 4; const u = sm(F.HAYT - 50, stopAt, f); const z = lerp(28, 6.6, u); HAY.g.visible = f >= 960; HAY.g.position.set(-1.6, 0, z + (f >= stopAt && f < stopAt + 8 ? -0.05 * Math.sin((f - stopAt) * 1.5) : 0)); HAY.g.rotation.y = Math.PI / 2; HAY.wheels.forEach((w) => (w.rotation.z = -z / 0.36)); }
    const C = F.CRASH; const app = (f0) => sm(f0, C, f);
    { const u = app(F.MILKW - 40); MILK.g.visible = f >= 1144; const z = lerp(30, 2.4, u); MILK.g.position.set(BX - 1.6, 0, z); MILK.g.rotation.y = Math.PI / 2 + (f >= C ? 0.25 * e3((f - C) / 8) : 0); MILK.wheels.forEach((w) => (w.rotation.z = -z / 0.36)); }
    { const u = app(F.PIZZAW - 40); PIZZA.g.visible = f >= 1144; const x = lerp(BX + 30, BX + 2.2, u); PIZZA.g.position.set(x, 0, -1.6); PIZZA.g.rotation.y = Math.PI + (f >= C ? -0.3 * e3((f - C) / 8) : 0); PIZZA.wheels.forEach((w) => (w.rotation.z = x / 0.36)); }
    { const u = app(F.LIMOW - 34); LIMO.g.visible = f >= 1144; const x = lerp(BX - 34, BX - 3.2, u); LIMO.g.position.set(x, 0, 1.4); LIMO.g.rotation.y = (f >= C ? 0.2 * e3((f - C) / 8) : 0); LIMO.wheels.forEach((w) => (w.rotation.z = -x / 0.36));
      MAYOR.root.visible = f >= C + 4; if (MAYOR.root.visible) MAYOR.set(T.act(f, [[C, 'shock', { expr: 'dazed' }], [C + 20, 'facepalm', { expr: 'pained' }]], { seed: 19, blink: blink(19) }), { x: BX - 3.6, y: 0, z: 3.0, yaw: 0.4 }); }
    DEBRIS.forEach((d, k) => { const a = (f - C) / 40; d.visible = a > 0 && a < 1.2; if (!d.visible) return; const ang = hash(k) * 6.28, sp = 2 + hash(k + 1) * 3;
      d.position.set(BX - 0.5 + Math.cos(ang) * sp * Math.min(a, 1), Math.max(0.05, 0.8 + (5 + hash(k + 2) * 3) * a - 9 * a * a), 0.6 + Math.sin(ang) * sp * Math.min(a, 1)); d.rotation.set(f * 0.3 + k, k, f * 0.2); });
    // last frame: Barry's PIES AHEAD sign gets knocked flat by a flying pizza box (ends on the impact)
    { const s = BSIGNS[2]; const u = e3((f - F.END) / 5); s.rotation.set(0, 0, f >= F.END ? -u * 1.2 : 0); }
    if (f >= C && f < C + 20) K.steam(f, [BX - 0.4, 1.0, 0.8], { rate: 14, size: 0.6, rise: 1.4, color: '#ffffff', seed: 3, alpha: 0.7 });
    K.puff(f, C, BX - 0.5, 0.8, 10, 0.7, '#8a6a4a'); K.puff(f, F.END, s0x(), 4.8, 9, 0.5, '#8a6a4a');
    function s0x() { return BX - 6.5; }
    // explainer traces
    TRO.show(f >= F.EIGHT - 4 && f < F.BCORNER ? sm(F.EIGHT - 4, F.EIGHT + 18, f) : 0);
    TRS.show(f >= F.WORD - 2 && f < F.BCORNER ? sm(F.WORD - 2, F.WORD + 16, f) : 0);
    // ---------- lamps ----------
    LAMPS.w.base = NIGHT ? 34 : 0; LAMPS.b.base = NIGHT ? 34 : 0; LAMPS.w.glow.visible = LAMPS.b.glow.visible = NIGHT;
    { const p = HAY.g.position; LAMPS.h1.light.position.set(p.x, 1.0, p.z - 2.4); LAMPS.h1.glow.position.copy(LAMPS.h1.light.position); LAMPS.h1.base = HAY.g.visible ? 22 : 0; LAMPS.h1.glow.visible = HAY.g.visible; }
    { const p = MILK.g.position; LAMPS.h2.light.position.set(p.x, 1.0, p.z - 2.4); LAMPS.h2.glow.position.copy(LAMPS.h2.light.position); LAMPS.h2.base = MILK.g.visible ? 22 : 0; LAMPS.h2.glow.visible = MILK.g.visible && f < C; }
    if (NIGHT) K.rain(f, [f < 1144 ? 0 : BX, 1, 3], { area: 18, count: 900, speed: 12, alpha: 0.4 });
    else if (MUDS) K.rain(f, [f < 757 ? -2 : BX - 3, 1, 3], { area: 14, count: 300, speed: 9, alpha: 0.22 });

    // ================= shots =================
    let cam, dof, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    const ofs = (c, d) => { c.pos = [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]]; return c; };
    const shk = (q, amp = 0.04) => { const v = K.shake(f, q, amp, 7); return [v[0], v[1], 0]; };
    const P2 = (r, h = 1.9) => { const p = r.root.position; return [[p.x, p.y - 0.4, p.z], [p.x, p.y + h, p.z]]; };
    const PG = () => { const p = TRUFFLE.root.position; return [[p.x - 0.6, -0.3, p.z - 0.6], [p.x + 0.6, 1.0, p.z + 0.6]]; };
    const BEN = [[BENCH[0] - 0.4, 0, BENCH[2]], [BENCH[0] + 0.4, 1.7, BENCH[2]]], WSG = [[WS_[0], -0.3, WS_[2]], [WS_[0], 2.7, WS_[2]]], BSG = [[BX - 6.9, -0.3, 4.8], [BX - 3.9, 2.7, 4.4]];
    if (sh(0, 50)) {               // 1. hook: Wren saws a corner off, corners fly, the pile + stacks (full, push)
      cam = K.fit([...P2(WREN, 1.9), ...BEN], { yaw: lerp(66, 74, u), pitch: 8, fov: 40 * K.push(u, 0.06), margin: 1.15, maxDist: 4 });
    } else if (sh(50, 96)) {       // 2. glide up: 300 blanks on the left, finished octagons on the right, the shop sign (wide)
      cam = K.fit([...P2(WREN, 1.6), [-11.6, 0, -6.3], [-6.2, 1.2, -6.3], [-10, 3.6, -7.2], [BENCH[0] + 0.2, 0, BENCH[2] + 1.2]], { yaw: lerp(100, 86, e3(u)), pitch: lerp(10, 16, e3(u)), fov: 44, margin: 1.05, maxDist: 9 });
    } else if (sh(96, 140)) {      // 3. Gus drops his coffee (full two-shot, hard cut on the drop)
      cam = ofs(K.fit([...P2(GUS), ...P2(WREN, 1.6), ...BEN], { yaw: lerp(58, 66, u), pitch: 8, fov: 40, margin: 1.12, maxDist: 6 }), shk(F.DROPPED + 9, 0.02));
    } else if (sh(140, 193)) {     // 4. "You turned my signs into cookies!" — Gus yells (reaction, medium, punch)
      const p = GUS.root.position; cam = K.fit([[p.x, -0.2, p.z], [p.x, 2.0, p.z], [BENCH[0] + 0.4, 1.5, BENCH[2]]], { yaw: lerp(58, 64, u), pitch: 4, fov: 38 * K.punch(f, F.COOKIES, 0.12, 6), margin: 1.2, maxDist: 4 }); dof = { focus: 3, cinf: 9 };
    } else if (sh(193, 240)) {     // 5. the youngest painter — Wren, deadpan, keeps sawing (medium push)
      cam = K.fit([...P2(WREN, 1.6), ...BEN], { yaw: lerp(120, 112, u), pitch: 6, fov: 38 * K.push(u, 0.1), margin: 1.2, maxDist: 4 }); dof = { focus: 2.6, cinf: 9 };
    } else if (sh(240, 286)) {     // 6. she never explained — the corner pile grows (low, slide)
      cam = K.fit([...P2(WREN, 1.6), ...P2(GUS), [BENCH[0] + 0.2, 0, BENCH[2] + 1.4]], { yaw: lerp(80, 96, e3(u)), pitch: 3, fov: 42, margin: 1.1, maxDist: 6 }); dof = { focus: 4, cinf: 6 };
    } else if (sh(286, 330)) {     // 7. Truffle in the crossroads, waving at traffic (full, track)
      cam = K.fit([...PG(), [-0.6, 0, 0.2], [1.6, 1.8, 2.2]], { yaw: lerp(70, 62, u), pitch: 8, fov: 40, margin: 1.15, maxDist: 5 });
    } else if (sh(330, 375)) {     // 8. "No whistle." — Truffle sad, puffing (close reaction)
      const p = TRUFFLE.root.position; cam = K.fit([[p.x - 0.5, 0, p.z], [p.x + 0.5, 1.1, p.z]], { yaw: lerp(36, 44, u), pitch: 6, fov: 38 * K.push(u, 0.08), margin: 1.4, maxDist: 3 }); dof = { focus: 2.2, cinf: 10 };
    } else if (sh(375, 443)) {     // 9. MIST: Barry and his perfect squares — STOP, SLOW, PIES AHEAD (wide, glide along)
      cam = K.fit([...P2(BARRY), ...BSG, [BX - 1, 0, 3.5]], { yaw: lerp(66, 84, e3(u)), pitch: 8, fov: 42, margin: 1.08, maxDist: 8 });
    } else if (sh(443, 490)) {     // 10. the fair: Best Sign ribbon, the crowd claps (wide)
      cam = K.fit([...P2(BARRY), ...P2(EXTRAS[0]), ...P2(EXTRAS[3]), ...BSG], { yaw: lerp(104, 96, u), pitch: 10, fov: 44, margin: 1.05, maxDist: 9 });
    } else if (sh(490, 534)) {     // 11. "Cookie Girl" — the crowd points, Wren shrugs (two-shot)
      cam = K.fit([...P2(WREN, 1.6), ...P2(BARRY), ...PG()], { yaw: lerp(130, 122, u), pitch: 6, fov: 40, margin: 1.12, maxDist: 6 });
    } else if (sh(534, 593)) {     // 12. MIST: mud season — grey sky, drizzle, puddles, the crossroads (wide, crane down)
      cam = K.fit([...WSG, [-6, 0, 3], [6, 3, -5], [-10, 3.6, -7.2]], { yaw: lerp(76, 84, u), pitch: lerp(22, 12, e3(u)), fov: 46, margin: 1.02, maxDist: 12 });
    } else if (sh(593, 640)) {     // 13. the tractor splashes the sign (follow the tractor, whip)
      const x = TRACTOR.position.x; cam = K.fit([[x - 1.2, 0, 2], [x + 1.3, 2.4, 2], ...WSG, ...PG()], { yaw: lerp(70, 60, u), pitch: 8, fov: 44, margin: 1.05, maxDist: 10 }); cam.mb = 1;
    } else if (sh(640, 676)) {     // 14. insert: by lunch, half the word is gone (push)
      cam = { pos: [WS_[0] + 0.15, 2.15, WS_[2] + lerp(2.0, 1.8, u)], look: [WS_[0], 2.15, WS_[2]], fov: 40 }; dof = { focus: 1.9, cinf: 18 };
    } else if (sh(676, 714)) {     // 15. by Friday, all of it (same sign, wider, it's a brown octagon)
      cam = K.fit([...WSG, ...PG()], { yaw: lerp(96, 88, u), pitch: 6, fov: 40, margin: 1.25, maxDist: 5 });
    } else if (sh(714, 757)) {     // 16. "See? Muddy cookies!" Gus misreads, Wren deadpan (full)
      cam = K.fit([...P2(GUS), ...P2(WREN, 1.6), ...WSG], { yaw: lerp(62, 70, u), pitch: 8, fov: 40, margin: 1.12, maxDist: 6 });
    } else if (sh(757, 840)) {     // 17. MIST: meanwhile Barry's squares are all brown (glide past the three)
      cam = K.fit([...BSG, ...P2(BARRY)], { yaw: lerp(110, 80, e3(u)), pitch: 6, fov: 42, margin: 1.1, maxDist: 7 });
    } else if (sh(840, 906)) {     // 18. inserts: stop / slow / pies ahead — identical (track along the row)
      const xs = BX - 4.3 - 1.1 * clamp((f - F.STOP9) / (F.PIES - F.STOP9 + 4), 0, 2); cam = { pos: [xs + 0.2, 2.15, 7.6], look: [xs, 2.1, 4.6], fov: 40 }; dof = { focus: 3, cinf: 14 };
    } else if (sh(906, 980)) {     // 19. MIST: the muddiest night — rain, the crossroads in lamplight (wide crane)
      cam = K.fit([...WSG, [-6, 0, 2], [5, 3, -5], [-1.6, 0, 12]], { yaw: lerp(70, 80, u), pitch: lerp(20, 12, e3(u)), fov: 46, margin: 1.02, maxDist: 12 });
    } else if (sh(980, 1040)) {    // 20. the hay truck's headlights find eight muddy sides (follow the truck, low)
      const z = HAY.g.position.z; cam = K.fit([[-1.6, 0, z - 2], [-1.6, 2.4, z + 2], ...WSG], { yaw: lerp(140, 128, u), pitch: 6, fov: 44, margin: 1.05, maxDist: 9 });
    } else if (sh(1040, 1075)) {   // 21. it stops (hard cut, full: truck nose + sign + Wren + Truffle)
      cam = ofs(K.fit([...WSG, [-1.6, 0, 6.6], [-1.6, 2.2, 8.4], ...P2(WREN, 1.6), ...PG()], { yaw: lerp(52, 58, u), pitch: 8, fov: 42, margin: 1.08, maxDist: 8 }), shk(F.STOPPED, 0.02));
    } else if (sh(1075, 1110)) {   // 22. explainer: the glowing 8-sided outline (front, push)
      cam = { pos: [WS_[0] + 0.6, 1.9, WS_[2] + lerp(4.4, 4.0, u)], look: [WS_[0], 1.8, WS_[2]], fov: 40 }; dof = { focus: 4.2, cinf: 10 };
    } else if (sh(1110, 1144)) {   // 23. a shape doesn't (Barry's brown square outline: '?')
      const b = BSIGNS[0].position; cam = { pos: [b.x - 0.6, 1.9, b.z + lerp(4.6, 4.2, u)], look: [b.x - 1.0, 1.9, b.z], fov: 42 }; dof = { focus: 4.4, cinf: 10 };
    } else if (sh(1144, 1200)) {   // 24. MIST: Barry's corner — milk truck, pizza van, limo all keep going (wide, high)
      cam = K.fit([[BX - 8, 0, -3], [BX + 8, 0, 3], [MILK.g.position.x, 2.5, Math.min(MILK.g.position.z, 14)], ...P2(BARRY)], { yaw: lerp(64, 72, u), pitch: lerp(26, 20, u), fov: 48, margin: 1.02, maxDist: 16 });
    } else if (sh(1200, 1240)) {   // 25. the limo (follow, low, whip)
      const x = LIMO.g.position.x; cam = K.fit([[x - 3.2, 0, 1.4], [x + 3.2, 1.8, 1.4]], { yaw: lerp(118, 104, u), pitch: 4, fov: 44, margin: 1.05, maxDist: 10 }); cam.mb = 1;
    } else if (sh(1240, 1296)) {   // 26. all three converge (wide, the corner, Barry + Truffle in the foreground)
      cam = K.fit([[BX - 6, 0, -2], [BX + 6, 0, 2], [MILK.g.position.x, 2.4, MILK.g.position.z], ...P2(BARRY), ...PG()], { yaw: lerp(78, 86, u), pitch: 14, fov: 46, margin: 1.03, maxDist: 14 });
    } else if (sh(1296, 1330)) {   // 27. SANDWICH: the crash (hard cut, punch + shake)
      cam = ofs(K.fit([[BX - 3.5, 0, -2], [BX + 3.5, 2.6, 3], ...P2(BARRY), ...PG()], { yaw: lerp(70, 64, u), pitch: 12, fov: 44 * K.punch(f, C, 0.18, 6), margin: 1.05, maxDist: 11 }), shk(C, 0.06));
    } else {                       // 28. Truffle blows his whistle, the pies sign falls — ends on the impact (punch + shake)
      cam = ofs(K.fit([...PG(), ...P2(BARRY), [BX - 6.9, 0, 4.8], [BX - 6.9, 2.6, 4.8], [BX - 1, 1.5, 1]], { yaw: lerp(96, 88, u), pitch: 8, fov: 42 * K.punch(f, F.END, 0.14, 6), margin: 1.1, maxDist: 8 }), shk(F.END, 0.05));
    }
    dof = dof || { focus: Math.hypot(cam.pos[0] - cam.look[0], cam.pos[1] - cam.look[1], cam.pos[2] - cam.look[2]), cinf: 5 };
    // ---------- graphics ----------
    K.mist(f, 369, 12); K.mist(f, 528, 12); K.mist(f, 751, 12); K.mist(f, 900, 12); K.mist(f, 1138, 12);
    K.badge(f, F.N300, '300 SIGNS', { sx: 0.42, sy: 0.16 }, { icon: 'warn', f1: 96 });
    K.badge(f, F.COOKIES, '"COOKIES!"', { sx: 0.42, sy: 0.16 }, { style: 'stamp', f1: 193 });
    K.badge(f, F.WON, 'BEST SIGN', { sx: 0.42, sy: 0.16 }, { icon: 'check', f1: 534 });
    K.badge(f, F.LUNCH, 'LUNCH: HALF GONE', { sx: 0.42, sy: 0.16 }, { icon: 'down', f1: F.FRIDAY });
    K.badge(f, F.FRIDAY, 'FRIDAY: ALL GONE', { sx: 0.42, sy: 0.16 }, { icon: 'x', f1: 714 });
    K.badge(f, F.IDENT, 'WHICH IS STOP?', { sx: 0.42, sy: 0.16 }, { icon: 'warn', f1: 906 });
    K.badge(f, F.EIGHT, '8 SIDES = STOP', { sx: 0.42, sy: 0.16 }, { style: 'stamp', icon: 'check', f1: 1144 });
    K.emote(f, F.DROPPED, 'bang', GUS, { dur: 22 }); K.emote(f, F.COOKIES, 'anger', GUS, { dur: 28 });
    K.emote(f, F.NOW, 'sweat', () => { const p = TRUFFLE.root.position; return [p.x, p.y + 1.1, p.z]; }, { dur: 26 });
    K.emote(f, F.COOKIE, 'dots', WREN, { dur: 26 });
    K.emote(f, F.IDENT, 'q', BARRY, { dur: 30 });
    K.emote(f, F.STOPPED + 2, 'heart', WREN, { dur: 24 });
    K.emote(f, F.SANDWICH + 2, 'qbang', BARRY, { dur: 26, size: 1.2 });
    K.emote(f, F.BLEW, 'note', () => { const p = TRUFFLE.root.position; return [p.x, p.y + 1.1, p.z]; }, { dur: 30 });
    // ---------- light: golden day -> grey mud season -> rainy night ----------
    const Lt = NIGHT ? K.light('night', { az: 120, el: 40, hemi: 1.5, sunI: 1.8, sky: '#5a6aa0', ground: '#3a3a4a', exposure: 1.9, sat: 0.95, ink: 0.55, cardTint: '#fff0e0', fogNear: 25, fogFar: 110, skyTop: '#101a34', skyHor: '#3a4670' })
      : MUDS ? K.light('overcast', { az: 70, el: 35, exposure: 1.2, sat: 0.85, ink: 0.5, con: 0.3 })
      : K.light('golden', { az: 70, el: 30, exposure: 1.0, sat: 0.92, con: 0.36, ink: 0.5 });
    return { light: Lt, cam, dof, actors: [], fx: [] };
  },
};
