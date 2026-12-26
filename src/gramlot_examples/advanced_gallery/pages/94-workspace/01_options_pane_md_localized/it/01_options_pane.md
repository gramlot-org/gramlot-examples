# Mantieni una bozza mentre esplori le impostazioni

1. Apri **Impostazioni** con l'icona a forma di ingranaggio subito prima di **Dettagli**. In **Generale**, sostituisci Alex con il tuo nome visualizzato.
2. Espandi **Connessioni** e scegli **Proxy**. Inserisci `proxy.example.org`. Con la tastiera, porta il focus su Connessioni, premi Freccia destra per espanderlo, premi di nuovo Freccia destra per raggiungere Proxy, quindi Invio.
3. Torna a **Generale**. Il tuo nome è ancora lì. Imposta un modello in **LLM** e un ramo in **Repository**. Chiudi Impostazioni e apri **Dettagli** per vedere l'host proxy accanto al profilo aggiornato.
4. Trascina il divisore per ridimensionare l'albero. Espandi **Aspetto** e seleziona **Tema**, **Stile** o **Widget**. Restringi la finestra e la navigazione si sposterà sopra l'editor.
5. Apri **Dettagli**. Passa da **Connessione** a **Ramo** per vedere un OptionsPane generico con navigazione indipendente.

## Come funziona la selezione

Ogni chiamata a `section(path, title)` aggiunge una voce all'albero e restituisce un riquadro dei contenuti. Dichiara `connections` prima di `connections.proxy`. L'albero scrive il percorso selezionato in `.selectedPath`. Lo stack lo legge come `selectedPage` e mostra il riquadro corrispondente. Gli editor nascosti restano montati. L'anteprima legge gli stessi binding relativi degli input.

IndexPage passa un **SettingsPane** al metodo settings della pagina. Dichiara solo le sezioni specifiche della tua applicazione. Gramlot aggiunge **Aspetto** per ultimo, includendo le sezioni figlie ereditate **Tema**, **Stile** e **Widget**. Chiamare il metodo settings del genitore o aggiungere Aspetto manualmente duplicherebbe questa operazione.

**Dettagli** usa direttamente un **OptionsPane**. Mostra solo le sezioni che dichiari. Il suo datapath `connectionPreview` mantiene la selezione indipendente da Impostazioni. I campi di sola lettura usano puntatori assoluti come `^index.proxy` per seguire le modifiche nell'area di lavoro.

Il profilo di esempio si trova nei dati della pagina. Non esegue richieste al repository o al modello. L'applicazione fornisce la propria operazione di salvataggio e mantiene le credenziali sul server.
