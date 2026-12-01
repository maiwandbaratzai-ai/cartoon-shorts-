# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def wind(d, g=0.08): return (lp_fast(noise(d), 500) * g * (0.6 + 0.4 * np.sin(np.arange(int(d * SR)) / SR * 0.7))).astype(np.float32)
def crunch(): return hp_fast(noise(0.12), 1200) * env(int(0.12 * SR), 0.002, 0.1) * 0.8
bed(0, F(178), 'march', 1.1, 132)                         # the slide: fast and silly
bed(F(180), WS(5, 'crossed'), 'quirky', 0.75, 100)        # 2 a.m., soft
bed(WS(5, 'crossed'), WS(7, 'then'), 'quirky', 1.0, 116)  # dawn + noon breakfast
bed(WS(7, 'then') + 0.5, WS(9, 'why'), 'tension', 1.2, 120)
bed(WS(9, 'why'), WS(11, 'it') - 0.2, 'tension', 0.9, 120)
bed(WS(11, 'it') + 0.4, D, 'quirky', 1.05, 124)
place(sfx, wind(D), 0, 1.0)
place(sfx, scrape(2.6) * 0.5, 0.0, 0.4); place(sfx, whoosh(0.8), 0.3, 0.35); gag(clink(2), WS(0, 'tea'), 0.45)
place(sfx, rumble(1.6) * 0.8, WS(1, 'vanished') - 0.2, 0.5); place(sfx, sub(0.8, 45), WS(1, 'vanished'), 0.6)
gag(crash(1.0) * 0.7, WS(1, 'piano') + 0.3, 0.5); place(sfx, bell(220) * 0.5, WS(1, 'piano') + 0.35, 0.4); place(sfx, bell(330) * 0.4, WS(1, 'piano') + 0.45, 0.4)
place(sfx, whoosh(0.6), F(170), 0.4)
for k in range(3): place(sfx, thunk(200, 0.12, 0.3), WS(2, 'knocked') + k * 0.18, 0.5)
gag(snore(1.0), WS(2, 'pip') + 0.1, 0.35); gag(boing(200, 0.4), WS(2, 'alarm'), 0.4); place(sfx, bell(1800) * 0.4, WS(2, 'alarm') + 0.1, 0.3); place(sfx, thunk(160, 0.2, 0.3), WS(2, 'alarm') + 0.8, 0.4)
gag(baa(), WS(3, 'pudding') + 0.3, 0.45); gag(gulp(), WS(4, 'croissant'), 0.4)
for k in range(8): place(sfx, crunch(), WS(5, 'crunched') + k * 0.35, 0.5)
place(sfx, tweet(), WS(5, 'dawn'), 0.3); place(sfx, whoosh(0.6), F(571 - 8), 0.35)
gag(pop(), WS(6, 'eggs'), 0.35); gag(gloop(0.8) * 0.5, WS(6, 'bubble'), 0.4); gag(snore(0.9), WS(6, 'nap'), 0.35)
gag(scratch(), WS(7, 'then'), 0.55); gag(gloop(0.6), WS(7, 'knee'), 0.45); gag(slide(False, 0.5), WS(7, 'hip'), 0.5)
gag(gloop(1.0) * 0.6, WS(8, 'mashed'), 0.4)
for k in range(5): place(sfx, rattle(0.25) * 0.5, WS(8, 'wiggle') + k * 0.2, 0.35)
place(sfx, riser(0.9), WS(9, 'why') - 0.9, 0.45); place(sfx, drop(), WS(9, 'why'), 0.55)
place(sfx, creak(0.8, 120), WS(9, 'glues'), 0.35); gag(ting(), WS(9, 'sun'), 0.4); place(sfx, creak(1.0, 90), WS(9, 'unglues'), 0.4)
place(sfx, footsteps(0.8, 3, 500) * 0.5, WS(10, 'stepped'), 0.4)
place(music, np.zeros(1, np.float32), WS(11, 'it') - 0.2, 0)
gag(crash(1.4), WS(11, 'folded') + 0.05, 0.8); place(sfx, boom(1.6) * 0.6, WS(11, 'folded'), 0.5); place(sfx, sub(0.8, 42), WS(11, 'folded'), 0.6)
place(sfx, bell(220) * 0.5, WS(11, 'cardboard'), 0.35)
gag(baa(), WS(12, 'got') + 0.2, 0.5); place(sfx, chew(1.0), WS(12, 'croissant') + 0.2, 0.35)
gag(clink(1), WS(13, 'tea') + 0.1, 0.45); place(sfx, scrape(0.6), D - 0.3, 0.5); place(sfx, whoosh(0.4), D - 0.28, 0.4)
button(D - 0.05, 'march', 0.9)
mixdown()
