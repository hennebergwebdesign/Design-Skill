/* stil.js der Vorlage "Prinzip Preis gegen Nutzen für Arbeitgeber": Beispielrechner und Formulare ohne Versand.
   Ergänzt bewegung.js, ersetzt nichts. Ohne JavaScript steht die Rechnung für 25 Mitarbeitende fest im HTML, der Regler ist ausgeblendet. */
(() => {
  // 1. Beispielrechner: Regler setzt Teamgröße, zwei Ausgaben und zwei Balken folgen (Beispielwerte aus data-Attributen)
  document.querySelectorAll('[data-rechner]').forEach((box) => {
    const regler = box.querySelector('[data-rechner-regler]');
    if (!regler) return;
    const preis = Number(box.dataset.preis), nutzen = Number(box.dataset.nutzen);
    const de = (n) => n.toLocaleString('de-DE', { maximumFractionDigits: 0 });
    const setze = () => {
      const n = Number(regler.value);
      box.querySelector('[data-rechner-team]').textContent = String(n);
      box.querySelector('[data-rechner-kosten]').textContent = de(n * preis);
      box.querySelector('[data-rechner-wert]').textContent = de(n * nutzen);
      regler.setAttribute('aria-valuetext', n + ' Mitarbeitende');
    };
    regler.addEventListener('input', setze);
    setze();
  });

  // 2. Formulare ohne Versand: zeigen nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
