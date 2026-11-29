# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['dur'] if 'dur' in TM else TM['frames'] / 30
FUR, LION, FROZE, HUNT, PEACE, DOG = WS(1, 'furious'), WS(1, 'lion'), WS(2, 'froze'), WS(3, 'hunt'), WS(4, 'peace'), WS(4, 'dog')
bed(0, LION - 0.1, 'quirky', 0.9, 116)                     # sunny farm, Olga painting
bed(LION - 0.05, FROZE - 0.2, 'tension', 1.2, 120)         # the lion creeps
bed(FROZE + 0.15, D, 'quirky', 1.0, 122)                   # relief + the dog gag
for k in range(5): place(sfx, swish(0.2) * 0.5, 0.15 + k * 0.42, 0.35)      # brush strokes
place(sfx, leaves(D) * 0.25, 0, 0.35); place(sfx, tweet(), 1.2, 0.25); place(sfx, tweet(), 6.8, 0.2)   # wind in the grass, birds
place(sfx, moo(), 0.9, 0.35)
gag(boing(220, 0.5), WS(0, 'butt'), 0.45)                  # the reveal of where the eyes are
gag(moo() , FUR, 0.6)                                      # Daisy furious
place(sfx, leaves(1.2) * 0.6, LION - 0.3, 0.5); place(sfx, sub(0.5, 50), LION, 0.5)
gag(roar() * 0.5, LION + 0.35, 0.35)                       # low growl
place(sfx, footsteps(1.6, 4, 500) * 0.4, LION + 0.4, 0.35)  # padded steps
place(music, np.zeros(1, np.float32), FROZE - 0.2, 0)      # near-silence before the freeze
gag(scratch(), FROZE, 0.7); place(sfx, stomp(0.7), FROZE, 0.5); place(sfx, sub(0.6, 46), FROZE, 0.6)
place(sfx, riser(0.9), HUNT - 0.95, 0.45); place(sfx, drop(), HUNT, 0.6)   # into the explanation
place(sfx, ting(), WS(3, 'see'), 0.5); place(sfx, stamp(), WS(3, 'see') + 0.1, 0.45)
place(sfx, footsteps(1.0, 9, 700) * 0.5, HUNT + 1.0, 0.4); place(sfx, whoosh(0.6), HUNT + 1.0, 0.4)   # lion bolts
gag(chew(1.4), PEACE - 0.3, 0.4)                           # Daisy munching in peace
gag(bark(), DOG + 0.25, 0.6); place(sfx, slide(True, 0.6), DOG + 0.3, 0.45); place(sfx, footsteps(1.4, 11, 900) * 0.5, DOG + 0.35, 0.4)
mixdown()
