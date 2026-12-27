# Mehrzeilige Textfelder

**Probieren Sie es aus:** Bearbeiten Sie eine der Notizen. Beide mehrzeiligen Felder teilen denselben Text; Mit Optionen können Sie die Live-Bearbeitung mit Updates nach dem Verlassen des Feldes vergleichen.

Zwei mehrzeilige Felder teilen eine Notiz. Schalten Sie die Live-Bearbeitung um oder deaktivieren Sie die Steuerelemente, während Sie den Text und die Auswahl beibehalten.

**Nutzt:** die 0.3 Input Collection, gemeinsame Labelbox, Source, Data und Bindings. Keine Endpoint-Aufrufe, Speicher oder Validierungs-Engine.

<details>
<summary>Weitere Details</summary>

`textBoxArea` umhüllt ein natives textarea; `rows` und `cols` legen seine sichtbare Größe fest. Bei deaktivierter Live-Bearbeitung das Feld verlassen zum Bestätigen. Bei aktivierter Bearbeitung folgt das zweite Feld jeder Änderung. Native `textarea` ist in den früheren HTML-Lektionen verfügbar.

Alle Steuerelemente verwenden `lbl`, `lbl_position` (TL standardmäßig; ein Zeiger lässt es Data folgen) und das gemeinsame `lbl_`/`box_` Style-Präfixe. Deaktivieren Sie die Steuerelemente, um ihr gemeinsames Verhalten zu vergleichen. Varianten des Label-Layouts finden Sie in Einstellungen (⚙) in der Fußzeile der Galerie.

**Beispieldaten:** `02-text_box_area_data.tytx` liefert den initialen Bag in Python und JavaScript. Schnittstellen-Standard initialisieren den UI-Status; Bindings handhaben spätere Bearbeitungen.

</details>
