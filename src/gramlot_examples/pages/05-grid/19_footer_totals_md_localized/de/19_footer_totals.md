# Fußzeilensummen

Eine Fußzeile summiert Spalten. `footer='Totals'` zeigt die Zeile mit einer Beschriftung, und
`totalize=True` summiert auf einer Spalte ihr Feld.

## Probieren Sie es aus

- Lesen Sie die Fußzeile: die Gesamtmenge und die Bestellsumme, formatiert mit
  `footer_format='0.00'`.
- Unter dem Raster, **Bestellsumme** ist ein Seitenelement, das dieselbe Summe aus
  `^.totalize.total` in Data liest.
- Suchen Sie nach `lamp`. Das Raster zeigt zwei Zeilen, aber die Fußzeile und die Seitensumme
  ändern sich nicht: Summen erfassen jede Zeile des Speichers, nicht nur die angezeigten.
- Öffnen Sie Inspector und suchen Sie `sample.totalize`. Das Raster schreibt einen Pfad für jede
  summierte Spalte.

## Lesen Sie den Code

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', footer='Totals', searchOn=True, height='340px')
s.column('quantity', dtype='L', totalize=True)
s.column('total', dtype='N', formula='quantity * price', calculated=True,
         totalize=True, footer_format='0.00')
main_content.div().span('^.totalize.total', dtype='N', format='0.00')
```

`footer=True` zeigt die Zeile ohne Beschriftung. `totalize=True` veröffentlicht die Summe für
`.totalize.<field>` relativ zur Grid Source. Ein Textwert, `totalize='.summary.done'`, gibt einen weiteren Data-Pfad an. Summen werden auch veröffentlicht, wenn keine Fußzeile angezeigt wird. Boolesche Werte zählen als 0 und 1.

`footer_value` legt einen festen Fußzeilentext für eine Spalte fest. Eine Summe, die nicht berechnet werden kann, wird als Null veröffentlicht und als Bindestrich mit dem Fehler als Tooltip angezeigt. Summen gefilterter Zeilen werden nicht veröffentlicht.
