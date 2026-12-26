# Baumlabels und Zeilenstile anpassen

**Probieren Sie es:** Wählen Sie Notes aus und benennen Sie es um. Die Beschriftung ändert sich, während der Knotenschlüssel und der ausgewählte Pfad stabil bleiben.

Stil von Beschriftungen und Zeilen aus Bag-Metadaten, mit separaten geöffneten, geschlossenen und ausgewählten Zuständen.

## Probieren Sie es

`labelAttribute="caption"` verwendet ein Knotenattribut; ein fehlendes Attribut wird auf das Knotenlabel zurückgegriffen. Leere Beschriftungen bleiben leer. Die Standard-Beschriftungsklassen verwenden `labelClassOpened` oder `labelClassClosed` wenn nicht leer, ansonsten `labelClass`. `selectedLabelClass` wird bei Auswahl hinzugefügt. `node_class` gestaltet den Knotencontainer. Klassen werden als CSS-Teile bereitgestellt, zum Beispiel `.styled-tree::part(caption-open)`. Öffnen Sie Documents, wählen Sie Meeting notes aus und benennen Sie es um. Der ausgewählte Pfad bleibt `documents.notes`.

**Beispieldaten:** `02-labels_and_classes_data.tytx` stellt die initiale Bag in Python und JavaScript bereit. Schnittstellenstandards initialisieren den UI-Zustand; Bindungen handhaben spätere Änderungen.
