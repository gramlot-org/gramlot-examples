# Echtzeit

Diese Seiten zeigen Daten, die sich viele Male pro Sekunde ändern, und die Diagramme, die sie durch gewöhnliche Datenbindungen verfolgen.

- **Streaming-Sinuswellen:** ein Browser-Timer ersetzt die älteste von 600 Stichproben
  in einem Bag; das gemeinsame Diagramm wird aus den Daten neu gezeichnet.
- **Mikrofon-Analyse:** der Browser erfasst Mikrofon-Stichproben auf Anforderung
  und aktualisiert Wellenform- und Spektrum-Diagramme. Audio bleibt im Browser.
- **Systemüberwachung** (Python-Galerien mit dem `system-monitor` Extra): der
  Server liest CPU-, Speicher-, Prozess-, Festplatten- und Netzwerkdaten mit psutil und
  liefert sie an verschiebbare Dashboard-Panels.
