# Spaltengruppen und Zeilenhöhen

Spalten gruppieren, mehrzeilige Notizen anzeigen und einzelne Zeilen in der Größe ändern.

## Probieren Sie es aus

Ziehen Sie eine Spaltenkante oder eine Zeilennummernkante. Verschieben Sie Spalten zwischen visuellen Positionen: Sie behalten ihre Gruppenmitgliedschaft.

## Code lesen

`struct().colgroup(...)` deklariert benannte Spaltengruppen. Farben verwenden Theme-Variablen. Die Spalte „Notizen“ verwendet `white_space='pre-wrap'`. `rowHeaders=True` generiert Zeilennummern; `rowResize=True` ermöglicht individuelle Höhenänderungen. Ziehen Sie eine Spaltenkante, um ihre Breite in der Data-Struktur zu ändern, oder ziehen Sie eine Spalte, um sie zu verschieben; ihre ursprüngliche Gruppenmitgliedschaft wird beibehalten. Ziehen Sie die untere Kante einer Zeilennummer, um die Höhe zu ändern; Doppelklick setzt sie zurück.

Die benachbarte `_data.tytx` liefert die Beispielzeilen. Die Zellen sind schreibgeschützt. Nutzen Sie die Galerie-Einstellungen zum Vergleichen von Themes und Hell-/Dunkel-Modus. Das Neuladen stellt die Beispiel-Data wieder her; diese Beispiele werden nicht auf einem Server gespeichert.
