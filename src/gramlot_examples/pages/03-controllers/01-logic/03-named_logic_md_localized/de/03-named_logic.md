# Verhalten in einer Logic-Klasse organisieren

**Probieren Sie es aus:** Ändern Sie den Preis und vergleichen Sie das Rabattergebnis und den Änderungszähler. Die Seite deklariert die Felder; zwei benannte Logic-Methoden stellen das Verhalten bereit.

Öffnen **Code → Logic** um zu sehen, wie die Seite die zwei Methoden auf dem `logic` Proxy registriert. Die Preisformel und der Änderungszähler verwenden dasselbe Preisbinding.

<details>
<summary>Weitere Details</summary>

**Ziel:** Browseverhalten durch Benennung einer Logic-Methode wiederverwenden.

**Vor dieser Lektion:** [c01 · Formel](01-formula.md), [c02 · Controller](02-controller.md).

## Lesen Sie die Seite

Die Python-Seite deklariert `func="finalPrice"`; `03-named_logic_aux.js` registriert die Browsermethoden auf dem `logic` Proxy für alle drei Sprachen. Eine Formelmethode nimmt aufgelöste Parameter und gibt einen Wert zurück. Eine Controller-Methode empfängt `(node, kwargs)` und schreibt Data mit `node.SET`.

```python
pane.dataFormula(".final", func="finalPrice", price="^.price", threshold=100, _init=True)
```

`finalPrice` wendet 10 % Rabatt ab/über dem Schwellenwert an. Der Zähler hält `this.changes` auf dem Browser-Proxy und veröffentlicht die Anzahl und den Grund über `node.SET`.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindings, Aktionen und jede Logic führen im Browser aus; Python-Strings mit JavaScript werden nicht von Python ausgeführt. Lesen Sie die Registerkarte **logic.js** der Galerie (die Logic-Klasse aus `03-named_logic.js`) neben der Python-Quelle.

## Probieren Sie es und prognostizieren Sie das Ergebnis

1. Anfangspreis 80 ergibt final 80; der Change-Controller hat eine Bearbeitung noch nicht gezählt.
2. Ersetzen Sie Price durch 120: final wird 108. Die Änderungsanzahl erhöht sich bei jeder emittierten Eingabebearbeitung; `_reason` erklärt den Auslöser.

## Ändern Sie es und überprüfen Sie sich selbst

Fügen Sie eine zweite Formel mit `func="finalPrice"`, einen weiteren Ergebnispfad `.other_final`und `threshold=200`hinzu; fügen Sie einen an `.other_final`.

**Antwort:** bei Preis 120 gibt die ursprüngliche Formel 108 und die zweite gibt 120. Die gleiche Methode wird wiederverwendet; nur die Deklarationen und der Schwellenwert unterscheiden sich.

## Ressourcenübung

Erstellen Sie `03-named_logic.css` neben der Seite und fügen Sie `#final { font-weight: bold; }`hinzu. Laden Sie neu und überprüfen Sie die Stylesheet-Anfrage. Der Endpreis erscheint fett, weil der Server das passende Companion-Stylesheet lädt. Entfernen Sie den vorübergehenden Stil nach der Übung.

## Grenzen und nächster Schritt

Benannte Logic funktioniert ohne Inline-Kompilierung zur Laufzeit. Eine Root- `func` Methode wird keine benannte `connect_on` Gruppe: Punktierte Ereignisnamen benötigen eine Ressourcengruppe, die in der gemeinsamen FileServer-Galerie nicht verfügbar ist. Nur auf dem Server vorhandene Importe können nicht in ein Modul platziert werden, das der Browser für Logic importiert.

Fortfahren mit [c04 · Inline-Ausdrücke](04-inline_expressions.md). Der [Data-Binding-Leitfaden](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-060) erklärt den vollständigen Vertrag.

**Beispieldaten:** `03-named_logic_data.tytx` stellt den initialen Bag in Python und JavaScript bereit. Interface-Standards initialisieren den UI-Zustand; Bindings verarbeiten spätere Bearbeitungen.

</details>
