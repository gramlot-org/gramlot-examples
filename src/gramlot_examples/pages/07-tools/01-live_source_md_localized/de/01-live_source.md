# Live-Source-Spielplatz

**Probieren Sie das** — Fügen Sie ein Listenelement hinzu, ändern Sie die Überschrift und entfernen Sie die Animation. Beobachten Sie, wie sich der Source-Baum und die gerenderte Seite zusammen ändern.

Ein Spielplatz zum Hinzufügen, Entfernen und Ändern von Teilen einer laufenden Seite, einschließlich einer kleinen SVG-Animation. Sie erfahren, wie sich Source-Änderungen auf den Bildschirm auswirken und wie ein Controller mit `_timing` eine Animation steuert, die mit seinem Bereich endet. Probieren Sie das nach **Events** und **Lifecycle**.

**Verwendet** — Live Source, Menüaktionen und einen zeitgesteuerten Controller mit gemeinsamer Browser-Logik. Keine Data-Bindung.

<details>
<summary>Weitere Details</summary>

**Ziel:** Trennen Sie Live-Source-Änderungen von Data-Reaktivität und lassen Sie einen Controller einen Timer besitzen.

**Vor dieser Lektion:** [e10 · Cards with icons](../00-html_svg/04-page_composition/01-cards_with_icons.md), [c07 · Events](../03-controllers/03-events/01-events.md). 

## Lesen Sie die Seite

In Python und JavaScript erhält jede Menüaktion ihren Zielknoten Source direkt. Zum Beispiel `items` identifiziert die Liste innerhalb dieser Instanz der Lektion. `this.builder.wrapSource(items).li(...)` fügt ein Kind hinzu. Die Bag der Liste, `items.value`unterstützt `popNode` und `clear`. Die anderen Aktionen aktualisieren die Überschrift mit `setValue`, ändern den Kreis mit `setAttr` und entfernen den Bewegungsbereich aus seiner übergeordneten Bag.

Der `animate` Controller und die SVG-Szene teilen einen übergeordneten Bereich. Der Controller findet `scene.ball` in der Source-Bag dieses Bereichs und aktualisiert seine `cx` alle 50 ms. Das Entfernen des Bereichs setzt den Controller und seinen Timer außer Kraft. Python und JavaScript teilen die gleiche Browser-Logik.

Python erstellt Source auf dem Server; sein JavaScript-Pendant erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und alle Logik werden im Browser ausgeführt; Python-Strings, die JavaScript enthalten, werden nicht von Python ausgeführt.

## Probieren Sie es und prognostizieren Sie das Ergebnis

1. Beginnen Sie mit zwei Listenelementen. Fügen Sie eines hinzu: Erwarten Sie drei. Letztes entfernen: Erwarten Sie zwei. Liste löschen: Erwarten Sie keine.
2. Überschrift ändern: sie wird zu „Source is alive!“. Ändern Sie die Ballfarbe während der Bewegung.
3. Animation entfernen: Der gesamte Bewegungsbereich verschwindet und sein Controller stoppt damit. Das erneute Laden stellt die ursprüngliche Liste und Animation wieder her.

## Ändern Sie es und überprüfen Sie sich selbst

Ändern `_timing` des `animate` Controllers von 0,05 auf 0,1 Sekunden.

**Antwort:** Updates treten etwa halb so häufig auf; die Position hängt immer noch von der verstrichenen Zeit ab, daher wird die Bewegung weniger flüssig, nicht halb so schnell. Das Entfernen des Bereichs stoppt immer noch den Timer, ohne dass Bereinigungscode erforderlich ist.

## Dasselbe Beispiel über alle Phasen

In **0.2.0**, [b07 · Bound SVG](../02-binding/03-presentation/02-bound_svg.md) folgt die Geometrie den Data (`r="^.radius"`), während c02 deklaratives Timing für einen Controller bereitstellt. Diese Lektion nutzt bereits `_timing` für die wiederholte Aufgabe: Der Provider besitzt den Timer und dessen Bereinigung, sodass die Seite keinen Timer, Setup- oder Cleanup-Code hat. Die Animation schreibt weiterhin Source-Attribute; es ist keine Bindung.

## Grenzen und nächster Schritt

Diese erweiterte Brücke verwendet einen `_timing` Controller und Inline-Aktionen, daher ist es keine reine ausführbare Momentaufnahme von 0.1.x, und die Inline-Aktionen benötigen das permissive CSP-Profil. Es sind keine Data-Persistierung oder Serversynchronisierung vorhanden.

Fortfahren mit [b01 · Pointer](../02-binding/01-paths_and_updates/01-pointers.md). Siehe auch [Anleitung zur Datenbindung](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) erläutert den vollständigen Vertrag.

</details>
