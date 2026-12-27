# Chat AI con immagini

Scrivi un messaggio e premi **Send**. PageStore invia la conversazione al
modello Anthropic selezionato in **Chat** e scrive la risposta nella
conversazione associata. Chiedigli di disegnare un'immagine. Il server usa il
modello OpenAI selezionato in **Image** per generare un PNG.
`/image <description>` richiede direttamente un'immagine.

Apri l'ingranaggio per modificare il titolo, le istruzioni o le note di
background. Le modifiche verranno applicate alla richiesta successiva. **New conversation** cancella la cronologia e
le impostazioni. Le selezioni dei modelli restano invariate.

Il pulsante **+** permette di allegare immagini, PDF e file di testo/codice UTF-8. Puoi
scegliere fino a cinque file. Il browser li carica in blocchi da 256 KiB, quindi
invia insieme al messaggio i riferimenti ai file associati alla pagina. Il provider può usarne il contenuto nei turni successivi, entro i limiti del contesto.

Il riquadro della chat condivide la conversazione con PageStore tramite un binding
Data.
PageStore chiama i provider e restituisce testo o un Source contenente l'immagine
generata. Le credenziali restano sul server.

Il server ricontrolla ogni selezione. Un modello non disponibile viene rifiutato
prima di qualsiasi chiamata al provider. Quando il server imposta `GRAMLOT_AI_MODELS`, vengono offerti solo quei
modelli. Nella galleria pubblica, ogni sessione di pagina può inviare un numero limitato
di messaggi e generare un numero limitato di immagini; l'avviso sopra l'input
indica quando viene raggiunto il limite. Se non sono configurate chiavi API, la lezione mostra
“Gli esempi di AI non sono configurati su questo server”.

Non sono implementati streaming, annullamento o archivio permanente. Chiudendo la pagina,
la conversazione termina.
