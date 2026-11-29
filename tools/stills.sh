#!/usr/bin/env bash
# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
# stills.sh <story> "<frames comma list>"  -> stories/<story>/stills/sheet.jpg (contact sheet, 5 per row)
# Also prints the DETAIL meter per frame (Maiwand 2026-11-28 "very very detailed"):
#   every frame needs 60+, wide shots 200+ (meshes in view; ground cover counts 1 per 25 blades/flowers/pebbles).
set -e; KIT=$(cd "$(dirname "$0")/.." && pwd); S=$1; D=$KIT/stories/$S/stills; rm -rf $D; mkdir -p $D
QS="detail=1&$QS" STORY=$S node $KIT/render.mjs $D "$2" 1 0.9 2>&1 | tee $D/log.txt | grep -v "^PAGE" | tail -3
grep "DETAIL" $D/log.txt | awk '{ v=$4; s = v>=200 ? "PASS (wide-ready)" : v>=60 ? "ok for close/medium only" : "FAIL: too empty, add set dressing"; printf "frame %s detail %s  %s\n", $3, v, s }'
n=$(ls $D/*.jpg | wc -l); cols=$(( n < 5 ? n : 5 )); rows=$(( (n + 4) / 5 ))
ffmpeg -v error -y -pattern_type glob -i "$D/f*.jpg" -vf "scale=324:-1,tile=${cols}x${rows}:padding=4" -frames:v 1 $D/sheet.jpg
echo $D/sheet.jpg
