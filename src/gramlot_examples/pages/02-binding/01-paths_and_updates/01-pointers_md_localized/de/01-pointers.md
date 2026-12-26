# Bindungspfade

**Versuchen Sie dies:** Vergleichen Sie denselben Wert über einen absoluten Pfad, einen relativen Pfad und einen Anker. Bearbeiten Sie ein Feld und beobachten Sie, wie sich nur die an diesen Pfad gebundenen Ansichten ändern.

Felder und Text teilen dieselben Werte. Bearbeiten Sie ein Feld und sehen Sie, welcher Text es folgt. Sie lernen den Unterschied zwischen `^` (weiter folgen) und `=` (lesen ohne zu abonnieren), und wie ein Data-Pfad einen Wert lokalisiert.

**Verwendet:** Source, Data, Zeiger und native Bindung. Keine Endpunkt-Aufrufe.

<details>
<summary>Weitere Details</summary>

**Ziel:** Data-Pfade auflösen und vorhersagen, welche Texte einer Bearbeitung folgen.

**Vor dieser Lektion:** [e01 · Hello World](../../00-html_svg/01-html_basics/01-hello_world.md), [e06 · Formulare](../../00-html_svg/02-native_controls/01-forms.md).

## Seite lesen

`^` liest und abonniert; `=` liest ohne zu abonnieren. `datapath="settings"` macht `.caption` relativ zu `settings`. Der gleichnamige `_data.tytx` Companion initialisiert die Beispieldaten vor der ersten Anzeige.

```python
settings.textbox(lbl="Caption", value="^.caption", id="caption-field")
settings.p("=.caption", id="first-caption")
```

Die Überschrift verwendet absolut `^settings.caption`. `#settings.caption` verwendet den Kontext des Source-Knotens mit `nodeId="settings"`; `#FORM.name` verwendet den nächsten Formularkontext. `.name?role` liest ein Data- **Attribut**, kein DOM-Attribut.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und jede Logik werden im Browser ausgeführt; Python-Strings mit JavaScript werden nicht von Python ausgeführt.

## Versuchen Sie es und sagen Sie das Ergebnis voraus

1. Erwarten Sie zunächst "Pointers", Ada Lovelace und Mathematician.
2. Geben Sie "My caption" ein und **verlassen Sie das Feld**: die Überschrift und symbolische Referenz ändern sich, aber der `=` Absatz sagt immer noch "Pointers".
3. Ändern Sie die Rolle zu Writer und verlassen Sie das Feld: Die Rollenanzeige ändert sich; der Name der Person ändert sich nicht.

## Ändern Sie es und überprüfen Sie sich selbst

Ändern Sie nur den Absatz von `"=.caption"` zu `"^.caption"` und neu laden; bearbeiten Sie die Überschrift erneut.

**Antwort:** jetzt folgt es auch. Die einstellige Änderung fügt ein Abonnement hinzu, keinen weiteren Event-Handler. Ein `=` Argument eines Controllers ist anders: Es wird bei jeder Controller-Ausführung gelesen, ohne diese auszulösen.

## Das gleiche Beispiel über alle Phasen

Früher renderte e01 eine wörtliche Überschrift. Hier ist die Deklaration `pane.h1("^settings.caption")` plus initialisierte Data. Bei einer Bearbeitung ist kein verfasster Source-Lookup/`setValue` erforderlich: der Zeiger stellt diese Verbindung her. Der Anfangszustand und das Laufzeitverhalten sind jetzt getrennt.

## Erweitert: der gleiche Name aus verschiedenen Ursprüngen (0.2.0)

Der hinzugefügte Abschnitt hat ein `_anchor` im Data-Kontext `contexts`, dann ein Kind mit `.child`. Lesen Sie die drei Absätze: das lokale `.name` liest Inner; `#ANCHOR.name` liest Outer. `^.#parent.name` beginnt vom aufgelösten lokalen Data-Kontext `contexts.child`, bricht sein letztes Segment ab und liest Outer. `#parent` ist ein Data-Path-Segment, keine Source-Node-Suche. Ein bloßes führendes `^#parent.name` ist nicht die hier verwendete Deklaration.

Ändern Sie `contexts.name` in Outside in `01-pointers_data.tytx` und laden Sie neu. **Antwort:** die Anker- und Parent-Path-Absätze ändern sich; die lokale Lesart bleibt Inner. Ändern Sie jetzt `contexts.child.name`: nur der lokale Absatz ändert sich. Der `nodeId`, HTML `id`und Data-Kontext sind distinct identities.

## Grenzen und nächster Schritt

Eingaben hier verwenden `change`, nicht live keystrokes. Stellen Sie Data-Pfaden nicht das Source- `main` Präfix voran. Der advanced-Abschnitt unterscheidet `#ANCHOR` vom Data-Path-Segment `.#parent`; behandeln Sie `#parent` nicht als Source-Node-Identifier.

Fahren Sie fort mit [b02 · Variable datapath](02-variable_datapath.md). Das [data binding guide](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) erläutert den vollständigen contract.

**Sample data:** `01-pointers_data.tytx` liefert die initial Bag in Python und JavaScript. Interface defaults initialisieren UI state; bindings verwalten spätere Bearbeitungen.

</details>
