# DFB-Entdecker-App – Funktionsweise einer Dampflok

## Projektbeschreibung

Diese mobile Web-App ist ein klickbarer Prototyp für die M322-Abschlussarbeit.

Projektkontext:

- DFB-Entdecker-App – Interaktive Erlebnisführung entlang der Furka-Bergstrecke
- Objekt: Funktionsweise einer Dampflok
- Einstieg: QR-Code am Objekt
- Zielgruppe: Besucherinnen und Besucher am 100-Jahre-Fest der Furka-Oberalp-Bahn

Die App erklärt die Funktionsweise einer Dampflokomotive einfach und interaktiv. Besucherinnen und Besucher können auf Hotspots tippen, kurze oder technische Erklärungen lesen, die Sprache wechseln und am Ende ein Quiz lösen.

## Bezug zu M322

Die Umsetzung unterstützt mehrere Kompetenzbänder aus M322:

### Band B – Entwurf

- klarer Screen-Flow: Startscreen → Objektseite → Hotspots → Quiz
- einfache Navigation
- Hilfe-Funktion
- Feedbackmeldungen über aria-live
- konsistente Benennung von Buttons und Bereichen

### Band C – Prototyp

- klickbarer Prototyp mit HTML, CSS und JavaScript
- interaktive Hotspots
- Modal mit Informationstiefen
- Quiz mit direktem Feedback
- localStorage für Fortschritt und Sprache

### Band D – Überprüfung

- separater Usability-Testplan
- Testaufgaben für verschiedene Zielgruppen
- SUS-Kurzfragebogen
- Bereich für erkannte Probleme und Verbesserungsmassnahmen

### Band E – Barrierefreiheit

- semantisches HTML
- Tastaturbedienung
- sichtbarer Fokus
- aria-labels
- aria-live für Statusmeldungen
- Modal mit Fokusmanagement
- Escape-Taste zum Schliessen
- grosse Touchflächen
- keine personenbezogenen Daten

## Funktionen

- Startscreen für QR-Code-Einstieg
- interaktive Objektseite mit SVG-Dampflok
- sechs Hotspots:
  - Feuerbüchse
  - Kessel
  - Dampfdom
  - Zylinder
  - Treibräder
  - Schornstein
- Umschalter zwischen „Kurz erklärt“ und „Technisch vertieft“
- Mehrsprachigkeit Deutsch / Französisch ohne Neuladen
- Quiz mit fünf Fragen
- Fortschrittsanzeige
- Speicherung des Fortschritts im localStorage
- Button zum Zurücksetzen des Fortschritts
- Hilfe-Dialog
- Demo-Karten für weitere Objekte
- barrierearme Bedienung

## Projekt lokal in VS Code starten

1. Projektordner `dfb-entdecker-app` öffnen.
2. Prüfen, ob diese Dateien vorhanden sind:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
   - `accessibility-checklist.md`
   - `usability-testplan.md`
3. In VS Code die Erweiterung **Live Server** installieren.
4. Rechtsklick auf `index.html`.
5. **Open with Live Server** auswählen.
6. Die App öffnet sich im Browser, meistens unter einer Adresse wie:

```text
http://127.0.0.1:5500/index.html