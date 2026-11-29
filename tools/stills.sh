#!/usr/bin/env bash
# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
# stills.sh <story> "<frames comma list>"  -> stories/<story>/stills/sheet.jpg (contact sheet, 5 per row)
# Also prints the DETAIL meter per frame (Maiwand 2026-11-28 "very very detailed"):
#   every frame needs 60+, wide shots 200+ (meshes in view; ground cover counts 1 per 25 blades/flowers/pebbles).
set -e; KIT=$(cd "$(dirname "$0")/.." && pwd); S=$1; D=$KIT/stories/$S/stills; rm -rf $D; mkdir -p $D
QS="detail=1&$QS" STORY=$S node $KIT/render.mjs $D "$2" 1 0.9 2>&1 | tee $D/log.txt | grep -v "^PAGE" | tail -3
grep "DETAIL" $D/log.txt | awk '{ v=$4; sz=$5; fl=""; for (i=6;i<=NF;i++) fl=fl" "$i;
  s = v>=200 ? "PASS" : v>=60 ? (sz=="WIDE" ? "FAIL: wide shot needs 200+" : "ok (close/medium)") : "FAIL: too empty, add set dressing";
  if (sz=="WIDE" && v<200) bad++; if (v<60) bad++; if (sz=="CLOSE") cu++; if (fl ~ /CUT/) cut++; n++;
  printf "frame %s detail %s %s  %s%s\n", $3, v, sz, s, (fl=="" ? "" : "  <-" fl) }
  END { printf "SUMMARY %d frames: %d close-ups (max 1 in 4), %d with a cut character (fix all), %d detail fails\n", n, cu, cut, bad }'
# CUT = a character crosses the frame edge; EDGE = under the Shorts UI (right 16 % buttons, top 8 %, left 4 %);
# FEET-CUT = a full/medium character with feet off the bottom. Fix every CUT; fix EDGE unless deliberate.
python3 $KIT/tools/colorcheck.py $D   # colour/contrast vs the measured reference look
n=$(ls $D/*.jpg | wc -l); cols=$(( n < 5 ? n : 5 )); rows=$(( (n + 4) / 5 ))
ffmpeg -v error -y -pattern_type glob -i "$D/f*.jpg" -vf "scale=324:-1,tile=${cols}x${rows}:padding=4" -frames:v 1 $D/sheet.jpg
echo $D/sheet.jpg
