# Typst und PDF

**Probieren Sie das:** Bearbeiten Sie das Beispieldokument und überprüfen Sie seine Vorschau, generieren Sie dann das PDF. Die Kompilierung läuft lokal; dieses Beispiel verwendet gebündelte Schriftarten und keine externen Includes.

CodeMirror und `typstPreview` verwenden dieselbe Data-Zeichenkette. Die optionale `typst`
Kollektion enthält einen Browser Worker, WASM-Compiler/Renderer und lokale Schriftarten. Sie liegt außerhalb des Standardsatzes, daher deklariert diese Seite sie in `gramlots`
(`gramlot.collections.typst` in Python, `@gramlot/gramlot/collections/typst` in JavaScript); Seiten, die sie nicht deklarieren, laden den Compiler nie. Source und Preview sitzen auf einem breiten Bildschirm nebeneinander und stapeln sich auf einem schmalen. SVG und PDF stammen aus dem aktuellen Entwurf; ein Syntaxfehler deaktiviert den Download und zeigt die Compiler-Diagnose. Die gleiche Seite kann für serverlosen Einsatz exportiert werden.

Der erste Port unterstützt eigenständige Dokumente, keine Filesystem-Includes oder Remote-Pakete. Die Browser-Kompilierung verwendet Typst 0.14.2; die Editor-Grammatik unterstützt 0.15-Syntax, daher kann ein neueres Konstrukt hervorgehoben, aber vom Compiler abgelehnt werden. Die IDE fügt Code- und Preview-Tabs zu `.typ` Dokumenten hinzu; das Speichern schreibt trotzdem nur die Source über das vorhandene Remote-Edit-Gate.

**Beispieldaten:** `05-typst_data.tytx` liefert den anfänglichen Bag in Python und JavaScript. Interface-Standardwerte initialisieren den UI-Status; Bindings behandeln spätere Bearbeitungen.
