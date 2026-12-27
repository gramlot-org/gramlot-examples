# Daten und Bindungen

## Probieren Sie es aus

Geben Sie Text in die Eingabe ein: der Absatz ändert sich sofort. Bewegen Sie den Mauszeiger über den Absatz, um denselben Text als Tooltip zu sehen. Verschieben Sie den Schieberegler: der Absatz wird ausgeblendet, ohne seinen Text zu ändern. Die Nachricht verwendet 48-Pixel-Text, daher ist die Deckkraftänderung leicht zu erkennen.

## Warum diese Zeilen

`default` initialisiert den gebundenen Eintrag auf der Seite **Datenspeicher**, ein Bag, wenn es noch keinen Wert hat; ein vorhandener Wert wird beibehalten:
`message` enthält Text und `opacity` enthält eine Zahl. Data ist der aktuelle Zustand der Seite; er ist getrennt von den Deklarationen, die seine Schnittstelle beschreiben.

`^message` verbindet eine Deklaration mit dem `message` Eintrag. Bei der HTML-Eingabe
`value` liest diesen Eintrag, und Benutzerbearbeitungen schreiben zurück darin. `live=True` in Python (`live: true` in JavaScript) schreibt während der Eingabe oder des Ziehens, anstatt auf das Änderungsereignis des Steuerelements zu warten.

Die zweite Eingabe ist ebenfalls gewöhnliches HTML: `type="range"` macht es zu einem Schieberegler.
`min`, `max` und `step` sind feste Attribute, die seinen Bereich definieren. Sein `value`
ist verbunden mit `opacity`, sodass das Verschieben des Schiebereglers diesen Data-Eintrag aktualisiert.
`lbl` liefert jede sichtbare Beschriftung und verknüpft sie automatisch mit ihrer Eingabe. Es ist nicht erforderlich, die Beschriftung in einem ARIA-Attribut zu wiederholen.

`root.p("^message", ...)` verbindet den **Inhalt** des Absatzes mit Data. Sein `title="^message"` verbindet ein **HTML-Attribut** mit demselben Eintrag. Sein `opacity="^opacity"` verbindet ein **style-Attribut** mit dem Eintrag des Schiebereglers. Ein Bindungsmechanismus funktioniert für Werte, Inhalt und Attribute; es ist kein Ereignishandler oder manuelles Redraw erforderlich. Der Schieberegler stoppt bei 0,2, damit der Text sichtbar bleibt.

## Mit Inspector schauen

Wenn dieses Beispiel geöffnet ist, wählen Sie **Inspector** in der Galerie-Leiste. Suchen Sie in **Data**, nach `message` und `opacity`, dann geben Sie ein und ziehen erneut: ihre Werte ändern sich mit den Steuerelementen. Suchen Sie in **Source**, nach den zwei `input` Knoten und dem `p`
Knoten. Inspizieren Sie den Wert und die Attribute des Absatzes: sie enthalten die `^`
im Code deklarierten Verbindungen.

Source beschreibt, was die Seite enthält und wie es verbunden ist. Data enthält, was diese Verbindungen derzeit lesen. Diese Unterscheidung gilt auch für die nach Fundamentals eingeführten Gramlot-Komponenten.
