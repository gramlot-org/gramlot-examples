# Visueller Editor

## Probieren Sie es aus

Öffnen **Beispiele → Tools → Visueller Editor**. Dies ist ein Vollseiten-Tool.

1. Öffnen **Katalog**, wählen **Gramlot**, suchen nach `tabContainer`und ziehen Sie es auf `pageRoot` in Source.
   Die Symbolleiste durchsucht jeweils eine Root. Wählen Sie **HTML** oder **SVG** um die
   Abfrage dort wiederzuverwenden. Um einen Kreis zu zeichnen, ziehen Sie `svg` auf `pageRoot` und `circle` auf diesen SVG-Knoten.
2. Legen Sie ab `formlet` auf dem neuen Container. Geben Sie den erforderlichen Reitertitel ein und wählen Sie **Einfügen**.
3. Wählen Sie das Formlet. In **Eigenschaften → Container**, ändern Sie seinen Titel oder Seitennamen.
   Weitere Eigenschaftsreiter behandeln Stile, Verhalten und Validierung. Änderungen aktualisieren Source.
4. Fügen Sie ein Textfeld hinzu. Klicken Sie es in der Vorschau an, um es auszuwählen, und geben Sie normal ein;
   Befehlsschaltflächen und Links werden ausgewählt, ohne ihre Aktionen auszuführen.
5. Trennen Sie eine Seitenleistenregion mit ihrem Symbol ab; schließen Sie sein Floating, um es wieder anzudocken.
   Source, Data, Bindings und Eingabeinstanzen bleiben gleich.
6. Laden Sie Source herunter oder kopieren Sie es, wählen Sie Neu und öffnen Sie dann die gespeicherte `.grmlt`.
   Ungültige Dateien lassen das aktuelle Design intakt.

Der Source-Baum inspiziert pageRoot; der Data-Baum inspiziert die echten Data der Seite, ausgenommen reservierte `__editor` Status. Beide haben die native Suche des Baums. Ein nicht leeres `data_root` / `dataRoot` begrenzt den Editor auf einen bestimmten Data Bag.

## Lesen Sie den Code

Python und JavaScript stellen jeweils `VisualEditor` in einer Hauptmethode zusammen und machen
`SourceImport` durch den gemeinsamen Upload-Vertrag verfügbar. Die Umgebung liefert die Sammlungen. Wiederverwendbares Verhalten ist `VisualEditorLogic`nicht duplizierter Seitencode. Widget- und übergeordnete Metadaten liefern die Eigenschaftsformulare. Nur erforderliche Einfügungsparameter werden vor der Erstellung eingegeben; optionale Parameter bleiben danach bearbeitbar.

Herunterladen und Kopieren von Source enthalten dasselbe `.grmlt` Dokument: den pageRoot Source-Block, dann den Seiten-Data-Block, wenn Data nicht leer ist. Sie schließen UI-Status, Sammlungen, benannte Logic und `__editor`aus. Neu löscht das bearbeitete Dokument und seine Data und behält dabei die Editor-Steuerungen bei. Öffnen akzeptiert eine `.grmlt` Datei von bis zu 5 MiB und ersetzt die Source und die Seiten-Data. Öffnen Sie nur vertraute Source, da ihr Verhalten ausgeführt werden kann.

## Optionaler Code und Chat

Ein Host kann ein Python- oder JavaScript-Dokument konfigurieren und das Code-Panel anhängen. Änderungen bleiben Entwurf, bis explizit gespeichert wird. Revision und Syntaxprüfungen schützen vor dem Überschreiben einer geänderten Datei. Vorschau führt die gespeicherte Page.main aus; sie installiert keine Ziel-Endpoints oder begleitende Logic. Die gewöhnliche Galerie hat keine konfigurierte Datei und aktiviert nicht Remote Edit.

Der optionale Python-Chat-Launcher setzt denselben Editor mit ChatPane zusammen. Die Anbieter-Konfiguration wird separat bereitgestellt; Chat bearbeitet den Entwurf, speichert nie implizit.

## Grenzen

Das Verschieben eines Source-Zweigs erstellt das verschobene Steuerelement neu; das Abhängen eines Panels verschiebt nur dessen DOM. Die Wurzel kann nicht verschoben werden, Zyklen und inkompatible Ziele werden abgelehnt. Resolver-gestützte Knoten können nicht verschoben werden. Rückgängigmachen/Wiederherstellen und Neuordnung von Geschwistern sind nicht implementiert. Skalar-/Enum-Property-Editoren decken nicht alle Objekt-/Callback-Typen ab. Nicht unterstützte Werte werden beibehalten, nicht stillschweigend konvertiert. HTML-Attribute ohne Metadaten stellen gängige Stile und Textinhalte bereit; dies ist keine vollständige HTML-IDE.

WebKit automatische Größenänderung der unteren Region bleibt ein bekannter Layout-Mangel. File-Origin-Worker-Uploads behalten auch die dokumentierte WebKit-Dateilesebeschränkung. Chromium-Dateiexport und WebKit über HTTP verwenden den gemeinsamen Uploader ohne Fallback.
