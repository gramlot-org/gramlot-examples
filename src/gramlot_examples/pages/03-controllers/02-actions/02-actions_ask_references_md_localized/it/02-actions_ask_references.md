# Conferma e azioni di destinazione

**Prova:** esegui un’azione direttamente, poi con conferma. Annulla una domanda per lasciare invariato il risultato; negli esempi di riferimento viene passato un nodo Source esistente.

Inserisci un nome in **Destinatario**, attiva **Chiedi prima di eseguire** e scegli **Controller condizionale**. Sia il titolo sia la domanda useranno quel nome. Conferma per mostrare il saluto oppure annulla per mantenere il risultato precedente.

Lo stesso saluto viene mostrato immediatamente, dopo una domanda o dopo aver raccolto un nome. Disattiva e riattiva **Chiedi prima di eseguire** per vedere quando compare la domanda. Poi passa un paragrafo a un controller come riferimento Source e leggine l’elemento DOM.

**Usa:** Source, Data, pulsanti, azioni inline, controller con nome, ask nativo e riferimenti locali. Nessun endpoint o riferimento tra frame. Riprende la lezione precedente sui pulsanti con le aggiunte della versione 0.2.18.

**Prova:** scegli **Chiedi un nome**, inserisci Grace e conferma. Il risultato diventa Hello Grace; Annulla mantiene il risultato precedente. Disattiva la casella di controllo: entrambi i pulsanti condizionali vengono eseguiti subito. Riattivala: attendono la conferma. **Campi condizionali** applica la stessa scelta a una finestra di dialogo con un campo.

<details>
<summary>Ulteriori dettagli</summary>

`action` è una piccola espressione JavaScript sul pulsante. `ask` appartiene a quell’azione; `_ask` appartiene al controller annidato. Le forme stringa usano `_ask_if`. La forma dizionario usa `_if` per saltare la finestra di dialogo quando il valore è false. Queste condizioni e azioni inline richiedono la CSP permissiva della galleria; i metodi dei controller con nome restano la scelta abituale per i comportamenti riutilizzabili.

Il valore legacy `askIf` non è la condizione per saltare: `askIf="false"` da solo continua a porre la domanda. Il pulsante dedicato mostra questa differenza. Non sono supportati `askOn`/`skipOn` basati su modificatori. Usa `_ask_if`, oppure il dizionario `_if`, quando una condizione false deve essere eseguita senza porre domande.

Entrambi i pulsanti passano `target=target` e ciascun controller riceve il nodo Source attivo. Il primo controller modifica il paragrafo tramite Source. Il secondo controller ottiene l’elemento renderizzato con `gramlot.dom.getDomNode(target)` e ne legge il nome del tag. Nessuno dei due richiede una ricerca tramite ID dell’applicazione. Questi riferimenti restano locali alla pagina e non possono essere inviati come payload RPC o tra frame.

**Esercizio:** cambia il nome iniziale in Linus e disattiva la casella di controllo. **Risultato:** i controlli condizionali usano Linus senza aprire una finestra di dialogo; non è stato raccolto alcun campo.

**Dati di esempio:** `02-actions_ask_references_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia; i binding gestiscono le modifiche successive.

</details>
