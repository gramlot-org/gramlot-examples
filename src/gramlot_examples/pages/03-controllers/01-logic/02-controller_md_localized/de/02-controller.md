# Datencontroller

**Probieren Sie das aus:** Ändern Sie den Namen, senden Sie eine Anfrage und probieren Sie die verzögerte Eingabe aus. Jeder Abschnitt zeigt einen anderen Grund, warum ein Controller ausgeführt wird; die Zähler machen diese Auslöser sichtbar.

Ein Controller reagiert auf Datenänderungen und schreibt andere Werte. Sie erfahren, wann Sie einen Controller für eine Aktion verwenden sollten, anstatt eine Formel für ein Ergebnis zu verwenden. Sein Pfadfilter unterscheidet, wo eine Änderung aufgetreten ist, nicht wer sie vorgenommen hat.

**Verwendet:** Datenbindung und lokale Controller.

<details>
<summary>Weitere Details</summary>

**Ziel:** Wählen Sie einen Controller für einen Effekt und identifizieren Sie seinen Auslöser.

**Vor dieser Lektion:** [c01 · Formel](01-formula.md).

## Lesen Sie die Seite

Ein `dataController` führt Code für Effekte aus. Im Inline-Code ist `this` sein Source-Knoten; `this.SET` schreibt relative Daten. Der erste Controller schreibt `.invalid`, dessen Zeiger die Warnung steuert.

```python
check.dataController("this.SET('.invalid', !name.trim())", name="^.name", _init=True)
```

Die Anforderungsschaltfläche löst einen Datenpfad aus, keine HTTP-Anfrage. Der Such-Controller wartet 400 ms nach der letzten Bearbeitung. Die Uhr läuft mit `_onStart` und wiederholt sich alle `_timing` Sekunden; 0 deaktiviert die Wiederholung.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und jede Logik werden im Browser ausgeführt; Python-Zeichenketten mit JavaScript werden von Python nicht ausgeführt.

## Probieren Sie es aus und prognostizieren Sie das Ergebnis

1. Namen löschen: die Warnung erscheint; geben Sie Ada ein: sie verschwindet.
2. Drücken Sie „Anfrage senden“ zweimal: der lokale Zähler wird 2, ohne einen Serveraufruf.
3. Geben Sie schnell eine Suchanfrage ein und halten Sie an: „Suche nach …“ erscheint nach dem Debounce. Stellen Sie „Intervall“ auf 0: nachfolgende periodische Ticks stoppen.

## Ändern Sie es und überprüfen Sie sich selbst

Ändern `_delay=400` zu `_delay=800`, Seite neu laden und eine andere Abfrage eingeben.

**Antwort:** der letzte Text erscheint nach etwa 800 ms Ruhe einmal; kein echter Suchdienst wird kontaktiert. Das Timing ist ungefähre Browser-Planung, keine Präzisionsuhr.

## Das gleiche Beispiel über Stufen hinweg

e13 verwendet das gleiche `_timing` auf einem Controller, um einen SVG-Kreis durch Source-Attribute zu verschieben. Bei einem wiederholten Controller-Effekt besitzt der Provider die Timer-Bereinigung, daher haben die Seitenautoren kein Timer-Handle und keine `clearInterval`. Hier schreibt der Controller Daten; der Controller von e13 schreibt Source-Attribute.

## Erweitert: Geänderten Pfad filtern (0.2.0)

Der optionale Abschnitt verwendet benannte Logik aus `02-controller.js`. Zwei Controller beobachten `.filter.name`und zwei beobachten die Bag `.filter.address`; jedes Paar unterscheidet sich nur in `_userChanges`. Beginnen Sie mit einem Neuladen: alle Zähler sind null.

1. Bearbeiten Sie den Namen „Tracked“ und verlassen Sie das Feld: name_exact/name_all werden zu 1/1.
2. Drücken Sie SET für den Namen: beide werden 2/2. Programmatische Schreibvorgänge zum exakten Pfad qualifizieren sich ebenfalls.
3. Ersetzen Sie enthaltene Bag: name_all wird 3 und address_all wird 1, während die exakten Zähler 2 und 0 bleiben.
4. Ändern Sie address-Kind: address_all wird 2; address_exact bleibt 0, weil `.filter.address.city` unter der überwachten liegt `.filter.address`.

Übung: ändern Sie `_userChanges=True` auf False für einen exakten Watcher, laden Sie neu und wiederholen Sie. **Antwort:** dieser Watcher akzeptiert nun Container-/Kind-Ereignisse wie sein gepaarter ungefilteter Watcher. Das Flag ist kein Mensch-gegen-Code-Detektor. Die für den Austausch verwendete Data Bag-Kopie ist noch immer gewöhnliche Data, kein paralleler State Store.

## Grenzen und nächster Schritt

`requests` auf dieser Seite zählt ausgelöste lokale Ereignisse. Die erweiterten `_userChanges` Zähler sind separate von `requests`: Sie filtern exakte Pfadänderungen, einschließlich programmatischer Schreibvorgänge, nicht Mensch-gegen-Code-Identität.

Fahren Sie fort mit [c03 · Named logic](03-named_logic.md). Siehe auch [Datenbindungs-Leitfaden](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) erklärt den vollständigen Vertrag.

**Beispieldaten:** `02-controller_data.tytx` stellen die anfängliche Bag in Python und JavaScript bereit. Interface-Standards initialisieren den UI-Status; Bindings verwalten spätere Bearbeitungen.

</details>
