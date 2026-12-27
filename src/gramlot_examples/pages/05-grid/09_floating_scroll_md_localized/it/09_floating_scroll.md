<a id="ge-grid-09"></a>
# Griglia flottante · ridimensionamento e scorrimento

Il pannello flottante si apre con 1.000 record già presenti in una Bag residente. Il suo centro
usa un layout flex con 5px di padding su tutti e quattro i lati. FrameGrid occupa lo spazio
rimanente senza un'altezza fissa. La sua area superiore contiene la barra degli strumenti di ricerca;
al centro si trova la Grid. Il pannello flottante non ha una barra degli strumenti dei contenuti separata.
La finestra e la griglia usano i componenti condivisi, senza gestori specifici dell'esempio per il ridimensionamento
o lo scorrimento.

1. Trascina l'angolo inferiore destro della finestra per abbassarla e alzarla. La barra
   degli strumenti di ricerca e le intestazioni delle colonne restano sopra il corpo scorrevole.
2. Allarga la finestra e controlla le note di consegna su più righe. Poi restringila:
   le larghezze dichiarate delle colonne restano invariate, con scorrimento orizzontale quando serve.
3. Trascina il bordo inferiore del numero di una riga per allungarla. Ridimensiona la finestra,
   scorri altrove e torna indietro: la riga mantiene la sua altezza manuale.
4. Focalizza il corpo scorrevole e premi End per raggiungere **R1000**, poi Home per tornare.
   Vengono montate solo le righe visibili e un margine attorno a esse.
5. Cerca **R0999**, cancella il filtro, poi ordina una colonna. Chiudi e riapri il pannello
   flottante: la griglia mantiene la visualizzazione e le altezze delle righe.

La maniglia di ridimensionamento accetta anche i tasti freccia (10 pixel, oppure 1 con Shift).
Le altezze naturali delle righe non ancora visibili vengono stimate finché non sono misurate; l'estensione della barra di scorrimento
può adattarsi man mano che le righe entrano nell'area visibile. I dati restano tutti residenti.
