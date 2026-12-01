# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def tirepop():   # rubber bang + air hiss + low thump
    b = noise(0.06) * env(int(0.06 * SR), 0.001, 0.05); h = hp_fast(noise(0.9), 3000) * env(int(0.9 * SR), 0.01, 0.8) * 0.35
    out = np.zeros(int(0.95 * SR), np.float32); out[:len(b)] += b * 1.4; out[:len(h)] += h; s2 = sub(0.35, 60); out[:len(s2)] += s2 * 0.8; return out
RAIN = WS(10, 'rainy'); POPS = [F(1174), F(1181), F(1188), F(1196)]
bed(0, F(600), 'quirky', 0.95, 118)                 # sneaky jaunty swagger
bed(F(600), F(900), 'march', 1.05, 128)             # the parade on rewind, greed rising
bed(F(903), F(1090), 'quirky', 0.8, 108)            # rainy Tuesday, quieter
bed(F(1094), F(1168), 'tension', 1.2, 120)          # she points
bed(F(1200), D, 'quirky', 1.0, 120)                 # after the pops, to the end
place(music, np.zeros(1, np.float32), F(1166), 0)
# ambience: garage hum, then rain from Tuesday on
place(sfx, hum(F(900)) * 0.12, 0, 0.3)
place(sfx, lp_fast(hp_fast(noise(D - RAIN), 1500), 6000) * 0.06, RAIN - 0.3, 1.0)
# the hook: engine reversing + reverse beeper + Duke's wave, Meatball whine
place(sfx, engine(3.5, 42) * 0.5, 0, 0.45)
for k in range(6): place(sfx, ting() * 0.35, 0.2 + k * 0.5, 0.3)
gag(bark(), 1.6, 0.4)
place(sfx, thunk(80, 0.25, 0.6), F(78), 0.5)        # bump over the curb
gag(clink(3), WS(1, 'twenty'), 0.5); gag(scratch(), WS(1, 'zero'), 0.4)
place(sfx, swish(), F(146), 0.4)
place(sfx, stamp(), WS(2, 'exit') + 0.05, 0.45); gag(boing(160, 0.5), WS(2, 'gate'), 0.45)
gag(bell(1320), WS(3, 'gold') + 0.1, 0.4); gag(boing(300, 0.4), WS(3, 'fur'), 0.4); gag(pop(), WS(3, 'bulldog') + 0.2, 0.4)
gag(bark() * 0.6, WS(4, 'window') - 0.2, 0.5); place(sfx, squeak(), WS(4, 'window') + 0.3, 0.35)
gag(horn(0.25), WS(4, 'back'), 0.5)
place(sfx, flip(), WS(5, 'stickers'), 0.45); countup(WS(5, 'ten'), WS(5, 'ten') + 0.8)
for k in range(8): place(sfx, horn(0.18) * 0.6, F(612) + k * 0.33, 0.35)
place(sfx, engine(2.6, 46) * 0.5, F(607), 0.45)
gag(slide(False, 0.6), WS(7, 'dont'), 0.5)
gag(bonk(380), WS(8, 'over') + 0.07, 0.6); place(sfx, sub(0.4, 55), WS(8, 'over') + 0.07, 0.5); place(sfx, crash(0.5) * 0.5, WS(8, 'over') + 0.07, 0.4)
gag(clink(1), WS(8, 'three'), 0.45)
for k in range(4): place(sfx, creak(0.3, 300 + k * 40) * 0.5, WS(9, 'worry') + k * 0.4, 0.3)
place(sfx, whoosh(0.6), F(893), 0.45)                 # mist wipe
place(sfx, scrape(0.6), WS(10, 'strip') - 0.3, 0.5); place(sfx, ting(), WS(10, 'strip') + 0.25, 0.45)
for k in range(10): place(sfx, clink(1) * 0.25, WS(11, 'knitting') + k * 0.22, 0.2)
for k in range(8): place(sfx, tick() * 0.5, F(1015) + k * 0.12, 0.3)   # teeth clicking flat under the tyres
gag(horn(0.25), WS(11, 'back'), 0.45)
gag(scratch(), WS(12, 'pointed'), 0.5)
place(sfx, riser(0.8), F(1174) - 0.8, 0.4)
for p in POPS: place(sfx, tirepop(), p - 0.01, 0.9)
place(sfx, stomp(0.8), POPS[-1], 0.5)
gag(bark(), POPS[-1] + 0.4, 0.4)
place(sfx, drop(), WS(13, 'going'), 0.55); place(sfx, slide(False, 0.5), WS(13, 'flat'), 0.4); gag(thunk(120, 0.25), WS(13, 'bite'), 0.5)
gag(stamp(), WS(14, 'teeth'), 0.5)
place(sfx, footsteps(3.0, 3, 500) * 0.4, WS(15, 'pushed'), 0.35); place(sfx, creak(1.2, 120) * 0.4, WS(15, 'pushed'), 0.3)
gag(slide(True, 0.4), WS(15, 'hung'), 0.45); gag(bark(), WS(15, 'head') + 0.2, 0.55)
place(sfx, clink(2), F(TM['frames'] - 4), 0.6); place(sfx, thunk(150, 0.2, 0.5), F(TM['frames'] - 4), 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
