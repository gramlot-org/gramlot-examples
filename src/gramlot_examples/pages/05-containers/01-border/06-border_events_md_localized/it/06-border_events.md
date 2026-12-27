# Eventi dei bordi e controller

**Prova:** apri o chiudi un cassetto e ridimensiona una regione. Confronta i contatori degli eventi e i payload per vedere quali notifiche ricevono i controller.

Supponi di voler mostrare un breve messaggio di stato ogni volta che qualcuno chiude un pannello. Non dovresti dover controllare l'HTML del browser o scrivere un secondo gestore di clic per il cassetto. Il contenitore può annunciare la modifica e la tua pagina può ascoltarla.

Questi annunci sono **eventi**. Un **dataController** è un piccolo blocco di logica della pagina che viene eseguito quando arriva un evento a cui è iscritto. In questo esempio, i controller trasformano gli eventi del cassetto e dello splitter in contatori e messaggi leggibili.

## Prova

Chiudi Filtri e osserva **Eventi di visibilità**. Il contatore aumenta e il messaggio indica che la regione sinistra è chiusa. Riaprila: riceverai un'altra notifica di modifica.

Trascina lentamente il separatore sinistro o quello inferiore, oppure selezionane uno e usa i tasti freccia. Il pannello segue immediatamente i tuoi movimenti, ma **Ridimensionamenti completati** cambia solo quando finisci di trascinare. È utile se la tua applicazione deve reagire alla dimensione finale anziché a ogni piccolo movimento.

Usa **Nascondi Filtri da Data**. La regione scompare e anche il resoconto sulla visibilità si aggiorna. Un evento descrive una modifica dell'interfaccia, non soltanto un clic specifico del mouse. Deselezionalo per ripristinare la visibilità; la preferenza di apertura o chiusura del cassetto è un'impostazione separata.

## Leggere i dettagli aggiuntivi

Il testo strutturato sotto ogni messaggio è il **payload** dell'evento: i dettagli inviati insieme all'annuncio. Per la visibilità, controlla la regione e se è aperta. Per il ridimensionamento, confronta la dimensione precedente con quella nuova. Non è necessario memorizzare l'intero oggetto.

## Collegare il tuo controller

Il riquadro Filtri ha un nodeId pari a eventFilters. Il parametro subscribe_eventFilters_closable_change del controller ascolta il suo annuncio di visibilità. L'altro parametro di sottoscrizione, eventWorkspace, identifica il contenitore, e splitter_resize è il suo evento di ridimensionamento completato.

Leggi il nome in tre parti: subscribe, l'identità del componente e l'evento. Il controller riceve i dettagli e scrive il risultato in Data. I contatori sullo schermo si aggiornano quindi tramite normali binding.

Non viene conteggiato alcun evento solo perché la pagina si avvia. Prova un'azione e osserva il risultato: è una comunicazione tra componenti già esistenti, non una sostituzione del loro normale comportamento.

**Dati di esempio:** `06-border_events_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell'interfaccia inizializzano lo stato dell'interfaccia utente; i binding gestiscono le modifiche successive.
