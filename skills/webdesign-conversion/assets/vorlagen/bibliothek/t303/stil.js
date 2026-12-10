/* stil.js der Vorlage "Lead Magnet Seite": Quiz mit Schritten, Formulare ohne Versand.
   Ergänzt bewegung.js, ersetzt nichts. Ohne JavaScript stehen alle Quizschritte untereinander. */
(() => {
  const reduziert = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Quiz: ein Schritt sichtbar, Weiter erst nach einer Antwort, am Ende Absenden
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

  // 2. Formulare ohne Versand: zeigen nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
