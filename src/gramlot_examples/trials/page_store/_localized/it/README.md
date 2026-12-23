# Prova della galleria PageStore

Lezioni Python per i rami isolati di PageStore/WebSocket. Le lezioni si trovano nella galleria Avanzata:
`advanced_gallery/pages/90-page_store`. Avvia la galleria con il comando di questo pacchetto. Il server predefinito è Kajenn:

```sh
gramlot-gallery --port 8766
```

Apri l'indirizzo stampato dal comando, seleziona **Avanzata** ed espandi **PageStore e WebSocket**. Il codice sorgente Python e le spiegazioni usano i normali pannelli della galleria. Il catalogo è quello comune della galleria Avanzata; queste lezioni appartengono a gramlot-examples.

Il server Kajenn e il server Uvicorn dispongono del canale WebSocket necessario a queste lezioni. Gli altri server non avviano queste lezioni. Non viene usato alcun database né alcun dataSetter. La lezione sui clienti mantiene lo stato e pkey negli attributi dei nodi e conserva l'ultimo record in caso di errore nella ricerca.

La terza lezione, **Pubblicare da una famiglia di pagine**, include un iframe cliente diretto, un iframe cliente annidato e link che aprono finestre connesse. Ogni pagina cliente può aprire un'altra generazione. Tutte pubblicano nel proprio PageStore tramite il socket unico della galleria. Carica chiavi cliente diverse per osservare l'isolamento degli store. Quando chiudi una finestra principale, si chiudono anche le sue discendenti.

La quarta lezione, **Pubblicare su un'altra pagina**, apre una finestra mittente connessa e un iframe destinatario. Copia l'ID pagina visibile del destinatario nei controlli **Pubblicare su un'altra pagina** del mittente. L'accettazione della pubblicazione compare nel mittente; i dati del cliente e gli errori di business compaiono nel destinatario. Il controllo del proprietario già esistente rifiuta gli obiettivi sconosciuti o di proprietà altrui senza chiudere il socket.

Il destinatario mostra anche **Pubblicato dalla pagina**: il suo controller legge il mittente convalidato da _subscription_metadata["pageId"], separatamente dai dati pubblicati.

Dopo un caricamento riuscito, PageStore pubblica customer_loaded al mittente. Un dataController sottoscritto mostra il payload sotto **Evento del server**, separatamente dal record cliente associato al mittente. Usa il socket condiviso esistente.
