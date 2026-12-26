# Vassoio della galleria

Inizia con uno spazio di lavoro vuoto. La barra degli strumenti legge il catalogo della galleria; seleziona un esempio e premi **Add** per aprirlo in una scheda con zoom al **65%**. Aggiungi due volte lo stesso esempio per confrontare copie indipendenti.

## Prova

1. Aggiungi un esempio con campo di testo e uno con cursore. Non viene caricato nulla finché non premi Add.
2. Modifica un campo. Trascina la scheda dalla barra del titolo, ridimensionala dalla maniglia in basso a destra, poi torna al campo: il suo valore viene mantenuto.
3. Usa il controllo dello zoom della scheda per ingrandirla. L'iframe si ridimensiona insieme alla scheda; puoi continuare a scorrere normalmente la pagina quando i suoi contenuti richiedono più spazio.
4. Aggiungi altri esempi. Le schede iniziano disposte su due colonne e lo spazio di lavoro si estende in verticale. Scorri lo spazio di lavoro per raggiungere le righe successive.
5. Cambia il livello di una scheda per sovrapporla a un'altra. Sullo stesso livello, le schede si fermano quando entrano in contatto. Ogni scheda usa i controlli standard del vassoio per selezione, rotazione e ridimensionamento.

Il vassoio e il carousel sono esclusi dal picker per evitare di incorporare ricorsivamente il picker stesso. L'elenco include le lezioni comuni della galleria, non gli strumenti specifici dell'host o i plugin nativi per dispositivi mobili.

## Tre piccole responsabilità

`main` compone un `framePane`: una normale barra degli strumenti con menu sopra un `trayPane` vuoto. `example_picker` crea le scelte raggruppate a partire dal catalogo condiviso, senza duplicarne l'elenco.

Il componente complementare `_data.tytx` inizializza un Bag di layout vuoto e un conteggio di schede pari a zero. All'inizio non viene caricata alcuna lezione.

Il controller JavaScript condiviso `addExample` scrive una riga di geometria in `galleryTray.layout`, identificata dalla `node_label` della nuova scheda. `scale=0.65` viene memorizzato insieme a posizione, dimensioni, livello e rotazione. Poi crea la scheda e il relativo iframe tramite il Builder del browser. Non servono né la costruzione del DOM né un registro di stato separato.

Ogni scheda contiene un iframe. Il controller condiviso del browser imposta `src_wrapper: 'data'` sull'iframe, così la pagina figlia carica i propri Data iniziali senza ripetere le schede della galleria. La pagina gestisce il proprio Source, Data e Logic di Gramlot; il contenitore si occupa solo della disposizione delle schede. Spostando o ridimensionando una scheda ne cambia la presentazione, ma l'iframe e la pagina attiva al suo interno restano gli stessi. Ricaricando il vassoio, queste pagine vengono eliminate; questo esempio non ne salva i contenuti.

I titoli del catalogo e gli URL forniti dall'host sono valori dinamici, quindi usano un `dataSetter` semplice. I normali dati di esempio restano in `_data.tytx`, nella lezione selezionata. La mappatura `gallery_urls`/`galleryUrls` consente inoltre all'esportatore della documentazione di fornire gli URL delle pagine autonome.

Usa i tre controlli a sinistra del titolo di una scheda per ruotarla, ingrandirla e cambiarne il livello.
La x a destra rimuove la scheda e la relativa voce di layout; le altre schede mantengono
i propri contenuti attivi. Il contatore segue il Bag di layout. Le schede aggiunte
hanno chiavi nuove, quindi aggiungerne una dopo averne rimossa un'altra non sostituisce una scheda rimasta.

## Etichette dei campi

`lbl` dichiara l'etichetta visibile e la associa all'input tramite il labelbox
condiviso. Non serve un elemento HTML label separato né ripetere il nome ARIA.
