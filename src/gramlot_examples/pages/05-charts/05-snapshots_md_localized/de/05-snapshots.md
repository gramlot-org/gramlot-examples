# Diagramme und Zeit

`chartPane` erstellt das gemeinsame Diagramm und seine Einstellungen. `storepath` identifiziert die ursprünglichen Zeilen Bag; `configpath` identifiziert seine Konfigurations-Bag. Beide befinden sich in Data. Die benachbarte TYTX liefert vorbereitete monatliche Verkäufe und die anfängliche Konfiguration, daher enthält die Seite nur die Komponentendeklaration. Keine Datenbank erforderlich.

Öffnen **Diagrammeinstellungen** um die Engine, den Diagrammtyp, die Kategorie, ausgewählte Kennzahlen, Farben und Achsen zu ändern. Es werden nur von dieser Engine implementierte Typen angeboten. Externe Engines werden beim Auswählen geladen. Konfiguration und Zeilen werden nicht in eine anwendungseigene Diagrammimplementierung kopiert.

Die anfängliche Kategorie ist Region und die Kennzahl ist Revenue. Bei Temporal Animation wählen Sie Month aus und verwenden Play, Pause, Previous, Next oder den Schieberegler. Zeilen sind bereits nach Monat vorbereitet: Das Diagramm berechnet keine Business-Aggregate. Achsen behalten stabile Bereiche während der Wiedergabe bei. Off zeigt die vollständige Auswahl.

Vergleichen Sie ECharts, Plotly und Vega. Wählen Sie für uPlot Lines und Rank als Kategorie aus: uPlot erfordert eine numerische X-Achse. Eine nicht unterstützte Konfiguration bleibt sichtbar mit einer erklärenden Fehlermeldung; sie wird nicht stillschweigend konvertiert.

Das Diagramm behält seine Konfiguration bei, wenn sich die Data Bag ändert. Dieses Beispiel vermittelt Diagrammkonfiguration und zeitliche Wiedergabe; geografische Datenvorbereitung und Datenbankabfragen gehören zu ihren separaten Host-Beispielen.
