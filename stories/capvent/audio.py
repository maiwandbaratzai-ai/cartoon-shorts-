# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
import sys, os; KIT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, KIT + '/tools')
from audiolib import *
TM = init(os.path.dirname(os.path.abspath(__file__)))
D = TM['frames'] / 30
F = lambda fr: fr / 30
def hiss(d=0.9):   # soft fizz hiss: bright filtered noise that fades
    n = int(d * SR); return (hp_fast(noise(d), 3500) * 0.35 * env(n, 0.02, d * 0.7)).astype(np.float32)
def launch():      # cap rocket: pop + quick rising whoosh
    p = pop(); w = whoosh(0.35) * 0.6; n = max(len(p), len(w)); s = np.zeros(n, np.float32); s[:len(p)] += p; s[:len(w)] += w; return s
HIS = WS(9, 'hissed')
# music: jaunty festival -> lighter morning -> faster noon -> tension in the cap rain -> drop-out on the hiss -> x-ray -> button
bed(0, F(186), 'quirky', 1.0, 128)
bed(F(186), F(484), 'quirky', 0.8, 116)
bed(F(484), F(818), 'quirky', 1.0, 132)
bed(F(818), F(896), 'tension', 1.0, 138)
bed(F(896), HIS - 0.55, 'quirky', 0.7, 112)
bed(HIS + 0.05, F(1100), 'tension', 0.6, 100)
bed(F(1100), D, 'quirky', 1.0, 126)
# ambience: sea waves, gulls, a festival hum
place(sfx, water(D) * 0.35, 0, 0.3)
for t in (0.8, 6.5, 13.0, 19.5, 27.0, 33.5, 40.0): place(sfx, gull(), t, 0.22)
# hook: caps rocket off the bottles, Duchess quacks, Barnaby cheers (no voices: a ting on "progress")
for k in range(18):
    t0 = F(-34 + k * 7)
    if t0 >= 0 and t0 < F(134): place(sfx, launch(), t0, 0.35)
gag(quack(), F(14), 0.5); gag(ting(), WS(0, 'progress'), 0.4)
for k in range(6): place(sfx, clink(1) * 0.4, F(40 + k * 14), 0.25)
# L1: the lifeguard — bonk on the hit, slide down, thud + bass on the landing
gag(bonk(), WS(1, 'knocked'), 0.7); gag(slide(False, 0.6), WS(1, 'knocked') + 0.15, 0.4)
place(sfx, thunk(70, 0.4, 1.0), WS(1, 'chair'), 0.6); place(sfx, sub(0.5, 46), WS(1, 'chair'), 0.5)
# that morning: mist whoosh, glue squeezes, the catchphrase, buffing
place(sfx, whoosh(0.5) * 0.7, F(184), 0.3)
for k in range(4): gag(gloop(0.25), WS(2, 'sloppy') + k * 0.33, 0.35)
gag(ting(), WS(2, 'threads'), 0.35); gag(stamp(), WS(3, 'no'), 0.5)
for k in range(4): place(sfx, scrape(0.2) * 0.5, WS(3, 'buffing') + k * 0.18, 0.3)
gag(ting(), WS(3, 'bow'), 0.3)
# Duchess wants a crown: quack, heart, the shell slides off
gag(quack(), WS(4, 'duchess'), 0.55); gag(bell(1318), WS(4, 'wanted'), 0.3); gag(slide(False, 0.5), WS(4, 'crown'), 0.4); place(sfx, bonk(600) * 0.5, WS(4, 'crown') + 0.45, 0.3)
# noon: 400 sunbathing bottles (count-up), tiny tourists
place(sfx, whoosh(0.5) * 0.7, F(482), 0.3); countup(WS(5, '400') - 0.1, WS(5, '400') + 0.5, 0.35); gag(boing(300, 0.4), WS(5, 'tourists'), 0.35)
# L6: twist, pop, over the Ferris wheel
for k in range(3): place(sfx, scrape(0.12) * 0.5, WS(6, 'twisted') + k * 0.12, 0.3)
gag(launch(), WS(6, 'cap'), 0.75); place(sfx, sub(0.3, 60), WS(6, 'cap'), 0.35); gag(slide(True, 0.9), WS(6, 'cleared'), 0.4); gag(bell(1568), WS(6, 'wheel'), 0.3)
# L7: the wrench (metal clinks), twice as far: pop, swish, splash at sea
for k in range(5): place(sfx, clink(1) * 0.6, WS(7, 'screwed') + k * 0.2, 0.35)
gag(stamp(), WS(7, 'tight'), 0.4)
gag(launch(), WS(7, 'flew') - 0.05, 0.7); place(sfx, swish(0.3), F(792), 0.3)
gag(splash(1.0), WS(7, 'far'), 0.6); place(sfx, sub(0.4, 50), WS(7, 'far'), 0.4)
# L8: the cap rain on the beach, bonks on Barnaby's hat, Duchess quacks
for k in range(16): place(sfx, clink(1) * 0.5, F(806 + k * 5.5), 0.25)
gag(quack(), F(830), 0.4); gag(boing(200, 0.5), WS(8, 'rained'), 0.35)
for k in range(3): place(sfx, bonk(500 + k * 60) * 0.7, WS(8, 'no') - 0.33 + k * 0.3, 0.45)
# golden: Pearl opens her old bottle — scratch, everyone flinches, then only a hiss (music out)
place(sfx, whoosh(0.5) * 0.7, F(888), 0.3); gag(scratch(), WS(9, 'opened') - 0.1, 0.4)
gag(hiss(1.3), HIS - 0.05, 0.9)
# x-ray explanation: riser into it, drop on "fizz", hiss through the slits, ting on "held"
place(sfx, riser(1.0), WS(10, 'fizz') - 0.95, 0.45); place(sfx, drop(), WS(10, 'fizz'), 0.55)
gag(hiss(1.5), WS(10, 'sneaked'), 0.6); gag(ting(), WS(10, 'held'), 0.4)
gag(hiss(0.8), WS(11, 'leave'), 0.5); gag(stamp(), WS(11, 'small'), 0.5)
for k in range(5): place(sfx, scrape(0.12) * 0.45, F(1152 + k * 7), 0.3)
# L12: the last rocket whistles down, lands on Duchess: thunk + sub + bell, quack; the music's last hit on the last frame
place(sfx, slide(False, 1.4), WS(12, 'came') - 0.4, 0.4)
gag(thunk(120, 0.3, 0.8), WS(12, 'crown'), 0.6); place(sfx, sub(0.4, 50), WS(12, 'crown'), 0.45); place(sfx, bell(1760), WS(12, 'crown') + 0.05, 0.35)
gag(quack(), WS(12, 'crown') + 0.5, 0.5)
button(D - 0.05, 'quirky', 0.9)
mixdown()
