# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def faint():
    n = int(0.6 * SR); t = np.arange(n) / SR; f = 900 * np.exp(-t * 3); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.25 * env(n, 0.01, 0.2)).astype(np.float32)
def stink(d=1.0):
    n = int(d * SR); t = np.arange(n) / SR; f = 70 + 10 * np.sin(2 * np.pi * 4 * t); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.15 * env(n, 0.1, 0.3)).astype(np.float32)
bed(0, F(474), 'quirky', 1.0, 120)
bed(F(474), F(1064), 'tension', 0.95, 114)
bed(F(1070), D, 'quirky', 1.0, 122)
# ambience: hotel lobby hum, a ticking grandfather clock, distant elevator chime
place(sfx, hum(D) * 0.05, 0, 0.3)
for k in range(int(D)): place(sfx, tick() * 0.4, 0.3 + k, 0.15)
gag(scrape(0.5), WS(0, 'straightened'), 0.5); gag(boing(260, 0.5), WS(0, 'pipes'), 0.4); gag(faint(), WS(0, 'fainted'), 0.6); place(sfx, thunk(200, 0.15, 0.3), WS(0, 'fainted') + 0.3, 0.4)
gag(sting(), WS(1, 'critic'), 0.4); gag(gulp(), WS(1, 'sniff'), 0.5); gag(stamp(), WS(1, 'close'), 0.5)
gag(slide(True, 0.5), WS(2, 'great'), 0.4); gag(boing(180, 0.6), WS(2, 'noodles'), 0.5)
place(sfx, whoosh(0.5), F(349), 0.3); gag(oink(), WS(3, 'pig'), 0.6); gag(bloop(330), WS(3, 'bubble'), 0.45); gag(bloop(440), WS(3, 'bubble') + 0.15, 0.4)
place(sfx, whoosh(0.5) * 0.8, F(468), 0.3); gag(bell(523), WS(4, 'midnight'), 0.5); gag(stink(1.2), WS(4, 'green'), 0.7); place(sfx, sub(0.8, 40), WS(4, 'crawled'), 0.4)
gag(scrape(0.6), WS(5, 'peeled'), 0.5); gag(creak(0.5, 200), WS(5, 'leaned'), 0.5); gag(bloop(200), WS(5, 'breath'), 0.6)
for k in range(8): place(sfx, gloop(0.3) * 0.5, WS(6, 'poured') + k * 0.18, 0.3)
gag(stink(0.8), WS(7, 'garbage'), 0.6); gag(bonk(), WS(7, 'garbage') + 0.4, 0.4)
gag(scratch(), WS(8, 'worse'), 0.45); gag(squeak(), WS(8, 'mouse'), 0.6); gag(bell(1568), WS(8, 'ordered'), 0.5)
gag(slide(True, 0.4), WS(9, 'squeaked'), 0.5)
place(music, np.zeros(1, np.float32), WS(10, 'so') - 0.2, 0); place(sfx, whoosh(0.5), F(1064), 0.3)
place(sfx, riser(1.2), WS(11, 'bend') - 1.0, 0.4); place(sfx, drop(), WS(11, 'bend'), 0.5); gag(bloop(260), WS(11, 'water'), 0.5)
gag(pop(), WS(12, 'cork'), 0.6); gag(boing(220, 0.4), WS(12, 'climb'), 0.4)
place(sfx, whoosh(0.5) * 0.8, F(1221), 0.3); for_k = [place(sfx, clink(1) * 0.6, WS(13, 'bent') + k * 0.2, 0.35) for k in range(8)]
gag(horn(0.3), WS(13, 'taxi'), 0.4)
place(music, np.zeros(1, np.float32), WS(14, 'sniffed') - 0.2, 0); gag(gulp(), WS(14, 'sniffed'), 0.5); gag(stamp(), WS(14, 'five'), 0.6); gag(bell(1318), WS(14, 'stars'), 0.5)
place(sfx, whoosh(0.5) * 0.7, F(1350), 0.3); gag(oink(), WS(15, 'bubbles'), 0.6); gag(squeak(), WS(15, 'mouse'), 0.5)
gag(splash(1.0), F(TM['frames'] - 7), 0.8); place(sfx, sub(0.4, 50), F(TM['frames'] - 7), 0.5); place(sfx, thunk(120, 0.25, 0.6), F(TM['frames'] - 7), 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
