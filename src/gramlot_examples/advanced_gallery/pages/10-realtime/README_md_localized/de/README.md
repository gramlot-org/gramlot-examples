# Systemmonitor

Der Systemmonitor ist die **Echtzeit** Familie der Advanced-Galerie:
`advanced_gallery/pages/10-realtime`. Dies ist eine Entwicklungslektion. Sie erfordert verbundene Entwicklungs-Checkouts von Gramlot, gramlot-examples und gramlot-py-server mit der Diagrammsammlung. Vom Python-Server-Checkout:

```sh
python -m pip install -e '.[system-monitor]'
python -m gramlot_py_server.gallery.base.system_monitor --gallery --port 8905
```

Öffnen Sie in der Galerie **Systemmonitor**. Die Tabs zeigen das aktive Dashboard, eine geführte Erklärung und seinen Python-Quellcode.
**Streaming-Sinuswellen** und **Mikrofonanalyse** befinden sich in der Base-Galerie (`pages/10-realtime`): Sie benötigen nur den Browser. Dieser optionale Host bindet sich nur an localhost. Lesen Sie [die Lektion](system_analysis.md); anschließend `Page.main()` für die Komposition. Dasselbe Seiten-Modul enthält `PageStore`:, das die Steuerungs-/Metrik-Grenze besitzt, und `PsutilHandler`:, das einen Bag zurückgibt, den der Controller auf Data anwenden kann. Eine feste Zirkelliste besucht einen Handler pro Tick und liest nur, wenn der Betrieb aktiv ist und ein zugehöriges Panel offen ist.

Für das eigenständige Dashboard:

```sh
python -m gramlot_py_server.gallery.base.system_monitor --port 8904
```

- `/`: bewegliche Panels mit Balkendarstellung pro Kern, RAM-/Swap-Donuts, Prozessraster,
  Verlauf, Festplattenaktivität/Kapazität und Schnittstellen. **Panel hinzufügen → Prozessspeicher**
  zeigt horizontale RSS-Balken (10, 20, 50 oder alle Prozesse). Das Prozessraster bleibt
  vollständig; Raster bieten gemeinsame Suche und Spaltenfilter. Die Seite verwendet eine Standard-Menü-Symbolleiste mit SVG-Play-/Stop-Symbolen. Das Beispiel besitzt ein kleines Asyncio-Intervall; ein Data-Puls aktiviert einen gewöhnlichen PageStore-Controller. Der Kernanwendung oder dem Server wird keine Timer-API hinzugefügt. Jede Seite besitzt ihren eigenen Verlauf und CPU-Baselines. Unbekannte erste Raten bleiben fehlend. Netzwerk-Summen beinhalten Loopback. Die Verbindungsenumeration wurde absichtlich entfernt.

RAM nutzt Summe minus Verfügbar. Prozess-RSS kann gemeinsame Seiten mehr als einmal zählen. Datenträger werden separat angezeigt, nicht summiert. Erfassungszeit schließt Transport und Rendering aus. Dies ist ein Lehr-Dashboard, kein Produktions-Monitoring-Agent.
