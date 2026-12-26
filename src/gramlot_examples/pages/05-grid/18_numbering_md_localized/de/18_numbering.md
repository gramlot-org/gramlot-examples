# Nummerierung und laufende Summen

Drei Formeln werden nicht in den Zeilen gespeichert. Jedes Gitter berechnet sie in seinen eigenen sichtbaren Zeilen in seiner eigenen Reihenfolge:

- `#` ist die Zeilennummer ab 1.
- `+=total` ist die laufende Summe von `total`.

`%=total` unterscheidet sich: es ist der prozentuale Anteil jeder Zeile an der Spaltensumme über alle Zeilen, und es wird wie eine normale Formel in die Zeile Bag geschrieben.

## Probieren Sie es aus

- Lesen Sie die **#** Spalte und die **Laufende** Spalte: die laufende Summe wächst
  Zeile für Zeile und endet bei der Auftragssumme.
- Sortieren Sie Stückpreis absteigend. Die Nummern beginnen in der neuen Reihenfolge wieder bei 1 und die
  laufende Summe akkumuliert in dieser Reihenfolge.
- Geben Sie `lamp` in das Suchfeld ein. Die zwei sichtbaren Zeilen sind nummeriert 1 und 2 und die
  laufende Summe beginnt neu. Die Zellen dieser zwei Spalten haben einen anderen
  Hintergrund: sie nummerieren nur die sichtbaren Zeilen. Die Zeilenkopfnummern eines
  Gitters mit `rowHeaders=True` verhalten sich genauso.
- Löschen Sie die Suche. Die Nummern kehren zu 1..8 zurück und der Hintergrund verschwindet.
- **% der Summe** ändert sich nicht bei der Suche: es erfasst jede Zeile.

Sortieren oder Suchen nach `#` oder nach der laufenden Summe ist ein Fehler, da diese Werte von der Reihenfolge abhängen und keine gespeicherten Felder sind; das Klicken auf ihre Kopfzeilen sortiert nicht.

## Lesen Sie den Code

```python
s.column('position', name='#', formula='#')
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('running', dtype='N', formula='+=total')
s.column('share', dtype='N', formula='%=total', calculated=True)
```

Eine Formel, die von einem Ansichtswert abhängt, ist auch ein Ansichtswert. Der unterschiedliche Hintergrund ist die Design-Farbe `--gramlot-grid-filtered-numbering-background`. Zwei Gitter auf den gleichen Zeilen würden jeweils ihre eigene Nummerierung anzeigen.
