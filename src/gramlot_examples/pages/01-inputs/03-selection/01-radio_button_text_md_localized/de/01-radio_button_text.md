# Einzelne Auswahl: ein Code oder einzelne Flags

Eine Bestellung benötigt eine Liefermethode. Wählen Sie **Express**. Die Beschriftung ist für den Kunden lesbar, während das Feld den Code speichert `express`. Verwenden Sie diese Gruppe, wenn der Rest Ihrer Anwendung einen Wert für einen Datensatz, Filter oder Befehl benötigt.

Wählen Sie jetzt **Pouch** in der Verpackungsgruppe. Vergleichen Sie die beiden Flags: Das Pouch wird wahr und die Box wird falsch. Der Liefercode bleibt unverändert. Einzelne Optionsschaltflächen eignen sich für ein Modell, das bereits separate boolesche Felder hat und gegenseitige Ausschließlichkeit innerhalb einer Gruppe erfordert.

Verwenden Sie bei einem neuen Datensatz mit einer einzelnen Lieferspalte die codewertige Gruppe direkt. Das Erstellen von Flags und das Schreiben eines Controllers, um sie zurück in einen Code zu übersetzen, würde die Arbeit des Widgets duplizieren.
