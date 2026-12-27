# Randbereiche und Splitter

**Probieren Sie es aus:** Passen Sie Filter und Details an, während Sie den Kunden bearbeiten. Der mittlere Bereich nimmt den verbleibenden Platz ein und die Zusammenfassung folgt akzeptierten Daten.

Stellen Sie sich einen Kundenbildschirm vor: Filter auf der linken Seite, ein Formular in der Mitte und eine Zusammenfassung auf der rechten Seite. Sie möchten, dass Benutzer dem Formular mehr Platz geben können, ohne ihre Arbeit schließen zu müssen. Das ist das, wofür ein **borderContainer** nützlich ist.

Eine *region* ist einfach eines seiner Bereiche: oben, unten, links, rechts oder Mitte. Der mittlere Bereich nimmt den verbleibenden Platz ein. Sie müssen die Breite nicht selbst berechnen.

## Probieren Sie es

Beginnen Sie, indem Sie die dünne Linie neben den Filtern ziehen. Diese Linie ist ein **splitter**. Wenn die Filter breiter werden, wird das Formular schmaler. Lassen Sie los, wo Sie sich wohlfühlen: Sie haben das Layout geändert, nicht das Formular.

Geben Sie nun einen Kundennamen mit mindestens zwei Zeichen ein und verlassen Sie das Feld. Schauen Sie sich die Zusammenfassung an. Sie zeigt Ihren neuen Namen an, da beide Stellen denselben gespeicherten Wert verwenden. In Gramlot werden diese gemeinsamen Werte **Data**.

genannt. Geben Sie für einen nützlichen Kontrast nur einen Buchstaben ein. Das Feld meldet, dass der Name zu kurz ist, während die Zusammenfassung den letzten akzeptierten Namen behält. Passen Sie den Bereich erneut an: Auch die unvollendete, ungültige Bearbeitung bleibt im Feld. Das Verschieben eines Trennzeichens erstellt den Editor nicht neu.

## Wie Sie dies erstellen würden

Erstellen Sie zuerst einen borderContainer. Fügen Sie für jeden benötigten Bereich ein contentPane hinzu. Für einen linken Bereich setzen Sie region auf left, wählen Sie eine Startbreite und aktivieren Sie splitter. Fügen Sie ein weiteres Pane mit region set center für das Hauptformular hinzu. Das ist das Layout: Für den mittleren Bereich ist keine Größenänderungsformel erforderlich.

Mindest- und Höchstgrößen halten einen Bereich nützlich, wenn jemand zu weit zieht. Ein Tastaturbenutzer kann einen Splitter fokussieren und dessen Pfeiltasten verwenden.

## Nehmen Sie eine Idee mit

Ein Container organisiert den Platz; die Felder behalten ihren Bearbeitungsstatus. Verwenden Sie **Code** um die Bereichsdeklarationen zu finden, kehren Sie dann zum Beispiel zurück und probieren Sie eine andere Breite. Anschließend **Verschachtelte Ränder** zeigt, wie ein Bereich sein eigenes Layout enthalten kann.

**Beispieldaten:** `01-border_data.tytx` liefern den anfänglichen Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Zustand; Bindungen behandeln spätere Bearbeitungen.
