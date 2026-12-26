# Candlestick

Verfolgen Sie eine Aktie über zwanzig Handelstage.

## Probieren Sie es

Bearbeiten Sie einen Preis im Raster. Die Kerze dieses Tages verschiebt sich.

Leeren Sie eine Zelle: Der Tag verschwindet aus dem Diagramm. Ein leerer Preis ist kein Preis, er wird niemals als Null gezeichnet.

## Lesen Sie die Deklarationen

- Jede Zeile ist eine Kerze. `captionField='day'` ist die Kategorie auf der horizontalen Achse, in der Reihenfolge der Zeilen.
- `chartCandlestick` nimmt ein Attribut pro Measure: `open`, `high`, `low` und `close`. Alle vier sind erforderlich: Der Builder lehnt das Element ohne eines ab.
- `upColor` und `downColor` in der `seriesOptions` des ersten Measure-Satzes legen die Kerzenfarben fest. Ohne sie verwendet ECharts die eigenen.
- Das Raster und das Diagramm lesen dasselbe `.rows` Bag, daher erreicht eine Bearbeitung beide.
- Nur die ECharts-Engine zeichnet einen Candlestick.

## Was dies lehrt

Jedes Attribut benennt die Spalte eines Measure. Der Diagrammtyp beachtet nicht die Spaltennamen.
