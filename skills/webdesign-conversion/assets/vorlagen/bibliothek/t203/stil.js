/* stil.js der Vorlage "Hersteller mit Produktlinien, Katalog und Planungsanfrage": Linienwechsel, Anliegen vorwählen, Formular ohne Versand.
   Ergänzt bewegung.js, ersetzt nichts. Ohne JavaScript stehen alle Produktlinien untereinander, Links führen zum Formular, die Oberflächenwahl läuft über CSS. */
(() => {
  // 1. Linienwechsel: eine Tafel sichtbar, die Knöpfe schalten um (aria-pressed)
  document.querySelectorAll('[data-profil]').forEach((box) => {
    const tafeln = [...box.querySelectorAll('[data-profil-tafel]')];
    const knoepfe = [...box.querySelectorAll('[data-profil-wahl]')];
    if (!tafeln.length || !knoepfe.length) return;
    const setze = (n) => {
      tafeln.forEach((t) => { t.hidden = t.dataset.profilTafel !== String(n); });
      knoepfe.forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.profilWahl === String(n))));
    };
    knoepfe.forEach((k) => k.addEventListener('click', () => setze(k.dataset.profilWahl)));
    setze(0);
  });

  // 2. Anliegen vorwählen: Links mit data-anliegen stellen die Auswahl im Formular ein, der Sprung zum Formular bleibt ein normaler Anker
  const auswahl = document.getElementById('f-anliegen');
  if (auswahl) document.querySelectorAll('a[data-anliegen]').forEach((a) => a.addEventListener('click', () => {
    if ([...auswahl.options].some((o) => o.value === a.dataset.anliegen)) auswahl.value = a.dataset.anliegen;
  }));

  // 3. Formular ohne Versand: zeigt nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
