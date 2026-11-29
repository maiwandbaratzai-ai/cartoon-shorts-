// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Very very detailed" (Maiwand 2026-11-28): no flat ground, no plain blue water, no blocky mountains, no cone fire.
// K.nature.terrain / mountains / rock / bush / scatter (grass, flowers, pebbles, twigs, mushrooms, ferns) /
// water (animated, glossy, foam) / seabed (sand ripples, seaweed, shells, fish, bubbles, light rays) / fire.
// Everything repeated is instanced, so thousands of small details cost almost nothing to render.
import * as THREE from './lib/three.module.js';

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, z, s) => { // smooth value noise
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi, u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const h = (a, b) => hash(a * 57.3 + b * 131.7 + s * 17.1);
  return (h(xi, zi) * (1 - u) + h(xi + 1, zi) * u) * (1 - v) + (h(xi, zi + 1) * (1 - u) + h(xi + 1, zi + 1) * u) * v;
};
const fbm = (x, z, s = 1) => { let a = 0, k = 1, t = 0; for (let i = 0; i < 4; i++) { a += vn(x * k, z * k, s + i) / k; t += 1 / k; k *= 2.03; } return a / t; };

export function initNature(K) {
  const N = {}, scene = K.scene;
  const C = (c) => new THREE.Color(c);
  /** N.terrain({ x, z, w, d, seg, hills: height, scale, colors: [grass, grass2, dirt], keep: [[x0,x1,z0,z1],...] flat areas, y })
   *  Rolling ground with colour variation (lighter/darker grass, dirt patches). Returns { mesh, h(x,z) } — use h() to put things ON it. */
  N.terrain = (o = {}) => {
    const w = o.w ?? 120, d = o.d ?? 120, seg = o.seg ?? 160, H = o.hills ?? 2.2, sc = o.scale ?? 0.045, s = o.seed ?? 1, y0 = o.y ?? 0;
    const cols = (o.colors || ['#6fae45', '#5a9a3a', '#8a7a4a']).map(C), keep = o.keep || [];
    const flatW = (x, z) => { let m = 1; for (const [a, b, c, e] of keep) { const dx = Math.max(a - x, 0, x - b), dz = Math.max(c - z, 0, z - e); m = Math.min(m, Math.min(1, Math.hypot(dx, dz) / 6)); } return m; };
    const h = (x, z) => y0 + H * flatW(x, z) * (fbm(x * sc, z * sc, s) - 0.35) * 2;
    const g = new THREE.PlaneGeometry(w, d, seg, seg); g.rotateX(-Math.PI / 2); g.translate(o.x ?? 0, 0, o.z ?? 0);
    const P = g.attributes.position, col = new Float32Array(P.count * 3), tmp = new THREE.Color();
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); P.setY(i, h(x, z));
      const n1 = fbm(x * 0.12, z * 0.12, s + 7), n2 = fbm(x * 0.6, z * 0.6, s + 9);
      tmp.copy(cols[0]).lerp(cols[1], n1).lerp(cols[2], Math.max(0, (n2 - 0.62) * 2.5)).multiplyScalar(0.9 + 0.2 * n2); col.set([tmp.r, tmp.g, tmp.b], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 })); m.receiveShadow = true; scene.add(m);
    return { mesh: m, h };
  };
  /** N.mountains({ cx, cz, radius, count, h, snow, colors, seed, arc: [a0, a1] radians }): a ring of craggy peaks with rock layers and snow caps. */
  N.mountains = (o = {}) => {
    const g0 = new THREE.Group(); scene.add(g0); const n = o.count ?? 9, R = o.radius ?? 140, s = o.seed ?? 3, a0 = o.arc ? o.arc[0] : 0, a1 = o.arc ? o.arc[1] : Math.PI * 2;
    const rock = C(o.rock || '#7a7468'), rock2 = C(o.rock2 || '#5e5a52'), snow = C('#f4f6fa'), grass = C(o.base || '#6a8a4a');
    for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + 0.5) / n + (hash(i + s) - 0.5) * 0.2, hgt = (o.h ?? 45) * (0.6 + hash(i * 3 + s) * 0.7), r = hgt * (0.9 + hash(i * 7) * 0.5);
      const geo = new THREE.ConeGeometry(r, hgt, 48, 24); const P = geo.attributes.position, col = new Float32Array(P.count * 3), t = new THREE.Color();
      for (let k = 0; k < P.count; k++) { const x = P.getX(k), y = P.getY(k), z = P.getZ(k), u = (y + hgt / 2) / hgt, ang = Math.atan2(z, x);
        const crag = 1 + 0.28 * (fbm(ang * 3 + i, u * 6, s) - 0.5) + 0.12 * Math.sin(ang * 9 + i) * (1 - u);
        P.setX(k, x * crag); P.setZ(k, z * crag); P.setY(k, y + (fbm(x * 0.1, z * 0.1, s + i) - 0.5) * hgt * 0.08);
        const sn = u > (o.snow ?? 0.68) - 0.08 * fbm(ang * 4, i, s) ? 1 : 0;
        t.copy(u < 0.18 ? grass : rock).lerp(rock2, fbm(ang * 6, u * 10, s + 3) * 0.7); if (sn) t.copy(snow); col.set([t.r, t.g, t.b], k * 3); }
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: false })); m.position.set((o.cx ?? 0) + Math.cos(a) * R, hgt / 2 - 2, (o.cz ?? 0) + Math.sin(a) * R); m.rotation.y = hash(i) * 6; g0.add(m); }
    return g0;
  };
  const rockGeo = (seed, det = 3) => { const g = new THREE.IcosahedronGeometry(1, det), P = g.attributes.position;
    for (let i = 0; i < P.count; i++) { const v = new THREE.Vector3(P.getX(i), P.getY(i), P.getZ(i)); const k = 0.75 + 0.45 * fbm(v.x * 1.7 + seed, v.z * 1.7 + v.y, seed); v.multiplyScalar(k); if (v.y < -0.2) v.y = -0.2 + (v.y + 0.2) * 0.3; P.setXYZ(i, v.x, v.y * 0.7, v.z); }
    g.computeVertexNormals(); return g; };
  /** N.rock({ x, y, z, size, color, seed }): an organic boulder (lumpy, flattened bottom, colour speckles). */
  N.rock = (o = {}) => { const g = rockGeo(o.seed ?? 1); const P = g.attributes.position, col = new Float32Array(P.count * 3), t = new THREE.Color(), b = C(o.color || '#8a8478');
    for (let i = 0; i < P.count; i++) { t.copy(b).multiplyScalar(0.75 + 0.4 * fbm(P.getX(i) * 4, P.getZ(i) * 4 + P.getY(i) * 3, (o.seed ?? 1) + 5)); if (P.getY(i) > 0.35 && o.moss !== false) t.lerp(C('#5a8a3a'), 0.55); col.set([t.r, t.g, t.b], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })); const sz = o.size ?? 1; m.scale.set(sz * (0.8 + hash(o.seed ?? 1) * 0.5), sz, sz * (0.8 + hash((o.seed ?? 1) + 2) * 0.5));
    m.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0); m.rotation.y = hash((o.seed ?? 1) * 3) * 6; m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
  /** N.bush({ x, y, z, size, colors, flowers }) a round shrub of lumpy clusters, optional flowers. */
  N.bush = (o = {}) => { const g = new THREE.Group(); g.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0); scene.add(g); const sz = o.size ?? 1, s = o.seed ?? 1, cols = o.colors || ['#3f8a3a', '#4f9a3a', '#2f7a34'];
    for (let k = 0; k < 7; k++) { const m = new THREE.Mesh(rockGeo(s + k, 2), new THREE.MeshStandardMaterial({ color: cols[k % cols.length], roughness: 0.85 })); const a = k * 2.4 + s;
      m.scale.setScalar(sz * (0.45 + hash(k + s) * 0.25)); m.position.set(Math.cos(a) * sz * 0.4, sz * (0.35 + hash(k * 3 + s) * 0.3), Math.sin(a) * sz * 0.4); m.castShadow = true; g.add(m); }
    if (o.flowers) for (let k = 0; k < 9; k++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.06 * sz, 8, 6), new THREE.MeshStandardMaterial({ color: o.flowers, roughness: 0.5 })); const a = k * 1.9 + s; f.position.set(Math.cos(a) * sz * 0.55, sz * (0.5 + hash(k + 9) * 0.35), Math.sin(a) * sz * 0.55); g.add(f); }
    return g; };

  // ---------- scatter: instanced ground cover ----------
  const blade = (() => { const g = new THREE.BufferGeometry(); const v = []; for (let i = 0; i < 5; i++) { const a = i * 1.26, r = 0.05; v.push(-0.012 + Math.cos(a) * r * 0.3, 0, Math.sin(a) * r * 0.3, 0.012 + Math.cos(a) * r * 0.3, 0, Math.sin(a) * r * 0.3, Math.cos(a) * r, 0.22 + 0.06 * (i % 2), Math.sin(a) * r); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g; })();
  const KINDS = {
    grass: () => [blade, new THREE.MeshStandardMaterial({ color: '#5aa43a', roughness: 0.8, side: THREE.DoubleSide })],
    grass2: () => [blade, new THREE.MeshStandardMaterial({ color: '#7ab84a', roughness: 0.8, side: THREE.DoubleSide })],
    dry: () => [blade, new THREE.MeshStandardMaterial({ color: '#c8a85a', roughness: 0.8, side: THREE.DoubleSide })],
    flower: () => [new THREE.SphereGeometry(0.045, 8, 6).translate(0, 0.18, 0), new THREE.MeshStandardMaterial({ color: '#f2c12e', roughness: 0.5 })],
    flowerR: () => [new THREE.SphereGeometry(0.045, 8, 6).translate(0, 0.16, 0), new THREE.MeshStandardMaterial({ color: '#e0482a', roughness: 0.5 })],
    flowerW: () => [new THREE.SphereGeometry(0.04, 8, 6).translate(0, 0.14, 0), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.5 })],
    flowerP: () => [new THREE.SphereGeometry(0.045, 8, 6).translate(0, 0.17, 0), new THREE.MeshStandardMaterial({ color: '#c070e0', roughness: 0.5 })],
    pebble: () => [rockGeo(7, 1).scale(0.07, 0.05, 0.07), new THREE.MeshStandardMaterial({ color: '#9a948a', roughness: 0.9 })],
    stone: () => [rockGeo(9, 2).scale(0.22, 0.16, 0.2), new THREE.MeshStandardMaterial({ color: '#8a8478', roughness: 0.95 })],
    twig: () => [new THREE.CylinderGeometry(0.008, 0.012, 0.35, 5).rotateZ(Math.PI / 2).translate(0, 0.01, 0), new THREE.MeshStandardMaterial({ color: '#6a4a2a', roughness: 0.9 })],
    mushroom: () => { const g = new THREE.SphereGeometry(0.06, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 0.08, 0); return [g, new THREE.MeshStandardMaterial({ color: '#d8402a', roughness: 0.6 })]; },
    leaf: () => [new THREE.PlaneGeometry(0.1, 0.07).rotateX(-Math.PI / 2).translate(0, 0.012, 0), new THREE.MeshStandardMaterial({ color: '#d8782a', roughness: 0.8, side: THREE.DoubleSide })],
    fern: () => { const g = blade.clone().scale(2.2, 1.6, 2.2); return [g, new THREE.MeshStandardMaterial({ color: '#2f6a2c', roughness: 0.8, side: THREE.DoubleSide })]; },
    shell: () => [new THREE.SphereGeometry(0.05, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.4, 1.3), new THREE.MeshStandardMaterial({ color: '#f4e0d0', roughness: 0.5 })],
    lily: () => [new THREE.CylinderGeometry(0.28, 0.28, 0.02, 14, 1, false, 0.3, 5.9).translate(0, 0.02, 0), new THREE.MeshStandardMaterial({ color: '#4a9a3a', roughness: 0.6 })],
    reed: () => [new THREE.CylinderGeometry(0.012, 0.02, 1.4, 5).translate(0, 0.7, 0), new THREE.MeshStandardMaterial({ color: '#6a8a3a', roughness: 0.8 })],
    cattail: () => [new THREE.CylinderGeometry(0.04, 0.04, 0.22, 8).translate(0, 1.45, 0), new THREE.MeshStandardMaterial({ color: '#6a3a1e', roughness: 0.9 })],
    hay: () => [new THREE.CylinderGeometry(0.005, 0.005, 0.3, 3).rotateZ(1.4).translate(0, 0.01, 0), new THREE.MeshStandardMaterial({ color: '#e0c060', roughness: 0.8 })],
  };
  /** N.scatter({ x0, x1, z0, z1, h(x,z) height fn, kinds: { grass: 3000, flower: 200, pebble: 300, ... }, avoid: [[x0,x1,z0,z1],...], seed })
   *  Thousands of small ground details as instanced meshes (kinds: grass grass2 dry flower flowerR flowerW flowerP pebble stone twig mushroom leaf fern shell hay lily reed cattail). */
  N.scatter = (o = {}) => {
    const h = o.h || (() => o.y ?? 0), av = o.avoid || [], s = o.seed ?? 1, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(); let total = 0;
    for (const [kind, cnt] of Object.entries(o.kinds || { grass: 2000 })) { if (!KINDS[kind]) continue; const [geo, mat] = KINDS[kind](); const im = new THREE.InstancedMesh(geo, mat, cnt); let n = 0;
      for (let i = 0; i < cnt * 3 && n < cnt; i++) { const id = i * 13.7 + s * 101 + kind.length * 7, x = o.x0 + hash(id) * (o.x1 - o.x0), z = o.z0 + hash(id + 1) * (o.z1 - o.z0);
        if (av.some(([a, b, c, d]) => x > a && x < b && z > c && z < d)) continue;
        if (o.clump && fbm(x * 0.3, z * 0.3, s + kind.length) < 0.45) continue;   // natural clumps
        const k = 0.7 + hash(id + 2) * 0.8; E.set((hash(id + 3) - 0.5) * 0.3, hash(id + 4) * 6.28, (hash(id + 5) - 0.5) * 0.3); Q.setFromEuler(E);
        M.compose(V.set(x, h(x, z), z), Q, S.set(k, k * (kind.startsWith('grass') || kind === 'dry' ? 0.7 + hash(id + 6) : 1), k)); im.setMatrixAt(n++, M); }
      im.count = n; im.castShadow = kind === 'stone' || kind === 'fern'; im.receiveShadow = true; scene.add(im); total += n; }
    return total;
  };

  // ---------- water ----------
  /** N.water({ x, z, w, d, y, color, deep, waves, foam: true }) -> { mesh, update(f) } animated glossy water with wave crests,
   *  colour from shallow to deep, foam lines on crests. Call .update(f) every frame. */
  N.water = (o = {}) => {
    const w = o.w ?? 60, d = o.d ?? 60, seg = o.seg ?? 120, g = new THREE.PlaneGeometry(w, d, seg, seg); g.rotateX(-Math.PI / 2);
    const P = g.attributes.position, base = Float32Array.from(P.array), col = new Float32Array(P.count * 3); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const sh = C(o.color || '#4cc8dc'), dp = C(o.deep || '#0b4a7c'), fo = C('#f2fbff'), t = new THREE.Color(), A = o.waves ?? 0.16;
    const mat = K.paint('#ffffff', { rough: 0.18, metal: 0.0, coat: 0.6, coatRough: 0.08, env: 0.55 }); mat.vertexColors = true; mat.transparent = true; mat.opacity = o.opacity ?? 0.95;
    const m = new THREE.Mesh(g, mat); m.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0); m.receiveShadow = true; m.userData.noBake = true; scene.add(m);
    const update = (f) => { const tt = f / 30;
      for (let i = 0; i < P.count; i++) { const x = base[i * 3], z = base[i * 3 + 2];
        const y = A * (Math.sin(x * 0.55 + tt * 1.6) * 0.6 + Math.sin(z * 0.8 - tt * 1.2 + x * 0.2) * 0.4 + (fbm(x * 0.25 + tt * 0.2, z * 0.25, 3) - 0.5) * 1.4);
        P.setY(i, y); const crest = Math.max(0, y / A - 0.55); t.copy(sh).lerp(dp, Math.min(1, 0.15 + 0.85 * fbm(x * 0.05, z * 0.05, 9) + 0.25 * Math.sin(x * 0.9 + z * 0.4 + tt) * 0.5)); if (o.foam !== false) t.lerp(fo, Math.min(1, crest * 1.6)); col.set([t.r, t.g, t.b], i * 3); }
      P.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals(); };
    update(0); return { mesh: m, update };
  };
  /** N.seabed({ x0, x1, z0, z1, y, fish: 12, weeds: 60, rays: true }) -> { update(f) }: sand ripples, rocks, shells, swaying seaweed,
   *  a school of fish, rising bubbles and light rays — an underwater world instead of an empty blue box. */
  N.seabed = (o = {}) => {
    const y0 = o.y ?? -6, x0 = o.x0 ?? -20, x1 = o.x1 ?? 20, z0 = o.z0 ?? -20, z1 = o.z1 ?? 20, s = o.seed ?? 4;
    const ter = N.terrain({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0, seg: 120, hills: 0.6, scale: 0.12, y: y0, colors: ['#e8d8a8', '#d8c48a', '#b8a878'], seed: s });
    const P = ter.mesh.geometry.attributes.position; for (let i = 0; i < P.count; i++) P.setY(i, P.getY(i) + 0.06 * Math.sin(P.getX(i) * 4 + P.getZ(i) * 1.5)); ter.mesh.geometry.computeVertexNormals();   // sand ripples
    for (let i = 0; i < 10; i++) N.rock({ x: x0 + hash(i + s) * (x1 - x0), y: y0, z: z0 + hash(i * 3 + s) * (z1 - z0), size: 0.4 + hash(i * 5) * 1.1, color: '#7a8a8a', seed: i + s, moss: true });
    N.scatter({ x0, x1, z0, z1, h: ter.h, kinds: { shell: 160, pebble: 400, stone: 40 }, seed: s });
    const weeds = []; const wm = [new THREE.MeshStandardMaterial({ color: '#3a8a4a', roughness: 0.7, side: THREE.DoubleSide }), new THREE.MeshStandardMaterial({ color: '#6aa83a', roughness: 0.7, side: THREE.DoubleSide }), new THREE.MeshStandardMaterial({ color: '#c0603a', roughness: 0.7, side: THREE.DoubleSide })];
    for (let i = 0; i < (o.weeds ?? 60); i++) { const x = x0 + hash(i * 7 + s) * (x1 - x0), z = z0 + hash(i * 11 + s) * (z1 - z0), hgt = 0.8 + hash(i) * 1.8;
      const g = new THREE.PlaneGeometry(0.16, hgt, 1, 8).translate(0, hgt / 2, 0); const m = new THREE.Mesh(g, wm[i % 3]); m.position.set(x, ter.h(x, z), z); m.rotation.y = hash(i * 13) * 6; scene.add(m); weeds.push([m, Float32Array.from(g.attributes.position.array), i]); }
    const fishG = new THREE.ConeGeometry(0.12, 0.42, 8).rotateZ(-Math.PI / 2), fishM = [new THREE.MeshStandardMaterial({ color: '#f2a020', roughness: 0.4 }), new THREE.MeshStandardMaterial({ color: '#40a8e0', roughness: 0.4 })];
    const fish = []; for (let i = 0; i < (o.fish ?? 12); i++) { const m = new THREE.Mesh(fishG, fishM[i % 2]); const tail = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.16, 3).rotateZ(Math.PI / 2), fishM[i % 2]); tail.position.x = -0.26; m.add(tail); scene.add(m); fish.push(m); }
    const bub = new THREE.InstancedMesh(new THREE.SphereGeometry(0.04, 8, 6), new THREE.MeshStandardMaterial({ color: '#e8f8ff', transparent: true, opacity: 0.6, roughness: 0.1 }), 120); bub.userData.ndSkip = true; scene.add(bub);
    const rays = []; if (o.rays === true) for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2 + hash(i) * 1.5, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color('#bff0ff').multiplyScalar(0.5), transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      m.position.set(x0 + (i + 0.5) / 6 * (x1 - x0), y0 + 6, (z0 + z1) / 2 + (hash(i * 3) - 0.5) * 8); m.rotation.z = 0.25; m.userData.ndSkip = true; scene.add(m); rays.push(m); }
    const M = new THREE.Matrix4();
    const update = (f) => { const t = f / 30;
      for (const [m, b, i] of weeds) { const p = m.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const yy = b[k * 3 + 1]; p.setX(k, b[k * 3] + Math.sin(t * 1.3 + i + yy) * 0.12 * yy); } p.needsUpdate = true; }
      fish.forEach((m, i) => { const a = t * 0.35 + i * 0.15, r = 4 + (i % 3) * 0.6; m.position.set((x0 + x1) / 2 + Math.cos(a) * r * 1.6, y0 + 1.8 + Math.sin(t * 1.1 + i) * 0.25 + (i % 4) * 0.3, (z0 + z1) / 2 + Math.sin(a) * r); m.rotation.y = -a - Math.PI / 2; m.children[0].rotation.y = Math.sin(t * 12 + i) * 0.5; });
      for (let i = 0; i < 120; i++) { const u = ((t * (0.35 + hash(i) * 0.4) + hash(i + 3)) % 1); M.makeTranslation(x0 + hash(i * 5) * (x1 - x0) + Math.sin(t * 3 + i) * 0.05, y0 + u * 9, z0 + hash(i * 9) * (z1 - z0)); bub.setMatrixAt(i, M); }
      bub.instanceMatrix.needsUpdate = true; rays.forEach((m, i) => { m.material.opacity = 0.08 + 0.06 * Math.sin(t * 0.8 + i * 1.7); }); };
    update(0); return { update, h: ter.h };
  };

  // ---------- fire ----------
  const flameTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 92, 2, 32, 80, 60); gr.addColorStop(0, 'rgba(255,255,230,1)'); gr.addColorStop(0.25, 'rgba(255,220,90,0.95)'); gr.addColorStop(0.55, 'rgba(255,120,30,0.7)'); gr.addColorStop(1, 'rgba(200,40,10,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(32, 2); g.bezierCurveTo(60, 50, 62, 90, 32, 126); g.bezierCurveTo(2, 90, 4, 50, 32, 2); g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const flames = []; let fUsed = 0;
  /** N.fire(f, at, { size, rate, smoke: true, embers: true, seed }): a living fire — flickering flame tongues, glowing core,
   *  rising embers and dark smoke. at = [x,y,z] or (frame)=>[x,y,z]. Call every frame (replaces cone "fire"). */
  N.fire = (f, at, o = {}) => {
    const p = typeof at === 'function' ? at(f) : at, sz = o.size ?? 1, n = Math.round(14 * (o.rate ?? 1)), s = o.seed ?? 1;
    for (let i = 0; i < n; i++) { if (fUsed >= flames.length) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); m.userData.ndSkip = true; scene.add(m); flames.push(m); }
      const m = flames[fUsed++]; m.visible = true; const life = 18 + hash(i + s) * 10, a = ((f + hash(i * 7 + s) * life) % life) / life;
      const r = sz * 0.35 * (1 - a * 0.6), ang = i * 2.4 + s;
      m.position.set(p[0] + Math.cos(ang) * r * hash(i + 3) + Math.sin(f * 0.3 + i) * 0.05 * sz, p[1] + a * sz * 1.4, p[2] + Math.sin(ang) * r * hash(i + 5));
      const k = sz * (0.9 - a * 0.6) * (0.7 + 0.5 * hash(i + Math.floor(f / 2))); m.scale.set(k * 0.6, k * 1.1, 1); m.material.opacity = Math.sin(Math.PI * a) * 0.95; m.material.color.setRGB(1.6, 1.1 + 0.3 * (1 - a), 0.6); }
    if (o.embers !== false) K.sparks(f, f - 40, f, p, { dir: [0, 1, 0], spread: 0.35, rate: Math.max(1, Math.round(2 * sz)), speed: 1.6 * sz, life: 30, size: 0.7, seed: s + 9 });
    if (o.smoke !== false) K.steam(f, [p[0], p[1] + sz * 1.3, p[2]], { rate: 5, size: sz * 1.1, rise: 3 * sz, dark: 0.7, alpha: 0.6, seed: s + 3 });
  };
  N.resetFrame = () => { for (const m of flames) m.visible = false; fUsed = 0; };
  return N;
}
