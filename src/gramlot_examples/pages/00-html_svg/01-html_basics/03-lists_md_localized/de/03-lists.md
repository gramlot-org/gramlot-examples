# Kindelemente und Stile

> **Was Sie lernen**
>
> Erstellen Sie einen Container mit Kindelementen, generieren Sie eine Liste mit einer Schleife und gestalten Sie die
> Ergebnis durch separate Attribute.

## Ein Container und seine Kindelemente

`section = root.section(...)` erstellt einen Container. Aufruf `section.h2(...)`
fügt seine Überschrift hinzu; `section.ul()` fügt seine Liste hinzu. Das zurückgegebene `items` ermöglicht es Ihnen, Kindelemente in dieser Liste hinzuzufügen.

Öffnen Sie in Inspector Source: die Überschrift und Liste gehören zum Abschnitt; die drei Listenelemente gehören zur Liste.

## Eine Deklaration, drei Elemente

Die Schleife ruft auf `items.li(name)` einmal für jeden Namen. Fügen Sie einen weiteren Namen hinzu und laden Sie neu: Sie erhalten ein weiteres Listenelement ohne weitere Deklaration.

Die Schleife erstellt Source, wenn die Seite erstellt wird. Sie beobachtet keine späteren Data-Änderungen wie die Bindungen in der vorherigen Lektion.

## Stile als Attribute

Im Abschnitt `padding` bietet inneren Abstand, `border_radius` rundet die Ecken ab und `background` gibt der Gruppe eine sichtbare Oberfläche. Bei der Überschrift
`color` ändert nur den Titel. Gramlot übersetzt diese Attribute in CSS.

Versuchen Sie, die Überschriftfarbe von `steelblue` in `seagreen`zu ändern. Laden Sie neu und prüfen Sie, ob die Liste ihre eigene Textfarbe behält.

## Vergleichen Sie Beispiel und Code nebeneinander

Ziehen Sie die Registerkartenbeschriftung Example, Explanation oder Code aus dem Streifen, um dieses Panel in einem schwebendem Fenster zu öffnen. Verschieben Sie das Fenster mit seiner Titelleiste und passen Sie es von seiner Ecke an, um das Beispiel neben diese Anweisungen oder seinen Code zu arrangieren.

Schließen Sie das schwebende Fenster mit **×** um das gleiche Panel in seine Registerkarte zurückzugeben. Abtrennen und Andocken erhalten den Zustand des laufenden Beispiels.
