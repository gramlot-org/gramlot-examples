# Floating: Seite nutzbar halten

**Probieren Sie das:** Öffnen Sie das Floating-Fenster und verwenden Sie dann den Hintergrund-Zähler. Beide bleiben nutzbar. Bearbeiten Sie den Titel und beobachten Sie die Seitenaktualisierung; schließen und öffnen Sie erneut, um den gleichen Entwurf beizubehalten.

1. Floating öffnen und bearbeiten **Titel**. Die Seite und das Fenster binden an dasselbe `workspace.title`.
2. Probieren **Titel in Großbuchstaben** in der oberen Symbolleiste. Sie schreibt Data; Bindungen aktualisieren beide Ansichten.
3. Verschieben, Größe ändern, reduzieren oder maximieren Sie das Fenster und stellen Sie es dann wieder her. Das Floating ist nicht modal: Der Hintergrund-Zähler bleibt nutzbar, auch während Sie bearbeiten oder das Fenster reduzieren.
4. Schließen mit **Fertig** oder × und erneut öffnen. Das Schließen ändert `workspace.open`; es behält Source und Entwurf bei.

Die Beispieldaten stammen aus `05-floating_data.tytx`. Die begleitende Bag initialisiert den Demonstrationszähler ebenfalls auf Null. Die Zähleranzeige verwendet `"^.clicks"` mit `mask="Background clicks: {}"`; Zeigerausdrücke gehören zu Attributen, nicht zu Knotentext. Das Klicken auf die Schaltfläche schreibt nur lokale Data. Es gibt keine Speicheroperation oder Serverpersistenz in diesem Lehrbeisspiel.

Das Fenster zeigt `window.frame.top`, `.center` und `.bottom`: eine Symbolleiste oben, ein Formlet in der Mitte und einen rechts ausgerichteten Fertig-Befehl unten. Alle bleiben während Fenstervorgängen die gleichen Komponenten.

Verschiebung, Größenänderung und Reduzierung sind für floatingPane standardmäßig aktiviert; Maximierung ist hier explizit aktiviert.


**Drei Symbolleisten-Regionen:** das Fenster besitzt eine `framePane`. Die linke Region enthält eine vertikale Icon-Symbolleiste, die obere Region enthält die Haupt-Symbolleiste und die untere Region enthält die Schließ- oder Speichern-/Abbruch-Aktionen. Die Mitte bewahrt die bearbeitbaren Felder. Probieren Sie einen Befehl von links aus und beobachten Sie die gleiche Data-Aktualisierung in der Mitte; Die Symbolleistenrichtung ändert die Darstellung, nicht die Befehlszugehörigkeit.
