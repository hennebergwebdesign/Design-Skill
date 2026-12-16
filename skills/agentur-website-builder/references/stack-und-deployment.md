# Stack und Deployment

Die Dateistruktur, das Basislayout, die Astro-Konfiguration und die wiederkehrenden
Fallstricke stehen in `../../webdesign-conversion/references/14-projektstruktur-astro.md`.
Dieses Kapitel ergänzt, was im Agenturprojekt festgeschrieben ist: Version, Runtime,
Hostingweg, Cloudflare Bindings, Umgebungsvariablen, Git und Performancebudget.

Stand 03.12.2026: Astro 7 mit `@astrojs/cloudflare` 14. Belegt in den Agenturrepos
`kunde_backoffice_muster` (Worker) und `lumexx` (Pages ohne Adapter).

## Inhalt

- Standardstack ohne Rückfrage
- Worker oder Pages
- Neues Projekt anlegen
- Runtime
- Astro Konfiguration
- Variablen in Serverrouten
- Build und Deployment als Worker
- Build und Deployment als Pages
- Astro 7 Fallstricke
- Umgebungsvariablen
- Git
- Performance Budget

## Standardstack ohne Rückfrage

Astro in der aktuellen Hauptversion (derzeit 7) auf Cloudflare ist der Standard für jedes
neue Agenturprojekt, siehe die Tabelle „Feste Agenturvorgaben" in `../SKILL.md`. Das ist
keine Wahl im Einzelfall, sondern eine bereits getroffene Entscheidung der Agentur: nicht
fragen, ob Next.js, ein anderes Framework oder ein anderer Hoster gewünscht ist. Nur zwei
Fälle weichen davon ab, und beide ergeben sich aus dem bestehenden Repository, nie aus einer
Rückfrage:

* Es liegt bereits eine `astro.config.*` vor: bestehende Struktur übernehmen, nicht neu
  aufsetzen. Eine ältere Hauptversion wird nur auf Auftrag gehoben, siehe „Astro 7
  Fallstricke".
* Der Kunde bringt einen bestehenden React- oder Next-Stack mit, siehe SKILL.md.

Braucht der Kunde ein Backoffice zur Selbstpflege, wird nicht neu aufgesetzt, sondern das
Muster kopiert, siehe `backoffice-kundenpflege.md`.

## Worker oder Pages

Beides ist Agenturstandard. Die Wahl ergibt sich aus dem Projekt, nicht aus Gewohnheit.

| Fall | Weg | Grund |
| --- | --- | --- |
| Serverrouten über Astro (Formular, Bewertungen, Dashboard, Backoffice, Stripe) | **Worker mit statischen Assets**, Adapter 14, Workers Builds | Der Cloudflare Adapter baut ab Version 14 nur noch für Workers. Die Vorlagen in `../assets/` setzen diesen Weg voraus |
| Rein statische Seite, Serverlogik höchstens als kleine Funktionen | **Pages ohne Adapter**, Logik in `functions/` als Pages Functions | Kein Adapter, kein Worker Bundle, einfache Einrichtung |
| Kunde oder Nutzer wünscht ausdrücklich Pages | Pages ohne Adapter | Wunsch geht vor, Grund in die `CLAUDE.md` |
| Bestehendes Pages Projekt mit Adapter 12 oder älter | bleibt Pages, bis ein Upgrade beauftragt ist | Ein Hauptversionssprung wechselt den Hostingweg mit |

Ohne andere Angabe gilt für neue Projekte der Worker, weil Formular und Bewertungsabruf in
jedem Projekt stehen und die Vorlagen darauf zugeschnitten sind. Die Wahl steht mit Grund
im Abschnitt „Deployment und Bindings" der Projekt-`CLAUDE.md`.

## Neues Projekt anlegen

Im leeren oder fast leeren Repository, mit pnpm:

```bash
pnpm create astro@latest . -- --template minimal --typescript strict --no-install --no-git
pnpm add @astrojs/cloudflare @astrojs/sitemap    # Pages ohne Adapter: nur @astrojs/sitemap
pnpm add -D wrangler typescript@6
```

`typescript@6`, weil `astro check` die API von TypeScript 7 noch nicht kennt (Stand
03.12.2026, in beiden Agenturrepos so gelöst).

Bestehende Ordner wie `.git`, `.claude/` oder eine bereits vorhandene `CLAUDE.md` bleiben
unangetastet, `--no-install --no-git` verhindert, dass das Gerüst sie überschreibt oder ein
zweites Git-Repository anlegt. Direkt danach:

1. `astro.config.mjs` nach dem Muster in „Astro Konfiguration" unten anlegen.
2. Wrangler Dateien nach „Build und Deployment als Worker" oder „als Pages" anlegen.
3. `.nvmrc` mit `24` und `packageManager`/`engines` in der `package.json` setzen, siehe
   „Runtime".
4. `.env.example` und `.dev.vars` nach „Umgebungsvariablen" anlegen.
5. Mit der Dateistruktur aus
   `../../webdesign-conversion/references/14-projektstruktur-astro.md` weiterarbeiten.

## Runtime

Neue Projekte: Node 24 LTS und pnpm. Festschreiben in `.nvmrc`, in `engines` und in
`packageManager`:

```json
{
  "packageManager": "pnpm@10.0.0",
  "engines": { "node": ">=22 <25" }
}
```

Astro 7 verlangt mindestens Node 22, deshalb beginnt `engines` bei 22, wie im Backoffice
Muster, das in der Cloudflare Bauumgebung mit Node 22 baut. In Cloudflare immer
`NODE_VERSION` setzen, lokal, CI und Cloudflare auf derselben Hauptversion halten.

Bestehende Projekte folgen ihrer vorhandenen Lockdatei. Läuft dort npm mit
`package-lock.json`, bleibt es bei npm. Niemals zwei Lockdateien nebeneinander erzeugen, das
bricht den Cloudflare Build ohne verständliche Fehlermeldung.

## Astro Konfiguration

Standard ist ein statischer Build mit einzelnen Serverrouten für Formular, Bewertungen und
Dashboard. Mit Adapter (Worker):

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? 'https://vorschau.example',
  output: 'static',
  trailingSlash: 'always',
  adapter: cloudflare({ imageService: 'compile', configPath: 'wrangler.astro.toml' }),
  integrations: [
    sitemap({
      xslURL: '/sitemap.xsl',
      filter: (s) => !s.includes('/datenschutz') && !s.includes('/dashboard') && !s.includes('/admin'),
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  build: { inlineStylesheets: 'auto' },
});
```

Pages ohne Adapter: dieselbe Datei ohne `adapter` und ohne Import des Adapters.

Die Domain kommt aus einer Variablen, nie aus einem hart kodierten String. Sie steuert
canonical, Open Graph, Sitemap und `robots.txt` gleichzeitig. Beim Worker ist
`PUBLIC_SITE_URL` eine **Build Variable**, als Laufzeitvariable eingetragen wirkt sie nicht.

Seiten, die serverseitig laufen müssen, bekommen `export const prerender = false`. Das gilt
für die Formularroute, den Bewertungsabruf, das Dashboard und das Backoffice, nicht für den
Rest. Seiten mit `noindex` gehören nicht in die Sitemap, sonst widersprechen sich Sitemap
und Seitenkopf.

`trailingSlash: 'always'` heißt auch: das Formular sendet an `/api/kontakt/` mit
Schrägstrich. Ohne ihn antwortet Astro mit 308, und der POST geht verloren.

## Variablen in Serverrouten

Seit Astro 6 gibt es `Astro.locals.runtime` nicht mehr. Serverrouten lesen Secrets und
Bindings über das Worker Modul:

```ts
import { env } from 'cloudflare:workers';
```

Typen dafür in `src/env.d.ts` (`declare module 'cloudflare:workers'`). Lokal liefert der
Dev Server dieselben Werte aus `.dev.vars`, weil er seit Astro 6 in workerd läuft.

Nie `{ ...import.meta.env }` in einer Serverroute verteilen. Astro schreibt das Objekt beim
Build fest ins Worker Bundle, samt aller Werte einer lokalen `.env` und der
Prozessumgebung, auch hinter `if (import.meta.env.DEV)`. Im Backoffice Muster stand so ein
`GITHUB_TOKEN` der Bauumgebung im Worker Code. Daher auch: nie mit gefüllter `.env` von Hand
deployen, der Weg ist der Push.

In Pages Functions (ohne Adapter) kommen die Variablen über `context.env` der Funktion.

## Build und Deployment als Worker

Cloudflare Worker mit Git Anbindung (Workers Builds). Einstellungen unter Settings, Build:

| Feld | Wert |
| --- | --- |
| Build command | leer lassen (der `[build]` Block in `wrangler.toml` baut) |
| Deploy command | `npx wrangler deploy` |
| Root directory | leer |
| Build Variablen | `NODE_VERSION`, `PUBLIC_SITE_URL`, `PUBLIC_TURNSTILE_SITE_KEY` |

Zwei Wrangler Dateien mit getrennten Aufgaben, nie zusammenlegen:

* `wrangler.toml` ist die Deploy Konfiguration mit `main`, `[assets]`, `no_bundle` und
  `[build]`.
* `wrangler.astro.toml` liest nur der Astro Build über `configPath`. Hier dürfen `main` und
  `[assets]` nicht stehen: das Cloudflare Vite Plugin prüft `main` vor dem Build und bricht
  ab, weil `dist` dann noch fehlt.

```toml
# wrangler.toml (Deploy)
name = "kundenprojekt"            # exakt der Workername im Dashboard
compatibility_date = "2026-08-01"
compatibility_flags = ["nodejs_compat"]
main = "dist/server/entry.mjs"
no_bundle = true
keep_vars = true
rules = [{ type = "ESModule", globs = ["**/*.mjs", "**/*.js"] }]

[build]
command = "pnpm build"

[assets]
directory = "dist/client"
binding = "ASSETS"

[[kv_namespaces]]
binding = "REVIEWS_CACHE"         # Bewertungsabruf, in jedem Projekt
[[kv_namespaces]]
binding = "RATE_LIMIT"            # Formular, in jedem Projekt mit Formular
[[kv_namespaces]]
binding = "SESSION"               # verlangt der Adapter für Astro Sessions

# nur bei bestätigtem Leadsystem
# [[d1_databases]]
# binding = "DB"
# database_name = "kundenprojekt-leads"
```

`wrangler.astro.toml` trägt dieselben Werte für `name`, `compatibility_date`, Flags und
`keep_vars` sowie die Bindings der Serverrouten (`REVIEWS_CACHE`, `RATE_LIMIT`), aber ohne
`main`, `[assets]`, `no_bundle`, `rules` und `[build]`. Vorbild sind beide Dateien im Repo
`Thatsitmarketing/kunde_backoffice_muster`.

Pflichtpunkte mit Grund:

* Kein `pages_build_output_dir`. Sonst verweigert Wrangler das reservierte `ASSETS` Binding.
* `keep_vars = true` in beiden Dateien. Ohne die Zeile ersetzt jeder Deploy die im Dashboard
  gepflegten Variablen durch die leere `[vars]` Liste (Secrets bleiben).
* KV Bindings ohne `id`: Wrangler legt den Namespace beim ersten Deploy selbst an. KV IDs nie
  von einem anderen Kunden übernehmen, keine erfundenen IDs eintragen.
* `name` muss exakt dem Worker im Dashboard entsprechen. Sonst bricht Workers Builds ab, und
  ein Deploy von Hand legt einen zweiten Worker an.
* `public/_headers` gilt nur für statische Dateien. Antworten, die der Worker erzeugt
  (`/api/*`, Backoffice), bekommen ihre Sicherheitsheader aus `src/middleware.ts`.

Vor dem ersten Push mit `npx wrangler deploy --dry-run` prüfen: Module, Assets und Bindings
müssen erscheinen.

## Build und Deployment als Pages

| Einstellung | Wert |
| --- | --- |
| Buildbefehl | `pnpm build` oder `npm run build` |
| Ausgabeverzeichnis | `dist` |
| Node Version | über `NODE_VERSION` setzen |

```toml
# wrangler.toml
name = "kundenprojekt"
compatibility_date = "2026-08-01"
pages_build_output_dir = "dist"

[[kv_namespaces]]
binding = "RATE_LIMIT"
id = "wird_in_cloudflare_angelegt"
```

Serverlogik liegt in `functions/api/*.ts` mit `onRequestPost` und liest `context.env`.
Gemeinsamer Code für mehrere Funktionen in `src/server/`, wie in `lumexx`. Lokal prüfen mit
`pnpm build` und `pnpm wrangler pages dev dist` (Port 8788, Secrets in `.dev.vars`). Bleibt
nach einem alten Adapter Build ein Ordner `.wrangler/` liegen, bricht `pages dev` mit einem
Hinweis auf `.wrangler/deploy/config.json` ab, dann den Ordner löschen.

Die Vorlagen in `../assets/` sind Astro Serverrouten. Für Pages wird ihr Ablauf übernommen,
aber als Pages Function geschrieben.

## Astro 7 Fallstricke

| Thema | Was passiert | Umgang |
| --- | --- | --- |
| Markdown | Standard ist Sätteri, remark und rehype sind nicht mehr dabei | Projekte mit remark- oder rehype-Plugins vor dem Upgrade prüfen |
| Leerraum | Zeilenumbrüche zwischen Inline Elementen erzeugen laut Upgradeberichten keinen Leerraum mehr (in Agenturprojekten noch nicht nachgemessen) | nach dem Upgrade Screenshots vergleichen, Abstände bewusst setzen |
| `@astrojs/db` | entfernt | Daten in D1 über das Binding |
| `Astro.locals.runtime` | seit Astro 6 entfernt | `cloudflare:workers`, siehe oben |
| Adapter 14 | baut nur Workers | Pages Projekte bleiben ohne Adapter |
| Adapter 15 (laut Release vom 11.12.2026, **nicht nachgebaut**) | braucht Astro 7.4 oder neuer, Konfiguration soll nur noch in `cloudflare.config.ts` stehen, ein Build mit vorhandener `wrangler.jsonc` oder `wrangler.toml` soll abbrechen | `@astrojs/cloudflare` auf `^14` festhalten. Vor einem Wechsel auf 15 ein Testprojekt bauen und deployen, dann dieses Kapitel und die Vorlagen anpassen |
| `Request.cf` Warnung beim Build | Adapter will Metadaten aus dem Netz holen | ohne Folgen, Build läuft durch |
| PBKDF2 | Workers erlauben höchstens 100000 Runden, lokal fällt das nicht auf | Rundenzahl im Code und im Hashskript gleich halten |
| Unteranfragen | Gratistarif erlaubt 50 je Anfrage | Abrufe bündeln und in KV zwischenspeichern |

Upgrade bestehender Projekte nur auf Auftrag, mit `npx @astrojs/upgrade`, danach Build,
`astro check`, Breakpoint Screenshots und Formularpfade wie in `qa-und-abnahme.md`.

## Umgebungsvariablen

Immer `.env.example` pflegen, mit Namen und Zweck, ohne Werte. Lokale Werte für Serverrouten
stehen in `.dev.vars` (in `.gitignore`), nicht in `.env`.

```
PUBLIC_SITE_URL=             # Build Variable, echte Domain mit https://
MAIL_SERVICE_URL=            # https://mail.thatsit.marketing
MAIL_SERVICE_KEY=            # Secret, API Key des Mandanten im Mail Service
MAIL_TO=                     # interne Empfängeradresse des Kunden
MAIL_FROM=                   # Absender auf der im Mail Service verifizierten Domain
TURNSTILE_SECRET_KEY=        # Secret, serverseitige Prüfung
PUBLIC_TURNSTILE_SITE_KEY=   # Build Variable, Widget im Frontend
GOOGLE_PLACES_API_KEY=       # Secret, Bewertungsabruf, liegt bei der Agentur
PUBLIC_GOOGLE_PLACE_ID=      # Laufzeitvariable, liest nur die Bewertungsroute
PUBLIC_GTM_ID=               # Google Tag Manager, optional
PUBLIC_META_PIXEL_ID=        # nur bei Kampagnenseiten
DASHBOARD_BENUTZER=          # nur bei Leadsystem
DASHBOARD_PASSWORT_HASH=     # nur bei Leadsystem, niemals Klartext
DASHBOARD_SESSION_SECRET=    # nur bei Leadsystem, signiert das Sitzungscookie
```

Die Variablen des Backoffice stehen in `backoffice-kundenpflege.md`.

Alles, was der Browser sehen darf, bekommt das Präfix `PUBLIC_`. Alles ohne dieses Präfix
darf niemals in eine Clientkomponente gelangen. Vor dem Abschluss prüfen:

```bash
grep -rn "PUBLIC_\|API_KEY\|SECRET" src/
grep -rn "sk_\|api_key\|API_KEY\|password\|GITHUB_TOKEN" dist/
```

Der zweite Aufruf ist der wichtigere: er sucht im gebauten Ergebnis, auch im Worker Bundle
unter `dist/server`. Ein Schlüssel, der es bis in `dist/` schafft, ist bereits ausgeliefert.

Zusätzlich gilt: eine fehlende Variable darf die Seite nicht still kaputt machen. Jede
Serverroute prüft ihre Variablen beim Eintritt und antwortet mit einer verständlichen
Fehlermeldung samt alternativem Kontaktweg, statt einen leeren 500er zu liefern. In der
`CLAUDE.md` steht je Variable, was passiert, wenn sie fehlt.

## Git

* Branch ist immer `main`. Keine Featurebranches, kein Pull Request, außer der Nutzer
  verlangt es ausdrücklich.
* Erst committen, wenn der Build lokal durchläuft.
* Commitnachrichten auf Deutsch, knapp und im Imperativ, zum Beispiel
  `Heldenbereich und Leistungssektion ergänzt`.
* Vor jedem Push prüfen, ob `.env`, `.dev.vars` und `.relaunch-inventory/` in der
  `.gitignore` stehen. `.claude/skills/` gehört bewusst ins Repository, wird aber von Suchen
  ausgenommen.
* Push nur, wenn der Nutzer ihn anfordert. Beim Worker löst jeder Push auf `main` über
  Workers Builds einen Deploy aus.

## Performance Budget

Cloudflare ist schnell, das entbindet nicht von Sorgfalt. Die Zielwerte aus
`../../webdesign-conversion/references/03-technik-performance.md` gelten, hier die
Umsetzungsregeln:

* JavaScript im Erstaufruf unter 100 Kilobyte komprimiert, GSAP eingerechnet
* Bilder als AVIF oder WebP über Astros `<Image />`, mit `width` und `height` gegen
  Layoutsprünge. Normale Bilder höchstens 200 Kilobyte, Heldenbilder höchstens 500 Kilobyte
* Heldenbild `loading="eager"` und `fetchpriority="high"`, alles darunter `loading="lazy"`
* Schriften als WOFF2 aus `public/fonts/`, `font-display: swap`, passendes `size-adjust`,
  nur die tatsächlich genutzten Schnitte, nie über ein fremdes CDN
* keine Bibliothek für etwas, das drei Zeilen eigener Code lösen
* Security- und Cache-Header aus `../../webdesign-conversion/assets/vorlagen/_headers`
  übernehmen und an das Projekt anpassen, beim Worker zusätzlich in `src/middleware.ts`
