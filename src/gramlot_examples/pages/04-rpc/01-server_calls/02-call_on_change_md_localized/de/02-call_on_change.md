# Den Server aufrufen, wenn sich ein Wert ändert

**Probieren Sie es aus:** Ändern Sie die Menge mehrmals schnell. Ein Request startet, nachdem Sie mit der Eingabe pausieren; vergleichen Sie den Status und das zurückgegebene Angebot.

Ein Feld fordert ein Ergebnis an, wenn sich sein Wert ändert. Sie lernen, wie eine Verzögerung nahe beieinander liegende Bearbeitungen gruppiert und wie die Seite einen ausstehenden Request vom zuletzt empfangenen Ergebnis unterscheidet.

**Verwendet:** Datenbindung und verzögerte reaktive `dataRpc` Aufrufe.

<details>
<summary>Weitere Details</summary>

**Ziel:** Einen Endpoint-Aufruf entprellen und ausstehende von empfangenen Werten unterscheiden.

**Vor dieser Lektion:** [c02 · Controller](../../03-controllers/01-logic/02-controller.md), [c09 · Endpoint](01-endpoint.md).

## Lesen Sie die Seite

Der `quote` Endpoint berechnet 10 pro Einheit unter Menge 10 und 8 pro Einheit ab 10 aufwärts. `quantity="^.quantity"` löst Aufrufe aus; `_delay=500` wartet auf eine Pause. `_onCalling` schreibt den Status vor dem Senden, `_onResult` nach dem Schreiben `.total`.

```python
pane.dataRpc("quote", result_path=".total", quantity="^.quantity", _delay=500, _init=True,
             _onCalling="this.SET('.status', 'Asking the server for ' + quantity)",
             _onResult="this.SET('.status', 'Answered ' + result + ' for ' + quantity)")
```

Python erstellt Source auf dem Server; sein JavaScript-Pendant erstellt es auf Node/Bun oder in einem eigenständigen Worker. Endpoint- und Fragment-Methoden werden dort ausgeführt; Bindungen und jede Logic werden im Browser ausgeführt. Ein Worker ist kein privater Server.

## Probieren Sie es und prognostizieren Sie das Ergebnis

1. Warten Sie auf „Answered 10 for 1“.
2. Ersetzen Sie Quantity mit 12, dann stoppen Sie die Eingabe. Nach der Pause und Antwort erwarten Sie Summe 96 und „Answered 96 for 12“.
3. Über HTTP inspizieren `quote` Aufrufe; mehrere Bearbeitungen innerhalb eines einzelnen 500-ms-Stille-Fensters werden kombiniert, aber Bearbeitungen, die weiter auseinander liegen, können jeweils aufrufen.

## Ändern Sie es und überprüfen Sie selbst

Probieren Sie die Mengen 9 und 10 getrennt aus und warten Sie auf jede Antwort.

**Antwort:** Summen 90 und 80. Der Schwellenwert des Endpoints, nicht ein Client-Anzeigetrick, ändert den Einzelpreis. Ein langsames Netzwerk kann den Status „Asking“ leichter sichtbar machen.

## Das gleiche Beispiel über Phasen hinweg

c02 verwendet `_delay` für einen lokalen Suchstatus-Effekt. c10 verwendet diese Deklaration für eine Serverberechnung wieder; kein zusätzlicher Anwendungs-Timer, Fetch-Aufruf oder separate Ergebnis-zu-Data-Schreibvorgänge sind erforderlich. Die Endpoint-Berechnung bleibt Server-Code.

## Einschränkungen und nächste Schritte

Entprellen ist keine Garantie für einen Request für alle Eingabemuster. `_delay` ersetzt den geplanten Aufruf, niemals den Aufruf im Flight: ein Aufruf ist im Flight, seine Antwort wird immer geschrieben, der erste Trigger während des Flight wartet mit seinen Argumenten und wird gesendet, wenn die Antwort ankommt, und spätere Trigger tun nichts, während einer wartet. Ein Ergebnis `false` von `_onCalling` führt keinen Aufruf durch. Callbacks hier sind inline und benötigen das zulässige CSP-Profil.

Fortfahren mit [c11 · Beim Klick aufrufen](03-call_on_click.md). Siehe auch [Leitfaden zu Serveraufrufen](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) erläutert den vollständigen Vertrag.

**Beispieldaten:** `02-call_on_change_data.tytx` liefert die initiale Bag in Python und JavaScript. Schnittstellenstandards initialisieren den UI-Zustand; Bindings verarbeiten spätere Änderungen.

</details>
