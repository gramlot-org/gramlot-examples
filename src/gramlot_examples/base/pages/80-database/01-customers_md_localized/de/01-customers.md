# Kunden über Datenbankadapter hinweg

Suchen Sie nach einem Kunden, wählen Sie ihn aus und überprüfen Sie die Lokalität und den vollständigen Statusnamen. Öffnen Sie erneut und löschen Sie die Auswahl. In dbComboBox behält Enter Freitext bei; Pfeile oder Klicks wählen einen Vorschlag aus.

Der Asqueel-Host übergibt `auxColumns='@state.name'` direkt, ohne einen Modell-aliasColumn. Asqueel gibt zurück `_state_name`; `selected__state_name` schreibt es in die Seite Data. Hilfsspalten zeigen den Kunden und Status mit Modelletiketten. Die gleiche Python-Seite empfängt das von ihren Runnern registrierte SQLAlchemy/Django `state_name` Projektion von ihren Runnern; diese Provider behalten ihren nativen äußeren Join und F-Annotation bei.

Die Quelle hat 3.200 Kunden. Die Kopie behält jede Zeile und ihre 21 physischen Spalten bei. Es wird keine Richtlinie für logisches Löschen oder physische Spalte für den Statusnamen hinzugefügt. Der Read-only-Provider gibt höchstens zehn Vorschläge zurück.
