#!/usr/bin/env bash
#
# Installiert die Original-Skills, aus denen dieser Skill destilliert wurde, zusätzlich
# in das aktuelle Projekt. Sinnvoll, wenn die volle Tiefe gebraucht wird:
# die komplette GSAP-Dokumentation, die durchsuchbaren UI/UX-Datensätze oder die
# shadcn-Registry-Anbindung.
#
#   bash scripts/install-quellskills.sh            # installiert nur, was fehlt
#   bash scripts/install-quellskills.sh --update   # holt alle neu
#
# Die Skills bleiben danach im Repository. Damit entfällt die Neuinstallation je Sitzung.
# Suchwerkzeuge werden über .gitattributes und eine Ausschlussdatei von ihnen ferngehalten,
# damit Volltextsuchen nicht in den Datendateien landen.
set -uo pipefail

ZIEL=".claude/skills"
UPDATE=0
[ "${1:-}" = "--update" ] && UPDATE=1

[ "${1:-}" = "--werkzeuge" ] || mkdir -p "$ZIEL"

installiere() {
  local ordner="$1"; local beschreibung="$2"; shift 2
  if [ -d "$ZIEL/$ordner" ] && [ "$UPDATE" -eq 0 ]; then
    echo "-> $beschreibung: bereits vorhanden, übersprungen"
    return 0
  fi
  echo "-> $beschreibung"
  npx --yes skills add "$@" 2>&1 | tail -n 3 || { echo "   fehlgeschlagen: $beschreibung"; return 1; }
}

FEHLER=0

# Schlanke Zusatzauswahl (Version 4.25): nur was eine Lücke füllt, siehe
# agentur-website-builder/references/zusatzskills.md. Aufruf: bash scripts/install-quellskills.sh --zusatz
# Beschreibungen aller installierten Skills stehen in jedem Kontext, deshalb nur diese vier.
if [ "${1:-}" = "--zusatz" ]; then
  installiere better-interface "better-interface (jakubkrehel)" \
    jakubkrehel/skills --skill better-interface --agent claude-code || FEHLER=1
  installiere better-typography "better-typography (jakubkrehel)" \
    jakubkrehel/skills --skill better-typography --agent claude-code || FEHLER=1
  installiere cro "cro (coreyhaines31)" \
    coreyhaines31/marketingskills --skill cro --agent claude-code || FEHLER=1
  installiere popups "popups (coreyhaines31)" \
    coreyhaines31/marketingskills --skill popups --agent claude-code || FEHLER=1
  echo
  echo "Schriftkatalog fontpool ist ein MCP-Server, kein Skill, und lädt Dateien aus dem Netz (api.fontshare.com,"
  echo "api.fontsource.org). Nur mit Zustimmung, im Kundenprojekt: claude mcp add fontpool -- npx -y fontpool"
  echo "Lizenz jeder gewählten Schrift prüfen, Selbsthosting ist Pflicht (Fontshare siehe 40-polierschleife-mit-kritiker.md)."
  echo "Weitere auf Zuruf: references/zusatzskills.md"
  ls -1 "$ZIEL" 2>/dev/null | grep -v '^\.ignore$'
  exit "$FEHLER"
fi

# Globale Werkzeuge (27.11.2026): MCP Server und Grundregeln, gelten in jedem Projekt (--scope user).
# Aufruf: bash scripts/install-quellskills.sh --werkzeuge   Beschreibung und Grenzen: references/zusatzskills.md
# Die Befehle stammen aus den READMEs der Werkzeuge und sind nicht gelaufen. Agent Reach wird nie installiert.
if [ "${1:-}" = "--werkzeuge" ]; then
  command -v claude >/dev/null 2>&1 || { echo "claude (Claude Code CLI) nicht gefunden, Abbruch."; exit 1; }
  command -v npx >/dev/null 2>&1 || { echo "npx (Node) nicht gefunden, Abbruch."; exit 1; }
  echo "Registriert MCP Server global für alle Projekte (Scope user). Jeder Server legt seine Tool Beschreibungen"
  echo "in jeden Kontext. Fremder Code läuft über npx beim Start. Schlüssel landen im Klartext in ~/.claude.json."
  printf "Fortfahren? [j/N] "
  read -r ANTWORT
  [ "$ANTWORT" = "j" ] || { echo "Abgebrochen, nichts geändert."; exit 0; }

  mcp_hinzu() {
    local name="$1"; shift
    if claude mcp list 2>/dev/null | grep -q "^${name}:"; then
      echo "-> $name: bereits registriert, übersprungen"
    else
      echo "-> $name"
      claude mcp add --scope user "$@" || FEHLER=1
    fi
  }

  mcp_hinzu playwright playwright -- npx @playwright/mcp@latest
  if [ -n "${CONTEXT7_API_KEY:-}" ]; then
    mcp_hinzu context7 context7 -- npx -y @upstash/context7-mcp@latest --api-key "$CONTEXT7_API_KEY"
  else
    mcp_hinzu context7 context7 -- npx -y @upstash/context7-mcp@latest
  fi
  mcp_hinzu lighthouse lighthouse -- npx -y @danielsogl/lighthouse-mcp@latest
  if [ -n "${FIRECRAWL_API_KEY:-}" ]; then
    mcp_hinzu firecrawl -e FIRECRAWL_API_KEY="$FIRECRAWL_API_KEY" firecrawl -- npx -y firecrawl-mcp
  else
    echo "-> firecrawl: übersprungen (FIRECRAWL_API_KEY nicht gesetzt)"
  fi
  if [ -n "${GOOGLE_API_KEY:-}" ]; then
    mcp_hinzu pagespeed-insights -e GOOGLE_API_KEY="$GOOGLE_API_KEY" pagespeed-insights -- npx -y -p pino-pretty -p pagespeed-insights-mcp pagespeed-insights-mcp
  else
    echo "-> pagespeed-insights: übersprungen (GOOGLE_API_KEY nicht gesetzt)"
  fi

  VORLAGE="$(cd "$(dirname "$0")/.." && pwd)/skills/agentur-website-builder/assets/token/CLAUDE-global.md"
  GLOBAL="$HOME/.claude/CLAUDE.md"
  if [ -f "$VORLAGE" ]; then
    if [ -f "$GLOBAL" ] && grep -q "Arbeitsregeln (global, schlank)" "$GLOBAL"; then
      echo "-> globale Grundregeln: stehen schon in $GLOBAL, übersprungen"
    else
      printf "Globale Grundregeln an %s anhängen? [j/N] " "$GLOBAL"
      read -r ANTWORT2
      if [ "$ANTWORT2" = "j" ]; then
        mkdir -p "$HOME/.claude"
        { [ -s "$GLOBAL" ] && printf "\n"; cat "$VORLAGE"; } >> "$GLOBAL"
        echo "   angehängt"
      fi
    fi
  fi
  echo
  echo "Prüfen: claude mcp list   (in der Sitzung: /mcp). Zum Entfernen: claude mcp remove <name> --scope user"
  exit "$FEHLER"
fi

# GSAP: acht Skills (core, timeline, scrolltrigger, react, frameworks, plugins, utils, performance)
installiere gsap-core "gsap-skills (greensock)" \
  https://github.com/greensock/gsap-skills --agent claude-code || FEHLER=1

# UI/UX Pro Max: durchsuchbare Datensätze zu Stilen, Paletten, Schriftpaarungen, UX-Regeln
installiere ui-ux-pro-max "ui-ux-pro-max (nextlevelbuilder)" \
  https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max --agent claude-code || FEHLER=1

# Awesome Design Skills: ein Stil als Ausgangspunkt. Weitere auf Zuruf, zum Beispiel:
#   npx --yes skills add bergside/awesome-design-skills --skill minimal --agent claude-code
installiere impeccable "impeccable (bergside)" \
  bergside/awesome-design-skills --skill impeccable --agent claude-code || FEHLER=1

# Responsive Craft: Eskalationsmodell (intrinsisches CSS -> Container Queries -> Media
# Queries), acht ausgearbeitete Responsive-Szenarien und eine Live-Vorschau, die 375, 768,
# 1024 und 1440 px gleichzeitig in iframes zeigt. Destilliert in 16-responsive-container.md;
# die Vorschau lohnt zusaetzlich.
installiere responsive-craft "responsive-craft (kylezantos)" \
  kylezantos/responsive-craft --agent claude-code || FEHLER=1

# Web Animation Skills: neun Skills. Relevant sind accessible-animation (gestufte
# prefers-reduced-motion-Behandlung) und svg-animation (Strich-Zeichnen, Morphing,
# animierte Icons). gsap-web und 60fps-animation ueberschneiden sich mit 09-motion-gsap.md.
installiere accessible-animation "web-animation-skills (iart-ai)" \
  iart-ai/web-animation-skills --agent claude-code || FEHLER=1

# Web Quality Skills von Addy Osmani: Core Web Vitals mit Feld- UND Labordaten, WCAG 2.2,
# technisches SEO, optional live ueber das Chrome-DevTools-MCP. Ergaenzt die Bereiche 3, 4
# und 5 beim MESSEN, wo dieser Skill nur die Zielwerte nennt.
installiere web-quality-audit "web-quality-skills (addyosmani)" \
  addyosmani/web-quality-skills --agent claude-code || FEHLER=1

# Design Assets von jezweb: icon-set-generator erzeugt eigene SVG-Sets mit konsistenter
# Strichstaerke und Pixelrasterausrichtung, dazu favicon-gen und color-palette. Die
# Ableitungslogik (Strichstaerke folgt der Schrift, Form folgt dem Gegenstand) steht in
# 17-icons-eigenes-system.md; dieses Paket liefert die Erzeugung.
installiere icon-set-generator "design-assets (jezweb)" \
  jezweb/claude-skills --skill icon-set-generator --agent claude-code || FEHLER=1

# Taste Skill (Leonxlnx/taste-skill), Stand 2.5.1 vom 07.11.2026: destilliert in 26-geschmack-und-ki-tells.md,
# 27-redesign-bestand.md, 28-ki-bildentwuerfe.md und seit 4.30 in 51-text-entmaschinisieren.md (4a),
# bewusst NICHT voreingestellt. Der Zuschnitt hat sich seit Version 4.1 geaendert (laut CHANGELOG des
# Repositories): es ist ein Skill (design-taste-frontend, die Umgestaltung ist eingebaut), die Bildskills
# liegen in Leonxlnx/imagegen-skills, die klassischen Skills in Leonxlnx/taste-skill-classics,
# full-output-enforcement ist entfernt. Die Fassung 2.5 baut aus einem eigenen Kit (Node 22+, Chrome) und
# empfiehlt Platzhalterfotos aus Netzquellen (Unsplash, Wikimedia Commons), das steht gegen die harten
# Grenzen dieses Skills (keine Stockbilder). Auf ausdruecklichen Wunsch einzeln:
#   npx --yes skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend" --agent claude-code
#   npx --yes skills add https://github.com/Leonxlnx/imagegen-skills --skill "imagegen-frontend-web" --agent claude-code
# Vorher lesen (arbeitsdisziplin.md, 9a): die Kopfzeile der SKILL.md enthaelt einen Stop Hook, der gate.mjs
# sucht und startet, dazu scripts/ und photos.mjs. Nicht gelesen in 4.30, nur die Kopfzeile.

# Version 4.21: sieben weitere Quellen sind destilliert (50 bis 54, arbeitsdisziplin.md,
# browser-pruefung-mit-playwright-cli.md, zahlungen-umsetzung.md), bewusst NICHT voreingestellt.
# Mit den Originalen im Kontext pendelt ein Modell an den Stellen, an denen sie dem Regelwerk
# widersprechen (Gedankenstrich, gehostetes gegen eingebettetes Checkout, Hook im Held, Stack).
# Auf ausdruecklichen Wunsch einzeln, die Befehle stammen aus den READMEs und sind nicht gelaufen:
#   npx --yes skills add nateherkai/scroll-craft --agent claude-code        # oder: /plugin marketplace add nateherkai/scroll-craft
#   npx --yes skills add blader/humanizer --agent claude-code
#   npx --yes skills add addyosmani/agent-skills --agent claude-code        # 25 Skills, mit --skill einzeln waehlbar
#   npx --yes skills add stripe/ai --skill stripe-best-practices --agent claude-code
#   npm install -g @playwright/cli@latest && playwright-cli install --skills
#   npx hyperframes skills update                                           # oder: claude plugin marketplace add heygen-com/hyperframes
#   /plugin install claude-security@claude-plugins-official                 # Anthropic, proprietaer, nur selbst installieren, nie weitergeben

# Version 4.22: sechs weitere Quellen sind destilliert (51, sicherheitspruefung.md, browser-pruefung-mit-playwright-cli.md,
# firecrawl-recherche.md, arbeitsdisziplin.md), bewusst NICHT voreingestellt. Auch hier gilt: mit dem Original im Kontext
# pendelt ein Modell an den Stellen, an denen es dem Regelwerk widerspricht (Gedankenstrich in SlopMonster, Live-Sonden und
# Bericht als JSON bei Cloudflare, Nachbauen fremder Funktionen bei REA). Auf ausdruecklichen Wunsch einzeln, die Befehle
# stammen aus den READMEs und sind nicht gelaufen. Jeden Skill vorher lesen (arbeitsdisziplin.md, Abschnitt 9a):
#   npx --yes skills add ItsssssJack/SlopMonster --agent claude-code        # englischer Pruefer, nur zur Ansicht
#   npx --yes skills add https://github.com/cloudflare/security-audit-skill --skill security-audit --agent claude-code
#   npx --yes skills add citrolabs/ego-lite --agent claude-code             # Skill ego-browser, der Browser selbst ist Closed Source, nur macOS
#   npx --yes skills add vercel-labs/skills --skill find-skills --agent claude-code
#   npx rea-agents setup                                                    # MCP-Server REA, schreibt in die Agentenkonfiguration, nur mit Zustimmung
#   Orca (stablyai/orca): Desktopanwendung zum Herunterladen, kein Skill; Wegweiser unter skills/ im Repository

# Version 4.23: Slop Detect (ravidsrk/slop-detect, MIT) ist destilliert (55-slop-detect-ki-muster-vermeiden.md,
# slop-pruefung.md) und als Aufruf eingebunden (scripts/pruefe-slop.mjs), bewusst NICHT voreingestellt. Im Agenturablauf
# gilt pruefe-slop.mjs: lokal, mit Agenturschwellen, ohne Weitergabe der Adresse. Der Original-Skill verweist auf die
# Hosting-API (slop-detect.com) und auf Fix-Rezepte, die hier nicht gelesen sind. Auf ausdruecklichen Wunsch, der Befehl
# stammt aus dem Repository des Werkzeugs und ist nicht gelaufen. Vorher lesen (arbeitsdisziplin.md, Abschnitt 9a):
#   npx --yes skills add ravidsrk/slop-detect --skill slop-detect --agent claude-code
# Der CLI selbst braucht keine Skill-Installation: `npm i -D slop-detect@0.8.0` im Kundenprojekt genuegt.

# Suchtreffer in den Skilldaten vermeiden: Nachschlagewerke, keine Projektquellen.
if ! grep -q "\.claude/skills" .gitattributes 2>/dev/null; then
  printf ".claude/skills/** linguist-vendored linguist-generated -diff\n" >> .gitattributes
fi
if [ ! -f "$ZIEL/.ignore" ]; then
  printf "# Von Suchwerkzeugen ausgenommen, siehe scripts/install-quellskills.sh\n*\n" > "$ZIEL/.ignore"
fi

echo
[ "$FEHLER" -eq 0 ] && echo "Fertig. Installierte Skills:" || echo "Teilweise fehlgeschlagen. Vorhanden:"
ls -1 "$ZIEL" 2>/dev/null | grep -v '^\.ignore$' || echo "(keine)"
echo
echo "Bewusst NICHT installiert:"
echo "  theme-factory (Anthropic)   wendet Anthropics eigene Marke an und ist damit genau"
echo "                              die Schablone, gegen die 10-visuelle-richtung.md steht."
echo "                              Die Methode zur Skalenerzeugung ist dort destilliert."
echo "  wondelai/skills             25 Buchdestillate, englisch. Substanz aus refactoring-ui,"
echo "                              storybrand-messaging, cro-methodology und"
echo "                              scorecard-marketing ist in 12, 15 und 19 eingeflossen."
echo "                              Achtung bei influence-psychology und"
echo "                              hundred-million-offers: Verknappung und Dringlichkeit"
echo "                              als Werkzeug kollidieren mit der UWG-Regel in 12."
echo "  awwwards-Stilskills         Stilgeneratoren. Bento- und Broken-Grids als"
echo "                              Voreinstellung sind die naechste Schablonengeneration."
echo "  taste-skill (Leonxlnx)      Stand 2.5.1, ein Skill, destilliert in 26, 27, 28 und 51. Das"
echo "                              Original empfiehlt Platzhalterfotos aus Netzquellen, gegen"
echo "                              die harten Grenzen. Befehle auf Zuruf und Hinweise zur"
echo "                              Vorabprüfung stehen oben im Skript."
echo
echo "  Version 4.21                scroll-craft, humanizer, agent-skills, stripe-best-practices,"
echo "                              playwright-cli, hyperframes sind destilliert (Kapitel 50 bis 54,"
echo "                              arbeitsdisziplin.md). claude-security (Anthropic) ist proprietaer"
echo "                              und nur zum Selbstinstallieren beschrieben (52, Abschnitt 11)."
echo "                              Befehle auf Zuruf stehen oben im Skript."
echo
echo "  Version 4.22                SlopMonster, cloudflare/security-audit-skill, ego-lite, REA,"
echo "                              vercel-labs/skills, Orca sind destilliert oder beschrieben (51,"
echo "                              sicherheitspruefung.md 6a, browser-pruefung-mit-playwright-cli.md 6a,"
echo "                              firecrawl-recherche.md, arbeitsdisziplin.md 9a und 9b)."
echo "                              Befehle auf Zuruf stehen oben im Skript."
echo
echo "Hinweis: shadcn/ui bringt seinen Skill über die eigene CLI mit."
echo "In einem shadcn-Projekt genügt: npx shadcn@latest info"
echo
echo "Zum Aktualisieren: bash scripts/install-quellskills.sh --update"
