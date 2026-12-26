# Seite starten und aufräumen

**Probieren Sie es aus:** Vergleichen Sie die Starttrace, frieren Sie den Branch ein und entfernen Sie ihn. Beobachten Sie, welche Updates auf das Auftauen warten und welches Cleanup beim Entfernen ausgeführt wird.

Starten und stoppen Sie einen Branch und entfernen Sie ihn dann. Sie lernen, wann dessen Lifecycle-Aktionen ausgeführt werden und welche Arbeit mit diesem Branch endet.

**Verwendet:** Source, Data, Controller und Lifecycle (0.2.0); Modullayout ab 0.2.5.

<details>
<summary>Weitere Details</summary>

**Ziel:** Vorhersagen, wann ein Branch startet und welche Arbeit endet, wenn er entfernt wird.

**Vor dieser Lektion:** [c03 · Benannte Logik](../01-logic/03-named_logic.md), [c06 · Button-Controller](../02-actions/01-button_controller.md), [b08 · Einfrieren](../../02-binding/01-paths_and_updates/04-freeze.md).

## Seite lesen

Der gleiche Branch enthält drei benannte Controller. Jeder kennzeichnet einen anderen Hook:

```python
observed.dataController(func="record", stage="init", _init=True)
observed.dataController(func="record", stage="built", _onBuilt=True)
observed.dataController(func="record", stage="start", _onStart=True)
```

Die Beispielbegleitung liefert die initiale Trace und Tick-Anzahl vor diesen Hooks. `_init` installiert das initiale Verhalten, `_onBuilt` folgt dem ersten erfolgreichen Build und `_onStart` folgt der Bereitschaft. Ein separater Timer-Controller verwendet `_timing=1` (Sekunden). Hook-Verzögerungen sind, falls numerisch, Millisekunden. Die Trace und Tick-Anzahl sind gewöhnliche Data, angezeigt außerhalb des entfernbaren Branchs.

Inspector findet den Branch nach seinem `nodeId` mit `gramlot.src.builder.nodeById('observed')`, das wirft, sobald der Branch entfernt ist, und verwendet dann `gramlot.dom.getDomNode(sourceNode)` und `getBaseSourceNode(domNode)` für schreibgeschützte Identitätssuche. Es mutiert das DOM nicht. `nodeId` findet Source; das separate HTML `id` findet das gerenderte Element.

## Probieren Sie es und prognostizieren Sie das Ergebnis

1. Seite öffnen: Hook-Trace wird `init → built → start`. Data ticks beginnt bei 1, weil der Timer auch `_onStart=True`.
2. Drücken Sie Inspector: erwartet `Source → DOM → same Source`.
3. Einfrieren; zwei Sekunden warten. Sowohl Data ticks als auch die bereits erstellte Nummer im Branch setzen sich fort. Einfrieren verschiebt die strukturelle Source-Projektion, nicht Updates an existierendem gebundenem Text.
4. Auftauen: Die drei Hooks werden nicht erneut angehängt. Vergleichen Sie b08, wo ausstehende strukturelle Entfernungen beim Auftauen erscheinen.
5. Branch entfernen und zwei Sekunden warten: sein DOM verschwindet, die Hook-Trace bleibt unverändert und Ticks stoppen. Timer-Stornierung wird vom gestoppten Zähler beobachtet; die Seite erfindet keinen Disposal-Hook. Inspector meldet nun `Source branch absent`. Neu laden, um den ursprünglichen Branch wiederherzustellen.

## Ändern Sie es und überprüfen Sie sich selbst

Ändern Sie `_timing=1` zu 2 in der Python-Timer-Deklaration (oder `_timing: 2` in JS), dann neu laden.

**Antwort:** der anfängliche Start addiert noch einen Tick; nachfolgende Ticks sind etwa zwei Sekunden auseinander. Ändern Sie nicht `_onStart` zu 2 erwartet Sekunden: seine numerische Verzögerung verwendet Millisekunden.

Fortgeschritten: Zuerst einfrieren, dann den Branch vor dem Auftauen entfernen. Die Data-Ticks stoppen, obwohl das eingefrorene DOM weiterhin sichtbar ist. Der Inspector meldet, dass Source fehlt. Die Schaltflächen finden den entfernten Source-Branch nicht mehr, daher müssen Sie neu laden, um diesen Test zurückzusetzen. Verwenden Sie die Data-Anzahl als Cleanup-Nachweis, nicht ob alte Pixel noch sichtbar sind.

## Das gleiche Beispiel über alle Phasen hinweg

b08 führte einen eingefrorenen visuellen Branch ein. Diese Lektion betrachtet ihn erneut mit expliziten Lifecycle-Beobachtungen. `_timing` verwaltet wiederholte Controller-Planung und Abbruch, wie in e13: kein Seiten-Timer-Handle oder `clearInterval` ist erforderlich. Source/DOM-Lookup ist Diagnose; es führt kein anderes Zustandssystem ein.

## Grenzen und nächster Schritt

Freeze verschiebt strukturelle Projektion und Einfügungs-/Rebuild-Arbeiten; vorhandene Knoten folgen weiterhin Data. Einen Branch zu entfernen unterscheidet sich vom Ausblenden. Diese Seite verwendet benannte Logic; es wird kein neuer Lifecycle-Hook oder Timer-Implementierung erfunden. Vollständige Seitenlöschung beendet auch ihre Provider. Spätes Startup und Einfügen im eingefrorenen Zustand sind erweiterte Vertragsfälle, keine zusätzlichen Schritte für die grundlegende Verfolgung.

Fortfahren mit [c16 · Attributprojektion](03-attribute_projection.md). Siehe auch [Datenbindungs-Handbuch](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080) enthält den vollständigen Vertrag.

**Beispieldaten:** `02-lifecycle_data.tytx` liefern die initiale Bag in Python und JavaScript. Interface-Standardwerte initialisieren den UI-Status; Bindungen behandeln spätere Änderungen.

</details>
