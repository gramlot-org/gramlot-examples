# Dialog: modale Bearbeitung

**Probieren Sie es aus:** Öffnen Sie den Dialog und versuchen Sie den Hintergrundcounter: er ist blockiert, bis Sie den Dialog schließen. Bearbeiten Sie den Titel, schließen und öffnen Sie erneut: der Entwurf wird beibehalten.

1. Öffnen Sie den Dialog und bearbeiten Sie **Titel**. Die Seite und das Fenster binden an dasselbe `workspace.title`.
2. Probieren Sie **Titel in Großbuchstaben** in der oberen Symbolleiste. Sie schreibt Data; Bindungen aktualisieren beide Ansichten.
3. Verschieben, Größe ändern, minimieren oder maximieren Sie das Fenster und stellen Sie es dann wieder her. Der Dialog bleibt modal, auch wenn er minimiert ist. Der Hintergrundcounter kann nicht verwendet werden, bis Sie ihn schließen.
4. Schließen mit **Fertig** oder × und öffnen Sie erneut. Das Schließen ändert `workspace.open`; es behält Source und Entwurf.

Die Beispieldaten stammen aus `04-dialog_data.tytx`. Der Companion Bag initialisiert auch den Demonstrationscounter auf Null. Die Counter-Anzeige verwendet `"^.clicks"` mit `mask="Background clicks: {}"`; Zeigerausdrücke gehören zu Attributen, nicht zu Knotentext. Das Schaltflächen-Klicken schreibt nur lokale Data. Es gibt keine Speicheroperation oder Serverpersistenz in diesem Lehrbespiel.

Das Fenster zeigt `window.frame.top`, `.center` und `.bottom`: eine Symbolleiste oben, ein Formlet in der Mitte und einen rechts ausgerichteten Fertig-Befehl unten. Alle bleiben während Fensteroperationen die gleichen Komponenten.

Verschieben, Größenänderung, Minimieren und Maximieren sind hier explizit aktiviert; Dialog-Standardwerte bleiben deaktiviert.


**Drei Symbolleistenbereiche:** das Fenster besitzt einen `framePane`. Seine linke Region enthält eine vertikale Symboolleiste, seine obere Region enthält die Haupt-Symbolleiste und seine untere Region enthält die Schließ- oder Speichern-/Abbrechen-Aktionen. Das Zentrum behält die bearbeitbaren Felder. Versuchen Sie einen Befehl von links und beobachten Sie die gleiche Data-Aktualisierung in der Mitte; die Richtung der Symbolleiste ändert die Präsentation, nicht die Befehlszugehörigkeit.
