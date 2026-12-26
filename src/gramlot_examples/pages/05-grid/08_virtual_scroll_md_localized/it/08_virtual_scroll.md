# Scorrimento · 1.000 righe residenti

L'intero Bag viene caricato prima di iniziare. La griglia disegna le righe visibili e
un piccolo margine attorno a esse; scorrere non recupera altri record da un server.

1. Trascina la barra di scorrimento fino a **R1000**, poi torna in cima.
2. Alcune note di consegna occupano più righe. Trascina il bordo inferiore del numero di una riga
   per ingrandirla; scorri altrove e poi torna indietro. La sua altezza resta associata a quel record.
3. Fai clic su **Categoria**, poi Maiusc-clic su **Quantità**. Le frecce indicano la direzione
   e i numeri la priorità. Tutte le 1.000 righe partecipano all'ordinamento.
4. Cerca **Codice → R0999**, poi cancella con la × interna. Il filtro cerca in
   tutte le righe caricate e, quando lo cancelli, l'ordinamento corrente viene mantenuto.
5. Ridimensiona una colonna o scegli un altro tema in Impostazioni galleria. Le altezze delle righe
   con testo a capo vengono ricalcolate; le altezze esplicite delle righe restano locali a questa griglia.

Le altezze naturali delle righe non ancora visibili vengono stimate finché non sono misurate. L'estensione
della barra di scorrimento può quindi cambiare quando nuove righe su più linee entrano nell'area visibile. I numeri di riga descrivono
la vista filtrata corrente, non le chiavi del database. Trascinare una riga modifica l'ordine di questa vista;
l'appartenenza e l'ordine originali del Bag vengono mantenuti.

L'esempio inizia con 1.000 righe. Mostra il rendering delle righe residenti nell'area visibile,
non il caricamento parziale dal database né la modifica del database.
