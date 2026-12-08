#!/usr/bin/env bash
# Δημιουργεί τα επεξεργασμένα αρχεία πλάνων από τα πρωτότυπα.
# Τα πρωτότυπα στο public/assets/footage/original/ ΔΕΝ αλλάζουν.
#
# Για κάθε πλάνο: κόψιμο του τμήματος που χρησιμοποιείται (+1 s περιθώριο),
# σταθερός ρυθμός 25 fps (ή 50 fps για slow motion 0.5×), H.264, χωρίς ήχο,
# συχνά keyframes για γρήγορη αναζήτηση στο Remotion, μέγιστο πλάτος 3840.
#
# Χρήση: bash scripts/process-footage.sh
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=public/assets/footage/original
DST=public/assets/footage/processed
mkdir -p "$DST"

# shot | αρχείο πηγής | έναρξη (s) | διάρκεια (s) | fps εξόδου
# Οι χρόνοι έναρξης ρυθμίζονται μετά την επιθεώρηση του contact sheet.
# Η διάρκεια = durationInFrames/25 του src/timeline.ts (+1 s περιθώριο).
SHOTS="
shot01_caldera_drone     pexels_20307679.mp4  0 8.5 25
shot02_oia_architecture  pexels_32320844.mp4  0 8.7 25
shot03_streets           pexels_32329161.mp4  0 7.3 25
shot04_floral_alley      pexels_32320635.mp4  0 8.5 25
shot05_caldera_cliffs    pexels_28528003.mp4  0 8.5 25
shot06_port              pixabay_124393.mp4   0 7.5 25
shot07_sunset_people     pexels_6554524.mp4   0 8.9 25
shot08_oia_sunset        pexels_32558787.mp4  0 8.1 25
"

echo "$SHOTS" | while read -r shot src start dur fps; do
  [ -z "${shot:-}" ] && continue
  in="$SRC/$src"
  if [ ! -f "$in" ]; then
    echo "ΛΕΙΠΕΙ: $in (για $shot)" >&2
    continue
  fi
  echo "→ $shot  ($src  από ${start}s, ${dur}s, ${fps} fps)"
  ffmpeg -v error -ss "$start" -i "$in" -t "$dur" -an \
    -vf "fps=${fps},scale='min(3840,iw)':-2:flags=lanczos,format=yuv420p" \
    -c:v libx264 -preset slow -crf 17 -g "$fps" -movflags +faststart \
    -y "$DST/${shot}.mp4"
  ffprobe -v error -select_streams v:0 -count_frames \
    -show_entries stream=width,height,r_frame_rate,nb_read_frames -of csv=p=0 "$DST/${shot}.mp4"
done
