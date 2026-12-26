# Messgeräte

Zeige einen Wert auf einer Nadelandzeige, einem Fortschrittsring oder einem Halbkreisbogen an.

## Probieren Sie es

Verschieben **Wert**. Die drei Messgeräte oben folgen ihm. Legen Sie **Wert** über **Max** oder unter **Min**: fest, stoppt die Anzeige an ihrem Ende, der Text zeigt aber dennoch den tatsächlichen Wert. Ändern Sie **Min** und **Max** um die Anzeige neu zu skalieren.

Bearbeiten Sie **Schwellwerte**. Jedes Paar `value:color` startet eine Farbe bei diesem Wert und wird aufwärts angewendet. Unterhalb des ersten Wertes verwendet das Messgerät die Akzentfarbe des Designs. Eine Farbe ist ein Name oder ein Hexadezimal-Code, da Kommas die Paare trennen. Schreiben Sie `0:#67c23a,65:#e6a23c,85:#c23531` für einen grünen Start.

Bearbeiten Sie **Maske**. `{}` steht für den Wert: `{} %`, `{} of 100`, `CPU {}`.

Wählen Sie **Präsentation**. Dies stellt die Präsentation des unteren Messgeräts ein. Die drei Messgeräte oben legen ihre fest: `needle`, `ring` und `arc`.

Das untere Messgerät liest `^.cpu?percent`: Der Wert ist das Attribut `percent` des Data-Knotens `.cpu`und sein Schieberegler schreibt dieses Attribut.

## Lesen Sie die Deklarationen

- `gauge('^.value', ...)` nimmt den Knotenwert als erstes Argument, wie `span`. Das Messgerät schreibt niemals Data.
- `min`, `max`, `mask`, `thresholds`, `presentation` und `caption` akzeptieren `^` Data-Bindings. Eine Änderung zeichnet das Messgerät neu.
- `^.cpu?percent` zeigt auf ein Attribut eines Data-Knotens. `gauges_data.tytx` setzt seinen Anfangswert auf 38.
- Leere Data zeigt einen Informationshinweis „Kein Wert“ mit „Weitere Informationen“, niemals Null.
- Farben, Hintergrund und Text folgen dem hellen oder dunklen Design.

## Was dies lehrt

Ein Wert benötigt keine Zeilen und keinen Store. Das Element liest die gleiche Zeigersyntax wie jeden anderen Knoten und behält seine Einstellungen in Data, damit ein Controller oder ein Formular diese ändern kann.
