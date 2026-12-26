# Tabellen mit Überschriften und Summen

**Probieren Sie es aus:** Überprüfen Sie eine Zeilensumme und die Gesamtsummen. Fügen Sie in Ihrer eigenen Kopie eine Region zu ROWS hinzu: Die Schleife und Berechnungen beziehen sie automatisch ein.

Eine Tabelle mit Überschriften, Zeilen und einer Gesamtsumme. Sie erfahren, wie Sie einen kleinen Datensatz in eine lesbare Tabelle umwandeln, ohne die Zeilendeklarationen zu wiederholen.

**Verwendung:** Source und natives HTML/SVG. Keine Datenbindung.

<details>
<summary>Weitere Details</summary>

**Ziel:** Zeilen und Summen aus einem festen Datensatz ableiten.

**Vor dieser Lektion:** [e03 · Listen](03-lists.md). 

## Lesen Sie die Seite

`ROWS` enthält North (12, 8), South (9, 11) und West (15, 6). `thead`, `tbody` und `tfoot` geben die Tabellenstruktur an; `scope` identifiziert Zeilen-/Spaltenüberschriften. Python berechnet `q1 + q2` vor dem Schreiben jeder Zelle.

```python
for value in (q1, q2, q1 + q2):
    row.td(str(value))
```

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und alle Logik werden im Browser ausgeführt; Python-Zeichenketten mit JavaScript werden von Python nicht ausgeführt.

## Probieren Sie es aus und prognostizieren Sie das Ergebnis

1. Überprüfen Sie die Zeilensummen: 20, 20 und 21.
2. Überprüfen Sie die Fußzeile: Q1 = 36, Q2 = 25, Gesamtsumme = 61. Erklären Sie, warum beide Summen die gleichen Tupel verwenden.

## Ändern Sie es und überprüfen Sie sich selbst

Hinzufügen `("East", 2, 3)` zu `ROWS` und neu laden.

**Antwort:** die neuen Zeilensummen 5; die Fußzeile wird 38, 28 und 66. Keine zellenspezifische Arithmetik muss bearbeitet werden, da die Schleife und Summen den vergrößerten Datensatz lesen.

## Das gleiche Beispiel über Stufen

In der späteren Lektion 0.2.0 c01 wird die gleiche Idee einer berechneten Summe zu `dataFormula`: Eingaben ändern Daten und das Framework plant Neuberechnungen. Die alte statische Berechnung bleibt für einen festen Bericht gültig.

## Grenzen und nächster Schritt

Die Summen sind in der erstellten Source festgelegt. Das Bearbeiten einer Konstante erfordert einen Rebuild/Reload; es etabliert keine Live-Formeln.

Fahren Sie fort mit [e06 · Formulare](../02-native_controls/01-forms.md). Siehe auch [Authoring-Referenz](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) erklärt den vollständigen Vertrag.

</details>
