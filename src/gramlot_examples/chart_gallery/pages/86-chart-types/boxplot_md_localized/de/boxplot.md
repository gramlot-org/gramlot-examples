# Boxplot

Vergleichen Sie die Scores-Verteilung von fünf Teams.

## Probieren Sie es

Bearbeiten Sie eine Statistik im Raster. Die Box dieses Teams ändert sich.

Verringern Sie eine Zeile, beispielsweise ein Q1 über dem Median: das Diagramm zeigt einen Fehler, der das Team benennt.

Leeren Sie eine Zelle: das Team verschwindet aus dem Diagramm.

## Lesen Sie die Deklarationen

- Jede Zeile ist eine Box. `captionField='group'` ist die Kategorie auf der horizontalen Achse.
- `chartBoxplot` nimmt ein Attribut pro Statistik: `min`, `q1`, `median`, `q3` und `max`. Hier benennen sie die Spalten `minimum`, `q1`, `median`, `q3` und `maximum`. Alle fünf sind erforderlich.
- Das Diagramm berechnet keine Statistiken. Rohdaten werden nicht akzeptiert: der Host liefert die fünf Werte pro Box.
- Das Raster und das Diagramm lesen dasselbe `.rows` Bag, so dass eine Bearbeitung beide erreicht.
- Nur die ECharts-Engine zeichnet einen Boxplot.

## Was dies lehrt

Ein Boxplot wird aus Zusammenfassungswerten gezeichnet. Ihre Berechnung aus Rohstichproben gehört vor das Diagramm.
