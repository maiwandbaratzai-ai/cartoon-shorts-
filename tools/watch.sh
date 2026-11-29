#!/usr/bin/env bash
# Author: Maiwand (github.com/maiwandbaratzai-ai) — cartoon-shorts
# watch.sh <story>: "watch" the finished video like a viewer (idea from bradautomates/claude-video, done locally with ffmpeg):
#   out/watch_hook.jpg  = the first 3 seconds, 8 frames (does frame 0 read instantly? is the hook moving?)
#   out/watch_cuts.jpg  = one frame per cut/scene change (pacing, empty shots, repeated angles, zoomed-in shots)
# Look at both before delivering; fix and re-render anything a viewer would swipe on.
set -e; KIT=$(cd "$(dirname "$0")/.." && pwd); O=$KIT/stories/$1/out; V=$(ls -t $O/*.mp4 | grep -v preview | head -1)
ffmpeg -v error -y -t 3 -i "$V" -vf "fps=8/3,scale=270:-1,tile=4x2:padding=4" -frames:v 1 $O/watch_hook.jpg
ffmpeg -v error -y -i "$V" -vf "select='gt(scene,0.28)',scale=216:-1,tile=6x5:padding=4" -vsync vfr -frames:v 1 $O/watch_cuts.jpg
echo "$O/watch_hook.jpg"; echo "$O/watch_cuts.jpg"
# Sound-off beat sheet: one frame per narration line with the line under it (tools/beats.py explains the 4 questions)
python3 $KIT/tools/beats.py $1
