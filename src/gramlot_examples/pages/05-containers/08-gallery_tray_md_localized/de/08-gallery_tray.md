# Galerie-Tablett

Beginnen Sie mit einem leeren Arbeitsbereich. Die Symbolleiste liest den Galerikatalog; wählen Sie ein Beispiel aus und drücken Sie **Hinzufügen** um es auf einer Karte bei **65 % Zoom**. Fügen Sie dasselbe Beispiel zweimal hinzu, um unabhängige Kopien zu vergleichen.

## Probieren Sie es aus

1. Fügen Sie ein Textfeld-Beispiel und ein Schieberegler-Beispiel hinzu. Nichts wird geladen, bevor Sie auf Hinzufügen drücken.
2. Bearbeiten Sie ein Feld. Ziehen Sie die Karte an ihrem Titel, ändern Sie die Größe vom unteren rechten Griff, und kehren Sie dann zum Feld zurück: Sein Wert bleibt erhalten.
3. Verwenden Sie das Zoom-Steuerelement der Karte, um sie zu vergrößern. Der iframe wird zusammen mit der Karte vergrößert; das normale Blättern der Seite bleibt verfügbar, wenn der Inhalt mehr Platz benötigt.
4. Fügen Sie weitere Beispiele hinzu. Karten beginnen in zwei Spalten und der Arbeitsbereich wächst vertikal. Blättern Sie durch den Arbeitsbereich, um spätere Reihen zu erreichen.
5. Ändern Sie die Ebene einer Karte, um eine andere zu überlagern. Auf der gleichen Ebene halten Karten beim Kontakt an. Jede Karte verwendet die Standardauswahl-, Rotations- und Größenänderungssteuerelemente des Tabletts.

Das Tablett und das Karussell sind vom Picker ausgeschlossen, um zu vermeiden, dass der Picker selbst rekursiv eingebettet wird. Die Liste umfasst die gängigen Galeriestunden, nicht hostspezifische Tools oder native mobile Plugins.

## Drei kleine Verantwortungen

`main` stellt zusammen `framePane`: eine normale Menüsymbolleiste über einem leeren `trayPane`. `example_picker` erstellt gruppierte Auswahlmöglichkeiten aus dem gemeinsamen Katalog, ohne seine Liste zu duplizieren.

Der Begleiter `_data.tytx` initialisiert ein leeres Layout Bag und eine Kartenzahl von Null. Anfangs wird keine Lektion geladen.

Der gemeinsame JavaScript- `addExample` Controller schreibt eine Geometriezeile in `galleryTray.layout`, indexiert durch die neue Karte `node_label`. `scale=0.65` wird zusammen mit Position, Größe, Ebene und Rotation gespeichert. Dann werden die Karte und ihr iframe durch den Browser Builder erstellt. Es ist keine DOM-Konstruktion oder separate State-Registry erforderlich.

Jede Karte enthält einen iframe. Der gemeinsame Browser Controller setzt `src_wrapper: 'data'` auf dem iframe, damit das Kind seine eigenen anfänglichen Daten lädt, ohne die Galerie-Tabs zu wiederholen. Diese Seite besitzt ihre eigene Gramlot Source, Data und Logic; das übergeordnete Element besitzt nur die Kartenanordnung. Das Verschieben oder Ändern der Größe ändert die Präsentation der vorhandenen Karte und behält den gleichen iframe und die aktive Seite bei. Das erneute Laden des Tabletts verwirft diese Seiten; dieses Beispiel behält ihren Inhalt nicht bei.

Katalogtitel und von Hosts bereitgestellte URLs sind dynamische Werte, daher verwenden sie eine kleine `dataSetter`. Normale Beispieldaten bleiben in der gewählten Lektion `_data.tytx`. Siehe auch `gallery_urls`/`galleryUrls` Das Mapping ermöglicht es auch dem Documentation Exporter, seine eigenständigen Seiten-URLs bereitzustellen.

Verwenden Sie die drei Steuerelemente links vom Kartentitel zum Drehen, Zoomen und Schichten. Das Kreuz auf der rechten Seite entfernt diese Karte und ihren Layout-Eintrag; andere Karten behalten ihre Live-Inhalte. Der Zähler folgt dem Layout-Bag. Neu hinzugefügte Karten haben neue Schlüssel, sodass das Hinzufügen nach dem Entfernen eine verbleibende Karte nicht ersetzt.

## Feldbezeichnungen

`lbl` deklariert die sichtbare Bezeichnung und verknüpft sie mit der Eingabe über die gemeinsame Labelbox. Kein separates HTML-Label oder wiederholter ARIA-Name ist erforderlich.
