# t130 Preis gegen Nutzen für Arbeitgeber

Prinzip nach https://meinhold-consulting.de/ (Startseite einer B2B Beratung für Mitarbeiterbenefits im Du, eigene Aufnahme mit Playwright bei 1440 und 390 Pixel, Seitenlänge gemessen 12145 px bei 1440 und 19022 px bei 390), als Aufbau, Raster, Sektionsfolge, Dichte und Art der Bewegung nachgebaut. Text, Bild, Icon, Logo, Marke, Code, Schrift, Farbe und Zahlen sind eigen. Kein Bild und kein Text der Referenz ist gespeichert oder übernommen. Beispielbranche: Mobilitätsbudget für Mitarbeitende, verkauft an Arbeitgeber (Dienstrad, Nahverkehrsticket, Ladestrom). Dieselbe Seite trägt Weiterbildung oder ein anderes Benefit.

## Kernprinzipien (aus der Referenz herausgearbeitet)
| Prinzip | Beleg | Status |
|---|---|---|
| Preis gegen Nutzen in einem Satz unter der Überschrift, ein einziger Hauptknopf, darunter ein ganzes Team als Beweis mit schwebenden Symbolchips | Held mittig, ein Knopf mit rundem Pfeilkopf, Gruppenbild über volle Breite, vier gekippte Chips darüber | beobachtet |
| Stimmen vor der Erklärung: drei hohe Karten gleich nach dem Held, die mittlere größer | Abschnitt Erfahrungen direkt nach der ersten Erklärbox, mittlere Karte um etwa 60 px höher | beobachtet |
| Zwei Seiten gewinnen: Arbeitgeber und Mitarbeitende in zwei Karten mit je drei Haken | Abschnitt Vorteile auf dunkler Fläche, zwei Spalten, je drei Zeilen | beobachtet |
| Nummerierter Weg als Zickzack um eine Mittellinie, Angst vor Kosten im ersten Schritt durch einen Hinweiskasten genommen | fünf Schritte, Karten wechseln links und rechts, Kreise mit Symbol und Nummer auf der Linie | beobachtet |
| Zahlen fallen im Gewicht ab: 01 stark, 02 und 03 leiser; Zusatzleistungen als Treppe nach unten | Prüfkriterien mit Zahl je Karte, Leistungskarten in absteigender Reihe | beobachtet |
| Ruhe durch Wechsel von hellen und dunklen Flächen statt durch Bildflut | Held dunkel, Erfahrungen hell, Problem dunkel, Kriterien hell, Vorteile und Weg dunkel | beobachtet |
| Schwebende Symbolchips als Schmuck an den Rändern jedes Abschnitts | Chips an Seitenrändern, leicht gekippt | beobachtet, nur im Held übernommen |
| Vertrauen durch Siegel im Fuß | Prüfsiegel und Karte im Fuß der Referenz | beobachtet, bewusst umgedreht |

Nicht erfasst: Videoinhalte der Stimmen und ihr Abspielverhalten, Hover, die genaue Scrollmechanik der Linie, Verhalten bei Zwischenbreiten. Die Referenz blockiert die Seite mit einem Dialog zu Datenschutz Einstellungen, der erst nach einer Auswahl verschwindet. Für die Aufnahme wurde er per CSS ausgeblendet, ohne Zustimmung zu geben. Der Scan über `design-scan.mjs` lieferte Titel, Überschriftenfolge und Farbkandidaten, aber keinen Screenshot.

## Eignung
B2B Leistungen an Arbeitgeber, bei denen Mitarbeitende der eigentliche Nutzer sind und die Entscheidung bei Geschäftsführung oder Personal liegt: Mobilität, Weiterbildung, Gesundheit, Altersvorsorge, Kinderbetreuung. Verkauft wird über ein kostenloses Erstgespräch, die Seite führt vom Preis gegen Nutzen über die Stimmen, die Prüffragen und den Weg zum Rückruf. Ansprache im Du. Abgesetzt von t127 (Produktsystem, helle Seite, Spuren) und t111 (Scrollgeschichte): hier eine Beratungsleistung mit Zahlenvergleich und Zickzack Weg.

## Sektionsfolge
Schwebende Kopfleiste; Held (Aussage, Preis gegen Nutzen, Team mit Chips); Stimmen (drei Karten, Mitte angehoben); Problem (dunkle Fläche mit Wortlicht); Prüffragen (drei Karten, Zahl fällt ab); Leistung (Beispielrechner mit Balken, Haken, Leistungsliste, Treppe); Vorteile (zwei Karten); Weg (fünf Schritte um eine wachsende Linie); Start (drei Einstiege); Vorstellen (Gründerseite); Fragen (sechs Einwände); Kontakt (vier Felder); Fuß ohne Siegel.

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Held | Chips schweben leicht, Zahl +900 zählt hoch, Team driftet gegen die Scrollrichtung, Schleier dunkelt | CSS Keyframes (`transform`), `data-zaehle`, `data-parallax`, `data-abdunkeln` |
| Stimmen, Prüffragen, Vorteile, Start | Karten staffeln ein | `data-staffel`, `data-zeig` |
| Problem | Wörter der Aussage hellen beim Scrollen auf, Uhrzeiger läuft | `data-licht`, CSS (`transform`) |
| Leistung | Balken füllen sich einmal beim Sichtbarwerden, Regler setzt Teamgröße und Ausgaben | CSS (`transform`, Dauer 1,1 s bewusst, große nicht bediente Fläche), `stil.js` |
| Weg | Mittellinie füllt sich mit dem Scrollweg, Schritte staffeln ein | `data-fortschritt` (setzt `--fortschritt`), CSS (`scaleY`) |
| Fragen | Plus dreht sich zum Kreuz, Antworten schließen einander | CSS (`transform`), `data-exklusiv` |
| Kopf | Menü als Panel auf dem Handy, Abschnittsanzeige | `bewegung.js` |

Nichts pinnt, deshalb gibt es kein Scroll Budget zu verwalten. Bei reduzierter Bewegung stehen alle Zustände im Endbild und nichts läuft (gemessen: keine Elemente mit Deckkraft unter 1, kein halbes Wortlicht). Ohne JavaScript steht die Beispielrechnung für 25 Mitarbeitende fest im Text, der Regler ist ausgeblendet, die Mittellinie steht voll, alle Inhalte sind sichtbar.

## Tokens (marke.css)
`--flaeche`, `--flaeche-alt`, `--flaeche-dunkel` (Petrol), `--text`, `--text-leise`, `--linie`, `--akzent`, `--akzent-text`, `--schrift-titel` (Bricolage Grotesque), `--schrift-text` (Hanken Grotesk), `--radius-knopf`, `--radius-karte`, `--radius-bild`, `--titel-gewicht`, `--titel-spur`, `--marke-ton`, `--nacht-grund`, `--text-auf-dunkel`, `--text-leise-dunkel`, `--linie-dunkel`, `--feld-rand`, `--weiss`, `--glas`, `--chip`, Figurenfarben `--p1` bis `--p7`, `--haut1` bis `--haut3`, `--haar`, `--hose`, `--hose2`, `--boden`, `--wand`, `--papier`, `--papier-schatten`.

## Marke wechseln
Nur `marke.css` ändern, bei anderem Thema zusätzlich Symbole `i-*` und die Texte der Leistungsliste tauschen. Kontrast (selbst gerechnet, WCAG):
| Paar | Wert |
|---|---|
| `--text` auf `--flaeche` / `--flaeche-alt` | 14,2 zu 1 / 12,7 zu 1 |
| `--text-leise` auf `--flaeche` / `--flaeche-alt` / Weiß | 6,8 / 6,1 / 7,5 zu 1 |
| `--akzent-text` auf `--akzent` | 12,4 zu 1 |
| `--text-auf-dunkel` auf `--nacht-grund` | 9,8 zu 1 |
| `--text-leise-dunkel` auf `--flaeche-dunkel` / `--nacht-grund` | 8,2 / 6,5 zu 1 |
| `--marke-ton` auf `--flaeche-dunkel` / `--nacht-grund` (Knöpfe, Zahlen) | 10,5 / 8,3 zu 1 |
| `--flaeche-dunkel` auf `--marke-ton` (Pfeilkopf, Nummern) | 10,5 zu 1 |
| `--feld-rand` auf `--flaeche` / Weiß (Bedienelement) | 4,2 / 4,6 zu 1 |
Nicht gerechnet: Wortlicht in der Startstufe (Deckkraft .28 auf Petrol, nur Übergangszustand, Endzustand voll), große Zahlen 02 und 03 in den Prüffragen (Deckkraft .55 und .3, aria-hidden, reine Zierde neben der Überschrift).

## Bewusst umgedreht
Fremde Prüfsiegel und Logos der Referenz im Fuß fehlen, die Vorlage nennt stattdessen nur echte Nachweise mit Beleg. Die Cookie Leiste der Referenz blockiert die Seite mit einem Vollbilddialog, die Vorlage zeigt keine Leiste ohne Funktion, Consent baut der Bauablauf mit echter Skriptblockierung. Zierlinien oder Versalienlabels vor Überschriften gibt es nicht. Die gestreuten Symbolchips an jedem Rand sind nur im Held übernommen, sonst wirken sie wie Streu. Die Studienbehauptung der Referenz zu Zufriedenheit und Fluktuation ist nicht übernommen. Stattdessen sagt die Seite nur, dass ein Benefit wirkt, wenn er genutzt wird. Kein Wortspiel mit durchgestrichenem Wort in einer Überschrift. Kein Gedankenstrich im Text.

## Offen
1. Echte Aufnahmen für Held, Stimmen und Vorstellen fehlen (siehe BILDER.md). Die Zeichnungen sind Platzhalter.
2. Formulare senden nichts (Rückruf). Turnstile, Versand, Bestätigungsmail und Einwilligung baut der Bauablauf.
3. Alle Zahlen sind Beispiele: 39 € je Person und Monat, Nutzen bis 900 € je Person und Jahr, Teamgröße, Stimmen, Namen, Antworten. Die Zahlen der Referenz sind nicht übernommen. Der Rechner ist eine Beispielrechnung, keine Preisangabe.
4. Rechtlich ungeprüft: Aussagen zu Nutzen, Ersparnis und Wirkung eines Benefits, steuerliche und sozialversicherungsrechtliche Behandlung (Antwort in den Fragen nur als Platzhalter), bei einem Gesundheitsbenefit zusätzlich Heilmittelwerbegesetz und bei Versicherungsprodukten die Pflichten der Versicherungsvermittlung (Statusangabe, Beratungsdokumentation). Studienaussagen nur mit Quelle einsetzen, sie sind in der Vorlage nicht enthalten.
5. Stimmen sind Beispieltexte mit erfundenen Rollen, kein Beleg. Im Projekt nur echte Zitate mit Freigabe verwenden, Namen und Firmen nur mit Einwilligung.
6. Der Zickzack Weg und die wachsende Linie sind nicht mit Screenreader getestet, die Nummern sind aria-hidden, die Reihenfolge steht in der Liste.
7. Nicht getestet: echte Geräte, Zwischenbreiten, Safari.

## Conversion Playbook
Titel 53 Zeichen, Beschreibung unter 160. Primär CTA "Erstgespräch vereinbaren" in Kopfzeile, Held, Stimmen, Vorteilen, Start, Kontakt und Fuß. Telefon in Kopf (ab 1200 px), Start, Kontakt und Fuß. Einwand FAQ mit sechs `details`, Antworten als Beispiel markiert, Steuerfrage mit Verweis auf Beratung. Formular mit vier Feldern, Feldhinweise unter E-Mail und Telefon. Heldformel als Kommentar vor der H1 (Zielgruppe, Problem, Lösung, Risiko weg). Beispielbelege tragen `data-beispiel`.

## Abschnitte (Baukasten)
| Kennung | Kategorie | Prinzip |
|---|---|---|
| kopf | navigation | Abgesetzte dunkle Leiste bleibt über jedem Bild lesbar, Hauptaktion und Telefon in Reichweite |
| held | hero | Preis gegen Nutzen in einem Satz, darunter ein ganzes Team als Beweis |
| stimmen | testimonials | Drei hohe Karten gleich nach dem Held, Mitte angehoben |
| problem | problem | Dunkle Fläche stellt die Frage Ausgabe oder Motivator |
| kriterien | features | Drei nummerierte Prüffragen, Gewicht der Zahl nimmt ab |
| leistung | pricing | Balken stellen Betrag gegen Nutzen, Beispielrechner, Leistungsliste, Treppe |
| vorteile | benefits | Zwei Karten für zwei Seiten mit je drei Haken |
| weg | process | Fünf Schritte um eine Mittellinie, die sich beim Scrollen füllt |
| start | cta | Drei Einstiege mit je einer Aktion |
| vorstellen | about | Gründerseite gibt dem Angebot ein Gesicht |
| fragen | faq | Einwände direkt vor der Aktion beantwortet |
| kontakt | forms | Vier Felder mit Hinweisen senken die Hürde zum Erstgespräch |
| fuss | footer | Navigation, Standort und Rechtslinks, ohne Siegel |
