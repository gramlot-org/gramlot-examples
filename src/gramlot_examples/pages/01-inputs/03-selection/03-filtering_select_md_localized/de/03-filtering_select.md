# Eine Liste durchsuchen und einen Wert auswählen

**Probieren Sie dies:** Suchen Sie eine Lieferbeschriftung und wählen Sie sie aus. Das zweite Feld folgt; die Anzeige enthält seinen Code statt der angezeigten Beschriftung.

Eine Beschriftung suchen, ihren Code speichern. Zwei Felder teilen sich die gleiche Auswahl und die gleiche Liste.

**Verwendet:** die 0.3-Eingabesammlung, gemeinsames Labelfeld, Source- und Data-Bindungen. Keine Endpunkte oder Validierungsmodul.

<details>
<summary>Mehr Details</summary>

Geben Sie ein `Exp`, drücken Sie dann die Eingabetaste oder klicken Sie auf **Express**. Datenspeicher `express`, während beide Felder anzeigen **Express**. Die Pfeiltaste öffnet alle Optionen; verwenden Sie die Auf-/Abwärtstaste zum Navigieren und die Eingabetaste zum Auswählen. Die Escape-Taste stellt die bestätigte Beschriftung wieder her. Das Leeren und Verlassen des Feldes schreibt null. Eine unbekannte Beschriftung bleibt als ungültiger Entwurf bestehen und überschreibt Data nicht.

`values="^choices"` liest `code:Caption` Paare, durch Kommas getrennt, aus Data. Das Aktualisieren dieses Werts aktualisiert die Optionen. `filteringSelect` ist eine Komponente; einfach `select` bleibt das native HTML-Element.

```python
fields.filteringSelect(value="^choice", values="^choices", lbl="Delivery")
```

Aktivieren Sie den schreibgeschützten Modus, ohne die Eingabe zu ersetzen; Layoutvarianten für Beschriftungen finden Sie in den Einstellungen (⚙) in der Galeriefußzeile. Beide Felder verwenden denselben `lbl_` und `box_` Vertrag wie die früheren Steuerelemente mit kompakten Karten und begrenzten Feldbreiten.

**Beispieldaten:** `03-filtering_select_data.tytx` liefert die anfängliche Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Status; Bindungen handhaben spätere Bearbeitungen.

</details>
