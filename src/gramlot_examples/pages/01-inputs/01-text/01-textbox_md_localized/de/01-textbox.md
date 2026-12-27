# HTML und Komponenten

**Probieren Sie es aus:** Bearbeiten Sie einen der drei Namen. Sie teilen sich `customer` in der Data Bag. Verwenden Sie entweder **Namen löschen** Schaltfläche: beide Deklarationen aktualisieren denselben Wert.

## Zwei Möglichkeiten, ein Steuerelement zu deklarieren

| HTML-Tag | Gramlot-Komponente |
| --- | --- |
| `input(type="text", value="^customer")` | `textbox(value="^customer")` |
| `html_button("Clear", connect_onclick="this.SET('customer', '')")` | `button("Clear", action="this.SET('customer', '')")` |

Ein HTML-Tag macht ein Browserelement verfügbar. Eine Komponente fügt eine Gramlot-Schnittstelle für Verhalten wie Validierung, Feldstatus oder Befehlsoptionen hinzu. Verwenden Sie das `html_`
Präfix, wenn der HTML-Name andernfalls eine Komponente auswählen würde, wie bei
`html_button` und `button`. `input` benennt bereits das HTML-Tag.

Beide werden in Source erstellt. Beide können sich an Daten binden. Kein Anwendungscode liest das DOM, um Werte zwischen Steuerelementen zu kopieren.

## Beschriftungen und Stile werden gemeinsam genutzt

Öffnen Sie **Optionen** und ändern Sie die Position der Beschriftung. Das erste HTML-Eingabe- und das erste Textfeld verwenden dasselbe `lbl` und `lbl_position` Mechanismus: ein Labelbox umhüllt das Steuerelement. Beschriftungen sind nicht exklusiv für Komponenten.

Stilattribute können separat geschrieben werden: `width="100%"`, `padding="8px"`,
`color="..."`. `lbl_` zielt auf die Beschriftung ab, `box_` den Wrapper, und `box_l_` / `box_c_`
die Beschriftungs-/Steuerelement-Container. Hier `box_c_width="100%"` ermöglicht es dem Steuerelement, seinen verfügbaren Platz zu nutzen.

Schalten Sie **Beim Tippen aktualisieren** aus, bearbeiten Sie einen Namen, und verlassen Sie dann das Feld. Die Daten ändern sich auf `change` statt bei jedem Tastendruck. **Schreibgeschützt** stoppt das Tippen; es stoppt jedoch nicht die Datenaktualisierungen, daher aktualisiert jede Schaltfläche „Löschen“ weiterhin die Felder.

## Code lesen

`main` stellt den Vergleich zusammen. `html_controls`, `components` und `options` erstelle jeweils einen Teil. Das zweite Textfeld behält den ursprünglichen Zwei-Komponenten-Bindungstest bei; die HTML-Eingabe fügt den Vergleich hinzu, ohne einen zweiten Datensatz zu erstellen.

`01-textbox_data.tytx` liefert den Beispielkunden. `default` initialisiert nur die Schnittstellenoptionen. Diese Seite führt Komponenten ein; die Validierungs- und Schaltflächenlektionen demonstrieren ihr umfassenderes Verhalten separat.
