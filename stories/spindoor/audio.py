# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
# Vance Tower: a swanky lobby bed, wind howling, the door straining, a freight-train roar, flying papers, the elevator
# whistle, riser into the chimney x-ray, the door bolted back and the pigeon landing on the last frame.
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['dur'] if 'dur' in TM else TM['frames'] / 30
FR = lambda f: f / 30.0
END = FR(TM['frames'] - 1)
REMOVED, HURR, SIXTY, DOORS, BOLTED = WS(0, 'removed'), WS(0, 'hurricane'), WS(1, 'sixty'), WS(2, 'doors'), WS(2, 'bolted')
COCO, WARM, WOULDNT, PULLED, FEET = WS(3, 'coco'), WS(3, 'warm'), WS(4, 'wouldnt'), WS(4, 'pulled'), WS(4, 'feet')
PIZZA, YANKED, WIND, FREIGHT = WS(5, 'pizza'), WS(5, 'yanked'), WS(5, 'wind'), WS(5, 'freight')
PAPERS, WIG, TREE, WALKED = WS(6, 'papers'), WS(6, 'wig'), WS(6, 'christmas'), WS(6, 'walked')
YELLED, SLIDING, MEMOS, WHISTLING = WS(7, 'yelled'), WS(7, 'sliding'), WS(7, 'memos'), WS(8, 'whistling')
WHY, WINTER, CHIMNEY, RUSHES, SUCKS, STRAW = WS(9, 'why'), WS(10, 'winter'), WS(10, 'chimney'), WS(11, 'rushes'), WS(11, 'sucks'), WS(11, 'straw')
NEVER, NOWHERE, ALSO, BOLTING, FINALLY, RODE, HEAD = WS(12, 'never'), WS(12, 'nowhere'), WS(13, 'also'), WS(13, 'bolting'), WS(14, 'finally'), WS(14, 'rode'), WS(14, 'head')
EXT0 = WHY - 0.6
bed(0, YANKED - 0.1, 'quirky', 0.85, 116)
bed(YANKED - 0.1, WHY - 0.2, 'march', 1.1, 136)
bed(WHY - 0.2, WINTER - 0.55, 'tension', 0.9, 110)
bed(WINTER + 0.0, D, 'quirky', 1.0, 120)
place(sfx, leaves(1.9) * 0.9, 0, 0.5); place(sfx, rumble(1.9) * 0.5, 0, 0.4)        # flash-forward hurricane
place(sfx, rattle(1.0) * 0.4, REMOVED + 0.3, 0.35)                                   # the drum wheeled away
place(sfx, leaves(D) * 0.15, 0, 0.2)                                                 # wind outside
gag(whoosh(0.6), SIXTY - 0.2, 0.35)
gag(pop(), DOORS, 0.35); gag(stamp(), BOLTED, 0.5); place(sfx, thunk(120, 0.2, 0.6), BOLTED + 0.2, 0.5); place(sfx, sub(0.4, 55), BOLTED + 0.2, 0.4)
gag(tweet(), COCO + 0.1, 0.5); gag(tweet(), WARM, 0.4)
gag(creak(1.4, 120), PULLED, 0.6); gag(boing(200, 0.6), FEET, 0.5)
gag(bonk(380), PIZZA + 0.2, 0.3); gag(creak(0.5, 160), YANKED + 0.1, 0.5)
place(sfx, roar(), WIND, 0.6); place(sfx, leaves(4.0) * 1.0, WIND, 0.55); place(sfx, rumble(3.0) * 0.7, WIND, 0.5); gag(horn(0.8), FREIGHT + 0.1, 0.5); place(sfx, sub(0.8, 40), FREIGHT, 0.6)
gag(flip(), PAPERS, 0.5); gag(flip(), PAPERS + 0.3, 0.4); gag(whoosh(0.5), WIG, 0.5); gag(boing(150, 0.6), WALKED, 0.45)
gag(slide(False, 1.0), SLIDING, 0.55); place(sfx, scrape(1.0) * 0.6, SLIDING, 0.35); place(sfx, thunk(80, 0.3, 0.7), MEMOS + 0.8, 0.5)
gag(_tone(1200, 1.2, vib=0.03, vibf=5) * 0.25 if '_tone' in globals() else ting(), WHISTLING, 0.5)
place(sfx, scratch(), WHY - 0.1, 0.45); place(sfx, whoosh(0.7), EXT0, 0.4)
place(sfx, riser(0.9), WINTER - 0.9, 0.45); place(sfx, drop(), WINTER, 0.6)
gag(ting(), CHIMNEY, 0.45); place(sfx, hum(2.0) * 0.6, RUSHES, 0.4); gag(gulp(), STRAW, 0.6)
gag(stamp(), NEVER, 0.45); place(sfx, whoosh(0.5), NEVER - 0.6, 0.3)
for k in range(3): place(sfx, thunk(160, 0.12, 0.4), BOLTING + k * 0.25, 0.45)
gag(clink(2), BOLTING + 0.1, 0.4)
place(sfx, rattle(1.2) * 0.4, FINALLY - 0.2, 0.3); gag(tweet(), RODE, 0.5)
gag(bonk(300), END - 0.03, 0.7); place(sfx, sub(0.4, 55), END - 0.03, 0.5); gag(tweet(), END - 0.3, 0.4)
mixdown()
