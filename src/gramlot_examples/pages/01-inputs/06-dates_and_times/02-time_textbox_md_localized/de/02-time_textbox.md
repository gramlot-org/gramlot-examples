# Zeitfelder

**Probieren Sie das aus:** Ändern Sie Stunden und Minuten, dann verlassen Sie das Feld. Vergleichen Sie die zweite Ansicht; der gespeicherte Wert ist eine Zivilzeit, kein Zeitstempel.

Bearbeiten Sie eine Zivilzeit mit Stunden, Minuten und optionalen Sekunden. Die beiden Felder behalten denselben eingegebenen Wert.

**Verwendet:** die 0.3-Eingabesammlung, Labelbox, typisierte Data, Seitengebietsschema und Gramlot-Formatierung. Keine Endpunktaufrufe oder Validierungs-Engine.

<details>
<summary>Weitere Details</summary>

Typ `14:35`, `14:35:20` oder `14:35:20.125`. Die Bearbeitung verwendet die 24-Stunden-Uhr; die Anzeige verwendet das Seitengebietsschema und `format` (`short` oder `medium`). Eine Kurzanzeige kann Sekunden ausblenden, entfernt sie aber nicht aus Data. Konzentrieren Sie sich auf das Feld, um die vollständige Zeit erneut zu sehen.

Python beginnt mit `datetime.time`; TYTX `H` führt eine Zivilzeit mit, dargestellt in JavaScript am 1. Januar 1970 UTC. Es wird keine Zeitzonenverschiebung angewendet. Mitternacht ist ein gültiger Wert; ein leeres Feld schreibt null. `25:00` bleibt als ungültiger Entwurf, ohne Data zu überschreiben. Eingeben oder Verlassen des Feldes bestätigt; Escape bricht ab. Millisekundenpräzision wird unterstützt; dieser Editor bietet kein Zeit-Picker-Popup.

Machen Sie die Felder schreibgeschützt; versuchen Sie Layout-Varianten für Labels aus den Einstellungen (⚙) in der Galerie-Fußzeile. Beide Steuerelemente behalten den gemeinsamen Labelbox-Vertrag bei (`lbl_` und `box_`). Die Karten bleiben innerhalb von 24rem.

**Beispieldaten:** `02-time_textbox_data.tytx` liefern die anfängliche Bag in Python und JavaScript. Schnittstellen-Standard initialisieren den UI-Status; Bindings handhaben spätere Bearbeitungen.

</details>
