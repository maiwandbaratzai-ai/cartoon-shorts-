# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def honk(d=0.35, f0=330):
    n = int(d * SR); t = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * f0 * t)) + 0.6 * np.sign(np.sin(2 * np.pi * f0 * 1.26 * t)); return (lp_fast(s, 2000) * 0.12 * env(n, 0.01, 0.06)).astype(np.float32)
def dryer(d):
    n = int(d * SR); t = np.arange(n) / SR; return (bp(noise(d), 900) * (0.8 + 0.2 * np.sin(2 * np.pi * 50 * t)) * 0.3 * env(n, 0.1, 0.05)).astype(np.float32)
bed(0, F(165), 'quirky', 1.0, 126)
bed(F(171), F(745), 'quirky', 0.95, 118)
bed(F(749), F(1180), 'tension', 0.95, 128)
bed(F(1263), F(1608), 'quirky', 0.7, 100)
bed(F(1614), D, 'march', 1.0, 130)
# ambience: winter wind, sleigh-bell twinkles
place(sfx, lp_fast(noise(D), 600) * 0.22, 0, 0.15)
for k in range(int(D / 4)): place(sfx, ting() * 0.3, 1.0 + k * 4.1, 0.12)
# hook: the bus skates, honks
place(sfx, screech(1.0), 0.1, 0.4); for_ = [place(sfx, honk(), 0.3 + k * 0.5, 0.45) for k in range(3)]
gag(stamp(), WS(0, 'banned'), 0.5); gag(slide(True, 0.5), WS(0, 'ice'), 0.4)
gag(bell(784), WS(1, 'parade'), 0.4); gag(slide(False, 0.6), WS(1, 'hill'), 0.4)
place(sfx, whoosh(0.5), F(159), 0.3); gag(bonk(300), WS(2, 'frowned'), 0.35); gag(ting(), WS(2, 'keep'), 0.4)
gag(thunk(100, 0.3, 0.8), WS(3, 'locked'), 0.55); gag(clink(1), WS(3, 'key'), 0.5); gag(gloop(0.3), WS(3, 'snowman'), 0.4)
gag(oink(), WS(4, 'dumpling'), 0.6); gag(oink(), WS(4, 'nobody') + 0.4, 0.4)
gag(ting(), WS(5, 'glass'), 0.45); place(sfx, slide(True, 1.6), WS(5, 'walked') + 0.3, 0.35); gag(bell(1175), WS(5, 'fire'), 0.4); gag(boing(200, 0.4), WS(5, 'station'), 0.35)
place(sfx, screech(1.4) * 0.7, WS(6, 'figure'), 0.35); gag(honk(0.2, 400), WS(6, 'waved'), 0.4); gag(honk(0.2, 400), WS(6, 'twice'), 0.4)
gag(scratch(), WS(7, 'worse') - 0.1, 0.4); place(sfx, screech(2.0), WS(7, 'slid'), 0.45)
for k in range(4): place(sfx, honk(0.25, 300 + k * 20), WS(7, 'honking') + k * 0.25, 0.45)
gag(oink(), WS(7, 'goose') + 0.2, 0.45)
gag(whoosh(0.5), WS(8, 'sand'), 0.4); gag(splat(), WS(8, 'rolls'), 0.5)
place(sfx, dryer(F(1060) - WS(9, 'dryers')), WS(9, 'dryers'), 0.35)
countup(WS(9, 'forty'), WS(9, 'forty') + 0.4, 0.4)
place(music, np.zeros(1, np.float32), WS(9, 'out') - 0.2, 0); gag(snap(), WS(9, 'out'), 0.6); place(sfx, sub(0.6, 40), WS(9, 'out'), 0.5); gag(slide(False, 0.8), WS(9, 'out') + 0.1, 0.35)
place(sfx, slide(True, 2.5) * 0.7, WS(10, 'sliding') - 0.2, 0.35); gag(bonk(), WS(10, 'belly'), 0.4)
place(sfx, whoosh(0.5) * 0.8, F(1251), 0.3); place(sfx, riser(1.0), WS(11, 'pinch') - 0.6, 0.4); place(sfx, drop(), WS(12, 'salt'), 0.45)
gag(ting(), WS(12, 'sneaks'), 0.4); gag(bloop(300), WS(12, 'skin'), 0.4); gag(bloop(220), WS(13, 'slush'), 0.45)
gag(clink(1), WS(14, 'cubes'), 0.4)
for k in range(4): place(sfx, drip(), WS(14, 'sweats') + k * 0.2, 0.4)
place(sfx, whoosh(0.5) * 0.8, F(1602), 0.3); gag(scrape(0.6), WS(15, 'dug'), 0.4); place(sfx, engine(2.0) * 0.8, WS(15, 'roared') - 0.2, 0.45); gag(horn(0.5), WS(15, 'roared'), 0.4)
gag(stamp(), WS(16, 'time'), 0.45)
gag(oink(), WS(17, 'dumpling'), 0.6); gag(slide(False, 1.2), WS(17, 'ride'), 0.4)
place(music, np.zeros(1, np.float32), F(TM['frames'] - 12), 0); gag(splash(1.0), F(TM['frames'] - 6), 0.9); place(sfx, sub(0.4, 45), F(TM['frames'] - 6), 0.5); place(sfx, thunk(90, 0.3, 0.8), F(TM['frames'] - 6), 0.5)
button(D - 0.05, 'march', 0.9)
mixdown()
