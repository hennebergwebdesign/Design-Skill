/*
  mail-service-einrichten.test.mjs — prüft das Einrichtungsskript gegen einen lokalen Fake Server.

      node --test 'scripts/tests/*.test.mjs'

  Wichtig sind die Zusagen, nicht der Normalfall: nichts doppelt anlegen, kein DNS Schreiben ohne
  Freigabe, geschützte Domains abweisen, den Key nie ausgeben.
*/
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { domainGesperrt, domainGueltig } from '../mail-service-einrichten.mjs';

const SKRIPT = fileURLToPath(new URL('../mail-service-einrichten.mjs', import.meta.url));
const aufrufe = [];
let zustand;
let server;
let url;

const frisch = () => ({ tenants: [], domains: [] });

before(async () => {
  zustand = frisch();
  server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      const b = body ? JSON.parse(body) : {};
      aufrufe.push(`${req.method} ${req.url}${b.confirm ? ' confirm' : ''}`);
      const ok = (o, s = 200) => (res.writeHead(s, { 'content-type': 'application/json' }), res.end(JSON.stringify(o)));
      if (req.url === '/admin/tenants' && req.method === 'GET') return ok({ tenants: zustand.tenants });
      if (req.url === '/admin/tenants' && req.method === 'POST') {
        const t = { id: `t${zustand.tenants.length + 1}`, name: b.name };
        zustand.tenants.push(t);
        return ok(t, 201);
      }
      if (req.url === '/admin/domains') return ok({ domains: zustand.domains });
      if (req.url === '/v1/domains' && req.method === 'POST') {
        const d = { id: `d${zustand.domains.length + 1}`, domain: b.domain, tenant_id: b.tenant_id, tenant: 'x', ses_status: 'pending', from_default: b.from_default };
        zustand.domains.push(d);
        return ok({ domain: d, dns_records: [] }, 201);
      }
      if (/^\/v1\/domains\/[\w-]+\/dns$/.test(req.url)) {
        if (b.confirm) return ok({ mode: 'applied', applied: [{}, {}], conflicts: [] });
        return ok({ mode: 'preview', plan_hash: 'hash123', plan: [{ action: 'create', type: 'CNAME', name: 'a._domainkey', content: 'x' }] });
      }
      if (req.url === '/admin/keys') return ok({ id: 'k1', key: 'ti_geheim_TESTKEY' }, 201);
      ok({}, 404);
    });
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  url = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

const lauf = (...args) =>
  new Promise((resolve) => {
    import('node:child_process').then(({ spawn }) => {
      const p = spawn('node', [SKRIPT, ...args], { env: { ...process.env, MAIL_SERVICE_URL: url } });
      let out = '', err = '';
      p.stdout.on('data', (c) => (out += c));
      p.stderr.on('data', (c) => (err += c));
      p.on('close', (status) => resolve({ status, out, err }));
    });
  });

test('geschützte Domains werden abgewiesen, ohne den Dienst zu fragen', async () => {
  assert.equal(domainGesperrt('thatsit.marketing'), true);
  assert.equal(domainGesperrt('mail.thatsit.marketing'), true);
  assert.equal(domainGesperrt('thatsitmarketing.de'), true);
  assert.equal(domainGesperrt('kunde.de'), false);
  assert.equal(domainGueltig('kunde.de'), true);
  assert.equal(domainGueltig('kunde'), false);
  const n = aufrufe.length;
  const r = await lauf('anlegen', '--kunde', 'X', '--domain', 'shop.thatsit.marketing');
  assert.equal(r.status, 1);
  assert.equal(aufrufe.length, n);
});

test('anlegen: legt nichts doppelt an und schreibt kein DNS', async () => {
  zustand = frisch();
  aufrufe.length = 0;
  let r = await lauf('anlegen', '--kunde', 'Kunde GmbH', '--domain', 'kunde.de');
  assert.equal(r.status, 0, r.err);
  assert.match(r.out, /plan_hash: hash123/);
  r = await lauf('anlegen', '--kunde', 'kunde gmbh', '--domain', 'kunde.de');
  assert.equal(r.status, 0, r.err);
  assert.match(r.out, /nichts doppelt angelegt/);
  assert.equal(zustand.tenants.length, 1);
  assert.equal(zustand.domains.length, 1);
  assert.equal(aufrufe.filter((a) => a.endsWith('confirm')).length, 0);
});

test('anlegen --trocken schreibt gar nichts', async () => {
  zustand = frisch();
  const r = await lauf('anlegen', '--kunde', 'Neu GmbH', '--domain', 'neu.de', '--trocken');
  assert.equal(r.status, 0, r.err);
  assert.equal(zustand.tenants.length, 0);
  assert.equal(zustand.domains.length, 0);
});

test('dns verlangt die Freigabe', async () => {
  zustand = frisch();
  await lauf('anlegen', '--kunde', 'K', '--domain', 'kunde.de');
  let r = await lauf('dns', '--domain', 'kunde.de');
  assert.equal(r.status, 2);
  r = await lauf('dns', '--domain', 'kunde.de', '--freigabe', 'hash123');
  assert.equal(r.status, 0, r.err);
  assert.match(r.out, /2 Änderung/);
});

test('schluessel: nur bei verified, Key nie in der Ausgabe', async () => {
  zustand = frisch();
  await lauf('anlegen', '--kunde', 'K', '--domain', 'kunde.de');
  const ordner = mkdtempSync(join(tmpdir(), 'mail-'));
  const datei = join(ordner, '.dev.vars');
  try {
    let r = await lauf('schluessel', '--domain', 'kunde.de', '--dev-vars', datei);
    assert.equal(r.status, 1, 'pending darf keinen Key bekommen');
    zustand.domains[0].ses_status = 'verified';
    r = await lauf('schluessel', '--domain', 'kunde.de', '--dev-vars', datei);
    assert.equal(r.status, 0, r.err);
    assert.ok(!r.out.includes('TESTKEY') && !r.err.includes('TESTKEY'));
    assert.match(readFileSync(datei, 'utf8'), /MAIL_SERVICE_KEY=ti_geheim_TESTKEY/);
    r = await lauf('schluessel', '--domain', 'kunde.de');
    assert.equal(r.status, 2, 'ohne Ablageort kein Key');
  } finally {
    rmSync(ordner, { recursive: true, force: true });
  }
});

test('variablen nennt wrangler.jsonc und warnt vor dem Dashboard', async () => {
  zustand = frisch();
  await lauf('anlegen', '--kunde', 'K', '--domain', 'kunde.de');
  const r = await lauf('variablen', '--domain', 'kunde.de', '--an', 'chef@kunde.de');
  assert.equal(r.status, 0, r.err);
  assert.match(r.out, /"MAIL_FROM": "anfrage@kunde.de"/);
  assert.match(r.out, /nicht im Cloudflare Dashboard/);
});
