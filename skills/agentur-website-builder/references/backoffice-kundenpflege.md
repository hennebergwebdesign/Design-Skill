# Backoffice zur Kundenpflege

Will der Kunde Texte, Bilder oder Produkte selbst pflegen, baut die Agentur kein CMS ein und
kein neues Backend, sondern startet aus dem eigenen Muster. Dieses Kapitel sagt, wann das
gilt und wie der Start läuft. Die Mechanik selbst ist im Muster dokumentiert und wird hier
nicht wiederholt, damit es nur eine Quelle gibt.

## Inhalt

- Wann
- Was das Backoffice kann und was nicht
- Start eines Kundenprojekts
- Variablen
- Abgrenzung zu Leadsystem und fremden CMS
- Verwandt

## Wann

| Lage im Intake | Entscheidung |
| --- | --- |
| Kunde will selbst Texte, Bilder, Produkte oder Kategorien ändern | Backoffice aus dem Muster |
| Kunde lässt Änderungen über die Agentur laufen | kein Backoffice, Inhalte als Code oder Content Collections |
| Seite sammelt Anfragen und der Kunde will sie sehen | Leadsystem, siehe `leadsystem-dashboard.md`, unabhängig vom Backoffice |

Die Frage gehört in Phase 2, siehe `intake-und-entscheidungen.md`. Sie entscheidet über den
Hostingweg: das Backoffice läuft als Worker, siehe „Worker oder Pages" in
`stack-und-deployment.md`.

## Was das Backoffice kann und was nicht

Quelle: Repo `Thatsitmarketing/kunde_backoffice_muster`, Herkunft Projekt Sitzplätzchen,
dort live erprobt.

| Pflegbar unter `/admin/` | Bleibt Code |
| --- | --- |
| alle sichtbaren Texte außer Rechtstexten | Layout, Sektionsreihenfolge, Seiten |
| jedes Bild mit Zuschnitt und Alt Text | Farben, Schriften, Abstände, Symbole |
| Produkte und Kategorien im Umfang eines kleinen Katalogs | Impressum, Datenschutz, Mailvorlagen |

Funktionsweise in einem Satz: Inhalte liegen als JSON in `src/content/`, jedes Speichern
ist genau ein Commit über die GitHub API, Workers Builds baut danach, die Änderung ist nach
ein bis zwei Minuten online. Keine Datenbank, kein Objektspeicher, kein CMS Abo. Grund:
Jede Änderung ist im Git Verlauf nachvollziehbar und zurückzudrehen, und es gibt keine
zweite Datenhaltung, die gesichert und gepflegt werden muss.

Zwei Rollen: `agentur` sieht alles, `kunde` alles außer den Suchmaschinenangaben. Das
Backoffice trägt immer die Marke von That's it. Marketing, die Website die des Kunden.

## Start eines Kundenprojekts

1. Neues privates Repository unter `Thatsitmarketing` aus dem Muster erzeugen (Vorlage oder
   Kopie ohne Verlauf). Damit gilt die Ausnahme zu „Repository besteht bereits": der Nutzer
   legt es an oder beauftragt es ausdrücklich.
2. Den Ablauf „Neuer Kunde" in der `CLAUDE.md` des Musters Schritt für Schritt abarbeiten:
   Kennungen, Marke, Struktur, Inhalte, Rechtstexte, Cloudflare, Backoffice Zugang, Prüfung.
3. Jedes neue pflegbare Feld nach „Neues pflegbares Feld anlegen" in
   `docs/content-backend.md` des Musters eintragen, sonst sieht der Kunde es nicht.
4. Phasen 3 bis 6 dieses Skills gelten unverändert für die Website.
5. Vor dem Livegang `node scripts/pruefe-platzhalter.mjs --launch` und auf `/admin/` die
   Verbindungsprüfung: alle Schritte grün.

Der Mailversand im Muster lief zum Stand 03.12.2026 noch über Resend. Beim Start auf den
Mail Service umstellen, siehe `formulare-und-mailversand.md`.

## Variablen

Zusätzlich zu den Variablen aus `stack-und-deployment.md`, alle als Laufzeitvariablen des
Workers, Hashes und Schlüssel als Secret:

| Variable | Zweck |
| --- | --- |
| `GITHUB_TOKEN` | Secret, fine grained nur für das Kundenrepository, Contents Read and write, optional Checks Read only |
| `GITHUB_REPO`, `GITHUB_BRANCH` | Ziel der Commits |
| `ADMIN_EMAIL`, `ADMIN_PASSWORT_HASH` | Zugang der Agentur |
| `KUNDE_EMAIL`, `KUNDE_PASSWORT_HASH` | Zugang des Kunden |
| `ADMIN_SESSION_SECRET` | Secret, signiert das Sitzungscookie |

Hashes mit `node scripts/admin-passwort-hashen.mjs` aus dem Muster erzeugen. Ablaufdatum des
GitHub Tokens im Kalender vermerken, ein abgelaufenes Token meldet der Admin mit 401.

## Abgrenzung zu Leadsystem und fremden CMS

* Leadsystem und Backoffice sind getrennte Bausteine. Das Leadsystem speichert Anfragen in
  D1, das Backoffice ändert Inhalte im Repository.
* EmDash (CMS von Cloudflare auf Astro Basis, Version 1.0 seit September 2026) und Headless
  CMS wie Storyblok kommen nur auf ausdrücklichen Wunsch des Kunden in Frage. Grund: eine
  Datenbank mit Kundeninhalten, die gesichert, gepflegt und abgerechnet werden muss, wo das
  Muster ohne auskommt.

## Verwandt

- `stack-und-deployment.md`: Worker Einrichtung, Wrangler Dateien, Astro 7
- `formulare-und-mailversand.md`: Mailversand
- `leadsystem-dashboard.md`: Anfragen speichern und anzeigen
- `sicherheitspruefung.md`: Prüfung vor dem Livegang
