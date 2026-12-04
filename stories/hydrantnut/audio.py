# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def gush(d):
    x = lp_fast(noise(d), 2500) * env(int(d * SR), 0.05, 0.3); return (x * 0.5).astype(np.float32)
def ratchet(n=6):
    out = np.zeros(int(0.09 * n * SR), np.float32)
    for k in range(n): place_at = int(k * 0.09 * SR); s = tick(); out[place_at:place_at + len(s)] += s[:len(out) - place_at]
    return out
def siren(d=2.0):
    n = int(d * SR); t = np.arange(n) / SR; f = 700 + 250 * np.sign(np.sin(2 * np.pi * 1.2 * t)); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.18 * env(n, 0.1, 0.4)).astype(np.float32)
bed(0, F(1080), 'quirky', 1.0, 128)
bed(F(1080), F(1259), 'tension', 0.95, 120)
bed(F(1265), F(1521), 'march', 0.85, 110)
bed(F(1527), D, 'quirky', 1.0, 124)
# ambience: hot summer night (crickets-ish hum + traffic), then morning birds
place(sfx, hum(F(1265)) * 0.05, 0, 0.3)
for k in range(10): place(sfx, tweet() * 0.15, F(1270) + k * 1.9, 0.12)
place(sfx, gush(F(1080)) * 0.25, F(12), 0.3)
gag(clink(2), WS(0, 'cracked'), 0.6); gag(gush(1.0), WS(0, 'hydrant'), 0.7); place(sfx, sub(0.4, 55), WS(0, 'hydrant'), 0.4); gag(bell(1568), WS(0, 'sold'), 0.4)
gag(bell(1318), WS(1, 'dollar'), 0.4); gag(trumpet(), WS(1, 'peanut'), 0.6); gag(slide(False, 0.6), WS(1, 'never'), 0.45)
gag(clink(1), WS(2, 'square'), 0.5); gag(ratchet(4), WS(2, 'twists'), 0.6); gag(gush(1.2), WS(2, 'whoosh'), 0.8); place(sfx, sub(0.5, 50), WS(2, 'whoosh'), 0.5)
gag(ting(), WS(3, 'sunglasses'), 0.5); gag(boing(200, 0.5), WS(3, 'float'), 0.45); gag(bloop(300), WS(3, 'tub'), 0.5); gag(pop(), WS(3, 'face'), 0.5)
place(sfx, whoosh(0.5), F(482), 0.3); gag(bell(1046), WS(4, 'splash'), 0.4); gag(gush(0.8), WS(4, 'again'), 0.6)
gag(gush(0.7), WS(5, 'fountain'), 0.5); gag(gloop(0.6), WS(5, 'soup'), 0.6); gag(splash(1.0), WS(5, 'waterfall'), 0.6)
for k in range(6): place(sfx, gush(0.5) * 0.5, WS(6, 'twelve') + k * 0.12, 0.35)
place(sfx, sub(0.6, 45), WS(6, 'twelve'), 0.5)
gag(scratch(), WS(7, 'worse'), 0.45); gag(flip(), WS(7, 'tickets'), 0.45); gag(splat(), WS(7, 'twice'), 0.5)
for k in range(5): place(sfx, flip() * 0.6, WS(8, 'forty') + k * 0.1, 0.3)
gag(boing(400, 0.4), WS(8, 'boats'), 0.45)
gag(slide(True, 0.4), WS(9, 'shrugged'), 0.4); gag(stamp(), WS(9, 'lose'), 0.5)
place(sfx, siren(3.0), WS(10, 'oven'), 0.4); gag(boom(0.6) * 0.5, WS(10, 'smoked'), 0.4); place(music, np.zeros(1, np.float32), WS(10, 'dribble') - 0.2, 0); gag(drip(), WS(10, 'dribble'), 0.8); gag(bonk(), WS(10, 'dribble') + 0.3, 0.4)
place(sfx, rumble(1.5) * 0.5, WS(11, 'drained'), 0.4); place(sfx, sub(0.8, 40), WS(11, 'drained'), 0.5)
place(sfx, whoosh(0.5), F(1259), 0.3); gag(bell(1568), WS(12, 'new'), 0.4)
gag(clink(1), WS(13, 'fitted'), 0.5); gag(creak(0.5, 180), WS(13, 'pulled'), 0.5); gag(ratchet(8), WS(13, 'spun'), 0.6)
place(music, np.zeros(1, np.float32), WS(14, 'pointed') - 0.25, 0); gag(sting(), WS(14, 'five'), 0.5); place(sfx, thunk(150, 0.2, 0.5), WS(14, 'five'), 0.5)
place(sfx, whoosh(0.5) * 0.8, F(1521), 0.3); place(sfx, riser(1.2), WS(15, 'wrench') - 1.0, 0.4); place(sfx, drop(), WS(15, 'wrench'), 0.5); gag(clink(1), WS(15, 'grips'), 0.5); gag(slide(False, 0.5), WS(15, 'never'), 0.5)
place(sfx, whoosh(0.5) * 0.7, F(1640), 0.25); gag(clink(2), WS(16, 'fits'), 0.5)
place(sfx, siren(1.5) * 0.6, F(1645), 0.3); gag(trumpet(), WS(17, 'peanut'), 0.6); gag(gush(1.6), WS(17, 'splash'), 0.8); gag(boing(150, 0.5), WS(17, 'sal'), 0.5)
gag(splash(1.0), F(TM['frames'] - 7), 0.8); place(sfx, thunk(120, 0.25, 0.7), F(TM['frames'] - 7), 0.6); place(sfx, sub(0.4, 50), F(TM['frames'] - 7), 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
