# Serie indipendenti

Confronta due strumenti che registrano le misurazioni in momenti diversi.

## Prova

Il picco di riferimento si verifica al secondo 4. La sonda raggiunge il suo valore massimo al secondo 6. Seleziona **Orologio di riferimento** per allineare i due picchi per riga, poi torna a **Orologio della sonda** per ripristinare i tempi effettivi.

## Come funziona

Il riferimento usa `captionField="second"`. La mappatura in `.options.xFields.probe` seleziona la colonna X solo per la sonda. I suoi valori Y non cambiano mai. Entrambe le colonne contengono secondi rigorosamente crescenti. Considerare il numero di riga come un timestamp condiviso nasconderebbe il ritardo.
