# Diagramme · Wert- und Diagrammtypen

> **Was Sie lernen** — Zeigen Sie einen Wert oder eine andere Datenform als Zeilen mit einem Diagrammelement an, das eigene Parameter hat.

## Hier beginnen

- **Messgeräte:** ein Wert auf einer Nadeldrehzahlmesser, einem Fortschrittsring oder einem Halbkreisbogen. Ändern Sie den Wert, den Bereich, die Schwellwerte, die Maske und die Präsentation, und beobachten Sie, wie dieselben Daten jedes Messgerät antreiben.
- **Trichter:** Pipeline-Stufen in einem Maß, in der Reihenfolge der Zeilen.
- **Radar:** ein Polygon pro Zeile, eine Achse pro Maß.
- **Parallele Koordinaten:** eine Polylinie pro Zeile, eine vertikale Achse pro Maß.
- **Wärmekarte:** zwei Kategorien und ein Maß als Zellenfarbe.
- **Sankey:** Links von einer Quellspalte zu einer Zielspalte mit Zyklenerkennung.
- **Kerzenstab:** eine Kerze pro Zeile aus Eröffnung, Hoch, Tief und Schließung.
- **Boxplot:** ein Feld pro Zeile aus Min, Q1, Median, Q3 und Max.
- **Treemap:** ein verschachtelter Bag aus Abteilung, Team und Kostenposten als verschachtelte Rechtecke mit Drilldown.
- **Sunburst:** derselbe verschachtelte Bag als konzentrische Ringe.
- **Wenn ein Diagramm nicht gezeichnet werden kann:** entfernen Sie eine Spalte, die ein Diagramm benötigt, und lesen Sie die Mitteilung, die sie ersetzt, mit Weitere Informationen.

Die neun Diagrammseiten verwenden ein Element pro Diagrammtyp, z. B. `chartFunnel` oder `chartCandlestick` (ECharts-Engine). Jedes Element ist `chartView` mit einem festen `chartType`; seine Attribute sind die Spalten, die der Typ liest, und ein fehlender wird vom Builder abgelehnt. Jede Seite platziert ein bearbeitbares Raster neben dem Diagramm auf derselben Data Bag, sodass das Bearbeiten einer Zelle das Diagramm aktualisiert. Treemap und Sunburst lesen einen verschachtelten Bag mit `rowMode='attributes'`.

## Wie sich das Messgerät von den Diagrammelementen unterscheidet

Die Diagrammelemente, `chartView` und `chartPane` zeichnen die Zeilen eines Speichers. Das Messgerät zeichnet die Daten, auf die sie verweisen: der Knotenwert ist der Wert, geschrieben als Data-Zeiger wie `^.cpu.load` oder `^.cpu.load?percent`. Es schreibt nichts zurück.

Diese Familie ist experimentell. Alles hier befindet sich in der `charts` Sammlung des Kerns, die der Server auf jeder Seite bereitstellt.
