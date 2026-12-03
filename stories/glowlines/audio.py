# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def sparkle(d=0.8):
    n = int(d * SR); out = np.zeros(n, np.float32)
    for k in range(10):
        t0 = int((k / 10) * (n - 3000)); f0 = 2500 + (k * 731) % 2200; m = np.arange(2000) / SR; out[t0:t0 + 2000] += (np.sin(2 * np.pi * f0 * m) * np.exp(-m * 60) * 0.25).astype(np.float32)
    return out
def trickle(d):
    n = int(d * SR); x = hp_fast(noise(d), 3500) * 0.2; t = np.arange(n) / SR; return (x * (0.5 + 0.5 * (np.sin(2 * np.pi * 9 * t) > 0.6)) * env(n, 0.05, 0.3)).astype(np.float32)
bed(0, F(600), 'quirky', 1.0, 124)
bed(F(606), F(955), 'march', 1.05, 132)
bed(F(955), F(1279), 'tension', 0.95, 116)
bed(F(1285), D, 'quirky', 1.0, 122)
# ambience: night crickets/wind, owls
place(sfx, lp_fast(noise(D), 500) * 0.08, 0, 0.5)
for k in range(30): place(sfx, tick() * 0.12, 0.3 + k * 2.1, 0.1)
place(sfx, footsteps(3.2, 7, 700) * 0.4, 0, 0.4); gag(sparkle(0.8), WS(0, 'diamonds'), 0.5); countup(WS(0, 'forty'), WS(0, 'forty') + 0.5)
gag(monkey(), WS(1, 'bongo'), 0.55); gag(ting(), WS(1, 'ring'), 0.45)
place(sfx, whoosh(0.6), F(183), 0.4); place(sfx, engine(3.5, 40) * 0.4, F(189), 0.35); place(sfx, sparkle(2.0) * 0.8, WS(2, 'sprinkled'), 0.4)
place(sfx, whoosh(0.5), F(296), 0.35); gag(boing(300, 0.4), WS(3, 'littering'), 0.5); gag(bell(1046), WS(3, 'plan'), 0.35)
gag(snap(), WS(4, 'twitch') + 0.3, 0.5); place(sfx, scrape(0.5), WS(4, 'twitch') + 0.4, 0.4); gag(thunk(140, 0.2, 0.4), WS(4, 'carla') + 0.4, 0.45); gag(chew(1.0), WS(4, 'bongo') + 0.3, 0.55)
place(sfx, whoosh(0.6), F(465), 0.4); place(sfx, engine(3.5, 38) * 0.4, F(471), 0.35); gag(slide(False, 0.5), WS(5, 'plain'), 0.4)
place(sfx, whoosh(0.7), F(600), 0.4); place(sfx, engine(F(1124 - 606), 34) * 0.4, F(606), 0.3); gag(scratch(), WS(6, 'nobody'), 0.35)
gag(tick(), WS(7, 'nine'), 0.6)
place(sfx, crash(0.6), WS(8, 'mailbox'), 0.55); place(sfx, sub(0.3, 50), WS(8, 'mailbox'), 0.4); place(sfx, leaves(1.0), WS(8, 'cornfield'), 0.6); gag(bonk(300), WS(8, 'cornfield') + 0.2, 0.4)
place(sfx, splat(), WS(8, 'cake'), 0.7); place(sfx, sub(0.3, 50), WS(8, 'cake'), 0.4)
gag(flip(), WS(9, 'switched'), 0.45); gag(slide(False, 0.5), WS(9, 'invisible'), 0.45)
place(music, np.zeros(1, np.float32), WS(10, 'meanwhile') - 0.15, 0); gag(pop(), WS(10, 'hole'), 0.5)
place(sfx, trickle(3.5), WS(11, 'trickled') - 0.3, 0.5)
gag(flip(), WS(12, 'headlights'), 0.45); place(sfx, hum(1.5) * 0.4, WS(12, 'headlights'), 0.3)
place(sfx, riser(1.0), WS(13, 'glowing') - 1.0, 0.45); place(sfx, sparkle(1.6), WS(13, 'glowing'), 0.6); gag(stamp(), WS(13, 'hideout'), 0.55); place(sfx, sub(0.4, 46), WS(13, 'hideout'), 0.5)
place(music, np.zeros(1, np.float32), WS(14, 'heres') - 0.2, 0); gag(ting(), WS(14, 'glass'), 0.5)
place(sfx, riser(0.8), WS(15, 'goes') - 0.8, 0.35); place(sfx, drop(), WS(15, 'goes'), 0.45); gag(boing(500, 0.3), WS(15, 'bounces'), 0.45); gag(bell(1568), WS(15, 'driver'), 0.4)
gag(meow(), WS(16, 'cats'), 0.55)
gag(sparkle(0.8), WS(17, 'glow'), 0.5)
place(sfx, whoosh(0.5), F(1598), 0.35); gag(slide(False, 0.6), WS(18, 'sighed'), 0.45); place(sfx, horn(0.2) * 0.5, WS(18, 'dots'), 0.3)
gag(monkey(), WS(19, 'got'), 0.55); gag(ting(), WS(19, 'bead'), 0.5); gag(monkey(), WS(19, 'happier'), 0.5)
place(sfx, sparkle(0.4), F(TM['frames'] - 8), 0.5); place(sfx, thunk(160, 0.2, 0.4), F(TM['frames'] - 8), 0.4)
button(D - 0.05, 'quirky', 0.9)
mixdown()
