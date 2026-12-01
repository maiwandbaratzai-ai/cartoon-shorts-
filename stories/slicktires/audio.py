# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def grate(d):
    out = np.zeros(int(d * SR), np.float32)
    for k in range(int(d * 7)):
        i = int(k / 7 * SR); b = hp_fast(noise(0.09), 2500) * env(int(0.09 * SR), 0.005, 0.07) * 0.8
        out[i:i + len(b)] += b[:len(out) - i]
    return out
POND = WS(11, 'stone') + 4 / 30
bed(0, WS(7, 'then'), 'quirky', 1.0, 122)
bed(WS(7, 'then'), WS(8, 'lap'), 'sad', 0.8, 96)
bed(WS(8, 'lap'), WS(12, 'so') - 0.2, 'march', 1.15, 136)
bed(WS(12, 'so') + 0.4, WS(15, 'meanwhile'), 'quirky', 0.75, 104)
bed(WS(15, 'meanwhile'), D, 'quirky', 1.05, 124)
place(sfx, grate(3.2), 0, 0.5); place(sfx, hum(3.2) * 0.2, 0, 0.3)
gag(oink(), 1.9, 0.45)
place(sfx, crowd(2.0, 'cheer') * 0, F(110), 0.0)
gag(bell(1500), WS(1, 'solid'), 0.4); place(sfx, ting(), WS(1, 'wheel'), 0.4)
gag(oink(), WS(2, 'mud') + 0.2, 0.5); place(sfx, gloop(0.8) * 0.5, WS(2, 'bath'), 0.35)
for k in range(5): place(sfx, scrape(0.25) * 0.5, WS(3, 'polishing') + k * 0.25, 0.35)
gag(ting(), WS(3, 'bowling') + 0.1, 0.45)
place(sfx, engine(4.5, 70) * 0.6, WS(4, 'and'), 0.45); place(sfx, screech(0.9) * 0.6, WS(4, 'corners'), 0.4); gag(meow(), WS(4, 'cat') + 0.1, 0.4)
gag(bell(1320), WS(5, 'six'), 0.4); gag(pop(), WS(5, 'kisses') + 0.1, 0.4)
place(sfx, grate(1.0), WS(6, 'spare'), 0.45); place(sfx, grate(0.8), WS(6, 'bicycle'), 0.45); gag(boing(200, 0.5), WS(6, 'shopping'), 0.45)
place(sfx, whoosh(0.7), WS(7, 'race') - 0.5, 0.35); place(sfx, rumble(2.0) * 0.5, WS(7, 'clouds'), 0.45)
place(sfx, lp_fast(hp_fast(noise(D - WS(8, 'rain')), 1500), 6000) * 0.07, WS(8, 'rain') - 0.2, 1.0)
place(sfx, engine(6.0, 75) * 0.6, WS(8, 'lap'), 0.45)
gag(clink(1), WS(8, 'taps'), 0.4); gag(scratch(), WS(8, 'nothing'), 0.55)
place(sfx, water(3.0) * 0.6, WS(9, 'surfs'), 0.5); gag(slide(False, 0.6), WS(9, 'hockey'), 0.4)
gag(screech(0.6), WS(10, 'steers'), 0.45); place(sfx, horn(0.4), WS(10, 'pit') - 0.1, 0.4); gag(bonk(380), WS(10, 'pit') + 0.3, 0.4)
place(sfx, water(1.3) * 0.8, WS(10, 'wash') - 0.3, 0.5); place(sfx, gloop(0.6) * 0.6, WS(10, 'wash'), 0.4)
for k in range(4): place(sfx, splash(0.35) * (0.8 - k * 0.1), WS(11, 'skips') + 0.15 + k * 0.33, 0.45)
place(sfx, splash(1.2), POND, 0.7); place(sfx, sub(0.6, 45), POND, 0.6); place(sfx, gloop(1.2), POND + 0.1, 0.5)
place(music, np.zeros(1, np.float32), WS(13, 'every') - 0.25, 0)
place(sfx, riser(1.0), WS(12, 'so') - 1.0, 0.45); place(sfx, drop(), WS(13, 'every'), 0.55)
place(sfx, water(1.6) * 0.6, WS(13, 'squeezes'), 0.4); gag(slide(True, 0.7), WS(14, 'floats'), 0.4)
place(sfx, engine(3.0, 40) * 0.4, WS(15, 'putters'), 0.4); gag(bell(1100), WS(15, 'wins'), 0.45); gag(stamp(), WS(15, 'golden'), 0.4)
gag(gloop(1.2), WS(16, 'gurgles'), 0.55)
gag(oink(), WS(17, 'truffle') + 0.3, 0.45); place(sfx, footsteps(2.5, 7, 400) * 0.5, WS(17, 'truffle') + 0.3, 0.35)
place(sfx, splash(1.0), D - 8 / 30, 0.8); place(sfx, sub(0.5, 50), D - 8 / 30, 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
