# Freien Text und Vorschläge kombinieren

**Probieren Sie das aus:** Wählen Sie eine vorgeschlagene Stadt aus und geben Sie dann eine Stadt ein, die nicht auf der Liste steht. Beide werden akzeptiert: Vorschläge unterstützen freien Text, statt ihn einzuschränken.

Wählen Sie eine vorgeschlagene Stadt oder geben Sie eine andere ein. Zwei Felder teilen denselben Text; Vorschläge schränken nicht ein, was Sie schreiben können.

**Verwendet:** die 0.3-Eingabesammlung, labelbox, Source- und Data-Bindungen. Keine Endpunkte oder Validierungs-Engine.

<details>
<summary>Weitere Details</summary>

Geben Sie ein `Pa` und wählen Sie **Paris** aus den Vorschlägen. Geben Sie dann eine Stadt ein, die nicht auf der Liste steht, und drücken Sie die Eingabetaste oder verlassen Sie das Feld: Der neue Text wird akzeptiert und erscheint in beiden Steuerelementen.

```python
fields.comboBox(value="^choice", values="Rome,Paris,Berlin", lbl="City")
```

`comboBox` speichert den Text einschließlich der Beschriftung eines ausgewählten Vorschlags. Vergleichen Sie **Filterung auswählen**, das nur aufgelistete Wahlmöglichkeiten akzeptiert und deren Codes speichert. Falls `values` enthält `code:Caption` Paare, speichert comboBox weiterhin die Beschriftung, nicht den Code.

Der Pfeil öffnet alle Vorschläge. Pfeil oben/unten verschiebt die Hervorhebung; Eingabe oder Klick wählt sie aus. Escape bricht einen unverbindlichen Entwurf ab. Leerer Text schreibt eine leere Zeichenfolge; ein unberührtes initiales null bleibt null. `live=True` ermöglicht Textaktualisierungen während des Schreibens durch die gleiche Bindung und IME-Behandlung wie textbox.

`values`, `lbl_position` und readonly können Data-Zeigern folgen. Das Ändern des Labels bewahrt die Eingabe und den Cursor. Karten und Felder bleiben kompakt und verwenden den gemeinsamen `lbl_` und `box_` Styling-Vertrag.

**Beispieldaten:** `05-combo_box_data.tytx` liefern die anfängliche Bag in Python und JavaScript. Schnittstellen-Standardeinstellungen initialisieren den UI-Status; Bindungen handhaben spätere Bearbeitungen.

</details>
