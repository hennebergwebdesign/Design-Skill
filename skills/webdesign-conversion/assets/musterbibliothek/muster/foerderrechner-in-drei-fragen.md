---
id: foerderrechner-in-drei-fragen
name: Förderrechner in drei Fragen mit Ergebnisspanne
kategorie: interactive
sektionstyp: [interactive, pricing]
tags: [rechner, foerderung, schritte, ergebnis, beispielrechnung]
stil: [clean, technical-mono]
branchenbezug: [weiterbildung, beratung, b2b]
ux_zweck: Der Besucher erfährt in einer Minute, ob und wie hoch eine Förderung für ihn ausfallen kann
conversion_zweck: macht aus einer abstrakten Förderaussage eine eigene Zahl und führt mit dieser Zahl ins Gespräch
responsiv: unbekannt, nur HTML Stand und Sektionsbilder bei 1440 Pixel erfasst
komplexitaet: mittel
barrierefreiheit: Fragen sind Radiogruppen mit Fieldset und Legende, Ergebnis steht in einer Live Region, Schätzung ist als solche gekennzeichnet, ohne JavaScript stehen alle Fragen untereinander
verwandt: [quiz-als-terminstrecke-in-schritten, problem-grosse-zahl-mit-quelle]
quelle_url: https://agentur-consulting.de/qcg-foerderung
quelle_erfasst: 2026-12-10
konfidenz: mittel
freigabe: global
aufgenommen: 2026-12-10
---

# Förderrechner in drei Fragen mit Ergebnisspanne

## Prinzip

Direkt unter dem Held stehen drei Auswahlfragen (Größe, Personen, weitere Merkmale). Danach erscheint eine Spanne, etwa "bis zu X Prozent von Y Euro", mit Beispielrechnung und einem Knopf ins Gespräch. Das Ergebnis ist ausdrücklich unverbindlich.

## Warum es wirkt

Eine allgemeine Förderquote ist eine Behauptung, die eigene Zahl ist ein Ergebnis. Wer sie selbst errechnet hat, glaubt sie und nimmt sie mit ins Gespräch. Der Rechner ersetzt eine Tabelle, die kaum jemand liest.

## Belege

| Aussage | Beleg |
|---|---|
| Rechner in Schritten direkt nach dem Held | beobachtet, Abschnitt 3 mit den Schritten "Wie groß ist dein Unternehmen?" |
| Rechenregeln und Rechtsgrundlage der Referenz | unbekannt, nicht ausgewertet, die Werte in t304 sind eigene Beispiele |
| Ergebnis als Spanne mit Beispielrechnung | abgeleitet, eigene Gestaltung in t304 |
| Wirkung auf Anfragen | unbekannt |
| Verhalten bei 390 Pixel | unbekannt |

## Umsetzung

- Alle Werte (Quoten, Kosten, Fristen) in einer Konstante am Anfang des Skripts, mit Quelle und Stand im Kommentar.
- Ergebnis immer mit Hinweis "Schätzung, keine Zusage", keine Garantie der Förderung.
- Werte vor Livegang gegen die Rechtslage und die Bedingungen des Trägers prüfen lassen.
- Mobil: eine Frage pro Bildschirm, Ergebnis als Karte.
- Umgesetzt in Vorlage t304 der Template Bibliothek.

## Was nicht übernommen wird

Fragen, Quoten, Rechenwerte und Texte der Referenz. Im Muster stehen nur Beispielwerte.
