# Finestra di dialogo: modifica modale

**Prova:** apri la finestra di dialogo e prova il contatore sullo sfondo: è bloccato finché non chiudi la finestra. Modifica il titolo, chiudi e riapri: la bozza viene mantenuta.

1. Apri la finestra di dialogo e modifica **Titolo**. La pagina e la finestra sono collegate allo stesso `workspace.title`.
2. Prova **Titolo in maiuscolo** nella barra degli strumenti in alto. Scrive in Data; i binding aggiornano entrambe le viste.
3. Sposta, ridimensiona, comprimi o ingrandisci la finestra, poi ripristinala. La finestra di dialogo resta modale anche quando è compressa. Non puoi usare il contatore sullo sfondo finché non la chiudi.
4. Chiudi con **Fatto** o × e riaprila. La chiusura modifica `workspace.open`; Source e la bozza vengono mantenuti.

I dati di esempio provengono da `04-dialog_data.tytx`. Anche il Bag associato inizializza a zero il contatore dimostrativo. Il display del contatore usa `"^.clicks"` con `mask="Background clicks: {}"`; le espressioni pointer vanno negli attributi, non nel testo del nodo. Facendo clic sul pulsante, scrivi solo in Data locale. In questo esempio didattico non è prevista alcuna operazione di salvataggio né la persistenza sul server.

La finestra espone `window.frame.top`, `.center` e `.bottom`: una barra degli strumenti in alto, un formlet al centro e un comando **Fatto** allineato a destra in basso. Restano tutti gli stessi componenti durante le operazioni sulla finestra.

Qui lo spostamento, il ridimensionamento, la compressione e l’ingrandimento sono abilitati esplicitamente; per impostazione predefinita, le finestre di dialogo non lo sono.


**Tre aree della barra degli strumenti:** la finestra contiene un solo `framePane`. L’area a sinistra ospita una barra degli strumenti verticale con icone, quella in alto ospita la barra degli strumenti principale e quella in basso ospita le azioni di chiusura o Salva/Annulla. Al centro restano i campi modificabili. Prova un comando a sinistra e osserva come aggiorna gli stessi dati al centro; la direzione della barra degli strumenti cambia la presentazione, non la titolarità dei comandi.
