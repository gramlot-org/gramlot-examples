# Zeilenaktionen im Baum

Auswählen **Notizen**, dann den Zeiger zu **Checkliste** bewegen, ohne deren Beschriftung anzuklicken. Der Baum verschiebt seine gemeinsame Aktionsleiste zur Checkliste. Drücken Sie deren Häkchen-Schaltfläche. Der bearbeitete Pfad wird `checklist`, während der ausgewählte Pfad
`notes`bleibt. Die Leiste folgt auch der fokussierten Zeile bei der Navigation mit der Tastatur.

Verschieben zu **Archiv**. Sein `actionMode` Attribut verbirgt die Inspektionsschaltfläche, während **Mehr**
verfügbar bleibt. Öffnen Sie das Dropdown und wählen Sie **Zeilenpfad aufzeichnen**. Der Bericht zeigt nun `archive` und zeigt immer noch `notes` als die Auswahl.

Navigieren Sie mit der Tastatur in den Baum und verwenden Sie Pfeiltaste oben oder unten, um eine Zeile zu fokussieren. Drücken Sie die Tabulatortaste, um ihre verfügbaren Aktionen zu erreichen, dann die Eingabetaste, um eine zu aktivieren.

Der Baum akzeptiert ein `rowActions` Kind. Hier enthält es eine Schaltfläche und ein Dropdown. Die benannte `actionState` Methode erhält `{item, path, action, state}`
für jedes Steuerelement mit einem `rowAction` Code und gibt zurück `{hidden, icon, title}`
synchron. Der Aktions- und Menücontroller erhalten den `item` und
`path` der Zeile von der Leiste. Ihre einzige Auswirkung ist die Aktualisierung des Seitenberichts.
