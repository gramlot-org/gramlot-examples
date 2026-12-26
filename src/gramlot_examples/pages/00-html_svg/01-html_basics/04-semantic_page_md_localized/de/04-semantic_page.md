# Semantische Seite

**Probieren Sie das:** Verwenden Sie Story und Notes, um zwischen Abschnitten zu navigieren. Vergleichen Sie Header, Navigation, Hauptinhalt und Footer mit der Struktur in der Quelle.

Eine Seite mit Header, Navigation, Hauptinhalt und Footer. Sie erfahren, wie HTML jedem Teil eine Rolle gibt und wie Links zu Abschnitten innerhalb der Seite führen.

**Verwendet:** Source und natives HTML/SVG. Keine Datenbindung.

<details>
<summary>Weitere Details</summary>

**Ziel:** Erstellen Sie semantische Regionen und verbinden Sie die Navigation mit deren IDs.

**Vor dieser Lektion:** [e02 · Text und Links](02-text_and_links.md), [e03 · Listen](03-lists.md). 

## Lesen Sie die Seite

Die Source erklärt `header`, `nav`, ein Hauptlandmark, ein `article`, ein `aside` und `footer`. `aria_label` benennt die Navigation. Die Story- und Notes-Links zielen auf `id="story"` und `id="notes"`.

```python
nav.a("Story", href="#story")
article = main_content.article(id="story", class_="stack")
```

Hier `main_content` ist eine Elementvariable, verschieden von der Page-Methode `main(root)`.

Python baut Source auf dem Server; sein JavaScript-Pendant baut es auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und jede Logik werden im Browser ausgeführt; Python-Strings mit JavaScript werden nicht von Python ausgeführt.

## Probieren Sie es und prognostizieren Sie das Ergebnis

1. Aktivieren Sie Notes, dann Story. Jeder Link zielt auf seinen Abschnitt in der Vorschau.
2. Überprüfen Sie die Source: visuelle Karten und semantische Landmarks sind Deklarationen, keine separate HTML-Vorlage.

## Ändern Sie es und überprüfen Sie sich selbst

Fügen Sie hinzu `main_content.article(id="references").h2("References")` und einen Navigationslink mit `href="#references"`.

**Antwort:** ein drittes Ziel erscheint; der Browser verarbeitet den Sprung. Das Hinzufügen eines Links allein würde keinen Artikel erstellen.

## Grenzen und nächster Schritt

Landmark-Markup beweist nicht von selbst die Zugänglichkeit einer gesamten Anwendung. Diese Lektion hat keinen Client-Router oder keine Datenbank.

Fortfahren mit [e05 · Tabellen](05-tables.md). Siehe auch [Authoring-Referenz](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) erklärt den vollständigen Vertrag.

</details>
