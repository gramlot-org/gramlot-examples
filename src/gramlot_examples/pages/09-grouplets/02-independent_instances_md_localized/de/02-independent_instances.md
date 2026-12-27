# Unabhängige Adresseditoren

Bearbeiten Sie die Lieferadresse einer Bestellung, während die Rechnungsadresse unverändert bleibt.

## Warum hier ein Grouplet verwenden?

Eine @source address_fields Methode erstellt zwei vollständige Editoren unter separaten order.billing- und order.shipping-Pfaden. Routing-Vorschauen folgen den Daten ohne weitere RPC-Aufrufe.

Dies ist ein bearbeitbares Geschäftsszenario mit vollständigen Feldern und einer Live-Vorschau. Die gleichen typisierten Source/Data-Mechanismen behandeln alle Eingaben und Aktualisierungen. Jede erforderliche Python `@source` Methode ist im Code sichtbar; die JavaScript-Seite ist gleichwertig.

## Probieren Sie es aus

Bearbeiten Sie die Lieferadresse einer Bestellung, während die Rechnungsadresse unverändert bleibt. Bearbeiten Sie mehrere Felder und vergleichen Sie die Vorschau. Textfelder werden aktualisiert, während Sie eingeben. Öffnen Sie den Inspector, um die unterschiedlichen Data-Pfade zu sehen. Das Neuladen der Browser-Seite setzt das Beispiel zurück; es gibt keine Datenbankspeicherung in dieser Lektion.

## Legacyreferenz

GenroPy `test_grouplets/01_grouplet_basics.py` zeigt vollständige Adressen- und Kontakteditoren, explizite Wertpfade und gleichzeitige Grouplets. Der verschachtelte Fall nutzt auch die Lektion zur Komposition/relativem Geltungsbereich von `08_grouplet_edge_cases.py` und
`resources/grouplets/examples/recursive_grouplet.py`. Diese Beispiele verwenden explizite `@source`-Methoden von Gramlot. Daraus folgt nicht, dass der frühere Ressourcenlader oder die bei Bedarf geladenen rekursiven Registerkarten portiert wurden.

## Grenze

Grouplets komponieren bearbeitbare Abschnitte. Sie bieten von sich aus keine Formular-Speichern/Abbrechen-Funktion, Datenbankpersistenz, Assistenten oder Raster. Die Panels hier sind gewöhnliches Layout und CSS, keine Implementierungen von GroupletCard oder GroupletForm.
