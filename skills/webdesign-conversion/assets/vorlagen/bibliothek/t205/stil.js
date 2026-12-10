/* stil.js der Vorlage "Praxis mit zwei Zielgruppen und Termin": Ablauf wählen, Anfrageart schaltet Knopf und Zusatzfeld, Formular ohne Versand.
   Ergänzt bewegung.js, ersetzt nichts. Ohne JavaScript stehen beide Abläufe untereinander, das Formular bleibt vollständig nutzbar. */
(() => {
  // 1. Ablauf: ein Weg sichtbar, die Knöpfe schalten um (aria-pressed)
  document.querySelectorAll('[data-tabs]').forEach((box) => {
    const tafeln = [...box.querySelectorAll('[data-tab-tafel]')];
    const knoepfe = [...box.querySelectorAll('[data-tab-wahl]')];
    if (!tafeln.length || !knoepfe.length) return;
    const setze = (n) => {
      tafeln.forEach((t) => { t.hidden = t.dataset.tabTafel !== String(n); });
      knoepfe.forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.tabWahl === String(n))));
    };
    knoepfe.forEach((k) => k.addEventListener('click', () => setze(k.dataset.tabWahl)));
    setze(0);
  });

  // 2. Anfrageart: Knopftext folgt der Wahl, die Einrichtung wird bei Institution Pflicht
  document.querySelectorAll('[data-anfrage]').forEach((f) => {
    const knopf = f.querySelector('[data-anfrage-knopf]');
    const amt = f.querySelector('#f-amt');
    const setze = (art) => {
      if (knopf) knopf.textContent = art === 'institution' ? 'Fallanfrage stellen' : 'Termin anfragen';
      if (amt) amt.required = art === 'institution';
    };
    f.querySelectorAll('[data-anfrage-wahl]').forEach((r) => r.addEventListener('change', () => setze(r.value)));
  });

  // 3. Die Knöpfe der Seite wählen die passende Anfrageart vor
  document.querySelectorAll('a[data-art]').forEach((a) => a.addEventListener('click', () => {
    const r = document.querySelector(`[data-anfrage-wahl][value="${a.dataset.art}"]`);
    if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  }));

  // 4. Formular ohne Versand: zeigt nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
