# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
"""Keep every caption inside the YouTube Shorts safe zone (idempotent).
usage: python3 tools/fitsubs.py stories/<slug>/subs.ass

Safe zone (2026-11-28, from fahniazz/claude-shorts-skills): the like/comment buttons cover the right 16 % of the
width, the title/channel the bottom 25 %, the top bar the top 8 %; keep 4 % clear on the left. Captions are centred
in the free band (x 4 %..84 % = 864 px wide) and any chunk wider than that band at its pop peak is shrunk.
Prints a WARNING for anything that still does not fit."""
import sys, re
p = sys.argv[1]
W_FREE = 0.80 * 1080            # 864 px between the 4 % left margin and the 16 % button column
try:
    from PIL import ImageFont
    FONT = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
    def width(txt, size): return ImageFont.truetype(FONT, size).getlength(txt)
    width('A', 100)
except Exception:               # no PIL / no Poppins: estimate 0.66 em per character
    def width(txt, size): return 0.66 * size * len(txt)
out, warn = [], 0
for l in open(p):
    if l.startswith('Dialogue:'):
        l = re.sub(r'\{\\fs\d+\}', '', l)
        txt = re.sub(r'\{[^}]*\}', '', l.split(',,0,0,0,,', 1)[1]).strip()
        key = ',Key,' in l
        size, outline, peak = (168, 14, 1.12) if key else (116, 11, 1.0)
        need = (width(txt, size) + 2 * outline) * peak
        if need > W_FREE:
            ns = int(size * W_FREE / need)
            if ns < (84 if key else 70): warn += 1; print(f'WARNING caption too long for the Shorts safe zone: {txt}')
            l = l.replace(',,0,0,0,,', ',,0,0,0,,{\\fs%d}' % ns, 1)
    out.append(l)
open(p, 'w').writelines(out)
if not warn: print('captions: all inside the Shorts safe zone')
