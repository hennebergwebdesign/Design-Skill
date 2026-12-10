# t202 Beratung mit Erstgespräch und Anbietervergleich

Conversion Auswahl. Quelle: https://aureus-consulting.de/ (Startseite einer Beratung für Buchhaltung, Backoffice und Gründung), eigene Aufnahme mit Playwright bei 1440 und 390 Pixel, Seitenlänge gemessen 12144 px bei 1440. Aufbau, Sektionsfolge und Prinzipien sind übernommen, Text, Bild, Icon, Code, Schrift und Farbe sind eigen. Conversion Ziel: unverbindliches Erstgespräch anfragen. Die Angabe der Agentur "4 mal mehr Anfragen" ist eine Kundenangabe und hier nicht belegbar, sie steht nirgends als Beleg.

## Analyse der Quelle
| Beobachtet bei 1440 | Befund |
|---|---|
| Folge | Held, Problem (vier Situationen), vier Leistungen, Zielgruppe, drei Schritte, Zuständigkeiten, Ansprechpartner, Über uns, Vergleich, FAQ, Kontakt, Fuß |
| Held | Aussage "Weniger Bürokratie. Mehr Zeit ...", Hauptknopf "Unverbindliches Erstgespräch anfragen", zweiter Knopf "Leistungen ansehen", darunter Google Note 5,0 mit Sternen |
| Telefon | nur im Kontaktabschnitt und Fuß, nicht in Kopf oder Held |
| Vergleich | dunkle Tabelle, 8 Zeilen, Haken gegen Kreuz in Kreisen, Wettbewerber in allen Zeilen schlechter |
| Formular | 8 Felder (Name, E-Mail, Telefon, Unternehmen, zwei Auswahlen, Rückruf, Nachricht), Pflichtfelder mit Sternchen |
| Gestaltung | Pille mit Punkt über jeder Überschrift, blaues Akzentwort in der H1, runde Knöpfe und Karten |

Stärken, als Prinzip übernommen: Der Held nennt den Nutzen und das Erstgespräch sofort. Die Problemsituationen sind in der Sprache des Kunden geschrieben. Ein Abschnitt sagt offen, was die Firma nicht tut (Steuer, Recht). Ein Vergleich mit dem Wettbewerber steht vor der FAQ. Die Hauptaktion wiederholt sich, der Text bleibt gleich.

Lücken nach unseren Maßstäben, in der Vorlage verbessert:
| Lücke | Verbesserung |
|---|---|
| Telefon erst im Kontakt | Telefon in Kopf (ab 1200 px mit Nummer, darunter als Symbol), Held, Ansprechperson, Kontakt, Fuß |
| Note 5,0 ohne Anzahl, Datum, Link | Kein erfundener Wert. Markierter Platz für ein belegtes Zitat, Hinweis auf Anzahl, Datum und Link |
| Formular mit 8 Feldern, keine Feldhinweise | 5 Felder, Hinweise unter E-Mail und Telefon, Antwortzeit genannt |
| Vergleich nur Farbe und Symbol, Wettbewerber überall schlechter | Echte Tabelle mit Text und Zeichen in jeder Zelle, eine Zeile, in der der Wettbewerber besser ist, Fußnote zur Prüfpflicht |
| Kein Blick auf das Ergebnis des Erstgesprächs | Ergebnisblatt im Held: Was geklärt wird, was am Ende in der Hand liegt |
| Keine Aussage, für wen es nicht passt | Satz "Eher nicht passend" in der Zielgruppe |
| Pillen, Punkte, Akzentwort, Kreise, runde Ecken | Weg: alles eckig, Quadrate als Marker, keine Pillen, kein Akzentwort |
| Kein Ergebnis je Leistung | Jede Leistung nennt, was der Kunde behält |

## Sektionsfolge
Kopf; Held (Aussage, Telefon, drei Beispielwerte, Ergebnisblatt); Problem (vier Situationen); Leistungen (vier Zeilen, Knopf); Zielgruppe (mit Ausschluss); Ablauf (drei Schritte, erster betont); Zuständigkeiten (Spalten, Platz für Kundenstimme); Ansprechperson (Telefon, E-Mail, Knopf); Vergleich (Tabelle, Knopf); Fragen (sechs Einwände); Kontakt (fünf Felder); Fuß.

## Kernprinzipien
| Prinzip | Beleg | Status |
|---|---|---|
| Das Erstgespräch ist das einzige Ziel, der Knopftext bleibt überall gleich | Knopf in Kopf, Held, Leistungen, Ansprechperson, Vergleich, Kontakt, Fuß | beobachtet |
| Problem vor Leistung, in der Sprache des Kunden | Abschnitt "Kennen Sie das" vor den vier Leistungen | beobachtet |
| Offene Grenzen schaffen Vertrauen | Abschnitt Zuständigkeiten mit Übergabe an Partner | beobachtet |
| Vergleich mit dem Wettbewerber vor der FAQ | Reihenfolge der Abschnitte | beobachtet |
| Eine Person als Ansprechpartner statt Firma | eigener Abschnitt mit Name | beobachtet |
| Ehrlichkeit im Vergleich (eine Zeile pro Wettbewerber) erhöht Glaubwürdigkeit | Nicht in der Quelle | abgeleitet, ungemessen |
| Ergebnisblatt senkt das Risiko vor dem Klick | Nicht in der Quelle | abgeleitet, ungemessen |
| Telefon im Kopf hebt Anrufe bei Betrieben mit älteren Inhabern | Nicht in der Quelle | abgeleitet, ungemessen |

Nicht erfasst: Verhalten bei Zwischenbreiten, Hover, Bewegung der Quelle beim Scrollen, Mobilansicht im Detail (nur Seitenlänge und Gesamtbild), Messwerte zur Wirkung.

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Held | Ergebnisblatt und seine drei Zeilen laufen nacheinander ein | CSS Keyframes (`opacity`, `transform`), nur ohne reduzierte Bewegung |
| Abschnitte | Einblenden, Staffelung | `data-zeig`, `data-staffel` |
| Vergleich | Tabellenzeilen laufen nacheinander ein | `stil.js` (IntersectionObserver), CSS Übergang |
| Fragen | Akkordeon, nur eine Antwort offen, Zeichen dreht | `data-exklusiv`, CSS |
| Kopf | Menü als Panel auf dem Handy, Abschnittsanzeige | `bewegung.js` |

Nichts pinnt. Bei reduzierter Bewegung und ohne JavaScript steht alles sofort sichtbar da (im Browser mit gesperrten Skripten und mit reduzierter Bewegung geprüft: nichts unter 90 Prozent Deckkraft).

## Tokens (marke.css)
`--flaeche`, `--flaeche-alt`, `--flaeche-dunkel`, `--text`, `--text-leise`, `--linie`, `--akzent`, `--akzent-text`, `--schrift-titel` (Familjen Grotesk), `--schrift-text` (Hanken Grotesk), `--radius-knopf`, `--radius-karte`, `--radius-bild` (alle 0), `--titel-gewicht`, `--titel-spur`, `--akzent-dunkel`, `--akzent-auf-hell`, `--messing`, `--text-auf-messing`, `--sand`, `--nacht-grund`, `--text-auf-dunkel`, `--text-leise-dunkel`, `--feld-rand`, `--weiss`.

## Kontrast (selbst gerechnet, WCAG)
| Paar | Wert |
|---|---|
| `--text` auf `--flaeche` / `--flaeche-alt` | 14,6 zu 1 / 13,0 zu 1 |
| `--text-leise` auf `--flaeche` / `--flaeche-alt` / Weiß / `--sand` | 6,8 / 6,1 / 7,5 / 5,5 zu 1 |
| `--akzent-text` auf `--akzent` / `--akzent-dunkel` | 8,0 / 10,1 zu 1 |
| `--akzent-auf-hell` auf Fläche / Weiß / Fläche alt | 7,3 / 8,0 / 6,5 zu 1 |
| `--text-auf-dunkel` auf `--flaeche-dunkel` / `--nacht-grund` | 14,6 / 12,0 zu 1 |
| `--text-leise-dunkel` auf `--flaeche-dunkel` / `--nacht-grund` | 9,0 / 7,4 zu 1 |
| `--messing` auf `--flaeche-dunkel` / `--nacht-grund` | 9,0 / 7,5 zu 1 |
| `--text-auf-messing` auf `--messing` | 9,0 zu 1 |
| Weiß auf Kontaktfläche (`--akzent`) | 8,0 zu 1 |
| `--feld-rand` auf Weiß (Bedienelement, mindestens 3 zu 1) | 4,6 zu 1 |
| `#2b3d49` (Tabellenzeile) mit Weißton / leisem Text | 10,2 / 6,3 zu 1 |
Messing auf der grünen Kontaktfläche (4,5 zu 1) wird nur für Symbole genutzt, nie für Text.

## Eignung
Beratung und Dienstleistung für kleine Betriebe mit erklärungsbedürftigem Angebot und Erstgespräch als Einstieg: Buchhaltung, Backoffice, Steuer nahe Dienste, Unternehmensberatung, Agenturleistungen. Ansprache im Sie. Keine Steuer oder Rechtsberatung versprechen, Zuständigkeiten klar benennen.

## Offen
- Alle Zahlen (30 Minuten, 0 Euro, nächster Werktag, Zeiten), Antworten, Name, Werdegang und der Vergleich sind Beispiele und tragen `data-beispiel`. Der Vergleich ist pauschal und vor Auslieferung gegen das echte Angebot zu prüfen.
- Echte Kundenstimme mit Quelle fehlt bewusst. Keine Bewertungswerte erfunden.
- Porträtfoto fehlt (Platzhalter), siehe BILDER.md.
- Formular sendet nichts. Turnstile, Versand, Bestätigungsmail, Einwilligung und Rechtstexte baut der Bauablauf.
- Wirkung auf Anfragen ungemessen. Die Kundenangabe "4 mal mehr" wurde nicht geprüft und gilt nicht für diese Vorlage.
- Nicht getestet: echte Geräte, Zwischenbreiten, Safari, Screenreader. Nicht gerechnet: Kontrast von Text über Bildern (es gibt keine).
- Vorschaubild in `vorschau/` und Galerieeintrag erledigt der Hauptagent.

## Conversion Playbook
Titel 49 Zeichen, Beschreibung unter 160. Primär CTA "Erstgespräch anfragen" in Kopf, Held, Leistungen, Ansprechperson, Vergleich, Kontakt (Knopf) und Fuß. Telefon in Kopf, Held, Ansprechperson, Kontakt, Fuß. Einwand FAQ mit sechs `details`. Formular mit fünf Feldern, Feldhinweise unter E-Mail und Telefon (16 px). Heldformel als Kommentar vor der H1. JSON-LD ProfessionalService mit Beispielwerten.

## Abschnitte (Baukasten)
Siehe `ABSCHNITTE.json`: kopf, held, problem, leistungen, zielgruppe, ablauf, zustaendigkeit, ansprechpartner, vergleich, fragen, kontakt, fuss.
