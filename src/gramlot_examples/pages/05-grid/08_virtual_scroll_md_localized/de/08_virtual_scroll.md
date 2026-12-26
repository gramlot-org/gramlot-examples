# Scrollen · 1.000 Resident-Zeilen

Die gesamte Bag wird vor dem Start geladen. Das Raster zeichnet die sichtbaren Zeilen und einen kleinen Rand um sie; das Scrollen ruft keine weiteren Datensätze von einem Server ab.

1. Ziehen Sie die Bildlaufleiste nach unten zu **R1000**, und kehren Sie nach oben zurück.
2. Einige Lieferscheine erstrecken sich über mehrere Zeilen. Ziehen Sie die untere Kante einer Zeilennummer
   um diese Zeile zu vergrößern; scrollen Sie weg und zurück. Ihre Höhe bleibt bei diesem Datensatz erhalten.
3. Klicken Sie auf **Kategorie**, dann Umschalt-Klick auf **Menge**. Die Pfeile zeigen die Richtung
   und die Zahlen zeigen die Priorität. Alle 1.000 Zeilen nehmen an der Sortierung teil.
4. Suchen **Code → R0999**, dann mit dem internen × löschen. Der Filter durchsucht
   jede geladene Zeile und das Löschen behält die aktuelle Sortierung bei.
5. Ändern Sie die Größe einer Spalte oder wählen Sie ein anderes Design in der Galerie-Einstellung. Zeilenhöhen mit Umbruch
   werden erneut gemessen; explizite Zeilenhöhen bleiben lokal für dieses Raster.

Unsichtbare natürliche Höhen werden geschätzt, bis sie gemessen werden. Das Bildlaufleisten-Ausmaß kann sich daher anpassen, wenn neue mehrzeilige Zeilen in das Fenster gelangen. Zeilennummern beschreiben die aktuelle gefilterte Ansicht, nicht Datenbankschlüssel. Self-Drag ändert die Reihenfolge dieser Ansicht; die ursprüngliche Bag-Zugehörigkeit und -Reihenfolge bleiben erhalten.

Das Beispiel beginnt mit 1.000 Zeilen. Es demonstriert Resident-Viewport-Rendering, nicht partiales Datenbankenladen oder Datenbankenbearbeitung.
