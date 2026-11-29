# Microsoft Clarity bei Funnelprojekten

Clarity (kostenlos, von Microsoft) zeichnet Klicks, Scrolltiefe und Sitzungen auf und zeigt Heatmaps. Der Agentur Standard: **Bei Funnelprojekten wird Clarity vorgeschlagen und, nach Freigabe des Kunden, eingebaut. Bei allem anderen nicht.**
Grund: Ein Funnel lebt davon, zu sehen, an welchem Schritt Besucher abspringen. Eine normale Unternehmensseite hat diese Frage nicht, dort reichen Search Console und ein cookieloses Analytics (`../../webdesign-conversion/references/13-messung-optimierung.md`), und Clarity wäre eine Consent Diskussion ohne Gegenwert.

## Inhalt

- 1\. Wann Clarity gilt
- 2\. Fragen an den Kunden
- 3\. Einbau mit Einwilligung
- 4\. Maskierung
- 5\. Anbindung an Claude zur Auswertung
- 6\. Abnahme
- 7\. Was der Agent nie tut
- Ungeprüft und offen
- Verwandte Kapitel

## 1. Wann Clarity gilt

| Projekt | Clarity |
|---|---|
| Landingpage mit hoher Hürde der Handlung (Formular mit mehreren Schritten, Quiz, Bewerbung, Terminstrecke, Checkout) | ja, als Vorschlag |
| Recruiting Funnel | nur mit strenger Maskierung oder die Strecke ausgenommen (Abschnitt 4) |
| Anzeigenverkehr auf eine Seite mit klarem Ziel | ja, als Vorschlag |
| Homepage eines Handwerkers, einer Gastronomie, eines lokalen Dienstleisters ohne Strecke | nein, nur auf ausdrücklichen Wunsch |
| Kunde lehnt Aufzeichnung ab | nein, ohne Diskussion |

Im Zweifel fragt der Agent einmal kurz nach (Abschnitt 2) und baut nichts, bevor die Antwort da ist.

## 2. Fragen an den Kunden

| Frage | Warum |
|---|---|
| Gibt es einen Funnel, also eine Strecke mit mehr als einem Schritt bis zum Ziel? | sonst gilt Abschnitt 1, Zeile Homepage |
| Gehört das Clarity Projekt dem Kunden? Wer hat Zugang? | Eigentümer ist der Kunde, ein Projekt im Konto der Agentur ist ein Übergabeproblem |
| Besteht ein Consent Banner mit Kategorie Statistik? | sonst zuerst `consent-und-dienste.md`, Clarity ohne Banner wird nicht gebaut |
| Werden in der Strecke Eingaben mit sensiblen Daten gemacht (Bewerbung, Gesundheit, Finanzen)? | bestimmt die Maskierung (Abschnitt 4) |
| Soll Claude die Aufzeichnungen und Heatmaps auswerten? | dann Abschnitt 5, mit eigenem Token des Kunden |

## 3. Einbau mit Einwilligung

* Kategorie ist **Statistik**. Das Skript hängt am Consent Banner und startet erst nach Zustimmung, nach demselben Muster wie in `assets/consent/consent.ts` (`type="text/plain"` mit `data-consent="statistik"`). Vor der Einwilligung gibt es keinen Aufruf an `clarity.ms`, kein Cookie, nichts im Netzwerk Tab.
* Die Projekt ID kommt als `PUBLIC_CLARITY_ID` aus der Umgebung. Sie ist öffentlich und kein Secret. Fehlt sie, wird nichts geladen und im Bericht steht `[[FEHLT: Clarity Projekt ID]]`.
* Den Ausschnitt aus Clarity (Settings, Setup) nicht aus dem Gedächtnis schreiben, sondern aus der offiziellen Doku des Dienstes übernehmen. Die ID wird eingesetzt, sonst nichts geändert.
* Widerruf: Nimmt der Besucher die Einwilligung zurück, wird das Skript nicht neu geladen und Clarity über die Einwilligungsschnittstelle des Dienstes informiert. Die genaue Funktion steht in der aktuellen Doku von Clarity (Abschnitt „Ungeprüft und offen").
* Datenschutzerklärung: Absatz zu Clarity ergänzen (Anbieter, Zweck, Cookies, Rechtsgrundlage Einwilligung, Speicherdauer, Drittlandtransfer, Widerruf) und im Dienstekatalog führen (`consent-und-dienste.md`). Die Rechtsprüfung bleibt beim Kunden oder seinem Anwalt.

## 4. Maskierung

| Strecke | Maskierung |
|---|---|
| normaler Funnel ohne sensible Eingaben | Standard des Dienstes, Eingabefelder trotzdem maskieren |
| Bewerbung, Gesundheit, Finanzen, Beratung mit persönlichen Angaben | strengste Stufe, oder die Strecke aus der Aufzeichnung ausnehmen |
| Seite mit Zahlungsdaten | Zahlungsfelder nie aufzeichnen, Stripe Elemente liegen ohnehin im iframe |

Grund: Eingaben dürfen nie im Klartext in einer Fremdaufzeichnung landen. Das ist dieselbe Linie wie in `../../webdesign-conversion/references/19-recruiting-funnel.md`. Einzelne Elemente werden über das Attribut des Dienstes maskiert, der genaue Name steht in der aktuellen Doku.

## 5. Anbindung an Claude zur Auswertung

Clarity bietet eine Schnittstelle für Claude an (MCP Server von Microsoft, benötigt einen API Token aus den Clarity Einstellungen). Damit kann Claude Heatmaps, Recordings und Absprungstellen auswerten und sagen, welcher Schritt des Funnels zuerst optimiert werden sollte (Überschrift, FAQ, Formularschritt).

* Der **Token gehört dem Kunden** und wird nie in eine Datei im Repo geschrieben und nie im Chat wiederholt. Er liegt als verschlüsselte Umgebungsvariable beziehungsweise in der lokalen Konfiguration des Nutzers (`.dev.vars`, nicht im Repo).
* Die Einrichtung des MCP Servers ist **Sache des Inhabers** auf seinem Rechner. Der Agent beschreibt die Schritte, legt aber keinen Token an.
* Auswertung ersetzt keine Entscheidung. Ergebnis ist eine Liste mit Beobachtung, vermuteter Ursache und einem Änderungsvorschlag, wie in `aenderungsrunden-und-layoutschutz.md`.

## 6. Abnahme

- [ ] Vor dem Klick auf das Banner: kein Request an `clarity.ms`, kein Cookie von Clarity
- [ ] Nach Zustimmung zu Statistik: Skript lädt, Sitzung erscheint im Dashboard des Kunden
- [ ] Nach Ablehnung oder Widerruf: nichts wird nachgeladen
- [ ] Eingabefelder in einer Aufzeichnung maskiert (eine Testsitzung ansehen)
- [ ] `PUBLIC_CLARITY_ID` in der Umgebung, keine ID und kein Token im Repo
- [ ] Datenschutzerklärung und Dienstekatalog nennen Clarity
- [ ] Projekt gehört dem Kunden, Zugang ist dokumentiert

## 7. Was der Agent nie tut

* **Kein Clarity ohne Banner**, auch nicht „nur zum Testen" auf der Livedomain.
* **Keine Aufzeichnung einer Bewerbungs oder Gesundheitsstrecke ohne strenge Maskierung.**
* **Keine Projekt ID oder Token erfinden.** Fehlt eine Angabe, steht `[[FEHLT: …]]` im Code und im Bericht.
* **Kein Konto anlegen und keinen Token erzeugen.** Das macht der Kunde oder der Inhaber.
* Clarity nicht auf Seiten ohne Funnel einbauen, nur weil es kostenlos ist.

## Ungeprüft und offen

* Der Ablauf ist an keinem Agenturprojekt erprobt, kein Evalfall gelaufen, kein Prüfskript vorhanden.
* Nicht gegen die aktuelle Doku von Clarity geprüft sind: der genaue Einbauausschnitt, die Funktion zur Weitergabe der Einwilligung, die Namen der Maskierungsattribute und Maskierungsstufen, Cookienamen und Speicherdauer, Grenzen der API. Vor dem ersten Einsatz auf `learn.microsoft.com/clarity` abgleichen und hier eintragen.
* Der Hinweis auf die Schnittstelle für Claude stützt sich auf ein TikTok Video (@drmattshiver, 22.11.2026), nicht auf die Herstellerdoku.

## Verwandte Kapitel

`tracking-einbauen.md`, `consent-und-dienste.md`, `../../webdesign-conversion/references/13-messung-optimierung.md`, `../../webdesign-conversion/references/19-recruiting-funnel.md`
