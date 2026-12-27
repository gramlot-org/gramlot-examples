# Eine SVG-Szene erstellen

**Probieren Sie es:** Finden Sie die wiederholten Häuser, Bäume und Blumen. Jede kleine Methode erhält eine Position; Schleifen verwenden diese Methoden erneut, um eine Szene zu erstellen.

Eine SVG-Szene, die aus kleineren Teilen zusammengesetzt ist. Sie erfahren, wie Gruppen und wiederverwendbare Seitenerstellungsmethoden eine größere Zeichnung übersichtlich halten.

**Verwendet:** Source und natives HTML/SVG. Keine Datenbindung.

<details>
<summary>Weitere Details</summary>

**Ziel:** Source-Erstellungsmethoden wiederverwenden, um eine Szene zu erstellen.

**Vor dieser Lektion:** [e03 · Listen](../01-html_basics/03-lists.md), [e08 · SVG-Formen](01-svg_shapes.md). 

## Lesen Sie die Seite

`house`, `tree` und `flower` füllen Sie eine Gruppe in derselben SVG. Eine Transformation verschiebt die ganze Gruppe, sodass ihre untergeordneten Koordinaten lokal bleiben.

```python
for x in (115, 330):
    self.house(drawing, x)
# Inside house:
group = drawing.g(transform=f"translate({x} 0)")
```

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt ihn auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und alle Logiken werden im Browser ausgeführt; Python-Strings mit JavaScript werden nicht von Python ausgeführt.

## Probieren Sie es und prognostizieren Sie das Ergebnis

1. Zählen Sie zwei Häuser, drei Bäume und drei Blumen.
2. Vergleichen Sie die zwei Häuser: Ihre untergeordneten Deklarationen sind geteilt; nur die Gruppentranslation unterscheidet sich.

## Ändern Sie es und überprüfen Sie sich selbst

Ändern Sie die Hauspositionen zu `(115, 330, 210)` und laden Sie neu.

**Antwort:** Drei Häuser werden erstellt. Das hinzugefügte kann sich mit bestehenden Elementen überlappen: Eine Schleife verwendet Deklarationen erneut, löst aber nicht automatisch das Layout. Probieren Sie eine größere viewBox oder bewusste Repositionierung.

## Grenzen und nächster Schritt

Dies sind gewöhnliche Page-Hilfsmethoden, die Source erstellen, keine Rezeptregistrierung oder Komponenten-API. Die Szene ist statisch.

Fortfahren mit [e10 · Karten mit Symbolen](../04-page_composition/01-cards_with_icons.md). Siehe auch [Autorenreferenz](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) erläutert den vollständigen Vertrag.

</details>
