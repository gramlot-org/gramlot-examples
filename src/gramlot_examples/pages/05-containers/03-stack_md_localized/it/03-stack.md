# Cambiare pagina in un unico stack

**Prova:** usa lo slider sopra lo stack per visitare una demo, modificarla e tornarci in seguito. C’è un unico stack centrale; una pagina visitata conserva il proprio stato.

Un **stackContainer** contiene diversi pannelli, ma ne mostra uno solo alla volta. A differenza di un tabContainer, non aggiunge schede. Qui uno slider si trova sopra un unico stack centrale: ogni demo ha un iframe e un set di Data, senza miniature separate.

## Prova

Sposta lo slider e fermati su una demo. Dopo 350 millisecondi, la vista centrale e il titolo passano a quella demo. Mentre lo sposti, la demo precedente rimane visibile.

Scorri rapidamente diverse voci. Si carica solo quella su cui ti fermi; le demo saltate non vengono avviate in background.

Scegli una demo con un campo di testo. Inserisci qualcosa, visita un’altra demo e poi torna indietro. La modifica è ancora lì: lo stack ha nascosto la pagina senza ricaricarla. Anche sugli schermi stretti, lo slider rimane sopra la demo a larghezza intera.

## Un solo stack, un’istanza per demo

La regione superiore del borderContainer contiene il titolo e lo slider. Al centro si trova l’unico stackContainer. Ogni pannello dichiara il proprio iframe con l’URL fornito dall’host. Gramlot aspetta che il pannello venga visualizzato per la prima volta prima di assegnare l’URL al browser. Il carosello esclude se stesso per evitare un annidamento ricorsivo.

Ogni iframe dichiara `src_wrapper="data"` per caricare i Data iniziali dell’esempio senza le schede della galleria. Il valore predefinito `lazy=True` mantiene inattivi i pannelli non visitati.

I pannelli visitati restano montati, così i loro Data e le modifiche sopravvivono ai cambi di selezione. È visibile un solo pannello; visitare un’altra demo non crea una seconda copia di una demo già esistente.

## Come funziona la pausa

Lo slider scrive `.panel`, che per impostazione predefinita vale zero. Un dataController osserva quell’indice con `_delay=350`, cerca la chiave e il titolo, quindi aggiorna `.active` e `.activeCaption`. Lo stack associa `selectedPage` a `.active`.

Questa tecnica si chiama **debouncing**: aspetta che l’utente si fermi, poi agisce sulla scelta finale. Così la pagina corrente rimane visibile mentre lo slider si sposta e si evita di caricare le demo su cui l’utente passa soltanto.

## Selezione iniziale

Due setter dei dati selezionano la prima demo e il relativo titolo. Lo slider parte da zero. Ogni lezione ha i propri Data e l’iframe gestisce il primo caricamento.
