# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
# Frozen lake: a slow plodding bed for Junie, the duck, Marge's yell, Tony's roar-by, the breathing ice (low groans),
# riser into the x-ray line, the burst (boom + splash), the cookie dunk, and the last splash on Biscuit.
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['dur'] if 'dur' in TM else TM['frames'] / 30
FR = lambda f: f / 30.0
END = FR(TM['frames'] - 1)
DUCK, OVERTOOK, FORTY, TWELVE = WS(0, 'duck'), WS(0, 'overtook'), WS(1, 'forty'), WS(1, 'twelve')
MOVE, DIDNT, TONY, SIXTY, THREE = WS(2, 'move'), WS(2, 'didnt'), WS(3, 'turbo'), WS(3, 'sixty'), WS(3, 'three')
GRANDMA2, BISCUIT, WIND = WS(4, 'grandma'), WS(4, 'biscuit'), WS(4, 'wind')
WEIRD, BREATHE, PUCK, HOPPED, COCOA = WS(5, 'weird'), WS(5, 'breathe'), WS(6, 'puck'), WS(6, 'hopped'), WS(6, 'cocoa')
LOVES, WHAT, HUMP, GROANING = WS(7, 'lake'), WS(8, 'what'), WS(8, 'hump'), WS(8, 'groaning')
FAST, TOO, GROWS = WS(9, 'fast'), WS(9, 'too'), WS(9, 'grows')
BUSIEST, HIT, BURST, FOUNTAIN = WS(10, 'busiest'), WS(10, 'hit'), WS(11, 'burst'), WS(11, 'fountain')
SANK, COOKIE, CRAWLED, DRY, BLASTED, FINALLY = WS(12, 'sank'), WS(12, 'cookie'), WS(13, 'crawled'), WS(13, 'dry'), WS(14, 'blasted'), WS(14, 'finally')
bed(0, WEIRD - 0.1, 'quirky', 0.85, 104)
bed(WEIRD - 0.1, FAST - 0.8, 'tension', 1.0, 112)
bed(FAST - 0.8, BUSIEST - 0.4, 'dark', 0.9, 96)
bed(BUSIEST - 0.4, BURST - 0.55, 'march', 1.1, 136)
bed(BURST - 0.02, D, 'quirky', 1.05, 124)
place(sfx, leaves(D) * 0.3, 0, 0.3)                      # wind over the ice
place(sfx, engine(WEIRD, 34) * 0.35, 0, 0.3)             # Junie's slow diesel
for t in np.arange(0.3, 3.6, 0.42): place(sfx, footsteps(0.3, 3, 1200) * 0.4, t, 0.3)   # duck waddle
gag(quack(), DUCK + 0.05, 0.6); gag(quack(), OVERTOOK + 0.2, 0.5)
gag(stomp(1.0), FORTY, 0.5); place(sfx, sub(0.5, 48), FORTY, 0.4); gag(whoosh(0.5), TWELVE, 0.35)
gag(horn(0.5), MOVE - 0.2, 0.5); gag(bonk(300), DIDNT + 0.1, 0.4)
place(sfx, engine(1.6, 60) * 0.8, TONY - 0.4, 0.55); gag(horn(0.8), SIXTY, 0.6); place(sfx, whoosh(0.9), SIXTY + 0.2, 0.5)
gag(ting(), THREE, 0.5)
gag(bark(), BISCUIT + 0.2, 0.6); gag(slide(False, 0.6), WIND + 0.2, 0.4)
place(sfx, scratch(), WEIRD - 0.15, 0.45)
gag(creak(1.0, 70), BREATHE - 0.1, 0.7); place(sfx, sub(0.9, 40), BREATHE, 0.5)
gag(boing(400, 0.3), HOPPED, 0.5); gag(pop(), HOPPED + 0.25, 0.3)
gag(ting(), COCOA + 0.2, 0.35)
gag(pop(), LOVES, 0.3)
gag(creak(1.4, 55), GROANING - 0.2, 0.8); place(sfx, sub(1.2, 36), GROANING, 0.6); place(sfx, hum(1.5) * 0.6, HUMP, 0.4)
place(sfx, riser(0.9), FAST - 0.9, 0.45); place(sfx, drop(), FAST, 0.6)
gag(boing(120, 0.8), GROWS, 0.4)
place(sfx, whoosh(0.7), BUSIEST - 0.5, 0.4)               # mist wipe to the busiest day
place(sfx, engine(2.2, 70) * 0.9, BUSIEST, 0.55)
gag(crash(1.0), HIT, 0.7); place(sfx, thunk(70, 0.4, 0.9), HIT, 0.7); place(sfx, sub(0.6, 44), HIT, 0.6)
gag(boom(1.6), BURST, 0.8); place(sfx, splash(1.4), BURST + 0.05, 0.7); place(sfx, sub(0.8, 40), BURST, 0.7); place(sfx, rumble(1.5) * 0.6, BURST, 0.5)
gag(gloop(1.2), SANK, 0.6); gag(bloop(160), COOKIE + 0.3, 0.5)
place(sfx, engine(1.8, 34) * 0.4, CRAWLED - 0.3, 0.35); gag(stamp(), DRY, 0.45)
gag(splash(1.0), BLASTED - 0.1, 0.8); place(sfx, sub(0.5, 50), BLASTED - 0.1, 0.5); gag(bark(), FINALLY + 0.2, 0.6)
gag(splash(0.6), END - 0.03, 0.7); place(sfx, thunk(110, 0.25, 0.7), END - 0.03, 0.5)
mixdown()
