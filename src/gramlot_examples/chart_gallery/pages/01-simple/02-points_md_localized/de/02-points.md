# Streupunkte

Numerische Beobachtungen vergleichen, ohne Gruppierung oder Modellpassung.

## Probieren Sie es aus

Öffnen Sie **Diagramm** in der Symbolliste des Rasters. Öffnen Sie **Diagrammeinstellungen** um kompatible Engines, Typen und Maße auszuwählen. Suchen Sie im Raster, während das schwebende Diagramm offen bleibt: das Diagramm folgt den gefilterten Zeilen. Löschen Sie die Suche, um sie wiederherzustellen. Schließen und öffnen Sie das Diagramm erneut: Ihre Konfiguration wird beibehalten.

## Lesen Sie die Deklarationen

- `datapath="report"` gibt diesem Rahmen seinen eigenen State-Bereich. Seine Diagrammkonfiguration ist `report._chart`.
- `storepath=".rows"` liest die Zeilen in diesem Bereich. `rowMode="values"` sagt, dass jede Zeile ein Bag von Feldwerten ist.
- `searchOn=True` und `chart='scatter'` erstellen die gemeinsamen Symbollisten-Steuerelemente. Das Beispiel erstellt kein Suchfeld oder Diagramm-Schaltfläche.
- `chart_engine` und `chart_captionField` initialisieren die Engine und Kategorie. Nachfolgende Änderungen werden in `._chart`gespeichert, nicht in einem separaten Anwendungsobjekt.
- `frame.grid.struct()` und seine Spalten beschreiben, wie dieselben Daten im Raster angezeigt werden. Numerische `dtype` Deklarationen bieten typisierte Raster-Anzeige und Suche.
- Das benachbarte TYTX enthält den kleinen Datensatz und die anfängliche Maßauswahl. Es ist keine Datenbank oder benutzerdefinierte RPC erforderlich.

## Was dies lehrt

Jede Zeile ist ein beobachtetes Paar. X ist numerisch; das ausgewählte Maß ist Y. Punkte zeigen Assoziation, nicht ein angepasstes Modell oder eine abgeleitete Kausalbeziehung.
