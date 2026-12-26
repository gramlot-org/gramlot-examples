# Balkendiagramme und Live-Daten

Ändern Sie den Umsatz für Nord, öffnen Sie Chart und beobachten Sie die gleichen Daten im Raster und im Diagramm.

## Probieren Sie es aus

Öffnen Sie **Chart** in der Rasterleiste. Öffnen Sie **Diagrammeinstellungen** um kompatible Engines, Typen und Kennzahlen auszuwählen. Suchen Sie im Raster, während das schwebende Diagramm offen bleibt: das Diagramm folgt den gefilterten Zeilen. Löschen Sie die Suche, um sie wiederherzustellen. Schließen und öffnen Sie das Diagramm erneut: Ihre Konfiguration bleibt erhalten.

## Lesen Sie die Deklarationen

- `datapath="report"` gibt diesem Frame einen eigenen Zustandsbereich. Seine Diagrammkonfiguration ist `report._chart`.
- `storepath=".rows"` liest die Zeilen in diesem Bereich. `rowMode="values"` besagt, dass jede Zeile ein Bag von Feldwerten ist.
- `searchOn=True` und `chart='bar'` erstellen die freigegebenen Steuerelemente der Symbolleiste. Das Beispiel erstellt kein Suchfeld oder Diagramm-Schaltfläche.
- `chart_engine` und `chart_captionField` initialisieren die Engine und Kategorie. Nachfolgende Änderungen werden in `._chart`gespeichert, nicht in einem separaten Anwendungsobjekt.
- `frame.grid.struct()` und seine Spalten beschreiben, wie die gleichen Daten im Raster angezeigt werden. Numerische `dtype` Deklarationen bieten typisierte Rasteranzeige und Suche.
- Das benachbarte TYTX enthält den kleinen Datensatz und die anfängliche Kennzahlauswahl. Es ist keine Datenbank oder benutzerdefinierte RPC erforderlich.

## Beobachten Sie die Reaktivität

Ändern Sie **Nord-Umsatz** vor oder nach dem Öffnen von Chart. Die Eingabe schreibt direkt zu `report.rows.north.revenue`; das Diagramm wird ohne Neuzeichnungsaufruf aktualisiert. Verwenden Sie Inspector, um den gleichen Datenwert zu ändern oder `report._chart.chartType`: beide Pfade verwenden die gleichen Abos.

## Was dies lehrt

Balkendiagramme vergleichen vorbereitete Kategoriewerte. Ändern Sie die ausgewählten Kennzahlen oder wählen Sie horizontale/gestapelte Balken in den freigegebenen Einstellungen. Vega unterstützt Grundbalken; nicht unterstützte Optionen werden nicht vorgeschlagen.
