# Annotazioni sulle immagini

> **Cosa imparerai**
>
> Aggiungere annotazioni a un'immagine con un `drawingPane`. Il componente mette a disposizione
> la propria barra degli strumenti e scrive direttamente le forme modificabili in un Data Bag.

## Provalo

Scegli **Arrow**, **Draw** o **Circle** e trascina sulla planimetria. Scegli **Text**,
fai clic sull'immagine, scrivi una nota e premi Enter. Escape annulla la modifica del testo.
Usa **Select** per spostare un'annotazione; fai doppio clic su una nota di testo per modificarla.
**Color** e **Pen size** modificano l'annotazione selezionata e i tratti successivi.
**Delete** rimuove l'annotazione selezionata.

Apri Inspector e osserva `drawing.annotations` in Data mentre disegni o sposti
un'annotazione. L'immagine rimane invariata: le annotazioni sono un livello sovrapposto separato.
Puoi staccare Example, Explanation e Code per confrontarli affiancati;
chiudendo un pannello staccato, questo torna nella sua scheda.

## Il codice essenziale

`datapath="drawing"` assegna all'esempio una propria area Data. Il percorso relativo
`.annotations` appartiene a quell'area. Il relativo `06-drawing_data.tytx`
la inizializza come **Bag** vuoto, caricato dalla galleria prima dell'avvio della pagina.
`drawingPane` modifica quel Bag originale; la pagina non ha bisogno di codice di inizializzazione.

`image=IMAGE` fornisce una piccola planimetria SVG autonoma, quindi questo esempio
non ha bisogno di un server per le immagini. Sostituisci quella costante con l'URL della tua immagine.
`annotations="^.annotations"` collega il componente al Bag originale.
Il componente fornisce gli strumenti; la pagina non implementa gli eventi di disegno
né duplica la barra degli strumenti. `height="480px"` riserva un'area utilizzabile per le modifiche.

## Contenuto del Bag

Ogni annotazione è un Bag figlio con un tipo, coordinate, colore e spessore del tratto.
Le frecce memorizzano i due estremi; i cerchi memorizzano un centro e un raggio; i tratti
a mano libera memorizzano un elenco di punti; le annotazioni di testo memorizzano il testo e la posizione.
Le coordinate si riferiscono alle dimensioni originali dell'immagine, quindi ridimensionare la vista
non modifica la geometria salvata. Modificare o eliminare una forma aggiorna questo Bag.

Questo esempio conserva le annotazioni **solo nei dati della pagina corrente**. Non carica
l'immagine, non vi incorpora le annotazioni e non salva nulla su un server. Ricaricando la pagina,
si riparte da un Bag vuoto. La persistenza sul server è un passaggio separato.
