# Bearbeiten Sie einen Zähler mit multiValueEditor

Ändern **Title** in *Miles walked*, setzen **Count** auf *5* und benennen Sie die Schaltfläche um *Add a mile*.
Drücken Sie sie einmal. Die Vorschau und der Editor zeigen beide *6*. Aktivieren **Disabled** um ein weiteres Inkrementieren zu verhindern.

## Fügen Sie eine Eigenschaft hinzu

1. In **Button attributes**, entfernen **Disabled** mit **×**. Sie können die Schaltfläche erneut drücken.
2. Öffnen **Property name**, wählen Sie `disabled` aus den Vorschlägen und drücken **+**. Das Kontrollkästchen wird erneut angezeigt, da die Feldbeschreibung immer noch einen booleschen Wert deklariert.
3. In **Counter values**, geben Sie ein `goal` als neuen Eigenschaftsnamen, wählen Sie **Number** und drücken **+**. Enter *20* in der neuen Zeile. Öffnen Sie den Inspector, um `counter.score.goal` in Data zu finden. Die Vorschau zeigt nur Felder an, die sie liest, daher hinterlässt das Hinzufügen eines Ziels den Zähler unverändert.

## Folgen Sie einer Bearbeitung

Die beiden Editoren verwenden verschiedene Teile desselben Data Bag.

| Editor | Wo die Felder leben | Binding in der Vorschau |
| --- | --- | --- |
| Button attributes | Attribute des `.props` node | `^.props?variant` |
| Counter values | Untergeordnete Elemente des `.score` Bag | `^.score.count` |

Mit `rowMode="attributes"`liest die Schaltfläche die Beschriftung, Variante und den deaktivierten Zustand von einem Node. Mit `rowMode="values"`liest der Zähler einen Textwert, eine ganze Zahl und eine Farbe aus drei untergeordneten Nodes. Die Schaltfläche schreibt in denselben `.score.count` den der zweite Editor anzeigt.

Jeder `fields` Bag beschreibt, wie die Daten bearbeitet werden. Seine Knotenbeschriftungen stimmen mit den Eigenschaftsnamen überein. Das `label` Attribut stellt die sichtbare Beschriftung bereit, `dtype` identifiziert den Werttyp und
`widget` wählt ein spezifisches Steuerelement aus. Die Variante verwendet ein `filteringSelect` mit vier Möglichkeiten. Der Akzent verwendet ein `colorpicker`. Ändern Sie es, um den Streifen neben der Anzahl umzufärben.
