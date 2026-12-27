# Felder mit Formlet anordnen

**Probieren Sie es aus:** Wechseln Sie zwischen einer und zwei Spalten. Dieselben Felder werden verschoben, ohne ihre Werte zu verlieren; die Notiz behält ihre eigene Beschriftungspositionsüberschreibung bei.

Ordnen Sie Felder in Spalten an und nutzen Sie gemeinsame Beschriftungseinstellungen. Das Ändern des Layouts bewahrt jedes Feld und seinen Entwurf.

**Nutzt:** die 0.3-Eingaben und Layout-Sammlungen, labelbox und Source/Data-Bindings. Keine Datenbank, Formularspeicherdienst oder Endpunkte.

<details>
<summary>Weitere Details</summary>

`formlet` passt die Größe der linken Beschriftungen automatisch an die breiteste Beschriftung in jeder gerenderten Spalte an, ohne feste Beschriftungsbreiten. Es stellt ein Raster und gemeinsame `lbl_*` / `box_*` Standardwerte bereit. Die eigene Deklaration eines Feldes gewinnt. Standardwerte, die Zeiger enthalten, werden im Data-Bereich des Formlets aufgelöst. Layout-Updates bewahren dieselben Steuerelemente, den Fokus und nicht festgeschriebenen Text. `columns` akzeptiert eine Ganzzahl oder CSS-Track-Liste; `col_min_width` wählt ein responsives Raster aus, wie von GroupBox demonstriert. Verwenden Sie die Galerieeinstellungen, um andere Beschriftungspositionen in der Vorschau anzuzeigen.

**Beispieldaten:** `02-formlet_data.tytx` liefert den ursprünglichen Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Status; Bindings handhaben spätere Bearbeitungen.

</details>
