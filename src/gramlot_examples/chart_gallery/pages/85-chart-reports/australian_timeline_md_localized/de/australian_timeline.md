# Umsatz im Zeitverlauf

> **Das Erlernte** — Spielen Sie tägliche oder monatliche Umsätze ab, die vom Server vorbereitet wurden.

Wählen Sie tägliche oder monatliche Daten, um die ursprüngliche Datenbankagregation auszuführen. Die zurückgegebenen Zeilen enthalten Periode, Gebiet, Umsatz, Rechnungsanzahl, Einheiten und Kunden. Verwenden Sie die zeitlichen Steuerelemente in den Diagrammeinstellungen, um die vorbereiteten Snapshots abzuspielen.

Umsatz und Anzahlen können separate Achsen verwenden. Kundenanzahlen sind innerhalb jeder Periode und jedes Gebiets unterschiedlich und dürfen nicht über Perioden hinweg addiert werden. `load_sales` delegiert an den vorhandenen Anbieter; das Diagramm berechnet diese Summen nicht. Das Ändern der vorbereiteten Körnung aktualisiert den Zeitschritt des Diagramms.
