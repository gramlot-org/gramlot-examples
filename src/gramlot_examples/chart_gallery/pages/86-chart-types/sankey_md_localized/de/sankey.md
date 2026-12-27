# Sankey

Zeigen Sie ein monatliches Budget als Flüsse zwischen Knoten.

## Probieren Sie es aus

Ändern Sie einen **Betrag**. Die Verbindung wird breiter oder enger. Benennen Sie einen **In** Wert um: Der Knoten wird umbenannt oder ein neuer Knoten erscheint.

Erstellen Sie eine Schleife, beispielsweise setzen Sie **auf** der `Savings` → `Pension` Zeile auf `Salary`. Der Diagrammbereich zeigt einen Fehler beim Benennen des Zyklus. Machen Sie die Änderung rückgängig und das Diagramm wird wiederhergestellt.

Leeren Sie einen Betrag: Diese Verbindung wird weggelassen und nie als Null gezeichnet.

## Lesen Sie die Deklarationen

- `captionField='source'` ist der Ursprung einer Verbindung und `secondCaptionField='target'` deren Ziel. Die einzelne Messung `amount` ist ihre Breite.
- Die Knoten sind die unterschiedlichen Namen in beiden Spalten. Sie werden nirgendwo anders deklariert.
- Ein Zyklus kann nicht von einem Sankey gezeichnet werden. Das Diagramm meldet ihn, anstatt leer zu bleiben.
- Ein negativer Betrag ist ebenfalls ein Fehler.
- Nur die ECharts-Engine zeichnet ein Sankey.

## Was dies lehrt

Ein Diagramm kann aus Zeilen erstellt werden, die Beziehungen beschreiben. Das Raster bearbeitet die Beziehungen und das Diagramm leitet die Knoten ab.
