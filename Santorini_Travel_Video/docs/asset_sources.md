# Πηγές υλικού (footage) — SANTORINI · A Greek Escape

> **Κατάσταση: ΔΕΝ ΕΧΕΙ ΓΙΝΕΙ ΑΚΟΜΗ ΛΗΨΗ ΥΛΙΚΟΥ (BLOCKED).**
> Ο φάκελος `public/assets/footage/original/` είναι κενός. Δεν υπάρχει κανένα
> πλάνο, placeholder ή συνθετικό υλικό στο production edit.
> Οι στήλες «Δημιουργός», «Codec / ανάλυση / fps / διάρκεια» συμπληρώνονται
> **μόνο** από τα πραγματικά δεδομένα (Pexels API / σελίδα πηγής και ffprobe)
> μετά τη λήψη — δεν έχουν συμπληρωθεί με εικασίες.

## Γιατί δεν έγινε λήψη (8/12/2026)

| Πηγή | Τι δοκιμάστηκε | Αποτέλεσμα |
| --- | --- | --- |
| Σελίδες pexels.com / pixabay.com | Αίτημα HTTP από το cloud περιβάλλον | Cloudflare «Just a moment…» (bot challenge) — δεν παρακάμφθηκε |
| Pexels API (`api.pexels.com`) | Επίσημο API | 401 «Invalid API key» — δεν υπάρχει διαθέσιμο κλειδί API |
| Pixabay API | — | Απαιτεί κλειδί API (παράμετρος `key`) — δεν υπάρχει |
| Wikimedia Commons API | Αναζήτηση `Santorini filetype:video` | 429 Too Many Requests (rate limit) σε κάθε προσπάθεια — δεν παρακάμφθηκε |

Δεν χρησιμοποιήθηκε κανένας ανεπίσημος scraper, καμία παράκαμψη CAPTCHA/Cloudflare
και καμία «μαντεμένη» διεύθυνση αρχείου.

## Δεύτερη προσπάθεια (Φάση 2) — Wikimedia Commons

Οι σελίδες αναζήτησης του Commons (HTML) λειτούργησαν. Βρέθηκαν τα εξής
αρχεία, αλλά η λήψη από το `upload.wikimedia.org` απαντά επίσης **429 Too Many
Requests**, οπότε δεν κατέβηκε κανένα:

| Αρχείο Commons | Περιεχόμενο / κατηγορία | Άδεια | Ανάλυση, διάρκεια | Καταλληλότητα |
| --- | --- | --- | --- | --- |
| [Blue Star Delos 1.webm](https://commons.wikimedia.org/wiki/File:Blue_Star_Delos_1.webm) | Πλοίο στο λιμάνι Αθηνιός (Σαντορίνη) | CC BY-SA 4.0 | 1280×720, 24 s | πιθανό πλάνο λιμανιού |
| [Blue Star Delos 2.webm](https://commons.wikimedia.org/wiki/File:Blue_Star_Delos_2.webm) | Πλοίο στο λιμάνι Αθηνιός (Σαντορίνη) | CC BY-SA 4.0 | 1280×720, 40 s | πιθανό πλάνο λιμανιού |
| [Les chats de l'ile de Santorin](https://commons.wikimedia.org/wiki/File:Les_chats_de_l%27ile_de_Santorin_-_The_cats_of_Santorini_Island.webm) | Γάτες της Σαντορίνης (μοντάζ) | CC BY 3.0 | 1280×720, 3:05 | πιθανά πλάνα δρόμων/λεπτομερειών |
| [Prehistoric Town of Akrotiri, Greece](https://commons.wikimedia.org/wiki/File:Prehistoric_Town_of_Akrotiri_,_Greece.webm) | Ακρωτήρι (Le Monde en Vidéo), με μουσική | CC BY 3.0 | 3840×2160, 3:39 | να ελεγχθεί |
| [Zero-project - Santorini (HD 1080)](https://commons.wikimedia.org/wiki/File:Zero-project_-_Santorini_(HD_1080).webm) | Μουσικό βίντεο «Santorini» (2008) | CC BY 4.0 | 1920×1080, 3:39 | άγνωστο αν είναι πραγματικό footage |
| ~~Oia monastery 122014.webm~~ | **Μονή της Oia στην Ισπανία (Γαλικία)** | CC BY-SA 3.0 | 3840×2160 | **ΑΠΟΡΡΙΠΤΕΤΑΙ — δεν είναι Σαντορίνη** |

## Υποψήφια πλάνα (προεπιλεγμένα από τον χρήστη)

Τοπικό όνομα αρχείου = όνομα με το οποίο πρέπει να αποθηκευτεί το **πρωτότυπο**
στο `public/assets/footage/original/`.

| # | Προτεινόμενη θέση | Σελίδα πηγής | Asset ID | Αναμενόμενη άδεια | Τοπικό αρχείο |
| --- | --- | --- | --- | --- | --- |
| 01 | Shot 01 — εναρκτήριο drone καλντέρας | https://www.pexels.com/video/caldera-drone-flight-on-santorini-20307679/ | Pexels 20307679 | Pexels License | `pexels_20307679.mp4` |
| 02 | Shot 02 — Οία, αρχιτεκτονική | https://www.pexels.com/video/stunning-aerial-view-of-oia-santorini-s-iconic-architecture-32320844/ | Pexels 32320844 | Pexels License | `pexels_32320844.mp4` |
| 03 | Shot 03 — στενά (ground level) | https://www.pexels.com/video/strolling-through-santorini-s-charming-streets-32329161/ | Pexels 32329161 | Pexels License | `pexels_32329161.mp4` |
| 04 | Shot 04 — σοκάκι με λουλούδια | https://www.pexels.com/video/charming-mediterranean-alley-with-floral-arch-32320635/ | Pexels 32320635 | Pexels License | `pexels_32320635.mp4` |
| 05 | Εφεδρικό — Κάστρο Οίας | https://www.pexels.com/video/castle-on-oia-santorini-20640359/ | Pexels 20640359 | Pexels License | `pexels_20640359.mp4` |
| 06 | Shot 06 — λιμάνι | https://pixabay.com/videos/port-santorini-sea-caldera-124393/ | Pixabay 124393 | Pixabay Content License | `pixabay_124393.mp4` |
| 07 | Εφεδρικό — Αμμούδι, ηλιοβασίλεμα | https://www.pexels.com/video/charming-sunset-view-of-amoudi-santorini-34712471/ | Pexels 34712471 | Pexels License | `pexels_34712471.mp4` |
| 08 | Shot 08 — ηλιοβασίλεμα Οίας | https://www.pexels.com/video/stunning-santorini-sunset-over-oia-s-white-houses-32558787/ | Pexels 32558787 | Pexels License | `pexels_32558787.mp4` |
| 09 | Shot 07 — άνθρωποι στο ηλιοβασίλεμα | https://www.pexels.com/video/people-celebrating-the-sunset-in-santorini-6554524/ | Pexels 6554524 | Pexels License | `pexels_6554524.mp4` |
| 10 | Εφεδρικό — timelapse ηλιοβασιλέματος | https://www.pexels.com/video/breathtaking-timelapse-of-santorini-at-sunset-33410459/ | Pexels 33410459 | Pexels License | `pexels_33410459.mp4` |
| 11 | Shot 05 — καλντέρα | https://www.pexels.com/video/santorini-caldera-28528003/ | Pexels 28528003 | Pexels License | `pexels_28528003.mp4` |
| 12 | Εφεδρικό — χωριό στον γκρεμό | https://www.pexels.com/video/drone-view-of-santorini-s-cliffside-village-37902026/ | Pexels 37902026 | Pexels License | `pexels_37902026.mp4` |

Άδειες (να επιβεβαιωθούν στη σελίδα κάθε αρχείου κατά τη λήψη):
- Pexels License: https://www.pexels.com/license/
- Pixabay Content License: https://pixabay.com/service/license-summary/

Η αντιστοίχιση σε πλάνα είναι **προσωρινή**: θα επιβεβαιωθεί ή θα αλλάξει μετά
τον έλεγχο του πραγματικού περιεχομένου (contact sheet), της ανάλυσης, της
διάρκειας και της δυνατότητας κάθετου κάδρου.

## Επιλεγμένο υλικό (συμπληρώνεται μετά τη λήψη)

| Πλάνο | Τοπικό αρχείο | Δημιουργός | Πηγή | Άδεια | Codec | Ανάλυση | fps | Διάρκεια | Μέγεθος | Τοποθεσία |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — | — | — | — | — |

## Μουσική

Δεν χρησιμοποιείται μουσική (προαιρετική κατά την εκφώνηση). Οι πηγές
αδειοδοτημένης μουσικής (π.χ. Pixabay Music) ήταν επίσης μη προσβάσιμες από το
περιβάλλον εργασίας.
