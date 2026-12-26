# Erkunden Sie Komponenten mit gramlotCatalog

Drücken Sie das Palettensymbol, um den Katalog zu öffnen. Verschieben Sie das Fenster über die Titelleiste oder ändern Sie die Größe von einer Ecke aus. Schließen Sie es und drücken Sie die Palette erneut, um es wieder zu öffnen.

In **Gramlot**, ändern Sie **Variant** von **Default** in **primary**. Die Schaltfläche ändert sich und der Python-Snippet erhält `variant="primary"`. Wählen Sie **Default** erneut aus, um dieses Argument zu entfernen.

Suchen Sie nach `horizontalSlider` und wählen Sie es aus. Der Katalog erstellt eine Live-Vorschau für Komponenten mit einem in sich geschlossenen Beispiel. Für andere Einträge verwenden Sie die Deklaration, um zu sehen, welche Parameter die Komponente benötigt.

Wählen Sie ein Widget aus, um seine **CSS-Variablen** und ihre Werte im aktuellen Theme zu überprüfen.

In **Icons**, öffnen Sie **base → formatting** um die Regular- und Fill-Zeichnungen für `align-left`zu vergleichen, oder suchen Sie nach einem Symbol nach Name. Verwenden Sie **Icon size (px)** in der Werkzeugleiste, um beide Vorschaubilder zu ändern. Der **Options** Drawer ermöglicht es Ihnen, die Glyphe und ihr Feld für Normal, Hover, Selected und Checked anzupassen. Ein Site-Administrator kann die optionale Symbolauswahl für die Website und die Stil-Voreinstellung für das aktuelle Theme speichern.

## Wählen Sie die Startkomponente aus

Die Schaltfläche setzt `.open` auf true. Das schwebende Fenster bindet an diesen Wert und löscht ihn, wenn Sie das Fenster schließen. Sein Zentrum enthält den Katalog mit `datapath=".catalog"`. Ein einzelnes `dataSetter` auf diesem Source-Knoten setzt `.components.selectedPath` auf `buttons.button` wenn das Beispiel geöffnet wird.

Setzen Sie `.selectedPage` auf `icons` um das Symbolgitter zu öffnen, oder `gramlot` um zur Widget-Struktur zurückzukehren. Verwenden Sie `html` und `svg` für ihre Elementbäume.
