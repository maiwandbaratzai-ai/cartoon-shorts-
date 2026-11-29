# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
# Mabel's diner: jaunty piano-bar bed, coin jingles into socks, the pony, the mice, the brass box, the big DING.
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['dur'] if 'dur' in TM else TM['frames'] / 30
FR = lambda f: f / 30.0
SOCKS, BROKE, BACK, CREAM = WS(0, 'socks'), WS(1, 'broke'), WS(2, 'back'), WS(2, 'cream')
GOLD, HAT, PONY = WS(3, 'gold'), WS(3, 'hat'), WS(3, 'pony')
WINK, COFFEE, PIE, CAKE = WS(4, 'winked'), WS(4, 'coffee'), WS(4, 'pie'), WS(4, 'cake')
RICO, KNEES, FRIDAY, CHAIRS, STAND = WS(5, 'rico'), WS(5, 'knees'), WS(6, 'friday'), WS(6, 'chairs'), WS(6, 'standing')
TWO, SAID, HOW = WS(7, 'two'), WS(7, 'said'), WS(8, 'how')
SNOWY, BOX, APPEARED = WS(9, 'snowy'), WS(9, 'box'), WS(9, 'appeared')
PAID, WHISP, NOTHING, POINTED = WS(10, 'paid'), WS(10, 'whispered'), WS(11, 'nothing'), WS(11, 'pointed')
DING, BELL, KITCH, PRICE, POPPED = WS(12, 'ding'), WS(12, 'bell'), WS(12, 'kitchen'), WS(12, 'price'), WS(12, 'popped')
WASHED, MUFF2, DING2 = WS(13, 'washed'), WS(13, 'muffin'), WS(14, 'ding')
# music: jaunty under every second, rising with the chaos; tension into the snowy night; drop-out at the twist
bed(0, FRIDAY - 0.1, 'quirky', 0.85, 118)
bed(FRIDAY - 0.1, HOW - 0.1, 'march', 1.0, 128)            # the scam gets out of hand
bed(HOW - 0.1, DING - 0.6, 'tension', 1.0, 112)        # the brass box, the quiet old man

bed(DING + 0.05, D, 'quirky', 1.05, 124)
# ambience: diner murmur-free room tone (cutlery clinks), the oven, snow wind later
for t in np.arange(0.6, FRIDAY, 2.3): place(sfx, clink(1) * 0.25, t + 0.4 * np.sin(t), 0.18)
place(sfx, hum(D) * 0.15, 0, 0.12)
place(sfx, leaves(D - SNOWY) * 0.25, SNOWY, 0.3)             # wind at the windows
place(sfx, footsteps(3.3, 3.4, 700) * 0.35, 0, 0.3)          # Vinnie's walk
# coins into socks: the clink PEAK lands when the coin reaches the sock (flight 22 f)
for f0 in [-10, 66 - 20]: gag(clink(2), FR(f0 + 22), 0.55)
gag(clink(3), SOCKS + 0.2, 0.5)                                 # "jingling"
place(sfx, meow(), 1.4, 0.35)                                   # Muffin watches the coin
gag(boing(160, 0.6), BROKE, 0.5); gag(bonk(380), BROKE + 0.05, 0.3)
place(sfx, whoosh(0.5), FR(204), 0.35)                          # fly through the kitchen door
place(sfx, thunk(120, 0.2, 0.3), BACK - 0.05, 0.4)              # oven door
gag(meow(), CREAM - 0.1, 0.6)
gag(ting(), GOLD + 0.25, 0.6)                                   # gold tooth sparkle
gag(slide(False, 0.4), HAT - 0.3, 0.45); place(sfx, thunk(200, 0.15, 0.2), HAT, 0.4)
gag(neigh(), PONY + 0.05, 0.7); place(sfx, footsteps(1.2, 6, 400) * 0.6, PONY - 0.3, 0.45)
gag(clink(1), COFFEE + 0.45, 0.5); gag(clink(1), PIE + 0.45, 0.5); gag(clink(3), CAKE + 0.2, 0.6)
place(sfx, swish(), WINK, 0.35)
place(sfx, footsteps(1.6, 4, 600) * 0.5, RICO - 0.3, 0.4); gag(clink(4), KNEES - 0.1, 0.6); gag(boing(240, 0.4), KNEES + 0.1, 0.35)
place(sfx, whoosh(0.6), FR(600), 0.4)                           # mist wipe to Friday
gag(scrape(0.6), CHAIRS - 0.2, 0.5); place(sfx, thunk(90, 0.25, 0.6), CHAIRS + 0.25, 0.4); place(sfx, sub(0.4, 50), CHAIRS + 0.25, 0.4)
gag(chew(1.2), STAND, 0.4)
gag(flip(), WS(7, 'counted'), 0.45); gag(bonk(300), TWO, 0.5)
gag(squeak(), SAID - 0.45, 0.7); gag(squeak(), SAID + 0.3, 0.6); gag(clink(1), SAID + 0.6, 0.3)
place(sfx, scratch(), HOW - 0.1, 0.5)
place(sfx, whoosh(0.7), FR(858), 0.4)                           # mist wipe to the snowy night
place(sfx, riser(0.6), APPEARED - 0.6, 0.35); place(sfx, thunk(70, 0.35, 0.9), APPEARED, 0.7); place(sfx, sub(0.6, 46), APPEARED, 0.6)
gag(clink(1), PAID + 0.15, 0.45)
place(sfx, riser(0.9), DING - 0.9, 0.4)
place(sfx, drop(), DING, 0.6); gag(bell(1320), DING, 1.0, dip=0.6); place(sfx, bell(1980) * 0.5, DING + 0.02, 0.5); place(sfx, thunk(150, 0.2, 0.5), DING + 0.12, 0.5); place(sfx, sub(0.5, 55), DING, 0.4)
gag(clink(3), DING + 0.2, 0.4)
place(sfx, ting(), KITCH, 0.4); gag(pop(), POPPED, 0.6); place(sfx, stamp(), PRICE, 0.3)
gag(splash(0.6) * 0.4, WASHED, 0.4); gag(meow(), MUFF2, 0.5); place(sfx, chew(1.0), MUFF2 + 0.4, 0.3)
gag(bell(1320), DING2 + 0.07, 0.9, dip=0.6); place(sfx, sub(0.5, 55), DING2 + 0.07, 0.4)
gag(bell(1320), FR(TM['frames'] - 1) - 0.02, 0.9, dip=0.6); place(sfx, thunk(150, 0.2, 0.6), FR(TM['frames'] - 1) - 0.02, 0.5)
mixdown()
