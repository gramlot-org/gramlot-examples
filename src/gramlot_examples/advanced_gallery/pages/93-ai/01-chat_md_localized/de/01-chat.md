# KI-Chat mit Bildern

Schreiben Sie eine Nachricht und drücken Sie **Senden**. Der PageStore sendet die Konversation an das im **Chat** gewählte Anthropic-Modell und schreibt die Antwort in die gebundene Konversation. Bitten Sie es, ein Bild zu zeichnen. Der Server verwendet das im **Image** gewählte OpenAI-Modell, um eine PNG zu generieren.
`/image <description>` fordert direkt ein Bild an.

Öffnen Sie das Zahnrad, um den Titel, die Anweisungen oder Hintergrundnotizen zu ändern. Sie gelten für die nächste Anfrage. **Neue Konversation** löscht den Verlauf und die Einstellungen. Ihre Modellauswahlen bleiben erhalten.

Der **+** Button fügt Bilder, PDFs und UTF-8-Text-/Code-Dateien an. Wählen Sie bis zu fünf Dateien. Der Browser lädt sie in 256-KiB-Blöcken hoch und sendet dann deren seiteneigene Referenzen mit der Nachricht. Der Anbieter kann deren Inhalte in späteren Zügen innerhalb seines Kontextbudgets verwenden.

Der Chat-Bereich teilt seine Konversation mit dem PageStore über eine Data-Bindung. Der PageStore ruft die Anbieter auf und gibt Text oder eine Source mit dem generierten Bild zurück. Die Anmeldedaten bleiben auf dem Server.

Der Server überprüft jede Auswahl erneut. Ein Modell, das nicht angeboten wird, wird vor jedem Anbieteranruf abgelehnt. Wenn der Server `GRAMLOT_AI_MODELS`setzt, werden nur diese Modelle angeboten. In der öffentlichen Galerie kann jede Seitensitzung eine begrenzte Anzahl von Nachrichten senden und eine begrenzte Anzahl von Bildern generieren; der Hinweis über der Eingabe teilt mit, wenn die Grenze erreicht ist. Ohne API-Schlüssel zeigt die Lektion „KI-Beispiele sind auf diesem Server nicht konfiguriert.“

Streaming, Abbruch oder persistentes Archiv werden nicht implementiert. Das Schließen der Seite beendet die Konversation.
