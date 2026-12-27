# Strumenti della barra · esportazione, stampa e numeri di riga

Una FrameGrid con otto righe di ordini. Tre interruttori booleani aggiungono strumenti alla barra:
`export=True`, `printRows=True` e `advancedTools=True`. Ogni strumento è un comando della barra che agisce sulla griglia del relativo frame.

## Prova

- Digita `lamp` nel campo di ricerca. Restano due righe.
- Apri l’icona di download (la cui descrizione è **Esporta**) e scegli **CSV**. Il browser scarica `grid.csv` con le due
  righe visibili nell’ordine di visualizzazione: prima le intestazioni delle colonne, poi i valori mostrati nella griglia.
- Ordina Prezzo unitario in ordine decrescente, cancella la ricerca ed esporta in **JSON**. Il file
  è un array di oggetti con chiavi corrispondenti ai campi e valori grezzi, nell’ordine
  specificato.
- Esporta in **TYTX**, **XML** ed **Excel**. TYTX e XML mantengono le etichette delle righe. Excel
  scrive i numeri come celle numeriche.
- Seleziona **Stampa**. Il browser stampa le righe visibili come una semplice tabella.
- Apri il menu **…** (**Strumenti avanzati**) e seleziona **Numeri di riga**. I numeri delle righe vengono visualizzati;
  seleziona di nuovo l’opzione per nasconderli. Il menu ripropone Esporta e Stampa.

## Leggi il codice

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True,
    export=True, printRows=True, advancedTools=True, height='340px')
```

`export=True` offre CSV, JSON, TYTX, XML ed Excel. Un elenco come
`export='csv,json'` limita i formati disponibili. Il nome del file è l’etichetta della griglia seguita
dall’estensione del formato. Vengono esportate solo le righe e le colonne visibili, quindi una ricerca,
un ordinamento o un filtro sulle colonne modificano il file.

`printRows` e `advancedTools` seguono lo stesso schema di `searchOn`: un interruttore sul
frame compone un `menuline` della barra, il cui comando appartiene allo spazio dei nomi
`grid`. `grid:lineNumbers` attiva o disattiva `rowHeaders`. Un valore letterale modifica la
Source della griglia; un puntatore `^` scrive invece in Data.

Le righe di esempio si trovano nel file `_data.tytx` adiacente e usano prezzi Decimal esatti.
Non viene inviato nulla a un server.
