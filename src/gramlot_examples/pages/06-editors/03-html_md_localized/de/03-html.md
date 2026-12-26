# HTML-Editor

**Probieren Sie das aus:** Bearbeiten Sie den Code, wechseln Sie dann zur Vorschau und Rich-Text-Ansicht. Die drei Ansichten teilen einen Entwurf; die Vorschau zeigt das HTML ohne Ausführung der Skripte.

`codeMirror`, `htmlPreview` und `htmlEditor` sind an dieselbe HTML-Zeichenfolge in Data gebunden. Die Vorschau verwendet ein isoliertes iframe, in dem keine Skripte ausgeführt werden. Jodit bearbeitet den Dokumentinhalt im body. Der Inhalt des head, die Dokumentattribute und geschützte Blöcke im body bleiben dabei erhalten. Geschützte Blöcke können Sie nur in der Codeansicht ändern. Der visuelle Editor serialisiert das DOM. Dabei kann sich die Formatierung des HTML-Quelltexts ändern. Keine der Ansichten führt Python oder JavaScript aus.

**Beispieldaten:** `03-html_data.tytx` stellt die ursprüngliche Bag in Python und JavaScript bereit. Schnittstellenstandardwerte initialisieren den UI-Status; Bindungen verarbeiten spätere Bearbeitungen.
