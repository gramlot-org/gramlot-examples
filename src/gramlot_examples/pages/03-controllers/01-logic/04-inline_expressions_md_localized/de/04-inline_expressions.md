# Verwenden Sie kurze Inline-Ausdrücke

**Probieren Sie das:** Bearbeiten Sie den Namen und die Punktzahl. Kurze Ausdrücke aktualisieren die Begrüßung und die Erfolgs-/Fehlermeldung direkt aus den anderen Attributen ihres Knotens.

Kleine Ausdrücke berechnen, was ein Element direkt aus seinen Eingaben anzeigt. Sie erfahren, wie Sie ein lokales Ergebnis formatieren, ohne ein weiteres berechnetes Data-Feld hinzuzufügen.

**Verwendet:** Data Binding und Inline-Ausdrücke.

<details>
<summary>Mehr Details</summary>

**Ziel:** Berechnen Sie einen lokalen Anzeigewert, ohne ein weiteres abgeleitetes Data-Feld zu speichern.

**Vor dieser Lektion:** [c01 · Formel](01-formula.md), [c03 · Benannte Logik](03-named_logic.md).

## Lesen Sie die Seite

`==` startet einen Browser-Ausdruck. Seine Namen stammen aus anderen Attributen auf demselben Source-Knoten: `first="^.first"`, `last="^.last"`oder `score="^.score"`.

```python
result.h2("==first + ' ' + last", first="^.first", last="^.last", id="full-name")
```

Das Urteil verwendet score für Text, Klasse und Titel; die SVG-Leiste verwendet score × 3 für die Breite. Die `action` des Buttons setzt `.started` nach `disabled` wird zu false.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindings, Aktionen und jegliche Logik werden im Browser ausgeführt; Python-Zeichenketten mit JavaScript werden nicht von Python ausgeführt.

## Probieren Sie es und prognostizieren Sie das Ergebnis

1. Erwartet werden Ada Lovelace, Punktzahl 40, „Noch nicht“, Leistenbreite 120 und Start deaktiviert.
2. Verschieben Sie die Punktzahl auf 60: Das Urteil wird zu „Bestanden“ und die Breite wird zu 180.
3. Akzeptieren Sie die Regeln und starten Sie dann: Der Text „Gestartet“ wird angezeigt.

## Ändern Sie es und überprüfen Sie sich selbst

Prognostizieren Sie das Ergebnis bei genau Punktzahl 50, dann probieren Sie es.

**Antwort:** Bestanden und Breite 150, da die Bedingung `>= 50`verwendet. Wenn Sie es zu `> 50` ändern, wird diese Grenze geändert, nicht der Binding-Mechanismus.

## Das gleiche Beispiel über alle Phasen hinweg

Vergleichen Sie für einen Wert, der nur von einer Anzeige verwendet wird, eine `.full_name` dataFormula plus eine `^.full_name` Überschrift mit der `==` Überschrift oben: Sie entfernt das zusätzliche Ziel und den Provider. Beide sind 0.2.0-Wahlmöglichkeiten. Behalten Sie eine benannte/gemeinsam genutzte Formel bei, wenn das Ergebnis anderswo benötigt wird; weniger Zeilen sind nicht das einzige Kriterium.

## Grenzen und nächster Schritt

Inline-Ausdrücke/Skripte erfordern das zulässige CSP-Profil und sind kein Code, der aus Data geladen wird. Unterrichten Sie nicht veraltete SET-Makros. Ein Ausdruck kann ein anderes `==` Attribut nicht als berechnete Abhängigkeit verwenden; verwenden Sie eine Data-Formel, wenn mehrere Knoten ein Ergebnis benötigen.

Vergleichen Sie für Attribut-Templates [c16 · Attribut-Projektion](../03-events/03-attribute_projection.md): Der Slot `{name}` nach dem `:` eines Zeigers liest ein erklärtes Schwester-Attribut, und gewöhnlicher `${name}` Text bleibt buchstäblich. Keiner erlaubt Ketten von `==` Attributen.

Fahren Sie fort mit [c05 · Knotenmethoden](05-node_methods.md). Siehe auch [Anleitung zur Datenbindung](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) erläutert den vollständigen Vertrag.

**Beispieldaten:** `04-inline_expressions_data.tytx` liefern den anfänglichen Bag in Python und JavaScript. Schnittstellenstandards initialisieren den UI-Zustand; Bindungen handhaben spätere Bearbeitungen.

</details>
