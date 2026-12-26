# Offenlegung und Fortschritt

**Probieren Sie das aus:** Öffnen und schließen Sie jede Frage. Der Fortschrittsbalken und das Messgerät zeigen feste Beispielwerte; das Öffnen einer Frage startet keine Aufgabe.

Erweiterbare Details, ein Fortschrittsbalken und ein Messgerät. Sie erfahren, wie Sie Steuerelemente deklarieren, deren Grundverhalten bereits vom Browser bereitgestellt wird.

**Verwendet:** Source und natives HTML/SVG. Keine Datenbindung.

<details>
<summary>Mehr Details</summary>

**Ziel:** Erkennen Sie Verhalten, das von nativem HTML und nicht von Anwendungscode bereitgestellt wird.

**Vor dieser Lektion:** [e03 · Listen](../01-html_basics/03-lists.md), [e04 · Semantische Seite](../01-html_basics/04-semantic_page.md). 

## Lesen Sie die Seite

Jede `details` enthält eine `summary` und Antwortabsatz. Der Browser schaltet die Offenlegung um. `progress(value=70, max=100)` und `meter(value=8, max=10)` sind feste Messungen mit expliziten Beschriftungen.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und jede Logik werden im Browser ausgeführt; Python-Strings mit JavaScript werden von Python nicht ausgeführt.

## Versuchen Sie es und prognostizieren Sie das Ergebnis

1. Öffnen und schließen Sie "Was ist Source?". Die Antwort ändert die Sichtbarkeit ohne einen geschriebenen Controller.
2. Warten: Vorbereitung bleibt bei 70% und Qualität bleibt bei 8 von 10.

## Ändern Sie es und überprüfen Sie sich selbst

Fügen Sie eine weitere Frage/Antwort zum Tupel hinzu und ändern Sie den Fortschrittswert auf 80 **und** seine Beschriftung zu "Vorbereitung: 80%".

**Antwort:** eine weitere Offenlegung und ein 80%-Balken erscheinen nach dem Neuladen. Das Aktualisieren nur des Balkens würde eine irreführende Beschriftung hinterlassen; diese Phase hat keine Bindung, um sie synchron zu halten.

## Dasselbe Beispiel über Phasen hinweg

Später besucht b11 die FAQ mit `open="^.faq_open"`erneut: ein gebundenes Kontrollkästchen steuert beide Offenlegungen. Das Framework projiziert diesen einen Wert auf jede Deklaration; es ist keine Liste manueller Öffnungs-/Schließvorgänge erforderlich.

## Grenzen und nächster Schritt

Es wird keine Live-Aufgabe oder Hintergrundfortschritt gemessen. Native Offenlegung ist keine Datenbindung.

Fortfahren mit [e08 · SVG-Formen](../03-svg/01-svg_shapes.md). Die [Authoring-Referenz](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) erklärt den vollständigen Vertrag.

</details>
