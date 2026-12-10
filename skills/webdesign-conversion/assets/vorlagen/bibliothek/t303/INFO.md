# t303 Lead Magnet Seite mit Dokumentstapel

Prinzip nach https://agentur-consulting.de/cold-calling-leitfaden, /mail und /scale (Lead Magnet Seiten für einen Leitfaden, eine Mail Vorlage und ein Skalierungsprogramm, eigene Aufnahme des abrufbaren HTML Standes und der Sektionen am 2026-12-10, robots.txt erlaubt den Abruf, ganze Sitemap mit 542 Seiten gelesen), als Aufbau, Raster, Sektionsfolge, Dichte und Art des Inhalts nachgebaut. Text, Bild, Icon, Logo, Marke, Code, Schrift und Farbe sind eigen (That's it. Design). Kein Bild und kein Text der Referenz ist gespeichert oder übernommen. Beispielbranche: Beratung für Agenturen unter dem Platzhalter Markenname.

## Kernprinzipien (aus der Referenz herausgearbeitet)
| Prinzip | Beleg | Status |
|---|---|---|
| Die Seite wirbt für genau ein Dokument und lenkt alles auf ein Formular | 10 Abschnitte, Primärziel Download | beobachtet |
| Drei Hebel zu Beginn, sechs belegte Fälle danach, dann die Kapitel des Dokuments | Reihenfolge: Hebel, Fälle (Zahlen 6k bis 420k), sieben Kapitel | beobachtet |
| Kampagnenbeispiele und Messwerte zeigen, wie das System aussieht | Abschnitt 'So sieht das in unseren Kampagnen aus' | beobachtet |
| Eine Erfahrungszahl ersetzt eine Über uns Seite | Abschnitt mit '1.000+' und einem Satz | beobachtet |
| Das Formular ist ein Quiz ('Was beschreibt dich am besten?'), nicht ein langes Feld | Abschnitt vor dem Schluss | beobachtet |
| Wirkung der Bewegung | statischer HTML Stand | unbekannt |

Nicht erfasst: Zeitverlauf der Bewegung, Hover, Verhalten bei Zwischenbreiten, genaue Maße und Schriftgrößen der Referenz (nur statischer HTML Stand und Sektionsbilder bei 1440 Pixel).

## Eignung
Kostenlose Vorlage, Checkliste oder Leitfaden gegen Kontaktdaten, für Anbieter beratungsintensiver Leistungen, deren Anzeigen auf diese Seite führen. Die Kopfleiste ist bewusst schlank (Marke, zwei Sprungmarken, Telefon, Knopf), damit nichts vom Formular ablenkt. Funktioniert nur, wenn das Dokument wirklich existiert und gehalten wird, was die Zahlen im Held versprechen.

## Sektionsfolge
Schlanke Kopfleiste; Held mit Dokumentstapel und Video; Logoband; drei Hebel mit gezeichneter Grafik; vier Zahlenstimmen; vier Bausteine; drei Messwerte als Säulen; Passt und passt nicht; Erfahrung in einer Zeile; Fragen (fünf); Formular als Quiz; Über uns mit Teamfoto; schmaler Fuß.

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Alle Abschnitte | Einblenden und Staffeln | `data-zeig`, `data-staffel` |
| Erfahrung, Held | Zahlen zählen hoch | `data-zaehle` |
| Logoband | Band läuft langsam | `.band` aus `basis.css` |
| Formular | Quiz in drei Schritten mit Fortschritt, Meldung statt Versand | `stil.js` (`data-quiz`) |

Nichts pinnt. Bei reduzierter Bewegung stehen alle Zustände im Endbild, nichts läuft. Ohne JavaScript stehen alle Quizschritte untereinander und die Zahlenstimmen als wischbare Spur.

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
- Das Dokument existiert nicht. Echtes Vorschaubild statt Stapel einsetzen.
- Das Formular sendet nichts. Versand, Turnstile, Bestätigungsmail und Double Opt In baut der Bauablauf.
- Zahlen, Stimmen, Messwerte und Antworten sind Beispiele. Ergebnisversprechen im Held nur mit Beleg und Zeitraum.
- Telefonnummer ist ein Platzhalter. Plattformhinweis im Fuß nur, wenn Anzeigen auf dieser Seite landen.
- Nicht mit Screenreader getestet, nicht auf echten Geräten und in Safari.

## Conversion Playbook
Titel 48 Zeichen, Beschreibung 119 Zeichen. Primär CTA "Vorlage sichern" in der Kopfzeile und mehrfach auf der Seite. Telefon in der Kopfzeile (ab 72em), im Fuß (Platzhalter). Einwand FAQ mit 5 `details`. Formular mit 2 Feldern je Formular, Feldhinweis unter der E-Mail. Heldformel als Kommentar vor der H1. Beispielbelege sind als Beispiel gekennzeichnet. Geprüft mit `scripts/bibliothek-conversion.mjs`.

## Abschnitte (Baukasten)
| Kennung | Kategorie | Prinzip |
|---|---|---|
| kopf | navigation | Eine abgesetzte Leiste bleibt über jedem Abschnitt lesbar und hält Hauptaktion und höchstens vier Ziele in Reichweite. |
| held | hero | Eine Zahl in der Aussage, drei Punkte, ein Knopf und rechts ein Stapel aus zwei Blättern mit einer Videofläche zeigen, was man bekommt, noch bevor man scrollt. |
| logoband | trust | Ein langsam laufendes Band aus Kundennamen direkt unter dem Knopf beantwortet 'für wen'. |
| hebel | benefits | Drei Karten mit je einer kleinen Zeichnung (Kurve, Balken, Fluss) und zwei Sätzen sagen, was man lernt, ohne Fotos zu brauchen. |
| zahlenstimmen | testimonials | Vier Karten mit Porträt, Zitat und zwei Kästen 'davor / aktuell' verbinden Stimme und Ergebnis, auf kleinen Schirmen als Spur. |
| bausteine | features | Vier nummerierte Karten mit Mini Oberfläche, Titel und Satz zeigen, was im Dokument steckt, bevor man es hat. |
| belege | trust | Drei Karten mit Säulen und einer Zeile Messwert ('8.700 Mails, 5 %, 45 Chancen') zeigen ungeschönt, wie ein System aussieht. |
| passt | comparison | Zwei Tafeln filtern vor dem Formular, wer die Vorlage nutzen soll und wer nicht. |
| erfahrung | trust | Ein Satz und zwei Zahlen in einer Zeile ersetzen eine Über uns Seite an dieser Stelle. |
| faq | faq | Fünf Einwände als einzeln aufklappbare Karten ohne Trennlinien, die erste steht offen, jede Antwort hat höchstens drei Sätze. |
| formular | forms | Links die Zusage, rechts eine Karte mit zwei Auswahlfragen und erst dann Name und Mail: die Hürde steigt in Schritten. |
| ueber | about | Ein Teamfoto links, Geschichte und zwei Wege (selbst umsetzen oder gemeinsam) rechts, mit einem Knopf zurück zum Formular. |
| fuss | footer | Nur Rechtslinks und der Hinweis, dass die Seite nicht mit einer Werbeplattform verbunden ist, halten den Fuß der Anzeigenseite kurz. |
