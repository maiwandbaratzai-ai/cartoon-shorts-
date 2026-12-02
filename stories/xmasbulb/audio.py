# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def zap():   # bulb pop: glassy tick + electric crackle
    b = hp_fast(noise(0.05), 2500) * env(int(0.05 * SR), 0.001, 0.04); c = hp_fast(noise(0.25), 4000) * env(int(0.25 * SR), 0.002, 0.2) * 0.4
    out = np.zeros(int(0.3 * SR), np.float32); out[:len(b)] += b * 1.3; out[:len(c)] += c; return out
def powerdown():  # whole house going dark: falling hum
    n = int(0.7 * SR); t = np.arange(n) / SR; fr = 220 * np.exp(-t * 3); s = np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.005, 0.6) * 0.5; return s.astype(np.float32)
bed(0, F(186), 'quirky', 0.95, 120)
bed(F(186), F(440), 'quirky', 0.9, 112)
bed(F(440), F(782), 'march', 1.0, 124)
bed(F(782), F(850), 'tension', 1.15, 128)
bed(F(866), F(1030), 'quirky', 0.75, 110)
bed(F(1030), D, 'march', 1.1, 128)
# ambience: winter night wind, a far dog
place(sfx, lp_fast(noise(D), 500) * 0.05, 0, 1.0)
gag(bark() * 0.3, 2.6, 0.2)
# hook: the bite, the pop, the whole house dying
gag(squeak(), F(20), 0.5); gag(chew(0.4), F(26), 0.5); place(sfx, zap(), F(32), 0.7)
place(sfx, powerdown(), F(56), 0.8); place(sfx, thunk(70, 0.4), F(56), 0.6); place(sfx, sub(0.5, 48), F(56), 0.6)
place(music, np.zeros(1, np.float32), F(56), 0)
place(sfx, footsteps(2.0, 4, 700) * 0.4, F(96), 0.35); gag(bell(1320), WS(1, 'golden'), 0.4); place(sfx, ting(), WS(1, 'reindeer') + 0.2, 0.4)
place(sfx, swish(), F(176), 0.45); place(sfx, whoosh(0.6), F(184), 0.4)
# step 1: giant bulb
place(sfx, creak(0.5, 200), WS(2, 'hang'), 0.35); gag(boing(240, 0.4), WS(2, 'giant'), 0.4); place(sfx, hum(1.8) * 0.2, WS(2, 'bulb'), 0.3)
gag(squeak(), WS(3, 'thinks'), 0.5); gag(slide(True, 0.4), WS(3, 'cheese') - 0.2, 0.45); place(sfx, snap(), F(300), 0.5)
place(sfx, thunk(90, 0.3), F(306), 0.65); place(sfx, sub(0.4, 55), F(306), 0.5)
place(sfx, rumble(1.2) * 0.5, WS(3, 'rolls'), 0.4); gag(bonk(300), F(345), 0.6)
# step 2: four hundred on one wire
for k in range(10): place(sfx, clink(1) * 0.3, F(352) + k * 0.2, 0.25)
gag(bell(1760), WS(4, 'perfect'), 0.45)
gag(chew(0.3), WS(5, 'bites'), 0.5); place(sfx, zap(), WS(5, 'pop'), 0.8); place(sfx, powerdown(), F(480), 0.8); place(sfx, thunk(70, 0.35), F(480), 0.55)
place(sfx, scratch(), WS(5, 'die') - 0.1, 0.35)
# conga
for k in range(6): place(sfx, ting() * 0.35, WS(6, 'runs') + k * 0.25, 0.25)
gag(bonk(380), WS(6, 'falls'), 0.5); place(sfx, powerdown(), WS(6, 'stop'), 0.7); place(sfx, stomp(0.7), WS(6, 'stop'), 0.4)
# step 3: wire for every bulb
place(sfx, slide(False, 0.7), WS(7, 'give'), 0.35); place(sfx, rattle(1.0) * 0.3, WS(7, 'own'), 0.3); gag(bell(1760), WS(7, 'perfect'), 0.45)
gag(boing(150, 0.5), WS(8, 'spaghetti'), 0.5); gag(slide(False, 0.4), WS(8, 'stuck'), 0.45)
# worse: five cousins
gag(scratch(), WS(9, 'then'), 0.5)
for k in range(5): place(sfx, squeak() * 0.6, WS(9, 'five') + k * 0.16, 0.35)
# explanation: riser into the mist, drop on the bridge
place(sfx, whoosh(0.6), F(848), 0.45); place(sfx, riser(1.0), WS(10, 'hide') - 1.0, 0.45); place(sfx, drop(), WS(10, 'bridge'), 0.55)
place(music, np.zeros(1, np.float32), WS(10, 'bridge'), 0)
place(sfx, snap(), WS(11, 'breaks'), 0.6); place(sfx, zap(), WS(11, 'breaks'), 0.5); gag(boing(320, 0.35), WS(11, 'hops'), 0.5); gag(ting(), WS(11, 'dancing'), 0.4)
# six mice bite: pop pop pop, still glowing
gag(chew(0.5), WS(12, 'bite'), 0.5)
for k in range(3): place(sfx, zap(), WS(12, 'pop') + k * 0.37 if k else WS(12, 'pop'), 0.8)
gag(bell(1320), WS(12, 'still'), 0.5)
# winner
place(sfx, crowd(1.4, 'cheer') * 0, F(1116), 0); gag(stamp(), WS(13, 'win'), 0.6); place(sfx, sub(0.4, 55), WS(13, 'reindeer'), 0.5); gag(bell(2093), WS(13, 'reindeer'), 0.45)
# Nutmeg's glowing cheese, chomp on the last frame
place(sfx, footsteps(1.2, 7, 1200) * 0.3, F(1212), 0.3); gag(squeak(), WS(14, 'cheese'), 0.5); gag(slide(True, 0.4), WS(14, 'shiny'), 0.45)
place(sfx, chew(0.25), F(TM['frames'] - 4) - 0.02, 0.8); place(sfx, thunk(150, 0.2, 0.5), F(TM['frames'] - 4), 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
