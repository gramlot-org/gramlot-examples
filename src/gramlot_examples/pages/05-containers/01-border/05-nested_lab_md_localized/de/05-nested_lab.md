# Verschachtelte Bereiche Spielplatz

**Probieren Sie dies:** Verschieben Sie ein Größen-Steuerelement und ziehen Sie dann sein entsprechendes Trennzeichen. Beide aktualisieren dieselbe Dimension; verschachtelte Ebenen behalten ihre eigenen Größen.

Dies ist ein kleiner Kundenarbeitsbereich mit mehreren Layouts darin. Er ist absichtlich geschäftiger als die ersten Beispiele: Navigation, Details, ein Editor und Ausgabe benötigen alle Platz. Mit den Schiebereglern können Sie sehen, welcher Container welchen Bereich besitzt.

Wenn die Seite anfangs kompliziert aussieht, beginnen Sie mit nur einem Schieberegler. Sie müssen die gesamte Anordnung nicht auf einmal verstehen.

## Probieren Sie es

Verschieben Sie einen Bereichsgrößen-Schieberegler ein wenig und dann wieder zurück. Folgen Sie der Grenze, die sich bewegt. Gehört sie zum äußeren Arbeitsbereich oder zu einem Layout darin? Wiederholen Sie dies mit einem Schieberegler für eine andere Ebene.

Ziehen Sie als Nächstes denselben Trenner. Sein Schieberegler bewegt sich sofort: Beide Steuerelemente aktualisieren dieselbe Zahl. Öffnen Sie den Inspector für Daten, um zu folgen `regions.outer.left` während Sie entweder den Schieberegler Navigationsbreite oder sein Trennzeichen verschieben. Versuchen Sie auch einen verschachtelten Bereich.

Geben Sie nun einen Kundennamen und eine Notiz ein. Ändern Sie auch ein Datum oder eine Lieferoption. Suchen Sie nach den Stellen, an denen diese Werte wiederholt werden. Sie sind Ansichten gemeinsamer Daten, keine separaten Kopien des Kunden.

Verschieben Sie die Schieberegler erneut. Die Bereiche werden breiter, schmaler, höher oder kürzer, während Ihre Bearbeitungen bestehen bleiben. Schließen Sie eine Schublade, ordnen Sie einen anderen Bereich neu an und öffnen Sie ihn erneut. Das Ausblenden eines Bereichs hat seinen Inhalt nicht verworfen.

Versuchen Sie abschließend die Design- und Eckenradius-Steuerelemente. Diese ändern die Präsentation, während derselbe Kundenarbeitsbereich aktiv bleibt.

## Wie eine Zahl eine Größe wird

Der Schieberegler und der Bereich verwenden beide einen einfachen Zeiger auf dieselbe Zahl. Numerische Bereichsbreiten und -höhen sind Pixel; borderContainer konvertiert sie intern in CSS. Das Ziehen des Trennzeichens schreibt die begrenzte Zahl durch die Bindung zurück, sodass der Schieberegler sofort folgt.

```python
sliders.horizontalSlider(value="^regions.outer.left", min=90, max=240, step=1, live=True)
nav = outer.borderContainer(region="left", width="^regions.outer.left",
                            splitter=True, minSize=90, maxSize=240)
```

Jeder Größen-Schieberegler verwendet `step=1`. Sie korrigiert auch Zahlen, die durch die Bindung empfangen werden: eine fraktionierte Trenner-Messung wie `176.73` wird zu `177` in Daten, dann folgen der Bereich und die Beschriftung demselben Wert. Stellen Sie im Inspector `regions.outer.left`
auf `176.73` ein und beobachten Sie, wie es sich bei `177`einpendelt. Der Schieberegler schreibt nur, wenn Korrektur erforderlich ist; eine Zahl, die bereits im Schrittgitter liegt, wird nicht erneut geschrieben.

Es gibt kein Formatierungssuffix oder Synchronisierungs-Steuerung. `regions` ist einfach der von diesem Beispiel gewählte Data-Zweig; es ist kein spezieller Container-Parameter. Alle sieben gemeinsamen Größen-Bindings finden Sie in **Code**.

Die verschachtelten Container haben immer noch eine einfache Aufgabe: Jeder ordnet seine eigenen unmittelbaren untergeordneten Elemente an. Der äußere Container berechnet nicht die Positionen aller Felder im Editor.

## Was Sie auf Ihre eigene Seite mitnehmen

Erstellen Sie zunächst das äußere Layout, dann geben Sie einer Region nur dann ihren eigenen Container, wenn sie unabhängige Bereiche benötigt. Verbinden Sie Größen mit Data, wenn Benutzer oder Anwendungslogik diese steuern müssen. Gewöhnliche Splitter reichen aus, wenn Sie nur möchten, dass Personen durch Ziehen die Größe ändern.

**Beispieldaten:** `05-nested_lab_data.tytx` liefert den anfänglichen Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Status; Bindings verarbeiten spätere Bearbeitungen.
