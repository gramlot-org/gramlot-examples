# Onde sinusoidali in streaming

> **Cosa imparerai** — Mettere in pausa o modificare la frequenza di un segnale mobile di 600 campioni.

Questo è l’esempio originale di onda sinusoidale con finestra mobile di 600 campioni. Scegli 2, 10, 30 o 60 aggiornamenti al secondo. Metti in pausa per esaminare o ingrandire il grafico; riprendi per seguire i nuovi dati. Reimposta per ricreare la selezione iniziale dei campioni.

Il normale timer client `dataController` chiama il metodo complementare `Logic.tick`. Rimuove la riga più vecchia e aggiunge un nuovo campione nella stessa Bag. Due curve sfasate condividono le stesse posizioni X. Modificando la frequenza richiesta, vengono conservati gli ultimi 600 campioni. Il contatore della frequenza rilevata misura gli aggiornamenti del timer, non i frame renderizzati.

Il modulo della pagina `01-streaming.js` contiene anche la funzione di generazione del segnale `Logic`; il rendering del grafico è affidato al componente condiviso esistente. Confronta motori compatibili nelle impostazioni del grafico. Non vengono introdotti sampler lato server, WebSocket o buffer di streaming speciali.
