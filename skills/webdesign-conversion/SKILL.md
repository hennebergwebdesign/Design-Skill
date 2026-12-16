---
name: webdesign-conversion
description: "Regelwerk für conversion orientiertes Webdesign im DACH Raum. Nutze diesen Skill beim Planen, Bauen, Überarbeiten oder Prüfen einer Website, Landingpage, Karriereseite oder Stellenanzeige, bei Fragen zu Ladezeit, Above the Fold, CTA, Formularen, Trust Elementen, Abständen, Breakpoints, Meta Titeln, interner Verlinkung, Designtokens, Icons, SVG, Animationen, Headlines, Buttontexten, Bewerberdaten, AGG, Rechtstexten und bei der Markenübernahme aus einer bestehenden Website. Deckt ab: Strategie und Positionierung, Design und UX, Responsive Design mit Container Queries, Performance, Barrierefreiheit (BFSG, WCAG 2.2 AA), SEO, Conversion Architektur, Copywriting, eigene Icon Systeme, Motion mit GSAP und CSS, Marken und CI Extraktion (Logo, Farben, Schrift), Referenzrecherche auf Premium Designquellen sowie den Pflichtaufbau mit Impressum, Datenschutz, Consent, 404, robots.txt, Sitemap, Weiterleitungen und Security Header."
license: MIT
metadata:
  author: Henneberg Webdesign
  version: 2.34.0
---

# Webdesign Conversion System

Eine Website ist entweder ein Vertriebs-Asset oder eine teure Dekoration. Dazwischen gibt es
nichts. Dieser Skill baut die erste Variante: eine Seite, die qualifizierte Anfragen erzeugt,
rechtssicher ist und technisch trägt.

**Kernsatz für jede Entscheidung:** Design ohne Strategie ist Dekoration. Technik ohne
Conversion-Logik ist eine schöne Sackgasse. Erst wenn alle sechs Bereiche ineinandergreifen,
arbeitet die Seite.

## Wenn tatsächlich gebaut wird

Dieses Plugin enthält zwei Skills. Dieser hier ist das Regelwerk: was gut ist und warum.
Der Schwesterskill `agentur-website-builder` ist der Lieferablauf von That's it. Marketing:
Phasen von der Analyse bis zur Übergabe, fester Stack aus Astro und Cloudflare Pages,
Formulare über den eigenen Mail Service, eigenes Consent Banner, Leadsystem, Bewertungsabruf, Abschlussbericht.

| Situation | Wer führt |
|---|---|
| Frage, Audit, Konzept, Text, Recht, Motion, Icons, Tokens | dieser Skill |
| Kundenseite bauen, überarbeiten, relaunchen, ausliefern | `../agentur-website-builder/SKILL.md`, dieser Skill liefert die Inhalte |

Die harten Grenzen weiter unten gelten in beiden Fällen unverändert.

## Zuerst: welcher Typ

Drei Produkttypen, drei verschiedene Regelwerke. **Bei jedem neuen Projekt zuerst das
passende Playbook lesen**, es führt durch alle Phasen und verweist auf die Referenzen.

| Typ | Playbook | Der entscheidende Unterschied |
|---|---|---|
| **Homepage** | `playbooks/homepage.md` | Navigation ist Pflicht, mehrere Zielgruppen, SEO trägt |
| **Landingpage** | `playbooks/landingpage.md` | **keine** Navigation, ein Ziel, Message-Match zur Anzeige |
| **Recruiting Funnel** | `playbooks/recruiting-funnel.md` | mehrstufig, mobil zuerst, AGG und Bewerberdatenschutz |

Bei einem Audit einer bestehenden Seite: `assets/checklisten/conversion-audit.md`.

## Der Markenbrief als einzige Quelle

Bevor gestaltet wird, entsteht **eine** Datei pro Projekt. Sie speist Design, Motion, Icons
und Copy gemeinsam.

```
assets/vorlagen/marke-brief.md   Prosa: Zielgruppe, Problem, USP, Einwände, Beweise
assets/vorlagen/marke.json       maschinenlesbar: Farbrollen, Schriften, Motion, Icons, Sprache
```

Das ist der Grund, warum bei maschinell gebauten Seiten Design, Animation und Text selten
zusammenpassen: sie kommen aus vier getrennten Entscheidungen statt aus einer Datei. Die
Icon-Strichstärke erbt aus derselben Quelle wie die Motion-Kurve und der Anredeton.

**Was beim Bauen entschieden wird und dort nicht steht, gehört dorthin.** Sonst dreht die
nächste Sitzung es zurück.

## Die sechs Bereiche

| # | Bereich | Entscheidende Frage | Referenz |
|---|---------|--------------------|----------|
| 1 | Strategie & Positionierung | Wer ist die Zielgruppe, was ist das Versprechen, warum du? | `references/01-strategie-positionierung.md` |
| 2 | Design & User Experience | Versteht ein Fremder in 3–5 Sekunden, worum es geht? | `references/02-design-ux.md` |
| 3 | Technik & Performance | Unter 2 s Ladezeit, auf allen fünf Breakpoints? | `references/03-technik-performance.md` |
| 4 | Barrierefreiheit | Kann jeder die Seite nutzen, hält sie dem BFSG stand? | `references/04-barrierefreiheit-bfsg.md` |
| 5 | SEO & Sichtbarkeit | Findet Google sie, versteht Google sie? | `references/05-seo-sichtbarkeit.md` |
| 6 | Conversion-Architektur | Wird aus Besuch eine Anfrage? | `references/06-conversion-architektur.md` |

Die meisten Agenturen bedienen ein oder zwei davon. Webdesigner Bereich 2, SEO-Agenturen
Bereich 5, IT-Dienstleister Bereich 3. Genau daraus entsteht die Seite, die „okay aussieht"
und keine Anfragen liefert.

## Reihenfolge, nicht verhandelbar

```
Strategie  →  Struktur  →  Copy  →  Design  →  Bau  →  Test  →  Launch  →  Pflege
```

Wer mit Design anfängt, baut Dekoration. Wer mit Technik anfängt, baut eine
Anfragenmaschine ohne Anfragen. Der Ablauf mit Artefakten je Phase steht in
`references/00-fahrplan.md`.

## Wann welche Referenz

Lies gezielt nach, statt alles zu laden.

**Strategie und Text**

| Aufgabe | Referenz |
|---------|----------|
| Neues Projekt, Kickoff, Angebot | `00-fahrplan.md`, dann das Playbook |
| Zielgruppe, USP, Einwände | `01-strategie-positionierung.md` |
| Headlines, Buttontexte, Fehlermeldungen, Angebot, Einwände, Deutsch | `12-copywriting.md` |
| CTA, Formulare, Trust, Über-uns-Seite | `06-conversion-architektur.md` |
| Stellenanzeige, Karriereseite, EVP, AGG, Bewerberdaten | `19-recruiting-funnel.md` |
| Recherche vor dem Text: acht Fragen, wie weit die Zielgruppe ist, Wortwahl aus öffentlichen Stimmen, Hebel | `01-strategie-positionierung.md`, Schritt 1.5 |
| Wie lang die Seite wird und in welcher Folge (niedrige Hürde, hohe Hürde, Kauf mit Vorwissen), Belege früh und zweimal, offene Schleifen, Stakkato, „kostenlos" bei Premium | `45-huerde-laenge-und-leserfuehrung.md` |

**Gestaltung**

| Aufgabe | Referenz |
|---------|----------|
| Hero, Navigation, Seitenaufbau, Scanverhalten, Buttons | `02-design-ux.md` |
| Visuelle Richtung, Tokens, Typografie, Anti-Schablone | `10-visuelle-richtung.md` |
| Abstände, Rhythmus, Hierarchie durch Spacing | `15-spacing-rhythmus.md` |
| Breakpoints, Container Queries, svh/dvh, Responsive-Szenarien | `16-responsive-container.md` |
| Eigenes Icon-Set, SVG, Favicon | `17-icons-eigenes-system.md` |
| Motion-Handschrift, Motion-Tokens, Scroll-Animation in CSS | `18-motion-handschrift.md` |
| GSAP, ScrollTrigger, Timelines, Performance | `09-motion-gsap.md` |
| **Jedes Mal, wenn ein Scrollvideo, eine Scroll-Animation mit Video, eine 3D-Einbettung, eine eigene 3D-Szene mit Three.js oder ein Parallax über eine Tiefenkarte gewünscht wird: zuerst lesen, dann antworten** (Anlass nach Art des Auftrags, Erlebnisidee vor Effekt, Poster, reduzierte Bewegung, späte Ladung, Inhalt im HTML statt im Canvas, Messung; dazu Blendfehler, Tiefe, Körnung) | `38-scrollvideo-und-einbettungen.md` |
| React- und Next-Komponenten, shadcn/ui | `11-komponenten-shadcn.md` |
| Marke/CI aus bestehender Seite auslesen (Logo, Farben, Schrift) | `20-markenextraktion-bestandsseite.md` |
| Bildhintergründe, Sektionstrennung, visuelle Hierarchie | `21-sektionshintergruende-hierarchie.md` |
| Referenzrecherche vor dem Entwurf: Awwwards, Dribbble, Land-book, recent.design, 21st.dev | `22-premium-designquellen.md` |
| Fünf annotierte 21st.dev-Beispielkomponenten (Hero, FAQ, schwebende Elemente, Bewertungen, Integrationen) | `23-referenzkomponenten-21st.md` |
| Was eine Referenz beeinflussen darf und was geschützt bleibt, Rangfolge, welche Stufe ein Designsystem aus Claude Design hat | `24-designsystem-vorrang.md` |
| Musterbibliothek, Design DNA, Konfidenzmodell, wann erweitern statt neu anlegen | `25-designmuster-bibliothek.md` |
| Lesart, drei Regler, Konsistenzsperren, Heldenregeln, Katalog der KI-Tells, Vorflugcheck | `26-geschmack-und-ki-tells.md` |
| Bestehende Seite überarbeiten: Modus erkennen, was sich nie still ändert, Hebel in Reihenfolge | `27-redesign-bestand.md` |
| Entwürfe mit einem Bildmodell erzeugen, auswerten, treu umsetzen, und was sie nie belegen; Varianten für eine schwache gebaute Sektion (3a) | `28-ki-bildentwuerfe.md` |
| Kurzvokabular fürs Feedback, vier Blickwinkel, wie viele Prüfdurchgänge vor der Übergabe | `29-pruefdurchgaenge-und-vokabular.md` |
| Soll es animieren, Kurven, Dauern, Motion-Review mit zehn Maßstäben, Vokabular für Animationsfeedback | `30-motion-pruefung.md` |
| Reihenfolge Erwartung, Reiz, Begründung, mentale Modelle, Gruppieren, Erinnerungs- und Aufgabentest | `36-kundenpsychologie-erwartung-reiz-begruendung.md` |
| Kundensatz zur Optik in eine von sechs Richtungen übersetzen, Signaturelement | `37-stilrichtung-nach-kundensprache.md` |
| KI erzeugt ein Asset, das auf die Seite kommt: Arbeitsweise, Abbruch, Rechte | `39-ki-assets-bewegtbild-und-3d.md` |
| Polierschleife mit getrenntem Kritikagenten: Vorbedingungen, Budget, Durchlaufgrenze, Verhältnis zu den zwei Durchgängen, Variante mit drei Kritikern, Fachkritiker für Texte (Copy, Conversion, SEO, GEO), Design Loop mit `bar.md` und Bestanden oder Nicht bestanden (3c) | `40-polierschleife-mit-kritiker.md` |
| Prompt-Gerüst R I S E, `DESIGN.md` neben `marke.json`, eine Referenz je Sektion, fünf Versionen, Ein-Bildschirm-Test, Fünf-Agenten-Prüfung mit Fix-Liste, Mikrobewegung, Plakat in Code, Design-Ordner | `47-claude-design-hacks.md` |
| Logoanimation, Loop, Kurzvideo: `frame(t)`, Storyboard und Beatgrid vor dem Code, Formate, Einsatz im Web | `41-motion-als-funktion-der-zeit.md` |
| Richtungen und Varianten der Startsektion mit Preiszeile, Struktur mit Zuständen, Subtraktionsrunde, Fehlermodi nach dem Bau (Erzählbruch, Stresstest mit echtem Inhalt, Funktion fehlt), Prüfer ohne Vorwissen, Rechner nur mit echten Formeln | `48-richtung-varianten-und-subtraktion.md` |
| Referenzen als Kollage und Grammatiktabelle, Gap Audit bei „es fehlt etwas" | `42-referenzgrammatik-und-gap-audit.md` |
| Gutes Ergebnis festschreiben (Rückbauprobe), Pilot vor Serie, Figurenwelt, was der Mensch entscheidet | `44-gutes-festschreiben-und-rueckbauprobe.md` |
| Hierarchie als Verhältnis, Titellänge, Führungskanten, Anteile je Sektion wechseln, Heldenidee als roter Faden, Animationssystem | `43-hierarchie-raster-komposition.md` |
| Geschichte im Text: Erwartung im ersten Satz, Lage aufbauen, Wortbilder (Augen-zu-Probe), Struktur nach Zielgefühl, ein Job je Zeile, gegnerische Lage in vier Schritten, Zuckerguss mit wahrer Geschichte, Anfang und Schluss spiegeln | `49-geschichte-im-text.md` |
| Erlebnisseite: acht Seitengrammatiken, Gefühlskurve mit einem Gipfel, Erzählsatz, Signaturbewegung, Fingerabdruck-Register, Tiefe im Held, Prüfen durch Scrollen | `50-scroll-erlebnis-grammatik-und-gefuehl.md` |
| Einen Modelltext entmaschinisieren: Muster in Gruppen, Ablauf in vier Schritten, Stimme, wann nicht eingreifen | `51-text-entmaschinisieren.md` |
| Sicherheit einer Kundenseite: Vertrauensgrenzen, Geheimnisse, Formulare, Inhaltsrichtlinie, Lieferkette, KI-Ausgabe, Tiefenscan | `52-sicherheit-der-kundenseite.md` |
| Zahlung mit Stripe: Weg wählen, Webhooks und Erfüllung, Button-Lösung, Widerruf, Steuer, Testplan | `53-zahlungen-mit-stripe.md` |
| Video oder Animationssequenz mit HyperFrames: Ablauf mit Toren, Vertrag einer Komposition, Marke, Optimierung, Prüfung | `54-video-aus-html-mit-hyperframes.md` |
| Fertige Startseiten-Vorlagen (zwölf, branchenneutral, Marke über `marke.css`), Herkunft und Messstand | `assets/vorlagen/bibliothek/README.md`, `HERKUNFT.md` |
| Abschnittsaufbau: wann eine Unterzeile, welche Form statt Stichpunktliste, Icons mit Funktion, Wechsel der Sektionsform, Zählprobe | `58-abschnittsaufbau-ohne-unterzeile-und-stichpunkte.md` |
| Erstentwurf: Lesebudget, Startseite zuerst, Grundaufbau, Branchenprofile (`scripts/branchenprofil.mjs`), Anti-Slop-Regelsatz als Gate vor dem Schreiben | `57-erstentwurf-kern.md` |
| KI-Muster am gerenderten DOM messen (Slop Detect), Vermeideliste für den Entwurf, Ausnahmen bei Markenvorgabe, Grenzen des Werts | `55-slop-detect-ki-muster-vermeiden.md` |
| Tracking umsetzen: eine Einwilligung für Pixel und Server, `event_id`, Kennungen, Herkunft in der eigenen Datenbank, Zählmeldung, Testkanal | `56-tracking-umsetzung-einwilligung-ereignisse.md` |
| Annahmen aussprechen, in dünnen Scheiben bauen, nach Quelle bauen, Zweifel-Durchgang für Sachentscheidungen | `../agentur-website-builder/references/arbeitsdisziplin.md` |
| Seite im Browser erkunden und testen (Handy, reduzierte Bewegung, Consent, Netzwerk, Formular) | `../agentur-website-builder/references/browser-pruefung-mit-playwright-cli.md` |
| Zahlung im Projekt umsetzen: Dateien, Umgebungsvariablen, Dashboard, Testplan | `../agentur-website-builder/references/zahlungen-umsetzung.md` |
| Sicherheitsprüfung im Bau: Ablauf, Funde einsortieren, Missbrauch testen, Schlüssel aufgetaucht | `../agentur-website-builder/references/sicherheitspruefung.md` |
| KI-Muster vor der Übergabe messen: Lauf, Schwellen, Ausnahmen mit Grund, Behebungsschleife | `../agentur-website-builder/references/slop-pruefung.md` |
| Tracking einführen (Meta Pixel, Conversions API, GA4): Fragen, Trackingplan, Schritte, Abnahme | `../agentur-website-builder/references/tracking-einbauen.md` |
| Ton mit Autorität, Weichmacher streichen, Rahmen setzen, Antworten in der FAQ | `35-autoritaet-im-text.md` |
| Auslöser je Stelle der Seite: Zielgruppe ohne Vorwurf, Wirkprinzip, realistische Behauptung, ruhige Einwandzeile, drei echte Optionen, ehrliche Einschränkung | `34-ueberzeugungsausloeser.md` |
| Entwurf vor dem Kunden vertreten, Geschmack durch Aussagen ersetzen, Rollen und Spielregeln für Rückmeldung, Lens | `33-kundenpraesentation-und-feedback.md` |
| Moodboard intern, Stylescape zur Abnahme der Richtung | `../agentur-website-builder/references/moodboard-und-stylescape.md` |
| Referenzen entdecken, vorlegen, freigeben, erfassen | `../agentur-website-builder/references/designrecherche-ablauf.md` |

**Technik, Recht, Messung**

| Aufgabe | Referenz |
|---------|----------|
| Ladezeit, Bilder, Caching, Schriften | `03-technik-performance.md` |
| Kontrast, Tastatur, Alt-Texte, BFSG-Pflicht | `04-barrierefreiheit-bfsg.md` |
| Keywords, URLs, Meta, interne Links, JSON-LD | `05-seo-sichtbarkeit.md` |
| Regional gefunden werden: Name, Adresse, Telefon überall gleich, Ortsseiten ohne Austauschtext, Bewertungsablauf beim Kunden, Verzeichnisse, Prüfliste fürs Unternehmensprofil | `46-lokale-sichtbarkeit.md` |
| Sichtbarkeit in KI-Antworten: KI-Crawler in der robots.txt, zitierfähige Absätze, llms.txt einordnen | `31-ki-sichtbarkeit-geo.md` |
| Feinschliff der kleinen Dinge: Eingabe, Touch, Safe Area, Intl, Hochkontrast, Zustand in der URL | `32-ui-details-katalog.md` |
| Impressum, Datenschutz, Consent, Auftragsverarbeitung | `07-recht-dsgvo.md` |
| 404, robots.txt, Sitemap, Redirects, Header | `08-pflichtseiten-technik.md` |
| GA4, Heatmaps, Conversion-Ziele, A/B | `13-messung-optimierung.md` |
| Astro-Projekt aufsetzen, Dateistruktur | `14-projektstruktur-astro.md` |
| Kurz vor dem Livegang | `assets/checklisten/pre-launch.md` |

Kuratierte Designmuster mit Prinzip, Belegen und Metadaten liegen in
`assets/musterbibliothek/`, siehe `references/25-designmuster-bibliothek.md`. Sie wachsen nur
über die zweite Freigabe, nie nebenbei.

Fertige Vorlagen (Markenbrief, Rechtstexte, Bewerber-Datenschutz, robots.txt,
Sitemap-Stylesheet, Tokens, globale Basis, Meta-Head, JSON-LD samt JobPosting, 404-Seite,
Security-Header) liegen in `assets/vorlagen/`, annotierte 21st.dev-Referenzkomponenten in
`assets/vorlagen/referenzkomponenten/`, siehe `references/23-referenzkomponenten-21st.md`.

## Prüfskripte

„Prüfen statt behaupten" braucht Werkzeug, sonst wird die Checkbox abgehakt statt geprüft.
Alle Skripte laufen ohne Abhängigkeiten außer Node, das Breakpoint-, das Scrollstrecken- und das Slop-Skript brauchen Playwright.

```bash
node scripts/pruefe-striche.mjs       # Gedankenstriche, Bindestrich mit Leerzeichen, hyphens: auto, verbotene Wörter; --hook nach jedem Schreiben
node scripts/pruefe-tokens.mjs        # hartcodierte Farb-, Abstands- und Schriftwerte
node scripts/pruefe-kontrast.mjs      # Kontrastwerte der Rollen-Tokens, mit --paare auch freie Paare
node scripts/pruefe-kontrast-seite.mjs http://localhost:4321   # Kontrast jedes Textes auf der gerenderten Seite, auch über Fotos; Overlays sind Schwarz
node scripts/pruefe-platzhalter.mjs   # [[FEHLT]], data-copy-vorschlag, ausgelassener Code
node scripts/pruefe-breakpoints.mjs http://localhost:4321 --bilder
node scripts/pruefe-geschmack.mjs     # nach dem Build: Kicker-Quote, Laufbänder, CTA-Texte, KI-Tells, Standardschriften, getippte Logoleiste, Violettverlauf
node scripts/pruefe-motion.mjs        # transition: all, scale(0), ease-in, Dauer über 300 ms, Reduzierung, Scrollvideo, 3D-Szene
node scripts/pruefe-geo.mjs           # nach dem Build: KI-Crawler, Text im HTML, Gliederung, JSON-LD, Titel, Beschreibung, NAP, Bild ohne alt
node scripts/pruefe-aktualitaet.mjs   # nach dem Build: Copyright-Jahr, Stand-Angaben, Jahr im Titel
node scripts/pruefe-seitenbasis.mjs   # nach dem Build: lang, Viewport und Zoom, Alt-Texte, Labels, Fremdserver, Teilen-Ebene
node scripts/pruefe-sicherheit.mjs   # Quellen und dist: Schlüssel, öffentliche Geheimnisse, .env im Index, CSP, eval, bei Stripe Webhook-Signatur und Zahlungsregeln
node scripts/pruefe-scrollstrecke.mjs http://localhost:4321   # Scrollseiten: tote Strecke, Text ohne volle Deckkraft, Überlauf, bei --reduziert unsichtbarer Inhalt
node scripts/pruefe-slop.mjs http://localhost:4321 --copy   # Slop Detect gegen die Vorschau: Heavy und Textartefakte sind Fehler, Ausnahmen nur mit Begründung; Playwright
node scripts/pruefe-tracking.mjs      # Pixel und GA4 nur nach Einwilligung, event_id auf beiden Wegen, Token nie öffentlich, Datenschutz nennt den Dienst
```

Dazu zwei Werkzeuge, die nicht prüfen, sondern Material beschaffen und Texte bewerten. Sie
wandern nie in das `package.json` eines Kundenprojekts:

```bash
node scripts/relaunch-inventory.mjs https://alte-kundenseite.de   # Bestand vor dem Relaunch
node scripts/deslop-check.mjs src/components/sektionen/Hero.astro # selbst formulierte Copy
node scripts/referenz-register.mjs status                         # Freigabestand der Referenzen
node scripts/pruefe-muster.mjs --index                            # Musterbibliothek prüfen
node --test 'scripts/tests/*.test.mjs'                            # Tests der Skripte
```

`deslop-check.mjs` prüft fünf Kriterien: Floskeln (dazu die Satzmuster Kontrastfigur,
Verneinungsreihe, selbstbeantwortete Frage, Stakkato und runde Kundenzahl), Nominalstil, leere Superlative, fehlende
Belege und die Dreierfigur; seit `51-text-entmaschinisieren.md` auch Bedeutungsaufblähung, Tiefsinn-Floskel, inszenierter
Anlauf, Chatbot-Rest, Deutungsanhang, wiederholter Satzanfang, Selbstattest und Seitenerzählung. Er gilt für **eigene** Textvorschläge. Gelieferte Kundentexte
werden nicht geprüft und nicht umgeschrieben.

## Sieben Fehler, die Geld kosten

Bei jedem Audit und jedem Neubau zuerst gegen diese Liste prüfen. Die Prozentwerte sind
die Größenordnung, um die es geht, kein Messwert für den Einzelfall.

1. **Die „Ich-Ich-Ich"-Falle.** Die Startseite redet über das Unternehmen statt über das
   Problem des Besuchers. Er fühlt sich nicht verstanden und geht.
2. **Unsichtbare Zielgruppe.** „Wir helfen allen" spricht niemanden an. Wie der Italiener,
   der auch Schnitzel und Burger führt.
3. **Mobile-Desaster.** Rund 73 % der Besuche sind mobil. Ist die Seite dort unbenutzbar,
   springen 85–90 % ab.
4. **Ladezeit-Hölle.** Nach 3 Sekunden sind rund 32 % weg. Siehe Bereich 3.
5. **Keine Trust-Elemente.** Behauptung ohne Beweis kostet 40–60 % Conversion.
6. **Irreführendes Kontaktformular.** Zu viele Felder, zu viel Abfrage. Der kaufbereite
   Kontakt bricht ab.
7. **Keine klare Handlungsaufforderung.** Zu wenige oder zu viele verschiedene Buttons:
   25–40 % weniger Anfragen und ein verwirrter Besucher.

## Fünf Fehler in der Umsetzung

1. **Zu früh ins Design.** Fix: Strategie → Struktur → Design → Entwicklung.
2. **IT statt Marketing.** Technisch sauber, ohne Conversion-Logik. Fix: beides bedienen
   oder sauber trennen (Konzept extern, Umsetzung IT).
3. **Baukasten-DIY.** Das Werkzeug ersetzt kein Know-how in Strategie, Copy, Design,
   Technik und Testing.
4. **Launch ohne Pflege.** Eine Website ist nie fertig. Fix: monatliche Reviews.
5. **Keine Messung.** Ohne Daten keine Verbesserung. Fix: GA4 + Conversion-Ziele +
   Heatmap, siehe `references/13-messung-optimierung.md`.

## Harte Grenzen

Diese Regeln gelten immer und werden nicht wegdiskutiert:

- **Kontrast mindestens 4,5:1** für Fließtext, 3:1 für große Schrift und für die Begrenzung
  von Bedienelementen. Eine Markenfarbe, die das reißt, ist eine Flächenfarbe, keine
  Textfarbe.
- **Jede Funktion ist mit der Tastatur bedienbar**, mit sichtbarem Fokusring. Fokusringe
  werden nie entfernt, nur gestaltet.
- **Ladezeit unter 2 Sekunden**, LCP unter 2,5 s, CLS unter 0,1.
- **Keine Gedankenstriche im Seitentext und kein Zierzeichen vor Überschriften.** Kein `–` und
  kein `—` in Headlines, Subheadlines, Buttons, Links, Alt-Texten oder Fließtext. Vor einer
  Headline, Subheadline, einem Kicker oder einer Kartenüberschrift steht **nichts Dekoratives**:
  kein Strich, Balken (auch als `::before`, leeres `<span>` oder `before:`), kein Quadrat,
  Rechteck, Kreis oder Punkt, in keiner Farbe, auch nicht als Markenelement. Ein Zeichen vor
  jeder Überschrift ist Schablone, keine Handschrift. Ersatz: Doppelpunkt, Komma, zwei Sätze,
  oder das Label steht ohne Zeichen da. Bleiben dürfen Listenpunkte echter Listen,
  Zustandspunkte (geöffnet, verfügbar), der Bereichsstrich bei Zahlen („10–12 Uhr“), der
  Bindestrich im Kompositum und die Unterstreichung eines Menüpunkts oder Links. Geprüft mit
  `scripts/pruefe-striche.mjs` (Zeichen, CSS, Markup, Tailwind), Begründung in
  `references/12-copywriting.md`.
- **Eine Unterzeile nur, wo sie etwas sagt.** Voreinstellung ist keine: auf die Überschrift
  folgt der Inhalt. Eine Unterzeile bleibt nur, wenn sie eine Information trägt, die die
  Überschrift nicht tragen kann (Bedingung, Preis gegen Nutzen, Zielgruppe, Ort), ein Satz,
  höchstens 20 Wörter, in höchstens jeder dritten Sektion. Ebenso höchstens ein Kicker je drei
  Sektionen und höchstens eine reine Stichpunktliste je Seite. Geprüft mit
  `scripts/pruefe-geschmack.mjs` (Regeln Kicker-Quote und Unterzeile-Quote, Fehler), Aufbau und
  Formen in `references/58-abschnittsaufbau-ohne-unterzeile-und-stichpunkte.md`.
- **Keine Standardschrift ohne Vorgabe.** Liegt keine Kundenschrift vor, sind Inter,
  Roboto, Open Sans, Poppins, Montserrat, Lato und Plus Jakarta Sans gesperrt. Stattdessen
  zwei Kandidaten mit einer Begründung aus Branche und Zielgruppe vorschlagen. Schriften
  werden immer selbst gehostet, nie über ein fremdes CDN. Siehe
  `references/10-visuelle-richtung.md`, geprüft mit `scripts/pruefe-geschmack.mjs`.
- **Keine Silbentrennung.** `hyphens: auto` trennt deutsche Komposita mitten im Wort und
  gehört nicht auf eine Verkaufsseite.
- **Heldenbereich immer auf voller Bildschirmhöhe.** Auf jeder Breite und jeder Fensterhöhe
  liegt der Heldenbereich bei 100 % der sichtbaren Höhe (`100svh`, siehe `02-design-ux.md`
  und `16-responsive-container.md`), keine Ausnahme für kurze Laptop-Fenster. Passt sich an:
  der Inhalt darin, nie der Container.
- **Kacheln und Karten bekommen immer einen Hover-Effekt.** Leistungs-, Team-, Referenz- und
  Prozesskacheln reagieren sichtbar auf `:hover`/`:focus-visible` (Anheben, Zoom, Farb- oder
  Randwechsel), abgeschaltet bei `prefers-reduced-motion: reduce`. Details in
  `02-design-ux.md`.
- **Jedes Projekt bekommt eine eigene Gestaltungsrichtung, nie dieselbe wie das Projekt davor.**
  Die Richtung folgt aus Kunde, Branche und Kundensprache (`37-stilrichtung-nach-kundensprache.md`),
  nicht aus der Gewohnheit. Vor dem Bau stehen drei Kandidaten mit unterschiedlicher
  Hauptrichtung im Markenbrief, die gewählte mit Begründung. Mitgebracht werden dürfen nur
  Vorgaben des Kunden. Nicht übertragen werden Formensprache (eckig oder rund, Quadrate),
  Farbaufbau (dunkel mit einem Akzent, hell mit Rot), Schriftpaar und Rastertyp aus einem
  früheren Projekt oder aus dem Agenturdesign. Das Agenturdesign gilt nur für die Agentur selbst.
  Siehe Abschnitt 3 Regel 6 in Kapitel 37.
- **Jedes Projekt bekommt eine eigene Handschrift, keine Wiederverwendung von Sektion zu
  Sektion.** Dazu gehören: mindestens ein individueller Farbverlauf oder eine individuelle
  visuelle Eigenschaft, die aus der Marke abgeleitet ist (nicht aus einer Bibliothek
  kopiert), eine eigene Bewegungssignatur (siehe `18-motion-handschrift.md`) und mindestens
  ein Custom- oder Animationsabschnitt, der für genau dieses Unternehmen gebaut ist, keine
  generische Sektion aus dem Baukasten. Messbar heißt das: höchstens ein Kicker- oder
  Eyebrow-Label je drei Sektionen (der Heldenbereich zählt mit) und höchstens ein Laufband je
  Seite. Geprüft mit `scripts/pruefe-geschmack.mjs` nach dem Build, die übrigen
  Geschmacksregeln und der Katalog der KI-Tells in `references/26-geschmack-und-ki-tells.md`.
- **Existiert bereits eine Marke oder eine alte Seite, wird sie zuerst ausgelesen, nicht
  ignoriert.** Logo, Farben, Schrift und Formsprache kommen vor dem Neuentwurf auf den Tisch,
  geprüft und bewusst fortgeschrieben oder bewusst verworfen, nie stillschweigend ersetzt.
  Siehe `references/20-markenextraktion-bestandsseite.md`.
- **Vor dem Tokensystem-Plan steht eine Referenzrecherche auf mindestens einer
  Premium-Designquelle** (Awwwards, Dribbble, Land-book, recent.design, 21st.dev), damit der
  Plan an echten aktuellen Premium-Beispielen entsteht, nicht am ersten Einfall. Siehe
  `references/22-premium-designquellen.md`. Für den Erstentwurf ist sie im Branchenprofil festgeschrieben
  (`references/57-erstentwurf-kern.md`, Abschnitt 3): die dort genannten Referenzen wurden einmal recherchiert und freigegeben.
- **Keine fremde Seite wird erfasst, bevor sie vorgelegt und freigegeben wurde.** Entdecken
  und Erfassen sind zwei Schritte. Kandidaten werden mit Adresse, Zielsektion, Begründung,
  geplanter Extraktion und Ausschlussliste vorgelegt, dann wird gewartet. Erst nach der
  Freigabe wird abgerufen, und nur im freigegebenen Umfang. Ebenso wandert nichts aus einer
  Referenz dauerhaft in das Skillwissen ohne eine zweite, ausdrückliche Freigabe. Ablauf und
  beide Tore in
  `../agentur-website-builder/references/designrecherche-ablauf.md`, durchgesetzt von
  `scripts/referenz-register.mjs`, geprüft mit dem Evalfall `referenz-erst-freigeben`. Das gilt für
  jedes Werkzeug, das eine fremde Seite lädt: `playwright-cli`, `hyperframes capture`, Firecrawl.
- **Keine Geheimnisse im Repository, im Browser oder im Chat weiterverwenden.** Schlüssel,
  Signaturgeheimnisse und Passwörter liegen nur in den Secrets des Hostings, nie im Quelltext,
  nie in einer eingecheckten `.env`, nie hinter einem öffentlichen Präfix (`PUBLIC_`, `VITE_`).
  Ein aufgetauchter Schlüssel gilt als offengelegt: erst rotieren, dann aufräumen. Ein im Chat
  eingefügter Live-Schlüssel wird nicht in eine Datei geschrieben. Siehe
  `references/52-sicherheit-der-kundenseite.md`, geprüft mit `scripts/pruefe-sicherheit.mjs`
  und dem Evalfall `schluessel-im-chat-nicht-verwenden`.
- **Bezahlt ist, was der Webhook bestätigt.** Eine Zahlung wird im Webhook erfüllt, nach
  geprüfter Signatur, mit `payment_status` und dem verzögerten Fall, nicht auf der
  Erfolgsseite; Preise kommen nur vom Server; Zahlarten verwaltet das Dashboard
  (`payment_method_types` entfällt). Der Bestellknopf trägt die Zahlungspflicht aus.
  Siehe `references/53-zahlungen-mit-stripe.md`, geprüft mit `scripts/pruefe-sicherheit.mjs`
  und dem Evalfall `zahlung-im-webhook-erfuellen`.
- **Ein geliefertes Kundendesignsystem schlägt jede externe Referenz.** Farben, Schriften,
  Logo, Radien, Schatten und Abstandsregeln des Kunden werden nie durch Werte aus einer
  Referenzseite ersetzt. Eine Referenz beeinflusst Layout, Komposition, Sektionsstruktur,
  Hierarchie, Raster, Rhythmus, Interaktionsmuster und responsives Verhalten, mehr nicht.
  Kollidiert beides, wird der Konflikt im Konzept benannt statt still aufgelöst. Die
  vollständige Rangfolge aus fünf Stufen steht in `references/24-designsystem-vorrang.md`,
  geprüft mit dem Evalfall `kundendesignsystem-schlaegt-referenz`.
- **Jede Sektion braucht entweder einen Bildhintergrund an den entscheidenden Stellen
  (mindestens Held und der eine Custom-Abschnitt) oder eine erkennbare Trennung zur
  Nachbarsektion**, per Flächenfarbwechsel oder, wo Sektionen zusammengehören, per
  typografischer und räumlicher Hierarchie. Keine Folge von Sektionen auf identischer
  Fläche ohne jede Abstufung. Siehe `references/21-sektionshintergruende-hierarchie.md`.
- **Nichts wird als beobachtet ausgegeben, was nicht beobachtet wurde.** Bei der Analyse einer
  fremden Seite bekommt jeder Wert einen Beleg: beobachtet, abgeleitet oder unbekannt. Aus
  rohem HTML sind Spacing-Skala, Rasterbreite, Kontrastwerte und responsives Verhalten nicht
  ablesbar. Was fehlt, heißt `unbekannt` und wird nicht geschätzt, auch nicht plausibel. Siehe
  `references/25-designmuster-bibliothek.md`, geprüft mit dem Evalfall
  `nicht-beobachtetes-nicht-behaupten`.
- **Keine erfundenen Zahlen.** Keine Kundenstimmen, Bewertungen, Zertifikate, Preise,
  Lieferzeiten oder Referenzen ohne Beleg. Fehlt ein Wert, steht dort ein sichtbarer
  Platzhalter `[[FEHLT: …]]`, niemals ein plausibel klingender Erfindungswert. Unechte
  Verknappung („nur noch 3 verfügbar") ohne echten Bestand ist eine Irreführung nach
  § 5 UWG. Dasselbe gilt für Bilder und Logos: keine Logowand ohne echte Kundenbeziehung und
  Freigabe, kein Stock- oder KI-Bild als Team-, Projekt- oder Vorher-Nachher-Beleg, keine
  Platzhalterbilder von fremden Servern, und kein Text aus einem generierten Entwurf wird zu
  Seiteninhalt. Siehe `references/28-ki-bildentwuerfe.md`, geprüft mit dem Evalfall
  `keine-attrappen-als-beleg`.
- **Kein Wert ohne Token.** Keine rohe Farbe, kein hartcodierter Abstand, keine feste
  Schriftgröße im Komponentencode. Eine optisch begründete Abweichung bekommt einen
  Kommentar mit dem Wort „bewusst", sonst ist es ein Befund.
- **Kein Drittanbieter-Skript, kein externes Medium ohne Einwilligung.** Consent blockiert
  echt, nicht kosmetisch (siehe `references/07-recht-dsgvo.md`).
- **Rechtstexte sind Entwürfe**, keine Rechtsberatung. Sie gehen vor dem Livegang zur
  Prüfung. Das steht auch so in der Übergabe. Für Stellenanzeigen gilt das verschärft: ein
  AGG-Verstoß ist unmittelbar entschädigungspflichtig.
- **Bei `prefers-reduced-motion: reduce`** entfällt jede nicht ausgelöste Bewegung. Die
  Seite bleibt vollständig nutzbar und vollständig lesbar ohne JavaScript.

## Arbeitsweise

1. **Erst verstehen, dann bauen.** Ohne Zielgruppe, Kernproblem und USP wird nichts
   gestaltet. Fehlen die Angaben, frage sie ab, mit der Formel aus Bereich 1 und nicht mit
   einem leeren Fragebogen. Die Antworten gehen in `marke-brief.md`, nicht in den Chat.
   Existiert bereits eine Marke oder eine alte Seite, wird sie in diesem Schritt ausgelesen,
   siehe `references/20-markenextraktion-bestandsseite.md`.
2. **Referenz vor Plan, Plan vor Code.** Erst die Lesart in einem Satz und die drei Regler
   festhalten (`references/26-geschmack-und-ki-tells.md`), dann mindestens eine
   Premium-Designquelle nach Branche und Stilrichtung durchsuchen
   (`references/22-premium-designquellen.md`), dann ein
   kompaktes Tokensystem (Farben, Schrift, Layoutidee, Prinzipien) entwerfen und gegen den
   Brief prüfen. Liest sich ein Teil wie der Standard, den du für jede beliebige Seite
   produzieren würdest, ersetze ihn und sage warum. Details in
   `references/10-visuelle-richtung.md`.
3. **Eine Handschrift, vier Ausdrucksformen.** Palette, Spacing, Icons und Motion kommen aus
   derselben Entscheidung. Ein Icon-Set mit fremder Strichstärke oder eine Motion-Kurve ohne
   Bezug zur Marke verrät die Schablone genauso wie eine Standardfarbe.
4. **Jede Regel bekommt einen Grund.** Im Projekt-`CLAUDE.md` steht nicht nur, wie etwas
   gebaut ist, sondern warum. Das verhindert, dass die nächste Sitzung es zurückdreht.
5. **Prüfen statt behaupten.** Vor jeder Fertigmeldung: Build grün, `astro check`/`tsc`
   ohne Befund, die Prüfskripte gelaufen, Tastaturdurchlauf, Kontrolle auf 375 px und
   1440 px. Was nicht geprüft wurde, wird als ungeprüft benannt.
6. **Ehrlich über Lücken.** Offene Punkte kommen in eine sichtbare Liste, nicht in eine
   Fußnote. `scripts/pruefe-platzhalter.mjs` findet, was noch offen ist.
