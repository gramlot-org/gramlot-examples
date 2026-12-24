# Strumenti per le righe · aggiungere, duplicare ed eliminare

Altri tre strumenti di `frameGrid` modificano le righe del Bag dello store:
`addrow`, `duprow` e `delrow`. Richiedono una colonna modificabile, mentre
`duprow` e `delrow` richiedono anche una modalità di selezione. `gridsemaphore` mostra lo
stato di modifica.

## Prova

- Seleziona **Add row**. In fondo compare una riga con la descrizione `New item` e
  la quantità 1, i valori di `addrow_defaults`. Fai doppio clic su una cella per modificarla.
- Seleziona due righe (Ctrl/Cmd+clic) e scegli **Duplicate**. Ogni riga selezionata viene
  copiata in una nuova riga con una nuova identità.
- Seleziona una riga e scegli **Delete**. Le righe selezionate vengono rimosse.
- Tieni d’occhio i contatori **Errors** e **Changes** alla fine della barra degli strumenti. Aggiungere,
  duplicare o eliminare una riga incrementa **Changes**; un valore non valido in una cella modificata
  incrementa **Errors**.

## Leggi il codice

```python
frame = main_content.frameGrid(
    datapath='sample', storepath='.rows', rowMode='attributes',
    selectionMode='multi', addrow=True,
    addrow_defaults={'description': 'New item', 'quantity': 1},
    duprow=True, delrow=True, gridsemaphore=True, height='340px')
```

Ogni strumento è un comando della barra degli strumenti appartenente al namespace `grid`:
`grid:addrow`, `grid:duprow` e `grid:delrow`. Modificano il Bag delle righe, quindi formule, totali e
sessione di modifica rilevano le nuove righe come qualsiasi altra modifica.

`gridsemaphore=True` aggiunge un `editingStatus` alla barra degli strumenti. Il frame diventa il
form di cui la griglia usa la sessione, quindi il frame ha bisogno di un proprio `datapath`;
qui è `sample`. Se manca una colonna modificabile o una modalità di selezione per `duprow` e
`delrow`, la griglia segnala un errore durante la configurazione. Ricaricando l’esempio si ripristinano
i dati di esempio: non viene salvato nulla in un database.
