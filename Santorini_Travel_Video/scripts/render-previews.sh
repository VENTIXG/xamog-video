#!/usr/bin/env bash
# Πλήρη previews 54 s σε μισή ανάλυση (960×540 και 540×960), 25 fps.
# Σε Linux χωρίς GPU:  REMOTION_GL=vulkan bash scripts/render-previews.sh
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p previews

npx remotion render SantoriniLandscape previews/Santorini_Landscape_Preview.mp4 \
  --scale=0.5 --codec=h264 --crf=20
npx remotion render SantoriniPortrait previews/Santorini_Portrait_Preview.mp4 \
  --scale=0.5 --codec=h264 --crf=20

for f in previews/Santorini_*_Preview.mp4; do
  echo "== $f"
  ffprobe -v error -count_frames -select_streams v:0 \
    -show_entries stream=codec_name,width,height,r_frame_rate,nb_read_frames \
    -show_entries format=duration -of default=nw=1 "$f"
done
