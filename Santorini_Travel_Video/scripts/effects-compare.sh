#!/usr/bin/env bash
# Σύγκριση πριν/μετά των εφέ (color grading + vignette) στο landscape render.
# «Πριν» = καρέ από το επεξεργασμένο footage (χωρίς εφέ),
# «Μετά» = το ίδιο καρέ στο τελικό output/Santorini_Landscape.mp4.
# Χρησιμοποιούνται πλάνα 16:9 που γεμίζουν ακριβώς το κάδρο (x=.5, y=.5, zoom 1,
# trimBefore 0, playbackRate 1), άρα καρέ πηγής = καρέ σύνθεσης − αρχή πλάνου.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=qa/effects
FINAL=output/Santorini_Landscape.mp4
mkdir -p "$OUT"
FONT=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf

# shot | processed file | composition frame | shot start frame
while IFS='|' read -r shot file comp start; do
  src=$((comp - start))
  ffmpeg -v error -y -i "public/assets/footage/processed/$file" \
    -vf "select=eq(n\,$src),scale=960:-2,drawtext=fontfile=$FONT:text='$shot  ΠΡΙΝ (χωρίς εφέ) src $src':x=20:y=20:fontsize=26:fontcolor=white:box=1:boxcolor=black@0.6" \
    -frames:v 1 "$OUT/${shot}_before.png"
  ffmpeg -v error -y -i "$FINAL" \
    -vf "select=eq(n\,$comp),scale=960:-2,drawtext=fontfile=$FONT:text='$shot  ΜΕΤΑ (grading + vignette) καρέ $comp':x=20:y=20:fontsize=26:fontcolor=white:box=1:boxcolor=black@0.6" \
    -frames:v 1 "$OUT/${shot}_after.png"
  ffmpeg -v error -y -i "$OUT/${shot}_before.png" -i "$OUT/${shot}_after.png" \
    -filter_complex hstack=inputs=2 "$OUT/${shot}_before_after.jpg"
  # Μέση φωτεινότητα/κορεσμός ως αριθμητική απόδειξη ότι το εφέ αλλάζει την εικόνα
  for k in before after; do
    printf '%s\t%s\t' "$shot" "$k"
    ffmpeg -v error -i "$OUT/${shot}_${k}.png" -vf "crop=iw:ih-60:0:60,signalstats,metadata=print:key=lavfi.signalstats.YAVG:key=lavfi.signalstats.SATAVG" -f null - 2>&1 \
      | grep -o 'lavfi.signalstats.[A-Z]*=[0-9.]*' | tr '\n' '\t'
    echo
  done
done > "$OUT/signalstats.tsv" <<'EOF'
shot01|shot01_caldera_drone.mp4|120|0
shot05|shot05_oia_castle.mp4|820|700
shot06|shot06_sunset_people.mp4|1030|920
EOF
ffmpeg -v error -y -i "$OUT/shot01_before_after.jpg" -i "$OUT/shot05_before_after.jpg" -i "$OUT/shot06_before_after.jpg" \
  -filter_complex vstack=inputs=3 "$OUT/effects_before_after.jpg"
cat "$OUT/signalstats.tsv"
echo "OK → $OUT/effects_before_after.jpg"
