/* stil.js der Vorlage "Stufenmodell einer Weiterbildung": Pfeile der Stimmenspur und Formulare ohne Versand.
   Ergänzt bewegung.js, ersetzt nichts. Ohne JavaScript bleibt die Spur mit Tastatur und Wischen bedienbar, die Pfeile fehlen dann. */
(() => {
  const reduziert = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Waagerechte Spur: Pfeile scrollen um eine Karte
  document.querySelectorAll('[data-spur]').forEach((spur) => {
    const feld = spur.parentElement;
    const schritt = () => { const k = spur.firstElementChild; return k ? k.getBoundingClientRect().width + 16 : 300; };
    const gehe = (r) => spur.scrollBy({ left: r * schritt(), behavior: reduziert ? 'auto' : 'smooth' });
    feld.querySelector('[data-spur-zurueck]')?.addEventListener('click', () => gehe(-1));
    feld.querySelector('[data-spur-weiter]')?.addEventListener('click', () => gehe(1));
  });

  // 2. Formulare ohne Versand: zeigen nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
