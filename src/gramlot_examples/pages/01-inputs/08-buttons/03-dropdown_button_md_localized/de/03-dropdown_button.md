# Dropdown-Schaltflächen und Befehlsmenüs

**Probieren Sie es:** Öffnen Sie Export und wählen Sie CSV. Wiederholen Sie mit gehaltener Umschalttaste: der Befehl wird auch zur Hauptaktion. Das nicht verfügbare Element kann nicht ausgeführt werden.

Die Hauptfläche wird ausgeführt; der Pfeil öffnet das Menü. Wählen Sie mit Umschalt einen Befehl aus, um ihn auszuführen und als Standard festzulegen.

**Verwendung:** integrierte Befehlskomponenten, Source, Data und die gemeinsame Action-Engine. Keine Endpunkte oder Datenbank.

<details>
<summary>Weitere Details</summary>

`dropDownButton` ist ein geteilter Befehl: die Hauptfläche öffnet sein Menü nie. Der Pfeil öffnet es; Pfeiltasten, Pos1/Ende und Escape navigieren oder schließen es. Normale Auswahl führt nur aus; Umschalt+Auswahl führt aus und ändert die Standard-Action/Beschriftung. `persist=True` erfordert eine stabile ID und speichert den Elementcode für diese Seiten-URL im Browser-Speicher. Nichts Ausführbares wird gespeichert. Bei Toucheingabe führt normale Auswahl aus; das Festlegen eines Standards erfordert derzeit Umschalt. Dies ist ein lokales flaches Menü ohne verschachtelte Menüs oder Schaltflächenleisten.

**Beispieldaten:** `03-dropdown_button_data.tytx` liefern die ursprüngliche Bag in Python und JavaScript. Interface-Standardwerte initialisieren den UI-Status; Bindings verwalten spätere Bearbeitungen.

</details>
