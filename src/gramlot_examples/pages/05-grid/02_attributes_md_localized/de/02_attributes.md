# Zeilen als Attribute

Lesen Sie die gleiche Art von Datensätzen aus Knotenattributen, mit typisierten numerischen und booleschen Zellen.

## Probieren Sie es aus

Inspect Data: Der Zeilenwert ist leer und seine Felder sind Attribute. Null und false bleiben sichtbar.

## Code lesen

`rowMode='attributes'` liest Felder aus den Attributen jedes Zeilenknotens. `dtype='L'`, `dtype='N'` und `dtype='B'` deklarieren Ganzzahlen, Zahlen und boolesche Werte. Das Preisformat ändert nur die Anzeige: Sortierung verwendet immer noch die ursprüngliche Zahl. Vergleichen Sie die Nullmenge und das Flag für falsche Verfügbarkeit mit Data.

Der angrenzende `_data.tytx` stellt die Beispielzeilen bereit. Die Zellen sind schreibgeschützt. Verwenden Sie die Galerie-Einstellungen, um Designs und den Hell-/Dunkelmodus zu vergleichen. Das Neu laden stellt die Beispiel-Data wieder her; diese Beispiele werden nicht auf einem Server gespeichert.
