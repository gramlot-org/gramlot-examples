# Gramlot-Beispiele

Erlernen Sie das aktuelle Framework, indem Sie ein Konzept nach dem anderen aufbauen: Source, Data, HTML/SVG, Eingabekomponenten, Data Binding, Verhalten und Container. Die Reihenfolge der Lektionen folgt Lernvoraussetzungen, nicht der Veröffentlichungschronologie.

## Ein Weg durch die Lektionen

| Thema | Hier beginnen |
| --- | --- |
| [HTML und SVG](00-html_svg/README.md) | HTML-Tags und SVG, deklariert über Source. |
| [Felder und Eingabe-Widgets](01-inputs/README.md) | Erweiterte Felder, typisierte Werte und gemeinsame Validierung. |
| [Data und Bindings](02-binding/README.md) | Pfade, Standardwerte und reaktive Werte. |
| [Logik, Aktionen und Ereignisse](03-controllers/README.md) | Formeln, Logik und Ereignisse. |
| [RPC und Datenaustausch](04-rpc/README.md) | Serveraufrufe, Remote Source und langsam geladene Data. |
| [Container und Layout](05-containers/README.md) | Regionen, Registerkarten, Fenster und Tray-Arbeitsbereiche. |
| [Menüs und Symbolleisten](05-menus/README.md) | Eine Befehlshierarchie, mehrere Darstellungen. |
| [Raster](05-grid/README.md) | Progressive Bag-Raster-Beispiele, von einfachen Spalten bis zu einem vollständigen FrameGrid. |
| [Dokument- und Code-Editoren](06-editors/README.md) | Dokumentinhalte, Bearbeitung und Vorschau. |
| [Werkzeuge](07-tools/README.md) | Inspizieren und verfassen Sie Source; Python fügt eine Beispiel-IDE hinzu. |
| [Grouplets](09-grouplets/README.md) | Remote-Fragmente, separate Instanzen und verschachtelte Inhalte. |
| [Komposition und Wiederverwendung](08-composition/README.md) | Wiederverwenden Sie kleine Hilfsfunktionen unter verschiedenen Datenpfaden. |
| [Echtzeit](10-realtime/README.md) | Streaming-Beispiele und Mikrofonanalyse in Data und Diagrammen (eine Demo, aufgelistet unter Echtzeit-, Server- und KI-Demos). |

Die Navigation gruppiert diese Themen auf ihrer Root-Ebene: Grundlagen, Felder und Eingaben, Data, Logik und RPC, Container und Layout, Symbole und Symbolleisten, Raster, Diagramme, Editoren und Werkzeuge, Komposition, dann die Demos.

Jede Lektion sagt, was zu beobachten ist, und liefert vollständigen Python- und JavaScript-Quellcode. Beginnen Sie mit ihrem kleinen Beispiel, ändern Sie einen Wert, vergleichen Sie dann das sichtbare Ergebnis mit Source und Data. Das gleiche Konzept kann in einer reichhaltigeren Komposition wiederkehren.

## Führen Sie hier ein Beispiel aus

Lesen Sie die Lektion und verwenden Sie dann ihren eingebetteten Gramlot-Spielplatz. Öffnen Sie ihn in einem separaten Tab für einen größeren Arbeitsbereich. Die Inspector-Schaltfläche zeigt seine Data und Source. Der Dokumentations-Build exportiert echte JavaScript Page/Logic-Module durch den Standard-Serverless-Exporter; er führt keinen Python-Webserver in Read the Docs aus. Der Python-Quellcode zeigt die gleichwertigen Autorisierungsdeklarationen.

Verwenden Sie die lokale Python-Galerie für Python-Endpunkte, Dateisystem-Features und Beispiele, die einen aktiven Python-Host erfordern. Ein Browser Worker kann seine eigenen exportierten JavaScript-Handler ausführen; er bietet keinen Secret Store oder Datenbankverbindung.

## Galerie verwenden

Wählen Sie eine Lektion im Navigationsbaum. **Beispiel** zeigt die laufende Seite;
**Beschreibung** beschreibt, was Sie versuchen sollten. **Code** zeigt die Authoring-Quelle. Ziehen Sie die Registerkarte aus dem Strip, um die Quelle in einem schwebendem Fenster zu lesen. In **Einstellungen → Erscheinungsbild → Stil**, vergleichen Sie Standard, Blueprint und Pillow. Das Ändern des Basis-Designs behält die eingegebenen Daten.

Das Schließen eines Bereichs oder das Wechseln von Registerkarten erhält die Steuerelemente gemäß dem Vertrag des Besitzer-Containers. Application Save/Cancel-Semantik bleibt Anwendungslogik.

## Eine Komponente nachschlagen oder das Framework erweitern

Siehe die [Checkliste zur Feature-Abdeckung](../../../docs/035-feature-coverage.md) für das, was die Lektionen lehren, was nur verwendet wird und was noch fehlt. Die Präsenz im Katalog ist kein Beweis dafür, dass ein Beispiel einfach oder vollständig getestet ist.

- [Widget- und Parameterreferenz](https://gramlot.readthedocs.io/en/latest/docs/public/345-widget-reference.html): Deklarationen, Standardwerte, Bindungen und Sammlungen.
- [Komponenten und Sammlungen](https://gramlot.readthedocs.io/en/latest/docs/public/340-components-and-collections-guide.html): JS-Definitionen, generierte Python-Deskriptoren, Ressourcen und Überrides.
- [Menüs, Symbolleisten, Frames und Fenster](https://gramlot.readthedocs.io/en/latest/docs/public/350-menus-toolbars-and-windows.html): gemeinsame Befehle und Fensterkomposition.
- [Designs und CSS](https://gramlot.readthedocs.io/en/latest/docs/public/096-themes-and-css.html): Dichte, Palette, Beschriftungen und gemeinsame Token.

Verwenden Sie übereinstimmende Core-, Beispiel- und Host-Pakete, wenn Sie eine lokale Installation mit diesem Handbuch vergleichen. Historische Engineering-Datensätze sind nicht der Lernpfad.

## Setup und Verwendung

Das [Python-Server-Handbuch](https://gramlot-py-server.readthedocs.io/en/latest/)
und [JavaScript-Server-Handbuch](https://gramlot-js-server.readthedocs.io/en/latest/)
enthält Installation und Start. Dieses Paket stellt die Seiten, Galerie und den Katalog bereit und ist von dem Gramlot-Core abhängig; es enthält keinen Web-Server.

Jede gemeinsame Lektion hat `.py`, `.js` und `.md` Dateien und optional `.css`. JavaScript-Module exportieren Page und Logic; Python-Seiten verwenden die Browser Logic erneut. Endpunkte, Remote-Fragmente und benannte Methoden folgen den gemeinsamen Gramlot-Verträgen.

## Aktuelle Unterrichtsgrenzen

Die Beispiele sind Lernwerkzeuge, keine vollständigen Geschäftsanwendungen. Sie bieten keine Anmeldungsrichtlinie, Datenbankpersistenz oder ein Record/Form-Framework. Überprüfen Sie die Endpunktanforderungen der Lektion und die ausgewählte Umgebung. Inline-JavaScript-Beispiele erfordern auch eine kompatible CSP; eine reine Named-Logic-Bereitstellung muss Named Logic verwenden, anstatt einfach die Inline-Ausführung zu aktivieren.
