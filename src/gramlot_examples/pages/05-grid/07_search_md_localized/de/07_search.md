# Suche · Text, Zahlen und Datumsangaben

Ein FrameGrid, acht Beispielprodukte und ein Suchsteuerelement. Das abgerundete Feld enthält den Spaltenselektor, das Suchsymbol und eine interne Schaltfläche zum Löschen. Die Schaltfläche zum Löschen wird nur angezeigt, wenn Text vorhanden ist. Die Spaltenbeschriftung hat einen separaten, dezenten Hintergrund; der Fokus verwendet einen neutralen Rahmen ohne äußeren Halo. Klicken Sie auf das eingekreiste Informationssymbol, um Anweisungen zu erhalten, die für die ausgewählte Spalte geeignet sind.

## Ausprobieren

| Auswählen | Typ | Ergebnis |
| --- | --- | --- |
| Alle Spalten | `lamp` | Messinglampe und Schreibtischlampe |
| Produkt | `lamp\|desk` | Messinglampe, Eichenschreibtisch und Schreibtischlampe |
| Kategorie | `^Furniture$` | Die vier Möbeldatensätze |
| Menge | `> 2` | Vier Produkte mit mehr als zwei Einheiten |
| Menge | `= 0` | Pendelleuchte |
| Einzelpreis | `<= 100` | Messinglampe, Schreibtischlampe und Wandleuchte |
| Aktualisiert | `>= 2026-10-15` | Fünf Produkte, die am oder nach dem 15. Oktober aktualisiert wurden |

Text ist ein Regulärer Ausdruck ohne Unterscheidung von Groß- und Kleinschreibung. Ein einfaches Wort wird überall gesucht;
`^` und `$` verankern seinen Anfang/Ende, und `|` bedeutet entweder eine Alternative. **Alle Spalten**
suchen ihren angezeigten Text. Eine ausgewählte Zahlen-/Datumsspalte vergleicht ihren Raw-Bag-Wert mit `=`, `>`, `>=`, `<`, `<=` oder `!` (nicht gleich).

Verwenden Sie Dezimaltrennzeichen und lokale Datumsangaben aus Ihrem Browser-Gebietsschema; ISO-Datumsangaben werden ebenfalls akzeptiert. Dieses Seite erzwingt kein Gebietsschema. Die Eingabe bleibt visuell leer, bis Sie etwas eingeben. Klicken Sie auf **Suchanweisungen** (das eingekreiste i), um die Syntax der ausgewählten Spalte zu sehen; klicken Sie außerhalb oder drücken Sie die Escape-Taste, um die Anweisungen zu schließen.

Typ `>` nur in Menge: Eine Erklärung wird angezeigt und das letzte gültige Ergebnis bleibt sichtbar. Beenden Sie den Vergleich, um ihn anzuwenden. Die interne **×** oder **Escape**
löscht die Eingabe und stellt alle Zeilen wieder her. Das Wechseln von Spalten löscht die alte Abfrage. Das Sortieren eines Headers, das Suchen und anschließende Löschen behält die aktuelle Sortierung bei.

## Code lesen

```python
frame = pane.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True, height='330px')
s = frame.grid.struct()
s.column('description', name='Product')
s.column('quantity', name='Quantity', dtype='L')
s.column('price', name='Unit price', dtype='N')
s.column('updated', name='Updated', dtype='D')
```

`searchOn=True` aktiviert Alle Spalten plus die deklarierten Spalten. Verwenden Sie
`searchOn='Product:description,Stock:quantity'` für ein eingeschränktes Menü mit Ihren eigenen Beschriftungen, oder `searchOn='*LRN'` nur für numerische Spalten.

Der akzeptierte Filter und die abgeleiteten `filtered` Positionen gehören zur Collection View dieses Grids. Die ursprünglichen Bag-Datensätze werden freigegeben und sind unverändert. Die Suche ist lokal und sendet keine Abfrage an einen Server. Das benachbarte `_data.tytx` speichert die Beispieldaten; Python und JavaScript author equivalente Source. Die Lektion fügt keine anwendungslokale Filterung, Event-Handler oder doppelte Component-Styling hinzu.
