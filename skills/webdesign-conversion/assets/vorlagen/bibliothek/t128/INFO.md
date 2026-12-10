# t128 Rahmenseite mit Kerben und Pfad

Prinzip nach https://maro-gt.de/ (Startseite eines Sanierungsbetriebs für Bäder im Rhein-Main-Gebiet, eigene Aufnahme mit Playwright bei 1440 und 390 Pixel, Seitenlänge gemessen 9666 px bei 1440 und 13773 px bei 390), als Aufbau, Raster, Sektionsfolge, Dichte und Art der Bewegung nachgebaut. Text, Bild, Icon, Logo, Marke, Code, Schrift und Farbe sind eigen. Kein Bild und kein Text der Referenz ist gespeichert oder übernommen. Beispielbranche: Heizungstausch (Planung, Einbau, Einweisung). Die Vorlage trägt genauso Badsanierung, Dachsanierung oder andere Gewerke, die als Gesamtleistung verkauft werden.

## Kernprinzipien (aus der Referenz herausgearbeitet)
| Prinzip | Beleg | Status |
|---|---|---|
| Die Seite ist ein Rahmen: Held und Tafeln sitzen eingerückt auf hellem Grund, große Radien, abwechselnd dunkel und sandfarben | Held 1408 x 848 px bei 1440 mit 16 px Rand und etwa 24 px Radius, danach dunkle und beige Tafeln mit gleichem Rand | beobachtet |
| Kerben: Logo und Abschnittsüberschriften sitzen in einem Streifen, der aus der Tafelkante in die Tafel ragt, mit schrägen Schultern | Logo mittig in der Kopfleiste als Zunge, Überschriften "So kommen Sie ...", "Was passiert im Beratungsgespräch?" in gleich geformten Zungen auf Beige und Dunkel | beobachtet |
| Ablauf als Zickzack mit Pfad: vier Karten wechseln links und rechts, eine dicke Linie verbindet sie, Ziffer sitzt als Eckscheibe an der Karte | Karten 01 bis 04 bei x 775, 210, 840, 260; hellbeige Linie mit Rundungen dahinter | beobachtet |
| Gegenüberstellung als Entscheidungshilfe: zwei Weißkarten auf Dunkel, links Kreuze, rechts Haken, Überschriftenlinie in Akzentfarbe | Abschnitt "oder andere Dienstleister?", je drei Punkte | beobachtet |
| Drei Bildkarten mit Verb, Ziffer und rundem Pfeilknauf vor dem Vergleich | drei Karten à etwa 430 x 420 px bei 1440 | beobachtet |
| Große Markenform als Hintergrund (Logo Schlaufe, vergrößert, blass) | blasse Fläche hinter Galerie, Team, Standort und Fragen | beobachtet |
| Eine Aktion, überall dieselbe Beschriftung | gleicher runder Knopf mit Pfeilknauf in Held, Einstieg, Projekten, Ablauf, Beratung, Standort, Fragen | beobachtet |
| Ruhe durch Vorhersehbarkeit (Überraschungen ausschließen statt Technik zeigen) | Ton der Überschriften | abgeleitet |

Nicht erfasst: Videoinhalt der Erklärfläche, genaue Bewegung des Projektkarussells, Animation der Pfadlinie beim Scrollen (unbekannt, hier eigene Lösung), Hover, Zwischenbreiten. Der Scan über `design-scan.mjs` lieferte nur Text ohne Screenshots (Playwright dort nicht verfügbar), die Aussagen oben stammen aus der eigenen Playwright Erfassung. Beim ersten Aufruf verdeckte eine Einwilligungsabfrage die Seite, die Erfassung ist nach Wahl der Option "nur notwendige" gelaufen.

## Bewusst umgedreht
| Referenz | Hier | Grund |
|---|---|---|
| Hellblauer Knopf mit weißer Schrift (Kontrast unter 2 zu 1) | Bernstein mit dunkler Schrift, Kontrast 7,8 zu 1, Knauf dunkel | Hauptaktion muss lesbar sein, WCAG 4,5 zu 1 |
| Überschriften komplett in Versalien, Montserrat | Gemischte Schreibung, Bricolage Grotesque | Versalien sind schwerer zu lesen, im Deutschen mit langen Wörtern doppelt (Kapitel 26) |
| Einwilligungsfenster blockiert beim Laden die ganze Seite, Bewertungsplakette als Fremdlogo, Kartenausschnitt eines Fremddienstes | Kein Banner in der Vorlage (kommt im Bauablauf mit echter Skriptblockierung), keine Fremdplakette, Karte als eigene Zeichnung | Funktionslose Leiste wäre eine Attrappe, Fremdlogos ohne Freigabe sind rechtlich offen |
| Schriftzug und Zahlenaussagen ("nur 3 Wochen", "Festpreis", "ohne unerwartete Zusatzkosten") als feste Zusagen | Zeitraum und Preis nur als "Angebot mit klaren Positionen" und "Zeitplan vorab" | Feste Fristen und Preisgarantien sind abmahnfähig, sofern nicht belegt (siehe Offen) |
| Echte Fotos und Personen | Gezeichnete Platzhalter ohne Gesicht, Beispielnamen | Keine fremden Bildrechte, Personenfotos brauchen Freigabe |

## Eignung
Handwerksbetriebe mit Gesamtleistung über mehrere Gewerke (Heizung, Bad, Dach, Fenster, Elektro), deren Kunden Angst vor Verzögerung, Zusatzkosten und Koordinationsaufwand haben. Verkauft wird über Rückruf, die Seite führt vom Versprechen (aus einer Hand) über den Vergleich und den Ablauf zum Rückrufformular. Ansprache im Sie. Nicht geeignet für Produktseiten mit großem Sortiment, für Shops und für Marken, die über Atmosphäre statt Verlässlichkeit verkaufen. Abgesetzt von t127 (Produktsystem, Spuren statt Pinning): hier Dienstleistung, Rahmentafeln, ein Ablauf als Hauptdarsteller.

## Sektionsfolge
Kopfleiste mit Logozunge; Held (Rahmentafel mit gezeichneter Szene, Aussage, Aktion, Telefon); Einstieg (Beratungsszene mit Beispielzahl, Aussage); Punkte (drei Bildkarten); Vergleich (dunkle Tafel, zwei Weißkarten); Leistung (Akkordeon mit vier Punkten, Zeichnung); Projekte (Kartenspur mit Pfeilen); Ablauf (Sandtafel mit Kerbe, vier Karten im Zickzack, Pfad); Beratung (dunkle Tafel mit Kerbe, Text, Rückrufformular); Team (zwei Karten); Standort (gezeichnete Karte, Karte darüber); Fragen (sechs Einwände mit Plus); Fuß (weiße Karte über gezeichnetem Raum).

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Held | Sonne atmet, Lüfter der Wärmepumpe dreht, Schleier dunkelt beim Scrollen | CSS Keyframes (`transform`), `data-abdunkeln` |
| Kopf | Leiste bekommt beim Scrollen einen dunklen Grund, Abschnittsanzeige | `bewegung.js` (`gescrollt`, `aria-current`), CSS (`background-color`) |
| Einstieg, Punkte, Vergleich, Leistung | Einblenden, Karten staffeln, Zahl zählt hoch | `data-zeig`, `data-staffel`, `data-zaehle` |
| Ablauf | Karten kommen abwechselnd von links und rechts, der Pfad deckt sich von oben nach unten auf, solange der Abschnitt durchs Bild läuft | `data-zeig="links"` und `"rechts"`, `stil.js` setzt `--pfad`, CSS `clip-path` |
| Projekte | Kartenspur mit Einrasten, Pfeile scrollen eine Karte | CSS `scroll-snap`, `stil.js` (`scrollBy`) |
| Akkordeon, Fragen | Pfeil dreht, Plus wird zum Kreuz, eine Antwort offen | CSS (`transform`), `data-exklusiv` |
| Kopf (Handy) | Menü als Panel | `bewegung.js` |

Nichts pinnt, deshalb gibt es kein Scroll Budget zu verwalten (die Zeichnung im Abschnitt Leistung bleibt ab 62 rem mit `position: sticky` stehen, ohne Scrollbindung). Bei reduzierter Bewegung stehen alle Zustände im Endbild, der Pfad ist vollständig, nichts läuft. Ohne JavaScript steht alles sichtbar, die Spur bleibt mit Wischen und Tastatur bedienbar (Pfeile entfallen), das Menü steht auf dem Handy dauerhaft offen.

## Tokens (marke.css)
`--flaeche`, `--flaeche-alt`, `--flaeche-dunkel` (Kohle), `--text`, `--text-leise`, `--linie`, `--akzent`, `--akzent-text`, `--schrift-titel` (Bricolage Grotesque), `--schrift-text` (Hanken Grotesk), `--radius-knopf`, `--radius-karte`, `--radius-bild`, `--radius-tafel`, `--rahmen`, `--titel-gewicht`, `--titel-spur`, `--glut`, `--glut-hell`, `--dampf`, `--kalt`, `--haus`, `--dach`, `--metall`, `--metall-schatten`, `--boden`, `--licht-warm`, `--haut`, `--haar`, `--himmel-oben`, `--himmel-unten`, `--rohrglanz`, `--text-auf-dunkel`, `--text-leise-dunkel`, `--marke-ton`, `--nacht-grund`, `--linie-dunkel`, `--feld-rand`, `--weiss`.

## Marke wechseln
Nur `marke.css` ändern, bei anderem Gewerk zusätzlich die Zeichnungen (Symbole `z-*`) und den Rohrpfad tauschen. Kontrast (selbst gerechnet, WCAG):
| Paar | Wert |
|---|---|
| `--text` auf `--flaeche` / `--flaeche-alt` | 14,7 zu 1 / 13,0 zu 1 |
| `--text-leise` auf `--flaeche` / `--flaeche-alt` | 7,3 zu 1 / 6,4 zu 1 |
| `--akzent-text` auf `--akzent` | 7,8 zu 1 |
| `--text-auf-dunkel` auf `--flaeche-dunkel` | 14,7 zu 1 |
| `--text-leise-dunkel` auf `--flaeche-dunkel` / `--nacht-grund` | 9,7 zu 1 / 8,2 zu 1 |
| `--marke-ton` auf `--flaeche-dunkel` (Kicker, Symbole) | 7,8 zu 1 |
| `--feld-rand` auf `--flaeche` (Bedienelement) | 4,3 zu 1 |
| `--glut` auf `--flaeche` (nur Symbole und Plus, nie Text) | 4,5 zu 1 |
Nicht gerechnet: Text im Held über Schleier und Zeichnung (Verlauf, Wert hängt von der Stelle ab; Schleier an der Textstelle ist nahezu Kohle, geprüft nur im Bild), Weißtext auf den Punktkarten über der Zeichnung (unterer Verlauf deckt bis 95 Prozent).

## Offen
- Echte Fotos (siehe BILDER.md). Die Zeichnungen sind Platzhalter mit eigener Handschrift.
- Formulare senden nichts. Turnstile, Versand, Bestätigungsmail und Einwilligung baut der Bauablauf. Die Einwilligungsleiste fehlt bewusst.
- Zahlen (15 Jahre), Beispielnamen, Antworten und Projekttitel sind Beispiele und tragen den Zusatz. Keine Bewertungssterne, keine Fremdlogos.
- Rechtlich heikel: Aussagen zu Festpreis, Dauer ("in wenigen Wochen"), Förderung und Kostenrahmen sind absichtlich neutral gehalten (Angebot mit Positionen, Zeitplan vorab, Unterlagen für Anträge). Vor Auslieferung vom Betrieb belegen lassen und rechtlich prüfen, ebenso die Frage zu Kosten und zur Übergangslösung.
- Zickzack und Pfad ab 62 rem, darunter stehen die Karten untereinander ohne Pfad. Der Pfad liegt über Prozentwerte auf gleich hohen Zeilen, bei stark unterschiedlich langen Texten die Kurven in `index.html` nachführen.
- Kopfleiste: Zwischen 40 und 82 rem trägt die Leiste Logo, Knopf und Menüknopf, das Menü liegt im Panel. Ohne JavaScript steht das Panel dort immer offen.
- Nicht getestet: echte Geräte, Safari, Screenreader (Spur, Pfad ist `aria-hidden`).

## Conversion Playbook
Titel 54 Zeichen, Beschreibung unter 160. Primär CTA "Beratung vereinbaren" in Kopfzeile, Held, Einstieg, Projekten, Ablauf, Standort, Fragen und als Absendeknopf im Formular. Telefon im Held, Menü, Beratung und Fuß. Einwand FAQ mit sechs `details`, Antworten als Beispiel markiert. Formular mit vier Feldern, Feldhinweise unter Telefon und E-Mail, Telefon statt E-Mail als Pflichtfeld (Rückruf). Heldformel als Kommentar vor der H1 (Zielgruppe, Problem, Lösung, Risiko weg). Beispielbelege tragen den Zusatz Beispiel.

## Abschnitte (Baukasten)
| Kennung | Kategorie | Prinzip |
|---|---|---|
| kopf | navigation | Logo in einer Kerbe der Leiste, Menü seitlich, Hauptaktion immer in Reichweite |
| held | hero | Rahmentafel mit Szene, Aussage links, Aktion und Telefon |
| einstieg | about | Szene mit Beispielzahl neben dem Versprechen aus einer Hand |
| punkte | features | Drei Bildkarten mit Verb und Pfeilknauf nennen die Prüfpunkte |
| vergleich | comparison | Zwei Weißkarten auf Dunkel stellen Einzelbeteiligte und eine Hand gegenüber |
| leistung | services | Akkordeon mit Haken neben einer Zeichnung, ein Punkt offen |
| projekte | cases | Kartenspur mit Pfeilen zeigt Beispiele, klar gekennzeichnet |
| ablauf | process | Vier Karten im Zickzack mit Pfad und Eckscheibe machen den Weg lesbar |
| beratung | forms | Kerbe, Erklärung und vierfeldriges Rückrufformular auf einer Tafel |
| team | team | Zwei Porträtkarten mit Namensschild |
| standort | about | Karte über gezeichneter Karte nennt Adresse und Aktion |
| fragen | faq | Sechs Einwände mit Plus vor dem letzten Aufruf |
| fuss | footer | Weiße Karte über gezeichnetem Raum mit Navigation und Rechtstexten |
