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
- **HTML + lokal gebautes Tailwind** (`assets/app.css`) – kein CDN, funktioniert offline.
- **Animationen:** GSAP + ScrollTrigger (Scroll-Reveals, Hero-Aufbau, Parallax) & Lenis
  (butterweiches Smooth-Scrolling) – lokal gebündelt in `assets/vendor/`.
- **Fonts self-hosted** (`assets/fonts/`): Jost (Brand/Headlines), Inter (Fließtext);
  抹茶 nutzt die System-Serifenschrift (kein Extra-Download).
- Barrierefrei: Skip-Link, Fokus-States, `alt`-Texte, `prefers-reduced-motion` respektiert
  (dann keine Animation, kein Lenis, alle Inhalte sofort sichtbar).
- Mobile-first, responsive (375 / 768 / 1024 / 1440). Parallax nur ab ≥768px (Performance).

## Entwicklung / Build
Nur nötig, wenn du **CSS-Klassen im HTML** änderst (Tailwind muss dann neu bauen):

```bash
npm install        # einmalig
npm run build      # baut assets/app.css neu
npm run watch      # baut bei jeder Änderung automatisch
```

`node_modules/` ist nicht eingecheckt; die fertigen `assets/app.css`, `assets/vendor/*`
und `assets/fonts/*` liegen im Repo – die Seite läuft also ohne Build direkt aus `index.html`.

### Animations-Feintuning (GSAP)
Timing lässt sich unten im `<script>` von `index.html` justieren:
- **Scroll-Reveals langsamer/weicher:** `duration` (aktuell `1.1`) erhöhen, `ease: 'power2.out'`.
- **Stagger (Wellen-Versatz) reduzieren:** `stagger` (aktuell `0.13`) verkleinern.
- **Parallax subtiler:** `yPercent` beim Hero (`18`) bzw. bei `.asset-slot` (`±4`) verringern.

### Vor dem Livegang (DSGVO)
Fonts & Tailwind sind bereits lokal (✓). Google Maps erst nach Consent laden.
