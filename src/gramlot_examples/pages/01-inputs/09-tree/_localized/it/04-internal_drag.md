# Copiare nodi dell'albero con il trascinamento della selezione

**Prova così:** trascina un documento su Inbox o Projects, poi espandi quella cartella. Apparirà una copia e l'originale resterà al suo posto; Locked archive rifiuta il rilascio.

Trascina Project brief o Meeting notes su Inbox o Projects, poi apri quella cartella. Locked archive rifiuta lo stesso payload. Anche il rilascio su un documento copiato viene rifiutato: solo le due cartelle scrivibili accettano documenti.

## Prima i dati

Python dichiara i Bag e entrambi gli alberi. `onDrag` aggiunge uno snapshot `app/document`; l'albero fornisce anche `text/plain`, `nodeattr` e `treenode`. `dropTypes` seleziona il payload dell'applicazione, `dropTags` richiede il tag del documento e `dropTargetCb` controlla il nodo di destinazione effettivo. Il controllo viene ripetuto al rilascio.

`onDrop` copia nel Bag del nodo di destinazione usando `setItem`. L'albero reagisce a questa modifica di Data. Nel framework non c'è manipolazione del DOM né spostamento o copia automatici. Ripetere una copia usa la stessa chiave del documento e aggiorna la voce esistente.

## Completamento

`effectAllowed='copy'` e `dropEffect='copy'` concordano sull'operazione del browser. `onDragEnd` aggiorna lo stato del gesto; la notifica locale a Source `endDrag` viene inviata anche se quel callback fallisce. L'effetto del browser non certifica il successo dell'operazione applicativa. Un rilascio accettato pubblica anche `onDrop`, locale a Source, prima che l'azione venga completata. Gli errori dei callback vengono segnalati e i feedback temporanei vengono ripuliti; le modifiche ai dati già apportate non vengono annullate.

Questo incremento gestisce il trascinamento nativo del mouse all'interno di una singola pagina/renderer. Non sono implementati il trascinamento tra finestre separate del browser della stessa applicazione, i callback tipizzati, le anteprime personalizzate di Source né i file esterni. Non sono incluse le interazioni di trascinamento tramite touch o tastiera. I payload devono usare valori TYTX supportati; i valori JavaScript annidati non supportati restano un caso limite rimandato.

**Dati di esempio:** `04-internal_drag_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell'interfaccia inizializzano lo stato della UI; i binding gestiscono le modifiche successive.
