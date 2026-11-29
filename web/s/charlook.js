// Character look test (2026-11-28): three characters in a warm room, medium shot — compare with the reference frames.
import { blinkAt } from '../motion.js';
export const TOTAL = 30;
let A, B, C;
export default {
  TOTAL, look: 'rich',
  build(K) {
    const { THREE } = K;
    K.slab(-6, 6, -0.05, 0, -6, 4, K.mat('wood', '#8a5a34'));
    K.slab(-6, 6, 0, 4, -3.2, -3, K.mat('grime', '#7a2a2a', { amt: 0.4 }));
    K.slab(-6, -5.8, 0, 4, -6, 4, K.mat('grime', '#6a2a2a', { amt: 0.4 }));
    A = K.stick({ jacket: '#3aa88a', pants: '#2c3e5a', hat: 'cap', cap: '#e8a030', bowtie: '#c0392b' }, { key: 'a' });
    B = K.stick({ jacket: '#7a5ac8', pants: '#3a2a1e', hat: 'cowboy', hatColor: '#8a5a34', moustache: '#2a1a10' }, { key: 'b' });
    C = K.stick({ jacket: '#d84a3a', pants: '#2a2a30', hairStyle: 'short', hair: '#2a1a10', glasses: true }, { key: 'c' });
  },
  frame(f, K) {
    const T = K.T;
    A.set(T.act(f, [[0, 'hips', { expr: 'smug' }]], { seed: 1, blink: blinkAt(f, 1) }), { x: -0.9, z: 0, yaw: 0.3 });
    B.set(T.act(f, [[0, 'shock', { expr: 'scared' }]], { seed: 2, blink: blinkAt(f, 2) }), { x: 0.1, z: -0.4, yaw: 0 });
    C.set(T.act(f, [[0, 'point', { expr: 'grin' }]], { seed: 3, blink: blinkAt(f, 3) }), { x: 1.0, z: 0.1, yaw: -0.4 });
    return { light: K.light('interior', { exposure: 1.5 }), cam: { pos: [0.1, 1.5, 5.6], look: [0.05, 1.05, 0], fov: 40 }, dof: { focus: 4.2, cinf: 4 }, actors: [], fx: [] };
  },
};
