# Chat di base: echo e Source interattivo

Questo esempio di sviluppo usa il core `ChatPane`, `ChatPageStore` e la raccolta chat
facoltativa. Richiede l’implementazione core della chat, incluse le raccolte
runtime/prepared appena create, e l’adattatore Python WebSocket con la correzione
del feedback di elaborazione. Non richiede credenziali LLM.

```sh
python scripts/serve_chat_base.py --port 8773
```

Apri http://127.0.0.1:8773/01-echo. Digita un testo qualsiasi per visualizzare
l’echo oppure fai clic su **Esempio Source**
(`/source`) per una risposta realizzata con Gramlot Source: un pannello ordini con le schede Cliente
(modulo), Articoli (griglia modificabile con una formula `quantity * price`, totale a piè di pagina, aggiunta e
rimozione di righe) e Riepilogo (valori associati, IVA e un pulsante Conferma che non invia nulla).
Aggiungi due risposte Source, modifica una e verifica che l’altra mantenga i propri valori.
Aggiungi e rimuovi righe e controlla il totale; premi Conferma.
**Nuova conversazione** cancella i messaggi e i relativi dati locali; mantiene una bozza non inviata.
Chiudendo la pagina, la conversazione in memoria termina.

`advanced_gallery/pages/92-chat/01-echo.py` mostra la composizione Python e l’hook di elaborazione. La parte superiore esterna,
la parte superiore e quella inferiore del composer sono definite dalla Page. La parte centrale
del composer proviene dal componente di base. `advanced_gallery/pages/92-chat/01-echo.js` delega otto handler condivisi
al core e implementa solo le azioni Conferma e richiesta di esempio.
Il pannello ordini viene creato lato server da `order_panel` in `PageStore.process_message`
con un `GramlotBuilder` che carica le raccolte standard e gallery; non viene chiamato alcun LLM.

I messaggi possono usare le raccolte caricate dalla Page e i controller browser con nome.
I percorsi Data relativi appartengono al messaggio; quelli assoluti raggiungono i Data condivisi della Page.
Gli ID DOM/Source globali restano globali: le applicazioni non devono ripeterli tra frammenti di risposta. Provider, credenziali e costruzione di prompt/storico spettano
a una sostituzione lato server di `async def process_message(self, text)` specifica per l’applicazione.

La richiesta mostra contemporaneamente il messaggio dell’utente e un messaggio vuoto dell’assistente.
`self.reply_node` è quel messaggio dell’assistente. L’hook ne scrive le parti con
`await self.run_sync(self.reply_node.set_value, text)`. Il testo o il Source restituito diventano il contenuto finale.

Non sono implementati microfono, trascrizione, annullamento o archivio persistente. Questo esempio è separato dalla prova della chat con credenziali.


Ogni invio scrive un Bag di richiesta. La ricetta server reagisce tramite il dataBinder,
aggiorna il feedback e scrive la risposta nello stesso stato della conversazione associato.
`await self.feedback(text)` sostituisce l’unica riga di stato sopra il campo di input; non
aggiunge mai un messaggio né sposta lo scorrimento dei messaggi. L’esempio fa una pausa prima di ogni
parte, così gli aggiornamenti sono visibili. L’implementazione echo di base è immediata.

La barra degli strumenti condivisa in basso contiene Invia. Questo esempio aggiunge il pulsante
Esempio Source tramite ui.toolbar e imposta esplicitamente le dimensioni della propria area composer.top.

L’editor condiviso si espande da 44px a 180px, con una barra degli strumenti inferiore di 44px. **+** aggiunge
immagini, PDF e testo/codice UTF-8 a un Bag di allegati in bozza, con anteprima e rimozione.
La selezione carica i file in blocchi da 256 KiB. Invia trasporta i riferimenti completati tramite il request binder. L’hook può esaminare
`self.request_attachments`; questo esempio senza provider esegue l’echo del testo e mostra
i nomi degli allegati inviati e le miniature delle immagini, senza interpretarne il contenuto.
Ogni bozza accetta fino a cinque file.

Per la gallery condivisa, passa questo catalog.json e la relativa directory pages
al comando gallery dell’host Python, con WebSocket abilitato. La prova AI è facoltativa.
