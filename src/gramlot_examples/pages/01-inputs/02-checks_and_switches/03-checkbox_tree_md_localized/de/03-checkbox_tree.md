# Hierarchische Auswahlmöglichkeiten

Öffnen **Dokumente** und prüfen Sie den Dokumentzweig, ohne ihn zu erweitern. In Python und JavaScript `eagerCheck` lädt die untergeordneten Elemente von **catalog** sofort. Die ausgewählten Pfade zeigen `documents.catalog.guide` und `documents.catalog.reference` während der Zweig noch geschlossen ist. Erweitern Sie den Zweig, um die beiden Häkchen zu überprüfen. **Löschen** entfernt die bearbeitbare Auswahl. Die festen und gesperrten Elemente behalten ihre ursprünglichen Zustände.

Die initiale Data Bag enthält die zwei deaktivierten Elemente und ihre checked-Attribute. Ein Remote-Zweig stellt die Katalogkinder bereit. Das gleiche checkBoxText-Widget rendert den Baum, wendet die deaktivierten Zustände an und schreibt die ausgewählten Pfade in Data. Die Escape-Taste schließt sein Popup.

Eine Hierarchie kann auch eindeutige Knotencodes als Bezeichner verwenden. Die code- und caption-Attribute ermöglichen es, die angezeigten Namen zu ändern, während Auswahlmöglichkeiten ihre gespeicherte Identität behalten.
