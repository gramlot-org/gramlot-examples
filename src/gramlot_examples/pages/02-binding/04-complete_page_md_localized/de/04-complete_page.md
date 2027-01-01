# Eine vollständige Seite gesteuert durch Data

**Probieren Sie das:** Bearbeiten Sie die gebundenen Steuerelemente der Seite und verfolgen Sie die wiederholten Werte auf der vollständigen Seite. Vergleichen Sie diese Live-Version mit der früheren statischen Seite.

Die Ereignisseite von **Eine vollständige Seite** folgt nun gemeinsamen Daten. Ändern Sie einen Wert und sehen Sie ihn an mehreren Stellen aktualisiert werden. Sie erfahren, wie Sie eine vorhandene Seite interaktiv gestalten und gleichzeitig ihre Struktur beibehalten.

**Verwendet:** Source, Data, Zeiger und natives Binding. Keine Endpunkt-Aufrufe.

<details>
<summary>Weitere Details</summary>

**Ziel:** Revisieren Sie die Ereignisseite mit gemeinsamen Daten, die mehrere Ziele steuern.

**Vor dieser Lektion:** [e12 · Vollständige Seite](../00-html_svg/04-page_composition/03-complete_page.md), [b05 · Kontrollkästchen und Optionsschaltfläche](02-editing/02-checkbox_radio.md), [b06 · Stil und Sichtbarkeit](03-presentation/01-style_and_visibility.md), [b10 · SVG-Formen mit Binding](03-presentation/03-svg_shapes.md).

## Seite lesen

Das `event` Data-Datensatz steuert den Titel, die Sichtbarkeit des Sprechers, die Kartenauswahl und die FAQ. `html_main`, gespeichert in `main_content`, ist die HTML-Orientierungshilfe.

```python
header.h1("^.title", id="title")
header.textbox(lbl="Event title", value="^.title", live=True, id="title-field")
# In the hero:
hero.p("^.title")
```

Ein Sprechermarkierungsflag steuert die Planungszeile und die Sprecherkarte. Die gemeinsame Sitzung hat keinen Sichtbarkeitszeigers und bleibt sichtbar. Optionsschaltflächen-Boolesche Werte steuern die Kartenringe; beide FAQ-Offenbarungen binden `open` an ein Flag.

Python erstellt Source auf dem Server; sein JavaScript-Pendant erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindings, Aktionen und jegliche Logik werden im Browser ausgeführt; Python-Zeichenfolgen mit JavaScript werden nicht von Python ausgeführt.

## Versuchen Sie es und prognostizieren Sie das Ergebnis

1. Ereignistitel bearbeiten: Überschrift und Heldentext ändern sich zusammen.
2. Deaktivieren Sie Sitzungen von Theo: Seine Solo-Zeile und Karte werden unsichtbar, behalten aber den Platz; die gemeinsame Sitzung bleibt bestehen.
3. Wählen Sie Saal: Sein Ring erscheint und Studios verschwindet. Markieren Sie Alle Antworten öffnen: beide FAQ-Antworten öffnen.

## Ändern Sie es und überprüfen Sie selbst

In `04-complete_page_data.tytx`, ändern Sie `event.title` und setzen Sie `event.show.theo` auf false.

**Antwort:** beide Titeldestinationen erhalten den neuen Wert und beide Theo-Destinationen werden unsichtbar. Sie ändern die anfänglichen Daten einmal für jedes Konzept, nicht jeden betroffenen Source-Knoten.

## Das gleiche Beispiel über Phasen hinweg

**Früher e12:** Zeitplan, Karten und FAQ sind statisch, und die Karte hat keine Auswahl.

**Später 0.2.0:** `visible="^.show.theo"` kann für beide Theo-Destinationen wiederverwendet werden; `open="^.faq_open"` steuert beide Antworten. Eine Reihe deklarativer Zeiger ersetzt separate Aktualisierungsroutinen pro Destination. Der Titel wird absichtlich im Hero wiederverwendet, dessen früherer statischer Beschreibung sich unterschied. Die Seite lässt auch den früheren Highlights-Abschnitt weg: Dies ist eine Unterrichtsvariante, keine pixelgenaue Neuschrift.

## Einschränkungen und nächster Schritt

Die Karte hat keinen Routing-Service. Das manuelle Umschalten einer nativen Disclosure wird nicht als Write-Back zu `.faq_open`deklariert; das gemeinsame Kontrollkästchen ist die State-Control-Demonstration. Es wird kein Server-Save oder Booking durchgeführt.

Fahren Sie fort mit [c01 · Formula](../03-controllers/01-logic/01-formula.md). Die [Data-Binding-Anleitung](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) erläutert den vollständigen Vertrag.

**Beispieldaten:** `04-complete_page_data.tytx` stellen die initiale Bag in Python und JavaScript bereit. Interface-Standards initialisieren den UI-Zustand; Bindungen handhaben spätere Bearbeitungen.

</details>
