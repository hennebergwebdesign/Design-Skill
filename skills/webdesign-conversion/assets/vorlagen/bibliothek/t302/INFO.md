# t302 Beratung Leistungsseite mit Stufenmodell

Prinzip nach https://agentur-consulting.de/consulting/mentoring-fuer-agenturen und https://agentur-consulting.de/dienstleistungen (Leistungsseite eines Mentorings und Übersicht der Leistungen nach Wachstumsphase, eigene Aufnahme des abrufbaren HTML Standes und der Sektionen am 2026-12-10, robots.txt erlaubt den Abruf, ganze Sitemap mit 542 Seiten gelesen), als Aufbau, Raster, Sektionsfolge, Dichte und Art des Inhalts nachgebaut. Text, Bild, Icon, Logo, Marke, Code, Schrift und Farbe sind eigen (That's it. Design). Kein Bild und kein Text der Referenz ist gespeichert oder übernommen. Beispielbranche: Beratung für Agenturen unter dem Platzhalter Markenname.

## Kernprinzipien (aus der Referenz herausgearbeitet)
| Prinzip | Beleg | Status |
|---|---|---|
| Eine Leistungsseite folgt immer derselben Folge: Felder, Ablauf, Einblick, Berater, Arbeitsergebnisse, Ergebnisse, Passt oder passt nicht, FAQ, nächster Schritt | 11 Abschnitte der Mentoringseite in dieser Reihenfolge | beobachtet |
| Beratungsfelder bilden einen eigenen Abschnitt gleich nach dem Held, jedes Feld mit kurzem Text | Abschnitt Beratungsfelder mit rund 220 Wörtern | beobachtet |
| Der Ablauf heißt Analyse, Fahrplan, Umsetzung, Steuerung (vier Schritte) | Abschnitt 'So läuft das Mandat' | beobachtet |
| Auf der Übersichtsseite wird je Wachstumsphase ein eigenes Programm gezeigt, mit Eckdaten | Abschnitt 'Ein Service pro Wachstumsphase' mit rund 570 Wörtern, Zahlen 5 k bis 100 k | beobachtet |
| Ehrliche Eignung: Passt, wenn, und Passt nicht, wenn | Abschnitt mit zwei Listen | beobachtet |
| Der Abschluss ist ein kurzer Satz mit einem Knopf, vorher steht das FAQ | Abschnitt 'Nächster Schritt' mit rund 29 Wörtern | beobachtet |
| Wirkung der Bewegung | statischer HTML Stand | unbekannt |

Nicht erfasst: Zeitverlauf der Bewegung, Hover, Verhalten bei Zwischenbreiten, genaue Maße und Schriftgrößen der Referenz (nur statischer HTML Stand und Sektionsbilder bei 1440 Pixel).

## Eignung
Beratende Leistungen (Mentoring, Coaching, Consulting) mit mehreren Programmen je Phase des Kunden, verkauft über ein Erstgespräch. Funktioniert, wenn ein fester Berater benannt werden kann und Arbeitsergebnisse zeigbar sind. Ansprache im Du. Preise nennen, sobald sie feststehen, kein 'auf Anfrage' ohne Grund.

## Sektionsfolge
Schwebende Kopfleiste mit Telefon; Held mit Bildgruppe und Zahlenkarte; sechs Beratungsfelder; vier Phasen mit Arbeitsergebnissen; These mit Wortlicht und drei Säulen; Stufenmodell (Zeilen je Programm); drei Berater; drei Fallkarten; Passt und passt nicht; Fragen (fünf); Abschlussfläche in Gold mit Telefon; Fuß mit Newsletter.

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Alle Abschnitte | Einblenden und Staffeln | `data-zeig`, `data-staffel` |
| Held, Zahlenkarte | Zahlen zählen hoch | `data-zaehle` |
| These | Wörter hellen beim Scrollen von leise auf voll auf | `data-licht` (Wortlicht), bei reduzierter Bewegung sofort voll |

Nichts pinnt, deshalb gibt es kein Scroll Budget zu verwalten. Bei reduzierter Bewegung stehen alle Zustände im Endbild, nichts läuft. Ohne JavaScript steht alles sichtbar, die Fragen sind mit `details` voll bedienbar.

## Tokens (marke.css)
`--flaeche` (#0e0e0e), `--flaeche-alt` (#1a1a1a), `--text`, `--text-leise`, `--akzent` (Gold #dc9832), `--akzent-hover`, `--akzent-auf-hell`, `--akzent-text`, `--hell`, `--feld-rand`, `--schrift-titel` (League Spartan 900), `--schrift-text` (Montserrat), `--schrift-kopf` (Barlow Condensed, Versalien), `--radius-*` (alle 0), `--titel-gewicht`.

## Marke wechseln
Nur `marke.css` ändern, bei einer anderen Branche zusätzlich die gezeichneten Platzhalter und das Wording. Kontrast (selbst gerechnet, WCAG):
| Paar | Wert |
|---|---|
| `--text` auf `--flaeche` | 17,1 zu 1 |
| `--text-leise` auf `--flaeche` / `--flaeche-alt` | 9,5 zu 1 / 8,6 zu 1 |
| `--akzent` (Gold) auf `--flaeche` / `--flaeche-alt` | 7,9 zu 1 / 7,1 zu 1 |
| `--akzent-text` (Schwarz) auf `--akzent` | 7,9 zu 1 |
| `--akzent-auf-hell` auf `--hell` | 4,8 zu 1 |
| `--feld-rand` auf `--flaeche` / `--flaeche-alt` (Bedienelement) | 5,3 zu 1 / 4,8 zu 1 |
Nicht gerechnet: Text über Bildplatzhaltern, sobald echte Fotos eingesetzt sind (Overlay immer Schwarz, Wert hängt vom Bild ab).

## Offen
- Fotos fehlen: Bildgruppe im Held, Berater, Fallkarten. Platzhalter sind gezeichnet.
- Das Newsletter Formular sendet nichts (Double Opt In baut der Bauablauf).
- Alle Zahlen, Preise, Namen, Fälle und Antworten sind Beispiele. Fallzahlen nur belegt, mit Hinweis auf Einzelfälle.
- Telefonnummer ist ein Platzhalter.
- Nicht mit Screenreader getestet, nicht auf echten Geräten und in Safari.

## Conversion Playbook
Titel 57 Zeichen, Beschreibung 156 Zeichen. Primär CTA "Strategiecall buchen" in der Kopfzeile und mehrfach auf der Seite. Telefon in der Kopfzeile (ab 72em), im Fuß, im Abschluss (Platzhalter). Einwand FAQ mit 5 `details`. Formular mit 1 Feld je Formular, Feldhinweis unter der E-Mail. Heldformel als Kommentar vor der H1. Beispielbelege sind als Beispiel gekennzeichnet. Geprüft mit `scripts/bibliothek-conversion.mjs`.

## Abschnitte (Baukasten)
| Kennung | Kategorie | Prinzip |
|---|---|---|
| kopf | navigation | Eine abgesetzte Leiste bleibt über jedem Abschnitt lesbar und hält Hauptaktion und höchstens vier Ziele in Reichweite. |
| held | hero | Links Überzeile, Aussage, zwei Marken und zwei Knöpfe, rechts drei Bilder aus der Arbeit und darunter eine Karte mit drei Zahlen: Aussage und Beweis in einem Bildschirm. |
| zahlenkarte | trust | Eine schmale Karte mit drei Zahlen direkt unter den Bildern macht die Aussage des Helden belegbar. |
| felder | services | Sechs Karten mit Nummer, Titel, zwei Sätzen und Marken sagen genau, woran gearbeitet wird, ohne Fachwörter zu erklären. |
| ablauf | process | Vier Schritte mit gefülltem Nummernquadrat (der aktive in Hell) und einem Satz je Schritt zeigen den Ablauf eines Mandats auf einen Blick. |
| arbeitsergebnisse | portfolio | Drei gezeichnete Blätter mit Bildunterschrift zeigen, was nach jeder Phase auf dem Tisch liegt, ohne echte Kundendokumente zu zeigen. |
| these | problem | Ein langer Satz, dessen Wörter beim Scrollen von leise auf voll aufhellen, plus drei Säulen darunter, stellt die Diagnose vor die Leistung. |
| stufenmodell | services | Eine Zeile je Programm mit Kopf, Marken, Eckdaten und nummerierten Feldern lässt Kunden ihre Phase finden, statt Pakete zu vergleichen. |
| berater | team | Drei Karten mit Porträt, Rolle in Gold und zwei Sätzen Herkunft sagen, wer mit dem Kunden arbeitet. |
| faelle | cases | Drei Karten mit Bild, Branche, Titel und 'von X nach Y je Monat' machen Ergebnisse vergleichbar, ein Hinweis darunter benennt sie als Einzelfälle. |
| passt | comparison | Eine Tafel in Gold ('Passt, wenn') gegen eine in Grau ('Passt nicht, wenn') filtert vor dem Gespräch, spart Zeit und macht die Seite glaubwürdig. |
| faq | faq | Fünf Einwände als einzeln aufklappbare Karten ohne Trennlinien, die erste steht offen, jede Antwort hat höchstens drei Sätze. |
| abschluss | cta | Eine volle Goldfläche mit einer Aussage und zwei Knöpfen (Hauptaktion, Zweitweg) beendet die Seite eindeutig. |
| fuss | footer | Eine Aussage mit Eintragsfeld links und vier kurze Linkspalten rechts halten den Fuß nützlich statt voll. |
