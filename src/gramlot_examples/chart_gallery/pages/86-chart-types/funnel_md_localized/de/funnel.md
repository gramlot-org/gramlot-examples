# Trichter

Zeigen Sie die Phasen einer Vertriebspipeline als Trichter.

## Probieren Sie es aus

Bearbeiten Sie eine Zahl in der **Deals** Spalte: Doppelklicken Sie auf die Zelle, geben Sie ein, drücken Sie die Eingabetaste. Der Trichter wird mit der neuen Breite neu gezeichnet. Leeren Sie eine Zelle: Diese Phase verschwindet aus dem Trichter; sie wird nie als Null dargestellt. Geben Sie ein `0` um eine Null zu zeichnen.

Die Phasen behalten die Reihenfolge der Zeilen. Das Diagramm sortiert sie nicht.

## Lesen Sie die Deklarationen

- `frameGrid(storepath='.rows', rowMode='values')` und `chartFunnel(storepath='.rows', rowMode='values')` lesen Sie dieselbe Data Bag. Eine Zellenbearbeitung schreibt diese Bag und beide werden neu gezeichnet.
- `chartFunnel` nimmt `captionField` als Phasennamen und ein Maß: `measure='deals'` benennt es.
- `seriesOptions='^.options'` enthält die Beschriftung des Maßes (`Deals`) in der Schaltfläche angezeigt.
- Ein negativer Wert ist ein Fehler, der im Diagrammbereich angezeigt wird.
- Nur die ECharts-Engine zeichnet einen Trichter.

## Was dies lehrt

Ein Diagrammtyp ändert, wie dieselben Zeilen gezeichnet werden. Die Daten, das Raster und die Bindungen bleiben gleich.
