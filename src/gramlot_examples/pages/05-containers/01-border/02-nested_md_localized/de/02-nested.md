# Verschachtelte Rahmen und Layoutdesigns

**Versuchen Sie das:** Ändern Sie die Größe einer äußeren Region, dann einer Region im Editor. Jeder borderContainer verwaltet sein Layout unabhängig.

Eine ganze Anwendung und einer ihrer Editoren benötigen selten das gleiche Layout. Die Anwendung kann Navigation und einen Header benötigen; der Editor kann eigene Tools und Ausgabe benötigen. Sie können jedem einen eigenen **borderContainer**, geben und den Container des Editors in der Mitte des Containers der Anwendung platzieren.

Stellen Sie sich das wie Räume in einem Haus vor: Das Ändern der Anordnung eines Raums erfordert nicht den Umbau des Hauses.

## Probieren Sie es aus

Finden Sie die Felder für Kunde und Notizen und geben Sie etwas ein, das Sie erkennen. Ändern Sie nun **Äußeres Design** von Headline zu Sidebar. Schauen Sie sich die Ecken an: Headline gibt der Kopfzeile die volle Breite, während Sidebar die Seitenregion über die Höhe laufen lässt. Ihr Text bleibt im Editor.

Ziehen Sie als Nächstes den Teiler über dem inneren Ausgabebereich. Nur dieses innere Layout ändert sich. Die äußere Kopfzeile und Navigation gehören immer noch zum äußeren Container.

Schließen **Seite** mit dem kleinen Griff, dann öffnen Sie ihn wieder. Diese bestimmte Schublade hat eine feste Breite: Sie können sie öffnen und schließen, aber sie ist kein verstellbarer Teiler. Eine Schublade und ein Teiler sind zwei unabhängige Wahlmöglichkeiten.

## Wie die Teile zusammenpassen

Jeder Container ordnet seine direkten Kinder an. Ein Kind kann ein normales contentPane sein, das Felder hält, oder ein weiterer borderContainer, der mehr Regionen hält. Der innere Container muss nur seine eigenen Kinder kennen.

Der Design-Selektor schreibt einen gemeinsamen Data-Wert. Der äußere Container liest diesen Wert durch eine **Bindung**, eine Verbindung, die ein Attribut aktualisiert, wenn sich seine Data ändert. Das Ändern des Designs ordnet den vorhandenen Bildschirm neu an; es erstellt kein neues Kundenformular.

## Wann das nützlich ist

Verwenden Sie Verschachtelung, wenn ein Bereich eigene Layoutregeln benötigt. Vermeiden Sie das Hinzufügen eines weiteren Containers nur zum Hinzufügen von Abstand: Polsterung reicht dafür aus. Die nächste Lektion kombiniert verschachtelte Layouts mit abgerundeten Kanten und Popups.

**Beispieldaten:** `02-nested_data.tytx` liefert die initiale Bag in Python und JavaScript. Schnittstellenstandardwerte initialisieren den UI-Status; Bindungen behandeln spätere Bearbeitungen.
