# Verschachtelte Grouplets

Bearbeiten Sie die Standortkontakte, Adresse und Zugangshinweise, laden Sie dann den zusammengesetzten Abschnitt neu, ohne den Entwurf zu verlieren.

## Warum hier ein Grouplet verwenden?

Die äußere @source site_profile setzt zusammen contact_fields und address_fields auf relativen Pfaden. Ein Neuladen rekonstruiert diese Fragmente und bewahrt ihre bearbeitbare Data.

Dies ist ein bearbeitbares Geschäftsszenario mit vollständigen Feldern und einer Live-Vorschau. Die gleichen typisierten Source/Data-Mechanismen verwalten alle Eingaben und Aktualisierungen. Jede erforderliche Python `@source` Methode ist im Code sichtbar; die JavaScript-Seite ist gleichwertig.

## Probieren Sie es aus

Bearbeiten Sie die Standortkontakte, Adresse und Zugangshinweise, laden Sie dann den zusammengesetzten Abschnitt neu, ohne den Entwurf zu verlieren. Bearbeiten Sie mehrere Felder und vergleichen Sie die Vorschau. Textfelder werden beim Eingeben aktualisiert. Öffnen Sie den Inspector, um die unterschiedlichen Data-Pfade zu sehen. Das Neuladen der Browserseite setzt das Beispiel zurück; es gibt keine Datenbanksicherung in dieser Lektion.

## Referenz für ältere Versionen

GenroPy `test_grouplets/01_grouplet_basics.py` demonstriert vollständige Adress- und Kontaktbearbeiter, explizite Wertpfade und gleichzeitige Grouplets. Der verschachtelte Fall verwendet auch die Lektion zum Zusammensetzen/relativen Gültigkeitsbereich von `08_grouplet_edge_cases.py` und
`resources/grouplets/examples/recursive_grouplet.py`. Diese Beispiele verwenden explizite `@source`-Methoden von Gramlot. Daraus folgt nicht, dass der frühere Ressourcenlader oder die bei Bedarf geladenen rekursiven Registerkarten portiert wurden.

## Grenze

Grouplets stellen bearbeitbare Abschnitte zusammen. Sie liefern von sich aus kein Formularspeichern/Abbrechen, Datenbankpersistenz, einen Assistenten oder ein Raster. Die Panels hier sind gewöhnliches Layout und CSS, keine Implementierungen von GroupletCard oder GroupletForm.
