# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def saw(d=1.0, rate=5.0):
    n = int(d * SR); t = np.arange(n) / SR; return (bp(noise(d), 2500) * (0.5 + 0.5 * np.abs(np.sin(np.pi * rate * t))) * 0.35 * env(n, 0.02, 0.05)).astype(np.float32)
def alarm(d=1.5):
    n = int(d * SR); t = np.arange(n) / SR; f = np.where((t * 4) % 1 < 0.5, 900, 700); return (np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.12 * env(n, 0.01, 0.1)).astype(np.float32)
bed(0, F(494), 'quirky', 1.0, 118)
bed(F(500), F(1000), 'tension', 0.95, 120)
bed(F(1005), F(1210), 'quirky', 0.75, 104)
bed(F(1217), D, 'quirky', 1.0, 122)
# ambience: shaft hum, a creaking cable, a faraway ding
place(sfx, hum(D) * 0.06, 0, 0.3); place(sfx, creak(1.2, 90), 0.4, 0.2); place(sfx, bell(1047) * 0.5, 2.5, 0.12)
place(sfx, saw(F(494) - 0.1, 4.5), 0, 0.3)
gag(clink(1), WS(1, 'safe'), 0.4); gag(thunk(80, 0.3, 0.8), WS(1, 'nine'), 0.5); gag(ting(), WS(1, 'diamonds'), 0.45)
gag(flip(), WS(2, 'plan'), 0.4); gag(bonk(), WS(2, 'witnesses'), 0.35); gag(slide(False, 0.6), WS(2, 'gravity'), 0.4)
gag(bark(), WS(3, 'noodle'), 0.6)
for k in range(3): place(sfx, ting() * 0.5, WS(3, 'any') + k * 0.13, 0.3)
gag(snap(), WS(4, 'snap'), 0.8); place(sfx, sub(0.5, 50), WS(4, 'snap'), 0.5); gag(whoosh(0.8), WS(4, 'shot'), 0.5); gag(slide(True, 0.7), WS(4, 'snake'), 0.4)
place(music, np.zeros(1, np.float32), WS(5, 'dropped') - 0.2, 0)
gag(slide(False, 1.6), WS(5, 'dropped'), 0.6); place(sfx, rumble(3.0) * 0.6, WS(5, 'dropped'), 0.4); gag(boing(300, 0.3), WS(5, 'waved'), 0.3)
gag(screech(0.9), WS(6, 'bit') - 0.05, 0.8); gag(thunk(60, 0.6, 1.0), WS(6, 'bit'), 0.7); place(sfx, sub(0.8, 38), WS(6, 'bit'), 0.6)
gag(stomp(1.0), WS(7, 'jumped'), 0.6); gag(stomp(1.2), WS(7, 'stomped'), 0.6)
for k in range(3): place(sfx, clink(1), WS(7, 'hammer') + k * 0.15, 0.4)
gag(scratch(), WS(7, 'nothing'), 0.35)
for k in range(4): place(sfx, boing(160 + k * 20, 0.35), WS(8, 'bounced') + k * 0.28, 0.4)
gag(scratch(), WS(8, 'still'), 0.35); gag(sting(), WS(9, 'grudge'), 0.4)
place(sfx, whoosh(0.5) * 0.8, F(993), 0.3); place(sfx, riser(1.0), WS(10, 'turns') - 0.8, 0.4); place(sfx, drop(), WS(10, 'turns'), 0.45)
gag(clink(1), WS(10, 'jaws'), 0.5); gag(thunk(90, 0.3, 0.8), WS(10, 'bite'), 0.6); gag(snap(), WS(11, 'locks'), 0.6)
place(sfx, whoosh(0.5) * 0.7, F(1205), 0.3); gag(bonk(), WS(12, 'laughed'), 0.35)
gag(bark(), WS(13, 'pressed'), 0.55); place(sfx, alarm(D - WS(13, 'alarm')), WS(13, 'alarm'), 0.4)
gag(bell(880), WS(14, 'police'), 0.4); gag(slide(True, 0.4), WS(14, 'stairs'), 0.35)
gag(stamp(), F(TM['frames'] - 6), 0.6); place(sfx, sub(0.3, 50), F(TM['frames'] - 6), 0.4)
button(D - 0.05, 'quirky', 0.9)
mixdown()
