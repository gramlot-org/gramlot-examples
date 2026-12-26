# Wärmekarte

Aktivität nach Wochentag und Stunde anzeigen.

## Probieren Sie es

Bearbeiten Sie eine Zahl in **Ereignisse**. Die Zelle dieses Tages und dieser Stunde ändert die Farbe, und die Farbskala folgt dem neuen Minimum und Maximum der Daten.

Eine Zelle leeren: Dieses Quadrat bleibt leer, wird nie als Null gefärbt.

## Lesen Sie die Deklarationen

- `captionField='day'` ist die X-Kategorie und `secondCaptionField='hour'` ist die Y-Kategorie. Beide stammen aus den Zeilen.
- Das einzelne Maß `events` ist die Farbe der Zelle. Die Skala reicht vom kleinsten bis zum größten vorhandenen Wert.
- Die Farbe der Skala stammt von `color` des Maßes in `seriesOptions`.
- Zwei Zeilen mit demselben Tag und derselben Stunde sind ein Fehler, der im Diagrammbereich angezeigt wird. Bereiten Sie eine Zeile pro Paar vor.
- Nur die ECharts-Engine zeichnet eine Wärmekarte.

## Was dies lehrt

Das Gitter listet eine Zeile pro Zelle auf; das Diagramm ordnet sie in zwei Dimensionen an. Es wird kein Pivot berechnet.
