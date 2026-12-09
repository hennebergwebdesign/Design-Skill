/* stil.js der Vorlage "Planer und Handwerk mit Projektreferenzen": Projektwechsel, Lichtszenen, Formular ohne Versand.
   Ergänzt bewegung.js, ersetzt nichts. Ohne JavaScript stehen alle Projekte untereinander, die Zeichnung zeigt die Szene Essen. */
(() => {
  // 1. Projektwechsel: ein Projekt sichtbar, die Knöpfe schalten um (aria-pressed)
  document.querySelectorAll('[data-projekt]').forEach((box) => {
    const tafeln = [...box.querySelectorAll('[data-projekt-tafel]')];
    const knoepfe = [...box.querySelectorAll('[data-projekt-wahl]')];
    if (!tafeln.length || !knoepfe.length) return;
    const setze = (n) => {
      tafeln.forEach((t) => { t.hidden = t.dataset.projektTafel !== String(n); });
      knoepfe.forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.projektWahl === String(n))));
    };
    knoepfe.forEach((k) => k.addEventListener('click', () => setze(k.dataset.projektWahl)));
    setze(0);
  });

  // 2. Lichtszenen: setzt data-szene am Bild, die Lichtstärken stehen in stil.css
  const texte = {
    kochen: 'Szene Kochen: Decke, Strahler und Pendel voll, Regal gedimmt.',
    essen: 'Szene Essen: Pendel voll, Decke halb, Regal leicht.',
    abend: 'Szene Abend: Regal voll, alles andere weich.'
  };
  const bild = document.querySelector('[data-szene-bild]');
  const aus = document.querySelector('[data-szene-aus]');
  const wahl = [...document.querySelectorAll('[data-szene-wahl]')];
  wahl.forEach((k) => k.addEventListener('click', () => {
    const s = k.dataset.szeneWahl;
    if (bild) bild.dataset.szene = s;
    if (aus) aus.textContent = texte[s];
    wahl.forEach((x) => x.setAttribute('aria-pressed', String(x === k)));
  }));

  // 3. Formulare ohne Versand: zeigen nur den Hinweis, dass die Vorlage nichts sendet
  document.querySelectorAll('[data-formular]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('[data-formular-meldung]');
    if (m) m.hidden = false;
  }));
})();
