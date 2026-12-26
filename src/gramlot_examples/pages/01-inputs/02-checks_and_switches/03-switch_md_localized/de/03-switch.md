# Einen booleschen Wert als Schalter anzeigen

**Probieren Sie es aus:** Klicken Sie auf den Schalter oder fokussieren Sie ihn und drücken Sie die Leertaste. Das gewöhnliche Kontrollkästchen folgt demselben booleschen Wert; vergleichen Sie das Verhalten bei Schreibschutz und deaktiviert.

Ein Schalter und ein Kontrollkästchen teilen sich einen booleschen Wert. Vergleichen Sie ihr Erscheinungsbild, ihre Beschriftungen und ihren Schreibschutz-Zustand.

**Verwendet:** die 0.3-Eingaben und Layout-Sammlungen, labelbox und Source/Data-Bindungen. Keine Datenbank, Formular-Speichern-Service oder Endpunkte.

<details>
<summary>Weitere Details</summary>

`checkbox(mode="switch")` behält den vorhandenen booleschen Wert, labelbox, Validierung und natives Kontrollkästchen-Bearbeiten bei. Die interne Eingabe zeigt `role="switch"`; Die Leertaste schaltet es um. `readonly` und `disabled` verhindern Änderungen. Der Standardmodus bleibt `checkbox`. Der erste Schalter verwendet `switch_color="^switch_color"`. Ändern Sie diesen Data-Wert, um die Farbe der aktiven Spur zu ändern; setzen Sie ihn auf null, um das Theme wiederherzustellen. Der Aus-Zustand und die anderen Schalter behalten ihre Theme-Farben. Andernfalls folgen die Farben dem Theme und der Touch-Modus vergrößert den anklickbaren Beschriftungsbereich.

</details>
