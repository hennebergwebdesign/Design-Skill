---
id: schrittfolge-mit-verbtiteln-und-linie
name: Schrittfolge mit Verben als Titel und einer Linie dazwischen
kategorie: process
sektionstyp: [process]
tags: [schritte, linie, zickzack, verbtitel]
stil: [clean, refined]
branchenbezug: [handwerk, beratung, bildung]
ux_zweck: der Ablauf zeigt Fortschritt und Reihenfolge, ohne dass Nummern in Kreisen tragen müssen
conversion_zweck: nimmt die Angst vor dem Aufwand, die Linie zeigt, wie nah das Ziel ist
responsiv: unbekannt, bei den Vorlagen untereinander mit durchgehender Linie gebaut
komplexitaet: mittel
barrierefreiheit: Die Reihenfolge steht im Quelltext als geordnete Liste, die Linie ist Schmuck und aria-hidden, bei reduzierter Bewegung ist sie ganz gezeichnet
verwandt: [schritte-auf-bildgrund, zeitachse-mit-stehendem-bild]
quelle_url: https://maro-gt.de/
quelle_erfasst: 2026-12-08
konfidenz: mittel
freigabe: global
aufgenommen: 2026-12-08
---

# Schrittfolge mit Verben und einer Linie

## Prinzip

Drei bis fünf Schritte stehen als Karten im Zickzack links und rechts einer durchgehenden Linie, die sich beim Scrollen füllt. Der Titel ist das Verb des Schritts ("Anfragen", "Aufmaß", "Einbau"), die Nummer ist Ordnung neben dem Verb. Eine Hinweisbox im ersten Schritt nimmt den Einwand (Kosten, Aufwand) vorweg. Eine Unterzeile über der Folge entfällt.

## Warum es wirkt

Eine Linie zeigt Fortschritt, eine Nummer zählt nur. Verben sagen, was der Besucher tut oder bekommt, Nummern in Kreisen sagen nur, dass es mehrere Schritte gibt.

## Belege

| Aussage | Beleg |
|---|---|
| vier Karten im Zickzack mit dicker Verbindungslinie, Ziffer als Eckscheibe | beobachtet, maro-gt.de (t128) |
| fünf Schritte um eine Mittellinie, Hinweiskasten im ersten Schritt | beobachtet, meinhold-consulting.de (t130) |
| drei Schritte mit verbindender Linie und Punkten | beobachtet, lu-optimal.de (t129) |
| Wirkung auf die Conversion | unbekannt, nicht gemessen |

## Umsetzung

- Geordnete Liste im Quelltext, Linie als Zierelement mit `aria-hidden`.
- Füllen der Linie über Scrollfortschritt, bei reduzierter Bewegung vollständig gezeichnet, ohne JavaScript ebenfalls.
- Höchstens fünf Schritte, je Schritt Titel mit Verb und ein Satz.
- Danach dieselbe Hauptaktion wie im Rest der Seite.

## Was nicht übernommen wird

Text, Zeichnung, Farbe und Marke der Referenzen. Feste Zusagen zu Fristen oder Preisen der Referenzen sind nicht übernommen und rechtlich nicht geprüft.
