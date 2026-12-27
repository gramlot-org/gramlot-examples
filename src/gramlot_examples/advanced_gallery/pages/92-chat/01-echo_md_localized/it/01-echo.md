# Eco e risposte interattive

Scrivi un messaggio e premi **Invia**. Il tuo messaggio e una risposta vuota vengono mostrati subito.
Poi il server scrive l’eco una parola alla volta, come farebbe un modello con una risposta lunga.
La riga di feedback sopra il campo di input indica cosa sta facendo il server. Queste pause servono solo a
rendere più facile osservare la demo; l’eco di base è immediata.

Seleziona **Esempio Source** due volte. Ogni risposta è un pannello d’ordine con tre schede.

- **Cliente**: nome (obbligatorio), email (convalidata), data di consegna, metodo di spedizione e note.
- **Articoli**: una griglia modificabile. `total` è la formula della colonna `quantity * price`. Il piè di pagina mostra il totale. **Aggiungi riga** e **Elimina** (prima seleziona una riga) modificano le righe.
- **Riepilogo**: nome del cliente, numero di righe, totale, percentuale IVA e importo lordo. **Conferma** contrassegna il pannello come confermato e disabilita i suoi campi. Non invia nulla al server.

Modifica un pannello e guarda l’altro: mantiene i propri valori. Ogni pannello ha il proprio percorso Data relativo (`.order` sotto il percorso del messaggio). L’invio di un altro messaggio conserva entrambi i pannelli, i relativi valori e il loro DOM. **Nuova conversazione** cancella le risposte e mantiene una bozza non inviata. Chiudendo la pagina termina questa conversazione in memoria.

Il pulsante **+** accetta immagini, PDF e testo/codice UTF-8. Questo esempio mostra i nomi degli allegati e le anteprime delle immagini; non interpreta i file. Seleziona fino a cinque file. Il caricamento inizia al momento della selezione e, finché la pagina resta aperta, riprende dall’ultimo blocco confermato da 256 KiB.

Il compositore invia una richiesta tramite un binding Data. Il `process_message` asincrono di PageStore scrive le parti della risposta in `reply_node` tramite `run_sync`.
Può anche restituire testo semplice o un pannello Gramlot Source completo come contenuto finale. Feedback e risposte ritornano tramite lo stesso binding. Il pannello Source usa campi, formule e una griglia standard, così puoi modificarlo direttamente.

Apri **Codice** per confrontare il modo in cui ciascun server crea la conversazione. Questa lezione
viene eseguita localmente, senza servizi di IA né credenziali del provider.
