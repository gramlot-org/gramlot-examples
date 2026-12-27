# Registerkarten

**Probieren Sie das aus:** Geben Sie einen eintragigen Kundennamen ein, wechseln Sie zu Notizen und kehren Sie zurück. Der ungültige Entwurf bleibt im gleichen Feld; der akzeptierte Datenwert ändert sich nicht.

## Wechsel und dann schließen

Jedes Kind deklariert ein `pageName` und ein `title`:

```python
tabs = pane.tabContainer(selectedPage="^.page", height="240px")
customer = tabs.contentPane(pageName="customer", title="Customer")
customer.textbox(value="^.name", lbl="Name")
```

Das Wechseln von Registerkarten blendet ein Panel aus, ohne seine Steuerelemente oder unvollendete Bearbeitungen zu verwerfen. Das Schließen eines `closable=True` Panels entfernt seine Source und Steuerelemente. Diese Vorgänge sind unterschiedlich: keiner löscht automatisch den Datensatz.

Schreiben Sie etwas in **Notizen**, wechseln Sie weg und kehren Sie zurück. Schließen Sie dann Notizen. Die
**Gespeicherte Notizen** Zeile behält den Text. Laden Sie neu, um das geschlossene Panel zu erstellen.

## Optionen

Der eingeklappte **Optionen** Bereich steuert den Hauptarbeitsbereich:

- **Ausgewählte Seite** ändert die gebundene `selectedPage`; Klicks auf Registerkarten aktualisieren sie ebenfalls.
  `selected` meldet den nullgestützten Index.
- **Präsentation** wählt geformte Registerkarten oder eine Unterstreichung. **Registerkartenposition** wählt
  oben, unten, links oder rechts. **Ausrichtung** positioniert Beschriftungen entlang dieser Seite.
- **Ungelesene Nachrichten**, **Abzeichenfarbe** und **Notizensymbol** aktualisieren die Registerkarte auch wenn
  ihr Panel ausgeblendet ist.
- **Schließen von Notizen verhindern** macht `onClose` Schließung verweigern. Schalten Sie es aus, um zu schließen.

**Verschachtelte Grenze** zeigt, dass eine Registerkarte ein anderes Layout enthalten kann: Ändern Sie die Größe der Werkzeugregion, reduzieren Sie seinen Schubkasten, oder bearbeiten Sie den gleichen akzeptierten Kundennamen.

## Ereignisse und visuelles Nachschlagewerk

**Inspizieren Sie Containerereignisse** meldet Ausblendung, Anzeige, Auswahl, Schließung und Schließung. Controller zeichnen diese Meldungen in Daten auf; gewöhnliche Registerkartenwechsel erfordern keinen Anwendungscontroller.

**Vergleichen Sie Registerkartenarten, -positionen und -ausrichtung** enthält die erweiterte Referenz: 8 Karten für zwei Arten auf vier Seiten, dann 6 für horizontale/vertikale Ausrichtung. Alle bleiben funktionierende Editoren. Ihre Auswahl ist unabhängig, während ihre Felder relative Datenpfade teilen. Linke/rechte Streifen behalten ihren Text horizontal. Wenn ein Streifen zu kurz ist, scrollen seine Beschriftungen.

## Lesen Sie den Code

`main` setzt Optionen, Arbeitsbereich, Ereignisbericht und Referenz zusammen. Die drei Arbeitsbereichspanels haben separate Methoden. `variant_card` wird von zwei Schleifen wiederverwendet: Es gibt keine 14 kopierten Paneldefinitionen. Sie können mit `workspace` und seinen drei Panel-Methoden beginnen; die anderen Methoden demonstrieren optionales Verhalten.

`02-tabs_data.tytx` liefert Beispielwerte. Interface `default` Attribute initialisieren die Optionen; Bindungen behandeln spätere Änderungen. Alle 14 Referenzkarten und der Hauptarbeitsbereich behalten ihre ursprünglichen Funktionen.
