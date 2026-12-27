# FrameGrid

Der Rahmen verbindet ein schreibgeschütztes Raster mit gewöhnlichen Befehlsleisten. Ändern Sie das Design, die Farben oder den Hell-/Dunkelmodus in der **Galerie-Einstellungen**: die Seite folgt der Galerie ohne eigenen Design-Selector.

## Probieren Sie es aus

- Klicken Sie auf einen Spaltenkopf zum Sortieren; Shift+Klick fügt Kriterien mit sichtbaren Prioritäten hinzu.
- Ziehen Sie eine Zeile, um die manuelle Reihenfolge zu ändern. Dies ändert die Indizes dieser Ansicht und löscht die Sortierung,
  während die physische Bag-Knotenreihenfolge unverändert bleibt.

- Scrollen Sie horizontal durch Bestelldetails, Lieferung und Alternativen. Die
  Bildlaufleiste gehört zu den Zeilen, unter den Kopfzeilen.
- Verwenden Sie **Ersten Preis aktualisieren**: der Befehl erreicht das zentrale Raster und aktualisiert
  seine erste Zeile in der Data Bag. **Letzte Zeile entfernen** aktualisiert auch die Anzahl.
- Machen Sie die Vorschau schmaler. Die gemeinsame Symbolleiste verschiebt ihre Aktionsgruppe in den Überlauf.
- Ziehen Sie einen Spaltenkopf, um ihn zu verschieben. Er behält seine ursprüngliche Gruppe: das farbige Band
  teilt sich in zusammenhängende Läufe auf und verbindet sich wieder, wenn seine Spalten benachbart werden.
- Ziehen Sie die rechte Kante einer Kopfzeile zum Ändern der Größe; Escape bricht die Vorschau ab. Pfeiltasten auf
  dem Größenänderungsgriff passen die Breite an; Alt+Pfeiltaste auf der Kopfzeile verschiebt die Spalte.
- Notizen verwenden die Legacy- `white_space='pre-wrap'` Eigenschaft. Group `background` und
  `color` verwenden Palettenvariablen, sodass die Bänder dem Galeriedesign folgen.
- Ziehen Sie die untere Kante einer Zeilennummer, um diese einzelne Zeilenhöhe anzupassen.
  Doppelklick oder Startseite stellt die automatische Höhe wieder her; Pfeiltaste oben/unten passt sie an und
  Escape bricht einen aktiven Ziehvorgang ab. Andere Zeilen und Raster behalten ihre eigenen Höhen.
- Öffnen Sie Code, um das kurze `main`zu vergleichen, die Spaltenstruktur und die Leisten.

## Code lesen

`frameGrid(...)` gibt einen gewöhnlichen Rahmen zurück. `frame.grid.struct()` deklariert die Spalten; `frame.top` und `frame.bottom` halten `menu(presentation='bar')`. Gruppen, Abstände und Befehlsrouting sind die gleichen Mechanismen wie in den anderen Symbolleisten-Lektionen.

### Wo jedes Schlüsselwort hingeht

`frameGrid` empfängt die Schlüsselwörter zweier Elemente und leitet sie nach Liste weiter:

- Ein Schlüsselwort ohne Präfix, das das Raster als Parameter deklariert, geht zum Raster:
  `storepath`, `rowMode`, `rowHeaders`, `rowResize` und `selfDragRows` hier.
- Jedes andere Schlüsselwort geht zum Rahmen: `datapath`, `height`, `id`, `border` und
  die anderen Stilattribute.
- `grid_<name>` erzwingt ein Attribut auf das Raster und `frame_<name>` auf den Rahmen;
  das Präfix wird entfernt. Diese Seite verwendet `grid_id` für die Raster-ID und
  `grid_selfsubscribe_updateFirst` zum Abonnieren des Rasters für die zwei Befehle;
  `frame_overflow` setzt den Rahmen-Überlauf.
- Das zweimalige Vergeben desselben Namens, beispielsweise `rowHeaders` und `grid_rowHeaders`, ist ein
  Fehler.

Die Liste folgt den deklarierten Parametern des Gitters, daher wird ein neuer Gitterparameter geroutet, ohne `frameGrid`zu ändern. Der gleiche Aufruf setzt das Gitter, den Frame und die Befehle ohne separate `frame.grid.set_attr(...)`.

Das benachbarte `_data.tytx` enthält zwölf Beispielaufträge als Zeilenattribute.
`rowMode='attributes'` macht dies deutlich. Die Beträge sind Beispielfelder; `rowHeaders=True` generiert die Zeilennummern mit dem gemeinsamen Kopfzeilenstil und behält sie nach dem Entfernen in der Reihenfolge. Der kleine Update-Handler berechnet seine Beispielbeträge von Hand; die Lektionen zu Formeln zeigen, wie eine Spalte sie berechnet.

Die Struktur ist gewöhnliche Data: `view_0.rows_0` enthält die geordneten Zellknoten und
`info.columnsets` enthält Gruppendefinitionen. Jede Zelle behält ihre `columnset`
Referenz; Größenänderung schreibt ihre `width`. Die verschachtelte Python-Deklaration wird vom Data-Setter in diese Legacy-Darstellung konsumiert. Es gibt kein separates Order-Array, und Änderungen sind im Galerie-Inspector sichtbar.

`rowResize=True` ermöglicht diese Gesten. Manuelle Höhen gehören zu dieser Gitterinstanz und werden zurückgesetzt, wenn das Beispiel neu geladen wird; die gemeinsamen Daten bleiben unverändert.

Die Zeilenwerte sind nicht direkt bearbeitbar. Auswahl, Formeln und Summen haben ihre eigenen Lektionen; gefrorene Spalten und ein Konfigurator sind nicht Teil dieses Beispiels. Das Neu laden des Beispiels stellt seine Beispiel-Data wieder her; die Schaltflächen speichern nicht in einer Datenbank.


## Durchsuchen Sie die Sammlung

`frameGrid(searchOn=True, ...)` fügt das gemeinsame Suchsteuerelement in der oberen Leiste hinzu. Wählen Sie **Alle Spalten** oder eine Spalte aus ihrem Menü. Textsuchen sind case-insensitive reguläre Ausdrücke: probieren Sie `lamp|desk` unter Produkt. Für Qty oder Einheitspreis verwenden Sie einen Vergleich: `> 2`, `<= 100`, `= 4`, `! 0` (auch `# 0` und `!= 0`). Numerische Interpunktion folgt dem Browser-Gebietsschema. Ein unvollständiger Ausdruck zeigt einen Fehler und behält das letzte akzeptierte Ergebnis.

Jede Sammlungsansicht verwaltet Filter und Sortierung selbst. Die Sortierung gilt für die gesamte Sammlung. Nach dem Löschen der Suche erscheinen alle Zeilen in ihrer aktuellen logischen Reihenfolge. Beim Ziehen bleiben ausgeblendete Zeilen erhalten und wie ohne Filter werden die Sortierkriterien gelöscht. Eine Änderung in Data kann eine Zeile ein- oder ausblenden. Der Filter löscht und kopiert keine Datensätze und schreibt keine Sortiermetadaten in die fachliche Bag.

Für ein eingeschränktes Menü verwenden Sie `searchOn='Product:product,Quantity:quantity'`; die Legacy `searchOn='*LRN'` wählt numerische Spalten aus. Datumspalten verwenden Vergleiche wie `>= 28/10/2026` in einem italienischen Locale. Ein Suchfeld in voller Länge kann mit seiner Schaltfläche zum Löschen oder mit Escape gelöscht werden.
