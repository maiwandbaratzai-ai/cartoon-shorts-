# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
# Moonlight fair: carousel-waltz quirky bed, ticket swishes, nickel clinks, the monkey, Gilda's reel, the groaning wheel,
# the foggy night (tension), the silent point, the glowing reveal and the stamp THUNK; ends on the wheel's last hit.
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['dur'] if 'dur' in TM else TM['frames'] / 30
FR = lambda f: f / 30.0
NICKEL, NOTHING, FACES = WS(1, 'nickel'), WS(1, 'nothing'), WS(2, 'faces')
GOLD, HAT, FUDGE, STATUE = WS(3, 'gold'), WS(3, 'hat'), WS(3, 'fudge'), WS(3, 'statue')
ROUND1, BANJO, RIDE1 = WS(4, 'round'), WS(4, 'banjo'), WS(4, 'ride')
CAST, ROD = WS(5, 'cast'), WS(5, 'fishing')
SATURDAY, FORTY, GROANED = WS(6, 'saturday'), WS(6, 'forty'), WS(6, 'groaned')
COUNTED, SOLD, INSIDE, ROUND2 = WS(7, 'counted'), WS(7, 'sold'), WS(7, 'inside'), WS(7, 'round')
HOW = WS(8, 'how'); FOGGY, INK = WS(9, 'foggy'), WS(9, 'ink')
OFFERED, LADY = WS(10, 'offered'), WS(10, 'lady')
NOTH2, POINTED, GLOWED = WS(11, 'nothing'), WS(11, 'pointed'), WS(11, 'glowed')
NICKELS, BARE = WS(12, 'nickels'), WS(12, 'bare')
STAMPING = WS(13, 'stamping'); GOT, ROUND3 = WS(14, 'got'), WS(14, 'round')
END = FR(TM['frames'] - 1)
# music: jaunty fair bed rising with the chaos -> tension on the foggy night -> drop-out at the point -> bright finish
bed(0, SATURDAY - 0.2, 'quirky', 0.9, 120)
bed(SATURDAY - 0.2, HOW - 0.1, 'march', 1.05, 132)
bed(HOW - 0.1, GLOWED - 0.55, 'tension', 1.0, 110)
bed(GLOWED - 0.02, D, 'quirky', 1.05, 126)
# ambience: fair murmur stand-in (distant crowd-free hum), wind in the grass, crickets
place(sfx, hum(D) * 0.12, 0, 0.12); place(sfx, leaves(D) * 0.18, 0, 0.25)
for t in np.arange(0.5, D, 1.7): place(sfx, tick() * 0.25, t, 0.12)
# the ticket loop: a swish each time the ticket passes the bars, a clink each time a nickel lands with Rocco
for k in range(10):
    t0 = FR(k * 60)
    if t0 > SATURDAY - 0.3: break
    place(sfx, swish(0.2), t0 + FR(6), 0.3)
    gag(clink(1), t0 + FR(15), 0.4)
    place(sfx, whoosh(0.35) * 0.4, t0 + FR(50), 0.2)
place(sfx, monkey(), 0.4, 0.4)
gag(bell(1500), NICKEL + 0.1, 0.45); gag(bonk(300), NOTHING + 0.15, 0.4)
gag(stamp(), FACES, 0.45)
gag(ting(), GOLD + 0.2, 0.6); gag(boing(300, 0.4), HAT, 0.5); gag(slide(False, 0.5), FUDGE, 0.45); place(sfx, thunk(110, 0.2, 0.5), STATUE + 0.05, 0.45)
gag(pop(), ROUND1, 0.4); gag(monkey(), BANJO + 0.1, 0.6); gag(slide(True, 0.7), RIDE1 - 0.3, 0.4)
gag(scratch() * 0.5, CAST - 0.35, 0.3); gag(whoosh(0.6), CAST, 0.5); place(sfx, rattle(0.8) * 0.5, CAST + 0.1, 0.4)   # reel spinning
place(sfx, whoosh(0.7), SATURDAY - 0.35, 0.4)                 # mist wipe to Saturday
gag(creak(1.2, 90), GROANED - 0.15, 0.8); place(sfx, sub(0.8, 44), GROANED, 0.6); place(sfx, stomp(0.8), GROANED, 0.5)
gag(boing(140, 0.5), FORTY, 0.35)
gag(flip(), COUNTED, 0.45); gag(stamp(), SOLD, 0.4); countup(INSIDE, INSIDE + 0.6, 0.5)
gag(bonk(380), ROUND2 + 0.3, 0.45)
place(sfx, scratch(), HOW - 0.1, 0.5)
place(sfx, rumble(1.5) * 0.4, FOGGY - 0.3, 0.35)              # foggy night
gag(thunk(160, 0.15, 0.4), INK + 0.1, 0.5)
gag(monkey() , OFFERED + 0.1, 0.5)
place(music, np.zeros(1, np.float32), POINTED - 0.2, 0)       # near-silence before the point
place(sfx, riser(0.8), GLOWED - 0.8, 0.4); place(sfx, drop(), GLOWED, 0.6); gag(sting(), GLOWED, 0.7); place(sfx, sub(0.6, 50), GLOWED, 0.5)
gag(clink(4), NICKELS, 0.45); gag(bonk(260), BARE, 0.6); place(sfx, thunk(80, 0.3, 0.8), BARE, 0.5)
gag(stamp(), STAMPING, 0.8); place(sfx, thunk(120, 0.2, 0.7), STAMPING, 0.6); place(sfx, sub(0.4, 55), STAMPING, 0.5)
gag(monkey(), GOT, 0.6); place(sfx, whoosh(0.5) * 0.6, ROUND3, 0.35)
place(sfx, thunk(100, 0.25, 0.8), END - 0.02, 0.6); place(sfx, sub(0.5, 50), END - 0.02, 0.5); gag(ting(), END - 0.05, 0.5)
mixdown()
