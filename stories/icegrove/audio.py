# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
# Orange grove: hose hiss + sprinklers all night, crickets at night, ice crackles, pig oinks, frozen oranges thud onto the truck.
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['dur'] if 'dur' in TM else TM['frames'] / 30
FR = lambda f: f / 30.0
POPS, PURPOSE, FORTY, RENT = WS(0, 'popsicles'), WS(0, 'purpose'), WS(1, 'forty'), WS(1, 'rent')
DROWN, KEPT, TUCKED, GRANDMAS = WS(2, 'drowning'), WS(2, 'kept'), WS(3, 'tucked'), WS(3, 'grandmas')
POPROSA, NOODLE, ICICLE = WS(4, 'popsicle'), WS(4, 'noodle'), WS(4, 'icicle')
WEIRD, ZERO, SIX, STILL = WS(5, 'weird'), WS(5, 'zero'), WS(6, 'six'), WS(6, 'still')
SNORT, CHEAP, FROST, CRACK, HUNGRY = WS(7, 'snorted'), WS(7, 'cheap'), WS(8, 'frost'), WS(8, 'crackling'), WS(8, 'hungry')
TRICK, HEAT, ZERO2, FROZEN = WS(9, 'trick'), WS(9, 'heat'), WS(10, 'zero'), WS(10, 'frozen')
LICKED, SOLD, DROPPED, BOWL, TRUCK = WS(11, 'licked'), WS(11, 'sold'), WS(12, 'dropped'), WS(12, 'bowling'), WS(12, 'truck')
END = FR(TM['frames'] - 1)
bed(0, WEIRD - 0.1, 'quirky', 0.85, 112)
bed(WEIRD - 0.1, TRICK - 0.55, 'tension', 1.0, 104)          # the cold night, the frost creeping
bed(TRICK, LICKED - 0.2, 'quirky', 0.9, 116)                   # the trick (music out ~16 f before it)
bed(LICKED - 0.2, D, 'march', 1.05, 128)                       # dawn, the sell-out, the bowling balls
place(sfx, water(D * 0.9) * 0.35, 0, 0.35)                     # hose + sprinklers all night
place(sfx, leaves(D) * 0.25, 0, 0.3)                           # wind in the grove
for t in np.arange(FR(560), FR(1190), 1.7): place(sfx, tick() * 0.25, t, 0.2)   # crickets-ish ticks at night
for t in [0.8, 3.0, 5.4]: place(sfx, tweet(), t, 0.2)
gag(oink(), 0.6, 0.55)                                         # Noodle in the first seconds
gag(ting(), POPS + 0.2, 0.5); place(sfx, stamp(), PURPOSE, 0.5)
place(sfx, hum(2.0) * 0.6, FORTY - 0.3, 0.35); place(sfx, sub(0.6, 45), FORTY, 0.4)
gag(clink(2), RENT, 0.5)
gag(boing(150, 0.5), DROWN, 0.4); place(sfx, whoosh(0.4), FR(303), 0.3)
gag(flip(), TUCKED + 0.2, 0.45); gag(snore(1.1), GRANDMAS, 0.5)
gag(stamp(), POPROSA, 0.5); gag(oink(), NOODLE + 0.1, 0.6); gag(slide(True, 0.5), ICICLE - 0.2, 0.4); gag(bonk(500), ICICLE + 0.3, 0.35)
place(sfx, whoosh(0.7), FR(550), 0.4)                          # mist to night
place(sfx, scratch(), WEIRD, 0.45); gag(ting(), ZERO, 0.55)
gag(sting(), SIX, 0.5); gag(ting(), STILL + 0.2, 0.5)
gag(bonk(300), SNORT, 0.4)
place(sfx, creak(0.8, 120), FROST, 0.5); gag(rattle(1.4) * 0.6, CRACK, 0.5); place(sfx, roar() * 0.25, HUNGRY, 0.35); place(sfx, sub(0.6, 42), HUNGRY, 0.4)
place(sfx, riser(1.0), TRICK - 1.0, 0.45); place(sfx, drop(), TRICK, 0.6); gag(ting(), HEAT, 0.5)
gag(ting(), ZERO2, 0.4); gag(rattle(0.6) * 0.5, FROZEN, 0.4)
place(sfx, whoosh(0.7), FR(1193), 0.4)                         # mist to dawn
gag(chew(1.0), LICKED, 0.5); gag(oink(), LICKED + 0.5, 0.5); gag(stamp(), SOLD, 0.5); gag(clink(3), SOLD + 0.3, 0.4)
for k in range(8): place(sfx, thunk(70 + k * 4, 0.3, 0.8) * 0.7, DROPPED + 0.4 + k * 0.32, 0.45)
gag(stomp(1.0), BOWL, 0.6); place(sfx, sub(0.5, 50), BOWL, 0.4)
gag(boom(1.2), TRUCK, 0.7); place(sfx, crash(0.8) * 0.5, TRUCK, 0.4); place(sfx, sub(0.8, 40), TRUCK, 0.6)
place(sfx, thunk(80, 0.3, 0.9), END - 0.03, 0.7); place(sfx, sub(0.4, 48), END - 0.03, 0.5)
mixdown()
