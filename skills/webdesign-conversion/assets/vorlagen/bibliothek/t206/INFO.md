# t206 Café und Gastro mit Standorten und Gutschein

Conversion Auswahl. Prinzip nach https://sorella-cafe.de/ (Café mit Frühstück und Brunch an zwei Standorten, eigene Aufnahme mit Playwright bei 1440 und 390 Pixel, Seitenlänge gemessen 11177 px bei 1440). Aufbau, Sektionsfolge und Art der Bewegung als Prinzip übernommen, die Vorlage ist die verbesserte Fassung. Text, Bild, Icon, Logo, Marke und Code der Quelle sind nicht kopiert. Marke "Mohnblume Café", Adressen, Zeiten, Preise und Antworten sind Beispiele.

## Analyse der Quelle
| Beobachtung | Bewertung |
|---|---|
| Sektionsfolge: Held mit Reservieren, Vibe ("Ein Vibe. Zwei Städte."), Erlebnis, Gästestimmen, Bestseller, Gutschein, Standorte, FAQ mit 8 details, Öffnungszeiten, Newsletter | Stärke: klare Geschichte vom Gefühl zur Reservierung, Gutschein als eigener Block |
| Primäraktion RESERVIEREN in Kopf und Held, zwei Standorte als Auswahl | Stärke, wird übernommen |
| Bestseller mit Gericht, Beschreibung und Knopf | Stärke, wird übernommen (mit Preis) |
| FAQ mit 8 Fragen zu Reservierung, Hunden, vegan, Gutschein | Stärke, wird übernommen |
| Kein tel: Link auf der Startseite (gezählt 0) | Lücke: Anrufen unmöglich, mobil der kürzeste Weg fehlt |
| h1 leer (gemessen: eine h1 ohne Text) | Lücke: SEO und Screenreader ohne Hauptüberschrift |
| Öffnungszeiten und Route erst tief unten, kein Formular auf der Seite | Lücke: Zeiten, Telefon und Route nicht je Standort gebündelt |
| Gutschein ohne sichtbaren Betrag und ohne Auswahl (im Scan ohne Text) | Lücke: Kaufweg nicht erkennbar |
| Gästestimmen mit Sternen und Gesamtnote | in der Vorlage nur als Platzhalter, keine erfundenen Belege |
| Seitenlänge 11177 px, viel leerer Raum in der Aufnahme (Bildlauf, Lazy Loading) | nicht übernommen, Vorlage ist kürzer |

Verbessert: genau eine h1 mit Inhalt, tel: Links je Standort, Schnellzugriff Anrufen und Route je Standort direkt unter dem Held, mobile Leiste mit den zwei wichtigsten Wegen, Reservierungsformular mit fünf Feldern, Gutschein mit Betragswahl, Zeitentabelle mit Markierung des heutigen Tags, Conversion Raster vollständig.

Nicht erfasst: Ladezeit, Verhalten beim Wischen der Bildleisten, Hover, Videoanteile, Zwischenbreiten.

## Eignung
Cafés, Restaurants und Bäckereien mit zwei oder mehr Standorten, die Reservierung, Gutscheinverkauf und Anfahrt auf einer Seite bündeln wollen. Conversion Ziel: Tisch reservieren oder Anfahrt je Standort, Gutschein kaufen, Newsletter.

## Sektionsfolge
Kopf; Held; Schnellzugriff je Standort; Vibe; Bestseller; Gutschein; Gästestimmen (Platzhalter); Standorte mit Zeiten; Fragen (8); Reservierung (5 Felder); Newsletter; Fuß; mobile Leiste.

## Kernprinzipien
| Prinzip | Beleg | Status |
|---|---|---|
| Ein Gefühl, zwei Adressen: die Seite verkauft erst die Stimmung, dann den Standort | Reihenfolge Vibe, Erlebnis, Bestseller, Standorte | beobachtet |
| Gutschein als eigener Block statt Fußnote | eigener Abschnitt der Quelle | beobachtet |
| Reservieren in Kopf und Held | Knopf in beiden | beobachtet |
| Bestseller mit Gericht als Kaufanreiz | drei Gerichte mit Knopf | beobachtet |
| Einwand FAQ vor der Aktion | 8 details | beobachtet |
| Zeiten, Telefon und Route je Standort in zwei Tipps gebündelt | Lücke der Quelle, hier gelöst | abgeleitet |
| Mobile Leiste mit Reservieren und Route/Telefon | Annahme, dass mobil der Weg vor dem Besuch kurz sein muss | abgeleitet |
| Betrag wählen und sofort sehen | Gutscheinkarte folgt der Wahl | abgeleitet |

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Karten, Listen | blenden gestaffelt ein | `data-zeig`, `data-staffel` aus `bewegung.js` |
| Gutschein | Betragswahl, Karte zeigt den Betrag, leicht gedreht | `stil.js`, CSS `transform` |
| Standorte | heutiger Tag wird markiert | `stil.js` |
| FAQ | Akkordeon, Plus dreht zu Kreuz | `data-exklusiv`, CSS |
| Kopf | Menü als Panel auf dem Handy, Abschnittsanzeige | `bewegung.js` |

Nichts pinnt. Bei reduzierter Bewegung stehen alle Zustände im Endbild, ohne JavaScript bleibt alles sichtbar (Betragsknöpfe schalten dann nichts, der Shoplink bleibt).

## Tokens (marke.css)
`--flaeche`, `--flaeche-alt`, `--flaeche-dunkel`, `--text`, `--text-leise`, `--linie`, `--akzent`, `--akzent-text`, `--schrift-titel` (Bricolage Grotesque), `--schrift-text` (Instrument Sans), `--radius-*` (alle 0), `--gold`, `--salbei`, `--honig`, `--rosa`, `--nacht-grund`, Zeichnungsfarben. Schriften selbst gehostet aus `../_basis/schriften`.

## Kontrast (selbst gerechnet, WCAG)
| Paar | Wert |
|---|---|
| `--text` auf `--flaeche` / `--flaeche-alt` | 16,1 zu 1 / 14,1 zu 1 |
| `--text-leise` auf `--flaeche` / `--flaeche-alt` | 7,8 zu 1 / 6,9 zu 1 |
| `--akzent-text` auf `--akzent` | 6,5 zu 1 |
| `--akzent` als Text auf `--flaeche` (Überzeilen) | 6,0 zu 1 |
| `--text-auf-dunkel` auf `--flaeche-dunkel` | 15,3 zu 1 |
| `--text-leise-dunkel` auf `--flaeche-dunkel` / `--nacht-grund` | 9,5 zu 1 / 7,9 zu 1 |
| `--flaeche-dunkel` auf `--gold` (Knöpfe) | 9,8 zu 1 |
| `--text` auf `--salbei`, `--honig`, `--rosa` | 13,5 / 13,2 / 12,2 zu 1 |
| `--feld-rand` auf Weiß / Fläche (Bedienelement) | 5,1 zu 1 / 4,7 zu 1 |
| `--akzent-text` auf `--akzent` im Reservierungsabschnitt (Text, Link) | 6,5 zu 1 |

## Conversion Playbook
Titel 58 Zeichen, Beschreibung unter 160, genau eine h1, Primär CTA "Tisch reservieren" in Kopf, Held, Bestseller, Formular, Fuß und mobiler Leiste. Telefon je Standort in Kopf (ab 992 px), Schnellzugriff, Standorten, Formular und Fuß. Einwand FAQ mit acht `details`, Antworten als Beispiel. Reservierungsformular mit fünf Feldern, Feldhinweis unter E-Mail und Telefon (16 px), Newsletter mit einem Feld und Hinweis. Heldformel als Kommentar vor der h1, JSON-LD für beide Standorte (CafeOrCoffeeShop). Keine Bewertungsdaten im JSON-LD.

## Haus Regeln
Alles eckig (Radius 0, im Browser gemessen: 0 Elemente mit Rundung), keine Kreise, keine Zierlinien, keine Gedankenstriche, keine farbigen Akzentwörter, keine Pillen, keine kursive Serife, keine Icons ohne Funktion (es gibt nur Menüsymbol und Logozeichen).

## Abschnitte (Baukasten)
Siehe `ABSCHNITTE.json`: kopf, held, schnell, vibe, bestseller, gutschein, stimmen, standorte, fragen, reservieren, newsletter, fuss.

## Offen
- Alle Zahlen, Zeiten, Preise, Adressen, Telefonnummern und Antworten sind Beispiele (`data-beispiel`). Routenlinks und Shoplink zeigen auf `beispiel.invalid`.
- Echte Fotos fehlen, der Held trägt eine gezeichnete Platzhalterfläche mit sichtbarem Hinweis (siehe BILDER.md).
- Formulare senden nichts. Spamschutz, Versand, Bestätigungsmail, Double Opt In und echter Gutscheinshop baut der Bauablauf.
- Gästestimmen sind Platzhalter, echte Stimmen nur mit belegter Quelle.
- Ungemessen: Ladezeit, Screenreader, echte Geräte, Safari, Zwischenbreiten, Wirkung auf Reservierungen und Gutscheinverkäufe (kein A/B Test). Die Mobilleiste und die Schnellkarten sind abgeleitet, nicht belegt.
- Kontrast der Knopfzustände bei Hover ist nicht einzeln gerechnet.
