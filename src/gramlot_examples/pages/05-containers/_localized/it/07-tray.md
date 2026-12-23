# Area di lavoro a vassoio

Organizza una piccola area di lavoro senza ricrearne i contenuti. Le quattro schede contengono widget comuni: un layout con bordi e schede, due cursori, una lista di controllo e un editor di note. Ogni helper crea una scheda; un ciclo compone l’area di lavoro.

## Prova

1. Modifica la nota e il campo Owner. Trascina una scheda dalla barra del titolo scura, poi ridimensionala usando la maniglia in basso a destra. Le modifiche e le schede attive restano al loro posto.
2. Seleziona una scheda, poi fai Shift+clic su un’altra. Il bordo ne indica la selezione. Trascina il titolo di una scheda selezionata per spostarle entrambe mantenendo la distanza. In alternativa, trascina da uno spazio vuoto del vassoio per racchiudere più schede. Shift le aggiunge alla selezione; Escape annulla il rettangolo.
3. Avvicina due schede: sullo stesso livello si fermano quando entrano in contatto. Apri l’icona dei livelli in alto a destra e scegli un livello intero diverso (da −10 a +10). Le schede su livelli diversi possono sovrapporsi; i numeri più grandi appaiono in primo piano. Una modifica del livello che causerebbe una sovrapposizione viene rifiutata.
4. Ruota usando la maniglia in alto a sinistra; cambia lo zoom con l’altra icona in alto a destra. Il contatto viene calcolato in base al rettangolo esterno trasformato di ciascuna scheda, senza considerare ombre e angoli arrotondati. I campi restano interattivi.
5. Imposta **Grid px** e **Shift °** nella barra degli strumenti. Tieni premuto Shift mentre sposti, ridimensioni o ruoti per agganciarti alla griglia; rilascialo per muoverti liberamente. **Grid** mostra solo la griglia. Un passo pari a zero disattiva l’aggancio.
6. Scegli **Save layout**, riordina le schede e scegli **Restore**. Posizione, dimensioni, livello, rotazione, zoom, selezione e impostazioni della barra degli strumenti tornano allo stato salvato. I contenuti delle schede non vengono ripristinati.
7. **Lock layout** nasconde le maniglie e disattiva la disposizione, mentre campi, schede e pulsanti restano utilizzabili.

L’area di lavoro mantiene intenzionalmente la sua larghezza anche sugli schermi stretti: scorri per raggiungere tutte le schede, invece di comprimere i controlli in colonne illeggibili.

## Cosa va dove

L’elemento esterno `framePane` fornisce una regione superiore per una normale barra degli strumenti `menu(presentation="bar")` e una regione centrale per il `trayPane`. Il vassoio gestisce la disposizione; la barra degli strumenti usa binding per le sue impostazioni. Ogni elemento figlio diretto ha un `node_label` stabile e un `lbl`. L’appartenenza fornisce la cornice delle schede e le maniglie per disporle.

`storepath="layout"` punta al Data Bag. Ogni elemento figlio usa il proprio `node_label` come chiave di riga:

| Percorso | Significato |
| --- | --- |
| `layout.workspace.left`, `.top` | Posizione nelle coordinate del vassoio |
| `layout.workspace.width`, `.height` | Dimensioni della scheda senza scala |
| `layout.workspace.layer` | Livello di sovrapposizione e collisione |
| `layout.workspace.rotation` | Angolo in gradi |
| `layout.workspace.scale` | Fattore di zoom; 1 significa 100% |
| `layout.workspace.selected` | Stato di selezione |

L’elemento fratello `07-tray_data.tytx` fornisce la disposizione iniziale come Bag. I contenuti delle schede hanno datapath distinti (`project`, `mixer`, `checklist`, `memo`). Modificare la geometria aggiorna la presentazione DOM degli stessi widget; non li sostituisce né ricrea il loro Source.

## Il salvataggio è un’operazione sui dati

L’esempio copia `layout` e `ui` con `deepcopy()` in percorsi separati per gli snapshot. Il ripristino li ricopia nelle posizioni originali. Questo mostra un ciclo completo di salvataggio e ripristino del layout **all’interno della pagina corrente**: se ricarichi la pagina, lo snapshot viene perso. Un’applicazione può serializzare quel Bag come TYTX e salvarlo tramite la propria API server. L’esempio non salva automaticamente nella memoria del browser o su disco.

Usa la scheda Code per confrontare le versioni Python e JavaScript. Gli helper sono normali funzioni: riutilizzane uno con un datapath diverso per assegnargli dati indipendenti.
