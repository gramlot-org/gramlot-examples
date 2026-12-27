# Numerazione e somme progressive

Tre formule non vengono memorizzate nelle righe. Ogni griglia le calcola sulle proprie righe visibili, nel proprio ordine:

- `#` è il numero di riga, a partire da 1.
- `+=total` è la somma progressiva di `total`.

`%=total` è diverso: rappresenta la percentuale di ciascuna riga sul totale della colonna, calcolata su tutte le righe, e viene scritto nel Bag della riga come una formula normale.

## Prova

- Leggi la colonna **#** e la colonna **Somma progressiva**: la somma cresce riga per riga e termina con il totale dell’ordine.
- Ordina per prezzo unitario in ordine decrescente. I numeri ripartono da 1 nel nuovo ordine e la somma progressiva si accumula seguendo quell’ordine.
- Digita `lamp` nel campo di ricerca. Le due righe visibili vengono numerate 1 e 2 e la somma progressiva riparte da zero. Le celle di queste due colonne hanno uno sfondo diverso: numerano solo le righe visibili. Anche i numeri nelle intestazioni di riga di una griglia con `rowHeaders=True` si comportano allo stesso modo.
- Cancella la ricerca. I numeri tornano a 1..8 e lo sfondo scompare.
- **% del totale** non cambia con la ricerca: comprende tutte le righe.

Ordinare o cercare usando `#` o la somma progressiva è un errore, perché questi valori dipendono dall’ordine e non sono campi memorizzati; facendo clic sulle relative intestazioni non si ordina.

## Leggi il codice

```python
s.column('position', name='#', formula='#')
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('running', dtype='N', formula='+=total')
s.column('share', dtype='N', formula='%=total', calculated=True)
```

Anche una formula che dipende da un valore della vista è un valore della vista. Lo sfondo distintivo usa il colore del tema `--gramlot-grid-filtered-numbering-background`. Due griglie sulle stesse righe mostrerebbero ciascuna la propria numerazione.
