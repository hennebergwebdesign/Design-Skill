# t201 Fitnessstudio mit Preisanker und Probetraining

Conversion Auswahl. Prinzip nach https://limitless-lifestyle.de/ (Startseite einer Studiokette, eigene Aufnahme mit Playwright bei 1440 und 390 Pixel, ganze Seite, Seitenlänge gemessen 7260 px bei 1440), als Aufbau, Sektionsfolge und Art der Preisdarstellung neu und verbessert gebaut. Text, Bild, Icon, Logo, Code, Schrift und Farbe sind eigen. Kein Bild und kein Text der Quelle ist gespeichert oder übernommen. Alle Preise, Zeiten, Flächen und Bewertungswerte sind Beispiele und mit `data-beispiel` markiert.

## Conversion Ziel
Probetraining buchen. Primär CTA mit festem Text "Probetraining buchen": Kopfzeile, Held, beide Tarifkarten, Ablauf, drei Studiokarten, Formular und feste Handyleiste (zehnmal im HTML). Telefon als zweiter Weg in Kopf, Held, Kontakt, Fuß und Handyleiste.

## Analyse der Quelle
Erfasst: Sektionsfolge, Hero Aussage und CTA, Platz von Preis, Beweis, Standorten, Formular und Telefon. Nicht erfasst: Hover, Verhalten bei Zwischenbreiten, Ladeverhalten der Bilder, Inhalt hinter den Einblendungen, die beim Lauf teils nicht im Seitentext standen (Kurse, Standortdetails, Galerie, Instagram).

Sektionsfolge der Quelle: dunkle Kopfleiste mit fünf Menüpunkten und Knopf "Probetraining"; Held mit Studiofoto, Aussage, Ortsliste, Knopf und Google Bewertung (4,6 von 5, 641 Bewertungen) neben einer Angebotskarte mit 12 € statt 24 €; Angebotsabschnitt mit zwei Tarifen (Einzel 12 € statt 24 €, Familie 40 € statt 80 €) und Knopf "Jetzt Termin anfragen"; über 100 Kurse mit Kursarten und Bildreihe; Studios als Liste mit Kartenansicht; Wellness Pässe; Galerie; Instagram; Abschlussaufruf; Fuß mit Trägergesellschaften.

| Stärke der Quelle | Behandlung |
|---|---|
| Preisanker im Held, direkt neben dem Knopf (12 € groß, 24 € durchgestrichen, Erstlaufzeit frei wählbar) | übernommen als Prinzip, eigene Gestaltung als Signalorange Karte |
| Zwei Tarife mit je eigenem Vergleichspreis und Knopf | übernommen als Prinzip |
| Beweis (Sterne, Zahl) liegt im Held neben dem Knopf | übernommen als Prinzip, als Platzhalter markiert |
| Eine Mengenzahl als Argument (über 100 Kurse) | übernommen, mit Kursplan belegt |
| Ein Vertrag, alle Standorte, jeder Standort mit eigenem Knopf | übernommen |
| Wellness Pässe unabhängig vom Tarif | übernommen |

| Lücke der Quelle nach unseren Maßstäben | Verbesserung in t201 |
|---|---|
| Kein Telefon im Seitentext und keine Rufnummer am Knopf | Telefon in Kopf, Held, Kontakt, Fuß und Handyleiste, `tel:` Link |
| Keine Einwand FAQ (Kosten, Bindung, Einstieg) | sieben Einwandfragen als Akkordeon |
| Kein Formular auf der Seite, nur Knöpfe mit Weiterleitung | Formular mit fünf Feldern, Feldhinweisen unter E-Mail und Telefon |
| Kein Rechenweg: "12 € statt 24 €" nennt nicht, was die Erstlaufzeit insgesamt kostet | Rechner für die Erstlaufzeit mit Gesamtbetrag, Vergleich und Ersparnis, Startgebühr und Preis danach stehen am Preis |
| Ablauf des Probetrainings wird nicht erklärt | drei Schritte vom Termin bis zur Entscheidung |
| Zwei verschiedene Knopftexte ("Zum Probetraining", "Jetzt Termin anfragen", "Probetraining anfragen") | ein fester Text überall |
| Gelbe Akzentwörter in Überschriften, Randlinien um Karten, Zierstriche | Überschriften einfarbig, Flächen statt Linien, alles eckig |
| Hauptnavigation und Aktion auf dem Handy nur im Menü | feste Handyleiste mit Knopf und Telefon |
| Bewertung steht ohne Quelle da | Platzhalter mit Hinweis, echte Zahl und Quelle einzusetzen |

## Sektionsfolge
Kopfleiste (5 Menüpunkte, Telefon, Knopf); Held (Aussage, Knopf, Telefon, Beweis, Preisanker als Karte, Hantel als Zeichnung); Preise (Rechner, Tarif Einzel, Tarif Familie); Ablauf (drei Schritte); Kurse (Zahl, Kursarten, Beispielwoche); Studios (drei Karten); Wellness (drei Pässe); Beweis (drei Platzhalterstimmen, Instagram Link); Fragen (sieben Einwände); Kontakt (Formular mit fünf Feldern); Fuß; feste Handyleiste.

## Kernprinzipien
| Prinzip | Beleg | Status |
|---|---|---|
| Preisanker: Normalpreis durchgestrichen, Einstiegspreis groß, im ersten Bildschirm | Angebotskarte im Held der Quelle bei 1440 | beobachtet |
| Preis, Knopf und Beweis liegen beieinander | Quelle: Knopf, Sterne und Zahl in einer Zeile | beobachtet |
| Hauptaktion immer "Probetraining", Preise und Bindung als Nebensatz | Kopf, Held, Karten der Quelle | beobachtet |
| Ein Vertrag, alle Standorte als Einwandentschärfung | Abschnitt Studios der Quelle | beobachtet |
| Probe vor Bindung senkt das wahrgenommene Risiko | Aufbau der Seite | abgeleitet |
| Gesamtbetrag der Erstlaufzeit vorrechnen macht den Preisanker glaubwürdig | eigene Ergänzung | abgeleitet |
| Beantwortete Einwände (Kosten, Bindung, Startgebühr) erhöhen die Buchungsbereitschaft | eigene Ergänzung, Playbook | abgeleitet |

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Held | Hantelscheiben fahren einmal von den Seiten ein (0,6 s, große nicht bediente Fläche) | CSS Keyframes (`transform`, `opacity`) |
| Held, Preise, Ablauf, Studios, Wellness, Beweis, Kontakt | Blöcke blenden gestaffelt ein | `data-zeig`, `data-staffel` aus `bewegung.js` |
| Kurse | Zahl zählt beim Sichtbarwerden hoch, Endwert steht im HTML | `data-zaehle` |
| Preise | Wahl der Erstlaufzeit rechnet Betrag, Vergleich und Ersparnis neu | `stil.js` (Rechner, `aria-live`) |
| Fragen | Akkordeon, nur ein Eintrag offen | `data-exklusiv` |
| Kopf | Menü als Panel auf dem Handy, Abschnittsanzeige | `bewegung.js` |

Bei reduzierter Bewegung stehen alle Zustände im Endbild. Ohne JavaScript bleibt alles sichtbar, das Ergebnis des Rechners steht für sechs Monate im HTML, das Menü bleibt offen.

## Tokens (marke.css)
`--flaeche`, `--flaeche-alt`, `--flaeche-dunkel`, `--text`, `--text-leise`, `--linie`, `--akzent`, `--akzent-text`, `--schrift-titel` (Archivo), `--schrift-text` (Hanken Grotesk), `--radius-knopf`, `--radius-karte`, `--radius-bild` (alle 0), `--titel-gewicht`, `--titel-spur`, `--nacht-grund`, `--text-auf-dunkel`, `--text-leise-dunkel`, `--linie-dunkel`, `--feld-rand`, `--weiss`, `--fokus`. Schriften aus `../_basis/schriften`, nichts von Fremdservern.

## Kontrast (selbst gerechnet, WCAG)
| Paar | Wert |
|---|---|
| `--text` auf `--flaeche` / `--flaeche-alt` | 15,6 zu 1 / 13,6 zu 1 |
| `--text-leise` auf `--flaeche` / `--flaeche-alt` / `--weiss` | 7,1 / 6,2 / 8,1 zu 1 |
| `--akzent-text` auf `--akzent` (Knöpfe, Preiskarte) | 5,7 zu 1 |
| `--akzent-text` auf Hover Orange `#ff7544` | 6,7 zu 1 |
| `--akzent` als Text auf `--flaeche-dunkel` / `--nacht-grund` | 5,7 / 5,0 zu 1 |
| `--text-auf-dunkel` auf `--flaeche-dunkel` / `--nacht-grund` | 15,6 / 13,7 zu 1 |
| `--text-leise-dunkel` auf `--flaeche-dunkel` / `--nacht-grund` | 9,0 / 7,9 zu 1 |
| `--feld-rand` auf `--weiss` / `--flaeche` (Bedienelement, mindestens 3 zu 1) | 5,0 / 4,4 zu 1 |
Orange ist nie Text auf Hell (2,7 zu 1). Orange Knöpfe auf Hell haben nur durch ihre Beschriftung Kontrast, die Fläche allein liegt unter 3 zu 1.

## Haus Regeln, Stand der Prüfung
Alles eckig: im Browser kein Element mit Radius über 0. Keine Kreise, Punkte und Marker sind Quadrate. Keine Zierlinien, Trennung durch Flächen. Durchgestrichene Preise sind Inhalt, keine Zier. Keine Gedankenstriche, keine Spiegelstriche, keine farbigen Akzentwörter, keine Pillen, keine kursiven Serifen.

## Offen
- Alle Zahlen sind Beispiele: Preise, Startgebühr, Kursplan, Flächen, Öffnungszeiten, Bewertungswert. Die Quelle nennt 12 € und 24 €, 40 € und 80 €, über 100 Kurse und 4,6 von 5; ob diese Werte für den Kunden gelten, ist nicht geprüft.
- Bewertungen sind Platzhalter, keine echten Stimmen. Echte Google Bewertungen mit Quelle einsetzen oder den Abschnitt streichen.
- Echte Studiofotos fehlen (siehe BILDER.md).
- Formular sendet nichts. Versand, Spamschutz, Bestätigungsmail und Einwilligung baut der Bauablauf.
- Der Rechner rechnet mit festen Beispielwerten (12 und 24) in `stil.js`.
- Ungemessen: Wirkung auf die Buchungsquote, Ladezeit (nur lokal ohne Netz gesehen), Screenreader Durchlauf, echte Geräte. Gesehen im Browser bei 390 und 1440 Pixel, normal und mit reduzierter Bewegung, Tab Durchlauf ohne Fokusverlust.
