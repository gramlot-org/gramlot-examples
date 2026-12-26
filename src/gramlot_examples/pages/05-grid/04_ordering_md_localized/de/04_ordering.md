# Mehrspaltige Sortierung und Zeilenziehen

Rohe Bag-Werte nach mehreren Kriterien sortieren und dann eine manuelle Zeilenreihenfolge festlegen.

## Probieren Sie es aus

Klicken Sie auf Kategorie, dann Umschalt+Klick auf Menge. Vergleichen Sie gleiche Kategorien. Ziehen Sie eine Zeile, um zur manuellen Reihenfolge zu wechseln; die Sortierungsindikatoren werden gelöscht.

## Code lesen

Zahlen werden als rohe Bag-Zahlen sortiert, einschließlich 2 und 12. Die Sortierung berechnet einen Index basierend auf den ursprünglichen Knoten in der Collection-View dieses Gitters; sie ordnet den geschäftlichen Bag nie neu an oder kommentiert ihn. Ziehen Sie eine Zeile vor oder nach einer anderen: `selfDragRows=True` fordert dieselbe View auf, ihren Index zu aktualisieren und die aktive Sortierung zu löschen. Ein weiteres Gitter über demselben Bag behält seinen eigenen Index und seine Kriterien.

Die benachbarte `_data.tytx` stellt die Beispielzeilen bereit. Die Zellen sind schreibgeschützt. Verwenden Sie die Galerie-Einstellungen, um Designs und den Hell-/Dunkelmodus zu vergleichen. Das Neu laden stellt die Beispiel-Daten wieder her; diese Beispiele werden nicht auf einem Server gespeichert.

Für gemischte Richtungen: Klicken Sie auf Kategorie (aufsteigend), Umschalt+Klick auf Menge (aufsteigend), dann Umschalt+Klick auf Menge erneut (absteigend). Header-Pfeile zeigen Richtung und Zahlen zeigen Priorität. Diese Anforderungen wirken sich nur auf diese Gitteransicht aus.
