# Wenn ein Diagramm nicht gezeichnet werden kann

Entfernen Sie eine Spalte, die ein Diagramm benötigt, und sehen Sie, was sie ersetzt.

## Versuchen Sie es

Stellen Sie **Schlusskursspalte** auf Keine. Der Candlestick benötigt vier Maßstäbe: statt des Diagramms wird eine Meldung angezeigt, dass er drei erhalten hat. Drücken Sie **Weitere Informationen**: das Dialogfeld besagt, was falsch ist, was erwartet wurde, was empfangen wurde und wie man es beheben kann. Dann werden die Spalten aufgelistet, die der Candlestick liest.

Stellen Sie **Balkenmesswerte** auf Keine. Ein Balkendiagramm ohne Maßstäbe zeichnet nichts, daher wird dies mitgeteilt.

Stellen Sie **Schlusskursspalte** auf Volumen. Das Diagramm wird erneut gezeichnet: das Element prüft nur, dass jede Rolle eine Spalte hat, nicht was die Spalte bedeutet.

## Lesen Sie die Deklarationen

- `chartCandlestick(open=…, high=…, low=…, close='^.close')`: jeder Maßstab ist sein eigenes Attribut. Hier `close` folgt ein Data-Pfad, daher ändert die Auswahl ihn.
- `chartBar(measures='^.measures')`: eine Liste von Maßstäben, durch Kommas getrennt.
- `filteringSelect(value='^.closeChoice', values='^.closeValues', separator='|')`: Das Feld speichert einen Code. Ein Code darf nicht leer sein, daher hat Keine den Code `none`. Eine `dataFormula` schreibt für `none` die leere Zeichenkette in `.close`. Das Trennzeichen `|` hält `open,close` als einen Code zusammen.
- Der Builder lehnt ein Element ohne erforderliches Attribut ab. Ein Wert, der zur Laufzeit eintrifft, wie ein leeres `close`, wird überprüft, wenn das Diagramm gezeichnet wird.
- Eine Fehlermeldung hat ein rotes Symbol; eine Meldung, die nur informiert, wie keine Daten zum Anzeigen, hat ein graues.

## Was dies lehrt

Ein Diagramm, das nicht gezeichnet wird, sagt immer warum. Die Erklärung kommt von der Syntax, die jeder Diagrammtyp deklariert.
