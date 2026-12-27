# Zahlenfelder

**Probieren Sie es aus:** Geben Sie eine Dezimalzahl ein, versuchen Sie dann ungültigen Text und verlassen Sie das Feld. Vergleichen Sie den bearbeitbaren Entwurf mit dem akzeptierten numerischen Wert und seiner formatierten Kopie.

Probieren Sie ein Kommatrennzeichen, eine ganze Zahl und ein exaktes Decimal. Ungültiger Text bleibt im Feld, ohne Data zu ändern.

**Nutzt:** die 0.3-Eingabesammlung, Labelbox, typisierte Data, Seiten-Locale und Gramlot-Formatierung. Keine Endpunkt-Aufrufe oder Validierungs-Engine.

<details>
<summary>Weitere Details</summary>

Das Seiten-Locale ist `it-IT`: geben Sie ein `38,25`, ohne Tausender-Trennzeichen. Der Betrag akzeptiert 0–100; das Zahlenfeld lehnt Brüche ab. `dtype="N"` speichert ein Decimal, einschließlich Ziffern jenseits von Javas Sicherheitsbereich. `format="0.00"` steuert die Anzeige, nicht die gespeicherte Genauigkeit. Das Exact Decimal-Feld beginnt bei `9007199254740993.25`und der gespeicherte Wert behält jede Ziffer: in Python ist der ursprüngliche Wert ein `Decimal`; JavaScript erzeugt denselben Wert mit `createDecimal`; importiert aus `@gramlot/gramlot/page`.

Versuchen Sie `38x`: es bleibt mit einem Fehler sichtbar, während der vorherige Data-Wert intakt bleibt. Leeren Sie ein Feld, um null zu schreiben. Wenn Sie ein Feld eingeben oder verlassen, wird ein gültiger Entwurf übermittelt; Escape stellt den letzten akzeptierten Wert wieder her. Mit Live-Bearbeitung aktualisiert jede vollständige gültige Eingabe Data. Teilweise oder ungültige Eingabe schreibt nie einen Ersatzwert.

Machen Sie die Felder schreibgeschützt; versuchen Sie Layout-Varianten für Labels aus den Einstellungen (⚙) in der Galerie-Fußzeile. Alle Zahlenfelder halten den gemeinsamen Labelbox-Vertrag ein (`lbl_` und `box_`). Die Karten bleiben innerhalb von 24rem.

**Beispieldaten:** `03-number_textbox_data.tytx` liefert die ursprüngliche Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Status; Bindings handhaben spätere Bearbeitungen.

</details>
