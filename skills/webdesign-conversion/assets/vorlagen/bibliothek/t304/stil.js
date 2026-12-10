/* stil.js der Vorlage "Förderseite mit Rechner": Rechner in drei Schritten mit Ergebnisspanne. Ergänzt bewegung.js, ersetzt nichts.
   Ohne JavaScript stehen alle drei Fragen untereinander, das Ergebnis bleibt verborgen, die Tabelle darunter nennt dieselben Quoten.
   Die Zahlen sind Beispielwerte (angenommene Kurskosten, Quoten aus der Beispieltabelle) und vor Livegang gegen die Rechtslage zu prüfen. */
(() => {
  const KOSTEN_JE_PERSON = 28800;
  document.querySelectorAll('[data-rechner]').forEach((form) => {
    const schritte = [...form.querySelectorAll('[data-rschritt]')];
    const balken = [...form.querySelectorAll('.rechner__stufen i')];
    const zurueck = form.querySelector('[data-rechner-zurueck]');
    const weiter = form.querySelector('[data-rechner-weiter]');
    const ergebnis = form.querySelector('[data-rechner-ergebnis]');
    const kopfText = form.querySelector('[data-rechner-schritt]');
    let n = 0;
    const gewaehlt = (s) => s.querySelector('input:checked');
    const zeige = () => {
      schritte.forEach((s, i) => { s.hidden = i !== n; });
      balken.forEach((b, i) => b.classList.toggle('an', i <= n));
      kopfText.textContent = `Schritt ${n + 1} von ${schritte.length}`;
      zurueck.hidden = n === 0;
      ergebnis.hidden = true;
      weiter.hidden = false;
      weiter.textContent = n === schritte.length - 1 ? 'Schätzung anzeigen' : 'Weiter';
    };
    const rechne = () => {
      const quote = Math.min(100, Number(gewaehlt(schritte[0]).value) + Number(gewaehlt(schritte[2]).value));
      const personen = Number(gewaehlt(schritte[1]).value);
      const summe = Math.round(KOSTEN_JE_PERSON * personen * quote / 100);
      form.querySelector('[data-rechner-wert]').textContent = summe.toLocaleString('de-DE') + ' €';
      form.querySelector('[data-rechner-text]').textContent = `Bis zu ${quote} % von ${(KOSTEN_JE_PERSON * personen).toLocaleString('de-DE')} € Kurskosten, Beispielrechnung ohne Gewähr.`;
      schritte.forEach((s) => { s.hidden = true; });
      ergebnis.hidden = false;
      weiter.hidden = true;
      kopfText.textContent = 'Ergebnis';
    };
    weiter.addEventListener('click', () => {
      if (!gewaehlt(schritte[n])) { schritte[n].querySelector('legend').scrollIntoView({ block: 'center' }); return; }
      if (n === schritte.length - 1) { rechne(); return; }
      n += 1; zeige();
    });
    zurueck.addEventListener('click', () => { if (!ergebnis.hidden) { ergebnis.hidden = true; } else { n -= 1; } zeige(); });
    zeige();
  });
})();
