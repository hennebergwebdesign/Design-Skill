# t205 Praxis mit zwei Zielgruppen und Termin

Conversion Auswahl. Verbesserte Fassung nach der Live Seite https://juna-therapie.de/ (Praxis für systemische Therapie und Beratung mit Angeboten für Privatpersonen und für Institutionen wie Jugendämter), erfasst mit Playwright bei 1440 und 390 Pixel (ganze Seite, Seitenlänge gemessen 9123 px bei 1440). Aufbau, Sektionsfolge und Prinzip beobachtet, Text, Bild, Icon, Code, Marke und Farbe sind eigen. Kein Inhalt der Quelle ist gespeichert oder übernommen. Beispielbranche: Praxis für systemische Therapie und Beratung.

## Analyse der Live Seite

Stark, als Prinzip übernommen:
* Hero nennt zwei Aktionen, je eine für Privatpersonen und für Jugendämter ("Termin anfragen", "Fallanfrage stellen").
* Angebote stehen als zwei gleichwertige Blöcke, jeder mit eigenem Weg.
* Wiedererkennen in der Sprache der Betroffenen ("Erkennen Sie sich wieder?"), Methode in kurzer Erklärung, Ablauf in fünf Schritten mit Wahl zwischen beiden Zielgruppen.
* FAQ mit acht `details` direkt vor dem Abschluss, Abschluss mit Zusage einer Antwort in einer Frist.

Lücken nach unseren Maßstäben (gemessen oder gesehen):
* Kopfzeile trägt "Kontakt" als Knopf, nicht den Text der Hauptaktion, und im Hero und im Abschluss steht jeweils ein anderer Text. Primär CTA wiederholt sich nicht als eine Aussage.
* Kein Formular auf der Startseite (0 `form` gezählt): jede Anfrage braucht einen Klick auf eine andere Seite.
* Telefon im Desktopkopf nicht sichtbar, nur im Menü auf dem Handy und im Fuß.
* Title über 60 Zeichen, Description mit Häkchen und Pfeil als Zeichenschmuck.
* Der Cookie Dialog legt sich beim Laden über den Hero und verdeckt die Aktionen.
* Gestaltung mit runden Pillen, Wellenkanten und Kreisen, Gedankenstrich im Fließtext.
* Beweis (Zertifizierung, Erfahrung in Jahren) steht erst spät und ohne Nachweis auf der Seite.
* Kein Hinweis für akute Lagen, keine Grenzen der Methode, keine Kostenfrage im Hero.

Verbessert in der Vorlage:
* Weiche direkt unter dem Hero, zwei Karten in zwei Farben, jede mit eigener Aktion und derselben Antwortzusage.
* Ein Primär CTA "Termin anfragen" in Kopf, Weiche, Angebote, Ablauf, Abschluss, Formular und Fuß, die zweite Aktion "Fallanfrage stellen" immer in Petrol, nie im selben Farbton.
* Ein Formular für beide Wege: die Wahl "Privatperson" oder "Institution" schaltet Knopftext und Pflichtfeld um, die Knöpfe der Seite wählen vor. Fünf Felder, Hinweise unter E-Mail und Telefon.
* Wiedererkennen auch für Fachkräfte, nicht nur für Privatpersonen.
* Methode mit offen benannter Grenze (kein Ergebnis zugesagt, keine Diagnose im Erstgespräch).
* Nachweisblock ohne Siegel: Qualifikation nur mit Beleg einsetzen.
* Hinweis für akute Gefahr in FAQ, Kontakt und Fuß.
* Alles eckig, Flächen statt Linien, keine Wellen, keine Kreise, keine Pillen.

## Conversion Ziel
Privatpersonen: Termin anfragen. Institutionen: Fallanfrage stellen. Die Weiche steht im ersten Bildschirm (bei 1440 mal 900 Pixel sichtbar ab etwa 560 px Höhe), beide Wege münden in dasselbe Formular am Seitenende.

## Sektionsfolge
Kopfleiste; Held; Weiche; Angebote; Wiedererkennen; Methode; Warum wir; Ablauf (Wahl); Fragen (8); Abschluss; Kontakt; Fuß.

## Kernprinzipien
| Prinzip | Beleg | Status |
|---|---|---|
| Zwei Zielgruppen, zwei Aktionen mit klarem Namen | Quelle: "Termin anfragen" und "Fallanfrage stellen" im Hero | beobachtet |
| Angebote beider Zielgruppen gleichrangig nebeneinander | Quelle: zwei Blöcke mit je eigener Schaltfläche | beobachtet |
| Wiedererkennen vor Erklärung (Sätze der Betroffenen) | Quelle: Abschnitt "Erkennen Sie sich wieder?" | beobachtet |
| Ablauf in fünf Schritten, getrennt je Zielgruppe | Quelle: zwei Reiter mit je fünf Schritten | beobachtet |
| FAQ vor dem Abschluss beantwortet Kosten und Wartezeit | Quelle: acht Fragen | beobachtet |
| Weiche im ersten Bildschirm statt nur zwei Knöpfe im Held | Vorlage: eigene Karten, aus Lücke "Aktionen ohne Erklärung" | abgeleitet |
| Ein Formular auf der Seite senkt die Hürde | Vorlage, aus Lücke "kein Formular" und Playbook Raster | abgeleitet |
| Grenzen der Methode offen nennen stärkt Vertrauen | Vorlage, ohne Messung | abgeleitet |
| Notfallhinweis für Hilfesuchende | Vorlage, Verantwortungsfrage, nicht gemessen | abgeleitet |

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Held | Fensterlicht im Bild wechselt langsam die Helligkeit | CSS Keyframes (`opacity`) |
| Weiche, Angebote, Wiedererkennen, Warum, Ablauf | Blöcke blenden gestaffelt ein | `data-zeig`, `data-staffel` aus `bewegung.js` |
| Methode | Wörter der Überschrift hellen beim Scrollen auf | `data-licht` |
| Ablauf | Wahl schaltet zwischen den beiden Wegen | `stil.js` (`hidden`, `aria-pressed`) |
| Fragen | Plus wird zum Kreuz, Antwort färbt Fläche | CSS (`transform`), `data-exklusiv` |
| Kopf | Schatten erscheint nach dem Scrollen, Menü als Panel auf dem Handy | Klasse `gescrollt`, `bewegung.js` |
Nichts pinnt. Bei reduzierter Bewegung stehen alle Zustände im Endbild, nichts läuft. Ohne JavaScript stehen beide Abläufe untereinander, Wortlicht und Staffel sind sichtbar, das Formular funktioniert wie jedes HTML Formular.

## Tokens (marke.css)
`--flaeche`, `--flaeche-alt`, `--flaeche-dunkel` (Petrol), `--text`, `--text-leise`, `--linie`, `--akzent` (Terrakotta), `--akzent-text`, `--akzent-hover`, `--schrift-titel` (Newsreader, nicht kursiv), `--schrift-text` (Hanken Grotesk), `--radius-knopf`, `--radius-karte`, `--radius-bild` (alle 0), `--titel-gewicht`, `--titel-spur`, `--ton-hell`, `--blau-hell`, `--sand`, `--weiss`, `--nacht`, `--text-auf-dunkel`, `--text-leise-dunkel`, `--marke-ton`, `--feld-rand`, `--glas`. Schriften selbst gehostet aus `../_basis/schriften`, nichts von Fremdservern.

## Kontrast (selbst gerechnet, WCAG 2.x, Luminanzformel)
| Paar | Wert |
|---|---|
| `--text` auf `--flaeche` / `--flaeche-alt` | 14,3 zu 1 / 12,7 zu 1 |
| `--text-leise` auf `--flaeche` / `--flaeche-alt` / Weiß | 6,3 / 5,6 / 7,2 zu 1 |
| `--akzent-text` auf `--akzent` (Hauptknopf) / `--akzent-hover` | 6,4 / 8,5 zu 1 |
| `--akzent` als Text (Überzeile) auf `--flaeche` / `--flaeche-alt` / `--ton-hell` | 6,0 / 5,3 / 4,9 zu 1 |
| `--text` auf `--ton-hell` / `--blau-hell` / `--sand` | 11,6 / 12,0 / 11,8 zu 1 |
| `--text-leise` auf `--ton-hell` / `--blau-hell` / `--sand` | 5,1 / 5,3 / 5,2 zu 1 |
| `--text-auf-dunkel` auf `--flaeche-dunkel` | 12,2 zu 1 |
| `--text-leise-dunkel` auf `--flaeche-dunkel` / `--nacht` | 8,2 / 6,4 zu 1 |
| `--marke-ton` auf `--flaeche-dunkel` (Überzeile, Fokus) | 7,9 zu 1 |
| `--flaeche-dunkel` auf `--marke-ton` (Karte "Was wir nicht versprechen") | 7,9 zu 1 |
| `--feld-rand` auf Weiß (Bedienelement) | 4,6 zu 1 |
Nicht gerechnet: Wörter der Methode Überschrift im Zwischenzustand des Wortlichts (Deckkraft 0,45 auf Petrol, Endzustand 12,2 zu 1).

## Conversion Raster
Geprüft mit `node scripts/bibliothek-conversion.mjs t205`: 0 Fehler, 0 Warnungen. Title unter 60, Description unter 160, eine h1, `lang="de"`, Primär CTA "Termin anfragen" in Kopf und mindestens dreimal auf der Seite, fünf Navigationspunkte, `tel:` sichtbar, acht `details` (Antworten als Beispiel markiert), Formular mit fünf Feldern und Feldhinweisen (16 px) unter E-Mail und Telefon, Heldformel als Kommentar vor der h1, JSON-LD (`ProfessionalService`, Beispielwerte).

## Abschnitte (Baukasten)
| Kennung | Kategorie | Prinzip |
|---|---|---|
| kopf | navigation | Hauptaktion, zweite Aktion und Telefon in Reichweite |
| held | hero | Aussage über das Problem, ruhiges Ortsbild |
| weiche | cta | Zwei Karten sortieren Besucher sofort in ihren Weg |
| angebote | services | Beide Zielgruppen gleichrangig |
| wiedererkennen | problem | Sätze der Betroffenen für beide Seiten |
| methode | about | Arbeitsweise erklärt, Grenzen benannt |
| warum | trust | Belegbare Haltungen, Platz für Nachweise |
| ablauf | process | Fünf Schritte je Zielgruppe per Wahl |
| fragen | faq | Einwände und Notfallantwort vor der Aktion |
| abschluss | cta | Erstes Gespräch folgenlos, beide Wege wieder da |
| kontakt | forms | Ein Formular, zwei Wege, fünf Felder |
| fuss | footer | Navigation, Telefon, Notfallhinweis |

## Offen
* Rechtliches (Heilmittelwerbegesetz, Berufsrecht der Heilberufe, Werbeaussagen zu Wirkung, Qualifikation und Verbandszugehörigkeit, Datenschutz bei Gesundheitsdaten im Formular) ist nicht geprüft. Vor Auslieferung rechtlich prüfen lassen. Die Vorlage sagt keine Heilung und kein Ergebnis zu, das ersetzt die Prüfung nicht.
* Alle Zahlen und Fristen (zwei Werktage, 60 Minuten), Antworten, Sätze, Namen und Qualifikationen sind Beispiele und tragen `data-beispiel` oder den Zusatz "Beispiel". Keine Bewertungen, keine Siegel.
* Notfallangaben (112, Telefonseelsorge 0800 111 0 111) vor Auslieferung auf Aktualität und Region prüfen.
* Das Formular sendet nichts. Turnstile, Versand, Bestätigungsmail baut der Bauablauf. Gesundheitsdaten im Freitext sind durch einen Hinweis abgewehrt, nicht technisch verhindert.
* Das Primär CTA Raster ist erfüllt, `pruefe-geschmack.mjs` meldet dennoch zwei Texte für eine Kontaktabsicht ("Termin anfragen", "Fallanfrage stellen"). Das ist Absicht (zwei Zielgruppen), die Wirkung der zwei Knöpfe ist nicht gemessen.
* Nicht gemessen: Conversion Wirkung gegenüber der Live Seite (kein Test, keine Zahlen), Screenreader, echte Geräte, Zwischenbreiten, Safari. Browserlauf mit Playwright bei 390 und 1440 Pixel, normal und mit reduzierter Bewegung, und ohne JavaScript: kein Überlauf, keine Konsolenfehler, Tab Durchlauf mit sichtbarem Fokus.
* Echte Fotos fehlen, siehe `BILDER.md`.
