// Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
// "Very very detailed" demo (2026-11-28): the same farm-by-a-lake world built with K.nature — rolling terrain,
// craggy snowy mountains, boulders, bushes, thousands of grass blades/flowers/pebbles, glossy animated water,
// a real fire, and an underwater world. Copy its build() for any outdoor or underwater story.
import { blinkAt, lerp, clamp } from '../motion.js';
export const TOTAL = 150;
let W, SEA, FARMER, COW, TER;
export default {
  TOTAL, look: 'rich',
  build(K) {
    const N = K.nature;
    TER = N.terrain({ w: 140, d: 140, hills: 2.5, keep: [[-8, 8, -6, 6], [-30, 30, 8, 40]], seed: 2 });
    N.mountains({ radius: 95, count: 11, h: 48, arc: [Math.PI * 0.9, Math.PI * 2.1], seed: 4 });
    W = N.water({ x: 0, z: 24, w: 60, d: 32, y: 0.12, waves: 0.1 });
    for (let i = 0; i < 18; i++) { const x = -40 + (i * 37 % 80), z = -30 + (i * 23 % 40); if (Math.abs(x) < 9 && Math.abs(z) < 7) continue; N.rock({ x, y: TER.h(x, z), z, size: 0.4 + (i % 4) * 0.35, seed: i }); }
    for (let i = 0; i < 14; i++) { const x = -34 + (i * 29 % 68), z = -26 + (i * 17 % 30); if (Math.abs(x) < 9 && Math.abs(z) < 7) continue; N.bush({ x, y: TER.h(x, z), z, size: 0.8 + (i % 3) * 0.3, seed: i, flowers: i % 2 ? '#f08aa8' : null }); }
    for (let k = 0; k < 12; k++) { const x = -40 + k * 7, z = -14 - (k % 3) * 4; const t = K.set.tree({ h: 4 + (k % 3), seed: k }); t.position.set(x, TER.h(x, z), z); }
    N.scatter({ x0: -45, x1: 45, z0: -40, z1: 8, h: TER.h, kinds: { grass: 9000, grass2: 6000, flower: 500, flowerR: 300, flowerW: 400, flowerP: 200, pebble: 800, stone: 80, twig: 200, mushroom: 60, fern: 150 }, avoid: [[-3, 3, -3, 3]], clump: true, seed: 3 });
    const barn = K.set.building({ w: 7, d: 8, floors: 2, color: '#b03a2e', gable: 'pitched', shop: null, shutters: '#f4efe4', flowers: true, seed: 5 }); barn.position.set(-6, TER.h(-6, -12), -10);
    SEA = N.seabed({ x0: 30, x1: 70, z0: -20, z1: 20, y: -8 });
    FARMER = K.stick({ jacket: '#2a62c8', pants: '#3a2a1e', hat: 'cowboy', hatColor: '#c8a050', scarf: '#c0392b', vest: '#8a5a34', belt: '#3a2418' }, { key: 'farmer' });
    COW = K.animal('cow', { key: 'cow' });
  },
  frame(f, K) {
    const T = K.T; W.update(f); SEA.update(f);
    FARMER.set(T.act(f, [[0, 'point', { expr: 'excited' }], [70, 'shrug', { expr: 'smile' }]], { seed: 1, blink: blinkAt(f, 1) }), { x: 1, z: 1, yaw: 0.6, y: TER.h(1, 1) });
    COW.set({ mode: 'eat', t: f / 30 }, { x: -2.2, z: 0.5, yaw: 1.2, y: TER.h(-2.2, 0.5) });
    K.emote(f, 4, 'bang', FARMER); K.emote(f, 30, 'bulb', FARMER, { dur: 30 }); K.emote(f, 8, 'heart', [-2.2, TER.h(-2.2, 0.5) + 1.9, 0.5]);
    K.nature.fire(f, [3.2, TER.h(3.2, -1.5), -1.5], { size: 0.9 });
    let cam, u; const sh = (a, b) => (u = clamp((f - a) / (b - a), 0, 1), f >= a && f < b);
    if (sh(0, 50)) cam = K.fit([[1, 0, 1], [1, 2, 1], [-2.2, 0, 0.5], [3.2, 0, -1.5], [3.2, 1.6, -1.5]], { yaw: lerp(40, 55, u), pitch: 10, fov: 42 });
    else if (sh(50, 100)) cam = { pos: [lerp(-12, -9, u), 2.2, 16], look: [2, 0.6, 4], fov: 48 };
    else cam = { pos: [lerp(36, 40, u), -6.5, 10], look: [50, -6, 0], fov: 50 };
    const dof = f < 50 ? { focus: 6, cinf: 6 } : { focus: 14, cinf: 3 };
    return { light: f >= 100 ? K.light('underwater') : K.light('golden', { az: 60, el: 28 }), cam, dof, actors: [], fx: [] };
  },
};
