# 3D-Balken

Vergleichen Sie Umsätze nach Region und Quartal mit zwei kategorischen Dimensionen.

## Ausprobieren

Öffnen Sie **Diagramm** in der Symbollleiste des Rasters. Öffnen Sie **Diagrammeinstellungen** um kompatible Engines, Typen und Kennzahlen auszuwählen. Suchen Sie im Raster, während das schwebende Diagramm offen bleibt: das Diagramm folgt den gefilterten Zeilen. Löschen Sie die Suche, um diese wiederherzustellen. Schließen und öffnen Sie das Diagramm erneut: Ihre Konfiguration bleibt erhalten.

## Lesen Sie die Deklarationen

- `datapath="report"` gibt diesem Rahmen seinen eigenen Zustandsbereich. Seine Diagrammkonfiguration ist `report._chart`.
- `storepath=".rows"` liest die Zeilen in diesem Bereich. `rowMode="values"` besagt, dass jede Zeile ein Bag von Feldwerten ist.
- `searchOn=True` und `chart='bar3D'` erstellen die gemeinsamen Symbollleisten-Steuerelemente. Das Beispiel erstellt kein Suchfeld oder Diagramm-Schaltfläche.
- `chart_engine` und `chart_captionField` initialisieren die Engine und Kategorie. Nachfolgende Änderungen werden in `._chart`gespeichert, nicht in einem separaten Anwendungsobjekt.
- `frame.grid.struct()` und ihre Spalten beschreiben, wie dieselben Daten im Raster angezeigt werden. Numerische `dtype` Deklarationen bieten typisierte Rasteranzeige und Suche.
- Das benachbarte TYTX enthält den kleinen Datensatz und die anfängliche Kennzahlauswahl. Es ist keine Datenbank oder maßgeschneiderter RPC erforderlich.

## Was dies vermittelt

Region und Quarter sind zwei kategorische Dimensionen; Revenue ist die Höhe. `chart_secondCaptionField` liefert die zweite Dimension. Dieser Typ wird mit ECharts GL implementiert; benutzerdefinierte Plotly-Mesh-Balken liegen außerhalb des unterstützten Umfangs.
