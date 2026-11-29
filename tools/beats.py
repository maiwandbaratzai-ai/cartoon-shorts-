# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
"""Beat sheet for the SOUND-OFF test (2026-11-28, idea from fahniazz/claude-shorts-skills beat_sheet.py).
usage: python3 tools/beats.py <story>   -> stories/<story>/out/watch_beats.jpg

One frame per narration line, taken 0.5 s into the line, with the line printed under it. Look at it with the sound
OFF in your head and ask for every line:
  1. Does the picture show what this line says, at this moment (not before = no spoilers)?
  2. Without sound, can you tell who it is and what they feel (face, pose)?
  3. Is the subject centred and every character whole (not cut, not under the Shorts buttons)?
  4. Is the line's visual gag (jokes.txt) on screen?
Any "no" is a fix before delivery."""
import sys, os, re, json, glob, subprocess, textwrap
from PIL import Image, ImageDraw, ImageFont
KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); s = sys.argv[1]; sd = f'{KIT}/stories/{s}'
vids = sorted([v for v in glob.glob(f'{sd}/out/*.mp4') if 'preview' not in v], key=os.path.getmtime)
if not vids: sys.exit('no mp4 in ' + sd + '/out')
V = vids[-1]
tj = open(f'{KIT}/web/s/{s}_timing.js').read()
LINES = json.loads(re.search(r'LINES = (\[.*?\]);', tj).group(1))
txt = [re.sub(r'\[[^\]]*\]', '', l).strip() for l in open(f'{sd}/script.txt') if l.strip()]
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15)
except Exception: F = ImageFont.load_default()
tiles, TW, TH = [], 216, 384
for i, (a, b) in enumerate(LINES):
    t = min(a + 15, (a + b) // 2) / 30
    png = f'/tmp/beat_{s}_{i}.png'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.3f}', '-i', V, '-frames:v', '1', '-vf', f'scale={TW}:{TH}', png], check=True)
    im = Image.open(png).convert('RGB'); tile = Image.new('RGB', (TW, TH + 92), (20, 20, 24)); tile.paste(im, (0, 0))
    d = ImageDraw.Draw(tile); line = txt[i] if i < len(txt) else ''
    d.text((4, TH + 3), f'L{i}  {t:.1f}s', font=F, fill=(255, 210, 60))
    for k, w in enumerate(textwrap.wrap(line, 26)[:4]): d.text((4, TH + 21 + k * 17), w, font=F, fill=(240, 240, 240))
    tiles.append(tile); os.remove(png)
cols = 6; rows = (len(tiles) + cols - 1) // cols
sheet = Image.new('RGB', (cols * (TW + 4), rows * (TH + 96)), (0, 0, 0))
for i, t in enumerate(tiles): sheet.paste(t, ((i % cols) * (TW + 4), (i // cols) * (TH + 96)))
out = f'{sd}/out/watch_beats.jpg'; sheet.save(out, quality=85); print(out)
