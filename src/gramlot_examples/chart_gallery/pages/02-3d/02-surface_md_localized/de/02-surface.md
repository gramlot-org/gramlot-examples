# Punkte und Flächen

Vergleichen Sie ein numerisches Gitter als Fläche, 3D-Punkte oder 3D-Linien.

## Probieren Sie es aus

Öffnen Sie **Diagramm** in der Gittersymbolleiste. Öffnen Sie **Diagrammeinstellungen** um kompatible Engines, Typen und Maße zu wählen. Suchen Sie im Gitter, während das schwebende Diagramm offen bleibt: das Diagramm folgt den gefilterten Zeilen. Löschen Sie die Suche, um sie wiederherzustellen. Schließen und öffnen Sie das Diagramm erneut: Ihre Konfiguration bleibt erhalten.

## Lesen Sie die Deklarationen

- `datapath="report"` gibt diesem Frame seinen eigenen State-Bereich. Seine Diagrammkonfiguration ist `report._chart`.
- `storepath=".rows"` liest die Zeilen in diesem Bereich. `rowMode="values"` sagt, dass jede Zeile ein Bag von Feldwerten ist.
- `searchOn=True` und `chart='surface'` erstellen die gemeinsamen Symbolleisten-Steuerelemente. Das Beispiel erstellt kein Suchfeld oder Diagrammschaltfläche.
- `chart_engine` und `chart_captionField` initialisieren die Engine und Kategorie. Nachfolgende Änderungen werden in `._chart`gespeichert, nicht in einem separaten Anwendungsobjekt.
- `frame.grid.struct()` und seine Spalten beschreiben, wie die gleichen Daten im Gitter angezeigt werden. Numerische `dtype` Deklarationen bieten typisierte Gitteranzeige und Suche.
- Die benachbarte TYTX enthält den kleinen Datensatz und die anfängliche Maßauswahl. Es ist keine Datenbank oder benutzerdefinierte RPC erforderlich.

## Was dies lehrt

X und Y sind numerische Koordinaten auf einem vollständigen kleinen Gitter; Height ist der bereitgestellte Z-Wert. Vergleichen Sie Surface, Scatter 3D und Line 3D mit Plotly oder ECharts. Surface zeigt die bereitgestellten Beispiele, keine geschäftliche Aggregation.
