# Einfaches Gitter · Bag-Werte

Beginnen Sie mit drei Spalten und einem Bag, dessen Zeilenwerte Bags sind.

## Probieren Sie es aus

Vergleichen Sie jede sichtbare Zeile mit den beispielhaften Daten. Dies ist das kleinste Gitter: storepath, rowMode und eine deklarierte Struktur.

## Code lesen

`rowMode='values'` liest jedes Feld aus dem verschachtelten Bag der Zeile. `storepath='.rows'` ist relativ zu `datapath='sample'`. Drei `struct().column(...)` Aufrufe deklarieren die sichtbaren Felder. Kein Frame, keine Symbolleiste oder Anwendungsereignishandler erforderlich.

Der angrenzende `_data.tytx` liefert die beispielhaften Zeilen. Die Zellen sind schreibgeschützt. Verwenden Sie die Galerie-Einstellungen, um Designs und den Licht-/Dunkelmodus zu vergleichen. Das Neuladen stellt die beispielhaften Daten wieder her; diese Beispiele werden nicht auf einem Server gespeichert.
