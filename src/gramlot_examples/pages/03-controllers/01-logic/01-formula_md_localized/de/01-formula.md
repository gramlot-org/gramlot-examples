# Berechnen Sie einen Wert mit dataFormula

**Probieren Sie es aus:** Ändern Sie Preis oder Menge und beobachten Sie die berechneten Ergebnisse. Das Ändern von nur MwSt. führt nicht zu einer Neuberechnung von Brutto: sein = Zeiger wird beim nächsten Gesamtwechsel gelesen.

Eine Formel berechnet ein Ergebnis aus den Feldern. Sie erfahren, welche Eingaben eine Berechnung auslösen und welche beim Ausführen schreibgeschützt sind: `^` folgt Änderungen, während `=` liefert den aktuellen Wert.

**Verwendet:** Datenbindung und Formeln.

<details>
<summary>Weitere Details</summary>

**Ziel:** Trennen Sie Berechnungsabhängigkeiten von bei der Ausführung schreibgeschützten Werten.

**Vor dieser Lektion:** [b01 · Zeiger](../../02-binding/01-paths_and_updates/01-pointers.md), [b03 · Setter und Standardwerte](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b04 · Native Bearbeitung](../../02-binding/02-editing/01-native_editing.md).

## Lesen Sie die Seite

Der erste `dataFormula` berechnet Preis × Menge in `.total`; Brutto hängt vom Gesamtwert ab, aber nur **liest** MwSt. Die Formel für die Größe verwendet `_if`/`_else`. `_init=True` wird ausgewertet, nachdem anfängliche Daten und Standardwerte installiert sind.

```python
pane.dataFormula(".total", "price * quantity", price="^.price", quantity="^.quantity", _init=True)
```

Eine Formel gibt ihr Ergebnis zurück; der Anbieter schreibt es. Der JavaScript-Ausdruck wird im Browser ausgeführt, auch innerhalb einer Python-Zeichenkette. Der Ergebnispfad ist einfach, nicht `^.total`.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und jede Logik werden im Browser ausgeführt; Python-Zeichenketten mit JavaScript werden nicht von Python ausgeführt.

## Probieren Sie es und prognostizieren Sie das Ergebnis

1. Anfangs gibt Preis 12,5 × Menge 4 Gesamtwert 50, Brutto 60 und „kleine Bestellung“.
2. Ändern Sie MwSt. von 0,2 auf 0,1: Brutto bleibt 60.
3. Ändern Sie die Menge auf 8: Der Gesamtwert wird 100 und Brutto 110; Die Größe bleibt „kleine Bestellung“, da die Bedingung **größer als** 100.

## Ändern Sie es und überprüfen Sie selbst

Ändern `vat="=.vat"` zu `vat="^.vat"`, laden Sie neu und ändern Sie nur MwSt. auf 0,1.

**Antwort:** Brutto wird nun sofort 55. MwSt. wurde ein Auslöser. Der Formelkörper ist unverändert; eine Deklaration ändert die Abhängigkeitsverfolgung.

## Das gleiche Beispiel über alle Phasen

Früher berechnete e05 Gesamtwerte einmal beim Erstellen von Source. In 0.2.0, `dataFormula` deklariert, was neu berechnet werden soll und welche Pfade es auslösen. Im Vergleich zu einem Controller, der explizit aufruft `this.SET('.total', price * quantity)`, gibt der Formelkörper nur zurück `price * quantity`; die Zieldeklaration besitzt den Schreibzugriff. Dies sind zwei Formen innerhalb der gleichen Version, keine erdachte spätere Version.

## Einschränkungen und nächste Schritte

Eine Formel ist für einen abgeleiteten Wert; verwenden Sie einen Controller für Effekte. MwSt. hier ist ein Bruch (0,2), während c09 später einen Prozentsatz (22) verwendet; kopieren Sie die Zahl nicht unverändert.

Fahren Sie fort mit [c02 · Controller](02-controller.md). Siehe auch [Datenbindungsleitfaden](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) erklärt den vollständigen Vertrag.

**Beispieldaten:** `01-formula_data.tytx` stellt die initiale Bag in Python und JavaScript bereit. Schnittstellenstandards initialisieren den UI-Status; Bindings behandeln spätere Bearbeitungen.

</details>
