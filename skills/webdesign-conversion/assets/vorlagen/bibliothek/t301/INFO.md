# t301 Beratung Startseite mit Rädern und Fallbühne

Prinzip nach https://agentur-consulting.de/ (Startseite einer Agenturberatung, 15 gegliederte Abschnitte im HTML, eigene Aufnahme des abrufbaren HTML Standes und der Sektionen am 2026-12-10, robots.txt erlaubt den Abruf, ganze Sitemap mit 542 Seiten gelesen), als Aufbau, Raster, Sektionsfolge, Dichte und Art des Inhalts nachgebaut. Text, Bild, Icon, Logo, Marke, Code, Schrift und Farbe sind eigen (That's it. Design). Kein Bild und kein Text der Referenz ist gespeichert oder übernommen. Beispielbranche: Beratung für Agenturen unter dem Platzhalter Markenname.

## Kernprinzipien (aus der Referenz herausgearbeitet)
| Prinzip | Beleg | Status |
|---|---|---|
| Die Seite beginnt mit einer Gegenthese statt einer Leistungsliste, darunter ein Knopf, Kundenband und ein Video | Held als erster der 15 Abschnitte, 52 Bilder im ersten Abschnitt | beobachtet |
| Zwei Abschnitte stellen die Dienstleistungen vor, jeweils mit rund neun Bildern und Zahlenangaben | Abschnitte 1 und 2 mit 191 und 171 Wörtern, Zahlen 27 M und 200 k | beobachtet |
| Die Zielgruppe bekommt einen eigenen Abschnitt mit Zahlen zwischen 50 k und 200 k | Abschnitt Zielgruppe mit 8 Bildern | beobachtet |
| Fälle stehen als eigener Abschnitt vor den Stimmen | Abschnitt Case Studies mit 10 Bildern | beobachtet |
| Vier Vorher Nachher Tafeln mit Ergebniszahl, Fallbühne mit Reitern und Umsatz davor und aktuell als Umsetzung dieser Abschnitte | eigene Ableitung, keine Messung der Referenz | abgeleitet |
| Der größte Abschnitt ist die Stimmenwand: viel Text, viele Bilder, Zahlen je Stimme | Abschnitt Kundenstimmen mit rund 1500 Wörtern und 74 Bildern | beobachtet |
| Ein Content Hub mit kostenlosen Vorlagen führt als niederschwelliger Einstieg vor das Gespräch | Abschnitt Content Hub, danach Artikelkarten | beobachtet |
| Die Terminstrecke ist ein Quiz ('Was beschreibt dich am besten?'), danach folgen die Einwände | Abschnitt Termin vereinbaren direkt vor dem FAQ mit fünf Fragen | beobachtet |
| Wirkung und Takt der Bewegung (Wechsel der Fälle, Lauf der Stimmen, Zähler) | statischer HTML Stand, keine Messung der Animation | unbekannt |

Nicht erfasst: Zeitverlauf der Bewegung, Hover, Verhalten bei Zwischenbreiten, genaue Maße und Schriftgrößen der Referenz (nur statischer HTML Stand und Sektionsbilder bei 1440 Pixel).

## Eignung
Beratungen, Agenturen und Dienstleister mit erklärungsbedürftigem Angebot und hohem Auftragswert, die über ein kostenloses Erstgespräch verkaufen und ihre Wirkung mit belegten Vorher Nachher Zahlen zeigen können. Ansprache im Du. Ohne echte Fälle mit Freigabe trägt die Seite nicht: Fallbühne, Zahlenband und Stimmen brauchen belegbare Werte. Abgesetzt von t300er Vorlagen derselben Serie: t302 ist die Leistungsseite, t303 die Anzeigenseite für ein Dokument, t304 die Seite mit Rechner.

## Sektionsfolge
Schwebende Kopfleiste mit Telefon; Held (Gegenthese, ein Knopf, Risikohinweis); Logoband; Videobühne; Räder (Aussage links, vier Vorher Nachher Tafeln); Zielgruppen (vier Karten); Fallbühne (Reiter, Umsatz davor und aktuell); Zahlenband; Auszeichnung mit großem Zähler; Experten (drei Karten, Mitte erhöht); Stimmenspur mit Zähler; Teambanner; Hub (Dokumentkarten); Wissen (drei Artikelkarten); Quiz in vier Schritten; Fragen (fünf); Fuß mit Newsletter.

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Alle Abschnitte | Einblenden beim Sichtbarwerden, Karten staffeln | `data-zeig`, `data-staffel` |
| Zahlenband, Auszeichnung, Räder | Zahlen zählen hoch | `data-zaehle` |
| Logoband | Band läuft langsam, hält beim Überfahren an | `.band` aus `basis.css` |
| Fallbühne | Reiter wechseln den Fall, Umsatz davor durchgestrichen, aktuell in Gold | `stil.js` (`data-fall`, `data-fall-wahl`) |
| Stimmenspur | Spur mit Einrasten, Pfeile blättern, Zähler 01 von 06 | CSS `scroll-snap`, `stil.js` (`data-spur`) |
| Quiz | Vier Schritte, Fortschrittsbalken, Meldung statt Versand | `stil.js` (`data-quiz`) |

Nichts pinnt, deshalb gibt es kein Scroll Budget zu verwalten. Die Räder stehen links sticky erst ab 64em, darunter laufen sie normal. Bei reduzierter Bewegung stehen alle Zustände im Endbild, nichts läuft. Ohne JavaScript stehen alle Fälle und alle Quizschritte untereinander, Spuren bleiben wischbar, Zahlen stehen im Endwert.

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
- Fotos fehlen: Porträts, Fallbilder, Teamfoto, Titelkarten. Platzhalter sind gezeichnet (siehe BILDER.md).
- Formulare (Quiz, Newsletter) senden nichts. Turnstile, Versand, Bestätigungsmail und Double Opt In baut der Bauablauf.
- Alle Zahlen (Umsätze, Downloads, Zähler), Namen, Stimmen und Antworten sind Beispiele. Echte Werte nur mit Beleg, Zeitraum und Hinweis auf Einzelfälle (§ 5 UWG).
- Telefonnummer ist ein Platzhalter (0000 000 000).
- Nicht mit Screenreader getestet: Fallwechsel, Stimmenspur, Quiz. Nicht getestet: echte Geräte, Zwischenbreiten, Safari.

## Conversion Playbook
Titel 60 Zeichen, Beschreibung 140 Zeichen. Primär CTA "Strategiecall buchen" in der Kopfzeile und mehrfach auf der Seite. Telefon in der Kopfzeile (ab 72em), im Fuß (Platzhalter). Einwand FAQ mit 5 `details`. Formular mit 2, 1 Feldern je Formular, Feldhinweis unter der E-Mail. Heldformel als Kommentar vor der H1. Beispielbelege sind als Beispiel gekennzeichnet. Geprüft mit `scripts/bibliothek-conversion.mjs`.

## Abschnitte (Baukasten)
| Kennung | Kategorie | Prinzip |
|---|---|---|
| kopf | navigation | Eine abgesetzte Leiste bleibt über jedem Abschnitt lesbar und hält Hauptaktion und höchstens vier Ziele in Reichweite. |
| held | hero | Eine Aussage gegen den Strich des Marktes, eine Unterzeile, ein Knopf und darunter der Satz, was es kostet (nichts, kein Druck), halten den ersten Bildschirm leer genug zum Handeln. |
| logoband | trust | Ein langsam laufendes Band aus Kundennamen direkt unter dem Knopf beantwortet 'für wen' vor dem ersten Scrollen. |
| videobuehne | hero | Eine große 16 zu 9 Fläche mit einem einzigen goldenen Playknopf zeigt den Menschen hinter dem Angebot, geladen erst beim Klick. |
| raeder | comparison | Links bleibt die Aussage stehen, rechts laufen vier Tafeln mit Vorher gegen Nachher und einer Ergebniszahl durch, so wird 'ein System statt vier Baustellen' sichtbar. |
| zielgruppen | benefits | Vier Karten mit je einer Selbstbeschreibung ('Du machst ... und ...') lassen den Leser sich selbst erkennen, bevor Ergebnisse kommen. |
| fallbuehne | cases | Eine große Karte mit Gesicht, Satz, Marken und dem Weg 'vorher durchgestrichen, jetzt in Gold' trägt einen Fall, schmale Reiter daneben zeigen, dass es mehrere gibt. |
| zahlenband | trust | Drei große Zahlen mit Beschriftung und Bezugsgröße in einer Zeile ersetzen eine Aufzählung von Behauptungen. |
| auszeichnung | trust | Eine einzige riesige Zahl ('wie oft verliehen') mit zwei Sätzen Bedingung macht einen Meilenstein zum Beweis, ohne Kundenzitat. |
| experten | team | Drei Karten gleicher Form, die mittlere um zwei Rem erhöht, geben dem Gründer Gewicht, ohne die anderen zu verstecken. |
| stimmen | testimonials | Eine waagerechte Spur mit Textstimmen und Videokarten in Gold, dazu Zähler '02 / 06' und Pfeile, hält viele Stimmen auf wenig Höhe. |
| teambanner | recruiting | Ein eigener Banner mit einer Aussage und einem Knopf zu den offenen Stellen spricht Bewerber an, ohne die Navigation zu belasten. |
| hub | services | Eine große hervorgehobene Karte und zwei kleine zeigen Format, Umfang und Nutzen kostenloser Dokumente und machen den ersten Kontakt niederschwellig. |
| wissen | editorial | Drei Beiträge mit einer gestalteten Titelkarte statt Foto bleiben markentreu, kosten kein Bildmaterial und laden schnell. |
| quiz | forms | Drei Auswahlfragen mit Fortschrittsbalken, bevor Name und Mail gefragt werden, senken die Hürde und qualifizieren nebenbei. |
| faq | faq | Fünf Einwände als einzeln aufklappbare Karten ohne Trennlinien, die erste steht offen, jede Antwort hat höchstens drei Sätze. |
| fuss | footer | Eine Aussage mit Eintragsfeld links und vier kurze Linkspalten rechts halten den Fuß nützlich statt voll. |
