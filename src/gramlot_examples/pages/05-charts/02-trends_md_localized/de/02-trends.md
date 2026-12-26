# Linien und Flächen

Vergleichen Sie bereitgestellte numerische Stichproben als Linien oder Flächen; versuchen Sie uPlot für Linien.

## Probieren Sie es aus

Öffnen Sie **Diagramm** in der Symbolliste der Werkzeugleiste. Öffnen Sie **Diagrammeinstellungen** um kompatible Engines, Typen und Maßstäbe auszuwählen. Suchen Sie im Raster, während das schwebende Diagramm geöffnet bleibt: das Diagramm folgt den gefilterten Zeilen. Löschen Sie die Suche, um sie wiederherzustellen. Schließen und öffnen Sie das Diagramm erneut: Ihre Konfiguration wird beibehalten.

## Lesen Sie die Deklarationen

- `datapath="report"` gibt diesem Rahmen seinen eigenen State-Bereich. Die Diagrammkonfiguration ist `report._chart`.
- `storepath=".rows"` liest die Zeilen in diesem Bereich. `rowMode="values"` sagt, dass jede Zeile eine Bag von Feldwerten ist.
- `searchOn=True` und `chart='line'` erstellen die gemeinsamen Werkzeugleisten-Steuerelemente. Das Beispiel erstellt kein Suchfeld oder Diagrammschaltfläche.
- `chart_engine` und `chart_captionField` initialisieren die Engine und Kategorie. Nachfolgende Änderungen werden in `._chart`gespeichert, nicht in einem separaten Anwendungsobjekt.
- `frame.grid.struct()` und seine Spalten beschreiben, wie die gleichen Daten im Raster angezeigt werden. Numerische `dtype` Deklarationen bieten typisierte Rasteranzeige und -suche.
- Das benachbarte TYTX enthält den kleinen Datensatz und die anfängliche Maßstabsauswahl. Es ist keine Datenbank oder benutzerdefinierte RPC erforderlich.

## Was dies vermittelt

Verwenden Sie numerische Stichprobenpositionen auf der X-Achse. Vergleichen Sie Linien und Flächen in ECharts oder Plotly; uPlot akzeptiert nur Linien. Eine Linie verbindet bereitgestellte Stichproben: das Diagramm erfindet keine fehlenden Messungen.
