#!/usr/bin/env bash
# Δημιουργεί τα επεξεργασμένα αρχεία πλάνων από τα πρωτότυπα.
# Τα πρωτότυπα στο public/assets/footage/original/ ΔΕΝ αλλάζουν.
#
# Για κάθε πλάνο: κόψιμο του τμήματος που χρησιμοποιείται, σταθερός ρυθμός,
# H.264 yuv420p, χωρίς ήχο, keyframe κάθε 1 s για γρήγορη αναζήτηση.
#  - πηγές 24 fps: επιτάχυνση 24→25 fps (+4,2 %) ώστε κάθε καρέ να εμφανίζεται
#    ακριβώς μία φορά (χωρίς διπλά καρέ / τρεμόπαιγμα)
#  - πηγές 30 fps: 25 fps (αφαιρείται 1 στα 6 καρέ)
#  - πηγή 60 fps: 50 fps → στο Remotion playbackRate 0.5 = πραγματικό slow motion
#
# Χρήση: bash scripts/process-footage.sh
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=public/assets/footage/original
DST=public/assets/footage/processed
mkdir -p "$DST"

# shot | αρχείο πηγής | έναρξη (s) | διάρκεια πηγής (s) | λειτουργία
SHOTS="
shot01_caldera_drone     pexels_20307679-hd_1920_1080_30fps.mp4  2.0  10.8  fps25
shot02_white_village     pexels_13786200_3840_2160_60fps.mp4     0.0  6.2   fps50
shot03_shop_street       pexels_13790152_2160_3840_24fps.mp4     0.0  5.75  retime24
shot04_flower_alley      pexels_13785802_2160_3840_24fps.mp4     0.0  5.75  retime24
shot05_oia_castle        pexels_20640359-hd_1920_1080_30fps.mp4  10.0 10.6  fps25
shot06_sunset_people     pexels_6554524-hd_1920_1080_25fps.mp4   3.0  10.0  fps25
shot07_oia_windmill      pexels_13884214_3840_2160_24fps.mp4     0.0  9.5   retime24
"

echo "$SHOTS" | while read -r shot src start dur mode; do
  [ -z "${shot:-}" ] && continue
  in="$SRC/$src"
  if [ ! -f "$in" ]; then
    echo "ΛΕΙΠΕΙ: $in (για $shot)" >&2
    exit 1
  fi
  case "$mode" in
    fps25)    vf="fps=25";              g=25 ;;
    fps50)    vf="fps=50";              g=50 ;;
    retime24) vf="setpts=PTS*24/25,fps=25"; g=25 ;;
  esac
  echo "→ $shot  ($src  από ${start}s, ${dur}s, $mode)"
  ffmpeg -v error -ss "$start" -t "$dur" -i "$in" -an \
    -vf "${vf},format=yuv420p" \
    -c:v libx264 -preset medium -crf 16 -g "$g" -movflags +faststart \
    -y "$DST/${shot}.mp4" < /dev/null
  ffprobe -v error -select_streams v:0 -count_frames \
    -show_entries stream=width,height,r_frame_rate,nb_read_frames -of csv=p=0 "$DST/${shot}.mp4"
done
