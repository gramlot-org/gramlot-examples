# Sunburst

Zeigen Sie ein Unternehmensbudget, Abteilung > Team > Kostenstelle, als konzentrische Ringe.

## Probieren Sie es

Wählen Sie ein übergeordnetes Element im Selector. Das Raster zeigt die untergeordneten Elemente dieses übergeordneten Elements. Bearbeiten Sie einen **Betrag** einer Kostenstelle: sein Bogen und die Bögen aller übergeordneten Elemente darüber ändern sich.

Leeren Sie einen Betrag: diese Kostenstelle wird weggelassen. Ein Team, dessen Elemente alle leer sind, wird ebenfalls weggelassen.

Wählen Sie **Engineering** und geben Sie einen Betrag in einer Teamzeile ein. Der Diagrammbereich zeigt einen Fehler, der das Team benennt: der Wert eines übergeordneten Elements ist die Summe seiner untergeordneten Elemente, daher kann ein übergeordnetes Element das Maß nicht tragen. Leeren Sie die Zelle und das Diagramm wird wiederhergestellt.

Klicken Sie auf einen Bogen, um hineinzuzoomen. Klicken Sie auf das Zentrum, um zurückzugehen.

## Lesen Sie die Deklarationen

- `rowMode='attributes'` ist erforderlich. Jeder Knoten trägt `name` und `amount` als Attribute. `rowMode='values'` zeigt einen Fehler.
- Ein Knoten, dessen Wert ein Bag ist, ist ein übergeordnetes Element und seine verschachtelten Knoten sind seine untergeordneten Elemente in beliebiger Tiefe. Jeder andere Knoten ist ein Blatt.
- `measure='amount'` benennt das eine Maß. Nur die Blätter tragen es. Ein negatives Blatt zeigt einen Fehler.
- Die Knoten auf der obersten Ebene erhalten jeweils eine Farbe, und ihre Nachkommen erben diese. Die oberste Ebene ist der erste Ring, das Zentrum hält die Wurzel.
- Das Diagramm liest den gesamten verschachtelten Bag. Eine Änderung in beliebiger Tiefe zeichnet es neu.
- Nur die ECharts-Engine zeichnet ein Sunburst.

## Was dies lehrt

Der gleiche verschachtelte Bag zeichnet ein Treemap oder ein Sunburst: nur das Element ändert sich, `chartTreemap` oder `chartSunburst`. Die Hierarchie gehört zu den Daten, nicht zum Diagramm.
