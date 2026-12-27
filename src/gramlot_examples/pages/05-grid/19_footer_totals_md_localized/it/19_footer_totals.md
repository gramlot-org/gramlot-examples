# Totali nel piè di pagina

Una riga nel piè di pagina somma le colonne. `footer='Totals'` visualizza la riga con una didascalia, mentre `totalize=True` su una colonna somma il suo campo.

## Prova

- Leggi il piè di pagina: la quantità totale e il totale dell'ordine, formattati con
  `footer_format='0.00'`.
- Sotto la griglia, **Totale ordine** è un elemento della pagina che legge la stessa somma da
  `^.totalize.total` in Data.
- Cerca `lamp`. La griglia mostra due righe, ma il piè di pagina e il totale della pagina
  non cambiano: i totali includono tutte le righe dello store, non solo quelle visualizzate.
- Apri Inspector e trova `sample.totalize`. La griglia scrive un percorso per ogni
  colonna totalizzata.

## Leggi il codice

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', footer='Totals', searchOn=True, height='340px')
s.column('quantity', dtype='L', totalize=True)
s.column('total', dtype='N', formula='quantity * price', calculated=True,
         totalize=True, footer_format='0.00')
main_content.div().span('^.totalize.total', dtype='N', format='0.00')
```

`footer=True` mostra la riga senza didascalia. `totalize=True` pubblica la somma in
`.totalize.<field>` rispetto a Source della griglia. Un valore di testo, `totalize='.summary.done'`,
fornisce un altro percorso Data. I totali vengono pubblicati anche quando non è mostrata alcuna riga nel piè di pagina.
I valori booleani contano come 0 e 1.

`footer_value` imposta un testo fisso nel piè di pagina per una colonna. Un totale che non può essere
calcolato viene pubblicato come null e mostrato come un trattino, con l'errore come tooltip.
I totali delle righe filtrate non vengono pubblicati.
