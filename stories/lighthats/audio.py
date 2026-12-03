# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def beep(f0=1200, d=0.08):
    n = int(d * SR); t = np.arange(n) / SR; return (np.sign(np.sin(2 * np.pi * f0 * t)) * 0.25 * env(n, 0.002, 0.02)).astype(np.float32)
def coo():
    n = int(0.5 * SR); t = np.arange(n) / SR; f = 420 + 60 * np.sin(2 * np.pi * 3 * t); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.35 * env(n, 0.05, 0.25)).astype(np.float32)
def tuba(d=0.6, f0=70):
    n = int(d * SR); t = np.arange(n) / SR; x = sum(np.sin(2 * np.pi * f0 * k * t) / k for k in range(1, 6)); return (x * 0.3 * env(n, 0.03, 0.2)).astype(np.float32)
bed(0, F(571), 'quirky', 1.0, 126)
bed(F(571), F(958), 'tension', 0.95, 118)
bed(F(964), D, 'quirky', 1.0, 122)
# ambience: town street hum, birds, distant traffic
place(sfx, hum(D) * 0.06, 0, 0.3); place(sfx, lp_fast(noise(D), 500) * 0.07, 0, 0.5)
for k in range(9): place(sfx, tweet() * 0.15, 0.4 + k * 2.1, 0.12)
gag(scrape(0.5), WS(0, 'took'), 0.5); gag(coo(), WS(0, 'took') + 0.3, 0.55); gag(pop(), WS(0, 'wore'), 0.45); gag(beep(1500), WS(0, 'one'), 0.4)
gag(tick(), WS(1, 'ten'), 0.5); gag(tick(), WS(1, 'eleven'), 0.5)
gag(flip(), WS(2, 'card'), 0.45); gag(bell(1568), WS(2, 'shinier'), 0.35)
for k in range(3): place(sfx, beep(1300 + k * 200), WS(3, 'shiny') + k * 0.1, 0.35)
place(sfx, scrape(0.8) * 0.5, WS(3, 'polished'), 0.35); gag(ting(), WS(3, 'forty'), 0.4)
gag(coo(), WS(4, 'gus'), 0.55); gag(boing(300, 0.4), WS(4, 'bolt'), 0.45)
gag(horn(0.2), WS(5, 'honked'), 0.4); gag(horn(0.2), WS(5, 'honked') + 0.3, 0.35); gag(bell(1046), WS(5, 'candy'), 0.35)
place(sfx, riser(1.2) * 0.6, WS(6, 'low') - 0.4, 0.35)
place(music, np.zeros(1, np.float32), WS(7, 'red') - 0.2, 0); gag(stamp(), WS(7, 'once'), 0.5); place(sfx, sub(0.4, 50), WS(7, 'once'), 0.5)
gag(screech(0.6), WS(8, 'stopped'), 0.45); gag(horn(0.4), WS(8, 'went'), 0.45); gag(screech(0.4), WS(8, 'both'), 0.4); gag(boing(150, 0.5), WS(8, 'both') + 0.2, 0.45)
for k in range(6): place(sfx, beep(900 if k % 2 else 1400, 0.1), WS(9, 'flashed') + k * 0.16, 0.4)
gag(tuba(0.8), WS(10, 'tuba'), 0.6); gag(tuba(0.5, 58), WS(10, 'twice'), 0.55)
gag(scratch(), WS(11, 'so'), 0.45)
place(sfx, whoosh(0.5), F(952), 0.35); place(sfx, riser(1.0), WS(12, 'glass') - 1.0, 0.4); place(sfx, drop(), WS(12, 'glass'), 0.5); gag(ting(), WS(12, 'mirror'), 0.45)
place(music, np.zeros(1, np.float32), WS(13, 'little') - 0.25, 0); place(sfx, thunk(120, 0.25, 0.4), WS(13, 'hat'), 0.5); gag(bell(1318), WS(13, 'real'), 0.4)
place(sfx, whoosh(0.5), F(1152), 0.35)
for k in range(4): place(sfx, clink(1) * 0.6, WS(14, 'screwed') + k * 0.3, 0.35)
gag(beep(1200), WS(15, 'shady'), 0.4); gag(beep(1500), WS(15, 'beeped'), 0.4)
gag(coo(), WS(16, 'moved'), 0.55); gag(pop(), WS(16, 'breadcrumb'), 0.5)
place(sfx, thunk(140, 0.2, 0.5), F(TM['frames'] - 6), 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
