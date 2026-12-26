# Projektattribute und HTML-Vorschau

**Probieren Sie das:** Bearbeiten Sie den gebundenen Wert und vergleichen Sie seinen Text, seine Attribute und die HTML-Vorschau. Die Vorschau ist isoliert und führt keine Skripte aus.

Ein Name erscheint in einer Begrüßung und einer QuickInfo mit unterschiedlicher Formatierung. Sie erfahren, wie Templates und Masken einen gebundenen Wert wiederverwenden, ohne Text zu kopieren. Der spätere **0.2.3** Abschnitt zeigt HTML in einem separaten isolierten Frame in der Vorschau.

**Verwendet:** Datenbindung, explizite Pointer-Templates und Text-Masken; isolierte Data `srcdoc` nur im späteren Teil (0.2.3).

<details>
<summary>Weitere Details</summary>

**Ziel:** Einen Data-Wert in Text und Attributen wiederverwenden und dann Text von einem isolierten HTML-Dokument unterscheiden.

**Vor dieser Lektion:** [b01 · Pointer](../../02-binding/01-paths_and_updates/01-pointers.md), [b06 · Stil und Sichtbarkeit](../../02-binding/03-presentation/01-style_and_visibility.md), [c04 · Inline-Ausdrücke](../01-logic/04-inline_expressions.md).

## Lesen Sie die Seite

Ein Template liest ein anderes Attribut seines eigenen Source-Knotens **nach Pointer-Auflösung**:

```python
pane.div("Hover to read the title", customer="^.name",
         title="^.name:Customer: {customer}")
pane.p("^.name", mask="Hello, {}")
```

`:` öffnet das Pointer-Template. `{customer}` liest das aktuelle Source-Attribut; `customer` bleibt ein normales projiziertes DOM-Attribut. Gewöhnlich `${customer}` ist wörtlicher Text. `mask` formatiert den projizierten Text; es aktiviert nicht HTML. Die beibehaltene Syntax verwendet `{}`; ältere Versionen verwendeten `%s`.

Der spätere Abschnitt verwendet `pane.iframe(srcdoc="^.html", ...)`. Von Data bereitgestelltes HTML wird `sandbox=""`: es ist ein isoliertes Dokument, bei dem Skripte/Formulare/Popups standardmäßig blockiert werden. Gewöhnlich `pane.p("^.html")` würde wörtliches Markup anzeigen.

## Probieren Sie es und prognostizieren Sie das Ergebnis

1. Anfänglich lautet die Begrüßung „Hallo, Ada“; fahren Sie mit der Maus über die Karte und erwarten Sie den Titel „Kunde: Ada“.
2. Geben Sie Grace ein: beide folgen demselben Data-Wert. Überprüfen Sie die Karte: sie hat beide formatiert `title` und aufgelöst `customer` Attribut.
3. Name löschen: die Begrüßung wird leer; der Titel behält sein verfasstes Präfix.
4. Ersetzen Sie Preview HTML mit `<h2>Preview two</h2><p>Only this frame changes.</p>`. Die Überschrift wird im Frame angezeigt; die äußere Seite bleibt unverändert. Überprüfen Sie das `sandbox` Attribut des iframe: es ist mit einem leeren Wert vorhanden.

## Ändern Sie es und überprüfen Sie sich selbst

Ändern Sie die Maske zu `Welcome, {}` und den Titel zu `^.name:Guest: {customer}`. Lassen Sie den Data-Pointer unverändert.

**Antwort:** eine Name-Bearbeitung aktualisiert immer noch beide Ziele mit unterschiedlicher Formatierung; kein zusätzlicher Provider oder gemeinsamer formatierter Data-Wert ist erforderlich.

Separates ungültiges Bearbeitungsexerzitium: benennen Sie nur den Template-Slot in `{missing}`um, dann laden Sie neu. Erwarten Sie einen fehlenden Source-Attributfehler. Stellen Sie ihn wieder her. Verwenden Sie `:=` für einen Ausdruck mit typisierten Slots; gewöhnlich `${...}` Text wird nicht interpoliert oder verbraucht.

## Das gleiche Beispiel über Phasen hinweg

e02 lehrte Literal-Text; b01 fügte einen Zeiger hinzu. Die Phase 0.2.0 fügt nun Präsentation um denselben Wert hinzu, ohne dass ein Controller Strings in mehrere Ausgaben kopiert. Der Abschnitt 0.2.3 ist explizit später: eine iframe-Vorschau ist kein Ersatz für sicheren Literal-Text, und die Sandbox impliziert keine Widget- oder Raw-HTML-Injection-API.

## Einschränkungen und nächster Schritt

Vorlagen beziehen sich auf visuelle Attribute, nicht auf Knotentext oder Datenelement-Deklarationen. Ein statischer Python-f-String wird einmal auf dem Host ausgeführt. Eine Maske interpretiert niemals HTML. Behalten Sie für diese Übung die Standard-Sandbox leer; fügen Sie keine Skriptberechtigungen hinzu. Ein literal erstelltes srcdoc hat einen anderen Vertrag. JavaScript-Gegenstücke verwenden hier zitierten Template-Text, nicht JS-Backtick-Interpolation.

Fortfahren mit [c17 · Datenaustausch](../../04-rpc/03-data_exchange.md). Der [Datenbindungs-Leitfaden](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-130) enthält den vollständigen Vertrag.

**Beispieldaten:** `03-attribute_projection_data.tytx` liefern den initialen Bag in Python und JavaScript. Oberflächenstandards initialisieren den UI-Status; Bindungen handhaben spätere Änderungen.

</details>
