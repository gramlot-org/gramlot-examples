# Standardwerte und Setter

**Probieren Sie es aus:** Vergleichen Sie die initialisierten Werte unten. Standardwerte füllen fehlende Werte; dataSetter schreibt explizit und wird dann aus Source entfernt. Diese Lektion demonstriert diesen Unterschied absichtlich.

Felder beginnen mit Werten, die von Settern und Standardwerten bereitgestellt werden. Sie lernen, wann diese Werte angewendet werden und warum sich eine vorhandene Null von einem fehlenden Wert unterscheidet.

**Verwendet:** Source, Data, Zeiger und native Bindung. Keine Endpoint-Aufrufe.

<details>
<summary>Weitere Details</summary>

**Ziel:** Vorhersage der Initialisierungsreihenfolge und Unterscheidung eines fehlenden Werts von Null.

**Vor dieser Lektion:** [b01 · Zeiger](01-pointers.md).

## Seite lesen

Setter werden vor dem ersten Rendern ausgeführt, übergeordnete vor untergeordneten in Source-Reihenfolge. Der spätere `.customer` Setter gewinnt, daher ist die erste Anzeige Grace Hopper. Das verschachtelte Versandwörterbuch liefert London.

```python
form.numberTextBox(lbl="Quantity (default 1)", value="^.quantity", default=1, id="quantity")
form.textbox(lbl="Note (default_value wins over default)", value="^.note", default_value="No note", default="Never used", id="note")
```

`default_value` gewinnt über `default`; Standardwerte füllen null/fehlende Pfade, nicht `0`, `False` oder `""`. `attr_currency="EUR"` setzt Metadaten auf den Price Data-Knoten; `^.price?currency` liest sie.

Python erstellt Source auf dem Server; sein JavaScript-Pendant erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und jede Logik werden im Browser ausgeführt; Python-Strings, die JavaScript enthalten, werden von Python nicht ausgeführt.

## Versuchen Sie es und sagen Sie das Ergebnis voraus

1. Bevor Sie bearbeiten, sagen Sie voraus: Customer = Grace Hopper, Quantity = 1, Note = No note, Price = 12.5, Currency = EUR und City = London.
2. Finden Sie den späteren Setter unterhalb des Formulars: die visuelle Position verzögert die Initialisierung nicht.

## Ändern Sie es und überprüfen Sie sich selbst

Entfernen Sie nur den späteren `.customer` Setter und fügen Sie hinzu `pane.dataSetter(".quantity", 0)`.

**Antwort:** Nach dem Neuladen ist Customer Ada Lovelace und Quantity ist 0. Der frühere Customer Setter gewinnt jetzt; der Quantity Standardwert kann eine echte Null nicht überschreiben.

## Grenzen und nächster Schritt

Dies sind Build-Zeit-Standardwerte, keine Record/New-Record-Standardwerte oder automatisches Ausfüllen, wenn ein Benutzer ein Steuerelement löscht. Zielpfade sind bloße Data-Pfade, nicht `^` Zeiger oder `?attr` Ziele.

Fahren Sie fort mit [b04 · Native Bearbeitung](../02-editing/01-native_editing.md). Das [Datenbindungsleitfaden](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-045) erläutert den vollständigen Vertrag.

</details>
