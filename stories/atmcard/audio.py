# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def beep(f0=1400, d=0.09):
    n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f0 * t) * 0.3 * env(n, 0.003, 0.03)).astype(np.float32)
def knock():
    return (bonk(300) * 0.8).astype(np.float32)
# music: jaunty sneaky night -> quirky day -> tension rainy night -> quirky button
bed(0, F(204), 'quirky', 0.9, 120)
bed(F(204), F(306), 'tension', 0.7, 120)
bed(F(306), F(772), 'quirky', 1.0, 126)
bed(F(772), F(1113), 'tension', 0.9, 112)
bed(F(1148), D, 'quirky', 1.0, 124)
# ambience: night street hum (0-4 s, 6.8-10.2 s), birds by day, rain at the end
place(sfx, lp_fast(noise(F(122)), 400) * 0.18, 0, 0.3); place(sfx, lp_fast(noise(F(102)), 400) * 0.18, F(204), 0.3)
for t in (F(330), F(460), F(560), F(690)): place(sfx, tweet(), t, 0.2)
place(sfx, water(D - F(772)) * 0.5, F(772), 0.35)
# hook: cards clink out of the slot into the pail, the machine beeps, monkey chatters
for k in range(12): place(sfx, clink(1) * 0.5, F(4 + k * 9.5), 0.3)
place(sfx, beep(), F(8), 0.3); place(sfx, beep(1100), F(14), 0.25)
gag(monkey(), WS(0, 'monkey'), 0.5); gag(ting(), WS(0, 'forty'), 0.4)
# breakfast: knock knock, the door, $20
place(sfx, whoosh(0.5) * 0.7, F(116), 0.3)
gag(knock(), WS(1, 'breakfast') - 0.25, 0.6); place(sfx, knock(), WS(1, 'breakfast') - 0.05, 0.5)
gag(boing(240, 0.4), WS(1, 'sold'), 0.4); countup(WS(1, 'twenty') - 0.1, WS(1, 'twenty') + 0.5, 0.4); gag(bell(1318), WS(1, 'each'), 0.35)
# flashback: grab + run, the card left blinking
gag(swish(0.3), WS(2, 'grabbed'), 0.45); place(sfx, footsteps(1.4, 10, 800) * 0.5, WS(2, 'ran'), 0.4); gag(slide(False, 0.5), WS(2, 'ran') + 0.2, 0.35)
for k in range(4): place(sfx, beep(1600, 0.06), F(252 + k * 9), 0.25)
place(sfx, swish(0.3), F(288), 0.35)
# "Lost something?" — rewards
place(sfx, whoosh(0.5) * 0.7, F(300), 0.3); gag(boing(300, 0.4), WS(3, 'grinned'), 0.4)
gag(engine(1.2) * 0.7, WS(3, 'motorboat') - 0.5, 0.5); place(sfx, thunk(70, 0.4, 0.8), WS(3, 'motorboat') + 0.15, 0.5); place(sfx, sub(0.4, 48), WS(3, 'motorboat') + 0.15, 0.45)
gag(ting() , WS(3, 'chandelier'), 0.45); place(sfx, bell(1760), WS(3, 'chandelier') + 0.15, 0.3); place(sfx, bell(2093), WS(3, 'chandelier') + 0.3, 0.25)
gag(monkey(), WS(3, 'monkey'), 0.45)
# Peanut wants a banana: button mashing, error buzz
for k in range(8): place(sfx, beep(900 + 120 * (k % 3), 0.05), F(440 + k * 5), 0.3)
gag(horn(0.35) * 0.6, WS(4, 'machine') + 0.15, 0.5); gag(monkey(), WS(4, 'machine') + 0.6, 0.35)
# the Lost Card Office slides in, velvet rope
gag(slide(True, 0.5), WS(5, 'opened') - 0.2, 0.4); place(sfx, thunk(90, 0.3, 0.8), WS(5, 'opened') + 0.3, 0.45)
gag(bell(988), WS(5, 'office'), 0.35); gag(boing(180, 0.5), WS(5, 'velvet'), 0.4)
# 212 + the wind
gag(stamp(), WS(6, '212'), 0.55); countup(WS(6, '212') - 0.3, WS(6, '212') + 0.4, 0.35)
gag(leaves(1.2) * 0.8, WS(6, 'wind') - 0.2, 0.5); gag(whoosh(0.8), WS(6, 'wind') - 0.1, 0.4)
gag(ting(), WS(7, 'right'), 0.3)
# rainy night: the trap
place(sfx, whoosh(0.5) * 0.7, F(766), 0.3); place(sfx, footsteps(2.2, 4, 600) * 0.4, WS(8, 'lady') - 0.6, 0.3)
gag(beep(), WS(8, 'used'), 0.4); gag(boing(160, 0.4), WS(9, 'crouched'), 0.35)
place(music, np.zeros(1, np.float32), WS(10, 'but') - 0.2, 0)
gag(scratch(), WS(10, 'but') - 0.05, 0.5)
gag(beep(1800, 0.12), WS(10, 'pushed'), 0.5); place(sfx, slide(True, 0.25), WS(10, 'out') - 0.1, 0.4)
gag(thunk(60, 0.5, 1.0), WS(10, 'first'), 0.75); place(sfx, sub(0.6, 42), WS(10, 'first'), 0.6)
gag(beep(1200, 0.2), WS(10, 'waited'), 0.35)
gag(swish(0.25), WS(11, 'card'), 0.35); gag(countup(WS(11, 'cash') - 0.1, WS(11, 'cash') + 0.3, 0.3) or np.zeros(1, np.float32), WS(11, 'cash'), 0.1)
gag(ting(), WS(11, 'pointed'), 0.45)
place(sfx, riser(1.0), WS(12, 'no') - 0.95, 0.45); place(sfx, drop(), WS(12, 'no'), 0.6); gag(stamp(), WS(12, 'cash'), 0.45)
gag(sting(), WS(13, 'machines'), 0.35); place(sfx, swish(0.3), F(1196), 0.3)
gag(monkey(), WS(14, 'peanut'), 0.5); gag(chew(1.0), WS(14, 'bananas'), 0.4)
# the peel: slide whistle, the fall on the last frame
place(sfx, slide(True, 0.5), F(TM['frames'] - 22), 0.45)
gag(bonk(), F(TM['frames'] - 8), 0.7); place(sfx, thunk(70, 0.4, 1.0), F(TM['frames'] - 8), 0.6); place(sfx, sub(0.4, 45), F(TM['frames'] - 8), 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
