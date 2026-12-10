# Copywriting

Worte stehen aus einem Grund in einem Design: damit es leichter zu verstehen und zu benutzen
ist. Sie sind Inhalt, keine Dekoration. Dieselbe Absicht und dieselbe Sparsamkeit wie bei
Abständen und Farbe.

Copy kann eine Gestaltung genauso schablonenhaft wirken lassen wie das Layout selbst.

## Inhalt

- Grundregeln
- Keine Gedankenstriche
- Above the Fold
- Buttontexte
- Fehler und Leere als Wegweiser
- Die Botschaftshierarchie
- Das Angebot formulieren
- Einwände beantworten, nicht umgehen
- Deutsch: sechs Eigenheiten, die Texte schwer machen
- Verständlichkeit messen, nicht schätzen
- Die Copy-Überarbeitung in drei Durchgängen
- Sieben Prüfungen für Texte, die schon stehen
- Struktur langer Texte
- Duzen oder siezen
- Nicht erfinden

## Grundregeln

- **Aus Sicht des Nutzers schreiben.** Dinge heißen, wie die Zielgruppe sie nennt, nicht wie
  das System sie führt. Jemand verwaltet Benachrichtigungen, keine Webhook-Konfiguration.
- **Beschreiben statt verkaufen.** Was etwas ist und tut, in klaren Worten. Konkret und für
  Neue verständlich schlägt klug.
- **Aktiv.** Ein CTA sagt, was passiert: „Änderungen speichern", nicht „Absenden".
- **Ein Name je Aktion, durch den ganzen Ablauf.** Der Button „Veröffentlichen" erzeugt die
  Meldung „Veröffentlicht". Das Vokabular der Oberfläche ist die Beschilderung. Das gilt auch
  für Synonyme: „Jetzt anfragen", „Kontakt aufnehmen" und „Schreiben Sie uns" auf einer Seite
  sind drei Namen für eine Aktion. `scripts/pruefe-geschmack.mjs` meldet das, siehe
  `26-geschmack-und-ki-tells.md`.
- **Ein Element, eine Aufgabe.** Keine Headline, die gleichzeitig erklärt, verkauft und
  zum Klick auffordert.
- **Gesprochener Ton:** einfache Verben, normale Groß-/Kleinschreibung, kein Füllwerk,
  angepasst an Marke und Publikum.

## Keine Gedankenstriche

Der Gedankenstrich als Satzzeichen ist das stärkste Erkennungsmerkmal maschinell
geschriebener Texte, im Deutschen noch deutlicher als im Englischen:

> „Schnelle Websites — die auch Anfragen bringen"
> „Ihr Partner für Sanierung – zuverlässig, termingerecht, sauber"

Beides liest sich sofort generiert. Deshalb gilt als harte Grenze:

- **Kein Halbgeviertstrich (–) und kein Geviertstrich (—) in Headlines, Subheadlines,
  Buttontexten, Linktexten, Alt-Texten und `aria-label`.** Dort ist der Befund ein Fehler.
- **Im Fließtext ebenfalls nicht** als Einschub oder Gedankenpause. Ein Einschub mit
  Strichen ist fast immer ein Satz, der zu viel gleichzeitig will.
- **Erlaubt bleibt der Bereichsstrich** bei Zahlen: „10–12 Uhr", „5–7 Tage", „2013–2026".
  Das ist Typografie, keine Rhetorik.
- **Der echte Bindestrich im Kompositum bleibt erlaubt**, wo die Rechtschreibung ihn
  verlangt: „E-Mail-Adresse", „Leckage-Ortung", „Web-App".

### Auch nicht vorangestellt: Kicker und Eyebrow-Labels

Dieselbe Regel gilt für das kleine Label über der Headline (Kicker, Eyebrow, Vorspann): **kein Strich
davor, in keiner Form.** Das umfasst drei Wege, auf denen er ins Bild kommt:

| Weg | Beispiel | Ersatz |
|---|---|---|
| Textzeichen | „— Was wir machen", „- Was wir machen" | Label ohne Präfix |
| gestaltetes Linienstück | `.eyebrow::before { content: ''; width: 2.5rem; height: 3px; background: gelb }`, ein leeres `<span class="strich">`, Tailwind `before:w-10 before:h-0.5 before:bg-amber-500` | Label ohne Präfix |
| Zeichen im content | `.kicker::before { content: '— ' }` | Label ohne Präfix |

> „━━ Hersteller aus Bielefeld, seit 2005" (ein gelber Balken, dann der Text)

ist derselbe Fehler wie ein Gedankenstrich in der Headline selbst, nur eine Zeile höher, und
fällt unter dasselbe Muster „Schablonen-Chrome" aus `10-visuelle-richtung.md`. Ein Balken in
Akzentfarbe ist **kein** bewusst gestaltetes Markenelement im Sinne dieser Regel, er ist der
Strich in anderer Verpackung. (Frühere Fassungen dieses Kapitels erlaubten „einen kurzen Balken
in Akzentfarbe". Das war falsch und ist gestrichen: eine Kundenseite ging damit live, und der
Inhaber nannte genau diesen Balken einen Designfehler.)

**Auch ein Punkt, ein Quadrat oder ein Rechteck vor dem Kicker, der Subheadline oder der
Kartenüberschrift ist verboten** (früher war „ein runder Punkt am Kicker" erlaubt, das ist gestrichen:
ein Zeichen vor jeder Überschrift trägt auf mehreren Projekten dieselbe Schablone, und der Inhaber
hat es als Fehler benannt, als es als rotes Quadrat auf einer Kundenseite stand). Der Kicker ist
reiner Text. Echte Aufzählungspunkte in Listen und Zustandspunkte (geöffnet, verfügbar) bleiben.
Erlaubt bleibt eine Unterstreichung, die ein Link oder ein Menüpunkt trägt, weil sie einen
Zustand zeigt (Hover, aktuelle Seite) und an keinem Kicker hängt. Die Abstände zwischen Kicker und
Überschrift tragen die Gliederung, nicht eine Linie.

**Prüfung:** `scripts/pruefe-striche.mjs` meldet den Zierstrich am Kicker als Fehler (CSS,
Markup und Tailwind), an einer Überschrift als Warnung, und läuft mit `--hook` nach jedem
Schreiben einer Datei. Wer eine neue Sektionsvorlage anlegt, setzt den Kicker ohne `::before`.

### Der Ersatz macht den Text besser, nicht nur regelkonform

| Statt | Besser | Warum |
|---|---|---|
| „Flachdach sanieren — ohne Produktionsstopp" | „Flachdach sanieren, ohne Produktionsstopp" | das Komma trägt denselben Bruch |
| „Leckage-Ortung in 48 Stunden – dokumentiert" | „Leckage-Ortung in 48 Stunden: dokumentiert" | der Doppelpunkt hat eine Richtung, der Strich nicht |
| „Wir prüfen das Dach — und finden die Ursache" | „Wir prüfen das Dach. Und finden die Ursache." | zwei Sätze, doppelte Betonung |
| „Unsere Leistung — Ihr Vorteil" | „Unsere Leistung, Ihr Vorteil" | der Strich war nur Dekoration |

**Der Doppelpunkt ist in Headlines meist der richtige Ersatz**, weil er eine Richtung hat:
links die Behauptung, rechts der Beweis. Der Gedankenstrich kann beides und entscheidet
sich für nichts.

Geprüft wird das nicht per Auge, sondern mit `scripts/pruefe-striche.mjs`. Eine Regel ohne
Prüfung wird in der dritten Sitzung zurückgedreht.

Zur Silbentrennung am Zeilenende siehe `02-design-ux.md` und
`../assets/vorlagen/global-basis.css`: `hyphens: auto` ist aus demselben Grund verboten,
aber das ist eine CSS-Frage, keine Textfrage.

## Above the Fold

| Element | Formel | Beispiel |
|---|---|---|
| **Headline** | Zielgruppe + Problem + Lösung | „Flachdach undicht? Wir finden die Ursache, bevor Sie das Dach erneuern." |
| **Subheadline** | Wie + konkretes Ergebnis | „Leckage-Ortung in 48 Stunden, dokumentiert, ohne Betriebsausfall." |
| **CTA** | Was passiert | „Termin zur Leckage-Ortung anfragen" |

### Headline-Muster, die tragen

- **Frage nach dem Problem:** „Rückenschmerzen, die immer wiederkommen?"
- **Ergebnis mit Zeitraum:** „Rückenschmerzen weg in 6 Wochen"
- **Negativ-USP:** „Sanieren, ohne die Produktion anzuhalten"
- **Zielgruppe direkt:** „Für Gewerbebetriebe mit Flachdach"

**Nicht:** „Herzlich willkommen", „Ihr Partner für …", „Wir über uns", „Qualität seit 1987",
„Innovative Lösungen für Ihren Erfolg".

### Die Headline entsteht zuletzt

| Regel | Grund |
|---|---|
| Erst Kernbotschaft, Bogen und Text, dann die Headline | sie fasst zusammen, was darunter steht. Vorher geschrieben, wird der Text um eine Überschrift herum gebaut |
| Zehn Fassungen, drei in die engere Wahl, eine nach dem Test mit vier Fragen aus `02-design-ux.md`, Schritt 2.1, eine zweite für einen späteren Test aufheben | die erste Idee ist selten die beste, und der Test braucht eine echte Alternative |
| Ein echtes Kundenzitat in der ersten Person kann die Headline sein („Ich muss abends keine Angebote mehr tippen") | die Sprache der Kunden schlägt die des Anbieters. Nur mit Quelle und Einwilligung, nie erfunden oder aus fremden Bewertungen |
| Die Muster oben sind Hilfsmittel, keine Formeln | ein Muster, das alle benutzen, liest niemand mehr. Muster verstehen, nicht kopieren |

Wie lang die Seite unter der Headline wird und in welcher Folge, hängt von der Hürde der Handlung ab
(`45-huerde-laenge-und-leserfuehrung.md`).

## Buttontexte

| Statt | Besser |
|---|---|
| Absenden | Anfrage senden |
| Mehr | Leistungen ansehen |
| Hier klicken | Termin buchen |
| Kontakt | Kostenloses Erstgespräch buchen |
| Weiter | Zur Kasse |

Ein Button beschreibt sein Ergebnis. „Jetzt" ist erlaubt, „Jetzt hier klicken" nicht.
Der Primär-CTA behält seinen Text über die ganze Seite (siehe `06-conversion-architektur.md`).

## Fehler und Leere als Wegweiser

Fehlermeldungen erklären, **was passiert ist und wie es weitergeht:** in der Stimme der
Oberfläche, nicht als Person. Sie entschuldigen sich nicht und sie bleiben nie vage.

| Statt | Besser |
|---|---|
| „Ein Fehler ist aufgetreten." | „Die Nachricht wurde nicht gesendet. Versuchen Sie es erneut oder schreiben Sie an info@…" |
| „Ungültige Eingabe." | „Diese E-Mail-Adresse fehlt ein @. Bitte prüfen." |
| „Leider ist etwas schiefgelaufen. Wir entschuldigen uns!" | „Das Formular ist gerade nicht erreichbar. Rufen Sie uns an: 0123 456789" |

Ein leerer Zustand ist eine Einladung zum Handeln, keine Stimmung. „Noch keine Anfragen.
Teilen Sie den Link, um die erste zu bekommen" statt „Hier ist es noch leer".

## Die Botschaftshierarchie

Eine Seite trägt genau **eine** Kernbotschaft. Alles andere stützt sie. Wer das nicht
festlegt, schreibt fünf gleich laute Aussagen, und der Besucher merkt sich keine.

```
Kernbotschaft         ein Satz, der den Nutzen trägt
  ↓
Drei Stützen          je eine Aussage, die die Kernbotschaft glaubhaft macht
  ↓
Je Stütze ein Beweis  Zahl, Referenz, Zitat oder Bild, mit Quelle
```

**Die Prüfung:** Deck die Seite ab und frag jemanden, was hängengeblieben ist. Kommt die
Kernbotschaft nicht, ist sie nicht die Kernbotschaft, sondern eine von fünf.

### Der Bogen, der auf jeder Verkaufsseite trägt

Nicht als Schema abarbeiten, sondern als Prüfung, ob etwas fehlt:

| Schritt | Frage, die der Besucher stellt | Wo es steht |
|---|---|---|
| 1 Er hat ein Problem | „Kennen die mein Problem?" | Held, Problemsektion |
| 2 Es kostet ihn etwas | „Was passiert, wenn ich nichts tue?" | Problemsektion |
| 3 Es gibt einen Weg | „Wie läuft das?" | Lösung, Ablauf |
| 4 Der Weg funktioniert | „Bei wem hat das geklappt?" | Beweis, Referenzen |
| 5 Er schafft das | „Ist das aufwendig für mich?" | Ablauf, Angebot |
| 6 Der nächste Schritt ist klein | „Was passiert, wenn ich klicke?" | CTA |

**Der am häufigsten fehlende Schritt ist 2.** Ohne die Kosten des Nichthandelns ist jede
Lösung nur ein Angebot unter vielen. Mit ihnen ist sie eine Antwort.

**Der am häufigsten überladene Schritt ist 6.** Der CTA macht den nächsten Schritt klein, er
verkauft nicht den ganzen Vertrag.

## Das Angebot formulieren

Ein Angebot ist nicht „unsere Leistung". Es ist das, was der Kunde bekommt, in seiner
Rechnung.

| Baustein | Frage | Beispiel |
|---|---|---|
| **Ergebnis** | Was ist danach anders? | „Sie wissen, wo das Dach undicht ist, mit Protokoll." |
| **Weg dorthin** | Was passiert konkret? | „Thermografie und Feuchtemessung, ein Termin, 3 Stunden." |
| **Zeit** | Wie lange? | „Ergebnis innerhalb von 48 Stunden." |
| **Preis** | Was kostet es? | „890 € netto pauschal, unabhängig von der Dachfläche." |
| **Risiko** | Was, wenn nicht? | „Finden wir keine Ursache, zahlen Sie die Hälfte." |

**Der Preis gehört dazu, wenn er möglich ist.** „Preis auf Anfrage" filtert nicht nur
schlechte Leads aus, sondern auch gute. Eine Spanne, ein Startpreis oder eine
Beispielrechnung ist besser als keine Angabe (`06-conversion-architektur.md`).

**Die Risikoumkehr ist der stärkste Baustein und der, bei dem am meisten schiefgeht.** Sie
muss echt und einlösbar sein. Eine Garantie, die der Kunde nicht halten kann oder will, ist
schlimmer als keine.

### Die Grenze zur Irreführung

Verkaufspsychologie liefert Werkzeuge, und einige davon sind in Deutschland rechtswidrig oder
grenzwertig. Diese Grenze gilt unabhängig davon, was ein Marketingratgeber empfiehlt:

| Werkzeug | Erlaubt, wenn | Verboten |
|---|---|---|
| Verknappung | Bestand oder Kapazität echt sind und stimmen | erfundene Stückzahlen, Dauerzähler, ein „nur heute", das jeden Tag steht |
| Dringlichkeit | die Frist echt ist (Aktionsende, Kontingent) | Countdown, der beim Neuladen zurückspringt |
| Sozialer Beweis | Zahlen und Stimmen belegt und freigegeben sind | erfundene Kundenstimmen, gekaufte Bewertungen, Fantasienamen |
| Autorität | Zertifikat, Mitgliedschaft oder Auszeichnung vorliegt | Siegel ohne Nutzungsrecht, „ausgezeichnet" ohne Auszeichnung |
| Preisanker | der Vergleichspreis real verlangt wurde | Streichpreis, der nie gegolten hat |

Unechte Verknappung und erfundene Bewertungen sind Irreführungen nach § 5 UWG, bei
Bewertungen inzwischen ausdrücklich geregelt. Das ist abmahnfähig, und es fliegt auf.

**Die Haltung dahinter:** Diese Werkzeuge sind nicht deshalb erlaubt, weil sie wirken,
sondern nur dann, wenn sie wahr sind. Ein Beweis, der stimmt, wirkt ohnehin stärker als einer,
der erfunden ist, weil er Rückfragen übersteht.

## Einwände beantworten, nicht umgehen

Die fünf Einwände aus `../assets/vorlagen/marke-brief.md` Abschnitt 4 gehören auf die Seite,
und zwar dort, wo sie entstehen, nicht gesammelt am Ende.

| Einwand | Wo die Antwort steht | Form |
|---|---|---|
| „Zu teuer" | direkt neben dem Preis | Was enthalten ist, was der Vergleich kostet |
| „Keine Zeit jetzt" | in der Problemsektion | Was das Warten kostet |
| „Machen wir selbst" | im Ablauf | Wo es üblicherweise scheitert, ohne Häme |
| „Funktioniert das?" | im Beweis | Ein belegter Fall, nicht drei behauptete |
| „Was, wenn es schiefgeht?" | am CTA | Risikoumkehr oder Ausstieg |

**Einen Einwand offen zu benennen wirkt stärker, als ihn zu umgehen.** „Wir sind nicht die
günstigsten" schafft Glaubwürdigkeit für alles, was danach kommt. Das ist derselbe Mechanismus
wie beim Negativ-USP.

**Die FAQ ist nicht die Restrampe für Einwände.** Sie beantwortet Fragen, die vor dem Kauf
wirklich gestellt werden, mit der Antwort im ersten Satz (Regeln in `35-autoritaet-im-text.md`, Abschnitt 7). Ein Einwand, der die Kaufentscheidung blockiert, gehört in die
Sektion, in der er entsteht.

## Deutsch: sechs Eigenheiten, die Texte schwer machen

Zusätzlich zu den Grundregeln, und für deutsche Verkaufstexte besonders relevant.

### 1 Nominalstil auflösen

Das Hauptproblem deutscher Unternehmenstexte. Substantivierte Verben machen Sätze lang und
leer.

| Statt | Besser |
|---|---|
| „Die Durchführung der Sanierung erfolgt in drei Schritten." | „Wir sanieren in drei Schritten." |
| „Zur Optimierung Ihrer Ladezeit nehmen wir eine Analyse vor." | „Wir messen Ihre Ladezeit und machen sie schneller." |
| „Nach Eingang Ihrer Anfrage erfolgt eine Kontaktaufnahme." | „Wir rufen Sie an, meist am nächsten Werktag." |

**Die Erkennung:** Wörter auf `-ung`, `-heit`, `-keit`, `-nis`, `-tion`. Mehr als eines pro
Satz ist ein Befund.

### 2 Passiv aktivieren

„Ihre Daten werden verarbeitet" verschweigt, wer handelt. Auf einer Verkaufsseite ist das
immer ein Verlust, in Rechtstexten manchmal nötig.

### 3 Behördendeutsch streichen

```
diesbezüglich · seitens · im Rahmen von · zeitnah · gegebenenfalls
in Bezug auf · nach Rücksprache · vorbehaltlich · im Vorfeld
```

Jedes davon hat eine kürzere Entsprechung. „Zeitnah" heißt entweder „morgen", oder es heißt
nichts.

### 4 Komposita nicht überziehen

Deutsch kann beliebig zusammensetzen, und genau das macht Texte unlesbar.
„Kundenzufriedenheitsbefragungsergebnis" ist grammatisch korrekt und praktisch unbrauchbar.

**Faustregel: maximal zwei Glieder.** Bei drei oder mehr auflösen: „das Ergebnis der
Kundenbefragung".

Das hat auch einen technischen Grund: lange Komposita sprengen schmale Spalten, und
Silbentrennung ist verboten. Ein zu langes Kompositum ist deshalb ein Layoutproblem, nicht
nur ein Stilproblem.

**Durchkopplung beachten**, wo zusammengesetzt wird: „Website-Optimierung" oder
„Websiteoptimierung", nicht „Website Optimierung".

### 5 Anglizismen nur, wenn die Zielgruppe sie benutzt

Nicht die Branche entscheidet, sondern die Zielgruppe. Ein Softwareentwickler sagt
„Deployment". Ein Dachdecker sagt nicht „Roof Performance Audit". Die Frage aus
`../assets/vorlagen/marke-brief.md` Abschnitt 2 („wie er die Sache selbst nennt")
beantwortet das.

### 6 Gendern: eine Entscheidung, konsequent

Wie bei du oder Sie: eine Entscheidung, durch alles durchgezogen, im Markenbrief
festgehalten.

| Variante | Vorteil | Nachteil |
|---|---|---|
| Neutrale Formulierung („das Team", „Fachkräfte", „wer sich bewirbt") | funktioniert in jedem Screenreader, niemand stößt sich daran | nicht immer möglich |
| Doppelform („Mitarbeiterinnen und Mitarbeiter") | eindeutig, korrekt | lang, in Headlines schwer |
| Sonderzeichen (`:`, `*`, `_`) | kurz | Screenreader lesen es je nach Programm unterschiedlich vor |

**Empfehlung: neutrale Formulierung zuerst versuchen.** Sie löst das Problem ohne
Nebenwirkung und liest sich meist besser. Wo sie nicht geht, die Doppelform.

**In Stellenanzeigen ist es keine Stilfrage, sondern Recht.** Eine nicht geschlechtsneutrale
Bezeichnung ohne „(m/w/d)" begründet eine Vermutung nach dem AGG, siehe
`19-recruiting-funnel.md`.

## Verständlichkeit messen, nicht schätzen

Zwei Maße, die für deutsche Texte etwas aussagen:

| Maß | Zielwert | Warum |
|---|---|---|
| **Satzlänge im Schnitt** | unter 15 Wörtern | über 20 sinkt das Verständnis messbar |
| **Anteil Sätze über 25 Wörter** | unter 10 % | ein einzelner langer Satz ist Rhythmus, viele sind eine Wand |

**Die schnellste Prüfung ist das Vorlesen.** Wo man Luft holen muss, gehört ein Punkt. Wo man
stolpert, steht ein Nominalstil oder ein Kompositum.

**Die Zielgruppe entscheidet über das Niveau, nicht der Durchschnitt.** Ein Fachtext für
Ingenieure darf Fachbegriffe benutzen. Er darf sie nur nicht in Schachtelsätze verpacken.

## Die Copy-Überarbeitung in drei Durchgängen

Der erste Entwurf ist nie die Copy. Der Ablauf, der funktioniert:

1. **Inhalt.** Steht alles da, was der Bogen braucht? Fehlt Schritt 2 oder 5? Ist jeder
   Beweis belegt oder als `[[FEHLT]]` markiert?
2. **Kürzen.** Jeden Satz einmal ansehen: Trägt er etwas, das kein anderer trägt?
   Erfahrungswert ist ein Drittel weniger Text ohne Informationsverlust. Nominalstil und
   Behördendeutsch fallen in diesem Durchgang.
3. **Klang.** Laut vorlesen. Satzlängen variieren, Gedankenstriche entfernen, Anrede prüfen,
   Primär-CTA-Text überall gleich.

**Erst danach ins Layout.** Copy, die im Layout entsteht, passt sich dem Platz an statt der
Aussage, und dann steht dort ein Satz, weil er in zwei Zeilen passt.

## Sieben Prüfungen für Texte, die schon stehen

Die drei Durchgänge oben bauen einen Text. Diese sieben prüfen einen, der schon da ist, und
zwar nur **eigene** Entwürfe. Gelieferte Kundentexte werden nicht umgeschrieben, nur
bewertet (`../../agentur-website-builder/references/copy-im-kundenprojekt.md`). Die Reihenfolge
gilt, weil frühe Prüfungen die späteren überflüssig machen: ein Satz, der unklar ist, braucht
keinen Beleg, bevor er klar ist. Nach jeder Prüfung zurück zu den vorigen, ob die Änderung dort
etwas zerstört hat.

| # | Prüfung | Frage | Typischer Fund |
|---|---|---|---|
| 1 | Klarheit | Versteht ein Fremder den Satz beim ersten Lesen? | Pronomen ohne Bezug, Fachwort ohne Erklärung |
| 2 | Stimme | Klingt die Seite überall wie dieselbe Person? | Sie in der Hero, du im Formular, Amtston im Footer |
| 3 | Und was? | Warum soll mich das interessieren? | Eigenschaft ohne Nutzen: „mit 12 Mitarbeitern", was bedeutet das für mich? |
| 4 | Beleg | Woher wissen wir das? | „Marktführer", „zufriedene Kunden" ohne Zahl, Name oder Quelle |
| 5 | Konkretheit | Welche Zahl, welcher Ort, welche Frist? | „spart Zeit" statt „spart vier Stunden pro Woche" |
| 6 | Gefühl | Sieht der Besucher seine Lage vorher? | Nutzen ohne die Lage, aus der er kommt |
| 7 | Risiko | Was hält ihn kurz vor dem Klick noch zurück? | Kein Hinweis neben dem Button, ob es etwas kostet oder bindet |

Zwei der sieben haben eine Grenze, die vorher hier steht und nicht danach:

- **Prüfung 6 (Gefühl)** heißt: die Ausgangslage genau beschreiben, nicht Druck aufbauen.
  Dringlichkeit, Verknappung und Angst als Werkzeug sind unter „Die Grenze zur Irreführung"
  ausgeschlossen. Ein Satz, der nur wirkt, weil er etwas Erfundenes behauptet, besteht diese
  Prüfung nicht, auch wenn er stark klingt.
- **Prüfung 7 (Risiko)** nennt nur, was **stimmt**: „Kostenlos und unverbindlich" steht nur dort,
  wo es wirklich so ist, eine Garantie nur, wenn der Kunde sie gibt. Eine ausgedachte
  Geld-zurück-Zusage ist ein Verstoß, kein Risikoabbau. Siehe „Nicht erfinden".

Wie ein Text Autorität bekommt (Weichmacher streichen, Befund vor Gefühl, Rahmen vor dem Einwand,
Fragen als Führung, Antworten in der FAQ), steht in `35-autoritaet-im-text.md`; das Satzmuster
„Weichmacher“ prüft `scripts/deslop-check.mjs`.

Wie ein Text eine Geschichte trägt (Erwartung im ersten Satz, die Lage aufbauen, Wortbilder mit Augen-zu-Probe, Struktur nach
Zielgefühl, ein Job je Zeile, der Gegner in vier Schritten, Zuckerguss, Anfang und Schluss spiegeln), steht in
`49-geschichte-im-text.md`.

Wie die Hürde der Handlung Länge und Sektionsfolge bestimmt, wie ein Text von Satz zu Satz führt
(offene Schleifen, die vor dem Angebot schließen) und wo ein Satz zum Stakkato zerfällt, steht in
`45-huerde-laenge-und-leserfuehrung.md`; das Satzmuster „Stakkato" prüft `scripts/deslop-check.mjs`.

Welche Auslöser an welcher Stelle der Seite tragen (Zielgruppe ohne Vorwurf, Wirkprinzip,
realistische Behauptung, ruhige Einwandzeile, drei echte Optionen, ehrliche Einschränkung), steht in
`34-ueberzeugungsausloeser.md`. Zwei weitere Satzmuster daraus, „Vorwurf an den Leser“ und
„Absolutes Versprechen“, prüft `scripts/deslop-check.mjs` zusätzlich zu den folgenden.

### Vier Satzmuster, an denen man KI-Text erkennt

Sie entstehen, weil ein Modell einen Satz kontrastreich und rund wirken lassen will, und sie
stehen in fast jedem maschinell geschriebenen Entwurf. `scripts/deslop-check.mjs` findet sie
im Kriterium „Floskeln".

| Muster | Beispiel | Besser |
|---|---|---|
| Kontrastfigur | „Wir bauen nicht irgendeine Seite, sondern Ihre." | „Wir bauen Ihre Seite." Nur das Zweite sagen |
| Verneinungsreihe | „Kein Aufwand. Keine Wartezeit. Keine Kosten." | Sagen, was passiert: „Das Angebot kommt am selben Tag." |
| Selbstbeantwortete Frage | „Das Ergebnis? Drei Tage schneller." | „Drei Tage schneller." Die Frage weglassen |
| Nachgeschobenes Anhängsel | „Alles aus einer Hand: Planung, Umsetzung, Betreuung, und vieles mehr." | Beim Wesentlichen aufhören |

Weitere Muster (Bedeutungsaufblähung, Tiefsinn-Floskel, inszenierter Anlauf, Chatbot-Rest, Deutungsanhang, wiederholter Satzanfang, Selbstattest, Seitenerzählung) und der
Ablauf beim Überarbeiten eines Modelltextes stehen in `51-text-entmaschinisieren.md`.

**Eine Umformulierung mit Synonymen ersetzt nur ein Muster durch das nächste.** Wer „nicht X,
sondern Y" in „statt X: Y" umbaut, hat dasselbe getan. Der Weg ist, aus den zugrunde liegenden
Tatsachen neu zu schreiben: was passiert, für wen, in welcher Zeit.

Quelle der sieben Prüfungen und der Muster: `copywriting` und `copy-editing` aus
[coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (MIT),
auf Deutsch übertragen und an die Regeln gegen Druckmittel und erfundene Belege gebunden.

## Struktur langer Texte

- **Zwischenüberschriften alle 2–4 Absätze**, die für sich gelesen die Geschichte erzählen.
- **Absätze mit maximal 3–4 Sätzen.** Auf dem Handy wirkt ein fünfzeiliger Absatz wie eine
  Wand.
- **Listen für Aufzählungen**, Fließtext für Zusammenhänge. Eine Liste aus Halbsätzen, die
  eigentlich ein Argument ist, verliert das Argument.
- **Fett für Begriffe, nicht für Betonung.** Wenn alles wichtig ist, ist nichts wichtig.
- **Zahlen konkret:** „34 % mehr Anfragen im Schnitt über 350 Projekte" statt „deutlich mehr
  Anfragen". Und nur, wenn die Zahl belegbar ist.

## Duzen oder siezen

Eine Entscheidung, konsequent durchgezogen, inklusive Formularhinweisen,
Fehlermeldungen, Bestätigungsmails und Rechtstexten, soweit dort möglich. Der häufigste
Bruch entsteht in Systemtexten, die jemand anders geschrieben hat.

Faustregel: B2B-Handwerk und -Dienstleistung in Deutschland eher „Sie", junge
Endkundenmarken und DTC eher „du". Im Zweifel beim Kunden erfragen, nicht raten.

## Nicht erfinden

Kein Zitat ohne Quelle, keine Bewertung ohne Beleg, keine Zahl ohne Rechenweg, keine
Referenz ohne Freigabe. Fehlt etwas, steht `[[FEHLT: …]]` im Text und der Punkt in der Liste
offener Punkte. Eine erfundene Kundenstimme ist nach § 5 UWG angreifbar, und sie fliegt
spätestens auf, wenn jemand den Namen sucht.

Für Texte, die als Vorschlag entstehen und noch abgestimmt werden müssen, hilft eine
sichtbare Entwicklungsmarkierung im CSS, die nie in Produktion erscheint:

```css
[data-copy-vorschlag] { outline: 2px dashed var(--farbe-fehler); }
[data-copy-vorschlag]::before { content: 'Copy Vorschlag, mit Kunde abstimmen'; /* … */ }
```
