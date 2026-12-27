# Dati mancanti

Interrompi una linea oppure collega le osservazioni ai lati di una lettura mancante.

## Prova

Segui la linea dal secondo 3 al secondo 6. Attiva **Collega letture mancanti**. Ora un segmento collega i due punti osservati. Cerca i marcatori ai secondi 4 e 5. Entrambi sono ancora mancanti.

## Come funziona

Le righe mantengono i timestamp e contengono misure null esplicite. La casella di controllo modifica `.styles.signal.spanGaps` tramite il Bag delle opzioni della serie. Il collegamento modifica solo il disegno. Non aggiunge misurazioni alle righe.
