# Chat AI sul componente base condiviso

L'applicazione compone il core `ChatPane` e le sottoclassi `ChatPageStore`.
L'input standard, l'invio/azzeramento, lo scorrimento dei messaggi Source e il feedback di sostituzione
provengono dal core. L'applicazione aggiunge selettori di modello e livello di ragionamento, un pannello delle impostazioni,
la generazione di testo con Anthropic e la generazione di immagini con OpenAI. Non vengono usati la pubblicazione della chat,
un renderer DOM dell'applicazione o un trasporto browser separato.

Richiesta, feedback e risposta passano attraverso il dataBinder esistente. Anche le impostazioni
e la configurazione specifica della chat sono associate a Data.
Il codice dei provider e le credenziali restano sul server. `providerContext` è il contesto della conversazione, disponibile solo sul server, inviato ad
Anthropic; le risposte con immagini visibili sono Source di Gramlot. I pixel delle immagini generate non vengono inviati ad Anthropic. Le immagini,
i PDF e i file di testo allegati dall'utente vengono inviati e conservati nel contesto del server. Una nuova conversazione cancella sia la Source dei messaggi sia il contesto del provider,
il titolo, le istruzioni e le note; le scelte dei modelli restano selezionate.

La pagina è la lezione `ai-01` del catalogo della galleria Advanced:
`advanced_gallery/pages/93-ai/01-chat.py` con la sua `.js` Logic e `.css`. Questa cartella contiene
il codice del provider e la composizione. `scripts/serve_chat.py` serve solo la lezione;
apri http://127.0.0.1:8772/01-chat. Chiedi in modo naturale di disegnare un'immagine oppure usa `/image`.
Il modello di immagini selezionato produce un PNG incorporato con un normale elemento Source img.
L'ingranaggio apre il titolo, le istruzioni della chat, le note di contesto e il prompt comune in sola lettura.
Le opzioni del livello di ragionamento seguono il catalogo dei modelli. Il controllo della temperatura esistente
resta non disponibile; questa migrazione non modifica le opzioni dell'API del provider.

Questa prova di sviluppo richiede l'implementazione locale della chat core con le raccolte runtime/prepared ricostruite e la modifica dell'adapter Python per il feedback immediato.
Per gli argomenti del launcher 1Password disponibili solo sul server, vedi GE-040. Non archiviare mai le chiavi in
Source, nei Data del browser o nei file del repository. Il catalogo `ai` è facoltativo: le
gallerie standard non lo caricano. Non sono implementati lo streaming, il microfono, l'annullamento, la persistenza
o la compattazione automatica del contesto.

Verifica: i test Python esercitano il contesto, le opzioni, le chiamate agli strumenti per immagini, le risposte Source, gli errori dei provider, l'azzeramento e il feedback. I test del browser usano la raccolta chat core e i delegati Logic condivisi. La precedente raccolta chat di proprietà dell'esempio
è una testimonianza storica del PoC e non viene più caricata da questa pagina.

Inizialmente l'input occupa una riga; si espande fino a 180px, poi scorre al suo interno. La barra degli strumenti
resta alta 44px. Usa **+** per PNG/JPEG/WebP, PDF e testo/codice UTF-8; le immagini mostrano miniature e ogni file selezionato può essere rimosso prima di inviare. Puoi scegliere fino a cinque file. La selezione carica i byte in blocchi da 256 KiB. L'invio trasmette i riferimenti completati. I messaggi non riusciti li conservano. Claude legge il PDF; non è incluso alcun visualizzatore PDF.
L'hook del server legge `self.request_attachments` e traduce i Data convalidati
in blocchi di contenuto per il provider. Questi blocchi restano disponibili nei turni successivi.
La cronologia codificata è limitata a 24 MiB; quando si raggiunge il limite, avvia una nuova conversazione.

Ambiente del server (`trials/ai/environment.py`, sezione 955 di GE-010): senza
`ANTHROPIC_API_KEY` o `OPENAI_API_KEY` la pagina mostra «Gli esempi AI non sono
configurati su questo server». `GRAMLOT_AI_MODELS` limita i modelli di chat;
`GRAMLOT_AI_MAX_MESSAGES` e `GRAMLOT_AI_MAX_IMAGES` limitano una sessione della pagina.
