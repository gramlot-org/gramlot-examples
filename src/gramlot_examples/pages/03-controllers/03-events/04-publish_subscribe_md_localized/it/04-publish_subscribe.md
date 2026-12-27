# Pubblicare e sottoscrivere messaggi

**Prova:** esegui il controller diretto, poi premi Publish. Entrambi raggiungono lo stesso riepilogo; i ricevitori indipendenti mostrano dove è stato consegnato ciascun messaggio.

Riprendi **Controller del pulsante**: un pulsante richiama direttamente un controller, un altro pubblica un messaggio sullo stesso comportamento. Poi raggiungi due ricevitori indipendenti senza cercarne gli ID e raccogli un messaggio in una finestra di dialogo.

**Usa:** Source, Data, Logic con nome, sottoscrizioni a page/self, riferimenti definiti nel codice e `ask` nativo. Nessuna chiamata agli endpoint. Le lezioni precedenti restano alla fase 0.2.0.

**Prova:** modifica Message, premi Direct controller, poi Publish. Il riepilogo è lo stesso, a eccezione del motivo dell’attivazione. Invia a sinistra: cambia solo il ricevitore di sinistra. Ask, poi Publish ti permette di modificare il messaggio in uscita; Cancel lascia invariato il riepilogo.

<details>
<summary>Maggiori dettagli</summary>

Il controller diretto mantiene il meccanismo di clic di c06. Il controller di pubblicazione conosce l’argomento `saved`; `subscribe_saved=True` collega il ricevitore. Il publisher non ha bisogno di un percorso di attivazione Data per attivare quel ricevitore. Anche ripetendo lo stesso messaggio, questo viene consegnato.

Ogni ricevitore dichiara `selfsubscribe_refresh=True`. Python passa quel controller come `target`; Gramlot risolve il riferimento definito nel codice nel browser. `target.publish('refresh', {text})` si rivolge solo a quel nodo. La Page JavaScript dichiara la stessa cosa ed entrambi usano la classe Logic condivisa.

`_ask` aggiunge la raccolta nativa di campi al controller esistente. Esegue il controller una volta dopo la conferma e non lo esegue mai dopo l’annullamento. Questo esempio usa metodi con nome in ogni punto; non richiede la valutazione di JavaScript inline. Per una conferma condizionale, usa una stringa `_ask` con `_ask_if`; queste condizioni inline richiedono la policy CSP corrispondente.

**Esercizio:** sottoscrivi un secondo controller a `saved`, scrivendo su un altro percorso Data. Prevedi se entrambi vengono eseguiti quando premi Publish. **Risposta:** vengono eseguiti entrambi, nell’ordine di registrazione; ciascuno dovrebbe scrivere il proprio risultato. Una sottoscrizione self non comporta anche la sottoscrizione all’argomento semplice della pagina.

**Dati di esempio:** `04-publish_subscribe_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; i binding gestiscono le modifiche successive.

</details>
