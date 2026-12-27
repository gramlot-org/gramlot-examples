# Eine Remote-Source-Fragment laden

**Probieren Sie es aus:** Wählen Sie Lamp, Desk oder Chair. Der Server erstellt das ausgewählte Detail-Fragment; die Seite ersetzt nur diesen Abschnitt.

Eine Auswahl lädt ein Seiten-Fragment, das vom Host erstellt wurde. Sie lernen, wann Sie die Struktur mit `remote` statt eines Wertes mit `dataRpc`anfordern. Die Fragment-Methode bleibt festgelegt; ihre Parameter können sich ändern.

**Verwendet:** Datenbindung und deklarative Remote-Source.

<details>
<summary>Weitere Details</summary>

**Ziel:** Wählen Sie Source-Ersetzung, wenn der Server die Inhaltsstruktur besitzt.

**Vor dieser Lektion:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c11 · Bei Klick aufrufen](../01-server_calls/03-call_on_click.md).

## Die Seite lesen

Der `filteringSelect` schreibt `.record_id`. `remote` gehört zum details-Element, und sein Präfix-Parameter folgt diesem Wert. Python `@source` / JS `Page.registerSource('details')` deklariert eine Fragment-Methode, die einen Root auffüllt.

```python
details = pane.section("Waiting for the server", class_="card stack", id="details")
details.remote("details", record_id="^.record_id")
```

Das Fragment enthält eine Überschrift und einen Standard-Absatz. Es ersetzt den **Inhalt**, des Elements, nicht den umschließenden Abschnitt. Frühere Inhalte bleiben bestehen, während eine Ersetzung ansteht.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt ihn auf Node/Bun oder in einem eigenständigen Worker. Endpoint-/Fragment-Methoden führen sich dort aus; Bindungen und alle Logic führen sich im Browser aus. Ein Worker ist kein privater Server.

## Probieren Sie es aus und prognostizieren Sie das Ergebnis

1. Nach der ersten Antwort erwarten Sie Lamp und „3 in stock“.
2. Wählen Sie Chair: erwarten Sie Chair und „12 in stock“. Wählen Sie Desk: erwarten Sie „0 in stock“.
3. Bei HTTP inspizieren Sie `contentType: "source"`, `name: "details"`; es ist kein Application-Fetch- oder DOM-Insertion-Code vorhanden.

## Ändern Sie es und überprüfen Sie sich selbst

Ändern Sie Chairs Bestand in `RECORDS` von 12 auf 7 und laden Sie neu, wählen Sie dann Chair.

**Antwort:** das zurückgegebene Fragment sagt „7 in stock“. Das Ändern der Quellkonstante erfordert einen Host-Reload; sie ist keine bearbeitbare gemeinsame Datenbank.

## Dasselbe Beispiel über Phasen hinweg

In 0.2.14, `dataRpc` brachte einen Wert in eine vordefinierte Anzeige. In 0.2.16, `remote` kann die Seite auffordern, den Inhalt dieser Anzeige zu erstellen. Es entfernt explizite Fragment-Request-/Mount-Koordination aus dem Seiten-Code. Es ist nicht automatisch kürzer für jedes Problem: behalten Sie `dataRpc` für einen Wert bei, wenn der Client bereits die Struktur besitzt.

## Fortgeschrittene Praxis

Wählen Sie nach dem grundlegenden Versuch einen ungültigen Datensatz aus, indem Sie den Wert einer Option in Ihrer **Quelldatei bearbeiten** und neu laden. Zuerst einen gültigen Datensatz einbinden, dann den ungültigen wählen. Es wird erwartet, dass der vorherige Inhalt erhalten bleibt und ein Konsolenfehler auftritt. Stellen Sie die Option anschließend wieder her. Erfinden Sie keinen Error-Callback auf Remote. Der Methodenname ist hier festgelegt; wenn er aus Data käme, würde ein leerer oder null Name die Anfrage mit einem Fehler ablehnen, und `_if` (zum Beispiel `_if="record_id"`) ist die Art, wie eine Seite keine Anfrage stellt, während nichts ausgewählt ist.

Bei verschachtelten Fragmenten kann die besitzende Methode ein weiteres `.remote(...)` in der zurückgegebenen Source deklarieren. Jedes Fragment hat seine eigene Lebensdauer; diese Seite erhebt nicht den Anspruch, eine vollständige Übung mit verschachtelten Fragmenten zu sein.

## Einschränkungen und nächster Schritt

Ein Fragment ist vom Typ Source, nicht ein Endpunkt, der HTML-Text zurückgibt. Eine Anfrage läuft für das Element und dessen Antwort wird immer eingebunden: Die erste Änderung während des Flugs wartet mit ihren Parametern und wird gesendet, wenn die Antwort ankommt, und spätere Änderungen bewirken nichts, während eine wartet. Eine langsame Antwort kann daher den Inhalt eine Auswahl hinter dem Select zurücklassen, bis die nächste Antwort kommt. Das Entfernen des besitzenden Elements bricht seine Anfrage ab. Ein Fehler behält bereits eingebundenen Inhalt bei und wird in der Konsole gemeldet; Remote hat keinen dataRpc-Stil `_onError` Callback.

Weiter mit [c13 · Cached remote](02-cached_remote.md). Siehe auch [Anleitung für Remote-Inhalte](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) erklärt den vollständigen Vertrag.

**Beispieldaten:** `01-remote_data.tytx` liefern die anfängliche Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Status; Bindings verwalten spätere Bearbeitungen.

</details>
