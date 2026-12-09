/* stil.js der Vorlage "Café und Gastro mit Standorten und Gutschein": Gutscheinbetrag, heutiger Tag in den Öffnungszeiten, Formulare ohne Versand.
   Ergänzt bewegung.js, ersetzt nichts. Ohne JavaScript steht der Gutschein mit allen Beträgen im Text und die Zeiten ohne Markierung. */
(() => {
  // 1. Gutschein: Betrag wählen, Karte und Kaufknopf folgen (aria-pressed)
  document.querySelectorAll('[data-gutschein]').forEach((box) => {
    const knoepfe = [...box.querySelectorAll('[data-betrag]')];
    const zeige = box.querySelector('[data-betrag-zeige]');
    const kauf = box.querySelector('[data-betrag-kauf]');
    if (!knoepfe.length) return;
    const setze = (k) => {
      knoepfe.forEach((x) => x.setAttribute('aria-pressed', String(x === k)));
      if (zeige) zeige.textContent = k.dataset.betrag;
      if (kauf) kauf.textContent = `Gutschein kaufen`;
      box.dataset.gewaehlt = k.dataset.betrag;
    };
    knoepfe.forEach((k) => k.addEventListener('click', () => setze(k)));
    setze(knoepfe[1] || knoepfe[0]);
  });

  // 2. Heutiger Tag: Zeile der Öffnungszeiten, deren data-tage (0 = Sonntag) den heutigen Tag enthält, bekommt die Markierung
  const heute = new Date().getDay();
  document.querySelectorAll('[data-tage]').forEach((z) => {
    if (z.dataset.tage.split(',').map(Number).includes(heute)) {
      z.classList.add('ist-heute');
      const m = z.querySelector('[data-heute]');
      if (m) m.hidden = false;
    }
  });

  // 3. Formulare ohne Versand: zeigen nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
