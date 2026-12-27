<a id="ge-grid-10"></a>
# Modifica · bozze e convalida

Un FrameGrid visualizza 1.000 righe residenti i cui valori sono Bags. Condivide una
sessione del modulo con il campo del nome del batch. I controlli del tema della
gallery si applicano normalmente.

1. Fai doppio clic su Quantity e digita `-` senza completare il numero. Scorri
   altrove e torna indietro, poi riapri la cella: la bozza sopravvive all'eliminazione
   dell'editor.
2. Inserisci `-3` e conferma con Invio. Il valore digitato non valido rimane nei
   Data di lavoro e la sessione impedisce l'accettazione. Scorrere non cancella
   l'errore. Usa `3` per correggerlo.
3. Inserisci `taken` in Reference e conferma. L'endpoint di convalida in sola lettura
   attende 1,5 secondi prima di rifiutare il riferimento. Scorri durante l'attesa:
   lo stato passa a errore anche senza un editor. Riaprire non ripete la richiesta.
   Inserisci `available` e attendi il completamento del controllo.
4. Accetta localmente crea un nuovo snapshot locale. Ripristina riporta tutti i campi
   e le righe a quello snapshot. Non viene eseguito alcun salvataggio nel database.

Lo stato della sessione è visualizzato sopra la griglia. Le bozze incomplete, i
controlli in sospeso e gli errori impediscono l'accettazione locale. Description e
il nome del batch sono obbligatori. Notes ha un'altezza naturale variabile, fino a
un limite del contenuto di 96px, e usa il normale editor multilinea.
Data, gli input Source, le regole di convalida e lo stato di modifica usano il core
condiviso; non esistono meccanismi specifici dell'applicazione per lo scorrimento,
l'input o lo stato di convalida.


I pulsanti Errors e Changes leggono questa stessa sessione. Changes elenca i valori
originali → attuali ancora in sospeso, incluso il nome del batch; non è una
cronologia in ordine cronologico. Seleziona una voce per visualizzare la relativa
cella o spostare il focus sul suo input del modulo. Le righe escluse dal filtro non
vengono mostrate automaticamente modificando il filtro. I report si aggiornano al
termine dei controlli asincroni, anche quando i relativi editor non sono montati.

In un editor a riga singola, Su/Giù sposta alla stessa colonna nella riga visibile
precedente/successiva, mantenendo le bozze e gli errori nella sessione. Sinistra/Destra sposta il cursore nel testo; senza una selezione, Sinistra all'inizio
apre la cella modificabile precedente e Destra alla fine apre quella successiva,
anche se contiene già un valore. Le frecce con Shift/Ctrl/Alt/Meta mantengono il
comportamento dell'editor.
Tab/Shift+Tab passa da una cella modificabile all'altra. Notes e i controlli di
scelta/data/ora mantengono il proprio comportamento con le frecce. Prova a lasciare
una quantità non valida usando Giù, a scorrere altrove e a tornare tramite l'elenco
Errors.


La prima riga contiene una nota di consegna di dodici righe. La sua colonna dichiara
`white_space='pre-wrap', max_height='96px', edit=dict(tag='textBoxArea')`.
Scorri all'interno di Notes prima di aprirla, poi fai doppio clic e scorri
all'interno dell'area di testo: entrambi usano lo stesso limite massimo di 96px,
pur conservando il testo completo. Aumenta l'altezza della riga con il relativo
selettore nell'intestazione: la nota e l'editor, entrambi vincolati, restano alti
96px. Le altre righe mantengono la propria altezza naturale. È un comportamento
del core della colonna, non CSS specifico della pagina né collegamento di eventi
di input/scorrimento.


Verifica completa: **Verifica cella non aperta** inserisce una quantità negativa
nella riga 801 senza aprirla. Fai clic su **Accetta localmente**: la convalida
copre tutte le 1.000 righe, segnala quella cella e rifiuta l'accettazione. Seleziona
l'errore per aprire e correggere la cella, quindi conferma di nuovo. Il normale
filtro della griglia non restringe l'ambito della convalida.

Il gestore Logic con nome attende `formState.validate()` prima di `accept()`. I controlli
usano la sessione condivisa e le politiche di input dichiarate; per le celle non
aperte non viene creato alcun editor. L'endpoint della demo ritarda di 1,5 secondi
il valore riservato `taken`; gli altri valori vengono restituiti immediatamente,
così una scansione completa rimane pratica. Tutte le righe interessate vengono
controllate da remoto; non si tratta di una cache dei risultati né di un salvataggio
nel DB.
