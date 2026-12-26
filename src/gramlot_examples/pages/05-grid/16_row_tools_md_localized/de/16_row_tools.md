# Zeilenwerkzeuge · hinzufügen, duplizieren und löschen

Drei weitere Schalter von `frameGrid` ändern die Zeilen des Speichers Bag:
`addrow`, `duprow` und `delrow`. Sie benötigen eine editierbare Spalte und `duprow` und
`delrow` benötigen auch einen Auswahlmodus. `gridsemaphore` zeigt den Bearbeitungsstatus an.

## Probieren Sie es

- Auswählen **Zeile hinzufügen**. Am Ende wird eine Zeile mit der Beschreibung angezeigt `New item` und
  Menge 1, die Werte von `addrow_defaults`. Doppelklicken Sie auf eine Zelle, um sie zu bearbeiten.
- Wählen Sie zwei Zeilen aus (Strg/Cmd+Klick) und wählen Sie **Duplizieren**. Jede ausgewählte Zeile wird
  in eine neue Zeile mit einer neuen Identität kopiert.
- Wählen Sie eine Zeile aus und wählen Sie **Löschen**. Die ausgewählten Zeilen werden entfernt.
- Beobachten Sie die **Fehler** und **Änderungen** Zähler am Ende der Symbolleiste. Das Hinzufügen,
  Duplizieren oder Löschen einer Zeile erhöht **Änderungen**; ein ungültiger Wert in einer bearbeiteten
  Zelle erhöht **Fehler**.

## Lesen Sie den Code

```python
frame = main_content.frameGrid(
    datapath='sample', storepath='.rows', rowMode='attributes',
    selectionMode='multi', addrow=True,
    addrow_defaults={'description': 'New item', 'quantity': 1},
    duprow=True, delrow=True, gridsemaphore=True, height='340px')
```

Jedes Werkzeug ist ein Symbolleisten-Befehl des `grid` Namensraums: `grid:addrow`,
`grid:duprow` und `grid:delrow`. Sie ändern die Zeilen-Bag, daher sehen Formeln, Summen und die Bearbeitungssitzung die neuen Zeilen wie jede andere Änderung.

`gridsemaphore=True` fügt ein `editingStatus` zur Symbolleiste hinzu. Der Rahmen wird zum Formular, dessen Sitzung das Gitter verwendet, daher benötigt der Rahmen sein eigenes `datapath`; hier ist es
`sample`. Ohne eine editierbare Spalte oder ohne einen Auswahlmodus für `duprow` und
`delrow`meldet das Gitter einen Fehler bei der Konfiguration. Das Neuladen des Beispiels stellt die Beispieldaten wieder her: Nichts wird in einer Datenbank gespeichert.
