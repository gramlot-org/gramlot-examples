# Formule di riga · totali, IVA e catene

Una colonna con un `formula` calcola il proprio campo per ogni riga e scrive il risultato
nel Bag della riga. Le righe dell'ordine qui sotto calcolano il totale della riga, l'importo dell'IVA e
l'importo lordo.

## Prova

- Modifica la Quantità in una riga e spostati fuori dalla cella. Il Totale, l'importo dell'IVA e il Lordo si aggiornano
  in quella riga.
- Modifica **IVA %** sopra la griglia mentre scrivi (`live=True`). L'importo dell'IVA e l'importo
  lordo di ogni riga si aggiornano; i Data della pagina `sample.vat` sono l'input.
- Modifica il Prezzo unitario. Totale, poi importo dell'IVA, quindi Lordo vengono ricalcolati in quest'
  ordine.
- Apri l'Inspector: i risultati delle formule vengono scritti nei nodi delle righe, quindi qualsiasi altra griglia o modulo sulle stesse righe li vede.

## Leggi il codice

```python
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('tax', dtype='N', formula='total * vat / 100',
         formula_vat='^.vat', calculated=True)
s.column('gross', dtype='N', formula='total + tax', calculated=True)
```

I nomi delle formule si riferiscono ai campi delle righe e ai parametri `formula_<name>`. `formula_vat`
scritto `^.vat` viene ricalcolato quando quei Data cambiano; `=path` leggerebbe il valore corrente
senza attivare il ricalcolo, mentre qualsiasi altro valore è un valore letterale. Il percorso è relativo
al contenitore `datapath`, in questo caso `sample`.

Le colonne formano una catena: `gross` dipende da `tax`, che dipende da `total`. La
griglia le valuta nell'ordine delle dipendenze, ovunque siano dichiarate, e rifiuta i
cicli. `calculated=True` calcola la formula quando la griglia viene configurata; altrimenti
la esegue per la prima volta quando cambia una dipendenza.

I prezzi e l'IVA sono Decimal esatti (`dtype='N'`). Le formule qui sono semplici
operazioni aritmetiche, quindi vengono valutate senza compilare codice e mantengono la precisione dei Decimal. Una formula
viene ricalcolata quando un valore confermato raggiunge il Bag, non mentre si sta digitando
una bozza. Sono possibili anche altre espressioni JavaScript; vengono eseguite solo
da un `struct` inline e richiedono una pagina che consenta la valutazione inline.
