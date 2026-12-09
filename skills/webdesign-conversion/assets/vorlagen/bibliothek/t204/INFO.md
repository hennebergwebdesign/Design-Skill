# t204 Planer und Handwerk mit Projektreferenzen

Prinzip nach https://morenolichtmiteffekt.de/ (Lichtplanung für Wohnräume, eigene Aufnahme mit Playwright bei 1440 und 390 Pixel, Seitenlänge gemessen 16858 px bei 1440 und 18483 px bei 390, Abruf am 09.12.2026). Aufbau, Sektionsfolge und Art der Bewegung als Prinzip übernommen, die Seite ist die verbesserte Fassung, nicht die Kopie. Text, Bild, Icon, Logo, Code und Farbe sind eigen. Kein Bild und kein Text der Quelle ist gespeichert.

## Conversion Ziel
Erstgespräch zum eigenen Projekt. Vertrauen entsteht über benannte Projekte (Name, Ort, Raumtyp, Leistung, Ergebnis) und Kundenstimmen mit Projektbezug.

## Analyse der Quelle
Sektionsfolge live: Kopf (fünf Punkte), Held (Aussage, ein Knopf "Zum Erstgespräch", Logos "Bekannt aus"), drei Bereiche (Wohnen, Gewerbe, Gastronomie), Über uns, Projekt im Detail mit Datenblock (Standort, Raumtyp, Leistungsumfang, Zeitraum) und sechs Bildern, drei weitere Fallstudien, Start ins Lichtprojekt (vier Schritte), Steuerung mit Handyoberfläche, Kundenstimmen, Abschlussaufruf mit Telefon, Kontaktformular, FAQ (drei Fragen), Fuß mit Telefon.

| Stärke (als Prinzip übernommen) | Status |
|---|---|
| Projekte tragen Namen und einen Datenblock mit Ort, Raumtyp, Leistung, Zeitraum | beobachtet |
| Vier Schritte "Start ins Lichtprojekt" machen den Weg planbar | beobachtet |
| Eigene Leuchten und Steuerung zeigen Handwerk statt nur Planung | beobachtet |
| Bildfüllende Projektfotos tragen die Seite | beobachtet |

| Lücke nach unseren Maßstäben | Verbesserung in t204 |
|---|---|
| Kein Telefon in Kopfzeile und Held, Nummer erst spät | Telefon in Kopfzeile, Held, Kontakt und Fuß |
| Primärknopf nur im Held, Text in Versalien mit Rand | Gleicher Knopftext in Kopf, Held, drei Projekten, Ablauf und Formular |
| Farbige Akzentwörter in Überschriften | Überschriften einfarbig |
| Formular erst nach dem Abschlussaufruf, FAQ mit drei Fragen nach dem Formular | FAQ mit sechs Einwänden vor dem Formular, Formular mit fünf Feldern und Feldhinweisen |
| Fließtext in Versalien und kleinen Größen | Normale Schreibung, Fließtext mindestens 16 px |
| Kein Ergebnis je Projekt | Aufgabe, Lösung, Ergebnis je Projekt |
| Navigationspunkt "Mallorca" ohne Bezug zum Conversion Ziel | Nur Projekte, Ablauf, Leuchten, Stimmen, Fragen |

Nicht erfasst: Hover, Verhalten bei Zwischenbreiten, Videoinhalte, Zeitverlauf der Bewegung. Die Qualität der Quelle im Feld (Anfragen, Absprung) ist ungemessen.

## Sektionsfolge
Kopf; Held (Aussage, Knopf, Telefon, drei Beispielbelege, Raumzeichnung); Bereiche (drei Karten, erste hervorgehoben); Projekte (Wechsel zwischen drei Projekten, vier weitere als Liste); Ablauf (vier Schritte); Leuchten (Werkstatt, drei Arten); Steuerung (drei Szenen zum Ausprobieren); Stimmen (drei Platzhalter); Fragen (sechs Einwände); Kontakt (fünf Felder, Telefon); Fuß.

## Kernprinzipien
| Prinzip | Status |
|---|---|
| Referenz mit Namen und Datenblock statt Bildergalerie | beobachtet |
| Ablauf in vier Schritten vor dem Formular | beobachtet |
| Handwerk und Steuerung als zweites Standbein | beobachtet |
| Telefon und Erstgespräch in jedem Bildschirm erreichbar | abgeleitet |
| Einwände (Kosten, Dauer, Bestand) vor dem Formular beantworten | abgeleitet |
| Stimmen nur mit Projektbezug | abgeleitet |
| Steuerung ausprobieren statt beschreiben | abgeleitet |

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Held, Bereiche, Ablauf, Stimmen | Einblenden mit Staffel | `data-zeig`, `data-staffel` |
| Steuerung | Lichtgruppen der Zeichnung blenden um | CSS `opacity` mit `--dauer-lang`, `stil.js` setzt `data-szene` |
| Projekte | Wechsel der Tafel | `stil.js` (hidden) |
| Fragen | Pluszeichen dreht sich | CSS `transform` |
| Kopf | Menü als Panel auf dem Handy, Abschnittsanzeige | `bewegung.js` |

Nichts pinnt, nichts läuft in Dauerschleife. Bei reduzierter Bewegung stehen alle Zustände im Endbild. Ohne JavaScript stehen alle Projekte untereinander, die Szenen als Liste, das Menü offen.

## Tokens (marke.css)
`--flaeche`, `--flaeche-alt`, `--flaeche-dunkel`, `--text`, `--text-leise`, `--linie`, `--akzent`, `--akzent-text`, `--schrift-titel` (Schibsted Grotesk), `--schrift-text` (Instrument Sans), `--radius-knopf`, `--radius-karte`, `--radius-bild` (alle 0), `--titel-gewicht`, `--titel-spur`, `--fokus`, `--nacht-grund`, `--text-auf-dunkel`, `--text-leise-dunkel`, `--linie-dunkel`, `--feld-rand`, `--weiss`, `--licht`, `--licht-blass`, `--holz`, `--stoff`, `--wand-dunkel`, `--boden-dunkel`.

## Kontrast (selbst gerechnet, WCAG 2.x Formel)
| Paar | Wert |
|---|---|
| `--text` auf `--flaeche` / `--flaeche-alt` | 15,4 / 13,7 zu 1 |
| `--text-leise` auf `--flaeche` / `--flaeche-alt` / Weiß | 6,6 / 5,9 / 7,4 zu 1 |
| `--akzent-text` auf `--akzent` (Knöpfe) | 9,5 zu 1 |
| `--text` auf `--licht-blass` | 12,6 zu 1 |
| `--text-auf-dunkel` auf `--flaeche-dunkel` | 15,5 zu 1 |
| `--text-leise-dunkel` auf `--flaeche-dunkel` / `--nacht-grund` | 9,0 / 7,7 zu 1 |
| `--akzent` auf `--flaeche-dunkel` / `--nacht-grund` (Fokus, Nummern, Link) | 9,5 / 8,2 zu 1 |
| `--feld-rand` auf Weiß (Bedienelement) | 4,6 zu 1 |
| `--fokus` auf `--flaeche` | 15,9 zu 1 |
Die Knopffläche (Bernstein) hebt sich auf Papier nur schwach ab (unter 3 zu 1), deshalb trägt der Knopf einen 2 px Rand in `--fokus`.

## Hausregeln
Alles eckig (border-radius 0, im Browser gemessen: kein Element mit Rundung), keine Kreise, Marker sind Quadrate, keine Zierlinien, keine Striche vor Überzeilen (es gibt keine Überzeilen), keine Gedankenstriche.

## Geprüft
`bibliothek-conversion.mjs t204` 0 Fehler, 0 Warnungen; `pruefe-striche.mjs`, `pruefe-geschmack.mjs`, `pruefe-motion.mjs` ohne Befund; `bibliothek-abschnitte.mjs --pruefen` 0 Befunde. Browserlauf (Chromium, file://) bei 390 und 1440 Pixel, normal und mit reduzierter Bewegung: kein Überlauf, keine Konsolenfehler, Tab Durchlauf mit sichtbarem Fokusring (3 px).

## Offen
* Echte Fotos der Projekte (siehe BILDER.md), echte Stimmen, echte Zahlen. Alles Beispielwerte (`data-beispiel`).
* Formular sendet nichts, Turnstile, Versand und Datenschutztexte baut der Bauablauf.
* Ungemessen: Ladezeit, Screenreader, echte Geräte, Conversion Wirkung, Lauf ohne JavaScript nur über die CSS Regeln begründet, nicht im Browser mit abgeschaltetem JavaScript gemessen.
* Das Kontrollkästchen im Formular ist 24 px, die zugehörige Beschriftung als Zielfläche 44 px hoch.
