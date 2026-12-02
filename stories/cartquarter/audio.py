# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def rattlecarts(d):   # a train of wire carts rattling over asphalt
    n = int(d * SR); x = hp_fast(noise(d), 1800) * 0.25; t = np.arange(n) / SR; am = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 7 * t)); return (x * am * env(n, 0.05, 0.3)).astype(np.float32)
def click():
    b = hp_fast(noise(0.02), 3000) * env(int(0.02 * SR), 0.001, 0.015); out = np.zeros(int(0.08 * SR), np.float32); out[:len(b)] += b * 1.5; out[int(0.03 * SR):int(0.03 * SR) + len(b)] += b; return out
bed(0, F(541), 'quirky', 0.95, 122)
bed(F(541), F(712), 'march', 1.05, 128)
bed(F(722), F(897), 'quirky', 0.8, 108)
bed(F(951), F(1140), 'tension', 0.9, 116)
bed(F(1150), D, 'quirky', 1.0, 124)
# ambience: night street hum, then snowy hush with wind
place(sfx, hum(F(712)) * 0.1, 0, 0.3); place(sfx, lp_fast(noise(D - F(716)), 400) * 0.08, F(716), 1.0)
place(sfx, rattlecarts(3.9), 0, 0.55); gag(cluck(), WS(0, 'hen'), 0.6); place(sfx, footsteps(3.5, 3, 500) * 0.3, 0, 0.3)
place(sfx, whoosh(0.5), F(110), 0.4)
gag(clink(3), WS(1, 'ten'), 0.5); countup(WS(1, 'ten'), WS(1, 'ten') + 0.6)
place(sfx, whoosh(0.5), F(206), 0.35); gag(scratch(), WS(2, 'nothing'), 0.35); gag(clink(4), WS(2, 'money'), 0.5)
place(sfx, swish(), F(277), 0.4)
gag(bell(1568), WS(3, 'gold'), 0.45); gag(boing(260, 0.4), WS(3, 'velvet'), 0.45); gag(slide(True, 0.5), WS(3, 'rolling'), 0.45); place(sfx, splash(0.6) * 0.4, WS(3, 'tub'), 0.4)
gag(cluck(), WS(4, 'kiddie'), 0.6); gag(bonk(380), WS(4, 'sat') + 0.05, 0.6); place(sfx, creak(0.5, 180), WS(4, 'sat') + 0.1, 0.4); gag(squawk() * 0.0 + cluck(), WS(4, 'it') + 0.2, 0.5)
place(sfx, whoosh(0.5), F(442), 0.35)
place(sfx, engine(3.0, 40) * 0.6, F(448), 0.5); place(sfx, rattlecarts(3.0), F(448), 0.6); gag(horn(0.3), WS(5, 'snake'), 0.45)
gag(slide(False, 0.7), WS(6, 'four'), 0.5); place(sfx, sub(0.4, 50), WS(6, 'four'), 0.4)
gag(stamp(), WS(7, 'guard'), 0.5); gag(clink(2), WS(7, 'cart'), 0.5)
gag(boing(200, 0.4), WS(8, 'right'), 0.4)
place(sfx, whoosh(0.7), F(708), 0.45)
for k in range(9): place(sfx, clink(1) * 0.4, WS(9, 'holding') + k * 0.1, 0.3)
gag(horn(0.2), WS(10, 'free'), 0.35); place(sfx, creak(0.8, 120), WS(10, 'pulled'), 0.5)
place(music, np.zeros(1, np.float32), WS(11, 'forty'), 0)
place(sfx, stomp(1.0), WS(11, 'stayed'), 0.6); place(sfx, slide(True, 0.4), WS(11, 'gino'), 0.45)
place(sfx, thunk(80, 0.4), F(wf if False else 0) + WS(11, 'didnt') + 0.1, 0.7) if False else place(sfx, thunk(80, 0.4), WS(11, 'didnt') + 0.1, 0.7)
place(sfx, sub(0.5, 48), WS(11, 'didnt') + 0.1, 0.6); place(sfx, splash(0.5) * 0.3, WS(11, 'didnt') + 0.1, 0.4)
place(sfx, clink(1), WS(12, 'quarter'), 0.6); place(sfx, click(), WS(12, 'click'), 0.9); place(sfx, rattle(0.6) * 0.4, WS(12, 'click') + 0.1, 0.4); place(sfx, rattlecarts(1.0), WS(12, 'rolled'), 0.4)
gag(scratch(), WS(13, 'pointed'), 0.45); gag(slide(False, 0.5), WS(13, 'zero'), 0.5)
place(sfx, riser(1.0), WS(14, 'no') - 1.0, 0.4); place(sfx, drop(), WS(14, 'no'), 0.55); place(sfx, clink(1), WS(14, 'quarter'), 0.5); place(sfx, click(), WS(14, 'return') + 0.3, 0.7); gag(ting(), WS(14, 'back'), 0.5)
gag(stamp(), WS(15, 'eating'), 0.5)
place(sfx, rattlecarts(1.5), WS(16, 'nugget'), 0.4); gag(cluck(), WS(16, 'seat'), 0.6)
place(sfx, thunk(120, 0.25, 0.6), F(TM['frames'] - 4), 0.6); place(sfx, splash(0.3) * 0.5, F(TM['frames'] - 4), 0.4)
button(D - 0.05, 'quirky', 0.9)
mixdown()
