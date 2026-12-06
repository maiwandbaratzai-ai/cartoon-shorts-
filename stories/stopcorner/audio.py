# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def whistle(d=0.7):
    n = int(d * SR); t = np.arange(n) / SR; f = 2600 + 120 * np.sin(2 * np.pi * 28 * t); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.3 * env(n, 0.01, 0.1)).astype(np.float32)
def splat(d=0.4):
    n = int(d * SR); return (lp_fast(noise(d), 700) * 0.6 * env(n, 0.002, 0.25)).astype(np.float32)
bed(0, F(534), 'quirky', 1.0, 124)
bed(F(534), F(906), 'tension', 0.75, 108)
bed(F(906), F(1297), 'tension', 1.0, 124)
bed(F(1305), D, 'quirky', 1.0, 128)
# ambience: birds + breeze by day, drizzle in mud season, rain at night
place(sfx, leaves(F(534)) * 0.25, 0, 0.25); 
for t in (0.6, 3.4, 7.5, 11.2, 15.8): place(sfx, tweet(), t, 0.18)
place(sfx, water(F(372)) * 0.25, F(534), 0.25); place(sfx, water(D - F(906)) * 0.5, F(906), 0.4)
# hook: saw strokes, corners clatter
for k in range(int(F(286) / 0.733)):
    t = k * 0.733; place(sfx, (hp_fast(noise(0.35), 1800) * 0.3 * env(int(0.35 * SR), 0.02, 0.05)).astype(np.float32), t, 0.4); place(sfx, clink(1) * 0.4, t + 0.55, 0.25)
gag(ting(), WS(0, '300'), 0.4)
gag(scratch(), WS(1, 'dropped') - 0.05, 0.45); place(sfx, thunk(120, 0.3, 0.7), WS(1, 'dropped') + 0.35, 0.45); gag(splash(0.4) * 0.6, WS(1, 'dropped') + 0.4, 0.4)
gag(bonk(), WS(1, 'cookies'), 0.5)
gag(boing(220, 0.4), WS(2, 'never'), 0.35)
gag(oink(), WS(3, 'truffle'), 0.6); place(sfx, horn(0.4), WS(3, 'guard') - 0.2, 0.35); gag(slide(False, 0.5), WS(3, 'whistle') - 0.1, 0.4)
place(sfx, whoosh(0.5) * 0.7, F(369), 0.3); gag(ting(), WS(4, 'squares'), 0.4)
gag(bell(1318), WS(5, 'best'), 0.4)
for k in range(6): place(sfx, stamp() * 0.25, WS(5, 'won') + 0.1 + k * 0.13, 0.25)
gag(boing(160, 0.5), WS(5, 'cookie'), 0.45)
place(sfx, whoosh(0.5) * 0.7, F(528), 0.3); gag(scratch(), WS(6, 'weird'), 0.4); place(sfx, rumble(1.2) * 0.4 if 'rumble' in globals() else sub(0.8, 40), WS(6, 'mud'), 0.4)
place(sfx, engine(2.4, 34) * 0.6, WS(7, 'tractor') - 1.0, 0.45); gag(splat(0.5), WS(7, 'splashed'), 0.7); place(sfx, sub(0.4, 50), WS(7, 'splashed'), 0.4)
gag(splat(0.3), WS(7, 'half'), 0.45); gag(splat(0.3), WS(7, 'friday'), 0.5); gag(oink(), WS(7, 'all'), 0.4)
gag(boing(260, 0.4), WS(8, 'see'), 0.35); gag(bonk(), WS(8, 'cookies'), 0.45)
place(sfx, whoosh(0.5) * 0.7, F(751), 0.3); gag(splat(0.4), WS(9, 'brown'), 0.45)
for w in ('stop', 'slow', 'pies'): gag(flip(), WS(9, w), 0.35)
gag(scratch(), WS(9, 'identical'), 0.4)
place(sfx, whoosh(0.5) * 0.7, F(900), 0.3); place(sfx, sub(1.0, 40), WS(10, 'muddiest'), 0.45)
place(sfx, engine(2.6, 40) * 0.5, WS(11, 'hay') - 1.5, 0.4); gag(screech(), WS(11, 'stopped') - 0.3, 0.5); place(sfx, thunk(80, 0.3, 0.8), WS(11, 'stopped'), 0.4); gag(oink(), WS(11, 'stopped') + 0.5, 0.35)
place(sfx, riser(1.0), WS(12, 'under') - 0.95, 0.45); place(sfx, drop(), WS(12, 'under'), 0.6); gag(ting(), WS(12, 'shape'), 0.45)
place(sfx, whoosh(0.5) * 0.7, F(1138), 0.3)
place(sfx, engine(3.6, 42) * 0.55, WS(13, 'milk') - 0.6, 0.4); gag(horn(0.5), WS(13, 'pizza'), 0.45); gag(horn(0.3), WS(13, 'limo') + 0.1, 0.35)
place(music, np.zeros(1, np.float32), WS(14, 'sandwich') - 0.25, 0)
gag(crash(1.2) if 'crash' in globals() else boom(1.0), WS(14, 'sandwich'), 0.85); place(sfx, boom(1.0) * 0.6, WS(14, 'sandwich'), 0.6); place(sfx, sub(0.8, 38), WS(14, 'sandwich'), 0.7)
gag(splash(0.8), WS(14, 'sandwich') + 0.15, 0.45)
gag(whistle(0.9), WS(14, 'blew') + 0.05, 0.7)
gag(thunk(70, 0.4, 1.0), F(TM['frames'] - 6), 0.7); place(sfx, sub(0.4, 45), F(TM['frames'] - 6), 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
