# Tablett-Arbeitsbereich

Ordnen Sie einen kleinen Arbeitsbereich an, ohne seinen Inhalt neu zu erstellen. Die vier Karten enthalten gewöhnliche Widgets: ein Border-Layout mit Registerkarten, zwei Schieberegler, eine Checkliste und einen Notizeneditor. Jeder Helper erstellt eine Karte; eine Schleife komponiert den Arbeitsbereich.

## Probieren Sie es aus

1. Bearbeiten Sie die Notiz und das Feld „Eigentümer“. Ziehen Sie eine Karte an ihrem dunklen Titel und passen Sie die Größe mit dem Griff unten rechts an. Ihre Bearbeitungen und aktiven Registerkarten bleiben erhalten.
2. Wählen Sie eine Karte, dann Shift+klicken Sie auf eine andere. Der Rand zeigt die Auswahl. Ziehen Sie einen ausgewählten Titel, um beide zusammen zu verschieben und ihren Abstand zu behalten. Alternativ können Sie vom leeren Tablett-Bereich ziehen, um mehrere Karten einzuschließen. Shift fügt zur Auswahl hinzu; Escape bricht das Rechteck ab.
3. Bringen Sie zwei Karten zusammen: auf der gleichen Ebene halten sie beim Kontakt an. Öffnen Sie das Ebenen-Symbol oben rechts und wählen Sie eine andere ganzzahlige Ebene (−10 bis +10). Karten auf verschiedenen Ebenen können sich überlappen; größere Zahlen erscheinen oben. Eine Ebenenänderung, die zu einer Überlappung führen würde, wird abgelehnt.
4. Drehen Sie vom Griff oben links; ändern Sie den Zoom mit dem anderen Symbol oben rechts. Der Kontakt verwendet jedes transformierte äußere Rechteck, ohne Schatten und abgerundete Ecken. Felder bleiben interaktiv.
5. Stellen Sie **Raster px** und **Umschalt °** in der Symbolleiste ein. Halten Sie Umschalt gedrückt, während Sie verschieben, die Größe ändern oder drehen, um zu rasten; lassen Sie es los, um sich frei zu bewegen. **Raster** zeigt nur das Raster an. Ein Schritt von null deaktiviert das Rasten.
6. Wählen Sie **Layout speichern**, ordnen Sie die Karten neu an, und wählen Sie **Wiederherstellen**. Position, Größe, Ebene, Rotation, Zoom, Auswahl und Symbolleisten-Einstellungen werden zum Snapshot zurückgesetzt. Der Inhalt der Karten wird nicht rückgängig gemacht.
7. **Layout sperren** blendet Griffe aus und deaktiviert die Anordnung, während Felder, Registerkarten und Schaltflächen weiterhin nutzbar bleiben.

Der Arbeitsbereich bleibt auf schmalen Bildschirmen absichtlich breit: Scrollen Sie, um alle Karten zu erreichen, anstatt ihre Steuerelemente in unlesbare Spalten zu komprimieren.

## Wo gehört was hin

Der äußere `framePane` bietet einen oberen Bereich für eine reguläre `menu(presentation="bar")` Symbolleiste und einen Mittelpunkt für das `trayPane`. Das Tablett verwaltet die Anordnung; die Symbolleiste verwendet Bindungen an ihre Einstellungen. Jedes direkte Kind hat ein stabiles `node_label` und ein `lbl`. Die Mitgliedschaft liefert Kartenchrome und Anordnungsgriffe.

`storepath="layout"` verweist auf den Data Bag. Jedes Kind verwendet seine `node_label` als Zeilenschlüssel:

| Pfad | Bedeutung |
| --- | --- |
| `layout.workspace.left`, `.top` | Position in Tablett-Koordinaten |
| `layout.workspace.width`, `.height` | Größe der unskalieren Karte |
| `layout.workspace.layer` | Stapel- und Kollisionsebene |
| `layout.workspace.rotation` | Winkel in Grad |
| `layout.workspace.scale` | Zoomfaktor; 1 bedeutet 100 % |
| `layout.workspace.selected` | Auswahlzustand |

Das Geschwisterelement `07-tray_data.tytx` liefert die Ausgangsanordnung als Bag. Die Karteinhalte haben ihre eigenen Datenpfade (`project`, `mixer`, `checklist`, `memo`). Das Ändern der Geometrie aktualisiert die DOM-Darstellung derselben Widgets; es ersetzt nicht deren Source und erstellt sie nicht neu.

## Speichern ist eine Data-Operation

Das Beispiel kopiert `layout` und `ui` mit `deepcopy()` in separate Snapshot-Pfade. Restore kopiert sie zurück. Dies zeigt einen Layout-Round-Trip **innerhalb der aktuellen Seite**: Das Neuladen der Seite verwirft den Snapshot. Eine Anwendung kann diesen Bag als TYTX serialisieren und über ihre eigene Server-API speichern. Das Beispiel speichert nicht stillschweigend im Browser-Speicher oder auf der Festplatte.

Nutzen Sie die Registerkarte „Code“, um die Python- und JavaScript-Versionen zu vergleichen. Die Hilfsfunktionen sind gewöhnliche Funktionen: Verwenden Sie eine unter einem anderen Datenpfad erneut, um ihr unabhängige Daten zu geben.
