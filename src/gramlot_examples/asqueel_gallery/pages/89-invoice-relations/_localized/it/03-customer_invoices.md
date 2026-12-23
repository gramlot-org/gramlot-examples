# Sfoglia le fatture dei clienti

L’albero elenca fino a 25 clienti con fatture, in ordine alfabetico. Ogni cliente compare una sola volta, anche se ha più fatture. Apri un cliente, poi una delle sue fatture. Espandi una riga per vedere il prodotto corrispondente. Confronta due fatture per vedere quali righe appartengono a ciascuna. L’albero legge i record da PostgreSQL quando apri i rami.

Apri **Code → Logic** per seguire due tipi di relazione. Un cliente può avere molte fatture e una fattura può avere molte righe. Per entrambe, `relManyResolver` usa l’ID dell’entità padre. Una riga fa riferimento a un prodotto. Qui `relOneResolver` legge `product_id` quando apri la riga. Ad esempio, «Riga 2 · Quantità 79» significa 79 unità del prodotto mostrato sotto.

Questo albero di sola lettura mostra una relazione per riga. Il server verifica l’intero percorso prima di restituire un prodotto. I prodotti sono nodi terminali.
