# Browser- und Komponentenereignisse verarbeiten

**Probieren Sie es aus:** Klicken Sie auf einen Chip, geben Sie Text in das Feld ein und bewegen Sie den Zeiger über den Bereich. Die sichtbaren Anzeigen zeigen, welches Ereignis jeden deklarierenden Source-Knoten erreicht hat.

Elemente deklarieren, wie sie auf Browser-Ereignisse reagieren. Sie erfahren, wo ein Ereignis verarbeitet wird und wie der deklarierende Source-Knoten Data aktualisiert.

**Verwendet:** Data und Inline-Ereignishandler. Benannte Ereignisgruppen benötigen den separaten Kajenn-Ressourcen-Host.

<details>
<summary>Weitere Details</summary>

**Ziel:** Folgen Sie einem deklarierten Ereignis zum deklarierenden Knoten und seinem Data-Schreibvorgang.

**Vor dieser Lektion:** [c02 · Controller](../01-logic/02-controller.md), [c06 · Button-Controller](../02-actions/01-button_controller.md).

## Lesen Sie die Seite

`connect_onclick` deklariert einen Listener, der vom Source-Knoten besessen wird. Inline `this` ist der deklarierende Knoten, während `event.target` möglicherweise ein Nachkomme ist. Der Bereich speichert die ID des angeklickten Chips; Tippen speichert die Länge und die letzte Taste; Hover schreibt eine Klasse.

Der eigene `event.target.value.length` wird nur verwendet, um die Nutzlast dieses Ereignisses zu erklären, nicht um unabhängige Steuerelemente zu scrapen oder einen parallelen Formularzustand zu erstellen. Der normale Anwendungsfeldstatus verwendet eine `value` Bindung wie in b04.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindings, Aktionen und jede Logic führen im Browser aus; Python-Strings, die JavaScript enthalten, werden nicht von Python ausgeführt.

## Probieren Sie es aus und prognostizieren Sie das Ergebnis

1. Klicken Sie auf Grün: die Bereichsanzeige zeigt `chip-green`, weil das Kind das Ereignisziel war.
2. Geben Sie „cat“ ein: die Länge wird 3 und die letzte Taste spiegelt Ihren letzten Tastendruck wider.
3. Bewegen Sie sich über/aus dem Feld: seine Klasse ändert sich und kehrt dann zu card zurück.

## Ändern Sie es und überprüfen Sie sich selbst

Hinzufügen `connect_onfocus="this.SET('.key', 'focused')"` zur Eingabe, Seite neu laden und vor der Eingabe fokussieren.

**Antwort:** Letzte Taste zeigt zuerst fokussiert an; Tippen ersetzt es dann durch die Taste des Tastaturereignisses. Derselbe Source-Kontext löst `.key`.

## Dasselbe Beispiel über Phasen hinweg

Für die meisten Feldbearbeitungen ersetzt b04's `value` Pointer einen erstellten Input-zu-Data-Handler. Diese Ereignislektion bleibt nützlich, wenn die Ereignisnutzlast selbst wichtig ist. Beide sind 0.2.0-Mechanismen, keine separaten Release-Meilensteine.

## Grenzen und nächster Schritt

Das Entfernen eines Knotens entfernt seine Listener. Benannte Handler benötigen einen gepunkteten `group.method` von `js_requires`; eine Root-Logic-Methode, die von `func` verwendet wird, ist kein Ersatz. Die Gemeinschaftsgalerie hat keinen Ressourcen-Host; die Lektion für benannte Gruppen gehört zu genro-kajenn. Inline-Code benötigt das permissive CSP-Profil.

Fortfahren mit [c08 · End-to-End-Geschichte](../04-complete_examples/01-end_to_end.md). Siehe auch [Datenbindungs-Leitfaden](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) erläutert den vollständigen Vertrag.

**Beispieldaten:** `01-events_data.tytx` liefern die anfängliche Bag in Python und JavaScript. Schnittstellenstandards initialisieren den UI-Zustand; Bindungen handhaben nachfolgende Bearbeitungen.

</details>
