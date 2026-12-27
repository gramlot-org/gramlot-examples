# Wiederverwendbarer Farbgenerator

**Probieren Sie das aus:** Öffnen Sie die Palette, wählen Sie Background, Text oder Shadow und verschieben Sie einen Schieberegler. Random ändert nur den ausgewählten Block; die drei Editoren verwenden die gleiche Methode unter verschiedenen Datenpfaden.

Dies ist ein Lernbeispiel für wiederverwendbare Source-Blöcke.

Öffnen Sie die schwebende Palette mit dem Palette-Symbol neben dem Titel. Wählen Sie einen Block, indem Sie darin klicken oder einen seiner Schieberegler fokussieren; sein Hintergrund wird hervorgehoben. Das schwebende Fenster ist nicht modal und bewegbar. Schließen und öffnen Sie es erneut, um die Farben beizubehalten.

Verschieben Sie **Rot**, **Grün** oder **Blau** in einem Panel. Sein Farbmuster, der numerische RGB-Wert und ein Teil des Posters werden sofort aktualisiert. Die anderen beiden Panels behalten ihre Werte. Die Palette hat **eine Zufallsschaltfläche**. Sie weist dem ausgewählten Block nur drei Zufallszahlen von 0 bis 255 zu. Background ist anfangs mit einem Data-Standard ausgewählt. Die Auswahl gehört zur Palette; der wiederverwendbare RGB-Helfer weiß nicht, welcher Block ausgewählt ist, und verwendet weiterhin nur seinen eigenen relativen Datenpfad.

Probieren Sie die Schieberegler auch mit der Tastatur aus: Fokussieren Sie einen Schieberegler und verwenden Sie die Pfeiltasten.

## Worauf Sie achten sollten

Die neun Schieberegler werden durch zwei Schleifen erstellt, nicht durch neun kopierte Deklarationen.
`palette()` ruft auf `color_rgb()` drei Abschnitte mit unterschiedlichen relativen Datenpfaden auf:
`.background`, `.ink` und `.shadow`, unter dem `maker` des Kontexts der Seite. Die `^.red`, `^.green`, `^.blue` und `.rgb` Pfade der Methode bleiben unverändert.

`color_rgb()` definiert eine lokale Formel; ihre drei Instanzen berechnen unabhängig.
`preview()` bindet an ihre Ergebnisse. Eine kurze Schaltflächenaktion verwendet den ausgewählten Kontext, um zufällige Kanalwerte zu schreiben. Es gibt keine manuellen DOM-Updates, RPC oder benutzerdefinierte Browser-Logik. Anfangsfarben sind Schnittstellenstandardwerte der Schieberegler. Das Neuladen stellt sie wieder her; dieses Beispiel speichert keine Palette.

## Lesen Sie den Code in dieser Reihenfolge

1. **main**: öffnet die Palette und stellt das Beispiel zusammen.
2. **palette**: erstellt drei Kontexte, verfolgt die Auswahl und randomisiert den ausgewählten.
3. **color_rgb / colorRgb**: durchläuft Kanäle und berechnet den lokalen RGB-Wert.
4. **preview**: verbraucht die drei Ergebnisse in Background-, Text- und Shadow-Stilen.

Das begleitende Stylesheet behandelt Layout, Typografie und responsive Präsentation; es enthält kein Anwendungsverhalten. Die Steuerelemente befinden sich in einer separaten schwebenden Palette, sodass die Hauptvorschau sichtbar bleibt. Helle und dunkle Galeriedesigns stilisieren die umgebenden Steuerelemente; die gewählten Plakatfarben gehören Ihnen und können absichtlich zu schlechtem Kontrast führen.

## Wiederverwenden Sie es in einem Projekt

Siehe [Kompositionsleitfaden](README.md) für `from mywidgets import color_rgb`. Extrahieren Sie die Methode in eine Funktion, die einen übergeordneten Source-Knoten akzeptiert, ohne `self`. Ein anderes übergeordnetes Element `datapath` verlegt alle lokalen Bindungen. Wenn Sie denselben Kontext an zwei Instanzen übergeben, bearbeiten diese stattdessen dieselben Daten.

Dieselbe Regel gilt für größere Blöcke: ein Kundenadressformular, ein Filterpanel oder eine Zusammenfassungskarte können vor Funktion stehen, bevor sie zu einer neuen Komponente werden müssen.
