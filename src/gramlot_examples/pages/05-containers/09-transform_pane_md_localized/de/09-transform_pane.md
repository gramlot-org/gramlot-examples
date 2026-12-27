# Eine Karte verschieben, drehen und zoomen

Eine Gestenoberfläche und vier numerische Felder teilen sich die gleiche Pose in Data. Eine separate Style-Bindung bewegt die Karte auf der Bühne.

## Probieren Sie es aus

1. Ziehen Sie die Bühne mit einer Maus, einem Stift oder einem Finger. **X** und **Y** folgen dem Ziehen, und die Karte bewegt sich mit ihnen.
2. Auf einem Touchscreen zwei Finger auseinander oder zusammen bewegen zum Zoomen. Sie drehen, um zu rotieren, oder zusammen verschieben, um zu übersetzen. Heben Sie einen Finger an und ziehen Sie weiter mit dem anderen. Der Abschlusszähler wird aktualisiert, nachdem der letzte Finger angehoben wird, vorausgesetzt, die endgültige Pose unterscheidet sich von der Ausgangspose.
3. Ändern Sie **Winkel** oder **Zoom** mit den numerischen Feldern. Verwenden Sie das Dezimaltrennzeichen Ihres Gebietsschemas für Bruchwerte, wie z. B. `1.5` in Englisch oder `1,5` in Italienisch. Die Karte bewegt sich durch die gleichen Bindungen, während der Abschlusszähler und der Bericht der letzten Geste ihre bisherigen Werte behalten.
4. Bearbeiten Sie **Kartennotiz**, verschieben Sie die Karte und drücken Sie dann **Pose zurücksetzen**. Die Pose kehrt zu ihren ursprünglichen Werten zurück und die Notiz behält Ihren Text. Das Zurücksetzen bringt die Karte auch wieder in die Ansicht, wenn Sie sie über die zugeschnittene Bühne hinaus verschieben.

## Wie es funktioniert

`transformPane` verfolgt die Geste und schreibt `x`, `y`, `rotate` und `zoom` durch einfache reaktive Zeiger. Hier zielen diese Zeiger auf den `pose` Bag, der durch die Begleit-TYTX-Datendatei initialisiert wurde. X und Y sind Pixelversätze, Rotation wird in Grad gemessen und Zoom ist ein Skalierungsfaktor. Der Bereich beschränkt den Zoom auf 0,5–3 in Schritten von 0,01.

A `dataFormula` liest die gleichen vier Pfade und erzeugt eine CSS-Transform-Deklaration. Die untergeordnete Karte liest diese Deklaration durch ihre `style` Bindung, sodass die Bühne fest bleibt, während sich die Karte bewegt. Numerische Felder und der Zurücksetzen-Befehl schreiben in die gleichen Pose-Pfade. Die Felder erfordern Werte, da die Gestenoberfläche endliche Zahlen benötigt.

Die benannte `onEnd` Logic-Methode erhält die endgültigen vier Werte und zeichnet sie in Data auf. Eine stationäre Geste oder ein Abbruch führt sie nicht aus. Das Logic-Modul wird von den Python- und JavaScript-Versionen gemeinsam genutzt.
