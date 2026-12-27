# Vertikaler Schieberegler

**Probieren Sie es aus:** Bewegen Sie den vertikalen Schieberegler von unten nach oben. Der horizontale Schieberegler und die numerische Anzeige folgen demselben Wert von 0 bis 100.

Vertikale und horizontale Schieberegler teilen sich dasselbe Niveau. Das vertikale Minimum befindet sich unten und das Maximum oben.

**Verwendet:** die 0.3-Eingabesammlung, gemeinsames Labelfeld, Source, Data und Bindings. Keine Endpunkt-Aufrufe, Speicher oder Validierungs-Engine.

<details>
<summary>Weitere Details</summary>

`verticalSlider` teilt den numerischen Vertrag und Bearbeitungsvertrag von `horizontalSlider`. Standard-CSS-Schreibmodus gibt dem nativen Bereich seine vertikale Ausrichtung; der Wert nimmt aufwärts zu. Probieren Sie ArrowUp und ArrowDown, dann verschieben Sie das Label. Home/End folgen dem nativen Schreibmodus-Verhalten des Browsers: WebKit und Chromium können entgegengesetzte Endpunkte auswählen. Der horizontale Begleiter zeigt, dass die Ausrichtung den Data-Wert nicht ändert.

Alle Steuerelemente verwenden `lbl`, `lbl_position` (TL standardmäßig; ein Zeiger folgt Data) und das gemeinsame `lbl_`/`box_` Stil-Präfixe. Deaktivieren Sie die Steuerelemente, um ihr gemeinsames Verhalten zu vergleichen. Layout-Varianten für Labels finden Sie in Einstellungen (⚙) in der Galerie-Fußzeile.

</details>
