# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def rip(d=0.45):
    n = int(d * SR); t = np.arange(n) / SR; return (bp(noise(d), 1800) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 60 * t))) * 0.5 * env(n, 0.005, 0.15)).astype(np.float32)
def hee():
    n = int(0.8 * SR); t = np.arange(n) / SR; f = 500 + 300 * np.sin(2 * np.pi * 7 * t) * (t < 0.4) + (t >= 0.4) * 250; return (np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.12 * env(n, 0.02, 0.2)).astype(np.float32)
bed(0, F(180), 'march', 1.0, 132)
bed(F(186), F(934), 'quirky', 1.0, 124)
bed(F(940), F(1033), 'tension', 0.8, 110)
bed(F(1033), D, 'march', 1.0, 132)
# ambience: creek water, birds, a crackling campfire
place(sfx, water(D) * 0.35, 0, 0.18); 
for k in range(int(D / 3)): place(sfx, tweet(), 1.3 + k * 3.1, 0.12)
place(sfx, lp_fast(noise(D), 1200) * 0.12 * (np.random.default_rng(1).random(int(D * SR)) > 0.995).astype(np.float32), 0, 0.3)
# hook: nuggets bounce, mule gallops
for k in range(14): place(sfx, clink(1) * 0.5, 0.05 + k * 0.13 + (k % 3) * 0.03, 0.25)
place(sfx, footsteps(3.0, 8, 400), 0.1, 0.25); gag(hee(), WS(0, 'mule'), 0.5)
for k in range(6): place(sfx, bloop(300 + k * 40), WS(1, 'rolling') + k * 0.18, 0.3)
gag(splash(0.6), WS(1, 'river'), 0.4)
place(sfx, whoosh(0.5), F(176), 0.3); gag(scrape(0.5), WS(2, 'sew'), 0.35); gag(boing(200, 0.4), WS(2, 'tent'), 0.35)
gag(hee(), WS(3, 'biscuit'), 0.45); gag(chew(0.5, 7), WS(3, 'chomp'), 0.5); gag(rip(), WS(3, 'rip'), 0.65); place(sfx, sub(0.3, 60), WS(3, 'rip'), 0.3)
gag(scrape(0.4), WS(4, 'twice'), 0.35); gag(ting(), WS(4, 'perfect'), 0.45)
gag(thunk(110, 0.3, 0.7), WS(5, 'ten'), 0.5); gag(rip(0.6), WS(5, 'rip'), 0.65); 
for k in range(8): place(sfx, clink(1) * 0.5, WS(5, 'rip') + 0.15 + k * 0.09, 0.3)
gag(stamp(), WS(6, 'patch'), 0.4); gag(ting(), WS(6, 'much'), 0.4)
gag(chew(0.4, 7), WS(7, 'bites'), 0.5); gag(rip(0.3), WS(7, 'off'), 0.5); gag(boing(260, 0.4), WS(7, 'hat'), 0.45)
gag(scratch(), WS(8, 'worse') - 0.1, 0.4); gag(thunk(70, 0.4, 0.9), WS(8, 'potato'), 0.6); place(sfx, sub(0.4, 50), WS(8, 'potato'), 0.4)
gag(rip(0.8), WS(9, 'off'), 0.7); gag(hee(), WS(9, 'off') + 0.5, 0.4); gag(slide(False, 0.5), WS(9, 'shorts'), 0.4)
place(sfx, riser(1.0), WS(10, 'last') - 0.9, 0.4); place(sfx, drop(), WS(10, 'last'), 0.4)
for k in range(4): place(sfx, clink(1), WS(10, 'nails') + k * 0.35, 0.45); place(sfx, thunk(160, 0.12, 0.3), WS(10, 'nails') + k * 0.35, 0.3)
place(sfx, whoosh(0.5) * 0.8, F(928), 0.3); gag(rip(0.3), WS(11, 'tear'), 0.4); gag(ting(), WS(11, 'pins'), 0.45)
place(sfx, whoosh(0.4) * 0.6, F(1027), 0.25)
gag(creak(0.6, 140), WS(12, 'pulls'), 0.45); gag(creak(0.7, 110), WS(12, 'harder'), 0.5); gag(thunk(80, 0.3, 0.8), WS(12, 'sits'), 0.5)
place(music, np.zeros(1, np.float32), WS(12, 'holds') - 0.2, 0); gag(stamp(), WS(12, 'holds'), 0.6); place(sfx, sub(0.4, 45), WS(12, 'holds'), 0.4)
gag(sting(), WS(13, 'jeans'), 0.4); for_ = [place(sfx, ting() * 0.6, WS(13, 'dots') + k * 0.12, 0.3) for k in range(4)]
gag(chew(0.6, 6), WS(14, 'cube'), 0.45); gag(pop(), WS(14, 'spits'), 0.5); gag(slide(True, 0.4), WS(14, 'spits') + 0.1, 0.35)
gag(clink(1), F(TM['frames'] - 6), 0.8); place(sfx, thunk(120, 0.25, 0.6), F(TM['frames'] - 6), 0.5); place(sfx, sub(0.3, 50), F(TM['frames'] - 6), 0.4)
button(D - 0.05, 'march', 0.9)
mixdown()
