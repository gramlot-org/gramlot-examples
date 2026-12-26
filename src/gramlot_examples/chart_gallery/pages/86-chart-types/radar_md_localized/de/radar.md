# Radar

Vergleichen Sie Produkte nach fünf Kriterien.

## Probieren Sie es aus

Bearbeiten Sie einen Wert im Raster. Das Polygon dieses Produkts bewegt sich auf der Achse dieses Kriteriums.

Jede Achse endet beim größten Wert in ihrer Spalte. **Geschwindigkeit** ist anders: Sein Maximum ist in den Serienoptionen auf 10 festgelegt, daher wird das Polygon nicht neu skaliert, wenn Sie jeden Geschwindigkeitswert senken.

Leeren Sie eine Zelle: Das Produkt verliert sein Polygon. Ein Polygon benötigt einen Wert auf jeder Achse, und ein leerer Scheitelpunkt würde wie eine Null in der Mitte liegen.

## Lesen Sie die Deklarationen

- Jede Zeile ist ein Polygon. `captionField='product'` benennt es in der Legende und dem Tooltip.
- Jedes Maß ist eine Achse. `measures` listet die Kriterien auf; die Beschriftung in `seriesOptions` ist der Achsenname.
- `seriesOptions` kann tragen `min` und `max` für ein Maß. Ohne sie folgt die Achse den Daten.
- Das Raster und das Diagramm lesen dasselbe `.rows` Bag, daher erreicht eine Bearbeitung beide.
- Nur die ECharts-Engine zeichnet ein Radar.

## Was dies lehrt

Die Maßspalten bestimmen die Form des Diagramms. Das Hinzufügen einer numerischen Spalte zu `measures` fügt eine Achse hinzu.
