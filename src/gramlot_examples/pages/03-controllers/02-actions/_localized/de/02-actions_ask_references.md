# Aktionen bestätigen und gezielt ausführen

Gib unter **Empfänger** einen Namen ein, aktiviere **Vor der Ausführung nachfragen** und wähle **Bedingter Controller**. Der Name erscheint im Titel und in der Frage. Bestätige, um die Begrüßung anzuzeigen. Beim Abbrechen bleibt das bisherige Ergebnis erhalten.

Du kannst dieselbe Begrüßung sofort, nach einer Bestätigung oder nach der Eingabe eines Namens auslösen. Schalte **Vor der Ausführung nachfragen** aus und wieder ein. Beobachte, wann die Frage erscheint. Übergib anschließend einen Absatz als Source-Referenz an einen Controller und lies sein DOM-Element aus.

Das Beispiel erweitert die frühere Lektion zu Schaltflächen um die Funktionen aus Version 0.2.18. Es verwendet Source, Data, Schaltflächen, Inline-Aktionen, benannte Controller, die integrierte Abfrage und lokale Referenzen. Es benötigt weder Endpunkte noch Referenzen über Frame-Grenzen hinweg.

**Probiere es aus.** Wähle **Nach einem Namen fragen**, gib Grace ein und bestätige. Das Ergebnis lautet `Hello Grace`. Wenn du abbrichst, bleibt das bisherige Ergebnis erhalten. Deaktiviere das Kontrollkästchen. Beide bedingten Schaltflächen führen ihre Aktion sofort aus. Aktiviere es wieder, damit sie auf eine Bestätigung warten. **Bedingte Felder** verwendet dieselbe Einstellung für einen Dialog mit einem Eingabefeld.

<details>
<summary>Weitere Details</summary>

`action` ist ein kurzer JavaScript-Ausdruck auf der Schaltfläche. `ask` gehört zur Aktion und `_ask` zum darin verschachtelten Controller. Die Zeichenkettenvarianten verwenden `_ask_if`. Bei der Wörterbuchvariante überspringt `_if` den Dialog, wenn die Bedingung falsch ist. Diese Inline-Bedingungen und Aktionen benötigen die großzügigen CSP-Einstellungen der Galerie. Für wiederverwendbares Verhalten sind benannte Controller-Methoden üblich.

Die ältere Option `askIf` steuert das Überspringen nicht. Bei `askIf="false"` allein erscheint die Frage weiterhin. Die entsprechende Schaltfläche zeigt diesen Unterschied. Die Kombination mit Modifikatortasten über `askOn` und `skipOn` wird nicht unterstützt. Verwende `_ask_if` oder im Wörterbuch `_if`, wenn die Aktion bei falscher Bedingung ohne Rückfrage ausgeführt werden soll.

Beide Schaltflächen übergeben `target=target`. Jeder Controller erhält den aktiven Source-Knoten. Der erste ändert den Absatz über Source. Der zweite ruft mit `gramlot.dom.getDomNode(target)` das gerenderte Element ab und liest dessen Tag-Namen. Beide kommen ohne Suche nach einer Anwendungs-ID aus. Die Referenzen bleiben auf die Seite beschränkt und können weder per RPC noch zwischen Frames übertragen werden.

**Übung.** Ändere den anfänglichen Namen in Linus und deaktiviere das Kontrollkästchen. Die bedingten Aktionen verwenden Linus, ohne einen Dialog zu öffnen oder weitere Felder abzufragen.

**Beispieldaten.** `02-actions_ask_references_data.tytx` liefert die anfängliche Bag in Python und JavaScript. Standardwerte initialisieren die Oberfläche. Bindungen übernehmen spätere Änderungen.

</details>
