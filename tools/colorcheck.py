# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
"""Colour/contrast check of stills against the measured reference look (20 top cartoon Shorts, studied in
mromidev/claude-animated-shorts: median luminance ~0.35-0.54, contrast (std) 0.21-0.29, deep darks p2 <= 0.11,
saturation 0.38-0.65). usage: python3 tools/colorcheck.py <dir with f*.jpg>"""
import sys, glob, numpy as np
from PIL import Image
for p in sorted(glob.glob(sys.argv[1] + '/f*.jpg')):
    a = np.asarray(Image.open(p).convert('RGB').resize((270, 480))) / 255.
    lum = a @ [0.2126, 0.7152, 0.0722]; mx, mn = a.max(2), a.min(2); sat = np.median(np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0))
    m, sd, p2 = lum.mean(), lum.std(), np.percentile(lum, 2); w = []
    if p2 > 0.13: w.append('no deep darks (add dark shapes: shadowed doorways, tree trunks, silhouettes, night/interior pools)')
    if sd < 0.17: w.append('flat contrast (light pools + darker surroundings, rim light)')
    if sat > 0.72: w.append('too neon (less saturated greens/blues, more warm/cool split)')
    if m > 0.62: w.append('washed out (lower exposure)')
    print(f"{p.split('/')[-1]} light {m:.2f} contrast {sd:.2f} darks {p2:.2f} sat {sat:.2f}  " + ('OK' if not w else 'LOOK: ' + '; '.join(w)))
