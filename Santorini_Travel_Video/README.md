# SANTORINI — A Greek Escape

Ταξιδιωτικό βίντεο 54 δευτερολέπτων για την εργασία εξαμήνου
«Ηλεκτρονική Επεξεργασία Κινούμενης Εικόνας – Video» (ΣΑΕΚ Σιβιτανιδείου).
Υλοποίηση με Remotion (React + TypeScript), FFmpeg και πραγματικό footage
από Pexels / Pixabay.

| Σύνθεση | Ανάλυση | Λόγος | fps | Καρέ |
| --- | --- | --- | --- | --- |
| `SantoriniLandscape` | 1920 × 1080 | 16:9 | 25 | 1350 (54 s) |
| `SantoriniPortrait` | 1080 × 1920 | 9:16 | 25 | 1350 (54 s) |

## Κατάσταση

Η Φάση 1 είναι **μερικώς ολοκληρωμένη**: το project, το χρονολόγιο, οι μεταβάσεις,
τα effects και οι τίτλοι είναι έτοιμα και ελεγμένα, αλλά **το πραγματικό footage
δεν έχει ληφθεί** (βλ. `docs/phase1_report.md` και `docs/asset_sources.md`).
Χωρίς footage δεν αποδίδεται κανένα production preview.

## Δομή

```
src/
  Root.tsx              δύο συνθέσεις (οριζόντια / κάθετη)
  TravelFilm.tsx        TransitionSeries με τα πλάνα, τίτλοι, τελικό fade
  timeline.ts           κοινά μεταδεδομένα πλάνων + έλεγχος διάρκειας 1350 καρέ
  config.ts             fps, διαστάσεις, γραμματοσειρές
  components/ShotClip   βίντεο με cover-crop ανά format, grading, vignette
  components/Titles     εναρκτήριος / τελικός τίτλος
  components/dipToBlack μετάβαση «dip to black»
  effects/softVignette  vignette effect (Canvas 2D)
public/assets/footage/original   πρωτότυπα αρχεία (δεν αλλάζουν, εκτός git)
public/assets/footage/processed  κομμένα αρχεία 25 fps (εκτός git)
scripts/                έλεγχος footage, επεξεργασία, previews, contact sheets
docs/                   πηγές, χρονολόγιο, αναφορά Φάσης 1
```

## Ροή εργασίας

```bash
npm install
```

1. Αποθηκεύστε τα πρωτότυπα αρχεία στο `public/assets/footage/original/`
   με τα ονόματα του `docs/asset_sources.md` (π.χ. `pexels_20307679.mp4`).
2. Έλεγχος (ffprobe, αποκωδικοποίηση, contact sheet):

```bash
npm run footage:verify
```

3. Ρυθμίστε τους χρόνους έναρξης στο `scripts/process-footage.sh`, μετά:

```bash
npm run footage:process
```

4. Ρυθμίστε κάδρα / grading στο `src/timeline.ts` και ελέγξτε στο Studio:

```bash
npm run studio
```

5. Πλήρη previews μισής ανάλυσης:

```bash
npm run previews
```

### Render σε Linux χωρίς κάρτα γραφικών

Τα effects χρειάζονται WebGL/WebGPU. Σε headless Linux:

```bash
REMOTION_GL=vulkan npm run previews
```

Αν δεν είναι προσβάσιμο το `remotion.media` (λήψη Chrome Headless Shell),
ορίστε τοπικό Chromium με `REMOTION_BROWSER=/path/to/chrome-headless-shell`.
