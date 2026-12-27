# Streaming-Sinuswellen

> **Was Sie lernen** — Unterbrechen oder ändern Sie die Rate eines rollierenden 600-Sample-Signals.

Dies ist das ursprüngliche 600-Sample-Beispiel mit rollierender Sinuswelle. Wählen Sie 2, 10, 30 oder 60 Updates pro Sekunde. Unterbrechen Sie, um zu überprüfen oder zu zoomen; Fortsetzen, um neuen Daten zu folgen. Zurücksetzen rekonstruiert die ursprüngliche Beispielauswahl.

Der gewöhnliche Client `dataController` Timer ruft den Begleiter auf `Logic.tick`. Sie entfernt die älteste Zeile und fügt ein neues Sample im selben Bag ein. Zwei phasenverschobene Kurven nutzen dieselben X-Positionen. Durch Ändern der angeforderten Rate werden die letzten 600 Samples beibehalten. Der Zähler der beobachteten Rate misst Timer-Updates, nicht gerenderte Frames.

Das Seitenmodul `01-streaming.js` enthält auch die Signalgenerierung `Logic`; Chart-Rendering ist die vorhandene gemeinsame Komponente. Vergleichen Sie kompatible Engines in Chart-Einstellungen. Es wird kein Server-Sampler, WebSocket oder spezieller Streaming-Puffer eingeführt.
