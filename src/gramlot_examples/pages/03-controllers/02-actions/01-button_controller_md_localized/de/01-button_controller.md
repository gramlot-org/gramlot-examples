# Einen Controller von einer Schaltfläche aus ausführen

**Probieren Sie das:** Drücken Sie die erste Schaltfläche normal, dann mit Umschalt oder Alt. Ihr verschachtelter Controller empfängt die Klickanzahl und Modifizierer; die anderen Schaltflächen lösen Data-Pfade aus.

Ein Controller in einer Schaltfläche wird ausgeführt, wenn Sie darauf klicken. Sie erfahren, wie die Schaltfläche Klickparameter, einschließlich Modifiziertasten, an die Aktion übergibt.

**Verwendet:** Data Binding und lokale Button-Controller.

<details>
<summary>Weitere Details</summary>

**Ziel:** Verwenden Sie einen deklarierten Button-Mechanismus und inspizieren Sie seine Klickparameter.

**Vor dieser Lektion:** [c02 · Controller](../01-logic/02-controller.md), [c05 · Node-Methoden](../01-logic/05-node_methods.md).

## Seite lesen

Die erste Schaltfläche hat einen verschachtelten Controller; die anderen verwenden `fire` oder `fire_<name>`. Mechanismus-Priorität ist keine Wahl: Das Kombinieren von Mechanismen auf einer Schaltfläche ist ein Fehler. Ein Mechanismus macht es zu einer Schaltfläche, die nicht sendet.

```python
button = nested.button("Press me, also with Shift or Alt", id="press")
button.dataController("this.SET('.clicks', button_counter)")
```

Dieser reduzierte Auszug konzentriert sich auf den Counter; die bereitgestellte Seite schreibt auch Modifiziertasten. `button_counter`, Modifizierer-Boolesche Werte und `_evt` werden von Gramlot bereitgestellt.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindings, Actions und jede Logik werden im Browser ausgeführt; Python-Zeichenketten mit JavaScript werden nicht von Python ausgeführt.

## Versuchen Sie es und sagen Sie das Ergebnis voraus

1. Klicken Sie die erste Schaltfläche mit Umschalt: Counter 1 und Tasten Umschalt.
2. Klicken Sie Speichern mit Alt: Das Ergebnis zeigt „mit Alt ausgelöst“.
3. Klicken Sie Speichern und schließen ohne Modifizierer: Das Protokoll erhält „speichern, schließen“ in Deklarationsreihenfolge.

## Ändern Sie es und überprüfen Sie selbst

Fügen Sie der ersten Schaltfläche einen weiteren Klick ohne Modifizierer hinzu.

**Antwort:** Der Counter ist 2 und Tasten werden keine. Sie haben keine Counter-Inkrementierungs-Routine geschrieben oder Modifizierer selbst aus dem Browser-Event extrahiert.

## Das gleiche Beispiel über Phasen hinweg

Im späteren **0.2.14** [c11 · Bei Klick aufrufen](../../04-rpc/01-server_calls/03-call_on_click.md)verwendet das gleiche verschachtelte Button-Muster `dataRpc` für einen Server-Aufruf. Das Framework stellt Dispatch, Response/Error-Handling und Ergebnisplatzierung bereit, sodass ein Click-Controller die Anfrage nicht selbst koordinieren muss. Beide Phasen bleiben explizit; lokale Aktionen implizieren nicht plötzlich Server-Persistenz.

## Limits und nächster Schritt

Der Counter gehört zur Schaltfläche und überlebt einen Rebuild dieses Knotens; eine neu erstellte Schaltfläche ist nicht die gleiche Identität. Fügen Sie dem vorhandenen verschachtelten Controller-Button keine `action` hinzu.

Fortfahren mit [c07 · Events](../03-events/01-events.md). Siehe auch [Data-Binding-Anleitung](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) erklärt den vollständigen Vertrag.

**Beispieldaten:** `01-button_controller_data.tytx` stellt die initiale Bag in Python und JavaScript bereit. Interface-Defaults initialisieren den UI-Zustand; Bindings verwalten spätere Änderungen.

</details>
