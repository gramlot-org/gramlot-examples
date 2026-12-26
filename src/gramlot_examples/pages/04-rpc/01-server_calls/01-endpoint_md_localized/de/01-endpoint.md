# Einen Server-Endpunkt definieren und aufrufen

**Probieren Sie es:** Die Seite sendet Preis und Steuersatz einmalig beim Start. Der Server gibt den Bruttobetrag zurück, der unten durch eine Data-Bindung angezeigt wird.

Ein Endpunkt empfängt Parameter und gibt einen Wert zurück, der auf der Seite angezeigt wird. So erfahren Sie wie `dataRpc` legt das Ergebnis in Data ab, ohne dass Sie selbst Request- und Response-Verarbeitung schreiben müssen.

**Verwendet:** Data-Bindung und `dataRpc`. Der Host führt den Endpunkt aus: Python, Node/Bun oder den eigenständigen Worker.

<details>
<summary>Weitere Details</summary>

**Ziel:** Verfolgen Sie einen deklarativen Endpunkt-Aufruf von Parametern bis Data.

**Vor dieser Lektion:** [c01 · Formel](../../03-controllers/01-logic/01-formula.md), [c08 · End-to-End-Geschichte](../../03-controllers/04-complete_examples/01-end_to_end.md).

## Lesen Sie die Seite

Ein Endpunkt berechnet einen **Wert**, nicht Source. Python markiert `with_vat` mit `@endpoint`; JavaScript ruft auf `Page.registerEndpoint('with_vat')`. `dataRpc` liefert den Aufruf und die Ergebnisplatzierung.

```python
pane.dataRpc("with_vat", result_path=".gross", price="=.price", rate="=.rate", _init=True)
```

`=` liest Werte für den ursprünglichen Aufruf, ohne sie zu Auslösern zu machen. `_init` wird ausgeführt, nachdem Initial Data und Defaults installiert sind. Python empfängt Schlüsselwortargumente und deklariert `**kwargs` für zusätzliche erstellte Argumente; JS empfängt ein Objekt. Jeder Server-Aufruf erstellt eine neue Page, daher sind ihre Felder kein Session-Speicher.

Beide runden den Gesamtwert halb auf zum Cent mit `floor(x + 0.5) / 100`. Pythons `round` rundet halb zu gerader Zahl und `Math.round` rundet halb auf, also für Preis 0,5 und Satz 1 gibt Python `round` 0,5 und `Math.round` gibt 0,51.

Python erstellt Source auf dem Server; sein JavaScript-Pendant erstellt es auf Node/Bun oder in einem eigenständigen Worker. Endpunkt-/Fragment-Methoden werden dort auch ausgeführt; Bindungen und jegliche Logic werden im Browser ausgeführt. Ein Worker ist kein privater Server.

## Probieren Sie es und prognostizieren Sie das Ergebnis

1. Erwartet werden Preis 12,5, Steuersatz 22 und nach der Antwort Summe 15,25.
2. In einer HTTP-Umgebung filtern Sie Netzwerk-Anfragen nach RPC-Enveloppen mit `name: "with_vat"`; bootstrap/main ist ein separater Aufruf. Eigenständig nutzt dies Worker-Nachrichten, nicht HTTP.

## Ändern Sie es und überprüfen Sie selbst

Ändern Sie `invoice.price` auf 20 in `01-endpoint_data.tytx` und laden Sie neu.

**Antwort:** Summe 24,4, aus `floor(20 * 122 + 0.5) / 100`. `result_path` leitet den Wert in Data; die bestehende `^.gross` Anzeige folgt dann ohne separaten Response-zu-DOM-Handler.

## Das gleiche Beispiel über Phasen hinweg

Besuchen Sie erneut c01s berechneten Bruttowert. Dort besitzt der Browser die Formel; hier besitzt die Page den Endpunkt und `dataRpc` deklariert Transport-/Ergebnis-Verarbeitung. Dies fügt eine Server-Grenze hinzu, daher ist es keine Aussage über weniger Gesamtzeilen als eine lokale Formel. Die Vereinfachung besteht darin, Request-Envelope- und Result-Routing-Code aus der Anwendung zu entfernen.

## Grenzen und nächster Schritt

Diese Lektion sendet einen einzelnen initialen Aufruf; sie hat keine Live-Preiskontrolle oder Persistenz. Die Mehrwertsteuer ist ein Prozentsatz, anders als die Bruchrate von c01. Leiten Sie keine Anmeldungs- oder Datenbankintegration von einem Endpunkt ab.

Fahren Sie fort mit [c10 · Call on change](02-call_on_change.md). Siehe auch [server calls guide](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) erläutert den vollständigen Vertrag.

**Beispieldaten:** `01-endpoint_data.tytx` liefern die initiale Bag in Python und JavaScript. Schnittstellenstandards initialisieren den UI-Status; Bindings verarbeiten spätere Bearbeitungen.

</details>
