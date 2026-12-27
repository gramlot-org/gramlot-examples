# Datensätze wechseln

**Versuchen Sie es:** Wählen Sie Ada, bearbeiten Sie ihren Namen, wählen Sie dann Alan und kehren zurück. Eine Karte folgt dem ausgewählten Datenpfad; jeder Datensatz behält seine eigenen Werte.

Eine Karte kann verschiedene Datensätze anzeigen. Ändern Sie ihren Data-Kontext und sehen Sie, wie alle ihre Felder zusammen wechseln: Sie erfahren, wie eine Variable `datapath` das Neuerstellen der Karte vermeidet.

**Verwendet:** Source, Data, Pointer und natives Binding. Keine Endpunkt-Aufrufe.

<details>
<summary>Weitere Details</summary>

**Ziel:** Richten Sie eine ganze Karte neu aus, indem Sie ihren Data-Kontext ändern.

**Vor dieser Lektion:** [b01 · Pointer](01-pointers.md), [b04 · Natives Bearbeiten](../02-editing/01-native_editing.md).

## Lesen Sie die Seite

Der `filteringSelect` speichert einen **Pfad-String**, wie `people.alan`in `current`. Die `datapath="^current"` der Karte folgt dieser Auswahl; alle `.name`, `.field` und `.born` Verweise werden innerhalb des ausgewählten Datensatzes aufgelöst.

```python
card = pane.article(datapath="^current", class_="card stack")
card.h2("^.name", id="name")
card.textbox(lbl="Edit the name of this record", value="^.name", id="name-field")
```

Die Datensätze werden als verschachtelter Bag aus `02-variable_datapath_data.tytx`geladen. Der `filteringSelect` verwendet `default="people.ada"` für seinen anfänglichen Kontext.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindings, Aktionen und beliebige Logic werden im Browser ausgeführt; Python-Strings mit JavaScript werden nicht von Python ausgeführt.

## Versuchen Sie es und sagen Sie das Ergebnis voraus

1. Beginnen Sie mit Ada Lovelace, Mathematics, 1815.
2. Wählen Sie Alan, bearbeiten Sie seinen Namen in „A. M. Turing“ und verlassen Sie das Feld.
3. Wählen Sie Grace, dann Alan erneut: sein bearbeiteter Name bleibt erhalten; Graces Datensatz ist unverändert.

## Ändern Sie es und überprüfen Sie sich selbst

Fügen Sie eine Person unter `people` in der Data-Datei mit `name`, `field` und `born`hinzu. Fügen Sie den passenden Pfad und die Beschriftung zu `values`hinzu, laden Sie neu und wählen Sie sie.

**Antwort:** der Selector schreibt den neuen Pfad in `current` und die gleiche Karte zeigt den neuen Datensatz. Keine separaten Handler sind für die drei Anzeigen oder das Bearbeitungsfeld erforderlich.

## Das gleiche Beispiel über Phasen

Im Vergleich zu b01s festem Kontext zielt eine Variable `datapath` die gleichen Deklarationen zusammen an. In der späteren Lektion 0.2.16 c13 wählt diese Technik ein Produkt aus, während Remote-Regeln nur von seiner Kategorie abhängen.

## Grenzen und nächster Schritt

Der ausgewählte Wert muss ein Data-Pfad sein, kein Datensatz-Objekt. Reload rekonstruiert die anfänglichen Datensätze; lokale Bearbeitungen sind nicht persistent. Leere/Null-Kontexte sind ein fortgeschrittener Referenzfall, kein neuer Datensatz-Editor.

Fortfahren mit [b03 · Setter und Standards](03-setters_and_defaults.md). Der [Data-Binding-Leitfaden](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) erläutert den vollständigen Vertrag.

**Beispieldaten:** `02-variable_datapath_data.tytx` stellt die initiale Bag in Python und JavaScript bereit. Interface-Standardwerte initialisieren den UI-Zustand; Bindungen verarbeiten spätere Bearbeitungen.

</details>
