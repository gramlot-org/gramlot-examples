# Umschalttasten und Auswahlzustand

**Probieren Sie dies aus:** Vergleichen Sie „Aktiviert“ mit seinem Kontrollkästchen. Versuchen Sie dann „Schreibgeschützt“ und „Deaktiviert“: Der Zustand des Befehls und die Bearbeitungsmöglichkeit sind separate Aspekte.

Ein Befehlsschaltfläche und ein Kontrollkästchen teilen einen booleschen Wert. Die LED und aria-pressed folgen Data.

**Verwendet:** integrierte Befehlskomponenten, Source, Data und die gemeinsame Aktions-Engine; das Umschalt-Beispiel verwendet auch Eingaben und Layout. Keine Endpunkte oder Datenbank.

<details>
<summary>Weitere Details</summary>

`toggleButton(value="^enabled")` schreibt einen booleschen Wert über den gemeinsamen Data-Adapter. Die LED und aria-pressed zeigen den aktuellen Zustand an; Leertaste und Eingabetaste aktivieren die native interne Schaltfläche. Der Zustand ändert sich vor seiner optionalen Aktion; eine Aktionsbestätigung macht die Zustandsänderung nicht rückgängig. Schreibgeschützt und deaktiviert blockieren das Umschalten durch den Benutzer, während externe Data den Zustand weiterhin ändern können.

**Beispieldaten:** `02-toggle_button_data.tytx` liefert die anfängliche Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Zustand; Bindungen verarbeiten spätere Bearbeitungen.

</details>
