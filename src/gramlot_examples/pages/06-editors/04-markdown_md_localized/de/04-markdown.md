# Markdown-Editor

**Probieren Sie das aus:** Bearbeiten Sie eine Überschrift und vergleichen Sie Code, Vorschau und Rich Text. Die Ansichten nutzen das gleiche Markdown; verwenden Sie Code für komplexe Blöcke.

`codeMirror`, `markdownPreview` und `markdownEditor` an eine Markdown-Zeichenfolge binden. ProseMirror bearbeitet unterstützte Blöcke und bietet Fett, Kursiv, Code, Rückgängig und Wiederherstellen. Tabellen, eingebettetes HTML, Durchstreichung und Task-Listen-Blöcke behalten ihre Quelle als undurchsichtige Blöcke; verwenden Sie Code, um diese zu bearbeiten. Dokumente mit Frontmatter oder Referenzdefinitionen werden als ein Block beibehalten. Unterstützte Syntax wird nach Rich-Text-Bearbeitung normalisiert. Rückgängigmachen bis zum Ausgangszustand stellt die ursprüngliche Quelle exakt wieder her.

Die Vorschau rendert Markdown mit markdown-it und deaktiviertem HTML in einem isolierten iframe. Sie führt keine Seiten-Skripte aus. In der IDE arbeiten Speichern/Zurücksetzen und Tastatur-Speichern mit dem gleichen Dokument, und der Verlauf folgt der aktiven Ansicht.

Aktivieren **Eingebettetes HTML zulassen** um eingebettetes HTML in der Markdown-Vorschau zu rendern. Dies ist standardmäßig deaktiviert. Die aktivierte Ausgabe wird bereinigt, um Skripte und Event-Handler zu entfernen, und verwendet weiterhin einen isolierten iframe. Rich Text behält das ursprüngliche HTML als Quellblöcke; bearbeiten Sie deren Markup in Code. Das Umschalten dieser Option ändert das Dokument nicht und setzt den Rückgängig-Verlauf nicht zurück.

**Beispieldaten:** `04-markdown_data.tytx` stellt den initialen Bag in Python und JavaScript bereit. Schnittstellen-Standards initialisieren den UI-Status; Bindings handhaben spätere Bearbeitungen.
