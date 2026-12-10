/* stil.js der Vorlage "Mittelständischer Leistungsbetrieb mit Fachbereichen und Direktkontakt".
   Ergänzt bewegung.js, ersetzt nichts. Ohne JavaScript bleibt alles bedienbar: Anker führen zum Bereich, das Formular hat ein Auswahlfeld. */
(() => {
  const feld = document.getElementById('f-bedarf');

  // 1. Bedarf vorwählen: Knöpfe und Links mit data-bedarf setzen das Auswahlfeld im Formular, der Sprung zum Formular bleibt ein normaler Anker
  document.querySelectorAll('[data-bedarf]').forEach((a) => a.addEventListener('click', () => {
    if (feld) feld.value = a.dataset.bedarf;
  }));

  // 2. Formular ohne Versand: zeigt nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) { m.hidden = false; m.focus(); }
  }));
})();
