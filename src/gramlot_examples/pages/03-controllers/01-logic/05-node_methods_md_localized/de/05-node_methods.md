# Methoden auf einem Source-Knoten aufrufen

**Probieren Sie es:** Probieren Sie SET, PUT und FIRE aus und vergleichen Sie den Wert mit dem Benachrichtigungszähler. GET liest den gespeicherten Wert, einschließlich eines stillen PUT.

Schaltflächen lesen und ändern Daten auf unterschiedliche Weise. Sie lernen den Unterschied zwischen benachrichtigenden Schreibvorgängen, stillen Schreibvorgängen, Lesevorgängen und ausgelösten Ereignissen.

**Verwendet:** Source-, Data- und lokale Knotenmethoden.

<details>
<summary>Weitere Details</summary>

**Ziel:** Unterscheiden Sie zwischen benachrichtigenden Schreibvorgängen, stillen Schreibvorgängen, Lesevorgängen und ausgelösten Ereignissen.

**Vor dieser Lektion:** [b01 · Pointer](../../02-binding/01-paths_and_updates/01-pointers.md), [c02 · Controller](02-controller.md), [c04 · Inline-Ausdrücke](04-inline_expressions.md).

## Lesen Sie die Seite

Die Aktionen rufen Methoden ihres Source-Knotens auf: `SET` schreibt und benachrichtigt, `GET` liest, `PUT` schreibt stillschweigend, `FIRE` benachrichtigt auch bei demselben ausgelösten Wert und setzt sich danach stillschweigend zurück. `FIRE_AFTER` plant ein Feuer in Millisekunden und gehört zur Lebensdauer des Knotens.

Der Benachrichtigungszähler ist ein Beobachter von `.value`; `.read` ist nur eine von GET value erstellte Momentaufnahme.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindings, Aktionen und jede Logik werden im Browser ausgeführt; Python-Strings, die JavaScript enthalten, werden nicht von Python ausgeführt.

## Probieren Sie es aus und prognostizieren Sie das Ergebnis

1. Beginnen Sie mit dem Wert 0 und Benachrichtigungsanzahl 0. Klicken Sie auf PUT: der angezeigte Wert bleibt 0.
2. Klicken Sie auf GET value: seine Momentaufnahme zeigt 10. Klicken Sie auf SET: es liest 10, schreibt 11 und der angezeigte Wert wird 11; Benachrichtigungen werden 1.
3. Feuer „jetzt“ zweimal: Pings rücken zweimal vor. FIRE_AFTER meldet „später“ nach etwa einer Sekunde.

## Ändern Sie es und überprüfen Sie sich selbst

Laden Sie neu und klicken Sie zweimal auf PUT, dann auf GET value, dann auf SET.

**Antwort:** Momentaufnahme 20, dann angezeigter Wert 21 und eine Benachrichtigung. Stille Schreibvorgänge ändern Daten, obwohl abonnierte Displays nicht benachrichtigt wurden.

## Grenzen und nächster Schritt

PUT ist kein zweiter Statusspeicher und bedeutet nicht, dass der Schreibvorgang fehlgeschlagen ist. Verwenden Sie ihn nicht, wenn andere Ansichten sofort aktualisiert werden müssen. Ein verzögertes Feuer wird abgebrochen, wenn sein eigener Knoten entfernt wird.

Fortfahren mit [c06 · Button Controller](../02-actions/01-button_controller.md). Siehe auch [Daten-Binding-Handbuch](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) erläutert den vollständigen Vertrag.

**Beispieldaten:** `05-node_methods_data.tytx` liefert den anfänglichen Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Status; Bindings verarbeiten später Änderungen.

</details>
