# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def plink(f0=880):
    n = int(0.25 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f0 * t) * 0.3 * env(n, 0.002, 0.2)).astype(np.float32)
def gurgle(d=1.4):
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n, np.float32)
    for k in range(int(d * 14)):
        o = int(k / 14 * SR); m = min(int(0.06 * SR), n - o); f0 = 180 + (k * 37 % 200)
        if m > 0: tt = np.arange(m) / SR; s[o:o + m] += (np.sin(2 * np.pi * f0 * tt * (1 + 3 * tt)) * 0.25 * np.hanning(m)).astype(np.float32)
    return s
bed(0, F(400), 'quirky', 1.0, 122)
bed(F(400), F(886), 'tension', 0.85, 116)
bed(F(886), F(980), 'tension', 0.7, 104)
bed(F(1000), D, 'quirky', 1.0, 124)
place(sfx, lp_fast(noise(D), 350) * 0.15, 0, 0.25)      # hotel hum
for k in range(4): place(sfx, clink(1) * 0.4, WS(0, 'glued') + k * 0.4, 0.35)
gag(ting(), WS(0, 'gold'), 0.4)
gag(trumpet(), 2.6, 0.45)
place(sfx, whoosh(0.5) * 0.7, F(106), 0.3); place(sfx, water(3.0) * 0.4, F(112), 0.35)
for k in range(6): place(sfx, plink(700 + k * 90), F(120 + k * 12), 0.3)
gag(scratch(), WS(1, 'raining'), 0.35)
place(sfx, whoosh(0.5) * 0.7, F(197), 0.3); gag(boing(260, 0.4), WS(2, 'smooth'), 0.4)
for k in range(4): place(sfx, scrape(0.25) * 0.5, WS(2, 'polishing') + k * 0.2, 0.3)
gag(trumpet(), WS(3, 'elephant'), 0.5); gag(splash(0.6), WS(3, 'bath'), 0.4); gag(bell(1318), WS(3, 'never'), 0.3)
place(sfx, whoosh(0.5) * 0.7, F(394), 0.3); gag(snore(), WS(4, 'asleep'), 0.5); place(sfx, snore(), WS(4, 'asleep') + 1.6, 0.4)
place(sfx, water(F(553 - 440)) * 0.6, WS(4, 'tap'), 0.45)
gag(slide(True, 0.8), WS(5, 'climbed'), 0.4); gag(splash(1.2), WS(5, 'spilled'), 0.7); place(sfx, sub(0.4, 50), WS(5, 'spilled'), 0.4)
gag(gloop(0.6), WS(5, 'pasta'), 0.45)
gag(plink(990), WS(6, 'dripped'), 0.4); gag(splash(0.3), WS(6, 'soup'), 0.5); gag(plink(523), WS(6, 'piano'), 0.45); place(sfx, plink(659), WS(6, 'piano') + 0.15, 0.4); place(sfx, plink(392), WS(6, 'piano') + 0.3, 0.4)
gag(swish(0.3), WS(7, 'man'), 0.35)
for k in range(8): place(sfx, stamp() * 0.4, WS(7, 'band') + k * 0.22, 0.3)
gag(splash(0.8), WS(8, 'lake'), 0.45)
for k in range(3): place(sfx, splash(0.3) * 0.5, WS(8, 'rowed') + k * 0.5, 0.3)
gag(boing(240, 0.4), WS(8, 'smooth'), 0.4); gag(ting(), WS(9, 'hole'), 0.35)
place(sfx, footsteps(1.2, 6, 700) * 0.5, WS(10, 'old'), 0.35)
place(music, np.zeros(1, np.float32), WS(10, 'popped') - 0.2, 0)
gag(pop(), WS(10, 'popped'), 0.7); place(sfx, boing(400, 0.4), WS(10, 'popped') + 0.05, 0.45); place(sfx, sub(0.3, 55), WS(10, 'popped'), 0.4)
gag(clink(1), WS(10, 'teaspoon'), 0.4)
place(sfx, riser(1.0), WS(11, 'reached') - 0.8, 0.45); place(sfx, drop(), WS(11, 'gurgled'), 0.5); gag(gurgle(1.6), WS(11, 'gurgled'), 0.7)
gag(sting(), WS(11, 'not'), 0.35); gag(ting(), WS(12, 'exit'), 0.45); gag(slide(False, 0.5), WS(12, 'out'), 0.4)
gag(trumpet(), WS(13, 'trunkle'), 0.45); place(sfx, water(3.0) * 0.3, WS(13, 'trunkle'), 0.25)
place(sfx, slide(False, 0.7), F(TM['frames'] - 30), 0.35)
gag(splash(0.4), F(TM['frames'] - 6), 0.7); place(sfx, thunk(90, 0.3, 0.9), F(TM['frames'] - 6), 0.55); place(sfx, sub(0.3, 50), F(TM['frames'] - 6), 0.45)
button(D - 0.05, 'quirky', 0.9)
mixdown()
