# t203 Hersteller mit Produktlinien, Katalog und Planungsanfrage

Prinzip nach https://lumexx.de/ (Startseite eines Leuchtenherstellers für Planer, Architekten und Händler, eigene Aufnahme mit Playwright bei 1440 und 390 Pixel, Seitenlänge gemessen 18369 px bei 1440). Aufbau, Raster, Sektionsfolge und Art der Bewegung sind eigenständig nachgebaut und gegenüber der Quelle verbessert. Text, Bild, Icon, Logo, Marke, Code, Schrift und Farbe sind eigen. Nichts der Quelle ist gespeichert. Beispielbranche: Leuchten und Lichtsysteme.

## Quelle und Analyse
Gemessen an der Quelle: 20 Abschnitte, Hauptmenü mit 11 Punkten und Suche, Telefon in Kopf und Fuß, 10 `details` in den häufigen Fragen, kein Formular auf der Startseite, Primärknopf wechselt mit dem Abschnitt (Produkt ansehen, Katalog herunterladen, Zum Konfigurator).

| Stärke der Quelle (als Prinzip übernommen) | Beleg | Status |
|---|---|---|
| Katalog ist ein eigener, großer Abschnitt mit Titelbild und Aktion | Abschnitt "Katalog" mit Titelbild und Knopf | beobachtet |
| Planung als Schrittfolge nimmt Planern die Scheu | Abschnitt "Beleuchtung, Schritt für Schritt geplant" | beobachtet |
| Produktlinien als Raster mit Kategoriekacheln | Kachelraster nach Leuchtentyp | beobachtet |
| Oberflächen und Varianten werden eigens gezeigt | Abschnitt zu Farben und Schienen | beobachtet |
| FAQ am Ende, Schlussaufruf mit Telefon | 10 `details`, dunkler Schluss mit Knopf und Telefonnummer | beobachtet |

| Lücke der Quelle nach unseren Maßstäben | Was die Vorlage ändert |
|---|---|
| Kein Formular auf der Startseite, der Weg zur Anfrage führt über Unterseiten | Formular mit fünf Feldern und Feldhinweisen auf der Startseite, Anliegen (Planung, Katalog, Händler) per Auswahl, Links stellen es vor |
| Primärknopf ist ein Produktlink im Held und wechselt im Verlauf | Ein Primärtext "Planungsanfrage stellen" in Kopf, Held, Oberflächen, Planung, Formular und Fuß, zweiter Weg "Katalog anfordern" |
| Held ist ein selbstlaufender Wechsler mit Pausenknopf | Ruhiger Held mit fester Aussage, Zielgruppe und Nutzen im Satz, nichts läuft außer dem Einblenden der Lichtkegel |
| Hauptmenü mit 11 Punkten | Fünf Punkte plus Telefon und Knopf |
| Keine Beleg oder Fristangabe zur Antwort der Planung | Zusage der Rückmeldefrist als Beispielangabe im Held, in der Planung und in den Fragen (Platzhalter, vom Hersteller zu füllen) |
| Seite mit rund 18000 px sehr lang, Kategorien doppelt (Kacheln und Menü) | Zwölf Abschnitte, Linien in einem Wechsler statt in Kacheln und Slidern |
| Orangefarbene Knöpfe mit weißem Text sind knapp im Kontrast (nicht nachgerechnet) | Lichtton nur mit Graphit als Text (10,8 zu 1) |

## Conversion Ziel
Planungsanfrage stellen (primär), Katalog anfordern (sekundär), Händlerkontakt (dritter Weg). B2B: Planer, Architekten, Fachhandel. Ein Formular bedient alle drei Anliegen, damit die Seite keine zweite Hürde baut.

## Sektionsfolge
Kopfleiste (5 Punkte, Telefon, Planungsanfrage); Held (Aussage, zwei Aktionen, Telefon, drei Beispielbelege, Raumzeichnung); Drei Wege (Planer, Handel, Nachschlagen); Neuheiten (drei Karten); Produktlinien (Wechsler mit vier Linien und Datenzeilen); Oberflächen (vier Farbfelder färben die Leuchte); Katalog (Titelbild, Inhalt, Aktion); Planung (vier Schritte); Nachweise (vier Beispielzahlen); Fragen (sieben Einwände); Anfrage (Formular mit fünf Feldern); Fuß.

## Kernprinzipien
| Prinzip | Beleg | Status |
|---|---|---|
| Der Katalog ist ein Angebot, kein Download Link im Fuß | eigener Abschnitt mit Titelbild und Aktion | beobachtet |
| Planung als feste Schrittfolge | Abschnitt "Schritt für Schritt geplant" | beobachtet |
| Produktlinien nach Leuchtentyp statt nach Artikelnummer | Kachelraster | beobachtet |
| Oberflächen sehen statt lesen | Farbfelder mit gezeigter Leuchte | abgeleitet |
| Zielgruppenwege am Anfang, damit Planer, Händler und Nachschlagende je ihren Einstieg finden | Quelle nennt Fachhändler, Planer, Architekten im Schlusstext | abgeleitet |
| Formular auf der Startseite mit einem Anliegen Schalter | Lücke der Quelle, nach Conversion Raster | abgeleitet |
| Eine Hauptaktion, ein Text | Conversion Raster | abgeleitet |

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Held | Lichtkegel blenden einmal ein | CSS `opacity`, `--dauer-lang` |
| Wege, Neuheiten, Planung, Nachweise, Fragen, Anfrage | Karten und Blöcke staffeln ein | `data-zeig`, `data-staffel` |
| Nachweise | Zahlen zählen beim Sichtbarwerden hoch, Endwert steht im HTML | `data-zaehle` |
| Linien | Wechsel der Tafel ohne Übergang | `stil.js` (`hidden`, `aria-pressed`) |
| Oberflächen | Farbe der Leuchte wechselt sofort | CSS `:has()` auf Radiofelder, kein JavaScript |
| Kopf | Menü als Panel unter 1024 px, Abschnittsanzeige als Hintergrund | `bewegung.js` |

Nichts pinnt, nichts läuft in Schleife, es gibt kein Scroll Budget. Bei reduzierter Bewegung stehen alle Zustände im Endbild. Ohne JavaScript stehen alle Linien untereinander, Menü und Oberflächenwahl bleiben bedienbar, Links springen zum Formular.

## Tokens (marke.css)
`--flaeche`, `--flaeche-alt`, `--flaeche-dunkel` (Graphit), `--text`, `--text-leise`, `--linie`, `--akzent`, `--akzent-text`, `--schrift-titel` (Archivo), `--schrift-text` (Hanken Grotesk), `--radius-knopf`, `--radius-karte`, `--radius-bild` (alle 0), `--titel-gewicht`, `--titel-spur`, `--lichtton`, `--lichtton-text`, `--nacht-grund`, `--text-auf-dunkel`, `--text-leise-dunkel`, `--feld-rand`, `--weiss`, `--metall`, `--metall-dunkel`, `--schirm`, `--o-weiss`, `--o-schwarz`, `--o-chrom`, `--o-sand`.

## Kontrast (selbst gerechnet, WCAG, Formel aus relativer Luminanz)
| Paar | Wert |
|---|---|
| `--text` auf `--flaeche` / `--flaeche-alt` | 15,8 zu 1 / 13,9 zu 1 |
| `--text-leise` auf `--flaeche` / `--flaeche-alt` / Weiß | 7,4 zu 1 / 6,5 zu 1 / 8,3 zu 1 |
| `--akzent-text` auf `--akzent` | 15,8 zu 1 |
| `--lichtton-text` auf `--lichtton` (Knopf auf Dunkel) | 10,8 zu 1 |
| `--lichtton` auf `--flaeche-dunkel` / `--nacht-grund` (Zahlen, Marker) | 10,8 zu 1 / 9,3 zu 1 |
| `--text-auf-dunkel` auf `--flaeche-dunkel` / `--nacht-grund` | 15,8 zu 1 / 13,6 zu 1 |
| `--text-leise-dunkel` auf `--flaeche-dunkel` / `--nacht-grund` | 9,4 zu 1 / 8,2 zu 1 |
| `--feld-rand` auf Weiß (Bedienelement) | 5,0 zu 1 |
Nicht gerechnet: Farbfelder der Oberflächen gegeneinander (Sand auf `--nacht-grund` 6,4 zu 1 gemessen, Schwarz hat deshalb einen hellen Innenrand).

## Haus Regeln
Alles eckig (alle Radien 0, geprüft im Browser an jedem Element), keine Kreise (Marker und Nummern sind Quadrate, die Radiofelder der Oberflächenwahl sind unsichtbar, sichtbar sind eckige Farbfelder), keine Zierlinien (Trennung durch Flächen und Abstand), keine Kicker, keine Gedankenstriche.

## Offen
- Echte Produkt und Raumfotos fehlen (siehe BILDER.md). Zeichnungen sind Platzhalter.
- Das Formular sendet nichts. Turnstile, Versand, Bestätigungsmail und Katalogversand baut der Bauablauf.
- Alle Zahlen, Fristen, Garantie, technische Werte und Antworten sind Beispiele (`data-beispiel`) und nicht vom Hersteller. Keine Bewertungen, keine Referenzkunden, keine Fremdlogos.
- Planungsleistung "kostenfrei bei Auftrag" in der FAQ ist eine Beispielannahme und muss mit dem Kunden geklärt werden.
- Nicht gemessen: Lighthouse, echte Geräte, Safari, Screenreader. Die Oberflächenwahl nutzt `:has()`, ohne Unterstützung bleibt die Leuchte in Weiß, die Wahl funktioniert nicht, Inhalt bleibt lesbar.
- Die Quelle wurde nur oberflächlich erfasst (Startseite, keine Unterseiten, kein Konfigurator, Verhalten der Wechsler nicht untersucht). Dass der Konfigurator vorhanden ist, haben wir nicht vertieft.

## Conversion Playbook
Titel 56 Zeichen, Beschreibung unter 160. Primär CTA "Planungsanfrage stellen" in Kopf, Held, Oberflächen, Planung, Formular und Fuß, sekundär "Katalog anfordern". Telefon in Kopf (ab 1024 px, sonst im Menü), Held, Anfrage und Fuß. Einwand FAQ mit sieben `details`, Antworten als Beispiel markiert. Formular mit fünf Feldern, Feldhinweise unter E-Mail und Telefon. Heldformel als Kommentar vor der H1. Beispielbelege tragen `data-beispiel`.

## Abschnitte (Baukasten)
| Kennung | Kategorie | Prinzip |
|---|---|---|
| kopf | navigation | Helle Leiste mit Aktion, Telefon und fünf Punkten |
| held | hero | Zielgruppe und Nutzen im Satz, zwei Aktionen, Produkt im Raum |
| wege | services | Drei Karten schicken Zielgruppen zu eigenen Aktionen |
| neuheiten | product | Drei Karten mit Weg zum Datenblatt |
| linien | interactive | Wechsler mit Zeichnung, Kurztext und Datenzeilen |
| oberflaechen | interactive | Farbfelder färben die Leuchte um, ohne Skript |
| katalog | cta | Katalogtitel macht das Angebot greifbar |
| planung | process | Vier Schritte, die zeigen, was nach der Anfrage kommt |
| nachweise | trust | Vier Beispielzahlen, klar markiert |
| fragen | faq | Einwände direkt vor dem Formular |
| anfrage | forms | Ein Formular, drei Anliegen, fünf Felder |
| fuss | footer | Aktion, Telefon, Mail |
