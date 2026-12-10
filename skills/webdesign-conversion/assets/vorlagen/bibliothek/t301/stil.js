/* stil.js der Vorlage "Beratung Startseite": Fallwechsel, Stimmenspur mit Zähler, Quiz mit Schritten, Formulare ohne Versand.
   Ergänzt bewegung.js, ersetzt nichts. Ohne JavaScript stehen alle Fälle und alle Quizschritte untereinander, die Spur bleibt per Wischen und Tastatur bedienbar. */
(() => {
  const reduziert = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Fallbühne: ein Fall sichtbar, die Reiter schalten um (aria-pressed)
  document.querySelectorAll('[data-fallbuehne]').forEach((box) => {
    const faelle = [...box.querySelectorAll('[data-fall]')];
    const knoepfe = [...box.querySelectorAll('[data-fall-wahl]')];
    const setze = (n) => {
      faelle.forEach((f) => { f.hidden = f.dataset.fall !== String(n); });
      knoepfe.forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.fallWahl === String(n))));
    };
    knoepfe.forEach((k) => k.addEventListener('click', () => setze(k.dataset.fallWahl)));
    setze(0);
  });

  // 2. Spur: Pfeile scrollen um eine Karte, Zähler folgt der Position
  document.querySelectorAll('[data-spur]').forEach((spur) => {
    const wurzel = spur.closest('section') || document;
    const karten = [...spur.children];
    const schritt = () => { const k = spur.firstElementChild; return k ? k.getBoundingClientRect().width + 16 : 300; };
    const gehe = (r) => spur.scrollBy({ left: r * schritt(), behavior: reduziert ? 'auto' : 'smooth' });
    wurzel.querySelector('[data-spur-zurueck]')?.addEventListener('click', () => gehe(-1));
    wurzel.querySelector('[data-spur-weiter]')?.addEventListener('click', () => gehe(1));
    const nr = wurzel.querySelector('[data-spur-nr]');
    const summe = wurzel.querySelector('[data-spur-summe]');
    const zwei = (n) => String(n).padStart(2, '0');
    if (summe) summe.textContent = zwei(karten.length);
    if (nr) spur.addEventListener('scroll', () => { nr.textContent = zwei(Math.min(karten.length, Math.round(spur.scrollLeft / schritt()) + 1)); }, { passive: true });
  });

  // 3. Quiz: ein Schritt sichtbar, Weiter erst nach einer Antwort, am Ende Absenden
  document.querySelectorAll('[data-quiz]').forEach((form) => {
    const schritte = [...form.querySelectorAll('[data-schritt]')];
    const balken = [...form.querySelectorAll('.quiz__fortschritt i')];
    const zurueck = form.querySelector('[data-quiz-zurueck]');
    const weiter = form.querySelector('[data-quiz-weiter]');
    const senden = form.querySelector('[data-quiz-senden]');
    let n = 0;
    const zeige = () => {
      schritte.forEach((s, i) => { s.hidden = i !== n; });
      balken.forEach((b, i) => b.classList.toggle('an', i <= n));
      zurueck.hidden = n === 0;
      weiter.hidden = n === schritte.length - 1;
      senden.hidden = n !== schritte.length - 1;
      schritte[n].querySelector('input')?.focus({ preventScroll: true });
    };
    const beantwortet = () => !schritte[n].querySelector('input[type=radio]') || schritte[n].querySelector('input[type=radio]:checked');
    weiter.addEventListener('click', () => { if (!beantwortet()) { schritte[n].querySelector('legend').scrollIntoView({ block: 'center' }); return; } n += 1; zeige(); });
    zurueck.addEventListener('click', () => { n -= 1; zeige(); });
    form.querySelectorAll('input[type=radio]').forEach((r) => r.addEventListener('change', () => { if (n < schritte.length - 1) { n += 1; zeige(); } }));
    zeige();
  });

  // 4. Formulare ohne Versand: zeigen nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
