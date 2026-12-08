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
#  τίτλος 60/120 · πλάνα στη μέση · μεταβάσεις αρχή/μέση/τέλος · hard cuts 354|355 και 679|680
#  T1 fade 165-179 · T2 slide 495-509 · T3 fade 855-864 · T4 dip 995-1014 · T5 fade 1175-1189
FRAMES="60 90 120 165 172 179 260 354 355 430 495 502 509 590 679 680 760 855 860 864 935 995 1005 1014 1090 1175 1182 1189 1260 1320 1349"

for fr in $FRAMES; do
  ffmpeg -v error -i "$in" -vf "select=eq(n\,$fr),drawtext=text='f$fr':x=8:y=8:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.6" \
    -frames:v 1 -vsync 0 -y "$out/f_$(printf %04d "$fr").jpg"
done
ffmpeg -v error -pattern_type glob -i "$out/f_*.jpg" \
  -vf "scale=iw*min(1\,320/iw):-2,tile=6x6:padding=4" -frames:v 1 -y "$out/contact_sheet.jpg"
echo "$out/contact_sheet.jpg"
