# Echtzeit

Diese Seiten zeigen Data, das sich viele Male pro Sekunde ändert, und die Diagramme, die es durch gewöhnliche Bindings verfolgen.

- **Interaktives Signallabor** mischt bis zu vier Wellen und stellt das Ergebnis dar.
- **Signalfernansteuerung** sendet Einstellungen an das Labor in einem iframe und liest den Peak zurück.
- **Streaming-Sinuswellen:** ein Browser-Timer ersetzt die ältesten von 600 Samples
  in einem Bag; das gemeinsame Diagramm wird von Data neu gezeichnet.
- **Mikrofonanalyse:** der Browser erfasst Mikrofonsamples auf Anforderung
  und aktualisiert Wellenform- und Spektrumdiagramme. Audio bleibt im Browser.
- **Systemmonitor** (Python-Galerien mit dem `system-monitor` Extra): der
  Server liest CPU-, Speicher-, Prozess-, Festplatten- und Netzwerkdaten mit psutil und
  liefert sie an verschiebbare Dashboard-Panels.
