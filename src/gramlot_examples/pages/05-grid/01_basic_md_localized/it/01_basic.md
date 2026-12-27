# Griglia di base · valori Bag

Inizia con tre colonne e un Bag i cui valori di riga sono Bag.

## Prova

Confronta ogni riga visibile con i dati di esempio. Questa è la griglia più semplice: storepath, rowMode e una struct dichiarata.

## Leggi il codice

`rowMode='values'` legge ogni campo dal Bag annidato della riga. `storepath='.rows'` è relativo a `datapath='sample'`. Tre chiamate `struct().column(...)` dichiarano i campi visibili. Non servono frame, toolbar o gestori di eventi dell’applicazione.

Il `_data.tytx` adiacente fornisce le righe di esempio. Le celle sono di sola lettura. Usa Settings nella galleria per confrontare i temi e la modalità chiara/scura. Ricaricando, vengono ripristinati i dati di esempio; questi esempi non salvano i dati su un server.
