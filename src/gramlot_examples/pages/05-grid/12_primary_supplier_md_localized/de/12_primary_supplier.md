# Primärer Lieferant

Wählen Sie einen Lieferanten in der ersten Spalte aus. **Ausgewählte ID** zeigt den in `product.primary_supplier_id`gespeicherten Wert an, anfangs `SUP02`. Ein erneutes Klicken auf diesen Radiobutton behält die Auswahl bei. Suchen Sie nach einem anderen Lieferanten: die gewählte ID bleibt unverändert, auch wenn die Zeile verschwindet. Löschen Sie die Suche, um den Radiobutton erneut ausgewählt zu sehen.

## Die Deklaration

- `check="single"` verwendet einen Radiobutton statt eines Kontrollkästchens mit mehreren Optionen.
- `checked="^product.primary_supplier_id"` bindet eine skalare ID im Produktdatensatz.
- `checkedField="supplier_id"` liest die Identität aus jeder Lieferantenzeile.
- `primary` benennt die Präsentationsspalte; es werden keine Boolean-Felder zu Lieferanten hinzugefügt.

Eine externe Data-Aktualisierung ändert den ausgewählten Radiobutton. Ein leerer Wert bedeutet keine Auswahl. Text- und numerische IDs behalten ihren Typ: `12` und `"12"` sind unterschiedlich. Die Beispiel-Daten werden von Python und JavaScript gemeinsam genutzt; es ist kein Endpunkt erforderlich.

Die Interaktion funktioniert auch auf partiellen/gefensterten Stores: nicht geladene Auswahlen werden beibehalten, und neu geladene Zeilen vergleichen ihre ID mit demselben gebundenen Wert. Es wird nur eine ID benötigt, daher ist für diese Operation nicht erforderlich, alle Lieferanten zu laden. Das Beispiel verwendet einen vollständigen kleinen Store für die lokale Suche. Es ändert nur Data; das Persistieren des Produkts verwendet den gewöhnlichen Formular-/Speichermechanismus der Anwendung.
