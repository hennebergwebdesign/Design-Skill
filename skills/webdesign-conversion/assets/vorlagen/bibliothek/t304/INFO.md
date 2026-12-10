# t304 Förderseite mit Rechner und Lehrplan

Prinzip nach https://agentur-consulting.de/qcg-foerderung (Seite zu einer geförderten Weiterbildung mit Förderrechner, eigene Aufnahme des abrufbaren HTML Standes und der Sektionen am 2026-12-10, robots.txt erlaubt den Abruf, ganze Sitemap mit 542 Seiten gelesen), als Aufbau, Raster, Sektionsfolge, Dichte und Art des Inhalts nachgebaut. Text, Bild, Icon, Logo, Marke, Code, Schrift und Farbe sind eigen (That's it. Design). Kein Bild und kein Text der Referenz ist gespeichert oder übernommen. Beispielbranche: Beratung für Agenturen unter dem Platzhalter Markenname.

## Kernprinzipien (aus der Referenz herausgearbeitet)
| Prinzip | Beleg | Status |
|---|---|---|
| Die Seite führt in der Hälfte der Abschnitte durch Förderung, in der anderen durch Inhalt | 12 Abschnitte, Förderung vorn, Programm in der Mitte, Ablauf hinten | beobachtet |
| Ein Rechner in drei bis vier Fragen steht direkt unter dem Held | Abschnitt 3 mit den Fragen zu Unternehmensgröße und weiteren Angaben | beobachtet |
| Die Begründung kommt als große Zahl (70 %) mit einem Satz | Abschnitt 'Der digitale Vertriebswandel wartet nicht' | beobachtet |
| Das Programm erscheint als vier Module über sechzehn Monate, danach ein Abschnitt zur Wochenbelastung | Abschnitte 5 und 6 | beobachtet |
| Drei Profile, die profitieren, und ein Abschnitt, der die Fachbegriffe erklärt | Abschnitte 7 und 8 | beobachtet |
| Der Ablauf hat vier Schritte, der Abschluss ist ein Satz mit Knopf ('in 30 Minuten klären') | Abschnitte 9 und 11 | beobachtet |
| Die Rechenwerte des Rechners und ihre Rechtsgrundlage | nicht gelesen, Werte sind eigene Beispiele | unbekannt |

Nicht erfasst: Zeitverlauf der Bewegung, Hover, Verhalten bei Zwischenbreiten, genaue Maße und Schriftgrößen der Referenz (nur statischer HTML Stand und Sektionsbilder bei 1440 Pixel).

## Eignung
Berufsbegleitende Weiterbildungen und Beratungsprogramme mit Zuschuss oder Förderung, bei denen die Förderhöhe die Entscheidung trägt. Funktioniert nur, wenn Förderbedingungen, Quoten und Träger stimmen und belegt sind. Die Werte im Rechner und in der Tabelle sind Beispiele und müssen vor Livegang gegen die Rechtslage geprüft werden.

## Sektionsfolge
Schwebende Kopfleiste mit Telefon; Held mit Kennzahlenleiste; Förderrechner (drei Fragen); dunkle Begründung mit drei Zahlen; drei Bausteine mit Werkzeugleiste; Lehrplan (vier Module); Wochenraster; drei Profile; Quotentabelle mit Beispielrechnung; Ablauf in vier Schritten; Partnerkarte; Fragen (fünf); Abschlussfläche in Gold mit Telefon; Fuß.

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Alle Abschnitte | Einblenden und Staffeln | `data-zeig`, `data-staffel` |
| Begründung, Held | Zahlen zählen hoch | `data-zaehle` |
| Rechner | Drei Schritte, Ergebnis mit Spanne und Beispielrechnung, ohne Versand | `stil.js` (`data-rechner`) |

Nichts pinnt. Bei reduzierter Bewegung stehen alle Zustände im Endbild, nichts läuft. Ohne JavaScript stehen alle Fragen des Rechners untereinander, das Ergebnis erscheint nicht (Hinweis auf das Gespräch steht trotzdem).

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
- Quoten, Kosten je Person (28.800 Euro), Fristen und Träger sind Beispielwerte im Skript (`KOSTEN_JE_PERSON`, Quote aus den Antworten). Vor Livegang gegen die Rechtslage und die Bedingungen des Trägers prüfen, nichts davon ist Beratung.
- Förderaussage im Titel ('bis zu 100 %') nur mit Rechtsgrundlage, Stand und Bedingung.
- Es gibt kein Kontaktformular, die Knöpfe führen zum Abschluss (Anbindung an Termintool baut der Bauablauf).
- Partnerkontakt nur mit Freigabe des Partners. Telefonnummer ist ein Platzhalter.
- Nicht mit Screenreader getestet (Rechner, Tabelle), nicht auf echten Geräten und in Safari.

## Conversion Playbook
Titel 54 Zeichen, Beschreibung 142 Zeichen. Primär CTA "Strategiegespräch buchen" in der Kopfzeile und mehrfach auf der Seite. Telefon in der Kopfzeile (ab 72em), im Fuß, im Abschluss (Platzhalter). Einwand FAQ mit 5 `details`. Formular mit 0 Feldern je Formular, Feldhinweis unter der E-Mail. Heldformel als Kommentar vor der H1. Beispielbelege sind als Beispiel gekennzeichnet. Geprüft mit `scripts/bibliothek-conversion.mjs`.

## Abschnitte (Baukasten)
| Kennung | Kategorie | Prinzip |
|---|---|---|
| kopf | navigation | Eine abgesetzte Leiste bleibt über jedem Abschnitt lesbar und hält Hauptaktion und höchstens vier Ziele in Reichweite. |
| held | hero | Die Aussage nennt die Förderhöhe im Titel, eine Unterzeile die Dauer, und eine Leiste mit vier Eckdaten steht direkt darunter. |
| kennzahlenleiste | trust | Vier kurze Werte in einer Karte (Dauer, Förderquote, Zuschuss, Träger) beantworten die ersten Fragen ohne Absatz. |
| rechner | interactive | Drei Auswahlfragen (Größe, Personen, Tarifbindung) liefern eine Schätzung mit Beispielrechnung und führen mit dem Ergebnis direkt ins Gespräch. |
| warum-jetzt | problem | Links die Aussage, rechts drei goldene Zahlen mit je einem Satz Quelle begründen, warum jetzt der Zeitpunkt ist. |
| bausteine | features | Drei Karten sagen, was das Programm besonders macht, darunter eine Leiste mit den eingesetzten Werkzeugen als Marken. |
| lehrplan | process | Vier gleiche Karten mit Modulnummer, Dauer, Titel und vier Inhalten machen 16 Monate überschaubar. |
| woche | process | Fünf Spalten Montag bis Freitag zeigen, wann Pflicht (Gold) und wann freiwillig ist, und beantworten 'neben dem Job?' sichtbar. |
| profile | benefits | Drei Karten mit goldenem Haken sagen, für wen das Programm gedacht ist, in einem Satz je Profil. |
| foerdertabelle | pricing | Eine Tabelle mit Kopfzeile in Hell und der ersten Zeile hervorgehoben nennt die Quote je Unternehmensgröße, scrollbar auf kleinen Schirmen. |
| beispielrechnung | pricing | Zwei Karten, links die Rechnung mit Zahlen, rechts das Ergebnis als Liste, machen aus der Quote einen Betrag. |
| ablauf | process | Vier Karten mit Nummernquadrat, Satz und Markierung 'durch uns' oder 'durch den Träger' klären, wer was tut. |
| partner | about | Eine Karte erklärt die Kooperation, daneben steht die Ansprechperson des Partners mit Kontakt: Vertrauen durch eine Person statt Logo. |
| faq | faq | Fünf Einwände als einzeln aufklappbare Karten ohne Trennlinien, die erste steht offen, jede Antwort hat höchstens drei Sätze. |
| abschluss | cta | Eine Goldfläche mit einer Aussage und einem Knopf: 'in 30 Minuten klären'. |
| fuss | footer | Eine Aussage mit Eintragsfeld links und vier kurze Linkspalten rechts halten den Fuß nützlich statt voll. |
