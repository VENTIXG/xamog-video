#!/usr/bin/env bash
# Οργάνωση παράδοσης:
#   FINAL_SUBMISSION/           μόνο τα δύο τελικά MP4
#   SUPPORTING_MATERIAL/        επεξεργάσιμο project + τεκμηρίωση + QA
#   Santorini_Final_Submission.zip, Santorini_Source_Project.zip
# Τα αναλλοίωτα πρωτότυπα του Pexels ΔΕΝ μπαίνουν στο πακέτο (η άδεια Pexels
# απαγορεύει την αναδιανομή αναλλοίωτων αντιγράφων)· υπάρχουν οδηγίες λήψης στο
# docs/asset_sources.md. Μπαίνουν τα επεξεργασμένα (κομμένα) πλάνα που
# χρειάζεται το project για να γίνει render.
# Χρήση: bash scripts/package.sh
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT=$PWD

rm -rf FINAL_SUBMISSION SUPPORTING_MATERIAL Santorini_Final_Submission.zip Santorini_Source_Project.zip

# 1. Παραδοτέα
mkdir -p FINAL_SUBMISSION
cp output/Santorini_Landscape.mp4 output/Santorini_Portrait.mp4 FINAL_SUBMISSION/

# 2. Υποστηρικτικό υλικό
S=SUPPORTING_MATERIAL
P=$S/Santorini_Travel_Video
mkdir -p "$P/public/assets/footage/original" "$P/public/assets/footage/processed" "$P/public/assets/audio" "$P/output" "$P/previews"
cp -r src scripts docs "$P/"
cp package.json package-lock.json tsconfig.json remotion.config.ts eslint.config.mjs .prettierrc .gitignore README.md CLAUDE.md "$P/"
cp public/assets/footage/processed/*.mp4 "$P/public/assets/footage/processed/"
cat > "$P/public/assets/footage/original/README.md" <<'EOF'
Τα πρωτότυπα αρχεία Pexels δεν περιλαμβάνονται (άδεια Pexels: όχι αναδιανομή
αναλλοίωτων αντιγράφων). Κατεβάστε τα από τα links του docs/asset_sources.md,
με τα ίδια ονόματα, και τρέξτε `bash scripts/process-footage.sh` για να
ξαναφτιαχτούν τα αρχεία του processed/ (τα οποία ήδη περιλαμβάνονται).
EOF
touch "$P/public/assets/audio/.gitkeep" "$P/output/.gitkeep" "$P/previews/.gitkeep"

mkdir -p "$S/QA"
cp qa/ffprobe_summary.txt qa/*_ffprobe.json qa/*_black_freeze.txt "$S/QA/"
cp qa/contact_Santorini_Landscape/contact_sheet.jpg "$S/QA/contact_sheet_landscape.jpg"
cp qa/contact_Santorini_Portrait/contact_sheet.jpg "$S/QA/contact_sheet_portrait.jpg"
[ -d qa/effects ] && cp -r qa/effects "$S/QA/"
cp docs/Final_Quality_Report.md "docs/Περιγραφή_Εργασίας.md" docs/editing_timeline.md docs/asset_sources.md "$S/"
cat > "$S/README.md" <<'EOF'
# Santorini — A Greek Escape · Υποστηρικτικό υλικό

- `Santorini_Travel_Video/` — επεξεργάσιμο project Remotion (χωρίς node_modules)
- `QA/` — ffprobe αναφορές, ανίχνευση μαύρων/παγωμένων καρέ, contact sheets, before/after effects
- `Final_Quality_Report.md` — έλεγχος απαιτήσεων εκφώνησης
- `Περιγραφή_Εργασίας.md` — σύντομη περιγραφή της εργασίας
- `editing_timeline.md`, `asset_sources.md` — χρονολόγιο και πηγές/άδειες

## Αναπαραγωγή

```bash
cd Santorini_Travel_Video
npm ci
npx remotion studio
```

Τελικό render (σε Linux χωρίς GPU προσθέστε `REMOTION_GL=vulkan`):

```bash
npx remotion render src/index.ts SantoriniLandscape output/Santorini_Landscape.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p
npx remotion render src/index.ts SantoriniPortrait output/Santorini_Portrait.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p
```
EOF

# 3. Archives (χωρίς φάκελο-γονέα στο zip των παραδοτέων)
(cd FINAL_SUBMISSION && zip -q -X ../Santorini_Final_Submission.zip Santorini_Landscape.mp4 Santorini_Portrait.mp4)
(cd "$S" && zip -q -r -X ../Santorini_Source_Project.zip . -x '*/node_modules/*' '*.env' '*.DS_Store')

# 4. Έλεγχοι
unzip -tq Santorini_Final_Submission.zip
unzip -tq Santorini_Source_Project.zip
echo "--- Santorini_Final_Submission.zip"; unzip -l Santorini_Final_Submission.zip
echo "--- hashes (output / FINAL_SUBMISSION / zip)"
for n in Santorini_Landscape Santorini_Portrait; do
  a=$(sha256sum "output/$n.mp4" | cut -d' ' -f1)
  b=$(sha256sum "FINAL_SUBMISSION/$n.mp4" | cut -d' ' -f1)
  c=$(unzip -p Santorini_Final_Submission.zip "$n.mp4" | sha256sum | cut -d' ' -f1)
  [ "$a" = "$b" ] && [ "$a" = "$c" ] && echo "$n.mp4 IDENTICAL $a" || { echo "$n.mp4 MISMATCH"; exit 1; }
done
echo "--- έλεγχος για μυστικά / ανεπιθύμητα αρχεία στο source zip"
if unzip -l Santorini_Source_Project.zip | grep -Ei 'node_modules|\.env|credential|secret|api[_-]?key|\.pem$' ; then
  echo "ΒΡΕΘΗΚΑΝ ΑΝΕΠΙΘΥΜΗΤΑ ΑΡΧΕΙΑ"; exit 1
else
  echo "κανένα"
fi
grep -rIl -E 'Authorization: *(Bearer +)?[A-Za-z0-9]{20,}|PEXELS_API_KEY=[A-Za-z0-9]|sk-[A-Za-z0-9]{20}' "$S" && { echo "ΠΙΘΑΝΟ ΜΥΣΤΙΚΟ"; exit 1; } || echo "δεν βρέθηκαν κλειδιά στο περιεχόμενο"
echo "--- source zip: $(unzip -l Santorini_Source_Project.zip | tail -1)"
ls -la FINAL_SUBMISSION Santorini_*.zip
