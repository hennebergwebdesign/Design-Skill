/* stil.js der Vorlage "Förderberatung fürs Handwerk": Stimmen aufklappen mit wechselnder Beschriftung, Formulare ohne Versand.
   Ergänzt bewegung.js, ersetzt nichts. Ohne JavaScript bleiben alle Stimmen aufklappbar und die Formulare unverändert. */
(() => {
  // 1. Stimmen: Beschriftung des Aufklappers folgt dem Zustand
  document.querySelectorAll('[data-stimme] details').forEach((d) => {
    const sum = d.querySelector('summary');
    const text = sum && sum.querySelector('[data-stimme-text]');
    if (!text) return;
    d.addEventListener('toggle', () => { text.textContent = d.open ? 'Weniger anzeigen' : 'Mehr lesen'; });
  });

  // 2. Formulare ohne Versand: zeigen nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
