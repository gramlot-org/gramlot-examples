# Remote-Fragmente zwischenspeichern

**Probieren Sie das aus:** Wechseln Sie von Lamp zu Spotlight, dann zu Chair. Die ersten beiden teilen eine Kategorie, daher bleibt der Zähler für eingebundene Fragmente unverändert, bis Sie zu Chair wechseln.

Nochmal besuchen **Remote** mit Zwischenspeicherung. Fordern Sie denselben Inhalt erneut an und beobachten Sie den Zähler für eingebundene Fragmente: Sie erfahren, wie unveränderte Eingaben das aktuelle Fragment wiederverwenden können. Der Zähler misst Einbindungen, keine Netzwerk-Aufrufe.

**Verwendet:** Datenbindung und zwischengespeicherte Remote-Source. Die Anforderungsregel und die Bedingung zur Einsatzbereitschaft `_if` sind die des aktuellen Kerns.

<details>
<summary>Weitere Details</summary>

**Ziel:** Verwenden Sie das zuletzt eingebundene Fragment erneut, wenn die relevanten Eingaben gleich bleiben.

**Vor dieser Lektion:** [b02 · Variabler Datenpfad](../../02-binding/01-paths_and_updates/02-variable_datapath.md), [c12 · Remote](01-remote.md).

## Lesen Sie die Seite

Die Produktkarte verwendet den variablen Datenpfad von b02. Das Fragment hängt von **Kategorie**, nicht vom Produktnamen ab: Lamp und Spotlight sind beide Beleuchtung. `_onRemote` wird nach einer erfolgreichen Einbindung ausgeführt.

```python
rules.remote("rules", category="^.category", _cachedRemote=True, _onRemote=ON_REMOTE)
```

**Eingebundene Fragmente** zählt erfolgreiche Einbindungen, nicht gesendete Anforderungen. Eine fehlgeschlagene Anforderung sendet Datenverkehr, ohne den Zähler zu erhöhen, und eine Anforderung, die übersprungen wird durch `_cachedRemote` sendet keine. Um einen übersprungenen HTTP-Aufruf zu verifizieren, überprüfen Sie Netzwerk-Umschläge mit `contentType: "source"` und `name: "rules"`; zählen Sie nicht Bootstrap/Main. Standalone verwendet stattdessen Worker-Nachrichten.

Python erstellt Source auf dem Server; sein JavaScript-Pendant erstellt es auf Node/Bun oder in einem eigenständigen Worker. Endpoint-/Fragment-Methoden werden dort auch ausgeführt; Bindungen und jede Logik werden im Browser ausgeführt. Ein Worker ist kein privater Server.

## Versuchen Sie es und prognostizieren Sie das Ergebnis

1. Warten Sie auf die Beleuchtungsregeln von Lamp: Eingebundene Fragmente = 1.
2. Wählen Sie Spotlight: Der Produktname ändert sich, Regeln bleiben gleich, Einbindungen bleiben 1, und keine zusätzlichen Regelaufrufe sollten gesendet werden.
3. Wählen Sie Chair und warten Sie: Einbindungen werden 2 und Bestuhlung-Regeln erscheinen. Kehren Sie zu Lamp zurück und warten Sie: Einbindungen werden 3. Dies ist ein einzelner Last-Result-Cache, kein Dictionary, das alle Kategorien speichert.

## Ändern Sie es und überprüfen Sie sich selbst

Entfernen Sie nur `_cachedRemote=True` aus der Deklaration, laden Sie neu, warten Sie auf Lamp und wählen Sie dann Spotlight.

**Antwort:** dieselben sichtbaren Regeln werden erneut angefordert/eingebunden und die Anzahl wird 2. Stellen Sie das Attribut danach wieder her. Beobachten Sie Transportobservationen separat vom Einbindungszähler.

## Dasselbe Beispiel über Phasen hinweg

c12 deklarierte reaktive Source-Ersetzung. Hier eins `_cachedRemote=True` Die Deklaration macht es unnötig, dass Seitencodes sich merken, welche Eingaben das aktuell angezeigte Fragment erzeugt haben, und entscheiden, ob erneut aufgerufen werden soll. Der Produktkontext kann sich ändern, während die relevanten Eingaben des Fragments gleich bleiben.

`_cachedRemote` vergleicht den Methodennamen und den **TYTX-Snapshot der Parameter, aufgenommen bei der Anfrageerstellung**, mit der laufenden Anfrage; wenn keine läuft, mit dem zuletzt bereitgestellten Fragment. Ein Fehler ersetzt diesen Datensatz nicht; ein aus Code mit bereitgestelltes Fragment `gramlot.src.remoteSource` tut es. Das direkte Ändern einer Bag/eines Objekts kann den nächsten Snapshot ändern, obwohl seine Objektidentität gleich bleibt. Das Neuordnen von Objektschlüsseln kann einen anderen Snapshot und einen zusätzlichen Aufruf erzeugen; eine ordnungsunabhängige Normalisierung wird nicht zugesichert.

## Fortgeschrittene Praxis

Führen Sie diese nach dem grundlegenden Versuch separat aus. Laden Sie nach Quellenbearbeitungen neu, damit jeder Versuch einen bekannten Startzustand hat.

1. **Verzögert A → B → A.** Lassen Sie Lamp/Beleuchtung (A) die Bereitstellung beenden. Langsame Antworten in der HTTP-Umgebung, wählen Sie Chair/Sitzmöbel (B), dann Lamp vor Abschluss von B. Erwartet: die laufende Anfrage wird nie abgebrochen. Die Rückänderung zu Lamp sendet während der Ausführung nichts: sie markiert nur den Knoten. Wenn B antwortet, verwirft die Markierung die Antwort: die Sitzmöbelregeln werden nicht bereitgestellt und `_onRemote` wird nicht ausgeführt. Der Knoten liest dann die aktuelle Data erneut und wertet `_cachedRemote` erneut aus. Lamp hat die gleichen Parameter wie das zuletzt bereitgestellte Fragment, daher wird keine Anfrage gesendet. Die Seite behält die Beleuchtungsregeln bei, und Bereitstellungen bleiben 1. Beobachten Sie die zwei `rules` Anfragen im Netzwerk: der Zähler allein zeigt sie nicht.
2. **Veränderbare Parameter.** Fügen Sie eine Eingabe mit `value="^context.revision", default=1`und `context="=context"` zur Ferndeklaration hinzu. Nachdem Lamp bereitgestellt ist, ändern Sie Revision zu 2 und verlassen das Feld, wählen dann Spotlight. Erwartet: der `=` Parameter allein ist kein Auslöser, aber der nachfolgende Kontextwechsel liest die geänderte Bag und sendet einen neuen Regelaufruf. Die Fragment-Methode ignoriert bereits ungenutzte Schlüsselwort-/Objektfelder; der sichtbare Text bleibt gleich und Bereitstellungen werden 2. Dies ist ein Snapshot-Vergleich, kein Vergleich desselben Objekts.

Für `_if`fügen Sie ein boolesches Data-Kontrollkästchen und `enabled="^enabled", _if="enabled"` zur Deklaration in einer separaten Kopie hinzu. `_if` ist eine Bereitsschaftsbedingung: nach einer Bereitstellung macht das Deaktivieren keine Anfrage, bricht nichts ab und lässt den Inhalt unverändert; aktivieren Sie es, um fortzufahren. `_else` würde als Inline-Code ausgeführt, während die Bedingung falsch ist. Testen Sie die Anfragelebensdauer durch Beobachtung, nicht durch Hinzufügen von Netzwerk- oder Cache-Status zur Anwendung.

## Limits und nächste Schritte

`_onRemote` und bedingter Code erfordern das Inline-CSP-Profil. Ein falscher `_if` macht keine Anfrage, bricht nichts ab und kann ausgeführt werden `_else`. Diese Lektion hält den Methodennamen fest: `remote("rules", category="^.category", ...)` variiert die Kategorie, während immer aufgerufen wird `rules`. Der Name kann auch ein Zeiger sein, wie z. B. `remote("^method", ...)`: Die Methode wird dann aus Data gelesen und ein Reader der Source sieht nicht mehr, welche Methode ausgeführt wird. Ein leerer oder null-Name lehnt die Anfrage mit einem Fehler ab, also schreiben Sie `_if` um keine Anfrage zu machen, während keine Methode ausgewählt ist. Die Live-Semantik der Source-Attribut-Mutation bleiben außerhalb dieser Lektion.

Fortfahren mit [c14 · Data remote](03-data_remote.md). Siehe auch [remote content guide](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) erklärt den vollständigen Vertrag.

**Beispieldaten:** `02-cached_remote_data.tytx` liefert die initiale Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Status; Bindings handhaben spätere Änderungen.

</details>
