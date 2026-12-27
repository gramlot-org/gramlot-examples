# Diagramme

> **Was Sie lernen** — Verbinden Sie einen Datenspeicher mit Gittern und Diagrammen, ändern Sie die Konfiguration durch Bindungen, vergleichen Sie Engines und animieren Sie Signale und Snapshots.

Ein Diagramm hat **zwei Eingaben im Datenspeicher**: die anzuzeigenden Zeilen und die Konfiguration, die beschreibt, wie sie angezeigt werden. Beide sind Bags. Das Ändern einer Eingabe aktualisiert das Diagramm durch Gramlots reaktive Bindungen: Bearbeiten Sie einen Wert, ändern Sie eine Messgröße oder Achse, filtern Sie das Gitter oder ersetzen Sie vom Server empfangene Zeilen. Anwendungsaktionen müssen keine Redraw-Methode aufrufen.

`frameGrid` nutzt `storepath` für die Zeilen und sein eigenes `datapath` für den Schnittstellenzustand. `chart=True` fügt das Diagrammsymbol seiner vorhandenen Symbolleiste hinzu. `chart="bar"` wählt auch den Anfangstyp. `chart_*` liefert die Anfangskonfiguration; die Live-Konfiguration befindet sich unter `._chart` unterhalb des Datenpfads des Rahmens. Die vorhandene Konfiguration wird beibehalten, wenn das Fenster geschlossen und erneut geöffnet wird. Jedes frameGrid benötigt einen eindeutigen Datenpfad, auch wenn mehrere Rahmen denselben Zeilenspeicher gemeinsam nutzen.

`searchOn=True` fügt die Suchfunktion zur gleichen Symbolleiste hinzu. Das Diagramm folgt der gefilterten Ansicht des Gitters. Die Suche löscht Zeilen nicht aus dem ursprünglichen Bag. Öffnen Sie Inspector, um Zeilen zu vergleichen, `._chart` und Source, während Sie die Beispiele testen.

## Wählen Sie eine Route

- **Balken und Trends:** ein Datenspeicher hinter einem Gitter und einem Diagramm, einschließlich australischer Verkäufe.
- **Zeit:** durchlaufen Sie vorbereitete monatliche Verkaufssnapshots.

## Diagrammgalerie

Kreis- und Ringdiagramme, Streupunkte, 3D-Balken und Flächen, Karten und die Diagrammtypen (Messgeräte, Trichter, Radar, parallele Koordinaten, Wärmekarte, Sankey, Kerzenstab, Boxplot, Treemap und Sunburst) befinden sich in der
[Diagrammgalerie](/chart_gallery/). Die Diagrammgalerie verlinkt zurück zu dieser Galerie.

## Engines

| Engine | Implementierte Verwendung in Gramlot | Probieren Sie es hier aus |
| --- | --- | --- |
| ECharts | 2D-Diagramme, kartesische 3D- und geografische Ansichten; 3D lädt ECharts GL | Balken und Trends; Anteile, 3D-Balken und Karten in der Diagrammgalerie |
| Plotly | Native 2D-Diagramme, Streu-/Linien-/Oberflächen-3D und 2D-Karten | Engine-Vergleiche; numerisches 3D in der Diagrammgalerie |
| Vega | Balken-, Linien- und Kreisdiagramme | Engine in einem einfachen Diagramm ändern |
| uPlot | Linien mit einem numerischen oder Datums-X-Feld | Trends mit numerischen Stichprobenpositionen |

Dies sind implementierte Adapter-Funktionen, nicht jedes von den externen Bibliotheken angebotene Feature. Engines laden bei Verwendung. Die gemeinsamen Einstellungen zeigen kompatible Optionen; nicht unterstützte externe Konfiguration wird gemeldet statt stillschweigend konvertiert. 3D erfordert WebGL-Unterstützung im Browser.

## Code lesen

Python und JavaScript deklarieren dieselbe Schnittstelle. Erste Beispielzeilen und optionale Konfiguration befinden sich in der angrenzenden `_data.tytx` Datei, damit generierte Daten die Lektion nicht verschleiern. Öffnen Sie **Erklärung** für die Rolle jeder Deklaration. Messungen werden upstream vorbereitet: Der Renderer berechnet keine Geschäftssummen oder Gruppen-Datensätze für Sie. Alle diese Beispiele funktionieren ohne Datenbank.


## Fortsetzung mit den ursprünglichen Live-Reports

Die konfigurierte Server-Galerie stellt auch bereit **Diagramme · Live-Reports**: Australische Verkäufe, tägliche/monatliche Snapshots, State-to-Suburb-Drilldown, der rollende Sinus-Stream und beide Bag-Zeilendarstellungen. Diese nutzen die ursprünglichen Provider und Beispiele; Datenbank- und Geografieanforderungen sind in jenem Abschnitt dokumentiert.
