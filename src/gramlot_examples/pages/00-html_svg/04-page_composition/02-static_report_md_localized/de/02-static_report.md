# Statischer Bericht

**Probieren Sie das:** Lesen Sie den Bericht von der Zusammenfassung bis zu den Details. Verfolgen Sie, wie Zeilen und Summen zu Tabellen und Diagrammen werden; dies sind feste Beispielergebnisse, kein Live-Service.

Ein Bericht mit einer Zusammenfassung, einem Diagramm und einer Tabelle, alle aus den gleichen Daten erstellt. Sie erfahren, wie Sie diese Werte wiederverwenden, um konsistente Ansichten zu erstellen.

**Verwendung:** Source und natives HTML/SVG. Keine Data Binding.

<details>
<summary>Mehr Details</summary>

**Ziel:** Halten Sie eine Zusammenfassung, ein Diagramm und eine Tabelle mit einem Datensatz konsistent.

**Vor dieser Lektion:** [e05 · Tabellen](../01-html_basics/05-tables.md), [e08 · SVG-Formen](../03-svg/01-svg_shapes.md), [e09 · SVG-Komposition](../03-svg/02-svg_composition.md). 

## Lesen Sie die Seite

`REGIONS` bestimmt die Zusammenfassung, SVG-Balken, Legende und Tabelle. Anfangs North = 12, South = 9 und West = 15, insgesamt 36. Jede Balkenbreite ist `value * 23`; die Position des Labels nutzt auch diesen Wert. Der SVG-Titel ist separater Literaltext.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindings, Aktionen und jede Logic werden im Browser ausgeführt; Python-Strings, die JavaScript enthalten, werden nicht von Python ausgeführt.

## Probieren Sie es und sagen Sie das Ergebnis voraus

1. Überprüfen Sie die Summe 36 und die Regionenanzahl 3.
2. Vergleichen Sie den längsten Balken mit der Tabelle: West hat 15, also ist sein Balken 345 viewBox-Einheiten breit.

## Ändern Sie es und überprüfen Sie sich selbst

Ändern Sie North von 12 auf 14. Aktualisieren Sie den Literal-SVG-Titel von „North 12“ auf „North 14“, dann aktualisieren Sie.

**Antwort:** Summe 38, immer noch drei Regionen, und North-Balkenbreite 322. Die sichtbare Tabelle/Diagramm berechnet sich aus dem Tupel neu; die zugängliche Beschreibung brauchte eine explizite Bearbeitung, da sie Literaltext ist.

## Grenzen und nächster Schritt

Dies ist ein statischer Bericht. Bezeichnen Sie ihn nicht als Live-Data-Service und lassen Sie die zugängliche Beschreibung nicht veraltet, wenn Sie seinen Datensatz ändern.

Fortfahren mit [e12 · Vollständige Seite](03-complete_page.md). Siehe auch [Autorenreferenz](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) erläutert den vollständigen Vertrag.

</details>
