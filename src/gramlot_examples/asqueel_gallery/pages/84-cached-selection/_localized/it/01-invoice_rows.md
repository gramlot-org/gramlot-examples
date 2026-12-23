<a id="ge-db-grid-cached-01"></a>
# Solo Asqueel · righe di fattura memorizzate nella cache

La griglia legge le righe di fattura unite a clienti, fatture e prodotti dalla
copia locale Base di XL. Scegli fino a 500.000 righe; la fixture ne contiene 410.429.

Fino alla soglia mostrata nella griglia, la selezione viene caricata
completamente. Oltre tale soglia, Asqueel materializza uno snapshot numerato nel
proprio schema di cache. Normalmente, il browser conserva solo 200 righe. Scorri
per richiedere un'altra finestra; le risposte sostituiscono il Bag ridotto. Le
intestazioni e i numeri di riga descrivono il totale sul server.

Fai clic sull'intestazione di una colonna per ordinare; fai di nuovo clic per
invertire l'ordinamento. Fai Maiusc-clic su un'altra intestazione per aggiungere
un criterio. Frecce e numeri indicano direzione e priorità. La ricerca richiede
che tutte le parole compaiano nelle colonne di testo; viene eseguita sul server
ed è diversa da searchOn per valori numerici o date digitati. Entrambe riportano
lo scorrimento all'inizio.

I tempi mostrano conteggio, materializzazione, disponibilità della prima
finestra, lettura della finestra sul server, tempo da scorrimento a disponibilità,
ricerca sul server, tempo da ricerca a disponibilità e ordinamento sul server.
La disponibilità lato client esclude il rendering; il tempo totale della ricerca
include il debounce di 200 ms. La latenza della prima finestra non corrisponde al
tempo necessario per trasferire l'intera selezione. La lezione JSONL resta
disponibile per selezioni complete mantenute in memoria.

La cache è per pagina e viene eliminata alla chiusura; Ricarica ricrea lo
snapshot. Se il server si arresta bruscamente, è necessario pulire esplicitamente
la cache. Le altezze delle righe non caricate sono stimate. Questo esperimento
disabilita il ridimensionamento e il riordino manuali delle righe e non consente
modifiche.
