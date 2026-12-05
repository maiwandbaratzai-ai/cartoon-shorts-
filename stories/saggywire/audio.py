# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def twang(f0=196, d=0.9):
    n = int(d * SR); t = np.arange(n) / SR; s = np.sin(2 * np.pi * f0 * t) + 0.5 * np.sin(2 * np.pi * 2 * f0 * t) + 0.25 * np.sin(2 * np.pi * 3.01 * f0 * t)
    return (s * 0.25 * np.exp(-t * 4)).astype(np.float32)
def ping(f0=1400):
    n = int(0.7 * SR); t = np.arange(n) / SR; s = np.sin(2 * np.pi * f0 * t * (1 - 0.3 * t)) * np.exp(-t * 6) + hp_fast(noise(0.7), 3000) * np.exp(-t * 20) * 0.6
    return (s * 0.4).astype(np.float32)
def violin(d=2.0, f0=660):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * (1 + 0.01 * np.sin(2 * np.pi * 6 * t)); ph = np.cumsum(f) / SR
    s = 2 * (ph % 1) - 1; return (lp_fast(s, 2500) * 0.12 * env(n, 0.3, 0.4)).astype(np.float32)
bed(0, F(549), 'quirky', 1.0, 122)
bed(F(555), F(888), 'quirky', 0.85, 108)
bed(F(894), F(1180), 'tension', 0.95, 116)
bed(F(1212), D, 'quirky', 1.0, 126)
# ambience: desert wind + crickets at night
place(sfx, lp_fast(noise(F(888)), 400) * 0.22, 0, 0.15)
for k in range(int((D - F(894)) * 3)): place(sfx, (np.sin(2 * np.pi * 4200 * np.arange(int(0.05 * SR)) / SR) * env(int(0.05 * SR), 0.005, 0.03) * 0.15).astype(np.float32), F(894) + k / 3, 0.2)
# hook: the swing creaks, the hen clucks
for k in range(4): place(sfx, creak(0.4, 160 + k * 10) * 0.6, F(10 + k * 39), 0.3)
gag(cluck(), WS(0, 'hen'), 0.6); gag(slide(True, 0.4), WS(0, 'swung'), 0.35)
gag(scratch(), WS(1, 'hammock') - 0.15, 0.4); gag(bonk(), WS(1, 'crows'), 0.45); place(sfx, whoosh(0.5) * 0.7, F(170), 0.3)
gag(boing(140, 0.6), WS(2, 'droopy'), 0.4)
for k in range(5): place(sfx, clink(1) * 0.5, WS(3, 'pulled') + k * 0.22, 0.35)
gag(twang(330, 0.9), WS(3, 'guitar'), 0.5); gag(ting(), WS(3, 'perfect'), 0.4)
gag(crowd(1.2, 'laugh') if False else bonk(300), WS(4, 'laughed'), 0.0); place(sfx, boing(220, 0.4), WS(4, 'droopy'), 0.4)
gag(cluck(), WS(5, 'clucky'), 0.6); gag(bell(1568), WS(5, 'star'), 0.4)
place(sfx, whoosh(0.5), F(543), 0.3); gag(scratch(), WS(6, 'weird') - 0.1, 0.4); gag(ting(), WS(6, 'touched'), 0.45)
place(sfx, whoosh(0.5) * 0.8, F(642), 0.3); gag(slide(True, 0.5), WS(7, 'hung'), 0.4); gag(boing(300, 0.4), WS(7, 'hat'), 0.45)
gag(boing(180, 0.6), WS(8, 'shrinking'), 0.4)
place(sfx, violin(2.6, 660), WS(9, 'hum') - 0.1, 0.5); place(sfx, hum(2.2) * 0.4, WS(9, 'hum'), 0.3); gag(creak(0.5, 120), WS(9, 'headache'), 0.4)
place(sfx, whoosh(0.5) * 0.7, F(882), 0.3); gag(sting(), WS(10, 'coldest'), 0.35)
place(sfx, riser(1.0), WS(10, 'flipped') - 0.9, 0.4); gag(thunk(90, 0.3, 0.8), WS(10, 'switch'), 0.6); place(sfx, drop(), WS(10, 'switch'), 0.5)
gag(creak(0.7, 90), WS(11, 'pulled'), 0.45); gag(slide(True, 0.5), WS(11, 'belt'), 0.4); gag(ting(), WS(11, 'glowed'), 0.45)
place(sfx, violin(1.6, 880) * 1.3, WS(12, 'wires'), 0.5); place(sfx, creak(0.8, 70), WS(12, 'nowhere'), 0.4)
place(music, np.zeros(1, np.float32), WS(12, 'ping') - 0.2, 0)
for k, tt in enumerate([0, 6, 15]):
    t0 = WS(12, 'ping') + tt / 30; gag(ping(1500 - k * 250), t0, 0.7); place(sfx, sub(0.4, 50), t0, 0.4 + k * 0.1)
gag(boom(1.2), WS(12, 'dark'), 0.4); place(sfx, sub(0.8, 40), WS(12, 'dark'), 0.4)
place(sfx, whoosh(0.4) * 0.6, F(1212), 0.25)
gag(ting(), WS(13, 'nicer'), 0.4)
gag(cluck(), WS(14, 'clucky'), 0.6); gag(slide(True, 0.5), WS(14, 'clucky') + 0.2, 0.35); gag(bell(1760), WS(14, 'dream'), 0.4)
gag(slide(False, 0.6), F(TM['frames'] - 28), 0.4); gag(bonk(380), F(TM['frames'] - 6), 0.7); place(sfx, thunk(90, 0.35, 0.9), F(TM['frames'] - 6), 0.5); place(sfx, sub(0.4, 45), F(TM['frames'] - 6), 0.4)
button(D - 0.05, 'quirky', 0.9)
mixdown()
