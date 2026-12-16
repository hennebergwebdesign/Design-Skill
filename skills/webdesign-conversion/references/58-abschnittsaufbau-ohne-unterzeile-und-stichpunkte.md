# Abschnittsaufbau: Unterzeilen, Stichpunkte und Icons

Dieses Kapitel gilt für jede Sektion, die ein Entwurf baut. Es beantwortet eine Beobachtung aus der Praxis: Entwürfe aus diesem Skill bekommen über fast jeder Überschrift eine Unterzeile, erklären in Stichpunktlisten und setzen vor jede Karte ein Icon. Jede Sektion folgt dann demselben Schema (Überschrift, Unterzeile, drei Punkte), und die Seite liest sich wie aus einem Baukasten. Grund für das Kapitel: Das Schema ist die Voreinstellung des Modells, nicht eine Entscheidung für den Besucher. Die vier Referenzseiten, die der Inhaber genannt hat, lösen dieselben Aufgaben mit Formen, die zum Inhalt passen.

## Inhalt

- 1\. Befund aus den vier Referenzen
- 2\. Unterzeile: wann ja, wann nein
- 3\. Stichpunkte: erst die Form des Inhalts fragen
- 4\. Icons: Funktion statt Schmuck
- 5\. Die Sektionsform wechselt
- 6\. Zählprobe vor der Abgabe
- Verwandte Kapitel

## 1. Befund aus den vier Referenzen

Gemessen am gerenderten DOM bei 1440 Pixel (Playwright, 08.12.2026), Startseiten von `maro-gt.de`, `lu-optimal.de`, `meinhold-consulting.de`, `tradac.de`. Das Zählen ist eine grobe Heuristik: Die Seiten sind mit Seitenbaukästen gebaut, vieles, was wie eine Liste aussieht (Haken Zeilen), ist kein `li`. Der Wert für Listen ist deshalb eine Untergrenze. Die Vorlagen t128 bis t131 halten die Beobachtungen im Einzelnen fest.

| Messwert | maro-gt | lu-optimal | meinhold | tradac |
|---|---|---|---|---|
| sichtbare H2 | 8 | 9 | 10 | 23 |
| Absatz mit 3 bis 22 Wörtern direkt nach einer H2 (schließt normale kurze Absätze ein) | 1 | 2 | 4 | 2 |
| Listen mit sichtbaren Punkten außerhalb von Kopf und Fuß | 1 | 3 | 1 | 15 |
| Listenpunkte dort | 2 | 4 | 3 | 23 |
| Kicker oder Überzeilen in Versalien | 0 | 0 | 0 | 0 |

Was daraus folgt und was nicht: **Beobachtet** ist, dass auf eine Überschrift meist sofort der Inhalt folgt (Karten, Zitat, Bild, Vergleich) und dass es keine Überzeilen gibt. **Nicht gemessen** ist, ob das die Conversion hebt. Die Zahlen belegen den Aufbau dieser vier Seiten, nicht eine Wirkung.

Wo die Referenzen Aufzählendes zeigen, steht es in Formen, die etwas mehr sagen als die Liste:

| Inhalt | Form in der Referenz | Vorlage |
|---|---|---|
| Wir gegen andere Anbieter | zwei Weißkarten auf Dunkel, links Kreuze, rechts Haken, je drei Punkte | t128 |
| Vorteile für zwei Seiten (Arbeitgeber und Mitarbeitende) | zwei Karten mit je drei Haken | t130 |
| Erklärungen zu einem Thema | Bento: drei Erklärkarten, eine hohe Akzentkarte, zwei Hinweisboxen | t129 |
| Reihenfolge | Schrittfolge mit durchgehender Linie, Titel als Verb, bei t128 und t130 im Zickzack | t128, t129, t130 |
| Stufen einer Ausbildung | vier ansteigende Karten mit verbindender Linie | t131 |
| Einwand | links die Frage, die beim Scrollen stehen bleibt, rechts drei entkräftende Karten | t131 |
| Belege | Stimmen als Band direkt nach dem Held, Zitat als Überschrift | t129, t130, t131 |
| Online gegen Präsenz | zwei gleich große Karten nebeneinander | t131 |

## 2. Unterzeile: wann ja, wann nein

| Regel | Maß |
|---|---|
| Voreinstellung | keine Unterzeile. Die Überschrift sagt, was der Besucher bekommt (`57-erstentwurf-kern.md`, Regel 13), danach beginnt der Inhalt |
| Wann eine Unterzeile bleibt | wenn sie einen Satz sagt, den die Überschrift nicht tragen kann: Bedingung, Preis gegen Nutzen, Zielgruppe, Ort. Beispiel Held in t130: ein Satz stellt den Betrag dem Nutzen gegenüber |
| Länge | ein Satz, bis 20 Wörter, kein Doppelpunkt mit Aufzählung |
| Häufigkeit | höchstens jede dritte Sektion, der Held darf eine haben. Wer mehr braucht, hat die Überschrift zu schwach geschrieben |
| Nie | die Unterzeile wiederholt die Überschrift mit anderen Worten, kündigt an, was gleich folgt („Hier erfahren Sie …"), oder fasst die drei Punkte darunter zusammen |

Prüffrage: Streiche die Unterzeile. Fehlt dem Besucher danach eine Information, bleibt sie. Fehlt keine, war sie Füllung.

## 3. Stichpunkte: erst die Form des Inhalts fragen

Eine Liste ist nur die richtige Form, wenn die Punkte gleichwertig, kurz und ohne Reihenfolge sind. Alles andere hat eine bessere Form.

| Die Punkte sind … | Form | Warum |
|---|---|---|
| zwei Seiten, die verglichen werden | zwei Karten, Haken gegen Kreuz | der Vergleich ist die Aussage, eine Liste versteckt ihn |
| eine Reihenfolge | Schrittfolge, Titel als Verb, eine Linie dazwischen | die Linie zeigt den Fortschritt, die Nummer allein tut es nicht (`26-geschmack-und-ki-tells.md`, Abschnitt 6) |
| Merkmale mit unterschiedlichem Gewicht | Bento mit einer hohen Karte, die das Wichtigste trägt | gleich große Karten sagen: alles ist gleich wichtig |
| Einwände | Frage links, Antworten als Karten rechts, oder FAQ | der Einwand ist der Anlass, nicht der Punkt |
| Belege | Zahl mit Beleg, Stimme mit Name und Rolle | eine behauptete Eigenschaft ohne Beleg ist Werbesprech |
| Stufen oder Pakete | ansteigende Karten | die Steigung zeigt, wie sie aufeinander aufbauen |
| wirklich gleichwertig und kurz (bis fünf Punkte, je bis sieben Wörter) | Liste mit Haken ohne Kreis | hier ist die Liste richtig |

Zusätzlich: höchstens eine reine Stichpunktliste je Seite im Fließbereich. Wer mehrere hat, hat Inhalte ungeprüft in die Voreinstellung gepresst. Listenpunkte sind Aussagen mit Subjekt und Verb, keine Etiketten („Schnell, sicher, zuverlässig" ist keine Aussage).

## 4. Icons: Funktion statt Schmuck

| Regel | Maß |
|---|---|
| Ein Icon trägt Information | Haken oder Kreuz im Vergleich, Gewerk oder Lernform als Unterscheidung (t129, t131), Pfeil als Handlung. Ein Icon, das nur „etwas Grafisches" vor die Überschrift stellt, entfällt |
| Nicht vor jeder Karte | drei Karten mit drei Icons in gleicher Größe sind der Baukasten Tell. Ein Icon je Karte nur, wenn die Icons die Karten unterscheiden müssen |
| Keine Rahmen um Icons | kein Kreis, keine Kachel, kein Verlauf dahinter. Haken ohne Kreis (t129), keine Symbole in runden Feldern (t131). Siehe Katalog in `26-geschmack-und-ki-tells.md` („Kreis Icon mit Haarlinie") |
| Eigenes Set | alle Icons einer Seite aus einem Raster mit einer Strichstärke (`17-icons-eigenes-system.md`). Gemischte Stile sind sichtbarer als ein fehlendes Icon |
| Ersatz für Icons | Zahl, Wort, Zeichnung des Gegenstands (Rohrpfad in t128, Treppe in t131) oder das Foto selbst |

Die Referenzen zeigen kleine Symbole in großer Zahl (14 bis 68 je Seite, grob gezählt, schließt Bedienelemente wie Pfeile ein). Das ist kein Vorbild: Die Vorlagen nehmen davon nur die, die etwas unterscheiden.

## 5. Die Sektionsform wechselt

Zwei Sektionen mit derselben Form hintereinander sind einmal zu viel, drei sind das Schema. Die Folge der Formen in t129: Stimmenband, Karten um ein Zeichen, Bento, Schrittlinie, Bildtafel, Team mit einer großen und zwei kleinen Karten, dunkle Fläche mit Karte. Das gleiche gilt für t128 (Rahmentafeln, Vergleich, Zickzack, Kerben) und t131 (Gegenargument, Stufen, Zitatspur, Zweiteilung).

Auswahl nach Aufgabe: die Aufgabe der Sektion in einem Satz nennen (zeigt Beleg, räumt Einwand aus, führt zur Entscheidung, erklärt Ablauf), dann die Form aus Abschnitt 3 wählen, dann prüfen, dass die Form nicht die der Nachbarsektion ist. Reihenfolge und Dichte: `43-hierarchie-raster-komposition.md`.

## 6. Zählprobe vor der Abgabe

1. Wie viele Sektionen haben Überschrift, Unterzeile und eine Liste mit drei Punkten? Soll: höchstens eine.
2. Wie viele Sektionen haben eine Unterzeile? Soll: höchstens jede dritte.
3. Wie viele reine Stichpunktlisten? Soll: höchstens eine.
4. Wie viele Icons stehen in gleicher Größe nebeneinander vor Kartentiteln? Soll: keine Reihe, außer die Icons unterscheiden die Karten.
5. Folgen zwei Sektionen mit derselben Form aufeinander? Soll: nein.

**Geprüft:** Frage 2 (Unterzeile je Sektion) misst `scripts/pruefe-geschmack.mjs` als Regel `unterzeile-quote` am gerenderten HTML und meldet einen Fehler (nur Absätze bis 25 Wörter direkt nach h2 oder h3, ab vier Sektionen). Die Fragen 1 und 3 bis 5 (Liste, Icons, gleiche Form) sind weiter Handprobe, ein Skript dafür fehlt (`docs/OFFENE-PUNKTE.md`). Der Satz „keine Zierzeichen vor Überschriften“ ist harte Grenze und wird von `pruefe-striche.mjs` geprüft.

## Verwandte Kapitel

- `26-geschmack-und-ki-tells.md`: Katalog der Tells (Kreis Icon, Kicker, drei gleiche Karten), Inhaltsdichte
- `57-erstentwurf-kern.md`: Gate vor dem Schreiben, Regeln 2 bis 4 und 13
- `17-icons-eigenes-system.md`: Raster und Strichstärke
- `43-hierarchie-raster-komposition.md`: Hierarchie und Wechsel der Anteile
- `12-copywriting.md`: Überschriften, die etwas sagen
- Vorlagen `t128` bis `t131` in `assets/vorlagen/bibliothek/`, Baukasten Index `ABSCHNITTE.md`
