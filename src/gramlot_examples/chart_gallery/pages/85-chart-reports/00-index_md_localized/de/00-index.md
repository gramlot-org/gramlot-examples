# Diagramme · Live-Berichte

> **Was Sie lernen** — Verwenden Sie die vorhandenen Serverberichte mit dem gemeinsamen Diagrammkonfigurator. Sowohl die Konfiguration als auch die angezeigten Zeilen befinden sich in Data: Änderungen erreichen die Diagramme durch gewöhnliche Bindings.

## Hier beginnen

- **Australian sales:** jährliche Datenbanktotale, ein Raster und zwei Diagramme, die seine gefilterte Ansicht beobachten. Vergleichen Sie Umsatz, unterschiedliche Kunden, Umsatz pro Kunde und jährliche Veränderung.
- **Sales over time:** vom Server vorbereitete tägliche oder monatliche Snapshots mit stabilen Wiedergabeachsen. Temporale Navigation wählt Snapshots aus; sie aggregiert keine Geschäftsdatensätze im Renderer.
- **States and suburbs:** klicken Sie auf einen Bundesstaat, inspizieren Sie ABS-Vorortgrenzen und kehren Sie dann zu Australien zurück. Jahr, Maß und Rastersuche bleiben ausgewählt.
- **Attributzeilen / Wertzeilen:** derselbe Berichtvertrag mit beiden Bag-Zeilendarstellungen, einschließlich leerer Ergebnisse und fehlgeschlagener Anfragen.

## Engines und Reaktivität

ECharts bietet 2D-, 3D- und geografische Ansichten; Plotly bietet 2D-, numerische 3D- und geografische Ansichten; Vega unterstützt die implementierten Balken, Linien und Kuchen; uPlot verarbeitet numerische/Zeit-Liniensignale. Engines werden bei Verwendung geladen. Der Konfigurator bietet unterstützte Kombinationen. 3D erfordert WebGL.

Ein Diagramm liest den Rows Bag und seinen Configuration Bag. Das Ändern eines der beiden aktualisiert die Ansicht. Das Filtern des Rasters ändert die gemeinsame Ansicht, ohne Quellzeilen zu löschen. Unabhängige Diagramme behalten unabhängige Konfigurationen über demselben Speicher.

## Servervoraussetzungen

Die Verkaufsseiten verwenden den vorhandenen schreibgeschützten PostgreSQL/Asqueel-Provider, australische Staatsgeometrie und ABS SAL 2021 Ortschaftsdateien. Dies sind die ursprünglichen Datenbankberichte, keine Ersatzfixtures. Die zwei explizit benannten Zeilenfixtures sind deterministische Qualifizierungsbeispiele. Es ist keine Rechnungsanwendung enthalten.

Das Allgemeine **Diagramme** Abschnitt stellt die Komponenten mit kleineren Lektionen vor. Diese Live-Berichte erweitern diesen Abschnitt mit den ursprünglichen End-to-End-Fällen. Trennen Sie Example, Explanation und Code, um sie nebeneinander zu inspizieren.
