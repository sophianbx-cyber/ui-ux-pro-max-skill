# NUMA MATCHA – One-Page Website

Ruhige, japanisch-minimalistische Markenpräsenz für das Matcha-Café NUMA MATCHA (Bremen).
Reine Info-Seite – **kein Shop, keine Bestellung, keine Reservierung**. Alle CTAs führen zu
Social Media oder „Route planen“.

## Dateien
- `index.html` – die komplette One-Page-Website (Hero, Philosophie, Matcha Grades, Karte, Galerie, Community, Standort, Footer)
- `impressum.html` – Pflicht-Platzhalter (Betreiberdaten eintragen)
- `datenschutz.html` – Pflicht-Platzhalter (geprüfte DSGVO-Erklärung eintragen)
- `assets/` – hier die echten Bilder/Videos ablegen

## Assets einsetzen
Alle Slots sind im `index.html` mit `<!-- HIER: … -->` markiert. Lege die Dateien in `assets/`
und entkommentiere das jeweilige `<img>`/`<video>`/`<iframe>` (der Platzhalter-`<div>` darüber
kann dann entfernt werden).

| Slot | Erwartetes Asset | Dateiname (Vorschlag) |
|------|------------------|-----------------------|
| Hero-Video (Loop) | Drohnen-/Café-Aufnahme | `assets/DJI_20260605_182056_678_video.mp4` (+ Poster `hero-poster.jpg`) |
| Galerie-Video | zweites Video | `assets/IMG_7717.mp4` |
| Philosophie | Interior mit Wandschriftzug | `assets/interior-wandschriftzug.jpg` |
| Matcha Grades ×3 | Matcha-Pulver-Fotos | `assets/matcha-ceremonial.jpg`, `…-super-ceremonial.jpg`, `…-contest.jpg` |
| Galerie ×8 | Getränke- & Interior-Fotos, Menu-/Specials-Grafik | siehe Kommentare in `index.html` |
| Standort | Google-Maps-Embed | `<iframe>` für Herdentorsteinweg 49–50, 28195 Bremen |

> **Tipp:** `.mov` in `.mp4`/`.webm` konvertieren (bessere Web-Kompatibilität & kleinere Dateien).
> Videos komprimieren, Bilder als WebP/JPEG mit `loading="lazy"` (bereits vorbereitet).

## Technik
- HTML + Tailwind (CDN) + wenig Vanilla-JS (Scroll-Reveal, Mobile-Menü, Sticky-Header).
- Fonts: Jost (Brand/Headlines), Inter (Fließtext), Noto Serif JP (抹茶).
- Barrierefrei: Skip-Link, Fokus-States, `alt`-Texte, `prefers-reduced-motion` respektiert.
- Mobile-first, responsive (375 / 768 / 1024 / 1440).

### Vor dem Livegang (DSGVO)
Google Fonts lokal hosten und Google Maps erst nach Consent laden. Tailwind für Produktion
per Build (statt CDN) einbinden.
