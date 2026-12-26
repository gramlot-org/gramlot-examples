# Auswahl · keine, einzeln und mehrfach

Ein Raster wählt Zeilen nach `selectionMode`. Die Radiogruppe über dem Raster schreibt den Modus in Data, und das Raster liest ihn. Die Liste unter dem Raster zeigt, was das Raster veröffentlicht.

## Probieren Sie es

- Wählen Sie **Mehrfach** (Standard). Klicken Sie auf eine Zeile, dann Strg/Cmd+Klick auf eine andere, um umzuschalten
  , und Umschalt+Klick zum Auswählen des Bereichs von der ersten. Strg/Cmd+A wählt
  jede sichtbare Zeile.
- Lesen **selectedPkeys**: die Identitäten der ausgewählten Zeilen in der Reihenfolge der
  Auswahl. **selectedId** ist die aktuelle Zeile. **selected_description** listet die
  unterschiedlichen Beschreibungen auf. **selectionLength** zählt die ausgewählten Zeilen.
- Wählen Sie **Einzeln**. Ein Klick wählt eine Zeile, und Auf/Ab verschieben die aktuelle Zeile.
  Die bereits ausgewählten Zeilen bleiben ausgewählt, bis der nächste Klick erfolgt.
- Wählen Sie **Keine**. Die Auswahl wird gelöscht, Klicks wählen nichts aus und die Liste
  bleibt leer.
- Sortieren Sie einen Header oder suchen Sie mit einem Filter, der eine ausgewählte Zeile ausschließt: Eine Sortierung behält die Auswahl bei, während eine Zeile, die die Ansicht verlässt, die Auswahl verlässt.

## Den Code lesen

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', rowHeaders=True,
    selectionMode='^.mode', selectedId='^.id', selectedPkeys='^.keys',
    selected_description='^.names', height='300px')
```

Die Knotenbezeichnung identifiziert die Zeile (`r1`, `r2`, …). Die Tabelle schreibt nur in die von ihr deklarierten Ausgabepfade. Hier sind das `selectedId`, `selectedPkeys` und die Familie `selected_<field>`. Die Tabelle schreibt immer auch `selectionLength` neben die anderen Pfade. Weitere Pfade wie `selectedIndex`, `selectedRowidx`, `selectedNodes` und `selectedRowData` funktionieren genauso.

Das Raster deklariert `selectionMode` und `selected_<field>`, daher leitet `frameGrid` sie ohne Präfix an das Raster weiter. Die Pfade sind relativ zum Container
`datapath`, daher liest die Seite unter dem Raster sie mit `^.id`, `^.keys`, `^.names`
und `^.selectionLength`. Die Auswahl wird nie als Bearbeitungsänderung gezählt.
