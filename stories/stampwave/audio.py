# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def coo(f0=420, d=0.45):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * (1 - 0.25 * np.sin(np.pi * t / d)); s = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t))
    return (s * 0.3 * env(n, 0.03, 0.15)).astype(np.float32)
def lick():
    n = int(0.12 * SR); return (lp_fast(noise(0.12), 1800) * 0.4 * env(n, 0.005, 0.08)).astype(np.float32)
def peel():
    n = int(0.35 * SR); t = np.arange(n) / SR; return (hp_fast(noise(0.35), 2500) * 0.3 * (0.5 + 0.5 * np.sin(2 * np.pi * 40 * t)) * env(n, 0.01, 0.1)).astype(np.float32)
bed(0, F(636), 'quirky', 1.0, 124)
bed(F(642), F(1040), 'tension', 0.9, 112)
bed(F(1060), D, 'quirky', 1.0, 124)
# ambience: ticking clock, wind against the windows on a snowy night
for k in range(int(D)): place(sfx, tick() * 0.35, 0.2 + k, 0.12)
place(sfx, lp_fast(noise(D), 500) * 0.25, 0, 0.12)
# hook: lick-slap-lick, letters whoosh into the pile
for k in range(4): place(sfx, lick(), F(6 + k * 28), 0.5); place(sfx, stamp() * 0.6, F(16 + k * 28), 0.35)
gag(coo(), WS(0, 'pigeon'), 0.5); place(sfx, swish(0.3), WS(0, 'letters'), 0.3)
# mail slot clatter, clean stamp ting, peel + catchphrase
for k in range(5): place(sfx, flip(), WS(1, 'arrived') - 0.15 + k * 0.17, 0.35)
gag(ting(), WS(1, 'clean'), 0.4); gag(peel(), WS(1, 'peeled'), 0.6); gag(lick(), WS(1, 'lick'), 0.5); gag(stamp(), WS(1, 'stick'), 0.55)
# rewards
countup(WS(2, 'half'), WS(2, 'half') + 0.6, 0.4); gag(ting(), WS(2, 'gold'), 0.45); gag(boing(200, 0.5), WS(2, 'velvet'), 0.4)
gag(slide(False, 0.4), WS(2, 'hot') - 0.2, 0.4); gag(splash(0.8), WS(2, 'tub') + 0.1, 0.55); place(sfx, sub(0.4, 50), WS(2, 'tub') + 0.1, 0.4)
# Pip wants a letter; becomes the sponge
gag(coo(500, 0.5), WS(3, 'pip'), 0.55); gag(coo(330, 0.6), WS(3, 'sponge'), 0.5); gag(gloop(0.4), WS(3, 'sponge') + 0.1, 0.4)
# the peeling machine drops in, cranks, confetti
gag(thunk(80, 0.4, 0.8), WS(4, 'built') + 0.2, 0.6); place(sfx, sub(0.5, 45), WS(4, 'built') + 0.2, 0.45); place(sfx, rattle(1.6) * 0.5, WS(4, 'machine'), 0.35)
for k in range(12): place(sfx, pop() * 0.5, WS(4, 'flew') + k * 0.08, 0.25)
# post office: four
place(sfx, whoosh(0.5), F(630), 0.3); gag(scratch(), WS(5, 'four') - 0.1, 0.45); gag(bonk(), WS(5, 'four') + 0.9, 0.5)
gag(stamp(), WS(6, 'warning'), 0.5); place(sfx, whoosh(0.4) * 0.7, F(750), 0.3); gag(peel(), WS(6, 'peeled'), 0.55)
gag(boing(240, 0.4), WS(7, 'right'), 0.35)
# snowy night, the trap
place(sfx, whoosh(0.5) * 0.8, F(861), 0.3); gag(bell(1318), WS(8, 'quiet') - 0.2, 0.35); place(sfx, footsteps(1.2, 7), WS(8, 'snowy'), 0.25)
gag(lick(), WS(9, 'lick'), 0.5); gag(ting(), WS(9, 'winked'), 0.4); gag(slide(True, 0.4), WS(9, 'slid'), 0.4)
place(music, np.zeros(1, np.float32), WS(10, 'ka') - 0.25, 0)
gag(thunk(70, 0.5, 1.0), WS(10, 'ka'), 0.8); place(sfx, sub(0.6, 40), WS(10, 'ka'), 0.6); place(sfx, stamp(), WS(10, 'ka'), 0.6)
gag(ting(), WS(10, 'pointed'), 0.4)
place(sfx, riser(1.0), WS(11, 'wavy') - 0.9, 0.4); place(sfx, drop(), WS(11, 'wavy'), 0.5)
for k in range(5): place(sfx, stamp() * 0.6, F(1266 + k * 16), 0.35)
gag(scrape(0.4), WS(11, 'scribbled'), 0.4); gag(bonk(), WS(11, 'never'), 0.4)
gag(sting(), WS(12, 'stamps'), 0.35)
gag(coo(520, 0.5), WS(13, 'pip'), 0.55); place(sfx, whoosh(0.5) * 0.7, WS(13, 'carried'), 0.3)
gag(thunk(80, 0.4, 1.0), F(TM['frames'] - 6), 0.7); place(sfx, stamp(), F(TM['frames'] - 6), 0.6); place(sfx, sub(0.4, 45), F(TM['frames'] - 6), 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
