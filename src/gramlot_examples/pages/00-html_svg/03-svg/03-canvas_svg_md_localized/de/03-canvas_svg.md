# Knoten und Zweige mit canvasSvg verschieben

Die drei Gruppen sind Geschwister in einem SVG. Jede hat eine stabile `moveId`. Die zwei `moveParent` Werte definieren einen Zweig von A durch B zu C. Versuchen Sie, A mit Umschalt zu verschieben, um das gesamte Diagramm zu bewegen.

Die Linie und Kurve verwenden `moveFrom` und `moveTo` um ihre Endpunkte zu folgen. Wenn B sich bewegt, folgen das Ende der Linie und der Anfang der Kurve ihm. Der erste Kontrollpunkt der Kurve wandert ebenfalls mit B.

- Ziehen Sie B und wählen Sie **Rückgängig** um die Verschiebung rückgängig zu machen. Wählen Sie **Wiederherstellen** um sie erneut anzuwenden. Jeder Befehl wird nur angezeigt, wenn er verfügbar ist.
- Aktivieren Sie **Raster anzeigen** und verschieben Sie B zwischen den Linien. Das Raster allein lässt die Bewegung frei.
- Aktivieren Sie **Am Raster ausrichten**, versteckt das Raster und ziehen Sie erneut. B wird dennoch beim ausgewählten Rasterschritt eingefangen. Ändern Sie den Schritt von 10 auf 20 SVG-Einheiten und ziehen Sie erneut. Beim Verschieben eines Zweigs behält C seinen Abstand zu B.
- Verwenden Sie **Vergrößern** bis die Zeichnung das Ansichtsfenster überschreitet. Ziehen Sie den Hintergrund zum Schwenken, und verwenden Sie dann **Verkleinern** oder Pinch zum Ändern des Maßstabs.
- Wählen Sie **Layout wiederherstellen** um die Knoten in ihre Ausgangsposition zurückzubringen. Zoom, Bildlaufposition und Rastereinstellungen bleiben erhalten.

Die Canvas stellt die Symbolleiste bereit. Das SVG behält die Offsets lokal. Binden Sie `moveOffsets` an einen Data-Pfad, wenn ein anderer Teil der Seite diese Offsets benötigt.
