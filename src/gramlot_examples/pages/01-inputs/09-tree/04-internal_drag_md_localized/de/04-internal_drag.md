# Baumknoten mit Drag-and-Drop kopieren

**Probieren Sie das:** Ziehen Sie ein Dokument auf Inbox oder Projects, dann erweitern Sie diesen Ordner. Eine Kopie erscheint dort und das Original bleibt an Ort und Stelle; das gesperrte Archiv lehnt das Ablegen ab.

Ziehen Sie Project brief oder Meeting notes auf Inbox oder Projects, dann öffnen Sie diesen Ordner. Das gesperrte Archiv lehnt dieselbe Nutzlast ab. Das Ablegen auf einem kopierten Dokument lehnt es ebenfalls ab: nur die zwei beschreibbaren Ordner akzeptieren Dokumente.

## Daten zuerst

Python deklariert die Bags und beide Bäume. `onDrag` fügt einen hinzu `app/document` Snapshot; der Baum bietet auch `text/plain`, `nodeattr` und `treenode`. `dropTypes` wählt die Anwendungsnutzlast aus, `dropTags` erfordert das Document-Tag und `dropTargetCb` überprüft den tatsächlichen Zielknoten. Die Überprüfung läuft beim Loslassen erneut ab.

`onDrop` kopiert in die Bag des Zielknotens mit `setItem`. Der Baum reagiert auf diese Datenänderung. Es gibt keine DOM-Manipulation oder automatisches Verschieben/Kopieren im Framework. Eine wiederholte Kopie verwendet denselben Dokumentschlüssel und aktualisiert seinen bestehenden Eintrag.

## Abschluss

`effectAllowed='copy'` und `dropEffect='copy'` stimmen mit dem Browserbetrieb überein. `onDragEnd` aktualisiert den Gestusstatus; die quellenlokal `endDrag` Benachrichtigung folgt, selbst wenn dieser Rückruf fehlschlägt. Der Browsereffekt garantiert keinen Erfolg der Anwendungsoperation. Ein akzeptiertes Ablegen veröffentlicht auch quellenlokal `onDrop` bevor die Aktion abgeschlossen ist. Rückruffehler werden gemeldet und transientes Feedback wird bereinigt; bereits vorgenommene Datenänderungen werden nicht rückgängig gemacht.

Diese Erhöhung behandelt natives Maus-Drag innerhalb einer Seite/eines Renderers. Separate Browserfenster derselben Anwendung, typisierte Rückrufe, benutzerdefinierte Source-Vorschau und externe Dateien sind hier nicht implementiert. Touch- und Tastatur-Drag-Interaktionen sind nicht enthalten. Nutzlasten müssen unterstützte TYTX-Werte verwenden; nicht unterstützte verschachtelte JavaScript-Werte bleiben ein aufgeschobenes Abhängigkeits-Edge-Case.

**Beispieldaten:** `04-internal_drag_data.tytx` stellt die anfängliche Bag in Python und JavaScript bereit. Schnittstellenstandardwerte initialisieren den UI-Status; Bindings behandeln spätere Bearbeitungen.
