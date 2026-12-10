/* stil.js der Vorlage "Beratung mit Erstgespräch und Anbietervergleich": Vergleichszeilen laufen nacheinander ein, Formular ohne Versand.
   Ergänzt bewegung.js, ersetzt nichts. Ohne JavaScript und bei reduzierter Bewegung steht alles sofort sichtbar da. */
(() => {
  const reduziert = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Vergleich: Zeilen erscheinen nacheinander, sobald die Tabelle sichtbar wird
  document.querySelectorAll('.tabelle').forEach((t) => {
    t.querySelectorAll('tbody tr').forEach((z, i) => z.style.setProperty('--z', i));
    if (reduziert || !('IntersectionObserver' in window)) { t.classList.add('ist-da'); return; }
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { t.classList.add('ist-da'); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(t);
  });

  // 2. Formulare ohne Versand: zeigen nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
