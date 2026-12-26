# Baum-Kontrollkästchen

## Probieren Sie es aus

1. Markieren **Dokumente** vor dem Öffnen. Die geladenen untergeordneten Elemente erben die Markierung;
   **Katalog (träge)** erfasst es, ohne seine untergeordneten Elemente anzufordern.
2. Erweitern **Dokumente**, dann **Katalog (träge)**. Der Endpunkt wird jetzt aufgerufen:
   **Anleitung** und **Referenz** sind bereits markiert.
3. Markierung aufheben **Anleitung**. Das übergeordnete Element zeigt eine teilweise Markierung. Beobachten Sie **Markierte Pfade**
   ändern sich ohne Schreiben eines Ereignishandlers.
4. Klicken Sie auf **Markierungen löschen** um eine leere Zeichenkette in die Bindung zu schreiben. **Erforderlich (gesperrt an)** bleibt markiert;
   **Nicht verfügbar (gesperrt aus)** bleibt unmarkiert. Kein Kontrollkästchen kann bearbeitet werden.

## Die Deklaration

`storepath` verweist auf den Data Bag, der die Knoten enthält. `checkedPaths` ist eine bidirektionale Bindung: Der Baum schreibt durch Kommas getrennte Pfade relativ zu diesem Bag, und eine Anwendung kann denselben Data-Wert ändern, um die Markierungen zu aktualisieren.

Die `checkedPaths` Liste ist die einzige Quelle der Markierungen: Jede Zeichnung berechnet sie aus dem Text unter der Adresse, sodass das Bearbeiten des Textes die Markierungen ändert und das Löschen jedes bearbeitbaren Häkchens löscht. `checkChildren=True` markiert die Nachkommen eines markierten Pfads. Der Standardwert ist bereits true; er ist hier explizit angegeben, um die Lektion lesbar zu machen. Bei false ist jeder Knoten unabhängig. Das Markieren eines übergeordneten Elements ruft seine ungelösten untergeordneten Elemente nicht eifrig ab. Das Erweitern des Katalogs bewertet seine `dataRemote`
Resolver; die ankommenden untergeordneten Elemente folgen der Liste. Der zwischengespeicherte Bag wird bei erneutem Öffnen wiederverwendet. Das direkte Markieren eines ungelösten Zweigs kann auch seinen Resolver starten.

Der Beispiel-Bag in `05-checkboxes_data.tytx` liefert Beschriftungen. Nur das Knotenattribut `checked='disabled:on'` oder `'disabled:off'` behält eine Markierung bei, die Klicks und die Liste nicht ändern; diese gesperrten Knoten sind nicht in `checkedPaths`enthalten. Mit `checkChildren` enthält die Liste die markierten Knoten ohne geladene untergeordnete Elemente, sodass ein ungelöster Zweig für sich selbst steht, bis seine geladenen Nachkommen ihn ersetzen. Ein Zweig mit markierten und unmarkirten geladenen untergeordneten Elementen hat eine gemischte Markierung.

Der Python-Endpunkt liefert nur den trägen Bag. Die Komponente verwaltet Ausbreitung, teilweise Markierungen und Bindung; das Beispiel benötigt kein benutzerdefiniertes JavaScript-Verhalten.

Ein leerer Initial- oder aktualisierter `checkedPaths` löscht bearbeitbare Markierungen und behält
`disabled:on` und `disabled:off`bei. Das Benennen eines deaktivierten Pfads in der Bindung hinterlässt seinen gesperrten Status ebenfalls unverändert.
