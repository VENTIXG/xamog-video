# CLAUDE.md — Santorini_Travel_Video

Μικρό εκπαιδευτικό project Remotion (4.0.549) για ταξιδιωτικό βίντεο 54 s.
Κράτα το απλό: χωρίς backend, βάση δεδομένων ή μεγάλο test framework.

## Κανόνες

- Μόνο **πραγματικό** footage Σαντορίνης από νόμιμες πηγές (Pexels, Pixabay,
  Wikimedia Commons). Ποτέ AI/συνθετικό υλικό, placeholders, Ken Burns σε
  φωτογραφίες ή υλικό από άλλα νησιά. Ποτέ παράκαμψη Cloudflare/CAPTCHA/rate limits.
- Τα πρωτότυπα στο `public/assets/footage/original/` δεν τροποποιούνται.
  Επεξεργασμένα αρχεία μόνο μέσω `scripts/process-footage.sh`.
- Η διάρκεια πρέπει να είναι ακριβώς **1350 καρέ στα 25 fps**. Το
  `src/timeline.ts` ελέγχει: Σ(durationInFrames) − Σ(επικαλύψεις μεταβάσεων).
  Όταν αλλάζεις διάρκεια πλάνου ή μετάβασης, ενημέρωσε και το
  `docs/editing_timeline.md` και τη λίστα καρέ στο `scripts/inspect-render.sh`.
- Και οι δύο συνθέσεις χρησιμοποιούν το ίδιο `SHOTS`· το κάδρο ορίζεται ανά
  format στο `framing.landscape` / `framing.portrait` (x, y ∈ 0…1, zoom ≥ 1).
- Τεκμηρίωση στα ελληνικά, σύντομη.

## Εντολές

- Type check: `npx tsc --noEmit`
- Συνθέσεις: `npx remotion compositions`
- Studio: `npx remotion studio`
- Previews: `bash scripts/render-previews.sh`

## Περιβάλλον cloud (headless Linux, χωρίς GPU)

- Το `remotion.media` μπορεί να είναι μπλοκαρισμένο:
  `REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell`
- Το `colorCorrection()` βγάζει μαύρο με `angle`/`swangle`/`egl` — χρησιμοποίησε
  `REMOTION_GL=vulkan`.
- Το έτοιμο `vignette()` του @remotion/effects βγάζει μαύρο σε κάθε backend εδώ·
  γι' αυτό υπάρχει το `src/effects/softVignette.ts` (Canvas 2D).
- Full render 1920×1080 με πραγματικό 4K footage: ~50 λεπτά ανά σύνθεση (4 πυρήνες).
- Το `remotion.config.ts` ορίζει `setColorSpace('bt709')`· χωρίς αυτό η έξοδος βγαίνει yuvj420p
  (full range) αντί για yuv420p.
- Οι πηγές 24 fps επιταχύνονται σε 25 fps (setpts) — όχι διπλά καρέ· η πηγή 60 fps → 50 fps για slow motion 0.5×.
