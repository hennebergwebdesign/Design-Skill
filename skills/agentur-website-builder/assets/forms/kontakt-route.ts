/**
 * Kontaktformular, Serverroute. Kopieren nach src/pages/api/kontakt.ts.
 *
 * Reihenfolge: Konfiguration, Origin, Honigtopf, Zeitfeld, Turnstile, Validierung,
 * Rate Limit, optional speichern, Mails.
 *
 * Ohne bestaetigtes Leadsystem wird NICHT gespeichert.
 *
 * Das Honigtopffeld heisst bewusst "webadresse" und nicht "firma": ein Honigtopf mit dem
 * Namen eines echten optionalen Feldes verwirft irgendwann eine echte Anfrage, und niemand
 * merkt es, weil die Route mit Erfolg antwortet.
 *
 * Variablen kommen aus dem Worker (import { env } from 'cloudflare:workers'), lokal aus
 * .dev.vars. Nie Astro.locals.runtime (seit Astro 6 entfernt) und nie { ...import.meta.env },
 * das schreibt Astro beim Build samt lokaler Werte fest ins Worker Bundle.
 * Versand ueber den That's it. Mail Service, siehe references/formulare-und-mailversand.md.
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

const vars = env as Record<string, any>; // Typen genauer in src/env.d.ts
import { interneMail, bestaetigungsMail } from '../../lib/mail-template';

export const prerender = false;

type Eingabe = {
  name: string;
  email: string;
  telefon?: string;
  nachricht?: string;
  datenschutz?: string;
  webadresse?: string; // Honigtopf
  ts?: string;         // Zeitfeld
};

const KONTAKTWEG = 'Bitte melde dich telefonisch oder per Mail bei uns.';

const trimmen = (wert: unknown, max: number) => String(wert ?? '').trim().slice(0, max);

export const POST: APIRoute = async ({ request, clientAddress, site }) => {
  // 0. Konfiguration. Eine fehlende Variable darf keinen leeren 500er erzeugen.
  for (const name of ['MAIL_SERVICE_URL', 'MAIL_SERVICE_KEY', 'MAIL_FROM', 'MAIL_TO'] as const) {
    if (!vars[name]) {
      console.error(`Umgebungsvariable ${name} fehlt`);
      return antwort(503, { fehler: `Das Formular ist gerade nicht erreichbar. ${KONTAKTWEG}` });
    }
  }

  // 1. Origin. Astros Schutz gegen Cross-Site-Anfragen greift nicht in jedem Weg (Pages Functions).
  if (!herkunftErlaubt(request, site)) return antwort(403, { fehler: 'Ungültige Herkunft' });

  let daten: Eingabe;
  try {
    const form = await request.formData();
    daten = Object.fromEntries(form) as Eingabe;
  } catch {
    return antwort(400, { fehler: 'Ungültige Anfrage' });
  }

  // 2. Honigtopf: gefuellt bedeutet Bot. Erfolg vortaeuschen, nichts tun.
  if (daten.webadresse) return antwort(200, { ok: true });

  // 3. Zu schnell abgeschickt. Ohne JavaScript bleibt ts leer, dann nicht pruefen.
  if (daten.ts && Date.now() - Number(daten.ts) < 2000) return antwort(200, { ok: true });

  // 4. Turnstile
  const token = (daten as any)['cf-turnstile-response'];
  if (!(await turnstileGueltig(token, vars.TURNSTILE_SECRET_KEY, clientAddress))) {
    return antwort(400, { fehler: 'Die Sicherheitsprüfung ist fehlgeschlagen. Bitte lade die Seite neu.' });
  }

  // 5. Validierung, serverseitig und unabhaengig vom Browser
  const name = trimmen(daten.name, 120);
  const email = trimmen(daten.email, 180);
  const telefon = trimmen(daten.telefon, 40);
  const nachricht = trimmen(daten.nachricht, 5000);

  const felder: Record<string, string> = {};
  if (name.length < 2) felder.name = 'Bitte gib deinen Namen an.';
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) felder.email = 'Bitte prüfe die E-Mail-Adresse.';
  if (telefon && !/^[0-9+()\/\s.-]{5,40}$/.test(telefon)) felder.telefon = 'Bitte prüfe die Telefonnummer.';
  if (!daten.datenschutz) felder.datenschutz = 'Bitte stimme der Datenschutzerklärung zu.';
  if (Object.keys(felder).length) return antwort(422, { felder });

  // 6. Rate Limit ueber KV, Binding RATE_LIMIT. Der Schluessel laeuft ab, er wird nicht gespeichert.
  const kv = vars.RATE_LIMIT;
  if (kv) {
    const schluessel = `kontakt:${clientAddress}`;
    const anzahl = Number((await kv.get(schluessel)) || 0);
    if (anzahl >= 5) return antwort(429, { fehler: 'Zu viele Anfragen. Bitte versuche es in einigen Minuten erneut.' });
    await kv.put(schluessel, String(anzahl + 1), { expirationTtl: 600 });
  }

  const herkunft = new URL(request.url).searchParams.get('von') || request.headers.get('referer') || '';

  // 7. Nur bei bestaetigtem Leadsystem: hier zuerst in D1 speichern.
  //    Fehler beim Speichern nicht zum Abbruch fuehren lassen, Mails trotzdem senden.

  // 8. Mails. Die Bestaetigung an den Interessenten ist Standard, nicht Zusatz.
  try {
    await Promise.all([
      mailSenden({
        to: vars.MAIL_TO,
        reply_to: email,
        subject: `Neue Anfrage über die Website: ${name}`,
        html: interneMail({ name, email, telefon, nachricht, herkunft, zeit: new Date().toLocaleString('de-DE') }),
      }),
      mailSenden({
        to: email,
        subject: 'Deine Anfrage ist angekommen',
        html: bestaetigungsMail({ name }),
      }),
    ]);
  } catch (fehler) {
    // Fehlercode des Mail Service steht im Log, z. B. ses_sandbox, domain_not_verified, rate_limited
    console.error('Mailversand fehlgeschlagen', fehler);
    return antwort(502, { fehler: `Die Anfrage konnte nicht versendet werden. ${KONTAKTWEG}` });
  }

  return antwort(200, { ok: true });
};

function antwort(status: number, koerper: unknown) {
  return new Response(JSON.stringify(koerper), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}

/** Origin oder Referer muessen zur eigenen Domain gehoeren. */
function herkunftErlaubt(request: Request, site: URL | undefined) {
  const eigene = new Set([new URL(request.url).host]);
  if (site) eigene.add(site.host);

  const quelle = request.headers.get('origin') ?? request.headers.get('referer');
  if (!quelle) return false; // ein Browserformular sendet immer eines von beiden
  try {
    return eigene.has(new URL(quelle).host);
  } catch {
    return false;
  }
}

/**
 * Turnstile serverseitig pruefen. Fehlt das Geheimnis, wird nur in der lokalen Entwicklung
 * durchgelassen. In der Produktion faellt die Pruefung zu, statt still zu oeffnen.
 */
async function turnstileGueltig(token: string | undefined, geheim: string | undefined, ip?: string) {
  if (!geheim) {
    if (import.meta.env.DEV) return true;
    console.error('TURNSTILE_SECRET_KEY fehlt, Anfrage abgewiesen');
    return false;
  }
  if (!token) return false;

  const pruefung = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ secret: geheim, response: token, remoteip: ip }),
  });
  const ergebnis = (await pruefung.json()) as { success: boolean };
  return ergebnis.success === true;
}

type Mail = {
  to: string | string[];
  subject: string;
  html: string;
  reply_to?: string;
  /** Hoechstens 5 Anhaenge, je 5 MB und zusammen 10 MB, content als Base64 */
  attachments?: { filename: string; content: string; content_type?: string }[];
};

/** Versand ueber den That's it. Mail Service (POST /v1/send). Wirft bei jedem Fehler. */
async function mailSenden(mail: Mail) {
  const basis = String(vars.MAIL_SERVICE_URL).trim().replace(/\/+$/, '');
  const res = await fetch(`${/^https?:\/\//i.test(basis) ? basis : `https://${basis}`}/v1/send`, {
    method: 'POST',
    headers: { authorization: `Bearer ${vars.MAIL_SERVICE_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: vars.MAIL_FROM, ...mail }),
  });
  if (!res.ok) {
    const daten = (await res.json().catch(() => ({}))) as { error?: string; message?: string };
    throw new Error(`Mail Service ${res.status} ${daten.error ?? ''} ${daten.message ?? ''}`.trim());
  }
}
