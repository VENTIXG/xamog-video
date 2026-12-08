#!/usr/bin/env bash
# Έλεγχος όλων των πρωτότυπων αρχείων footage:
#  - ffprobe (codec, ανάλυση, fps, διάρκεια, μέγεθος)
#  - πλήρης αποκωδικοποίηση (ανίχνευση κατεστραμμένων αρχείων / HTML αντί για βίντεο)
#  - 4 αντιπροσωπευτικά καρέ ανά αρχείο + contact sheet
# Χρήση: bash scripts/verify-footage.sh
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=public/assets/footage/original
OUT=previews/footage_check
mkdir -p "$OUT/frames"
REPORT="$OUT/ffprobe_report.tsv"
printf 'file\tcodec\twidth\theight\tfps\tduration_s\tsize_MB\tdecode\n' > "$REPORT"

shopt -s nullglob
files=("$SRC"/*.mp4 "$SRC"/*.mov "$SRC"/*.webm)
if [ ${#files[@]} -eq 0 ]; then
  echo "Δεν βρέθηκαν αρχεία στο $SRC" >&2
  exit 1
fi

for f in "${files[@]}"; do
  name=$(basename "$f")
  mime=$(file -b --mime-type "$f")
  case "$mime" in
    video/*|application/octet-stream) ;;
    *) echo "ΑΠΟΡΡΙΨΗ $name: δεν είναι βίντεο ($mime)"; continue ;;
  esac
  read -r codec w h fps < <(ffprobe -v error -select_streams v:0 \
    -show_entries stream=codec_name,width,height,r_frame_rate -of csv=p=0:s=' ' "$f")
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
  size=$(du -m "$f" | cut -f1)
  if ffmpeg -v error -i "$f" -map 0:v:0 -f null - 2> "$OUT/frames/${name}.decode.log"; then
    [ -s "$OUT/frames/${name}.decode.log" ] && dec="WARN" || dec="OK"
  else
    dec="FAIL"
  fi
  printf '%s\t%s\t%s\t%s\t%s\t%.2f\t%s\t%s\n' "$name" "$codec" "$w" "$h" "$fps" "$dur" "$size" "$dec" >> "$REPORT"

  # 4 καρέ στο 10%, 35%, 60%, 85% της διάρκειας
  i=0
  for p in 0.10 0.35 0.60 0.85; do
    t=$(python3 -c "print(round($dur*$p,2))")
    ffmpeg -v error -ss "$t" -i "$f" -frames:v 1 -vf "scale=480:-2" -y "$OUT/frames/${name%.*}_$i.jpg"
    i=$((i+1))
  done
done

column -t -s $'\t' "$REPORT"

# Contact sheet: μία σειρά ανά αρχείο (4 καρέ), με το όνομα αρχείου
rows=()
for f in "${files[@]}"; do
  b=$(basename "${f%.*}")
  [ -f "$OUT/frames/${b}_0.jpg" ] || continue
  ffmpeg -v error -i "$OUT/frames/${b}_0.jpg" -i "$OUT/frames/${b}_1.jpg" \
    -i "$OUT/frames/${b}_2.jpg" -i "$OUT/frames/${b}_3.jpg" \
    -filter_complex "[0][1][2][3]hstack=4,scale=1920:-2,drawtext=text='${b}':x=12:y=12:fontsize=28:fontcolor=white:box=1:boxcolor=black@0.6" \
    -y "$OUT/frames/row_${b}.jpg"
  rows+=("$OUT/frames/row_${b}.jpg")
done
args=(); for r in "${rows[@]}"; do args+=(-i "$r"); done
ffmpeg -v error "${args[@]}" -filter_complex "vstack=inputs=${#rows[@]}" -y "$OUT/contact_sheet_footage.jpg"
echo "Contact sheet: $OUT/contact_sheet_footage.jpg"
