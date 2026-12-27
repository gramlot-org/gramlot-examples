# Synchronisierte Diagramme

Lesen Sie zwei Messungen in derselben Sekunde mit einem gemeinsamen X-Cursor.

## Probieren Sie es aus

Bewegen Sie sich im oberen Diagramm zu Sekunde 6. Das untere Diagramm folgt an der gleichen X-Position. Lesen Sie 16 m/s und 89 W auf ihren separaten Skalen. Wählen Sie **Getrennt** und bewegen Sie sich erneut. Wählen Sie **Verknüpft** um das Tracking wiederherzustellen.

## Funktionsweise

Beide Ansichten lesen die gleichen Zeilen. Die erste bindet ihre Engine-Optionen an `^.options`; die zweite an `^.peer`. Der Selector ändert nur `.peer.syncKey`. Passende Schlüssel verknüpfen die X-Cursor. Jedes Diagramm behält seine eigene Y-Skala bei.
