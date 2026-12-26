<a id="ge-db-grid-cached-01"></a>
# Solo Asqueel · righe di fattura in cache

La griglia legge le righe di fattura dalla copia locale XL di Base e le collega a clienti, fatture e prodotti. Puoi richiedere fino a 500.000 righe. I dati di esempio ne contengono 410.429.

Fino alla soglia indicata nella griglia, il browser carica l’intera selezione. Oltre la soglia, Asqueel ne salva una copia numerata nello schema della cache. Di norma il browser mantiene in memoria solo 200 righe. Quando scorri la griglia, il browser richiede un altro blocco di righe e sostituisce il contenuto della Bag con la risposta. Le intestazioni e i numeri di riga si riferiscono al totale sul server.

Fai clic sull’intestazione di una colonna per ordinare le righe. Fai di nuovo clic per invertire l’ordine. Per aggiungere un criterio, tieni premuto Maiusc e fai clic su un’altra intestazione. Le frecce indicano la direzione e i numeri la priorità. La ricerca sul server trova le righe in cui tutte le parole cercate compaiono nelle colonne di testo, anche in colonne diverse. Per filtrare numeri e date si usa invece searchOn. Entrambe le ricerche riportano la griglia all’inizio.

I tempi indicano quanto occorre per contare le righe, creare la copia in cache, rendere disponibile il primo blocco e leggere un blocco sul server. Puoi anche misurare il tempo trascorso dallo scorrimento alla disponibilità delle righe, la durata della ricerca e dell’ordinamento sul server e il tempo totale della ricerca. Il tempo misurato nel browser si ferma prima che le righe vengano disegnate. Il totale della ricerca include i 200 ms di attesa dopo la digitazione. Il tempo di caricamento del primo blocco riguarda solo quel blocco. Per confrontarlo con il trasferimento di una selezione interamente in memoria, apri la lezione su JSONL.

Ogni pagina ha una propria cache, che viene eliminata alla chiusura. Ricarica ricrea la copia in cache. Se il server si interrompe bruscamente, occorre svuotare la cache a mano. La griglia stima l’altezza delle righe ancora da caricare. In questa prova non puoi modificare i dati, ridimensionare le righe o spostarle manualmente.

## Esplora la stessa selezione per gruppi

Scegli 1.000 righe e apri **Vista raggruppata** a sinistra. Seleziona uno stato per vedere le relative righe di fattura. Chiudi il pannello per rimuovere il filtro sul ramo selezionato.

Scegli **Flat** e trascina l’intestazione di una colonna di date dalla griglia principale a quella raggruppata. Scegli anno e mese. Trascina una colonna di importi e scegli **Somma**. Sposta il mese prima dello stato, passa a **Hierarchical** ed espandi un mese. Dal menu delle impostazioni della griglia raggruppata puoi salvare la configurazione nel browser. Per le selezioni sotto la soglia della cache vedrai solo un riepilogo.
