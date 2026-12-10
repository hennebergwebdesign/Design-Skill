# t129 Förderberatung fürs Handwerk

Prinzip nach https://lu-optimal.de/ (Startseite einer Betriebsrenten Beratung für Lohnunternehmer, eigene Aufnahme mit Playwright bei 1440 und 390 Pixel, Seitenlänge gemessen 9622 px bei 1440 und 14218 px bei 390), als Aufbau, Raster, Sektionsfolge, Dichte und Art der Bewegung nachgebaut. Text, Bild, Icon, Logo, Marke, Code, Schrift und Farbe sind eigen. Kein Bild und kein Text der Referenz ist gespeichert oder übernommen. Beispielbranche: Fördermittelberatung für Handwerksbetriebe (Marke "Fördersteg", erfunden).

## Kernprinzipien (aus der Referenz herausgearbeitet)
| Prinzip | Beleg | Status |
|---|---|---|
| Stimmenband direkt nach dem Held: drei gleich hohe Karten mit gekürztem Text und Aufklapper, davor eine Bildkarte mit zwei Aussagen und einer großen Zahl | Karten je rund 416 px breit bei 1440, Abstand 16 px, Aufklapper "Mehr lesen"; die Zahl steht noch im ersten Bildschirm nach dem Held | beobachtet |
| Bento aus drei Erklärkarten und einer hohen Ergebniskarte in der Akzentfarbe, darunter zwei Hinweisboxen | Vier Spalten, Ergebniskarte rund 290 x 520 px rechts über zwei Zeilen | beobachtet |
| Schrittfolge mit verbindender Linie und Punkten, danach eine Bildtafel mit Aussagekarte und derselben Hauptaktion | Drei Karten mit Rahmen, Punkte links und rechts unten, Linie dazwischen; Tafel mit Radius und Rand von 10 px | beobachtet |
| Team als eine große Person und zwei kleine Karten, danach Einsatzgebiet als dunkle Fläche mit Adresse und Kartenkarte | Porträt über die Höhe von rund 600 px, zwei Karten mit Foto und Text, Kartenkarte 600 px breit | beobachtet |
| Die Hauptaktion wiederholt sich nach jedem größeren Block (Held, Nutzenband, Erstgespräch, Einsatzgebiet) mit gleichem Wortlaut und Pfeilkreis | vier Vorkommen in der Aufnahme | beobachtet |
| Ein Markenmotiv als blasses Wasserzeichen in fast jedem Abschnitt hält die Seite zusammen | Zahnrad in Beige auf Weiß und Dunkelgrün | beobachtet |
| Wechsel von hellen und dunklen Flächen gliedert die Seite statt Linien | Held Foto, hell, beige, dunkelgrün, weiß, dunkelgrün, weiß | beobachtet |
| Vertrauen entsteht durch Nähe (Gesichter, Region, Adresse), nicht durch Siegel | Team und Standort tragen die zweite Hälfte der Seite | abgeleitet |

Nicht erfasst: Hover, genaue Mechanik der Eintrittsanimationen, Verhalten bei Zwischenbreiten, Videoanteile. Die Karte der Referenz ist eine Kachelkarte eines Fremdanbieters, sie wurde nicht übernommen.

## Eignung
B2B Beratung mit erklärungsbedürftigem Angebot, das ein Betrieb nicht allein beurteilt und das über ein Erstgespräch verkauft wird: Fördermittel, Versicherungsmakler, Vorsorge für Betriebe, Energieberatung, Steuer oder Finanzierung fürs Handwerk. Ansprache im Sie. Die Seite nennt Ablauf und Prüfpunkte, keine Ersparnis und keine Fördersumme. Abgesetzt von t127 (Produktsystem, helle Seite mit Spuren): hier Beratung, Linie statt Spur, Personen statt Geräte.

## Sektionsfolge
Kopfzeile durchsichtig über dem Held; Held (Dämmerungsszene, Aussage, Hauptaktion, Telefon); Beleg (Bildkarte, zwei Aussagen, Beispielzahl); Stimmen (drei Beispielkarten); Problem (Orbit der Gewerke, Aussage); Prüfung (Bento); Nutzen (dunkles Band, drei Karten, Hauptaktion); Schritte (drei Karten mit Linie); Erstgespräch (Bildtafel mit Karte); Team (eine große Person, zwei kleine); Einsatzgebiet (dunkel, gezeichnete Karte); Fragen (sechs Einwände); Kontakt (Rückruf, fünf Felder); Fuß.

## Bewusst umgedreht
| Referenz | Hier | Grund |
|---|---|---|
| Fotos echter Personen und Stockbilder | eigene Zeichnungen, in BILDER.md als offen vermerkt | keine Fremdbilder, keine Personenrechte |
| Fünf Sterne an jeder Stimme | keine Sterne, jede Stimme als Beispiel markiert | erfundene Bewertungen sind unzulässig |
| Pille mit Punkt über der H1 | Zielgruppe steht in der Überschrift, keine Pille | Kapitel 26: Pille über der Überschrift ist ein Kicker, Zierpunkt |
| Dünner Fließtext (leichter Schnitt) | Schnitt 400 und Größe der Absätze | Kapitel 26: dünner Fließtext |
| Nummern "01." und "Schritt 1" in Pillen, Kreis Icons mit Haken | Titel mit Verben ("Berechtigung klären", "Antrag einreichen"), Haken ohne Kreis | Kapitel 26: Zählung auf Kacheln, Kreis Icon mit Haarlinie |
| Zahnrad Logo mit Weizen und Schlüssel | eigenes Zeichen (Sechskant mit Stufe), einfarbig, von Hand gezeichnet | Fremdlogo nicht nachbauen, kein generiertes Logo |
| Kachelkarte eines Fremdanbieters | gezeichnete Karte mit Platzhalter | Datenschutz, kein Fremdserver beim Laden |
| Aussagen wie Verdopplung der Rente, Prozentwerte, Haftungsaussagen, Steuerersparnis | neutrale Aussagen zu Prüfung und Ablauf, keine Zahl zu Ersparnis oder Förderhöhe | Versicherungs, Werbe und Rechtsdienstleistungsrecht, nicht geprüft |
| Social Symbole von Fremdmarken im Fuß | entfallen | keine Fremdmarken ohne Konto und Zweck |
| Cookie Leiste ohne Funktion | keine Leiste in der Vorlage, Consent baut der Bauablauf mit echter Skriptblockierung | eine Attrappe ist weder Pflicht noch Schutz |

## Animationen
| Wo | Was | Wie |
|---|---|---|
| Kopf | durchsichtig mit Haarlinie, nach 24 px Scrollen tintenblau | Klasse `gescrollt` aus `bewegung.js`, CSS (`background-color`) |
| Held | Schleier dunkelt beim Scrollen, Szene driftet leicht | `data-abdunkeln`, `data-parallax` |
| Beleg | Aussagen staffeln ein, Zahl zählt hoch | `data-staffel`, `data-zeig`, `data-zaehle` |
| Stimmen | Karten staffeln ein, Aufklapper wechselt die Beschriftung | `data-zeig`, `stil.js`, natives `details` |
| Problem | Orbit skaliert ein, Chips schweben leicht, Wasserzeichen driftet | `data-zeig="skala"`, CSS Keyframes (`transform`), `data-parallax` |
| Prüfung, Nutzen | Karten staffeln ein | `data-staffel`, `data-zeig` |
| Schritte | Linie zeichnet sich beim Sichtbarwerden, Karten staffeln ein | `data-zeig` mit eigener Skalierung (`transform`) |
| Einsatzgebiet | Markierung pulsiert | CSS Keyframes (`transform`, `opacity`) |
| Fragen | Plus dreht zum Kreuz | CSS (`transform`) |

Nichts pinnt, deshalb gibt es kein Scroll Budget. Bei reduzierter Bewegung stehen alle Zustände im Endbild, nichts läuft, die Linie steht voll. Ohne JavaScript ist alles sichtbar, die Stimmen klappen nativ auf, das Menü steht als Panel unter der Kopfzeile, die Zahl zeigt ihren Endwert.

## Tokens (marke.css)
`--flaeche`, `--flaeche-alt`, `--flaeche-dunkel` (Tintenblau), `--text`, `--text-leise`, `--linie`, `--akzent` (Kupferorange), `--akzent-text`, `--schrift-titel` (Familjen Grotesk), `--schrift-text` (Hanken Grotesk), `--radius-knopf`, `--radius-karte`, `--radius-bild`, `--titel-gewicht`, `--titel-spur`, `--petrol`, `--petrol-hell`, `--marke-ton`, `--tinte-2`, `--text-auf-dunkel`, `--text-leise-dunkel`, `--linie-dunkel`, `--feld-rand`, `--weiss`, `--haut-1`, `--haut-2`, `--haut-3`, `--daemmerung-oben`, `--daemmerung-mitte`, `--daemmerung-horizont`, `--dach`.

## Marke wechseln
Nur `marke.css` ändern, bei einer anderen Beratung zusätzlich die Zeichnungen (Gewerke Symbole `i-*`, Szenen) tauschen. Kontrast (selbst gerechnet, WCAG):
| Paar | Wert |
|---|---|
| `--text` auf `--flaeche` / `--flaeche-alt` / `--weiss` | 15,1 / 14,0 / 16,2 zu 1 |
| `--text-leise` auf `--flaeche` / `--flaeche-alt` / `--weiss` | 7,1 / 6,6 / 7,6 zu 1 |
| `--akzent-text` auf `--akzent` (Knopf, Ergebniskarte) | 6,3 zu 1 |
| `--petrol` auf `--flaeche` / `--flaeche-alt` / `--weiss` | 7,3 / 6,7 / 7,8 zu 1 |
| `--text` auf `--petrol-hell` | 12,4 zu 1 |
| `--text-auf-dunkel` auf `--flaeche-dunkel` / `--tinte-2` | 13,9 / 11,0 zu 1 |
| `--text-leise-dunkel` auf `--flaeche-dunkel` / `--tinte-2` | 8,8 / 7,0 zu 1 |
| `--marke-ton` auf `--flaeche-dunkel` (Fokus, Symbole) | 8,2 zu 1 |
| `--flaeche-dunkel` auf `--weiss` (helle Knopfform) | 15,0 zu 1 |
| `--feld-rand` auf `--weiss` (Bedienelement) | 4,3 zu 1 |
Nicht gerechnet: Text im Held über dem Schleier (Verlauf, Wert hängt von der Zeichnung dahinter ab; der Schleier an der Textstelle ist nahezu Tintenblau).

## Gemessen und ungemessen
Gemessen mit Playwright (Chromium): kein waagerechter Überlauf bei 390 und 1440 Pixel, keine Konsolenfehler und keine fehlgeschlagenen Anfragen, bei reduzierter Bewegung ist jedes `data-zeig` voll sichtbar. Seitenlänge 9673 px bei 1440 und 12602 px bei 390. Ungemessen: echte Geräte, Zwischenbreiten, Safari und Firefox, Screenreader, Lighthouse.

## Offen
* Echte Fotos für Held, Beleg, Erstgespräch und Team (siehe BILDER.md). Die Zeichnungen sind Platzhalter mit eigener Handschrift.
* Formulare senden nichts (Rückruf). Turnstile, Versand, Bestätigungsmail und Einwilligung baut der Bauablauf.
* Beispielzahl (140), Stimmen, Namen, Adresse, Antworten, Gewerke und Fristen sind Beispiele. Keine Fremdlogos, keine Bewertungssterne.
* Rechtlich ungeprüft: Aussagen zu Förderung, Vergütung und Erfolgshonorar (Rechtsdienstleistungsrecht, Werberecht). Bei einer Versicherungs oder Vorsorgeberatung zusätzlich Versicherungsvertriebs und Werberecht, Aussagen zu Rente, Ersparnis und Haftung der Referenz wurden bewusst nicht übernommen und dürfen nur belegt und geprüft ergänzt werden.
* Die Karte ist eine Zeichnung. Für eine echte Karte eine Zweiklick oder Eigenhosting Lösung wählen.
* Orbit und Linie sind nicht mit Screenreader getestet, der Orbit trägt ein `aria-label`, die Linie ist `aria-hidden`.
* Nicht getestet: echte Geräte, Zwischenbreiten, Safari.

## Conversion Playbook
Titel 50 Zeichen, Beschreibung unter 160. Primär CTA "Erstgespräch vereinbaren" in der Kopfzeile, im Held, im Nutzenband, in der Bildtafel, im Einsatzgebiet, im Formular und im Fuß. Telefon in Kopf (ab 1200 px), Held, Kontakt und Fuß. Einwand FAQ mit sechs `details`, Antworten als Beispiel markiert. Formular mit fünf Feldern, Feldhinweise unter E-Mail und Telefon. Heldformel als Kommentar vor der H1. Beispielbelege tragen `data-beispiel` oder den Zusatz "Beispiel".

## Abschnitte (Baukasten)
| Kennung | Kategorie | Prinzip |
|---|---|---|
| kopf | navigation | Durchsichtige Leiste über dem Bild, nach dem Scrollen tintenblau, Hauptaktion und Telefon in Reichweite |
| held | hero | Bildfüllende Szene, Aussage links, Hauptaktion und Telefon |
| beleg | trust | Bildkarte, zwei Aussagen und eine große Zahl direkt unter dem Held |
| stimmen | testimonials | Drei gleich hohe Karten mit Aufklapper, klar als Beispiel |
| problem | problem | Gewerke schweben um das Zeichen des Betriebs, daneben die Aussage |
| pruefung | features | Bento aus drei Prüfpunkten, hoher Ergebniskarte und zwei Hinweisen |
| nutzen | benefits | Dunkles Band mit drei Karten verschiedener Breite und der Hauptaktion |
| schritte | process | Drei Karten, verbunden durch eine Linie mit Punkten |
| erstgespraech | cta | Gerundete Bildtafel mit Aussagekarte und Hauptaktion |
| team | team | Eine Person groß, zwei kleine Karten mit Aufgabe |
| einsatz | about | Dunkle Fläche mit Adresse, Aktion und gezeichneter Karte |
| fragen | faq | Sechs Einwände als gerahmte Zeilen |
| kontakt | forms | Fünf Felder mit Hinweisen senken die Hürde zum Erstgespräch |
| fuss | footer | Kontakt, Hauptaktion und Rechtliches |
