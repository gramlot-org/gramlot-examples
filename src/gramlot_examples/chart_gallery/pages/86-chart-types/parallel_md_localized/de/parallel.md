# Parallelkoordinaten

Vergleichen Sie Autos auf fünf numerischen Achsen.

## Probieren Sie es aus

Bearbeiten Sie einen Wert im Raster. Die Linie dieses Autos knickt an der Achse dieser Spalte ab. Ziehen Sie entlang einer Achse im Diagramm, um die Linien hervorzuheben, die durch diesen Bereich verlaufen.

Leeren Sie eine Zelle: Die Linie hat keinen Punkt auf dieser Achse, niemals eine Null.

## Lesen Sie die Deklarationen

- Jede Zeile ist eine Polylinie. `captionField='car'` ist ihr Name im Tooltip.
- Jede Messung in `measures` ist eine vertikale Achse, benannt nach ihrer Beschriftung in `seriesOptions`.
- `seriesOptions` kann tragen `min` und `max` für eine Messung; andernfalls folgt die Achse den Daten.
- Das Diagramm und das Raster lesen dasselbe `.rows` Bag.
- Nur die ECharts-Engine zeichnet Parallelkoordinaten.

## Was dies lehrt

Achsen mit unterschiedlichen Einheiten stehen nebeneinander, da jede ihre eigene Skala hat. Das Diagramm zeigt, wie Zeilen sich vergleichen, nicht wie groß eine Summe ist.
