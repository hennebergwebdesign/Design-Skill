/* stil.js der Vorlage "Fitnessstudio mit Preisanker und Probetraining": Rechner für die Erstlaufzeit, Formular ohne Versand.
   Ergänzt bewegung.js, ersetzt nichts. Ohne JavaScript steht das Ergebnis für sechs Monate im HTML, alles bleibt sichtbar. */
(() => {
  const euro = (n) => `${n.toLocaleString('de-DE')} €`;

  // 1. Rechner: Wahl der Erstlaufzeit zeigt Gesamtbetrag, Vergleichspreis und Ersparnis (Beispielpreise 12 und 24 Euro)
  document.querySelectorAll('[data-rechner]').forEach((box) => {
    const neuPreis = 12, altPreis = 24;
    const setze = (m) => {
      box.querySelector('[data-r-monate]').textContent = m === 1 ? '1 Monat' : `${m} Monaten`;
      box.querySelector('[data-r-neu]').textContent = euro(neuPreis * m);
      box.querySelector('[data-r-alt]').textContent = euro(altPreis * m);
      box.querySelector('[data-r-spar]').textContent = euro((altPreis - neuPreis) * m);
    };
    box.querySelectorAll('input[name="monate"]').forEach((r) => r.addEventListener('change', () => setze(Number(r.value))));
  });

  // 2. Formulare ohne Versand: zeigen nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
