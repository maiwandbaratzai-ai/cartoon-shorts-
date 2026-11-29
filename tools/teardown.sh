#!/usr/bin/env bash
# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
# teardown.sh <video.mp4> [outdir]: MEASURE a reference video (or one of ours) instead of guessing (2026-11-28, idea from
# davidalfasunarna/3d-engineering-video-claude-skills "reference-short-teardown"). Prints: length, size, number of cuts,
# average shot length, cuts per 10 s, cuts in the first 3 s, loudness (LUFS), whether there is sound under every second
# (longest near-silent gap), and makes a 1-frame-per-second contact sheet. Take only the FORMAT numbers from a reference
# (pace, cut rate, shot sizes, loudness), never its story, lines, characters or shots.
set -e; V=$1; O=${2:-/tmp/teardown_$(basename "$V" .mp4)}; mkdir -p "$O"
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V"); WH=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$V")
ffmpeg -hide_banner -nostats -i "$V" -vf "select='gt(scene,0.30)',showinfo" -f null - 2>&1 | grep -o 'pts_time:[0-9.]*' | cut -d: -f2 > "$O/cuts.txt" || true
N=$(wc -l < "$O/cuts.txt"); EARLY=$(awk '$1<3' "$O/cuts.txt" | wc -l)
LUFS=$(ffmpeg -hide_banner -nostats -i "$V" -af ebur128 -f null - 2>&1 | awk '/Integrated loudness/{f=1} f&&/I:/{print $2; exit}')
GAP=$(ffmpeg -hide_banner -nostats -i "$V" -af silencedetect=n=-40dB:d=0.25 -f null - 2>&1 | grep -o 'silence_duration: [0-9.]*' | awk '{if($2>m)m=$2} END{print m+0}')
python3 - "$DUR" "$N" "$EARLY" "$LUFS" "$GAP" "$WH" <<'PY'
import sys; d, n, e, l, g, wh = float(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], float(sys.argv[5]), sys.argv[6]
print(f"length {d:.1f} s | size,fps {wh} | cuts {n} | average shot {d/(n+1):.2f} s | cuts per 10 s {10*n/d:.1f} | cuts in first 3 s {e}")
print(f"loudness {l} LUFS (target -14) | longest near-silent gap {g:.2f} s (ours: keep under 0.3 s)")
PY
ffmpeg -v error -y -i "$V" -vf "fps=1,scale=180:-1,tile=8x$(( ( ${DUR%.*} + 8 ) / 8 )):padding=3" -frames:v 1 "$O/sheet.jpg"
echo "$O/sheet.jpg (1 frame per second) — look at it for shot sizes (how often wide vs close), colour, set detail, hook frame"
