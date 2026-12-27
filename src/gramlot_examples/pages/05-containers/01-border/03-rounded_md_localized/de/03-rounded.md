# Abgerundete Ränder und Popups

**Probieren Sie das:** Ändern Sie den Eckenradius und öffnen Sie dann ein Datums- oder Auswahlpopup. Vergleichen Sie die Ränder des verschachtelten Containers mit den darin enthaltenen Steuerelementen.

Abgerundete Ecken können einen Arbeitsbereich weicher wirken lassen, sollten aber niemals einen Kalender, eine Aushalteliste oder eine hilfreiche Fehlermeldung behindern. Dieses Beispiel ermöglicht es Ihnen, diese Dinge zusammen zu ausprobieren.

Das äußere Layout und das darin enthaltene Layout teilen sich eine Corner-Radius-Einstellung. Sie werden sehen, dass beide auf ein Steuerelement reagieren.

## Probieren Sie es

Verschieben **Eckenradius** langsam von null bis 48. Bei null sind die Ecken quadratisch. Mit zunehmendem Wert beobachten Sie die inneren Grenzen sowie die äußere Kontur. Die Seite ändert ein vorhandenes Layout, lädt keine andere Version davon.

Öffnen Sie den Terminkalender und öffnen Sie dann die Lieferliste. Probieren Sie dies mit einem großzügigen Eckenradius und mit einem schmalen Editor. Ein Popup muss verwendbar bleiben, auch wenn sich das Feld in der Nähe einer abgerundeten Kante befindet.

Geben Sie einen Namen mit einem Buchstaben ein. Die Fehlermeldung schwebt neben dem ungültigen Feld, anstatt die folgenden Felder nach unten zu schieben. Sie können das Formular weiterhin lesen, ohne Ihren Platz zu verlieren.

Ändern Sie schließlich die Größe einer Region oder schließen Sie eine Schublade und öffnen Sie sie erneut. Ihre Änderungen sollten noch vorhanden sein.

## Warum ein Schieberegler beide Layouts ändert

Beide Container lesen denselben Datenwert für ihr abgerundetes Attribut. Dies ist eine Bindung: Anstatt einen Radius einmalig zuzuweisen, teilen Sie dem Container mit, wo er ihn auslesen soll. Wenn der Schieberegler diesen Wert ändert, werden beide Container aktualisiert.

Der abgerundete Hintergrund und das Popup haben unterschiedliche Aufgaben. Der Hintergrund bleibt in der Form des Panels. Der Kalender- und Auswahlpopup können darüber angezeigt werden, sodass die abgerundete Kante die Auswahlmöglichkeiten nicht abschneidet.

## Ihr nächstes Experiment

Probieren Sie die Designs Blueprint und Pillow in den Einstellungen. Die Darstellung ändert sich, aber das Layout und die eingegebenen Werte bleiben gleich. Dann besuchen Sie **Schubladen** um zu erkunden, wie ein Panel aus Ihrem Weg gehen kann, ohne Ihre Arbeit wegzuwerfen.

**Beispieldaten:** `03-rounded_data.tytx` stellt das anfängliche Bag in Python und JavaScript bereit. Schnittstellenstandards initialisieren den UI-Status; Bindungen handhaben spätere Änderungen.
