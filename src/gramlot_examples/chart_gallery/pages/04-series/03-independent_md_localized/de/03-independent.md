# Unabhängige Reihen

Vergleichen Sie zwei Instrumente, die ihre Messungen zu unterschiedlichen Zeiten melden.

## Probieren Sie es aus

Die Referenz erreicht ihren Höchstwert in Sekunde 4. Die Sonde erreicht ihr Maximum in Sekunde 6. Wählen Sie **Referenztakt** um beide Höchstwerte nach Zeile auszurichten, kehren Sie dann zu **Sondentakt** zurück, um ihre tatsächliche Zeitvorgabe wiederherzustellen.

## So funktioniert es

Die Referenz nutzt `captionField="second"`. Die Zuordnung in `.options.xFields.probe` wählt die Spalte X nur für die Sonde aus. Ihre Y-Werte ändern sich nie. Beide Spalten enthalten streng ansteigende Sekunden. Die Behandlung der Zeilennummer als gemeinsamer Zeitstempel würde die Verzögerung verbergen.
