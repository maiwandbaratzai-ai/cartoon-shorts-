# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def poof():   # a bag bursting into dust: soft pop + airy hiss
    p = lp_fast(noise(0.08), 1200) * env(int(0.08 * SR), 0.001, 0.07); h = hp_fast(noise(0.6), 2000) * env(int(0.6 * SR), 0.005, 0.5) * 0.35
    out = np.zeros(int(0.65 * SR), np.float32); out[:len(p)] += p * 1.6; out[:len(h)] += h; return out
def crunch(d=0.35):
    return (hp_fast(noise(d), 1500) * env(int(d * SR), 0.002, d * 0.8) * (0.6 + 0.4 * np.sign(np.sin(np.arange(int(d * SR)) / SR * 2 * np.pi * 23)))).astype(np.float32)
def pumpsq():
    n = int(0.25 * SR); t = np.arange(n) / SR; return (hp_fast(noise(0.25), 900) * env(n, 0.02, 0.15) * 0.5 + np.sin(2 * np.pi * (300 + 600 * t) * t) * 0.1 * env(n, 0.01, 0.2)).astype(np.float32)
bed(0, F(160), 'quirky', 0.9, 120)
bed(F(168), F(668), 'quirky', 1.0, 126)
bed(F(676), F(819), 'march', 1.1, 132)
bed(F(819), F(1040), 'tension', 0.9, 120)
bed(F(1050), D, 'quirky', 1.0, 124)
# ambience: party chatter-free evening birds, street hum on set A
place(sfx, lp_fast(noise(D), 300) * 0.04, 0, 1.0)
for k in range(6): place(sfx, tweet() * 0.25, 0.8 + k * 0.45 if k < 2 else F(700) + k * 0.6, 0.25)
place(sfx, poof(), F(20), 0.8); place(sfx, poof(), F(24), 0.6); place(sfx, sub(0.4, 50), F(20), 0.5)
gag(bark() * 0.5, F(70), 0.4); place(sfx, ting(), WS(0, 'dust'), 0.4)
gag(clink(2), WS(1, 'hour'), 0.4); place(sfx, whoosh(0.6), F(160), 0.4)
place(sfx, thunk(110, 0.3), F(198), 0.7); place(sfx, sub(0.35, 55), F(198), 0.5); gag(boing(150, 0.5), WS(2, 'air'), 0.5)
gag(bell(1568), WS(3, 'fixed'), 0.45)
for k in range(10): place(sfx, crunch(0.12) * 0.5, WS(3, 'stuffs') + k * 0.09, 0.3)
gag(slide(True, 0.4), WS(3, 'top'), 0.45)
gag(bark(), WS(4, 'dog'), 0.55); gag(boing(320, 0.3), WS(4, 'one') + 0.6, 0.45)
place(sfx, whoosh(0.4), F(444), 0.35); place(sfx, thunk(120, 0.25), WS(5, 'tuesday') + 0.1, 0.6); place(sfx, crunch(0.6), WS(5, 'crumbs'), 0.6)
gag(bell(1568), WS(6, 'fixed'), 0.45); place(sfx, creak(0.8, 160), WS(6, 'squeezes'), 0.45); gag(slide(False, 0.5), WS(6, 'bubble'), 0.4)
place(sfx, thunk(80, 0.4), WS(6, 'brick') + 0.05, 0.75); place(sfx, sub(0.4, 48), WS(6, 'brick') + 0.05, 0.6)
place(sfx, creak(0.6, 240), WS(7, 'ruiz'), 0.35); gag(thunk(140, 0.2), WS(7, 'doorstop'), 0.6)
place(sfx, whoosh(0.6), F(668), 0.4); place(sfx, engine(3.4, 44) * 0.6, F(676), 0.5)
for k in range(10): place(sfx, pop() * 0.35, WS(8, 'bounces') + k * 0.24, 0.3)
place(sfx, stomp(0.8), WS(8, 'pothole'), 0.5); gag(boing(200, 0.5), WS(8, 'popcorn'), 0.45)
gag(scratch(), WS(9, 'left'), 0.4)
for k in range(6): place(sfx, scrape(0.2) * 0.4, WS(10, 'rip') + k * 0.06, 0.3)
place(music, np.zeros(1, np.float32), WS(10, 'poof') - 0.2, 0)
place(sfx, poof(), WS(10, 'poof'), 0.9); place(sfx, poof(), WS(10, 'poof') + 0.05, 0.6); place(sfx, sub(0.5, 46), WS(10, 'poof'), 0.6)
gag(slide(False, 0.5), WS(10, 'dusty'), 0.45)
place(sfx, scrape(0.6) * 0.5, WS(11, 'drags'), 0.4); place(sfx, riser(0.9), WS(11, 'sits') - 0.6, 0.35)
for k in range(4): place(sfx, boing(220 + k * 30, 0.25), WS(12, 'bounces') + k * 0.3, 0.45)
place(sfx, drop(), WS(12, 'inside'), 0.5); gag(ting(), WS(12, 'whole'), 0.45)
place(sfx, hum(2.5) * 0.25, F(1096), 0.3); place(sfx, crunch(0.5), WS(13, 'crush'), 0.6)
gag(bell(1568), WS(14, 'fixed'), 0.45)
for k in range(4): place(sfx, pumpsq(), WS(14, 'puts') + k * 0.2, 0.45)
gag(slide(True, 0.5), WS(14, 'back'), 0.45)
gag(bark(), WS(15, 'finally'), 0.45); place(sfx, crunch(0.35), WS(15, 'crunch') - 0.02, 0.9); place(sfx, thunk(150, 0.2, 0.5), WS(15, 'crunch'), 0.5)
place(sfx, crunch(0.3), F(TM['frames'] - 4) - 0.02, 0.8); place(sfx, thunk(150, 0.2, 0.5), F(TM['frames'] - 4), 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
