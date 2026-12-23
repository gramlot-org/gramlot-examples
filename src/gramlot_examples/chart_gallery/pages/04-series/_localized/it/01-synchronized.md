# Grafici sincronizzati

Leggi due misurazioni nello stesso secondo con un cursore X condiviso.

## Provalo

Sposta il cursore sul grafico superiore fino al secondo 6. Il grafico inferiore segue il cursore nella stessa posizione X. Leggi 16 m/s e 89 W sulle rispettive scale. Scegli **Separati** e spostati di nuovo. Scegli **Collegati** per ripristinare il tracciamento.

## Come funziona

Entrambe le viste leggono le stesse righe. La prima associa le opzioni del motore a `^.options`, la seconda a `^.peer`. Il selettore modifica solo `.peer.syncKey`. Le chiavi corrispondenti collegano i cursori X. Ogni grafico mantiene la propria scala Y.
