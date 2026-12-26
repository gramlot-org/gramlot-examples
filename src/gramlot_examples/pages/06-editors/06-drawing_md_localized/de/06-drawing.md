# Bildanmerkungen

> **Das lernen Sie**
>
> Annotieren Sie ein Bild mit einem `drawingPane`. Die Komponente stellt ihre Symbolleiste bereit
> und schreibt die bearbeitbaren Formen direkt in eine Data Bag.

## Probieren Sie es aus

Wählen Sie **Pfeil**, **Zeichnen** oder **Kreis** und ziehen Sie auf den Plan. Wählen Sie **Text**,
klicken Sie auf das Bild, geben Sie eine Notiz ein und drücken Sie die Eingabetaste. Escape bricht die Textbearbeitung ab. Verwenden Sie **Auswählen** um eine Anmerkung zu verschieben; doppelklicken Sie auf eine Textnotiz, um sie zu bearbeiten.
**Farbe** und **Stiftstärke** ändern die ausgewählte Anmerkung und nachfolgende Striche.
**Löschen** entfernt die ausgewählte Anmerkung.

Öffnen Sie Inspector und untersuchen Sie `drawing.annotations` in Data, während Sie eine Anmerkung zeichnen oder verschieben. Das Bild bleibt unverändert: Anmerkungen sind eine separate Ebene. Sie können Beispiel, Erklärung und Code trennen, um sie nebeneinander zu vergleichen; durch Schließen eines getrennten Bereichs wird es wieder in seinen Reiter eingefügt.

## Der wesentliche Code

`datapath="drawing"` gibt dem Beispiel seinen eigenen Data-Bereich. Der relative Pfad
`.annotations` gehört zu diesem Bereich. Der Begleiter `06-drawing_data.tytx`
initialisiert ihn als leere **Bag**, geladen von der Galerie, bevor die Seite ausgeführt wird.
`drawingPane` bearbeitet diese ursprüngliche Bag; die Seite benötigt keinen Initialisierungscode.

`image=IMAGE` liefert einen kleinen in sich geschlossenen SVG-Grundriss, daher benötigt dieses Beispiel keinen Bildserver. Ersetzen Sie diese Konstante durch Ihre eigene Bild-URL.
`annotations="^.annotations"` verbindet die Komponente mit der ursprünglichen Bag. Die Komponente stellt ihre Tools bereit; die Seite implementiert keine Zeichnungsereignisse und dupliziert nicht die Symbolleiste. `height="480px"` reserviert einen nutzbaren Bearbeitungsbereich.

## Was die Bag enthält

Jede Anmerkung ist eine untergeordnete Bag mit einem Typ, Koordinaten, Farbe und Strichstärke. Pfeile speichern ihre zwei Endpunkte; Kreise speichern einen Mittelpunkt und einen Radius; freihändige Striche speichern eine Liste von Punkten; Textanmerkungen speichern ihren Text und ihre Position. Koordinaten beziehen sich auf die ursprünglichen Bilddimensionen, daher ändert das Ändern der Größe der Ansicht nicht die gespeicherte Geometrie. Das Bearbeiten oder Löschen einer Form aktualisiert diese Bag.

Dieses Beispiel behält Anmerkungen **nur auf der Data der aktuellen Seite**. Es lädt das Bild nicht hoch, vereint Anmerkungen darin oder speichert auf einem Server. Das Neuladen der Seite beginnt mit einer leeren Bag. Serverpersistenz ist ein separater Schritt.
