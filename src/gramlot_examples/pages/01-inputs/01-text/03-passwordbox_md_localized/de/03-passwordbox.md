# Passwortfelder

**Probieren Sie es aus:** Geben Sie ein erfundenes Passwort in ein Feld ein. Das andere folgt, während beide den Text maskieren; dies ist ein Bindungsbeispiel, keine Anmeldeform.

Zwei Passwortfelder teilen einen Beispielwert. Der Browser maskiert die Zeichen; das Ändern eines Felds aktualisiert das andere.

**Verwendet:** die 0.3-Eingabesammlung, gemeinsames Labelfeld, Source, Data und Bindungen. Keine Endpunktaufrufe, Speicher oder Validierungs-Engine.

<details>
<summary>Weitere Details</summary>

`passwordbox` umhüllt eine native Passworteingabe. Die Maskierung ändert die Anzeige, nicht den Wert in Data: diese Lektion verwendet ein Beispiel, und der Inspector kann diesen lesen. Es hat dasselbe Verhalten bei Zeichenketten, Live-Bearbeitung und Labelfeld wie `textbox`.

Alle Steuerelemente verwenden `lbl`, `lbl_position` (standardmäßig TL; ein Zeiger folgt Data) und das gemeinsame `lbl_`/`box_` Stilpräfixe. Deaktivieren Sie die Steuerelemente, um ihr gemeinsames Verhalten zu vergleichen. Layout-Varianten für Beschriftungen befinden sich in Einstellungen (⚙) in der Galeriefußzeile.

**Beispieldaten:** `03-passwordbox_data.tytx` liefert die anfängliche Bag in Python und JavaScript. Interface-Standardwerte initialisieren den UI-Zustand; Bindungen behandeln spätere Bearbeitungen.

</details>
