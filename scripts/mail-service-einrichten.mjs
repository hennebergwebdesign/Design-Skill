#!/usr/bin/env node
/*
  mail-service-einrichten.mjs — richtet den Mailversand eines neuen Kundenprojekts über den
  That's it. Mail Service ein: Mandant, Domain, DNS Vorschau, Freigabe, API Key als Secret.

  WARUM ES DIESES SKRIPT GIBT
  Der Mailversand war bisher ein Merkzettel in der Referenz und wurde bei jedem Projekt von Hand
  nachgebaut. Dabei passierten drei Fehler: ein Mandant wurde nach einem Dashboard Fehler
  mehrfach angelegt (14 Dubletten), der Key stand im Chat statt im Secret, und Variablen lagen
  im Cloudflare Dashboard, wo der nächste Deploy sie löscht. Das Skript legt nichts doppelt an,
  schreibt DNS nur nach Vorschau mit Freigabe und gibt den Key nie aus.

  BEFEHLE
    status     --domain kunde.de
               zeigt Mandant, Domain, SES Status, Standardabsender
    anlegen    --kunde "Kunde GmbH" --domain kunde.de [--absender anfrage] [--trocken]
               findet oder legt den Mandanten an, findet oder legt die Domain an, holt die DNS
               Vorschau. Schreibt NICHTS ins DNS. Gibt plan_hash aus.
    dns        --domain kunde.de --freigabe <plan_hash>
               schreibt den vorab gezeigten Plan, nur mit Freigabe des Inhabers
    schluessel --domain kunde.de --wrangler-ordner <ordner> [--label "..."] [--name MAIL_SERVICE_KEY]
               oder  --dev-vars <datei>
               erzeugt den Key und übergibt ihn per stdin an `wrangler secret put`, bzw. hängt ihn
               an eine .dev.vars an. Der Key erscheint nie in der Ausgabe. Nur bei ses_status
               verified (sonst --trotzdem).
    variablen  --domain kunde.de --an postfach@kunde.de
               druckt den Block für wrangler.jsonc (MAIL_SERVICE_URL, MAIL_FROM, MAIL_TO)

  ZUGANG
    Aus einer Cloud Session setzt der Proxy bei mail.thatsit.marketing den Admin Zugang selbst
    ein, das Skript sendet dann keinen Header. Lokal: MAIL_ADMIN_KEY (ti_admin_...) setzen.
    MAIL_SERVICE_URL überschreibt die Adresse (Tests, sonst https://mail.thatsit.marketing).

  GRENZEN (aus dem Mail Service, hier nur gespiegelt)
    * thatsit.marketing und thatsitmarketing.de versenden nie über den Dienst.
    * DNS TTL ist 3600 Sekunden, der Dienst setzt sie selbst.
    * Nichts im DNS ohne vorherige Vorschau und ausdrückliche Freigabe.

  EXIT   0 = ok · 1 = Fehler · 2 = falscher Aufruf
*/

import { spawnSync } from 'node:child_process';
import { appendFileSync, chmodSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const GESPERRT = ['thatsit.marketing', 'thatsitmarketing.de'];

export function domainGesperrt(domain) {
  const d = String(domain).toLowerCase().trim();
  return GESPERRT.some((g) => d === g || d.endsWith(`.${g}`));
}

export function domainGueltig(domain) {
  return /^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i.test(String(domain).trim());
}

function basis() {
  return (process.env.MAIL_SERVICE_URL || 'https://mail.thatsit.marketing').replace(/\/+$/, '');
}

async function api(methode, pfad, body) {
  const kopf = { 'content-type': 'application/json', 'x-requested-with': 'dashboard' };
  if (process.env.MAIL_ADMIN_KEY) kopf.authorization = `Bearer ${process.env.MAIL_ADMIN_KEY}`;
  const res = await fetch(basis() + pfad, {
    method: methode,
    headers: kopf,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const daten = await res.json().catch(() => ({}));
  if (!res.ok) {
    const e = new Error(`${methode} ${pfad} → ${res.status} ${daten.error ?? ''} ${daten.message ?? ''}`.trim());
    e.status = res.status;
    e.daten = daten;
    throw e;
  }
  return daten;
}

export async function findeDomain(domain) {
  const { domains = [] } = await api('GET', '/admin/domains');
  return domains.find((d) => d.domain.toLowerCase() === domain.toLowerCase()) ?? null;
}

export async function findeOderLegeMandant(name, trocken) {
  const { tenants = [] } = await api('GET', '/admin/tenants');
  const vorhanden = tenants.find((t) => t.name.trim().toLowerCase() === name.trim().toLowerCase());
  if (vorhanden) return { ...vorhanden, neu: false };
  if (trocken) return { id: '(neu)', name, neu: true };
  // Kein Wiederholen nach einem Fehler: erst die Liste neu lesen, dann entscheiden (Dubletten).
  const angelegt = await api('POST', '/admin/tenants', { name });
  return { ...angelegt, neu: true };
}

function arg(argv, name) {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : undefined;
}
const flag = (argv, name) => argv.includes(`--${name}`);

function fehlt(was) {
  console.error(`Fehlt: ${was}. Aufruf siehe Kopf von scripts/mail-service-einrichten.mjs`);
  return 2;
}

function pruefeDomain(domain) {
  if (!domain) return fehlt('--domain');
  if (!domainGueltig(domain)) return (console.error(`Keine gültige Domain: ${domain}`), 2);
  if (domainGesperrt(domain)) {
    console.error(`${domain} ist geschützt: Kundenmails laufen nie unter thatsit.marketing oder thatsitmarketing.de.`);
    return 1;
  }
  return 0;
}

export async function main(argv) {
  const befehl = argv[0];
  const domain = arg(argv, 'domain')?.toLowerCase().trim();
  if (!['status', 'anlegen', 'dns', 'schluessel', 'variablen'].includes(befehl)) return fehlt('Befehl (status, anlegen, dns, schluessel, variablen)');
  const pd = pruefeDomain(domain);
  if (pd) return pd;

  if (befehl === 'status') {
    const d = await findeDomain(domain);
    if (!d) return (console.log(`Domain ${domain} ist im Mail Service nicht angelegt.`), 0);
    console.log(`Mandant: ${d.tenant}\nDomain: ${d.domain}\nSES Status: ${d.ses_status}\nStandardabsender: ${d.from_default}\nPausiert: ${d.sending_paused ? 'ja' : 'nein'}`);
    return 0;
  }

  if (befehl === 'anlegen') {
    const kunde = arg(argv, 'kunde');
    if (!kunde) return fehlt('--kunde');
    const trocken = flag(argv, 'trocken');
    const absender = (arg(argv, 'absender') || 'anfrage').replace(/@.*$/, '');
    const t = await findeOderLegeMandant(kunde, trocken);
    console.log(`Mandant: ${t.name} (${t.id}) ${t.neu ? (trocken ? 'würde angelegt' : 'neu angelegt') : 'vorhanden, nichts doppelt angelegt'}`);
    let d = await findeDomain(domain);
    if (d) console.log(`Domain: ${domain} vorhanden (SES ${d.ses_status}), nichts doppelt angelegt`);
    else if (trocken) {
      console.log(`Domain: ${domain} würde angelegt, Standardabsender ${absender}@${domain}`);
      return 0;
    } else {
      const neu = await api('POST', '/v1/domains', { tenant_id: t.id, domain, from_default: `${absender}@${domain}` });
      d = { id: neu.domain.id, ses_status: neu.domain.ses_status };
      console.log(`Domain: ${domain} angelegt, Standardabsender ${absender}@${domain}`);
    }
    const vorschau = await api('POST', `/v1/domains/${d.id}/dns`, {});
    console.log('\nDNS Vorschau (nichts geschrieben, TTL 3600 Sekunden):');
    for (const s of vorschau.plan ?? []) console.log(`  ${s.action ?? '?'}  ${s.type ?? ''} ${s.name ?? ''} ${s.content ?? s.value ?? ''}`.trimEnd());
    const konflikte = (vorschau.plan ?? []).filter((s) => s.action === 'conflict');
    if (konflikte.length) console.log(`\n${konflikte.length} Konflikt(e): bestehende Einträge bleiben, vom Inhaber klären lassen.`);
    console.log(`\nplan_hash: ${vorschau.plan_hash}\nWeiter erst nach Freigabe des Inhabers: node scripts/mail-service-einrichten.mjs dns --domain ${domain} --freigabe ${vorschau.plan_hash}`);
    return 0;
  }

  const d = await findeDomain(domain);
  if (!d) return (console.error(`Domain ${domain} ist nicht angelegt. Erst: anlegen`), 1);

  if (befehl === 'dns') {
    const hash = arg(argv, 'freigabe');
    if (!hash) return fehlt('--freigabe <plan_hash> (aus der Vorschau, nach Freigabe des Inhabers)');
    const r = await api('POST', `/v1/domains/${d.id}/dns`, { confirm: hash });
    console.log(`DNS geschrieben: ${(r.applied ?? []).length} Änderung(en), ${(r.conflicts ?? []).length} Konflikt(e). Status prüfen: status --domain ${domain}`);
    return 0;
  }

  if (befehl === 'variablen') {
    const an = arg(argv, 'an');
    if (!an) return fehlt('--an <postfach des Kunden>');
    console.log(`In wrangler.jsonc unter "vars" eintragen, nicht im Cloudflare Dashboard (der nächste Deploy löscht dort gesetzte Werte):\n\n"vars": {\n  "MAIL_SERVICE_URL": "https://mail.thatsit.marketing",\n  "MAIL_FROM": "${d.from_default}",\n  "MAIL_TO": "${an}"\n}\n\nMAIL_SERVICE_KEY ist ein Secret: node scripts/mail-service-einrichten.mjs schluessel --domain ${domain} --wrangler-ordner .`);
    return 0;
  }

  // schluessel
  if (d.ses_status !== 'verified' && !flag(argv, 'trotzdem')) {
    console.error(`SES Status ist "${d.ses_status}", nicht "verified". DNS prüfen und warten (der Dienst gleicht alle 5 Minuten ab). Mit --trotzdem erzwingen.`);
    return 1;
  }
  const ordner = arg(argv, 'wrangler-ordner');
  const devVars = arg(argv, 'dev-vars');
  if (!ordner && !devVars) return fehlt('--wrangler-ordner oder --dev-vars (der Key wird nie ausgegeben)');
  const name = arg(argv, 'name') || 'MAIL_SERVICE_KEY';
  const k = await api('POST', '/admin/keys', { tenant_id: d.tenant_id, domain_id: d.id, label: arg(argv, 'label') || `${domain} Website` });
  if (devVars) {
    appendFileSync(devVars, `${name}=${k.key}\n`);
    try { chmodSync(devVars, 0o600); } catch {}
    console.log(`Key in ${devVars} geschrieben (nur lokal, nicht committen).`);
  }
  if (ordner) {
    if (!existsSync(ordner)) return (console.error(`Ordner ${ordner} existiert nicht. Der Key wurde erzeugt, aber nirgends abgelegt: im Dashboard sperren und neu erzeugen.`), 1);
    const r = spawnSync('npx', ['wrangler', 'secret', 'put', name], { cwd: ordner, input: k.key, encoding: 'utf8' });
    if (r.status !== 0) {
      console.error(`wrangler secret put ist fehlgeschlagen (Exit ${r.status}). Der Key wurde erzeugt, aber nicht abgelegt: im Dashboard sperren und neu erzeugen.\n${(r.stderr || '').replace(k.key, '***')}`);
      return 1;
    }
    console.log(`Secret ${name} über wrangler gesetzt.`);
  }
  console.log(`Key-ID ${k.id}. Der Klartext wurde nicht ausgegeben.`);
  return 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (e) => (console.error(e.message), process.exit(1)),
  );
}
