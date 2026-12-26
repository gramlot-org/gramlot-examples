# Territorien

Ordnen Sie Zeilen einer kleinen fiktiven GeoJSON-Karte zu und ändern Sie die angezeigten Werte.

## Probieren Sie es aus

Öffnen Sie **Diagramm** in der Grid-Symbolleiste. Öffnen Sie **Diagrammeinstellungen** um kompatible Engines, Typen und Kennzahlen auszuwählen. Durchsuchen Sie das Grid, während das schwebendes Diagramm offen bleibt: das Diagramm folgt den gefilterten Zeilen. Suche löschen, um sie wiederherzustellen. Schließen und öffnen Sie das Diagramm erneut: Ihre Konfiguration wird beibehalten.

## Lesen Sie die Deklarationen

- `datapath="report"` gibt diesem Frame seinen eigenen State-Scope. Seine Diagrammkonfiguration ist `report._chart`.
- `storepath=".rows"` liest die Zeilen in diesem Scope. `rowMode="values"` besagt, dass jede Zeile ein Bag von Feldwerten ist.
- `searchOn=True` und `chart='map'` erstellen die freigegebenen Symbolleisten-Steuerelemente. Das Beispiel erstellt kein Suchfeld oder Diagramm-Schaltfläche.
- `chart_engine` und `chart_captionField` initialisieren die Engine und die Kategorie. Nachfolgende Änderungen werden in `._chart`festgehalten, nicht in einem separaten Anwendungsobjekt.
- `frame.grid.struct()` und die zugehörigen Spalten beschreiben, wie dieselben Daten im Grid angezeigt werden. Numerische `dtype` Deklarationen bieten typisierten Grid-Display und Suche.
- Die angrenzende TYTX enthält den kleinen Datensatz und die anfängliche Kennzahlauswahl. Keine Datenbank oder benutzerdefinierte RPC ist erforderlich.

## Was dies lehrt

Dies ist eine fiktive Drei-Territorium-Karte. Der JSON-Text befindet sich in Data; `dataFormula` analysiert ihn in das vorhandene GeoJSON-Konfigurationsfeld. Jede Zeilenregion muss übereinstimmen mit `properties.name`. `chart_mapValueField` wählt die Kennzahl. Versuchen Sie 2D-Karten in ECharts oder Plotly; ECharts bietet auch geografische 3D. Kein Boundary-Service oder Netzwerk-Download ist erforderlich.
