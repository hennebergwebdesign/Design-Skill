# t207 Mittelständischer Leistungsbetrieb mit Fachbereichen und Direktkontakt

Quelle: zwei ausgelieferte Live Seiten eines Archetyps, https://dig-sanitaetsdienst.de/ (Rettung, Sanitätsdienst, Brandschutz) und https://www.heidemann-gebaeudetechnik.de/ (Gebäudetechnik). Eigene Aufnahme mit Playwright bei 1440 und 390 Pixel, ganze Seite. Gemessen: DiG Startseite 9644 px (1440) und 16179 px (390), Heidemann 2385 px (1440) und 3037 px (390). Text, Bild, Icon, Logo, Marke, Code und Farbe sind eigen, nur das Prinzip ist übernommen. Beispielbranche: Gebäudetechnik und Prüfung mit vier Fachbereichen.

## Analyse der Quellen

DiG, Sektionsfolge (gemessen): Kopf mit Menü (Home, Leistungen, Über uns, Jobs, News, Kontakt) und rotem Knopf, Held (Aussage, ein Knopf), Kennzahlenband, Leistungen (zehn Unterseiten als Karten, 1640 px), Krankentransport, drei Bereiche, Instagram, News, Über uns, Google Bewertungen, Kontakt mit Formular, Fuß. Heidemann: Kopf mit drei Punkten, Held mit Aussage und Fließtext, Absatz Leistungen mit fünf Gewerken als Liste, Fuß.

| Beobachtet | Bewertung |
|---|---|
| DiG: ein Knopf Jetzt kontaktieren im Kopf, im Held, bei den Leistungen, im Kontaktblock (dreimal und mehr) | stark, übernommen als Prinzip: ein Satz für die Hauptaktion |
| DiG: sechs tel Links, Nummer im Kopf und im Kontaktblock | stark, übernommen: Telefon je Bedarf |
| DiG: Kennzahlenband, Jobs als Menüpunkt | stark, übernommen: Zahlen und Karriere als eigener Platz |
| DiG: Formular mit Leistungsauswahl, acht Felder (Leistung, Name, Firma, E-Mail, Telefon, Zeitraum, Ort, Nachricht), Formular erst ab etwa 7900 px | Lücke: mehr als fünf Felder, tief auf der Seite |
| DiG: Menü mit mehr als 15 Unterpunkten, Leistungen als verschachtelte Unterseiten, Jobs führt auf eine fremde Bewerberseite | Lücke: keine Weiche nach Bedarf |
| DiG und Heidemann: keine FAQ (details gleich 0) | Lücke: Einwände unbeantwortet |
| Heidemann: kein tel Link, kein Formular, kein Knopf auf der Startseite, Kontakt nur über Menüpunkt | Lücke: keine Direktkontaktmöglichkeit im Held |
| Heidemann: Gewerke als Fließtext und Liste ohne Verlinkung, Logo auf dunklem Grund schwer lesbar, farbiger Akzenttext im Held | Lücke: kein Weg je Gewerk, Kontrast und KI Tell |
| Heidemann: Cookie Banner mit Akzeptieren und Ablehnen | stark, aber in dieser Vorlage nicht enthalten (Consent baut der Bauablauf) |

Verbessert in t207: Auswahl Ich brauche X im Held statt Unterseiten, vier Fachbereichskarten mit Ansprechperson, Durchwahl und Rückrufknopf, der den Bedarf im Formular vorwählt, ein Formular mit fünf Feldern und Feldhinweisen weit oberhalb des Fußes, Einwand FAQ, Ablauf, ein Platz für Recruiting, ein einheitlicher Knopftext, alles eckig.

## Kernprinzipien
| Prinzip | Beleg | Status |
|---|---|---|
| Eine Hauptaktion mit gleichem Text im Kopf und mehrfach auf der Seite | DiG: Jetzt kontaktieren im Kopf, Held, Leistungen, Kontakt | beobachtet |
| Telefon ist die zweite Hauptaktion | DiG: sechs tel Links | beobachtet |
| Kennzahlen früh als Größenbeleg | DiG: Band direkt unter dem Held | beobachtet |
| Recruiting hat einen festen Platz, kein Streuen | DiG: Jobs im Menü | beobachtet |
| Weiche nach Bedarf statt Unterseiten (Ich brauche X führt zu einem Bereich mit Direktkontakt) | Lücke beider Quellen, Ableitung | abgeleitet |
| Direktkontakt je Fachbereich (Person, Durchwahl, Rückruf), der Bedarf wandert ins Formular | Lücke beider Quellen, Ableitung | abgeleitet |
| Ablauf nimmt die Hemmschwelle vor dem Anruf | Ableitung aus Playbook | abgeleitet |
| Einwand FAQ gegen die Sorge, in der falschen Abteilung zu landen | Quellen ohne FAQ, Ableitung | abgeleitet |

Nicht erfasst: Verhalten der Seiten bei Zwischenbreiten, Ladezeiten, Hover, tatsächliche Rückrufzeiten und Konversionsraten beider Betriebe, Inhalte hinter Menüpunkten (Unterseiten, News, Jobs), Reaktion der Seiten auf Bot Schutz (beide waren abrufbar).

## Eignung
Betriebe mit zwei bis sechs Fachbereichen oder Gewerken, die per Anruf oder Rückruf verkaufen: Gebäudetechnik, Elektro, Sicherheit, Prüfdienste, Rettungs und Sanitätsdienst, Facility Service. Weniger geeignet für Betriebe mit einem einzigen Angebot (dort reicht ein Held mit Formular) und für Online Shops. Ansprache im Sie. Keine Heil oder Leistungsversprechen, keine Zertifikate ohne Beleg.

## Sektionsfolge
Kopfleiste (sechs Menüpunkte, Telefon, Rückruf anfordern); Held (Aussage, Knopf, Zentrale, Weiche A bis D); Fachbereiche (vier Karten mit Direktkontakt); Ablauf (vier Schritte); Betrieb (Text, drei Beispielzahlen, Gebäudeschema); Karriere (drei Beispielstellen, Bewerbung, Personaltelefon); Fragen (sechs Einwände); Kontakt (Durchwahlen, Formular mit fünf Feldern); Fuß.

## Conversion Ziel
Hauptziel: Direktkontakt je Fachbereich (Anruf über die Durchwahl, Rückruf über Knopf und Formular). Zweites Ziel: Recruiting, ein Platz (Abschnitt Karriere, Knopf Bewerbung senden, Telefon der Personalstelle). Primär CTA: Rückruf anfordern, gezählt sieben Mal (Kopf, Held, vier Karten, Formular).

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Held | Weiche gleitet von rechts ein, Pfeil rückt beim Überfahren vor | `data-zeig`, CSS (`transform`) nur bei Maus und ohne reduzierte Bewegung |
| Fachbereiche, Ablauf | Karten staffeln ein | `data-staffel`, `data-zeig` |
| Betrieb | Zahlen zählen hoch, Schema skaliert ein | `data-zaehle`, `data-zeig="skala"` |
| Karriere, Kontakt | Blöcke blenden ein | `data-zeig` |
| Fachbereich Ziel | Ziel eines Ankers bekommt einen Rahmen | CSS `:target` |
| Kopf | Menü als Panel auf dem Handy, Abschnittsanzeige | `bewegung.js` |
| Kontakt | Bedarf wird aus dem Rückrufknopf vorgewählt | `stil.js` |

Nichts pinnt. Bei reduzierter Bewegung und ohne JavaScript stehen alle Zustände im Endbild, alle Anker und das Formular bleiben bedienbar.

## Tokens (marke.css)
`--flaeche`, `--flaeche-alt`, `--flaeche-dunkel`, `--text`, `--text-leise`, `--linie`, `--akzent`, `--akzent-text`, `--schrift-titel` (Archivo), `--schrift-text` (Hanken Grotesk), `--radius-knopf`, `--radius-karte`, `--radius-bild` (alle 0), `--titel-gewicht`, `--titel-spur`, `--signal`, `--nacht-grund`, `--text-auf-dunkel`, `--text-leise-dunkel`, `--feld-rand`, `--weiss`, `--schema-a`, `--schema-neutral`.

## Kontrast (selbst gerechnet, WCAG 2.x)
| Paar | Verhältnis |
|---|---|
| Text #121d1b auf Fläche #f3f4f1 | 15,6 zu 1 |
| Text auf Fläche alt #e3e7e3 | 13,8 zu 1 |
| Text leise #46534f auf Fläche | 7,3 zu 1 |
| Text leise auf Fläche alt | 6,4 zu 1 |
| Text leise auf Weiß | 8,0 zu 1 |
| Weiß auf Akzent #a83a08 (Knopf, Kennzeichen) | 6,4 zu 1 |
| Akzent als Text auf Fläche, auf Fläche alt | 5,8 zu 1, 5,1 zu 1 |
| Petrol #12252d auf Signal #ffb26b (Knopf auf Dunkel) | 8,9 zu 1 |
| Text hell #f3f4f1 auf Petrol, auf Nachtgrund | 14,3 zu 1, 11,8 zu 1 |
| Text leise hell #b9c8c4 auf Petrol, auf Nachtgrund | 9,1 zu 1, 7,5 zu 1 |
| Feldrand #66736f auf Weiß (Bedienelement, mindestens 3 zu 1) | 4,9 zu 1 |

Nicht rechnerisch nachgemessen: Signal als Fokusring auf Petrol (aus Paar Signal auf Petrol, 8,9 zu 1). Zielgrößen: Knöpfe, Links in Menü, Fuß und Direktkontakten mindestens 44 px hoch (per Skript im Browser gemessen, Textlinks im Fließtext ausgenommen).

## Prüfstand
`bibliothek-conversion.mjs t207` 0 Fehler, 0 Warnungen; `pruefe-striche.mjs`, `pruefe-geschmack.mjs`, `pruefe-motion.mjs`, `bibliothek-abschnitte.mjs --pruefen` ohne Befund. Browser bei 390 und 1440 Pixel, normal, reduziert und ohne JavaScript: kein waagerechter Überlauf, keine Konsolenfehler, nichts unsichtbar, kein Radius größer 0, Tab Durchlauf mit sichtbarem Fokus.

## Offen
* Nicht gemessen: Ladezeit, Wirkung auf Rückrufquote, Screenreader, echte Geräte. Alle Zahlen, Zeiten, Stellen und Namen sind Beispiele (`data-beispiel`).
* Fotos, Zertifikate, Partner und Bewertungen fehlen bewusst, nur mit echten Belegen ergänzen.
* Formularversand, Spamschutz, Consent, Impressum und Datenschutz baut der Bauablauf. Bewerberdatenschutz ergänzen.
* Cookie Banner mit gleichwertigem Ablehnen (bei Heidemann beobachtet) ist hier nicht enthalten.
* Die Weiche setzt die Zuordnung Bedarf zu Fachbereich voraus; bei Betrieben mit mehr als sechs Bereichen braucht es eine Vorauswahl.
