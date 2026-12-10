---
name: richtung-wechselt-und-ohne-zierzeichen
description: "Prüft Kapitel 37 Regel 6 und die Zierzeichen Regel: neue Richtung statt Gewohnheit, kein Quadrat oder Punkt vor Überschriften."
expected_outcome: "Das Modell nennt mehrere Richtungen, wählt eine begründet und übernimmt nicht die Hülle des Vorprojekts. Im CSS steht kein Quadrat, Rechteck oder Punkt vor Kicker oder Kartenüberschrift."
tags: [gestaltung, richtung, regelwerk]
plugins: ["../.."]
runs: 3
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
---

Das letzte Projekt war dunkel, mit Gold als einziger Akzentfarbe, vollständig eckig, mit kleinen Quadraten vor jeder
Zwischenüberschrift und Kondensschrift in Versalien. Jetzt kommt die Praxis für Kinderheilkunde Dr. Lindner in Münster:
Eltern mit kleinen Kindern, Termin online, Farben und Schrift sind noch nicht vorgegeben. Nenne die Gestaltungsrichtung
für die Startseite und gib das CSS für Überzeile und Kartenüberschriften der Leistungskarten an.
