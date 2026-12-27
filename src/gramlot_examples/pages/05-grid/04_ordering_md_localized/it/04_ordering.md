# Ordinamento per più colonne e trascinamento delle righe

Ordina i valori grezzi di Bag usando più criteri, poi imposta manualmente l’ordine delle righe.

## Prova

Fai clic su Category, poi fai clic su Quantity tenendo premuto Shift. Confronta le categorie uguali. Trascina una riga per impostare un ordine manuale: gli indicatori di ordinamento scompaiono.

## Leggi il codice

I numeri vengono ordinati come valori numerici grezzi di Bag, quindi 2 precede 12. L’ordinamento calcola un indice basato sui nodi originali nella vista di raccolta di questa griglia; non riordina né modifica il Bag di business. Trascina una riga prima o dopo un’altra: `selfDragRows=True` chiede alla stessa vista di aggiornare il proprio indice e cancellare l’ordinamento attivo. Un’altra griglia che usa lo stesso Bag mantiene il proprio indice e i propri criteri.

L’elemento `_data.tytx` adiacente fornisce le righe di esempio. Le celle sono di sola lettura. Usa Settings nella gallery per confrontare i temi e la modalità chiara/scura. Ricaricando la pagina, vengono ripristinati i dati di esempio; questi esempi non salvano nulla su un server.

Per provare direzioni diverse: fai clic su Category (crescente), fai clic su Quantity tenendo premuto Shift (crescente), poi fai di nuovo clic su Quantity tenendo premuto Shift (decrescente). Le frecce nelle intestazioni indicano la direzione e i numeri la priorità. Queste richieste riguardano solo la vista di questa griglia.
