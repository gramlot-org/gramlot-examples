# Pubblicare da una famiglia di pagine

La stessa lezione sui clienti viene eseguita in un iframe diretto, all'interno di un iframe intermedio e in finestre connesse aperte in modo indipendente. La galleria è la pagina principale: possiede l'unico WebSocket fisico. Le finestre aperte mantengono il riferimento alla finestra che le ha aperte tramite
rel="opener"; appartengono alla stessa famiglia Gramlot.

1. Carica il cliente 1 nell'iframe diretto.
2. Carica il cliente 2 nell'iframe annidato. L'iframe diretto continua a mostrare il cliente 1.
3. Apri una finestra cliente connessa e carica il cliente 2 al suo interno.
4. Usa «Apri una copia connessa» nell'iframe annidato e poi nella nuova finestra per creare un'altra generazione. Carica il cliente 1 e poi prova 99.
5. Chiudi una finestra intermedia: le sue finestre figlie si chiudono, mentre i frame fratelli restano utilizzabili. Chiudendo la galleria principale, si chiudono tutti i discendenti connessi.

Ogni pagina cliente ha un pageId distinto e il proprio PageStore Bag. Il pulsante usa, senza modifiche,
gramlot.publish({topic: 'load_customer', server: true}, {pkey}).
Il protocollo condiviso dalla famiglia instrada la pubblicazione attraverso i genitori fino alla pagina principale e poi al server. Se ometti pageId, il messaggio viene indirizzato allo store del mittente, non a quello della pagina principale. La conferma e le modifiche ai binder tornano al figlio corretto.

Il PageStore del cliente e il controller che vi è iscritto sono nella lezione precedente,
02_customer_lookup.py. Il contenitore intermedio è 04_nested_branch.py: non aggiunge codice di trasporto né di messaggistica applicativa. Tutta l'interfaccia utente usa il normale Source di Gramlot. Non si usano worker, WebSocket costruiti manualmente o protocolli paralleli basati su postMessage.

Per esaminare il trasporto, apri il pannello di rete del browser per la pagina principale:
c'è un solo WebSocket verso gramlot/store. Le pagine figlie non aprono socket propri.
