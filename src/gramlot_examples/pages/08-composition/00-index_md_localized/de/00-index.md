# Komposition und Wiederverwendung

Python-Seiten sind gewöhnlicher Python-Code. Methoden, Funktionen, Importe und Schleifen ermöglichen es Ihnen, eine nützliche Oberfläche aus kleinen, lesbaren Blöcken aufzubauen. JavaScript-Seiten verwenden dasselbe Kompositionsmodell mit Funktionen und Modulimporten. Öffnen Sie **Grouplets** um wiederverwendbare Widget-Gruppen zu erkunden.

Beginnen Sie mit **Color Maker: ein Block, drei Kontexte**. Es erstellt einen RGB-Editor dreimal für Hintergrund, Text und Schatten. Jede Instanz erhält ein anderes
`datapath`; der Block selbst kennt nur relative Pfade wie `^.red` und `.rgb`.

## Was macht einen Block wiederverwendbar?

- Übergeben Sie den übergeordneten Source-Knoten an die Funktion: Er bestimmt, wo sich der Block befindet.
- Binden Sie lokale Werte mit relativen Pfaden: Das übergeordnete Element bestimmt, welche Daten es verwendet.
- Übergeben Sie sichtbare Unterschiede als Argumente, wie einen Titel und Startwerte.
- Vermeiden Sie feste DOM-IDs und absolute Data-Pfade innerhalb des Blocks.

Verschiedene Datenpfade ergeben unabhängige Werte. Der gleiche Datenpfad teilt Werte absichtlich. Keiner erstellt einen neuen Widget-Typ oder erfordert die Registrierung einer Sammlung. Eine Sammlung ist erforderlich, wenn Sie neue Runtime-Komponenten beitragen, nicht einfach um eine Funktion wiederzuverwenden, die vorhandene Source-Knoten erstellt.

## Verschieben Sie eine Methode in ein Modul

Extrahieren Sie `color_rgb(self, pane, title, rgb)` aus dem Color Maker in
`mywidgets.py`, entfernen Sie `self`und behalten Sie seinen Text unverändert. Verwenden Sie dann gewöhnliches Python:

```python
from gramlot import Page as BasePage
from mywidgets import color_rgb

class Page(BasePage):
    def main(self, root):
        for name in ("first", "second", "third"):
            color_rgb(root.section(datapath=name), name, (128, 128, 128))
```

`mywidgets` muss in der Python-Server-Umgebung importierbar sein, wie jedes andere Python-Modul. Dies ist Projektcode, kein von Gramlot bereitgestelltes Modul. Die Umgebung enthält die `inputs` Sammlung, die dieser Helfer verwendet; die Seite wiederholt diese Deklaration nicht. Wenn Sie auch das Aussehen des Color Maker wiederverwenden, beziehen Sie sein CSS in Ihre Seiten-Ressourcen ein.

In JavaScript exportieren Sie die entsprechende `colorRgb(pane, title, rgb)` Funktion aus einem Modul und importieren Sie sie im Page-Modul. Halten Sie auch seine Sammlung und CSS-Abhängigkeiten explizit. Keine benutzerdefinierte Browser-Logic-Klasse ist erforderlich: vorhandene Schieberegler, Bindungen, eine dataFormula und die kurze Random-Button-Aktion bieten sein Verhalten.

Im Color Maker besitzt die schwebende Palette die Auswahl und ihre einzige Random-Aktion. Der extrahierte RGB-Helfer benötigt keine davon: Er erhält nur noch seinen übergeordneten Knoten, einen Titel und die ursprünglichen Kanäle. Die komplette Seite lädt auch `layout` für `floatingPane`.

## Animieren Sie das gleiche reaktive Modell

**Sieb des Eratosthenes** fügt dem Modell Zeit hinzu: Ein Controller-Timer ruft einen Algorithmus-Schritt auf, dieser Schritt aktualisiert Data und Bindings ändern das Gitter. Manual Step und zeitgesteuerte Wiedergabe rufen die gleiche Methode auf. Start, Pause und Reset machen diese Trennung sichtbar; die Lektion erläutert das Timer-Intervall und seinen Lebenszyklus.
