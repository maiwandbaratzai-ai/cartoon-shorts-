# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
def crackle(d):
    out = np.zeros(int(d * SR), np.float32)
    for k in range(int(d * 9)):
        i = int(rng.random() * (len(out) - 800)); b = noise(0.02) * env(int(0.02 * SR), 0.001, 0.015) * (0.3 + rng.random()); out[i:i + len(b)] += b
    return hp_fast(out, 1500)
def crickets(d):
    t = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * 4200 * t) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 14 * t))) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * t)) * 0.04).astype(np.float32)
bed(0, WS(3, 'step'), 'quirky', 0.95, 112)               # sneaky tiptoe heist
bed(WS(3, 'step'), WS(6, 'snaps'), 'march', 1.05, 124)   # the three steps, rising
bed(WS(6, 'snaps') + 0.3, WS(8, 'then'), 'quirky', 1.0, 128)
bed(WS(8, 'then') + 0.55, WS(11, 'so'), 'quirky', 0.8, 108)   # something weird (music drops out at the twist)
bed(WS(11, 'so'), D, 'quirky', 1.0, 120)
place(music, np.zeros(1, np.float32), WS(12, 'click') - 0.2, 0)
place(sfx, crackle(D) * 0.6, 0, 0.4); place(sfx, crickets(D), 0, 1.0); place(sfx, water(D) * 0.15, 0, 0.3)
for k in range(6): place(sfx, footsteps(0.4, 3, 400) * 0.4, 0.2 + k * 0.5, 0.3)   # tiptoe
gag(roar() * 0.35, 1.9, 0.35)                               # Waffles' low grumble
gag(boing(240, 0.5), WS(0, 'mustache'), 0.4)
place(sfx, ting(), WS(1, 'twelve'), 0.4); gag(scratch() * 0.5, WS(1, 'campers'), 0.3); place(sfx, footsteps(1.6, 12, 800) * 0.45, WS(1, 'fled'), 0.4)
place(sfx, flip(), WS(2, 'napkin'), 0.4); gag(squeak(), WS(2, 'piece'), 0.45)
gag(clink(1), WS(3, 'bites'), 0.5); gag(boing(150, 0.7), WS(3, 'bounce'), 0.7); place(sfx, thunk(70, 0.3, 0.8), WS(3, 'bounce') + 0.2, 0.5)
for k in range(8): place(sfx, rattle(0.2) * 0.6, WS(4, 'shakes') + k * 0.22, 0.4)
gag(stamp(), WS(4, 'bolted'), 0.45)
place(sfx, creak(1.4, 160), WS(5, 'pulls'), 0.4); gag(squeak(), WS(5, 'squirrel') + 0.2, 0.4)
gag(snap(), WS(6, 'snaps'), 0.8); place(sfx, sub(0.5, 55), WS(6, 'snaps'), 0.5); place(sfx, whoosh(0.6), WS(6, 'snaps') + 0.05, 0.4)
for k in range(4): place(sfx, splash(0.5) * (0.9 - k * 0.15), WS(6, 'skip') + k * 0.42, 0.45)
gag(gloop(1.0) * 0.6, WS(7, 'gurgles'), 0.4)
gag(scratch(), WS(8, 'then'), 0.6)
place(sfx, footsteps(1.6, 3, 600) * 0.4, WS(8, 'strolls'), 0.3); gag(clink(2), WS(8, 'finger') + 0.1, 0.5); place(sfx, creak(0.5, 260), WS(8, 'finger') + 0.15, 0.35)
place(sfx, riser(1.0), WS(9, 'how') - 1.0, 0.45); place(sfx, drop(), WS(9, 'how'), 0.55)
place(sfx, ting(), WS(9, 'slot'), 0.4); gag(bonk(300), WS(10, 'frying'), 0.45); gag(clink(1), WS(10, 'key'), 0.5)
gag(slide(False, 0.5), WS(11, 'paw'), 0.4); gag(bell(1500), WS(11, 'rocky'), 0.4)
for k in range(5): place(sfx, tick(), WS(12, 'five') + k * 0.1, 0.4)
gag(clink(2), WS(12, 'click'), 0.8); place(sfx, thunk(160, 0.25, 0.6), WS(12, 'click'), 0.5); place(sfx, creak(0.5, 300), WS(12, 'click') + 0.1, 0.35)
place(sfx, chew(2.2), WS(13, 'eats'), 0.4); gag(squeak(), WS(13, 'piece'), 0.4)
gag(roar() * 0.25, WS(14, 'gets'), 0.3); place(sfx, swish(0.4), D - 0.45, 0.3); place(sfx, thunk(200, 0.15, 0.4), D - 0.13, 0.4)
button(D - 0.05, 'quirky', 0.9)
mixdown()
