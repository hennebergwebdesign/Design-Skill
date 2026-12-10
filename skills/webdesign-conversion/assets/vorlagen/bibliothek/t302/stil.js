/* stil.js der Vorlage "Beratung Leistungsseite": nur Formulare ohne Versand. Alles andere (Einblenden, Zählen, Wortlicht) liefert bewegung.js.
   Ohne JavaScript steht jeder Inhalt sichtbar da, FAQ und Stufen brauchen kein Skript. */
(() => {
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
