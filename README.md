# Die KI-Revolution

Eine Aufklärungs-Website über die Künstliche-Intelligenz-Revolution — *„Wie weit wird
die Zukunft durch KI beeinflusst?"*

Inhaltlich basiert die Seite auf der Präsentation und dem Handout von **Michl Jülich**
und **Leo Lin** (PMHS Balingen · Technisches Gymnasium 11/4 GGK · 08.05.2026).

## Inhalt

| Abschnitt | Thema |
|-----------|-------|
| 01 Grundlagen | Was ist eine technologische Revolution? (Zeitleiste der 4 Revolutionen) |
| 02 Gesundheitswesen | Diagnostik, personalisierte Therapie, Medikamentenforschung |
| 03 Wissenschaft & Forschung | AlphaFold, Datenauswertung, 3R-Prinzip, Wissensmanagement |
| 03 Raumfahrt | Exoplaneten, autonome Rover, Trajektorien, SETI |
| 04 Risiken & Kritik | Chancen vs. Risiken |
| 05 Fazit | Die Zukunft ist jetzt |
| Quellen | Vollständiges Quellenverzeichnis |

## Design & Technik

- **Minimalistisch-futuristisch**: dunkles Grundthema mit Cyan/Blau-Akzenten,
  Glasflächen, Grid-Hintergrund und animiertem neuronalem Netz im Hero.
- **Grafiken**: animiertes Balkendiagramm (Wirkstoffentwicklung), logarithmischer
  AlphaFold-Vergleich, radiales 3R-Diagramm, interaktive Zeitleiste, Zähler-Animationen.
- **Bilder**: handgezeichnete, gestochen scharfe Inline-SVG-Illustrationen (keine
  externen Bild-Abhängigkeiten).
- **Hell/Dunkel-Umschalter**, Scroll-Fortschritt, Reveal-Animationen, responsiv.
- **Barrierefrei**: `prefers-reduced-motion` wird respektiert; Diagramme haben
  Legenden und direkte Wertebeschriftungen (Farbe ist nie die einzige Information).

Reines HTML/CSS/JS ohne Build-Schritt. Nur die Web-Fonts werden von Google Fonts
geladen; ohne Netz greifen System-Schriften.

## Lokal ansehen

```bash
# einfach index.html im Browser öffnen — oder:
python3 -m http.server 8000   # dann http://localhost:8000
```

## Struktur

```
index.html      # Inhalt & Struktur
css/styles.css  # Design-System (Design-Tokens, Layout, Komponenten)
js/main.js      # Animationen, Diagramme, Interaktion
```

## Quellen

Alle inhaltlichen Aussagen sind im Abschnitt **Quellen** der Website belegt
(u. a. McKinsey, DeepMind/Nature, Insilico Medicine, EU-Kommission/NC3Rs, CERN,
NASA, AI Now Institute, BMBF). Ergänzende Zusatzinformationen (vierte industrielle
Revolution, Nobelpreis für Chemie 2024) sind mit ◇ markiert und ebenfalls belegt.
