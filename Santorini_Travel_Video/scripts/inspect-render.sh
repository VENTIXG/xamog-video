#!/usr/bin/env bash
# Contact sheet από ένα rendered βίντεο: καρέ από κάθε πλάνο και από την
# αρχή / μέση / τέλος κάθε μετάβασης, με τον αριθμό καρέ πάνω σε κάθε εικόνα.
# Χρήση: bash scripts/inspect-render.sh previews/Santorini_Landscape_Preview.mp4
set -euo pipefail
cd "$(dirname "$0")/.."
in=${1:?video file}
name=$(basename "${in%.*}")
out=previews/inspect_$name
mkdir -p "$out"

# Καρέ (από src/timeline.ts — βλ. docs/editing_timeline.md):
#  τίτλος 60/120 · μέση κάθε πλάνου · hard cut 459|460
#  T1 dissolve 230-244 · T2 slide 580-594 · T3 dissolve 700-714
#  T4 dip to black 920-939 · T5 dissolve 1125-1144 · τελικός τίτλος/fade 1290-1349
FRAMES="60 120 180 230 237 244 345 459 460 527 580 587 594 650 700 707 714 820 920 930 939 1030 1125 1135 1144 1200 1290 1330 1342 1349"

for fr in $FRAMES; do
  ffmpeg -v error -i "$in" -vf "select=eq(n\,$fr),drawtext=text='f$fr':x=8:y=8:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.6" \
    -frames:v 1 -vsync 0 -y "$out/f_$(printf %04d "$fr").jpg"
done
ffmpeg -v error -pattern_type glob -i "$out/f_*.jpg" \
  -vf "scale=iw*min(1\,320/iw):-2,tile=6x5:padding=4" -frames:v 1 -y "$out/contact_sheet.jpg"
echo "$out/contact_sheet.jpg"
