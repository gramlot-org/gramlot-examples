# Wählen Sie eine Farbe aus und binden Sie sie

**Probieren Sie das aus:** Wählen Sie eine Farbe aus und vergleichen Sie beide Farbwähler mit dem Musterfeld. Alle drei lesen denselben Farbwert.

Wählen Sie eine Farbe in einem der Farbwähler. Beide Steuerelemente und das Musterfeld folgen demselben Data-Wert.

**Verwendet:** die 0.3-Eingabesammlung, gemeinsames Labelfeld, Source, Data und Bindings. Keine Endpunkt-Aufrufe, Speicher oder Validierungs-Engine.

<details>
<summary>Weitere Details</summary>

`colorpicker` verwendet den nativen Browser-Farbdialog und einen `#rrggbb` String. Der Live-Modus verwendet die Eingabeereignisse, die der Browser bereitstellt; andernfalls wird der Wert bei Änderungen bestätigt. Das Musterfeld verwendet gewöhnliche Source-Stilbindung. Das Aussehen des Dialogs kann zwischen Browsern unterschiedlich sein.

Alle Steuerelemente verwenden `lbl`, `lbl_position` (TL standardmäßig; ein Zeiger lässt es Data folgen) und das gemeinsame `lbl_`/`box_` Stil-Präfixe. Deaktivieren Sie die Steuerelemente, um ihr gemeinsames Verhalten zu vergleichen. Layout-Varianten für Beschriftungen finden Sie unter Einstellungen (⚙) in der Galerie-Fußzeile.

</details>
