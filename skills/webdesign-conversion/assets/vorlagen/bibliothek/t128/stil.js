/* stil.js der Vorlage "Rahmenseite mit Kerben und Pfad": Pfad zeichnet sich beim Scrollen, Kartenspur mit Pfeilen, Formulare ohne Versand.
   Ergänzt bewegung.js, ersetzt nichts. Bei reduzierter Bewegung und ohne JavaScript steht der Pfad vollständig, die Spur bleibt per Wischen und Tastatur bedienbar. */
(() => {
  const reduziert = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Pfad des Ablaufs: Der Pfad wird von oben nach unten aufgedeckt, solange der Abschnitt durchs Bild läuft (--pfad, 0 bis 1)
  const pfad = document.querySelector('[data-pfad]');
  if (pfad && !reduziert) {
    const abschnitt = pfad.closest('section') || pfad.parentElement;
    let tick = false;
    const messen = () => {
      const r = abschnitt.getBoundingClientRect(), h = innerHeight;
      const p = Math.min(1, Math.max(0, (h * 0.8 - r.top) / Math.max(1, r.height * 0.85)));
      pfad.style.setProperty('--pfad', p.toFixed(3));
      tick = false;
    };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(messen); } }, { passive: true });
    addEventListener('resize', messen);
    messen();
  }

  // 2. Kartenspur: Pfeile scrollen um eine Karte, Pfeile sind ohne JavaScript ausgeblendet
  document.querySelectorAll('[data-spur]').forEach((spur) => {
    const feld = spur.parentElement;
    const schritt = () => { const k = spur.firstElementChild; return k ? k.getBoundingClientRect().width + 16 : 300; };
    const gehe = (r) => spur.scrollBy({ left: r * schritt(), behavior: reduziert ? 'auto' : 'smooth' });
    feld.querySelector('[data-spur-zurueck]')?.addEventListener('click', () => gehe(-1));
    feld.querySelector('[data-spur-weiter]')?.addEventListener('click', () => gehe(1));
  });

  // 3. Formulare ohne Versand: zeigen nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
