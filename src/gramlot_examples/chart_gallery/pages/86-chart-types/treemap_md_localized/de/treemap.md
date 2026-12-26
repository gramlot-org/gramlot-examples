# Treemap

Ein Unternehmensbudget anzeigen, Abteilung > Team > Kostenposition, als verschachtelte Rechtecke.

## Probieren Sie es

Wählen Sie ein übergeordnetes Element in der Auswahl aus. Das Raster zeigt die Kindelemente dieses übergeordneten Elements. Bearbeiten Sie einen **Betrag** einer Kostenposition: Sein Rechteck und das Rechteck aller übergeordneten Elemente darüber ändern sich.

Leeren Sie einen Betrag: Diese Kostenposition wird ausgelassen. Ein Team, dessen Positionen alle leer sind, wird ebenfalls ausgelassen.

Wählen Sie **Engineering** und geben Sie einen Betrag in eine Team-Zeile ein. Der Diagrammbereich zeigt einen Fehler, der das Team benennt: Der Wert eines übergeordneten Elements ist die Summe seiner untergeordneten Elemente, daher kann ein übergeordnetes Element das Maß nicht tragen. Leeren Sie die Zelle und das Diagramm wird wiederhergestellt.

Klicken Sie auf ein Rechteck, um einen Drilldown durchzuführen. Der Pfad unten führt wieder nach oben.

## Lesen Sie die Deklarationen

- `rowMode='attributes'` ist erforderlich. Jeder Knoten trägt `name` und `amount` als Attribute. `rowMode='values'` zeigt einen Fehler.
- Ein Knoten, dessen Wert ein Bag ist, ist ein übergeordnetes Element und seine verschachtelten Knoten sind seine untergeordneten Elemente, in beliebiger Tiefe. Jeder andere Knoten ist ein Blatt.
- `measure='amount'` benennt das eine Maß. Nur die Blätter tragen es. Ein negatives Blatt zeigt einen Fehler.
- Die Knoten der obersten Ebene erhalten jeweils eine Farbe und ihre Nachkommen erben sie.
- Das Diagramm liest den gesamten verschachtelten Bag. Eine Änderung in beliebiger Tiefe zeichnet es neu.
- Nur die ECharts-Engine zeichnet eine Treemap.

## Was dies lehrt

Eine Hierarchie ist ein verschachtelter Bag. Das Diagramm summiert die Zweige. Das Raster bearbeitet jeweils einen Zweig, sodass jeder Zweig sein eigenes Raster hat und die Auswahl eins von ihnen anzeigt.
