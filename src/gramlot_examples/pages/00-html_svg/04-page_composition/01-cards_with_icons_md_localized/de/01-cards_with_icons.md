# Karten mit Symbolen

**Probieren Sie das** — Entfernen Sie die mittlere Karte mit ×. Überprüfen Sie, dass die erste und letzte Karte ihre Titel und Symbole behalten.

Drei Karten, jeweils mit einem SVG-Symbol. Sie erfahren, wie Sie Text und Zeichnungen kombinieren. Die ×-Schaltflächen führen einen späteren Schritt ein: Das Entfernen einer Karte aus Source entfernt sie auch vom Bildschirm. Kehren Sie nach der Schaltfläche zurück **Ereignisse**.

**Verwendet** — Source, HTML, SVG und einen Browser-Klick-Handler.

<details>
<summary>Weitere Details</summary>

**Ziel:** Entfernen Sie einen Source-Branch und lassen Sie Gramlot das entsprechende DOM entfernen.

**Vor dieser Lektion:** [e09 · SVG-Komposition](../03-svg/02-svg_composition.md), [c07 · Ereignisse](../../03-controllers/03-events/01-events.md). 

## Lesen Sie die Seite

Jede ×-Schaltfläche ist ein direktes Kind ihrer Karte. Im Klick-Handler, `this.parentNode` ist der Source-Knoten der Karte. Rufen Sie auf `card.parentBag.popNode(card.label)` entfernt diese Karte und ihr SVG, wo immer die Gruppe bereitgestellt wird.

Die Bezeichnungen `structure`, `drawing` und `reading` identifizieren Geschwister in derselben Source Bag. A `nodeId` identifiziert einen Source-Knoten über die Seite hinweg. HTML `id` identifiziert ein DOM-Element.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindings, Aktionen und jede Logik werden im Browser ausgeführt; Python-Strings mit JavaScript werden nicht von Python ausgeführt.

## Versuchen Sie es und sagen Sie das Ergebnis voraus

1. Klicken Sie × auf Zeichnung. Genau diese Karte verschwindet und die beiden anderen bleiben.
2. Entfernen Sie die anderen, laden Sie dann neu: Alle drei kehren zurück, da der Host die ursprüngliche Source erneut erstellt.

## Ändern Sie es und überprüfen Sie sich selbst

Fügen Sie ein viertes Tupel hinzu `CARDS` und einen entsprechenden Branch in `icon`. Geben Sie dem Tupel ein neues Source-Label, laden Sie dann neu und entfernen Sie es.

**Antwort:** vier Karten erscheinen und die Entfernung zielt immer noch auf ein Label. Das Wiederverwenden eines anderen Kartenlabels würde ihm keine unabhängige stabile Identität geben.

## Das gleiche Beispiel über Phasen hinweg

In der späteren Binding-Phase wrappen b08 und c08 verwandte Source-Operationen in benannte Logic und kombinieren sie mit Data. Bei Werten, die nur Geometrie/Text ändern, ersetzt b07 wiederholte Source-Schreibvorgänge durch Zeiger; das Entfernen von Struktur verwendet immer noch Source-Operationen.

## Grenzen und nächster Schritt

Änderungen sind lokal und nicht persistent oder mit einem Server synchronisiert. Die Karten sind nur Source-basiert; die Schaltflächendeklaration ist eine spätere Inline-Behavior-Ebene. Die installierte begleitende Logic ist hier leer.

Weiter mit [e11 · Statischer Bericht](02-static_report.md). Siehe auch [Authoring-Referenz](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) erklärt den vollständigen Vertrag.

</details>
