<a id="ge-grid-09"></a>
# Schwebendes Raster · Größenänderung und Blättern

Der schwebende Bereich wird mit 1.000 Datensätzen geöffnet, die bereits in einem resident gespeicherten Bag vorhanden sind. Die Mitte verwendet Flex-Layout mit 5px Polsterung auf allen vier Seiten. FrameGrid füllt den verbleibenden Platz ohne feste Höhe. Die obere Region enthält die Suchleiste; die Mitte enthält das Raster. Der schwebende Bereich hat keine separate Inhaltssymbolleiste. Das Fenster und das Raster verwenden freigegebene Komponenten, ohne beispielspezifische Größenänderungs- oder Blätter-Handler.

1. Ziehen Sie die untere rechte Ecke des Fensters, um es kürzer und höher zu machen. Die Suchleiste
   und Spaltenkopfzeilen bleiben über dem scrollbaren Textkörper.
2. Verbreitern Sie das Fenster und inspizieren Sie die mehrzeiligen Liefernoten. Verkleinern Sie es wieder:
   deklarierte Spaltenbreiten bleiben erhalten, mit horizontalem Blättern bei Bedarf.
3. Ziehen Sie die untere Kante einer Zeilennummer, um diese Zeile zu vergrößern. Ändern Sie die Fenstergröße,
   blättern Sie weg und zurück: diese Zeile behält ihre manuelle Höhe.
4. Konzentrieren Sie sich auf den scrollbaren Textkörper und drücken Sie Ende, um **R1000**, zu erreichen, dann Start zum Zurückgehen.
   Nur die sichtbaren Zeilen und ein Rand werden bereitgestellt.
5. Suchen **R0999**, Filter löschen, dann eine Spalte sortieren. Schließen und öffnen Sie die
   schwebende Leiste erneut: das Raster behält seine Ansicht und Zeilenhöhen.

Der Größenänderungsgriff akzeptiert auch Pfeiltasten (10 Pixel oder 1 mit Umschalt). Unsichtbare natürliche Zeilenhöhen werden geschätzt, bis sie gemessen werden; die Scrollleiste kann sich anpassen, wenn Zeilen in den Anzeigebereich gelangen. Daten bleiben vollständig resident.
