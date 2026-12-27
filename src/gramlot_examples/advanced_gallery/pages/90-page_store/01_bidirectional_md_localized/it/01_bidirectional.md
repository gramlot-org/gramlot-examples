# Binding bidirezionale di Bag

Due nodi dataBinder associano l’ordine del server a view.order e view.mirror. L’inizializzazione dello snapshot precede le modifiche in tempo reale.

1. Modifica la prima quantità impostandola a 5 e poi esci dal campo: la seconda diventa 5 e il totale diventa 62.50.
2. Modifica la seconda quantità impostandola a 3: la prima si aggiorna di conseguenza e il totale sul server diventa 37.50.
3. Inserisci -1: il controller scrive uno stato di errore, mantenendo il totale valido precedente.
4. Inserisci 4 per ripristinare la situazione.

Il PageStore separato crea la propria recipe in main. Il suo dataController reagisce a order.quantity e scrive il totale e lo stato. Non serve alcun dataSetter, calcolo lato client o RPC. Il binder che origina la modifica viene escluso dall’eco della modifica; l’altro binder la riceve.
