# Einzelne Optionsschaltflächen

**Probieren Sie es:** Wählen Sie nacheinander Standard, Express und Abholen. Ihre booleschen Werte schließen sich gegenseitig innerhalb einer Gruppe aus; die unabhängige Wahl gehört zu einer anderen Gruppe.

Jede Option bindet ihren eigenen booleschen Wert. Eine gemeinsame Gruppe macht die Auswahlmöglichkeiten gegenseitig ausschließend; eine separate Gruppe bleibt unabhängig.

**Verwendet:** die 0.3-Eingabesammlung, gemeinsames Textfeld, Source, Data und Bindings. Keine Endpoint-Aufrufe, Speicher oder Validierungs-Engine.

<details>
<summary>Weitere Details</summary>

`radioButton` verwendet einen booleschen Wert pro Steuerelement; `group` benennt die gegenseitig ausschließende Gruppe innerhalb des aktuellen Source-Formulars (oder der Seite). Das Auswählen von Express schreibt `express=True` und löscht die ausgewählte Partneroption. Verwenden Sie Pfeiltasten zwischen den Auswahlmöglichkeiten oder klicken Sie auf die Beschriftungen. Vergleichen Sie w03: `radioButtonText` speichert stattdessen einen ausgewählten Code. Dies sind zwei unterschiedliche Wertverträge.

Alle Steuerelemente verwenden `lbl`, `lbl_position` (TL standardmäßig; ein Zeiger macht es Data folgen) und die gemeinsamen `lbl_`/`box_` Stilpräfixe. Deaktivieren Sie die Steuerelemente, um ihr gemeinsames Verhalten zu vergleichen. Layout-Varianten für Beschriftungen befinden sich in den Einstellungen (⚙) in der Galeriefußzeile.

**Beispieldaten:** `02-radio_button_data.tytx` liefern die initial Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Status; Bindings verarbeiten spätere Bearbeitungen.

</details>
