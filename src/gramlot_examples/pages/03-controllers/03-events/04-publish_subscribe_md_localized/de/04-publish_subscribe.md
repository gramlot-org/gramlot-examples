# Nachrichten veröffentlichen und abonnieren

**Probieren Sie es aus:** Führen Sie den Direct Controller aus und veröffentlichen Sie dann. Beide erreichen die gleiche Zusammenfassung; die unabhängigen Empfänger zeigen, wohin jede Nachricht geliefert wurde.

Erneut besuchen **Button Controller**: Eine Schaltfläche ruft einen Controller direkt auf, eine andere veröffentlicht eine Nachricht zum gleichen Verhalten. Dann sprechen Sie zwei unabhängige Empfänger an, ohne deren IDs nachzuschlagen, und sammeln eine Nachricht in einem Dialog.

**Verwendungen:** Source, Data, benannte Logic, page/self Abonnements, verfasste Verweise und native `ask`. Keine Endpoint-Aufrufe. Frühere Lektionen bleiben in Stadium 0.2.0.

**Versuchen Sie es:** bearbeiten Sie Message, drücken Sie Direct Controller und dann Publish. Die Zusammenfassung ist gleich, außer für den Auslösgrund. An links senden: nur der linke Empfänger ändert sich. Fragen Sie dann veröffentlichen Sie, damit Sie die ausgehende Nachricht bearbeiten können; Abbrechen lässt die Zusammenfassung unverändert.

<details>
<summary>Weitere Details</summary>

Der Direct Controller behält den c06 Click-Mechanismus. Der Publishing Controller kennt das Topic `saved`; `subscribe_saved=True` verbindet den Empfänger. Der Publisher benötigt keinen Data Trigger-Pfad, um diesen Empfänger zu aktivieren. Das Wiederholen der gleichen Nachricht liefert sie trotzdem.

Jeder Empfänger deklariert `selfsubscribe_refresh=True`. Python übergibt diesen Controller als `target`; Gramlot löst den verfassten Verweis im Browser auf. `target.publish('refresh', {text})` adressiert nur diesen Knoten. Die JavaScript Page nimmt die gleiche Deklaration vor, und beide verwenden die gemeinsame Logic Klasse.

`_ask` fügt native Feldsammlung zum vorhandenen Controller hinzu. Es führt den Controller einmal nach Bestätigung aus und nie nach Abbruch. Dieses Beispiel verwendet durchgehend benannte Methoden; es benötigt keine Inline-JavaScript-Auswertung. Für eine bedingte Bestätigung verwenden Sie eine Zeichenkette `_ask` mit `_ask_if`; diese Inline-Bedingungen benötigen die entsprechende CSP-Richtlinie.

**Übung:** abonnieren Sie einen zweiten Controller für `saved`, wobei Sie einen anderen Data-Pfad schreiben. Sagen Sie voraus, ob beide ausgeführt werden, wenn Publish gedrückt wird. **Antwort:** beide werden in Registrierungsreihenfolge ausgeführt; jeder sollte sein eigenes Ergebnis schreiben. Ein Self-Abonnement abonniert nicht auch das Plain-Page-Topic.

**Beispieldaten:** `04-publish_subscribe_data.tytx` liefert die initiale Bag in Python und JavaScript. Interface-Standards initialisieren UI-Status; Bindings handhaben spätere Bearbeitungen.

</details>
