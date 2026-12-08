#!/usr/bin/env bash
# Τελικός τεχνικός έλεγχος των δύο εξαγόμενων MP4.
# Αποτελέσματα στο qa/: ffprobe JSON, σύνοψη, ανίχνευση μαύρων/παγωμένων καρέ,
# έλεγχος χρονοσφραγίδων, contact sheets.
# Χρήση: bash scripts/qa-final.sh
set -euo pipefail
cd "$(dirname "$0")/.."
QA=qa
mkdir -p "$QA"
SUMMARY="$QA/ffprobe_summary.txt"
: > "$SUMMARY"

for name in Santorini_Landscape Santorini_Portrait; do
  f="output/$name.mp4"
  echo "=== $f" | tee -a "$SUMMARY"
  [ -s "$f" ] || { echo "ΛΕΙΠΕΙ ή άδειο: $f" | tee -a "$SUMMARY"; exit 1; }

  ffprobe -v error -show_streams -show_format -of json "$f" > "$QA/${name}_ffprobe.json"
  {
    echo "size_bytes=$(stat -c %s "$f")"
    echo "sha256=$(sha256sum "$f" | cut -d' ' -f1)"
    ffprobe -v error -select_streams v:0 -count_frames \
      -show_entries stream=codec_name,profile,width,height,sample_aspect_ratio,display_aspect_ratio,r_frame_rate,avg_frame_rate,pix_fmt,color_range,color_space,color_primaries,color_transfer,field_order,level,bit_rate,nb_read_frames \
      -show_entries format=format_name,duration -of default=nw=1 "$f"
    echo "audio_streams=$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$f" | wc -l)"
  } | tee -a "$SUMMARY"

  # Σταθερός ρυθμός: όλα τα διαστήματα PTS πρέπει να είναι 0.04 s
  ffprobe -v error -select_streams v:0 -show_entries frame=pts_time -of csv=p=0 "$f" \
    | awk 'NR>1{d=$1-p; k=sprintf("%.4f",d); c[k]++} {p=$1} END{for(k in c) printf "pts_delta %s s x%d\n",k,c[k]}' \
    | tee -a "$SUMMARY"

  # Πλήρης αποκωδικοποίηση (σταματά στο πρώτο σφάλμα)
  if ffmpeg -v error -xerror -i "$f" -f null - 2> "$QA/${name}_decode_errors.txt"; then
    [ -s "$QA/${name}_decode_errors.txt" ] && echo "decode=WARN (βλ. αρχείο)" | tee -a "$SUMMARY" || echo "decode=OK" | tee -a "$SUMMARY"
  else
    echo "decode=FAIL" | tee -a "$SUMMARY"
  fi

  # Μαύρα διαστήματα (≥0.1 s) και παγωμένα διαστήματα (≥1 s)
  ffmpeg -v info -i "$f" -vf "blackdetect=d=0.1:pix_th=0.10,freezedetect=n=0.001:d=1" -an -f null - 2>&1 \
    | grep -E "black_start|freeze_(start|duration|end)" > "$QA/${name}_black_freeze.txt" || true
  echo "black/freeze events:" | tee -a "$SUMMARY"
  sed 's/^\[[^]]*\] /  /' "$QA/${name}_black_freeze.txt" | tee -a "$SUMMARY"

  # Σύντομα μαύρα καρέ (≥0.04 s = 1 καρέ): αναμένονται μόνο στο μέσο του dip to black και στο fade out
  echo "short black frames (d=0.04):" | tee -a "$SUMMARY"
  ffmpeg -v info -i "$f" -vf "blackdetect=d=0.04:pix_th=0.10" -an -f null - 2>&1 \
    | grep -o "black_start.*" | sed 's/^/  /' | tee -a "$SUMMARY" || true

  # Αλλαγές σκηνής (σκληρές κοπές) — υποστηρικτικό στοιχείο
  ffmpeg -v info -i "$f" -vf "scale=320:-2,select='gt(scene,0.35)',showinfo" -an -f null - 2>&1 \
    | grep -o "pts_time:[0-9.]*" | sed 's/pts_time:/  scene_change_at=/' | tee -a "$SUMMARY" || true

  bash scripts/inspect-render.sh "$f" >/dev/null
  rm -rf "$QA/contact_$name"
  mv "previews/inspect_$name" "$QA/contact_$name"
  echo "contact sheet: $QA/contact_$name/contact_sheet.jpg" | tee -a "$SUMMARY"
done
