# Revisione del focus dei widget

Questa pagina Python locale mette alla prova controlli Gramlot reali con la palette Base proposta.
Scegli Light o Dark nell'intestazione e spostati tra i controlli con Tab e Shift+Tab.
Gli slider orizzontali e verticali hanno un contorno di focus da tastiera di 1 px, una distanza di 3 px e un raggio degli angoli di 4 px. Anche le caselle di controllo e i pulsanti di opzione hanno una distanza di 3 px. I campi di testo con bordo mantengono il loro indicatore di focus interno.
I tasti freccia agiscono sui controlli compositi. In Field states, inserisci un'email non valida e
spostati fuori dal campo. Torna indietro per confrontare il bordo di convalida con l'indicatore di focus.

Il foglio di stile della pagina contiene la proposta di palette e le regole native di focus HTML.
La patch di accompagnamento applica il trattamento del focus all'interno dei componenti e degli editor Gramlot.
È limitata alla build di revisione. Applicando la patch a una copia separata del core 0.4 ed eseguendo `npm --prefix js run build`, si preparano sia gli asset del browser sia
le risorse Python corrispondenti.

Esegui `python -m gramlot_examples.trials.focus.serve` con i sorgenti Python di quella copia,
gli esempi 0.4, l'adattatore Python con supporto per il terminale e il database demo di fatture Asqueel esistente in sola lettura. La pagina locale si apre all'indirizzo http://127.0.0.1:8078/.
Il terminale mostra i caratteri digitati. I file campione caricati mantengono nomi e dimensioni nella
sessione della pagina. Ogni visualizzazione usa gli stessi widget e conserva i relativi Data.

Al momento, il campo di ricerca della barra degli strumenti della griglia riceve il focus al clic e viene ignorato da Tab.
Questo rimane un problema di navigazione da tastiera, indipendentemente dall'indicatore visivo del focus.
