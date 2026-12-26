# Beschriftungen und Kästen

> **Das lernen Sie**
>
> Versehen Sie ein beliebiges HTML-Element mit einer Beschriftung und gestalten Sie seinen äußeren Kasten mit dem gleichen
> Labelbox-Mechanismus wie Gramlot-Komponenten.

`input` und `div` sind gewöhnliche HTML-Elemente. Das Hinzufügen von `lbl` veranlasst Gramlot, das Element in einer Labelbox mit dieser Beschriftung zu präsentieren. Das `div` behält seinen Absatz als untergeordnetes Element: Eine Labelbox kann Inhalte umgeben, nicht nur eine Eingabe.

`box_width`, `box_padding`, `box_border` und `box_border_radius` gestalten die äußere Labelbox. Beide Kästen haben die gleiche Breite; `box_max_width="100%"` ermöglicht es der Zusammenfassung, in kleinere Bereiche zu passen. Der Rahmen verwendet die Farbe des aktuellen Designs. Sie sind getrennt von `color` oder `padding` auf dem Element selbst. Versuchen Sie, die Breite oder den Innenabstand zu ändern, oder fügen Sie `lbl_position="L"` hinzu, um eine Beschriftung auf der linken Seite zu platzieren.

Dies ist die gleiche Labelbox, die von Gramlot-Komponenten verwendet wird, die im nächsten Kapitel eingeführt werden. `html_button` wählt explizit die native HTML-Schaltfläche aus; `button`
wählt die reichhaltigere Komponente von Gramlot aus. Die native Schaltfläche in diesem Beispiel hat keine Aktion.
