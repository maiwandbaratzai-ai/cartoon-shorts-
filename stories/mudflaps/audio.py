# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def ping(f0=2600):
    n = int(0.12 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f0 * t) * np.exp(-t * 40) * 0.6).astype(np.float32)
def sawing(d):
    n = int(d * SR); t = np.arange(n) / SR; x = hp_fast(noise(d), 1500) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 3 * t))); return (x * 0.5 * env(n, 0.02, 0.1)).astype(np.float32)
bed(0, F(399), 'quirky', 1.0, 124)
bed(F(399), F(790), 'march', 1.1, 136)
bed(F(800), F(1058), 'tension', 0.85, 112)
bed(F(1064), D, 'quirky', 1.05, 126)
# ambience: wind + birds in the country, engines of the convoy
place(sfx, lp_fast(noise(D), 600) * 0.08, 0, 0.5)
for k in range(10): place(sfx, tweet() * 0.15, 0.5 + k * 4.2, 0.12)
place(sfx, engine(F(1064 - 101), 34) * 0.5, F(101), 0.35)
place(sfx, sawing(1.6), 0, 0.6); gag(slide(False, 0.4), WS(0, 'flaps'), 0.45); gag(pop(), WS(0, 'kissed'), 0.5); gag(bell(1568), WS(0, 'tires') + 0.1, 0.35)
place(sfx, whoosh(0.6), F(95), 0.4); gag(horn(0.4), WS(1, 'three'), 0.35)
gag(boing(220, 0.4), WS(2, 'pancakes'), 0.45); gag(bell(1318), WS(2, 'shine'), 0.4)
gag(bark(), WS(3, 'gravel'), 0.55); gag(bark(), WS(3, 'fetch'), 0.5)
gag(ping(2400), WS(4, 'tick'), 0.6)
for k in range(3): gag(ping(2200 + k * 300), WS(5, 'ping') + k * 0.28, 0.5)
for k in range(8): place(sfx, ping(1800 + (k % 4) * 350) * 0.7, WS(5, 'popcorn') + k * 0.12, 0.35)
place(sfx, riser(0.6) * 0.5, WS(6, 'mile') - 0.4, 0.3); for_k = None
for k in range(14): place(sfx, ping(1600 + (k % 5) * 300), WS(6, 'firing') + k * 0.1, 0.35)
gag(snap(), WS(6, 'slingshots'), 0.5)
gag(slide(False, 0.5), WS(7, 'sprinkles'), 0.45); place(sfx, thunk(90, 0.3), WS(7, 'sunroof'), 0.7); place(sfx, sub(0.3, 50), WS(7, 'sunroof'), 0.5); gag(pop(), WS(7, 'sunroof') + 0.05, 0.4)
gag(flip(), WS(8, "tarp"), 0.45)
for k in range(3): gag(ping(2500), WS(8, "still") + k * 0.2, 0.45)
place(music, np.zeros(1, np.float32), WS(9, 'where'), 0); gag(scratch(), WS(9, 'so'), 0.45)
place(sfx, whoosh(0.5), F(831), 0.35); place(sfx, hum(3.0) * 0.4, F(837), 0.25)
gag(clink(1), WS(10, 'pebble'), 0.5); place(sfx, riser(1.0), WS(11, 'flicks') - 1.0, 0.4); place(sfx, drop(), WS(11, 'flicks'), 0.5); gag(whoosh(0.3), WS(11, 'spoon'), 0.4)
place(music, np.zeros(1, np.float32), WS(12, 'rubber') - 0.25, 0); place(sfx, thunk(80, 0.35), WS(12, 'thunk'), 0.8); place(sfx, sub(0.4, 46), WS(12, 'thunk'), 0.6); gag(clink(1), WS(12, 'road'), 0.4)
place(sfx, whoosh(0.5), F(1058), 0.35); gag(bell(1046), WS(13, 'show'), 0.3); gag(boing(300, 0.4), WS(13, 'golf'), 0.5)
gag(scrape(0.6), WS(14, 'bolted'), 0.5); gag(clink(2), WS(14, 'back'), 0.45)
gag(bark(), WS(15, 'fetch'), 0.55); gag(bark(), WS(15, 'balls'), 0.5)
place(sfx, thunk(110, 0.25, 0.6), F(TM['frames'] - 8), 0.6); place(sfx, rattle(0.6) * 0.4, F(TM['frames'] - 8), 0.4)
button(D - 0.05, 'quirky', 0.9)
mixdown()
