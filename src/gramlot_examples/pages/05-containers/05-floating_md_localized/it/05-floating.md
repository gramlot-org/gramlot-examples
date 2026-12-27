# Floating: mantieni utilizzabile la pagina

**Prova:** apri la finestra flottante, poi usa il contatore sullo sfondo. Entrambi restano utilizzabili. Modifica il titolo e osserva l’aggiornamento della pagina; chiudi e riapri la finestra per mantenere la stessa bozza.

1. Apri la finestra flottante e modifica **Titolo**. La pagina e la finestra sono collegate allo stesso `workspace.title`.
2. Prova **Titolo in maiuscolo** nella barra degli strumenti in alto. Scrive in Data; i binding aggiornano entrambe le viste.
3. Sposta, ridimensiona, comprimi o massimizza la finestra, poi ripristinala. La finestra flottante non è modale: il contatore sullo sfondo resta utilizzabile, anche mentre modifichi o comprimi la finestra.
4. Chiudi con **Fatto** o × e riaprila. La chiusura modifica `workspace.open`; Source e la bozza vengono mantenuti.

I dati di esempio provengono da `05-floating_data.tytx`. Anche il Bag associato inizializza a zero il contatore dimostrativo. Il valore del contatore usa `"^.clicks"` con `mask="Background clicks: {}"`; le espressioni puntatore appartengono agli attributi, non al testo dei nodi. Facendo clic sul pulsante scrivi solo in Data locale. In questo esempio didattico non sono previste operazioni di salvataggio né persistenza sul server.

La finestra espone `window.frame.top`, `.center` e `.bottom`: una barra degli strumenti in alto, un formlet al centro e un comando **Fatto** allineato a destra in basso. Restano tutti gli stessi componenti durante le operazioni sulla finestra.

Spostamento, ridimensionamento e compressione sono abilitati per impostazione predefinita per floatingPane; qui la massimizzazione è abilitata esplicitamente.


**Tre aree della barra degli strumenti:** la finestra contiene un solo `framePane`. L’area sinistra ospita una barra verticale di icone, quella superiore la barra degli strumenti principale e quella inferiore le azioni di chiusura o Salva/Annulla. Al centro restano i campi modificabili. Prova un comando a sinistra e osserva l’aggiornamento degli stessi dati al centro; la direzione della barra cambia la presentazione, non la proprietà dei comandi.
