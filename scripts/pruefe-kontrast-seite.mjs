#!/usr/bin/env node
/*
  pruefe-kontrast-seite.mjs — misst den Kontrast jedes sichtbaren Textes auf der gerenderten Seite.

  WARUM ES DIESES SKRIPT GIBT
  `pruefe-kontrast.mjs` prüft nur die Token Paare aus tokens.css. Ob ein Text auf der Seite wirklich
  lesbar ist, entscheidet sich erst im Browser: Text über einem Foto mit Overlay, Text auf einer
  Hover Fläche, Text in einer Sektion, die ihre Farbe von einem Elternelement erbt. Ein Token Paar
  kann bestehen, und die Überschrift auf dem Heldfoto fällt trotzdem durch.

  WAS GEMESSEN WIRD
    1. Jeder sichtbare Text: Vordergrundfarbe gegen die tatsächliche Hintergrundfläche (der erste
       deckende Hintergrund in der Elternkette, Transparenz wird verrechnet).
    2. Liegt ein Bild oder Video unter dem Text (Foto im Held, Karte mit Bildhintergrund), wird
       der Text im Screenshot ausgeblendet und die Pixel unter dem Textkasten werden gemessen.
       Bewertet wird der ungünstige Rand (5. Perzentil), nicht der Durchschnitt, weil ein Overlay
       an der hellsten Stelle des Fotos reißt.
    Fixierte und sticky Elemente (Kopf, untere Leiste) haben eine eigene deckende Fläche und werden gegen diese gemessen, nicht gegen die Pixel dahinter.
    3. Schwellen nach WCAG 2.2: 4,5 zu 1, bei großer Schrift (ab 24 px oder ab 18,66 px fett) 3 zu 1.

  Bildoverlays und Verläufe sind Schwarz (pruefe-geschmack.mjs, Regel 23). Dieses Skript misst, ob
  das gewählte Overlay dunkel genug ist.

  AUFRUF
    node scripts/pruefe-kontrast-seite.mjs <url> [<url> ...] [--breiten 1440,390]

  EXIT
    0 = alles bestanden · 1 = Befund · 2 = Aufrufproblem
*/

import { playwrightLaden, chromiumStarten, BrowserFehler, PLAYWRIGHT_FEHLT } from './lib/browser.mjs';

const args = process.argv.slice(2);
const bi = args.indexOf('--breiten');
const breiten = (bi !== -1 ? args[bi + 1] : '1440,390').split(',').map(Number);
const urls = args.filter((a, i) => !a.startsWith('--') && (bi === -1 || i !== bi + 1));
if (!urls.length) {
  console.error('Aufruf: node scripts/pruefe-kontrast-seite.mjs <url> [--breiten 1440,390]');
  process.exit(2);
}

const pw = await playwrightLaden();
if (!pw) { console.error(PLAYWRIGHT_FEHLT); process.exit(2); }

/* Läuft IM Browser: sammelt Textkästen mit Farbe, Hintergrund und Bildüberlappung. */
function sammeln() {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const t = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);
    return [t[0], t[1], t[2], t.length > 3 ? t[3] : 1];
  };
  const mischen = (v, h) => v.slice(0, 3).map((k, i) => Math.round(k * v[3] + h[i] * (1 - v[3])));
  const selektor = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) return s + '#' + el.id;
    if (el.className && typeof el.className === 'string') s += '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.');
    return s;
  };
  const bilder = [...document.querySelectorAll('img, video, picture, canvas')].map((b) => ({ b, r: b.getBoundingClientRect() })).filter((x) => x.r.width > 0);
  const aus = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const gesehen = new Set();
  while (walker.nextNode()) {
    const knoten = walker.currentNode;
    if (!knoten.textContent.trim()) continue;
    const el = knoten.parentElement;
    if (!el || gesehen.has(el) || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName)) continue;
    gesehen.add(el);
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    let unsichtbar = false;
    for (let p = el; p; p = p.parentElement) if (parseFloat(getComputedStyle(p).opacity) === 0) { unsichtbar = true; break; }
    if (unsichtbar) continue;
    const range = document.createRange();
    range.selectNodeContents(knoten);
    const r = range.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    if (r.right < 0 || r.left > innerWidth + 1 || r.bottom < -50) continue;
    if (el.closest('[hidden], [aria-hidden="true"], .honig, .sr-only')) continue;
    const fg = parse(cs.color);
    if (!fg) continue;
    // Hintergrund: erster deckender Wert der Elternkette, Zwischenschichten werden verrechnet
    const stapel = [];
    let hg = null;
    for (let p = el; p; p = p.parentElement) {
      const bc = parse(getComputedStyle(p).backgroundColor);
      if (bc && bc[3] > 0) { stapel.push(bc); if (bc[3] >= 0.99) { hg = bc.slice(0, 3); break; } }
    }
    if (!hg) hg = [255, 255, 255];
    for (let i = stapel.length - 1; i >= 0; i--) if (stapel[i][3] < 0.99) hg = mischen(stapel[i], hg);
    const rot = fg[3] < 1 ? mischen(fg, hg) : fg.slice(0, 3);
    const ueberBild = bilder.some(({ b, r: br }) => !b.contains(el) && !el.contains(b) && br.left < r.right && br.right > r.left && br.top < r.bottom && br.bottom > r.top);
    const px = parseFloat(cs.fontSize);
    const fett = parseInt(cs.fontWeight, 10) >= 700;
    aus.push({ sel: selektor(el), text: knoten.textContent.trim().slice(0, 40), fg: rot, bg: hg, ueberBild, gross: px >= 24 || (px >= 18.66 && fett),
      x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, fix: (() => { for (let q = el; q; q = q.parentElement) if (['fixed', 'sticky'].includes(getComputedStyle(q).position)) return true; return false; })() });
  }
  return aus;
}

const lum = ([r, g, b]) => {
  const k = [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * k[0] + 0.7152 * k[1] + 0.0722 * k[2];
};
const verhaeltnis = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };

/* Läuft IM Browser: liest die Pixel eines Screenshots (Base64) und gibt sie als flache Liste zurück. */
async function pixelLesen(base64) {
  const img = new Image();
  await new Promise((ok, fail) => { img.onload = ok; img.onerror = fail; img.src = 'data:image/png;base64,' + base64; });
  const c = document.createElement('canvas');
  c.width = img.width; c.height = img.height;
  const x = c.getContext('2d');
  x.drawImage(img, 0, 0);
  return Array.from(x.getImageData(0, 0, c.width, c.height).data);
}

let browser;
try { browser = await chromiumStarten(pw.chromium); } catch (e) { if (!(e instanceof BrowserFehler)) throw e; console.error(e.message); process.exit(2); }

let befunde = 0;
let geprueft = 0;
for (const url of urls) {
  for (const breite of breiten) {
    const ctx = await browser.newContext({ viewport: { width: breite, height: breite < 700 ? 844 : 900 }, isMobile: breite < 700, hasTouch: breite < 700 });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    // Bewegung zuerst beruhigen: smooth scroll ließe den Seitenanfang beim Messen noch wandern
    await page.addStyleTag({ content: '*{scroll-behavior:auto !important;transition:none !important;animation:none !important}' });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } scrollTo(0, 0); });
    await page.waitForTimeout(200);
    const texte = await page.evaluate(sammeln);
    const befund = [];
    const bildtexte = texte.filter((t) => t.ueberBild && !t.fix);

    for (const t of texte) {
      geprueft++;
      if (t.ueberBild && !t.fix) continue;
      const v = verhaeltnis(t.fg, t.bg);
      const soll = t.gross ? 3 : 4.5;
      if (v < soll) befund.push({ ...t, v, soll, art: 'Fläche' });
    }

    if (bildtexte.length) {
      await page.addStyleTag({ content: '*{color:transparent !important;text-shadow:none !important;-webkit-text-fill-color:transparent !important}' });
      for (const t of bildtexte) {
        await page.evaluate((y) => scrollTo(0, Math.max(0, y - 200)), t.y);
        await page.waitForTimeout(60);
        const box = await page.evaluate(({ x, y }) => ({ x: x - scrollX, y: y - scrollY }), t);
        const clip = { x: Math.max(0, Math.floor(box.x)), y: Math.max(0, Math.floor(box.y)), width: Math.max(2, Math.floor(t.w)), height: Math.max(2, Math.floor(t.h)) };
        const vp = page.viewportSize();
        if (clip.y + clip.height > vp.height || clip.x + clip.width > vp.width) { clip.height = Math.min(clip.height, vp.height - clip.y); clip.width = Math.min(clip.width, vp.width - clip.x); }
        if (clip.height < 2 || clip.width < 2) continue;
        const png = (await page.screenshot({ clip })).toString('base64');
        const daten = await page.evaluate(pixelLesen, png);
        const werte = [];
        for (let i = 0; i < daten.length; i += 4) werte.push(verhaeltnis(t.fg, [daten[i], daten[i + 1], daten[i + 2]]));
        werte.sort((a, b) => a - b);
        const v = werte[Math.floor(werte.length * 0.05)] ?? werte[0];
        const soll = t.gross ? 3 : 4.5;
        if (v < soll) befund.push({ ...t, v, soll, art: 'Bild' });
      }
    }

    console.log(`${url} bei ${breite} px: ${texte.length} Textkästen, ${bildtexte.length} über Bildern`);
    const einmalig = new Map();
    for (const b of befund) { const k = b.sel + '|' + b.text; if (!einmalig.has(k)) einmalig.set(k, b); }
    for (const b of einmalig.values()) {
      befunde++;
      console.log(`  FEHLER  ${b.v.toFixed(2)}:1 (soll ${b.soll})  ${b.art}  ${b.sel}  „${b.text}“  Text rgb(${b.fg.join(',')})`);
    }
    await ctx.close();
  }
}
await browser.close();

console.log(befunde ? `\n${befunde} Textstellen unter der Schwelle.` : `\nKontrast bestanden (${geprueft} Textkästen gemessen).`);
console.log('Nicht gemessen: Text in Bildern, Zustände nach Hover oder Fokus, Text hinter geschlossenen Menüs.');
process.exit(befunde ? 1 : 0);
