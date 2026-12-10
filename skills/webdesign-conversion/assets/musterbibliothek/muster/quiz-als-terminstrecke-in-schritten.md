---
id: quiz-als-terminstrecke-in-schritten
name: Termin über ein Quiz in Schritten statt eines langen Formulars
kategorie: forms
sektionstyp: [forms, interactive]
tags: [quiz, schritte, terminstrecke, auswahl, fortschritt]
stil: [clean, corporate]
branchenbezug: [beratung, agentur, coaching, b2b]
ux_zweck: Wer ein Gespräch will, beantwortet erst leichte Auswahlfragen und gibt Name und Mail erst am Ende an
conversion_zweck: senkt die Einstiegshürde, qualifiziert nebenbei und holt Kontaktdaten erst nach einer Zusage ab
responsiv: unbekannt, nur HTML Stand und Sektionsbilder bei 1440 Pixel erfasst
komplexitaet: mittel
barrierefreiheit: Jeder Schritt hat Überschrift und Fortschrittsangabe als Text, Fokus springt in den neuen Schritt, Fehlertext steht am Feld, ohne JavaScript stehen alle Schritte untereinander
verwandt: [foerderrechner-in-drei-fragen, faq-zweispaltig-mit-kontaktausweg]
quelle_url: https://agentur-consulting.de/
quelle_erfasst: 2026-12-10
konfidenz: mittel
freigabe: global
aufgenommen: 2026-12-10
---

# Termin über ein Quiz in Schritten statt eines langen Formulars

## Prinzip

Zwei bis drei Auswahlkarten (Wer beschreibt dich am besten? Wie groß ist das Team? Was ist das Ziel?) mit Fortschrittsbalken, erst der letzte Schritt fragt nach Name und E-Mail. Die Antworten gehen mit der Anfrage mit.

## Warum es wirkt

Eine Auswahl ist leichter als ein Feld, und wer einmal gewählt hat, führt zu Ende (Verpflichtung durch kleine Schritte). Die ersten Antworten sind Wissen für das Gespräch, ohne dass jemand ein Formular ausfüllt.

## Belege

| Aussage | Beleg |
|---|---|
| Quiz "Was beschreibt dich am besten?" als Terminstrecke | beobachtet, Startseite, Leitfaden und CRM Seite |
| Terminstrecke steht direkt vor den Einwänden | beobachtet, Startseite, Abschnitt vor dem FAQ |
| vier Schritte mit Fortschrittsbalken und Meldung statt Versand | abgeleitet, Umsetzung in t301 und t303 |
| Wirkung auf Abschlussquote | unbekannt |
| Verhalten bei 390 Pixel | unbekannt |

## Umsetzung

- Auswahlkarten als `input type="radio"` mit sichtbarem Label, nicht als reine Klickflächen.
- Fortschritt als Text ("Schritt 2 von 4") und Balken, Fokus in die Überschrift des neuen Schritts.
- Telefonfeld nur, wenn es wirklich gebraucht wird, E-Mail mit Feldhinweis ("Dorthin schicken wir die Bestätigung").
- Versand, Spamschutz und Bestätigung baut der Bauablauf, die Vorlage sendet nichts.
- Umgesetzt in Vorlage t301 und t303 der Template Bibliothek.

## Was nicht übernommen wird

Fragen, Wortlaut und Auswahltexte der Referenz. Die Fragen im Muster sind Beispiele.
