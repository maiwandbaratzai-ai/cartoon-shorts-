# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def crunch(d=0.8):
    x = noise(d) * env(int(d * SR), 0.005, 0.3); return (hp_fast(x, 300) * 0.5).astype(np.float32)
def camel():
    n = int(0.7 * SR); t = np.arange(n) / SR; f = 160 - 60 * t; return (np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.12 * env(n, 0.02, 0.3)).astype(np.float32)
bed(0, F(613), 'quirky', 1.0, 126)
bed(F(613), F(1001), 'tension', 0.95, 118)
bed(F(1007), D, 'quirky', 1.0, 122)
# ambience: warehouse hum, conveyor rattle, a forklift beeping far away
place(sfx, hum(D) * 0.06, 0, 0.3); place(sfx, rattle(D) * 0.04, 0, 0.3)
gag(crunch(1.2), 0.0, 0.7); place(sfx, sub(0.5, 50), 0.05, 0.5); gag(slide(False, 0.8), WS(0, 'turned'), 0.4); gag(splat(), WS(0, 'pancakes'), 0.6)
gag(horn(0.4), WS(1, 'trucks'), 0.35); gag(flip(), WS(1, 'name'), 0.45)
place(sfx, steam_ := lp_fast(noise(0.6), 3000) * 0.3, WS(2, 'ironing'), 0.4); gag(ting(), WS(2, 'fancy'), 0.4)
gag(boing(300, 0.4), WS(3, 'waves'), 0.4)
for k in range(4): place(sfx, whoosh(0.15) * 0.6, WS(3, 'fan') + k * 0.22, 0.3)
gag(meow(), WS(4, 'biscuit'), 0.6); gag(bell(1318), WS(4, 'biggest'), 0.4)
for k, nt in enumerate([523, 659, 784, 1046]): place(sfx, bell(nt) * 0.5, WS(5, 'piano') + k * 0.12, 0.35)
for k in range(6): place(sfx, thunk(220, 0.08, 0.2), WS(6, 'stacked') + k * 0.2, 0.3)
gag(bloop(160), WS(7, 'bulged'), 0.6); gag(creak(0.7, 110), WS(7, 'muffin'), 0.5); gag(camel(), WS(7, 'camel'), 0.55); place(sfx, sub(0.4, 50), WS(7, 'sat'), 0.4)
place(music, np.zeros(1, np.float32), WS(8, 'folded') - 0.2, 0); gag(crunch(1.0), WS(8, 'folded'), 0.8); place(sfx, boom(1.0) * 0.6, WS(8, 'folded'), 0.5); place(sfx, sub(0.6, 45), WS(8, 'folded'), 0.6); gag(squeak(), WS(8, 'cookies'), 0.5)
gag(scratch(), WS(9, 'worse'), 0.45); gag(crunch(1.0), WS(9, 'louder'), 0.9); place(sfx, boom(1.2) * 0.7, WS(9, 'louder'), 0.6); place(sfx, sub(0.6, 42), WS(9, 'louder'), 0.6)
for k in range(5): place(sfx, thunk(260, 0.08, 0.2), WS(10, 'stacked') + k * 0.18, 0.3)
place(sfx, engine(1.2, 50) * 0.5, WS(10, 'forklift') - 0.5, 0.35); gag(thunk(80, 0.4, 0.9), WS(10, 'parked'), 0.8); place(sfx, sub(0.6, 40), WS(10, 'parked'), 0.6); gag(ting(), WS(10, 'parked') + 0.5, 0.4)
place(sfx, whoosh(0.5), F(1001), 0.3); place(sfx, riser(1.2), WS(11, 'each') - 1.0, 0.4); place(sfx, drop(), WS(11, 'each'), 0.5); gag(bell(1046), WS(11, 'bridge'), 0.4)
gag(thunk(150, 0.2, 0.5), WS(12, 'push'), 0.5)
for k in range(5): place(sfx, ting() * 0.4, WS(12, 'hands') + k * 0.1, 0.3)
gag(creak(0.5, 160), WS(13, 'folds'), 0.6); gag(bonk(), WS(13, 'folds') + 0.2, 0.4)
place(sfx, whoosh(0.5) * 0.8, F(1246), 0.3); gag(slide(False, 0.6), WS(14, 'floppy'), 0.4)
gag(meow(), WS(15, 'biscuit'), 0.55); place(music, np.zeros(1, np.float32), F(TM['frames'] - 7) - 0.2, 0)
gag(crunch(0.8), F(TM['frames'] - 7), 0.8); place(sfx, thunk(110, 0.3, 0.8), F(TM['frames'] - 7), 0.6); place(sfx, sub(0.4, 50), F(TM['frames'] - 7), 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
