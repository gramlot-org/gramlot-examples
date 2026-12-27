# Scambiare messaggi tra frame

**Prova:** invia un messaggio al frame figlio, poi rispondi da lì. Confronta i due log per vedere quale frame ha ricevuto ciascun messaggio.

Invia un messaggio alla pagina incorporata, poi rispondi da quella pagina. L’esempio riutilizza il destinatario page-topic di **Pubblicare e iscriversi** e aggiunge una destinazione a `publish`.

**Usa:** Source, Data, Logic con nome, riferimenti iframe definiti dall’autore e `postMessage` diretti tra genitore e figlio. Nessuna chiamata a endpoint né messaggistica server.

**Prova:** modifica il Messaggio esterno e premi Invia al figlio non appena il pulsante è abilitato. Entrambi i riepiloghi cambiano: la pubblicazione avviene prima localmente, poi raggiunge il figlio selezionato. Modifica il Messaggio del figlio e premi Rispondi al genitore. Il figlio pubblica prima localmente e il genitore riceve la risposta.

<details>
<summary>Ulteriori dettagli</summary>

L’iframe `src` è associato a `^.frame_url` e le sue dimensioni derivano dalla classe `frame-preview` del foglio di stile della lezione. Il controller di configurazione scrive `.frame_url` con la stessa pagina e l’hash `#child`, così la pagina si apre al proprio interno nell’iframe. L’iframe imposta `src_wrapper="data"` per caricare i dati di esempio senza ripetere l’intestazione e le schede della galleria. Nella pagina figlia, il controller nasconde la sezione genitore e non scrive alcun URL, così l’annidamento si ferma a un solo figlio. L’hash dell’URL è solo il selettore di modalità di questo esempio; non è un indirizzo di messaggistica.

Sia Python che JavaScript passano Source dell’iframe come `target`. Logic usa `{topic: 'message', iframe: target}`. Il figlio usa `{topic: 'message', parent: true}`. Tutte le chiamate tra frame usano postMessage, anche per pagine della stessa origine; ogni pagina ricevente attiva il proprio normale controller subscribe_message.

Inizialmente, Invia al figlio è disabilitato. Quando il figlio è pronto a ricevere messaggi, il gestore `onStarted` dell’iframe imposta `.childReady` su true e il binding abilita il pulsante. Se la connessione viene interrotta, il mittente mostra l’errore di consegna. Non ci sono code automatiche né broadcast. Gli oggetti Source/DOM restano locali: il riferimento all’iframe seleziona una destinazione locale, mentre solo i dati del messaggio attraversano la connessione. Ricaricando il figlio si stabilisce una nuova connessione.

**Esercizio:** aggiungi un altro figlio gestito e invia il messaggio solo al suo riferimento. **Risposta:** la consegna locale avviene comunque, ma solo il figlio selezionato riceve la copia remota. In questa versione non è previsto alcun broadcast ricorsivo.

**Dati di esempio:** `05-frame_messages_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’UI; i binding gestiscono le modifiche successive.

</details>
