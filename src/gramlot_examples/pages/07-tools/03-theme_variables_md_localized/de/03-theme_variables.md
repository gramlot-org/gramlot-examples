# Theme-CSS-Variablen

Verwenden Sie die Symbolleisten-Suchfunktion, um nach Variablenpfad oder Wert zu filtern. Erweitern Sie eine passende Gruppe, um den vollständigen CSS-Eigenschaftsnamen und den berechneten Wert im Seitenstamm anzuzeigen. Das Ändern des Gallery-Designs oder des Farbschemas aktualisiert die Werte, während erweiterte Gruppen beibehalten werden.

**Bereichsbegrenzte Deklarationen** listet Eigenschaften ohne berechneten Wert im Seitenstamm auf. Seine Verzweigungen identifizieren das Stylesheet, die umfassenden CSS-Regeln und den Selektor. Der Wert in dieser Verzweigung ist die CSS-Deklaration.

Der Variablenkatalog liefert die Gruppenpfade. Das begleitende Metadaten-Manifest liefert Beschriftungen, Symbole und Beschriftungsfarben. Beispielsweise erscheint die Verzweigung mit dem Bezeichner `Material` als **Material Design**. Erweitern **System → Systemfarben → Primär** um eine Beschriftung zu sehen, die nach dem aktuellen Design gefärbt ist.

Doppelklicken Sie auf eine **Wert** Zelle oder markieren Sie sie und drücken Sie **F2**. Der Manifesttyp wählt eine Farbauswahl für sechsstellige Hexadezimalfarben, einen Schieberegler für numerische Deckkraft, eine Liste für deklarierte Optionen, Einheitsvorschläge für einfache Messungen und ein Textfeld für CSS-Ausdrücke. Drücken Sie die Eingabetaste, um eine Textbearbeitung zu bestätigen. Die Vorschau aktualisiert den Seitenstamm oder die einzelne bereichsbegrenzte Deklaration. Laden Sie neu, um die ursprünglichen Werte des Designs wiederherzustellen.

Die Seite verwendet den Standard `cssVariableEditor` von **Gramlot → systools**. Auslassen `variables` für das gesamte Design, übergeben `variables=["--gramlot-border-width"]` nur für die Rahmenbreite oder binden `variables="^.names"` an eine Liste. Eine leere Liste zeigt keine Zeilen an.
