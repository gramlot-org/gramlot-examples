# Symbolleistenwerkzeuge · Exportieren, Drucken und Zeilennummern

Ein FrameGrid über acht Bestellzeilen. Drei boolesche Schalter fügen Symbolleistenwerkzeuge hinzu:
`export=True`, `printRows=True` und `advancedTools=True`. Jedes Werkzeug ist ein Symbolleistenbefehl, der das Raster des zugehörigen Rahmens erreicht.

## Probieren Sie es aus

- Tippen Sie `lamp` in das Suchfeld ein. Zwei Zeilen bleiben.
- Öffnen Sie das Download-Symbol (sein Tooltip ist **Exportieren**) und wählen Sie **CSV**. Der Browser lädt herunter `grid.csv` mit den zwei
  sichtbaren Zeilen in Anzeigereihenfolge, zuerst die Spaltentitel und die Werte, wie sie im Raster angezeigt werden.
  werden sie angezeigt.
- Sortieren Sie Stückpreis in absteigender Reihenfolge, löschen Sie die Suche und exportieren Sie **JSON**. Die Datei
  ist ein Array von Objekten mit Feldschlüsseln, mit Rohdaten in sortierter Reihenfolge.
- Exportieren Sie **TYTX**, **XML** und **Excel**. TYTX und XML behalten die Zeilenbeschriftungen. Excel
  schreibt Zahlen als numerische Zellen.
- Wählen Sie **Drucken**. Der Browser druckt die sichtbaren Zeilen als einfache Tabelle.
- Öffnen Sie das **…** Menü (**Erweiterte Tools**) und wählen Sie **Zeilennummern**. Die Zeilennummern werden angezeigt;
  wählen Sie sie erneut aus, um sie auszublenden. Das Menü wiederholt Exportieren und Drucken.

## Lesen Sie den Code

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True,
    export=True, printRows=True, advancedTools=True, height='340px')
```

`export=True` bietet CSV, JSON, TYTX, XML und Excel an. Eine Liste wie
`export='csv,json'` beschränkt die Formate. Der Dateiname ist das Rasteretikett plus die Formatierungserweiterung. Nur sichtbare Zeilen und sichtbare Spalten werden exportiert, daher ändert eine Suche, eine Sortierung oder ein Spaltenfilter die Datei.

`printRows` und `advancedTools` folgen dem gleichen Muster wie `searchOn`: ein Schalter auf dem Rahmen stellt eine Symbolleiste zusammen, `menuline` deren Befehl zum `grid`
Namespace gehört. `grid:lineNumbers` schaltet um `rowHeaders`. Ein Literalwert ändert die Rasterquelle; ein `^` Zeiger schreibt stattdessen Daten.

Die Beispielzeilen befinden sich in der angrenzenden `_data.tytx`mit genauen Dezimalpreisen. Nichts wird an einen Server gesendet.
