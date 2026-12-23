# Righe come attributi

Leggi lo stesso tipo di record dagli attributi dei nodi, con celle numeriche e booleane tipizzate.

## Prova

Ispeziona i dati: il valore della riga è vuoto e i suoi campi sono attributi. Zero e false restano visibili.

## Leggi il codice

`rowMode='attributes'` legge i campi dagli attributi di ciascun nodo riga. `dtype='L'`, `dtype='N'` e `dtype='B'` dichiarano rispettivamente interi, numeri e valori booleani. Il formato del prezzo cambia solo la visualizzazione: l’ordinamento usa ancora il numero originale. Confronta la quantità zero e il flag di disponibilità false con i dati.

`_data.tytx` adiacente fornisce le righe di esempio. Le celle sono di sola lettura. Usa le Impostazioni della galleria per confrontare i temi e la modalità chiara/scura. Ricaricando si ripristinano i dati di esempio; questi esempi non vengono salvati su un server.
