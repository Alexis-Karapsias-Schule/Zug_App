# DFB-Entdecker-App – Funktionsweise einer Dampflok

**Modul:** M322 – Benutzerschnittstellen entwerfen und implementieren
**Projekt:** DFB-Entdecker-App – Interaktive Erlebnisführung entlang der Furka-Bergstrecke
**Stand:** Juni 2026

## Projektbeschreibung

Diese mobile Web-App ist ein klickbarer Prototyp für die M322-Abschlussarbeit.

- Objekt: Funktionsweise einer Dampflok
- Einstieg: QR-Code am Objekt
- Zielgruppe: Besucherinnen und Besucher am 100-Jahre-Fest der Furka-Oberalp-Bahn

Die App erklärt die Funktionsweise einer Dampflokomotive einfach und interaktiv:
Auf Hotspots tippen, kurze oder technische Erklärungen lesen, die Sprache wechseln,
ein Quiz lösen und Feedback geben.

Die vollständige Projektdokumentation (Kompetenzbänder A–E, Tests, KI-Einsatz)
liegt als separates Word-Dokument bei. Diese README beschreibt nur den Prototyp.

## Funktionen

- Startscreen für den QR-Code-Einstieg: Hero-Illustration, Titel, ein Satz Begrüssung,
  ein klarer Primärbutton («Erkundung starten»)
- interaktive Objektseite mit Schnittzeichnung der Dampflok (`image/image.png`) und
  neun Hotspots: Schornstein, Rauchkammer, Wasserdampf, Heiz- und Rauchrohre, Wasser,
  Feuerbüchse, Kolben, Kuppelrad, Antriebsrad
- Detail-Dialog (Modal) mit zwei Informationstiefen: «Kurz erklärt» / «Technisch vertieft»
- Quiz mit acht Fragen, Punktestand, Serie und Sterne-Ergebnis; Prozent-Ring im Resultat;
  bei acht von acht richtigen Antworten erscheint ein Belohnungsbild (`image/perfect.jpg`)
- Fortschrittsanzeige mit Balken und Entdecker-Badge, Button zum Zurücksetzen
- Sprachwahl als ausklappbares Menü im Kopfbereich (platzsparend auf dem Smartphone):
  Deutsch, Französisch, Italienisch, Englisch – Wechsel ohne Neuladen
- Hilfe-Bereich mit Schritt-für-Schritt-Anleitung
- kompaktes Feedback-Formular im Hilfe-Bereich: Daumen-Bewertung (Pflichtfeld *),
  bedingte Folgefrage je nach Bewertung, optionales Besuchsdatum (Format TT.MM.JJJJ)
  mit Validierung, Kommentar mit Zeichenzähler. Prototyp ohne Backend – es werden
  keine Daten gespeichert oder gesendet.
- robuste Speicherung von Fortschritt und Sprache: nutzt `localStorage`, weicht bei
  blockiertem Storage (z. B. Privatmodus) automatisch auf einen In-Memory-Speicher aus

## Gestaltung nach dem CD-Manual der DFB (V1.6)

- Primärfarben (nur voll eingesetzt): Furka Blau `#143A84` (Primäraktionen, aktive
  Zustände, Fokus), Furka Grün `#124E33` (Erfolg/Fortschritt), Furka Rot `#A31A1B`
  (nur Fehler), Furka Gold `#FEC905` (Auszeichnung, z. B. geöffneter Hotspot, Sterne)
- Sekundärfarben als ruhige Flächen: Gletscher (Hintergrund), Salbei (Hinweise/Erfolg)
- Typografie nach CD-Logik: Überschriften und UI-Elemente in Versalien mit leichter
  Sperrung (DIN-Condensed-Schriftkette, freie Ersatzschrift Oswald), Serifenschrift
  für Fliesstext (Kepler-Ersatz Georgia)
- kein Logo – im touristischen Bereich gemäss CD über Farbwelt/Typografie erkennbar
- alle Farbkombinationen WCAG-AA-geprüft (Kontraste 4,8:1 bis 14,4:1)

## Barrierefreiheit (Auswahl)

- semantisches HTML, vollständige Tastaturbedienung, sichtbarer Fokus (Doppelring)
- `aria-label` für interaktive Elemente, `aria-live` für Statusmeldungen,
  `role="progressbar"` für den Fortschritt, Fehlermeldungen mit `role="alert"`
- Modal mit Fokus-Trap und Escape zum Schliessen
- grosse Touchflächen (mindestens 44 × 44 px), `touch-action: manipulation`
- respektiert `prefers-reduced-motion`
- keine personenbezogenen Daten

## Sprachen

Die Inhalte liegen vollständig in vier Sprachen vor (je 67 Texte, 9 Hotspots mit zwei
Informationstiefen, 8 Quizfragen): Deutsch (DE), Französisch (FR), Italienisch (IT)
und Englisch (EN). Die Aufgabenstellung verlangt mindestens Deutsch und Französisch;
Italienisch und Englisch sind optional ergänzt.

## Projektdateien

- `index.html`
- `style.css`
- `script.js`
- `image/image.png` (Schnittzeichnung der Lok)
- `image/hero.png` (Hero-Illustration in CD-Farbwelt)
- `image/perfect.jpg` (Belohnungsbild bei perfektem Quiz)
- `README.md`

## Projekt lokal in VS Code starten

1. Projektordner `dfb-entdecker-app` öffnen.
2. Prüfen, ob die oben genannten Dateien vorhanden sind.
3. In VS Code die Erweiterung **Live Server** installieren.
4. Rechtsklick auf `index.html`.
5. **Open with Live Server** auswählen.
6. Die App öffnet sich im Browser, meistens unter einer Adresse wie:

```text
http://127.0.0.1:5500/index.html
```

Hinweis: Für die Schrift Oswald wird Google Fonts eingebunden; ohne Internet greift
automatisch die Ersatzschrift (Arial Narrow), die App funktioniert vollständig offline.