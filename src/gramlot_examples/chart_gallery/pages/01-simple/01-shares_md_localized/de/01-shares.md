# Kreis- und Donutdiagramm

Zeigen Sie vier vorbereitete regionale Summen als Teile eines Ganzen.

## Probieren Sie es aus

Öffnen Sie **Diagramm** in der Symbolleiste des Rasters. Öffnen Sie **Diagrammeinstellungen** um kompatible Engines, Typen und Kennzahlen auszuwählen. Durchsuchen Sie das Raster, während das schwebende Diagramm offen bleibt: das Diagramm folgt den gefilterten Zeilen. Löschen Sie die Suche, um diese wiederherzustellen. Schließen und öffnen Sie das Diagramm erneut: Ihre Konfiguration wird beibehalten.

## Lesen Sie die Deklarationen

- `datapath="report"` gibt diesem Frame seinen eigenen State-Bereich. Seine Diagrammkonfiguration ist `report._chart`.
- `storepath=".rows"` liest die Zeilen in diesem Bereich. `rowMode="values"` sagt, dass jede Zeile ein Bag von Feldwerten ist.
- `searchOn=True` und `chart='pie'` erstellen die gemeinsamen Symbolleisten-Steuerelemente. Das Beispiel erstellt kein Suchfeld oder Diagrammschaltfläche.
- `chart_engine` und `chart_captionField` initialisieren die Engine und die Kategorie. Nachfolgende Änderungen werden in `._chart`gespeichert, nicht in einem separaten Anwendungsobjekt.
- `frame.grid.struct()` und ihre Spalten beschreiben, wie die gleichen Daten im Raster angezeigt werden. Numerische `dtype` Deklarationen bieten typisierte Rasteranzeige und Suche.
- Das benachbarte TYTX enthält den kleinen Datensatz und die anfängliche Kennzahlauswahl. Es wird keine Datenbank oder benutzerdefinierte RPC benötigt.

## Was dies vermittelt

Jede Zeile ist ein vorbereiteter Teil eines Ganzen. Vergleichen Sie Kreis- und Donutdiagramm mit ECharts oder Plotly; Vega bietet Pie. Filtern ändert, welche Teile angezeigt werden, nicht die ursprünglichen Zeilen.
