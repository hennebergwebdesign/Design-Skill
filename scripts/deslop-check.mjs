#!/usr/bin/env node
/*
  deslop-check.mjs — prueft selbst formulierte Copy auf generischen KI-Klang.

  WARUM ES DIESES SKRIPT GIBT
  pruefe-striche.mjs findet das auffaelligste Merkmal maschinell geschriebener Texte, den
  Gedankenstrich. Es findet nicht das zweitauffaelligste: einen Text, der auf jede beliebige
  Firma passt. "Wir begleiten Sie ganzheitlich und maßgeschneidert auf Ihrem Weg zu
  nachhaltigem Erfolg" ist grammatisch einwandfrei, strichfrei und vollstaendig leer.

  Der Skill erlaubt eigene Textvorschlaege nur dort, wo eine Sektion sonst nicht funktioniert.
  Genau diese Vorschlaege gehen hier durch, bevor sie dem Kunden vorgelegt werden. Gelieferte
  Kundentexte werden NICHT geprueft und nicht umgeschrieben.

  FUENF KRITERIEN, JE EIN PUNKT
    1 Floskeln          ganzheitlich, maßgeschneidert, aus einer Hand, Ihr Partner für …
                        dazu sieben Satzmuster, an denen man KI-Text und überzogene Verkaufssprache erkennt: die Kontrastfigur
                        ("nicht X, sondern Y"), die Verneinungsreihe ("Kein Aufwand, keine
                        Wartezeit"), die selbstbeantwortete Frage ("Das Ergebnis? ...") und
                        der Dauerbrenner "In der heutigen ...", der Vorwurf an den Leser ("Die meisten
                        machen es falsch") und das absolute Versprechen ("über Nacht", "garantiert"),
                        beide aus 34-ueberzeugungsausloeser.md, und der Weichmacher ("eigentlich",
                        "vielleicht") aus 35-autoritaet-im-text.md, und das Stakkato (drei
                        Saetze mit hoechstens drei Woertern in Folge, "Müde? Wir helfen. Echte
                        Ergebnisse.") aus 45-huerde-laenge-und-leserfuehrung.md, und die runde
                        Kundenzahl ("10.000 zufriedene Kunden") aus 48-richtung-varianten-und-subtraktion.md,
                        und sechs weitere aus 51-text-entmaschinisieren.md: Bedeutungsaufblähung ("spielt eine
                        entscheidende Rolle"), Tiefsinn-Floskel ("Im Kern geht es um"), inszenierter Anlauf
                        ("Tauchen wir ein"), Chatbot-Rest ("Ich hoffe, das hilft"), Deutungsanhang (", was
                        unterstreicht") und wiederholter Satzanfang (drei Sätze mit demselben ersten Wort).
                        Quellen: copywriting und copy-editing aus coreyhaines31/marketingskills und die
                        Musterliste des Humanizer (blader/humanizer, MIT), auf Deutsch übertragen
    2 Nominalstil       Substantivketten auf -ung, -heit, -keit statt Verben
    3 Superlative       beste, führend, einzigartig, optimal, ohne Beleg daneben
    4 Belegdichte       Behauptungen ohne eine einzige Zahl, Frist, Menge oder Ortsangabe
    5 Dreierfigur       "schnell, zuverlässig und persönlich" in Serie

  AUFRUF
    node scripts/deslop-check.mjs datei.astro [datei ...]
    node scripts/deslop-check.mjs --text "Wir begleiten Sie ganzheitlich."
    node scripts/deslop-check.mjs --min 4 datei.astro     schwaechere Schwelle

  EXIT
    0 = Schwelle erreicht (Standard 5 von 5) · 1 = darunter · 2 = Aufrufproblem
*/

import { readFileSync, existsSync } from 'node:fs';
import { relative } from 'node:path';

const args = process.argv.slice(2);
const minIndex = args.indexOf('--min');
const SCHWELLE = minIndex >= 0 ? Number(args[minIndex + 1]) : 5;
const textIndex = args.indexOf('--text');
const direkterText = textIndex >= 0 ? args[textIndex + 1] : null;
const dateien = args.filter((a, i) => {
  if (a.startsWith('--')) return false;
  if (minIndex >= 0 && i === minIndex + 1) return false;
  if (textIndex >= 0 && i === textIndex + 1) return false;
  return true;
});

if (!direkterText && !dateien.length) {
  console.error('Aufruf: node scripts/deslop-check.mjs <datei ...> | --text "…"');
  process.exit(2);
}

const FLOSKELN = [
  'ganzheitlich', 'maßgeschneidert', 'massgeschneidert', 'aus einer hand', 'rundum sorglos',
  'individuell auf sie zugeschnitten', 'passgenau', 'zukunftssicher', 'nachhaltigen erfolg',
  'ihr zuverlässiger partner', 'ihr partner für', 'ihr starker partner', 'kompetent und zuverlässig',
  'wir freuen uns auf sie', 'gemeinsam zum erfolg', 'auf ihrem weg', 'begleiten sie',
  'in der heutigen', 'schnelllebigen zeit', 'es ist wichtig zu', 'nicht nur, sondern auch',
  'innovativ', 'revolutionär', 'nahtlos', 'state of the art', 'mit herz und verstand',
  'volle bandbreite', 'ein starkes team', 'setzen neue maßstäbe', 'wir leben',
  /* aus der Startliste des Pakets Webdesign Workflow 2026, was hier noch fehlte */
  'rundum-sorglos', 'game changer', 'gamechanger', 'cutting edge', 'seamless',
  /* Wortliste aus 51-text-entmaschinisieren.md: Wörter, die Modelle weit häufiger setzen als Menschen */
  'tiefgreifend', 'facettenreich', 'vielschichtig', 'wegweisend', 'bahnbrechend', 'atemberaubend',
  'inmitten von', 'wahres juwel', 'tauchen sie ein', 'eintauchen in', 'ein breites spektrum',
  'in der welt von', 'in der welt der', 'reichhaltiges angebot', 'rundum gelungen',
];
const SUPERLATIVE = [
  'beste', 'bester', 'bestes', 'beste qualität', 'höchste qualität', 'hoechste qualitaet',
  'führend', 'fuehrend', 'marktführer', 'marktfuehrer', 'einzigartig', 'optimal', 'perfekt',
  'unschlagbar', 'weltklasse', 'premium-qualität', 'langjährige erfahrung', 'langjaehrige erfahrung',
  'jahrelange erfahrung', 'absolute', 'maximale',
];
/* Satzmuster, die nach Maschine klingen. Jedes hat eine Gegenprobe: der Satz sagt dasselbe, wenn
   man die Verneinung oder die Frage streicht und direkt aussagt. */
const SATZMUSTER = [
  { name: 'Kontrastfigur', re: /\bnicht\b[^.!?;]{2,60},\s*sondern\b(?![^.!?;]*\bauch\b)/i,
    tipp: 'Nur das Zweite sagen: „Wir bauen Ihre Seite" statt „Wir bauen nicht irgendeine Seite, sondern Ihre."' },
  { name: 'Verneinungsreihe', re: /\b(?:kein\w*|ohne)\b[^.!?;]{1,40}[,.]\s*(?:kein\w*|ohne)\b/i,
    tipp: 'Sagen, was passiert, nicht was alles entfällt: „Sie bekommen Ihr Angebot am selben Tag."' },
  { name: 'Selbstbeantwortete Frage', re: /(?:^|[.!?]\s+)(?:das\s+|und\s+)?(?:ergebnis|resultat|fazit|warum|wieso|weshalb|der\s+grund)\s*\?\s+\S/i,
    tipp: 'Die Antwort ohne die Frage schreiben: „Das Ergebnis? Drei Tage schneller" wird zu „Drei Tage schneller".' },
  { name: 'Vorwurf an den Leser', re: /\b(?:die\s+meisten|viele|fast\s+alle)\s+[A-Za-zÄÖÜäöüß]+\s+(?:machen|erledigen|bauen|schreiben|planen)\b[^.!?;]{0,50}\b(?:falsch|verkehrt|schlecht)\b|\bsie\s+machen\b[^.!?;]{0,40}\b(?:falsch|verkehrt)\b/i,
    tipp: 'Die Lage benennen, nicht den Leser: „Für Betriebe, die ihre Seite haben und mehr Anfragen wollen" statt „Die meisten machen es falsch".' },
  { name: 'Absolutes Versprechen', re: /\b(?:über\s+nacht|garantiert(?:e[nrms]?)?|jede[rn]?\s+(?:unserer\s+)?kunden?|ohne\s+jedes\s+risiko)\b/i,
    tipp: 'Zeitrahmen, Quote und „mehr als" statt „alle" und „garantiert", und nur mit belegten Zahlen des Kunden. Eine Garantie steht nur da, wenn der Kunde sie gibt.' },
  { name: 'Weichmacher', re: /\b(?:eigentlich|irgendwie|quasi|sozusagen|gewissermaßen|gewissermassen|eventuell|vielleicht|möglicherweise|moeglicherweise|ein\s+bisschen|ein\s+wenig|(?:ich|wir)\s+(?:denken|glauben)|es\s+scheint)\b/i,
    tipp: 'Die Aussage ohne das Wort schreiben. Echte Unsicherheit einmal und konkret benennen („Das wissen wir nach der Messung“), nicht mit „vielleicht“ andeuten.' },
  { name: 'Bedeutungsaufblähung', re: /\b(?:spielt\s+eine\s+(?:entscheidende|zentrale|wichtige|große|Schlüssel)\w*\s+Rolle|von\s+(?:zentraler|entscheidender|herausragender)\s+Bedeutung|(?:ein|einen)\s+(?:Meilenstein|Wendepunkt)|ein\s+Zeugnis\s+(?:für|von)|ein\s+Beleg\s+für\s+(?:die|den|das)\s+\w+\s+(?:Qualität|Leistung)|Zukunft\s+(?:sieht|ist)\s+(?:rosig|hell|vielversprechend)|aufregende\s+Zeiten|bleibende[nr]?\s+(?:Spuren|Eindruck))\b/i,
    tipp: 'Die Tatsache sagen und die Bedeutung weglassen: „Seit 2009 bauen wir Dachstühle" statt „Die Gründung 2009 war ein Meilenstein". Bedeutung steht beim Leser, nicht im Text.' },
  { name: 'Tiefsinn-Floskel', re: /\b(?:im\s+kern\s+(?:geht|ist|dreht)|letztlich\s+geht\s+es\s+(?:um|darum)|die\s+(?:eigentliche|wahre|entscheidende)\s+(?:frage|herausforderung)\s+(?:ist|lautet)|was\s+wirklich\s+zählt|am\s+ende\s+des\s+tages|im\s+grunde\s+genommen|das\s+herzstück)\b/i,
    tipp: 'Die Floskel streichen und die Aussage direkt schreiben: „Es kommt darauf an, ob Ihr Team Zeit hat" statt „Im Kern geht es darum, ob Ihr Team Zeit hat".' },
  { name: 'Inszenierter Anlauf', re: /(?:^|[.!?]\s+)(?:tauchen\s+wir\s+ein|schauen\s+wir\s+(?:uns|mal)|lassen\s+sie\s+uns\s+(?:\w+\s+){0,3}(?:ansehen|anschauen|eintauchen|erkunden|beleuchten)|das\s+müssen\s+sie\s+wissen|was\s+sie\s+(?:jetzt\s+)?wissen\s+müssen|ehrlich\s+gesagt\s*\?|seien\s+wir\s+ehrlich|mal\s+ehrlich)/i,
    tipp: 'Den Anlauf streichen und mit der Sache beginnen: „Ein Flachdach hält 30 Jahre, wenn …" statt „Tauchen wir ein: Wie lange hält ein Flachdach?".' },
  { name: 'Chatbot-Rest', re: /(?:^|[.!?]\s+)(?:gerne!|natürlich!|selbstverständlich!|sehr\s+gute\s+frage|gute\s+frage|hier\s+ist\s+(?:ein|eine|der|die|das)\s+(?:überblick|entwurf|vorschlag|text|beispiel|zusammenfassung|übersicht)\b)|\bich\s+hoffe,?\s+(?:das|dies|ich\s+konnte)\s+(?:hilft|weiter)|\blassen\s+sie\s+(?:es\s+)?mich\s+wissen|\bals\s+(?:ki[\s-]*)?sprachmodell\b|\bbis\s+zu\s+meinem\s+(?:letzten\s+)?(?:wissens|trainings)stand\b/i,
    tipp: 'Hülle des Chats entfernen, den Inhalt behalten. Dieser Rest ist das sicherste Zeichen für ungeprüften Modelltext und steht nie auf einer Kundenseite.' },
  { name: 'Deutungsanhang', re: /,\s+(?:was|womit|wodurch|und\s+damit)\s+[^.!?;]{5,90}\b(?:unterstreicht|verdeutlicht|widerspiegelt|spiegelt\s+wider|sicherstellt|gewährleistet|untermauert)\b/i,
    tipp: 'Die Tatsache stehen lassen, den angehängten Deutungssatz streichen: „Wir antworten innerhalb eines Tages" statt „…, was unseren Anspruch an Servicequalität unterstreicht".' },
  { name: 'Selbstattest', re: /\b(?:ehrlich|aufrichtig|gewissenhaft|sorgfältig|sorgfaeltig)(?:e|er|es|en|em)?\s+(?:Beratung|Preise|Arbeit|Handwerk|Kommunikation|Antworten|Angebote|Leistungen|Worte|Zusammenarbeit)\b/i,
    tipp: 'Eine Seite nennt sich nicht selbst ehrlich oder sorgfältig, das zeigt sie. Statt „ehrliche Beratung": die Angabe, die es belegt („Wir nennen den Preis vor dem Termin").' },
  { name: 'Seitenerzählung', re: /(?:^|[.!?]\s+)(?:auf\s+dieser\s+seite\s+(?:finden|erfahren|erhalten)\s+sie|im\s+folgenden\s+(?:zeigen|stellen|erklären|erläutern)\s+wir|hier\s+(?:sind|finden\s+sie)\s+(?:drei|vier|fünf|\d+)\s+gründe|unten\s+finden\s+sie|wir\s+haben\s+(?:für\s+sie\s+)?(?:zusammengestellt|zusammengefasst))/i,
    tipp: 'Die Seite erzählt nicht von sich selbst. Den Inhalt direkt sagen: „Drei Gründe für eine Dachsanierung vor dem Winter" statt „Hier sind drei Gründe …".' },
  { name: 'Runde Kundenzahl', re: /\b(?:\d{1,3}(?:[.\s]?000)+|[1-9]00)\s*\+?\s*(?:zufriedene|glückliche|glueckliche|begeisterte|happy)\s+[A-Za-zÄÖÜäöüß]+/i,
    tipp: 'Die runde Zahl mit „zufrieden" ist das Kennzeichen eines Platzhalters, der stehen blieb. Echte Zahl des Kunden mit Quelle und Stand, sonst [[FEHLT: Anzahl Kunden, Quelle]] (harte Grenze keine erfundenen Zahlen).' },
];
/* Stakkato: drei Saetze in Folge mit hoechstens drei Woertern. Ein kurzer Satz ist Rhythmus,
   drei hintereinander sind der abgehackte Roboterstil. Gezaehlt werden nur Saetze, die mit
   Punkt, Ausrufe- oder Fragezeichen enden; Ueberschriften und Knopftexte ohne Satzzeichen
   bleiben draussen. Abkuerzungen wie "z. B." zerlegen den Text falsch, deshalb vorher raus. */
function stakkato(text) {
  const saetze = text
    .replace(/\b(?:z|u|d|o|s|v|bzw|ca|inkl|zzgl|ggf|evtl|usw|etc|mo|di|mi|do|fr|sa|so|nr|str|tel)\.\s*(?:[a-zäöü]\.\s*)?/gi, 'X ')
    .split(/(?<=[.!?])\s+/)
    .filter((satz) => /[.!?]$/.test(satz.trim()));
  let folge = 0;
  for (const satz of saetze) {
    const woerter = satz.split(/\s+/).filter((w) => /[A-Za-zÄÖÜäöüß0-9]/.test(w)).length;
    folge = woerter > 0 && woerter <= 3 ? folge + 1 : 0;
    if (folge >= 3) return true;
  }
  return false;
}
SATZMUSTER.push({ name: 'Stakkato', re: { test: stakkato },
  tipp: 'Die kurzen Sätze zu einem Satz verbinden, der den Zusammenhang sagt: „Sie haben wenig Zeit, deshalb planen wir die Woche für Sie.“ statt „Müde? Wir helfen. Echte Ergebnisse.“' });

/* Wiederholter Satzanfang: drei Saetze in Folge mit demselben ersten Wort ("Wir beraten. Wir planen.
   Wir bauen."). Ein Satzanfang darf wiederkehren, drei in Folge sind die Maschinenstimme. Ueberschriften
   ohne Satzzeichen bleiben draussen wie beim Stakkato. */
function satzanfang(text) {
  const saetze = text
    .replace(/\b(?:z|u|d|o|s|v|bzw|ca|inkl|zzgl|ggf|evtl|usw|etc|nr|str|tel)\.\s*(?:[a-zäöü]\.\s*)?/gi, 'X ')
    .split(/(?<=[.!?])\s+/)
    .filter((satz) => /[.!?]$/.test(satz.trim()));
  let folge = 1;
  let vorher = '';
  for (const satz of saetze) {
    const erstes = (satz.trim().match(/^[A-Za-zÄÖÜäöüß]+/) ?? [''])[0].toLowerCase();
    folge = erstes && erstes === vorher ? folge + 1 : 1;
    vorher = erstes;
    if (folge >= 3) return true;
  }
  return false;
}
SATZMUSTER.push({ name: 'Wiederholter Satzanfang', re: { test: satzanfang },
  tipp: 'Die Sätze verschieden beginnen lassen oder zu einem verbinden: „Wir beraten und planen, bevor wir bauen." statt dreimal „Wir".' });

const NOMINAL = /\b\w{4,}(?:ung|heit|keit|ierung|barkeit)\b/gi;
const BELEG = /(\d[\d.,]*\s*(?:%|prozent|jahre?n?|monate?n?|wochen?|tage?n?|stunden?|minuten?|std|kunden|projekte?n?|mitarbeiter|standorte?n?|euro|eur|€|km|m²|qm|kw|mwst)|\b(?:seit|ab)\s+\d{4}\b|\b\d{4}\b|\b\d{2}:\d{2}\b)/gi;
/* drei durch Komma getrennte Glieder, letztes mit "und": "schnell, sauber und pünktlich" */
const DREIER = /\b([A-Za-zÄÖÜäöüß]{4,})\s*,\s*([A-Za-zÄÖÜäöüß]{4,})\s+und\s+([A-Za-zÄÖÜäöüß]{4,})\b/g;

function textAus(inhalt) {
  return inhalt
    .replace(/^---[\s\S]*?---/m, ' ')          // Astro- und Markdown-Frontmatter
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')                  // Tags, Attribute bleiben draussen
    .replace(/\{[^}]*\}/g, ' ')                // JSX- und Astro-Ausdruecke
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function treffer(text, begriffe) {
  const klein = text.toLowerCase();
  return begriffe.filter((b) => klein.includes(b));
}

function pruefe(name, roh) {
  const text = textAus(roh);
  const woerter = text.split(/\s+/).filter(Boolean).length;
  const befunde = [];
  let punkte = 0;

  const floskeln = treffer(text, FLOSKELN);
  const muster = SATZMUSTER.filter((m) => m.re.test(text));
  floskeln.length || muster.length
    ? befunde.push({ k: 'Floskeln', fund: [...floskeln.slice(0, 6), ...muster.map((m) => m.name)].join(', '),
        tipp: muster.length ? muster.map((m) => `${m.name}: ${m.tipp}`).join(' ') : 'Die Floskel durch den konkreten Vorgang ersetzen, den der Kunde tatsächlich leistet.' })
    : punkte++;

  const nominal = text.match(NOMINAL) ?? [];
  const nominalAnteil = woerter ? nominal.length / woerter : 0;
  nominalAnteil > 0.06 && nominal.length >= 3
    ? befunde.push({ k: 'Nominalstil', fund: `${nominal.length} Substantivierungen auf ${woerter} Wörter: ${[...new Set(nominal)].slice(0, 6).join(', ')}`,
        tipp: 'Substantive in Verben zurückverwandeln: "Die Umsetzung erfolgt" wird zu "Wir setzen um".' })
    : punkte++;

  const superlative = treffer(text, SUPERLATIVE);
  superlative.length ? befunde.push({ k: 'Superlative', fund: superlative.slice(0, 6).join(', '),
    tipp: 'Superlativ streichen oder belegen. Ohne Beleg ist er nach § 5 UWG angreifbar.' }) : punkte++;

  const belege = text.match(BELEG) ?? [];
  woerter >= 25 && belege.length === 0
    ? befunde.push({ k: 'Belegdichte', fund: `keine einzige Zahl, Frist oder Ortsangabe auf ${woerter} Wörter`,
        tipp: 'Eine konkrete Angabe einsetzen. Fehlt sie, gehört dort [[FEHLT: …]] hin, kein Adjektiv.' })
    : punkte++;

  const dreier = [...text.matchAll(DREIER)].map((m) => m[0]);
  dreier.length >= (woerter > 120 ? 2 : 1)
    ? befunde.push({ k: 'Dreierfigur', fund: dreier.slice(0, 4).join(' | '),
        tipp: 'Eine Dreierfigur ist Rhythmus, zwei sind ein Muster. Eine davon auflösen.' })
    : punkte++;

  return { name, woerter, punkte, befunde };
}

const ergebnisse = [];
if (direkterText) ergebnisse.push(pruefe('--text', direkterText));
for (const datei of dateien) {
  if (!existsSync(datei)) { console.error(`Nicht gefunden: ${datei}`); process.exit(2); }
  ergebnisse.push(pruefe(relative(process.cwd(), datei), readFileSync(datei, 'utf8')));
}

let durchgefallen = 0;
for (const e of ergebnisse) {
  console.log(`\n${e.name}  (${e.woerter} Wörter)`);
  console.log(`  ${e.punkte} von 5`);
  for (const b of e.befunde) {
    console.log(`  ✗ ${b.k}: ${b.fund}`);
    console.log(`    → ${b.tipp}`);
  }
  if (!e.befunde.length) console.log('  ✓ alle fünf Kriterien erfüllt');
  if (e.punkte < SCHWELLE) durchgefallen++;
}

console.log(
  durchgefallen
    ? `\n${durchgefallen} von ${ergebnisse.length} unter der Schwelle von ${SCHWELLE} von 5. Nicht glätten, sondern konkret machen: Zahl statt Adjektiv, Vorgang statt Substantiv, Zielgruppe statt Allgemeinheit.`
    : `\nAlle ${ergebnisse.length} bei mindestens ${SCHWELLE} von 5.`
);

process.exit(durchgefallen ? 1 : 0);
