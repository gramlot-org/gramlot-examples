# Komposition und Wiederverwendung

Python-Seiten sind gewöhnlicher Python-Code. Methoden, Funktionen, Importe und Schleifen ermöglichen es Ihnen, eine nützliche Oberfläche aus kleinen, lesbaren Blöcken zu erstellen. JavaScript-Seiten verwenden dasselbe Kompositionsmodell mit Funktionen und Modulimporten.

Beginnen Sie mit **Color Maker: ein Block, drei Kontexte**. Es erstellt einen RGB-Editor dreimal, für Hintergrund, Text und Schatten. Jede Instanz erhält einen anderen
`datapath`; der Block selbst kennt nur relative Pfade wie `^.red` und `.rgb`.

## Was macht einen Block wiederverwendbar?

- Übergeben Sie den übergeordneten Source-Knoten an die Funktion: Er bestimmt, wo sich der Block befindet.
- Binden Sie lokale Werte mit relativen Pfaden: Das übergeordnete Element bestimmt, welche Data es verwendet.
- Übergeben Sie sichtbare Unterschiede als Argumente, wie einen Titel und Startwerte.
- Vermeiden Sie feste DOM-IDs und absolute Data-Pfade innerhalb des Blocks.

Unterschiedliche Datenpfade ergeben unabhängige Werte. Der gleiche Datenpfad teilt Werte absichtlich. Keines erstellt einen neuen Widget-Typ oder erfordert die Registrierung einer Collection. Eine Collection wird benötigt, wenn Sie neue Runtime-Komponenten bereitstellen, nicht einfach um eine Funktion wiederzuverwenden, die bestehende Source-Knoten erstellt.

## Verschieben Sie eine Methode in ein Modul

Extrahieren Sie `color_rgb(self, pane, title, rgb)` von Color Maker in
`mywidgets.py`, entfernen Sie `self`, und behalten Sie seinen Rumpf unverändert. Verwenden Sie dann gewöhnliches Python:

```python
from gramlot import Page as BasePage
from mywidgets import color_rgb

class Page(BasePage):
    def main(self, root):
        for name in ("first", "second", "third"):
            color_rgb(root.section(datapath=name), name, (128, 128, 128))
```

`mywidgets` muss in der Python-Serverumgebung importierbar sein, wie jedes andere Python-Modul. Dies ist Projektcode, kein von Gramlot bereitgestelltes Modul. Die Umgebung enthält die `inputs` Collection, die von diesem Helper verwendet wird; die Seite wiederholt diese Deklaration nicht. Wenn Sie auch das Aussehen von Color Maker wiederverwenden, beziehen Sie dessen CSS in Ihre Seitenressourcen ein.

In JavaScript exportieren Sie die entsprechende `colorRgb(pane, title, rgb)` Funktion aus einem Modul und importieren Sie sie im Page-Modul. Halten Sie seine Collection- und CSS-Abhängigkeiten ebenfalls explizit. Eine benutzerdefinierte Browser-Logic-Klasse ist nicht erforderlich: Vorhandene Schieberegler, Bindings, eine dataFormula und die kurze Random-Button-Aktion bieten sein Verhalten.

In Color Maker besitzt die schwebende Palette die Auswahl und ihre einzige Random-Aktion. Der extrahierte RGB-Helper benötigt keinen von beiden: Er erhält immer noch nur seinen übergeordneten Element, Titel und anfängliche Kanäle. Die vollständige Seite lädt auch `layout` für `floatingPane`.

## Animieren Sie das gleiche reaktive Modell

**Sieb des Eratosthenes** fügt Zeit zum Modell hinzu: Ein Controller-Timer ruft einen Algorithmenschritt auf, dieser Schritt aktualisiert Data, und Bindings ändern das Gitter. Manual Step und zeitgesteuerte Wiedergabe rufen dieselbe Methode auf. Start, Pause und Reset machen diese Trennung sichtbar; die Lektion erläutert das Timer-Intervall und seinen Lebenszyklus.
