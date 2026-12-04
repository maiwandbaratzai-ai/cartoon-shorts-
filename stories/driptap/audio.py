# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def wind(d):
    x = lp_fast(noise(d), 380); t = np.arange(len(x)) / SR; return (x * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * t))).astype(np.float32)
def groan(d=1.4, f0=55):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + 12 * np.sin(2 * np.pi * 1.3 * t); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.5 * env(n, 0.2, 0.4)).astype(np.float32)
bed(0, F(640), 'quirky', 1.0, 124)
bed(F(640), F(1046), 'tension', 0.95, 116)
bed(F(1052), D, 'quirky', 1.0, 122)
# ambience: winter wind outside, a ticking kitchen clock, dripping taps
place(sfx, wind(D) * 0.12, 0, 0.4)
for k in range(int(D / 0.75)): place(sfx, drip() * 0.25, 0.1 + k * 0.75, 0.2)
gag(drip(), WS(0, 'dripping'), 0.6); gag(drip(), WS(0, 'dripping') + 0.25, 0.5); gag(quack(), WS(0, 'duck'), 0.55); gag(boing(320, 0.4), WS(0, 'umbrella'), 0.4)
place(sfx, whoosh(0.5), F(92), 0.3); gag(knock := thunk(260, 0.12, 0.2), WS(1, 'asked'), 0.6); gag(thunk(260, 0.12, 0.2), WS(1, 'asked') + 0.22, 0.6)
gag(tick(), WS(2, 'counts'), 0.5); gag(tick(), WS(2, 'counts') + 0.3, 0.5); gag(stomp(0.6), WS(2, 'roared'), 0.5); place(sfx, sub(0.3, 55), WS(2, 'roared'), 0.4)
gag(scrape(0.4), WS(3, 'taped'), 0.5); gag(scrape(0.3), WS(3, 'peeled'), 0.5); gag(drip(), WS(3, 'drip'), 0.8)
place(sfx, whoosh(0.5), F(382), 0.3); place(sfx, creak(0.8, 120), WS(4, 'cranked'), 0.5); gag(clink(2), WS(4, 'wrench'), 0.6); place(sfx, sub(0.3, 50), WS(4, 'wrench'), 0.4)
gag(bell(1318), WS(5, 'zero'), 0.4); gag(stamp(), WS(5, 'framed'), 0.5)
gag(slide(False, 0.5), WS(6, 'drippy'), 0.4); gag(quack(), WS(6, 'puddles'), 0.55); gag(thunk(500, 0.1, 0.1), WS(6, 'pond'), 0.4)
gag(scratch(), WS(7, 'weird'), 0.45); gag(ting(), WS(7, 'two'), 0.4)
place(sfx, creak(0.9, 300), WS(8, 'grew'), 0.35); gag(ting(), WS(8, 'candle'), 0.45); gag(pop(), WS(8, 'shot'), 0.7); place(sfx, sub(0.3, 60), WS(8, 'shot'), 0.4); gag(boing(240, 0.5), WS(8, 'hat'), 0.45)
gag(stomp(0.5), WS(9, 'roared'), 0.5)
place(sfx, whoosh(0.5), F(880), 0.3); gag(snore(1.2), WS(10, 'meanwhile'), 0.45); gag(groan(1.6), WS(10, 'groaned'), 0.8); place(sfx, sub(1.2, 40), WS(10, 'groaned'), 0.4)
place(music, np.zeros(1, np.float32), WS(11, 'sprayed') - 0.2, 0); gag(splash(1.4), WS(11, 'sprayed'), 0.8); place(sfx, boom(1.2) * 0.6, WS(11, 'sprayed'), 0.5); place(sfx, sub(0.6, 45), WS(11, 'sprayed'), 0.6)
place(sfx, water(1.5) * 0.5, WS(11, 'sprayed') + 0.3, 0.4)
place(sfx, whoosh(0.5) * 0.8, F(1046), 0.3); place(sfx, riser(1.2), WS(12, 'water') - 1.0, 0.4); place(sfx, drop(), WS(12, 'water'), 0.5)
place(sfx, creak(0.7, 90), WS(12, 'shut'), 0.4); gag(thunk(110, 0.3, 0.7), [w['s'] for w in TM['words'] if w['line'] == 12][-1], 0.6)
place(music, np.zeros(1, np.float32), WS(13, 'but') - 0.2, 0); gag(drip(), WS(13, 'dripping'), 0.7); gag(bell(1568), WS(13, 'door'), 0.4)
gag(slide(True, 0.6), WS(14, 'rink'), 0.4); place(sfx, scrape(1.2) * 0.4, WS(15, 'puddles'), 0.3); gag(quack(), WS(15, 'pond'), 0.6)
place(sfx, slide(False, 1.0) * 0.5, WS(15, 'slid'), 0.4); place(sfx, thunk(120, 0.25, 0.7), F(TM['frames'] - 7), 0.6); place(sfx, sub(0.4, 50), F(TM['frames'] - 7), 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
