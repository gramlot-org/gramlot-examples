# Kundendetails

Ändern Sie den Kundentyp, bearbeiten Sie Kontaktdetails und kehren Sie zum vorherigen Typ zurück: sein Entwurf bleibt verfügbar.

## Warum hier ein Grouplet verwenden?

Ein Remote-Parameter wählt die Kundenfelder aus. Gemeinsame Kontakt-Data werden mit einer Live-Vorschau geteilt; das Wechseln des Fragments verwirft den Entwurf nicht.

Dies ist ein bearbeitbares Geschäftsszenario mit vollständigen Feldern und einer Live-Vorschau. Die gleichen typisierten Source/Data-Mechanismen handhaben alle Eingaben und Aktualisierungen. Jede erforderliche Python `@source` Methode ist im Code sichtbar; die JavaScript-Seite ist äquivalent.

## Probieren Sie es aus

Ändern Sie den Kundentyp, bearbeiten Sie Kontaktdetails und kehren Sie zum vorherigen Typ zurück: sein Entwurf bleibt verfügbar. Bearbeiten Sie mehrere Felder und vergleichen Sie die Vorschau. Textfelder werden beim Tippen aktualisiert. Öffnen Sie den Inspector, um die unterschiedlichen Data-Pfade zu sehen. Das Neuladen der Browser-Seite setzt das Beispiel zurück; es gibt kein Datenbank-Speichern in dieser Lektion.

## Alte Referenz

GenroPy `test_grouplets/01_grouplet_basics.py` zeigt vollständige Adress- und Kontakt-Editoren, explizite Wertpfade und gleichzeitige Grouplets. Der verschachtelte Fall verwendet auch die Komposition-/Relative-Scope-Lektion von `08_grouplet_edge_cases.py` und
`resources/grouplets/examples/recursive_grouplet.py`. Diese Beispiele verwenden explizite `@source`-Methoden von Gramlot. Daraus folgt nicht, dass der frühere Ressourcenlader oder die bei Bedarf geladenen rekursiven Registerkarten portiert wurden.

## Grenze

Grouplets bilden bearbeitbare Abschnitte. Sie liefern von sich aus nicht Formularspeicherung/Abbruch, Datenbankpersistenz, einen Assistenten oder ein Raster. Die Panels hier sind gewöhnliches Layout und CSS, keine Implementierungen von GroupletCard oder GroupletForm.
