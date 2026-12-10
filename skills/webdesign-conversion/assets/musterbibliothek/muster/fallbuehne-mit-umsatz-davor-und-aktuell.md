---
id: fallbuehne-mit-umsatz-davor-und-aktuell
name: Fallbühne: ein großer Fall, Reiter für weitere, Umsatz davor und aktuell
kategorie: cases
sektionstyp: [cases, testimonials]
tags: [fallbuehne, reiter, umsatz, davor-danach, zahl]
stil: [clean, expressive]
branchenbezug: [beratung, agentur, coaching]
ux_zweck: Ein Fall trägt die Seite, die Reiter zeigen, dass es mehrere gibt, und der Weg von X nach Y macht das Ergebnis ablesbar
conversion_zweck: verbindet Gesicht, Satz und Zahl zu einem belegten Ergebnis und führt von dort zum Gespräch
responsiv: unbekannt, nur HTML Stand und Sektionsbilder bei 1440 Pixel erfasst
komplexitaet: mittel
barrierefreiheit: Die Reiter sind echte Schaltflächen (button) mit aria-selected, Tastatur mit Pfeiltasten, ohne JavaScript stehen alle Fälle untereinander
verwandt: [fallstudienliste-mit-tags, kennzahl-mit-eigenem-diagramm]
quelle_url: https://agentur-consulting.de/
quelle_erfasst: 2026-12-10
konfidenz: niedrig
freigabe: global
aufgenommen: 2026-12-10
---

# Fallbühne: ein großer Fall, Reiter für weitere, Umsatz davor und aktuell

## Prinzip

Eine große Karte zeigt Foto, ein Zitat, Marken zur Art des Falls und den Weg "vorher durchgestrichen, jetzt in Gold". Daneben oder darunter wechseln Reiter den Fall. Die Zahl steht groß, die Bezugsgröße (Zeitraum, Messgröße) direkt darunter.

## Warum es wirkt

Eine einzelne Zahl ohne Kontext ist nicht glaubwürdig, eine Zahl mit Ausgangswert, Zeitraum und Gesicht schon. Die Bühne spart Höhe, weil nur ein Fall zugleich sichtbar ist, und die Reiter machen die Menge der Fälle sichtbar, ohne sie auszubreiten.

## Belege

| Aussage | Beleg |
|---|---|
| Fälle als eigener Abschnitt vor den Stimmen | beobachtet, Startseite, Abschnitt Case Studies mit 10 Bildern |
| Fallseiten mit Zahlen von X auf Y | beobachtet, /cases mit Angaben wie 5 K, 50 K, 40 k |
| Wechsel über Reiter und die Darstellung "davor durchgestrichen" | abgeleitet, eigene Mechanik in t301, nicht an der Referenz gemessen |
| Wirkung auf Anfragen | unbekannt |
| Verhalten bei 390 Pixel | unbekannt |

## Umsetzung

- Reiter als `button role="tab"` mit `aria-selected`, Fälle als `role="tabpanel"`, bei fehlendem JavaScript alle Fälle sichtbar.
- Zahlen nur mit Beleg, Zeitraum und Freigabe, darunter der Hinweis auf Einzelfälle (§ 5 UWG).
- Gold nur für die aktuelle Zahl, der alte Wert bleibt grau und durchgestrichen.
- Mobil: Reiter als wischbare Reihe über der Karte.
- Umgesetzt in Vorlage t301 der Template Bibliothek.

## Was nicht übernommen wird

Fälle, Namen, Zahlen und Bilder der Referenz. Die Beispielfälle im Muster sind erfunden und als Beispiel gekennzeichnet.
