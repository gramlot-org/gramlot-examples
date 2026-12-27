# Echtzeit

Diese Seiten zeigen Daten, die sich viele Male pro Sekunde ändern, und die Diagramme, die sie durch gewöhnliche Datenbindungen verfolgen.

- **Streaming-Sinuswellen:** ein Browser-Timer ersetzt die älteste von 600 Proben
  in einem Bag; das gemeinsame Diagramm wird aus den Daten neu gezeichnet.
- **Mikrofonanalyse:** der Browser erfasst Mikrofonproben auf Anfrage
  und aktualisiert Wellenform- und Spektrumdiagramme. Audio bleibt im Browser.
- **Synthesizer:** gehaltene Tasten und Regler schreiben Daten; ein Logic-Modul spielt
  die Noten mit Web Audio ab und zeigt die Ausgabe in denselben Diagrammen.
  Bewegen Sie den Joystick nach links oder rechts für Tremolo und nach oben oder unten für Vibrato.
- **Systemmonitor** (Python-Galerien mit dem `system-monitor` Extra): der
  Server liest CPU-, Speicher-, Prozess-, Festplatten- und Netzwerkdaten mit psutil und
  liefert sie an verschiebbare Dashboard-Panels.
