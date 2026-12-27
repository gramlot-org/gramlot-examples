# QR-Code und Barcodes

Ändern Sie den Link zu einer kurzen Nachricht und scannen Sie den QR-Code. Löschen Sie das Feld, um das Bild zu entfernen.

Wählen Sie **EAN2** im Barcode-Panel aus. Das Beispiel ist `05`. Löschen Sie die Null und das Widget löscht den alten Barcode und meldet den ungültigen Wert. Klicken Sie auf **Beispiel wiederherstellen** um ihn zurückzubringen. Wenn Sie das Format ändern, wird auch ein neues Beispiel geladen.

## Wie die Seite funktioniert

Jedes Panel hat sein eigenes `datapath`. Beide Textfelder schreiben während der Eingabe in `^.value` sodass das Bearbeiten eines Panels das andere nicht beeinflusst. Der Text behält führende Nullen bei.

Gramlot stellt `qrCode` über die Standard- `drawing` Kollektion bereit. Die Seite fügt die optionale `barcodes` Kollektion für `barCode`hinzu. Die beiden Widgets werden im Browser mit lean-qr und JsBarcode gerendert.

Klicken Sie mit der rechten Maustaste auf die Barcode-Gruppe, um die gleichen Formate in einem Menü zu sehen. Das Häkchen und das Format-Feld folgen `^.format`. Beide lesen `=_gramlot.widgets.enum?widget=barCode&property=format` aus den System-Daten der Seite. Der Resolver liest die Widget-Definition, sodass der Selector dem Barcode vorangehen kann.

Die begleitende Data Bag enthält den initialen QR-Link und ein Beispiel für jedes Barcode-Format. Der Controller liest das ausgewählte Beispiel beim Start, wenn sich das Format ändert und wenn Sie auf **Beispiel wiederherstellen**. klicken. Das Bearbeiten des Barcodes ändert nur den Arbeitswert.
