# groupBox: Felder gruppieren und Daten kopieren

**Probieren Sie das aus:** Bearbeiten Sie den Kunden und verwenden Sie dann den Kopierbefehl der Gruppe. Nur dieser Datenpfad wird kopiert; die Notiz in der anderen Gruppe ist ausgeschlossen. TYTX bewahrt Typen.

Gruppieren Sie Kundendaten unter einer Überschrift. Kopieren Sie TYTX mit seinen Typen oder wählen Sie einfaches JSON aus dem Kopiermenü.

**Verwendet:** die 0.3-Eingaben und Layout-Sammlungen, labelbox und Source/Data-Bindungen. Keine Datenbank, Formularspeicherservice oder Endpunkte.

<details>
<summary>Weitere Details</summary>

`groupBox` liefert eine Überschrift um eingefügte Source-Kinder. `lbl_variant="underline"` liefert eine leichtere Überschrift. `copy=True` liest die aktuelle Bag an der expliziten Gruppe `datapath`, einschließlich verschachtelter Daten. Der standardmäßige Zwischenablagetext ist TYTX und bewahrt unterstützte Typen und Knotenattribute. Die JSON-Option des Menüs verwendet Bag-Werte als gewöhnliches Objekt; sie lässt Knotenattribute weg und kann Typunterscheidungen verlieren. Es kopiert keinen gerenderten Text, abgelehnte Entwürfe oder unzusammenhängende Daten. Der Browser muss Zwischenablagenschreibzugriff zulassen; eine verweigerte Operation wird neben der Kopieraktion ohne Datenänderung gemeldet.

**Beispieldaten:** `06-group_box_data.tytx` liefert die ursprüngliche Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Zustand; Bindungen verarbeiten spätere Bearbeitungen.

</details>

## Wählbare Überschrift

Öffnen Sie das kleine Chevron neben **Interne Notiz** und wählen Sie **Öffentliche Notiz**. `lbl_values` liefert `code:Caption` Auswahlmöglichkeiten; `lbl_value="^other.kind"` liest und schreibt den Code in Daten. Die Überschrift zeigt ihre Beschriftung an. Die Notiz und ihr Widget bleiben unverändert: Das Auswählen einer Überschrift ersetzt nicht den Inhalt. Das gleiche Labelbox-Menü funktioniert auf gewöhnlichem HTML und Eingabekomponenten. Ein einfaches `lbl` bleibt eine feste Bezeichnung.
