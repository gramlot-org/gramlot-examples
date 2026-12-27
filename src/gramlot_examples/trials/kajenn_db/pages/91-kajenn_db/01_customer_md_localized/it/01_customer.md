# Caricare e salvare un cliente

La chiave della richiesta è associata a `request.pkey` nel PageStore. Il suo controller legge
`app.customer` tramite `self.db()` e inserisce il record in `customer.record`.
Il nodo cliente contiene gli attributi `pkey` e `status`. Il salvataggio pubblica
`save_customer`; il suo controller convalida la bozza, aggiorna Asqueel ed esegue il commit.

La pagina si apre con un cliente già caricato. All'avvio del PageStore, il suo
controller `_onStart` legge i primi 20 clienti in base alla chiave, li propone per nome in
**Cliente da caricare** e inserisce la chiave del primo nome in `request.pkey`. Scegli
un altro nome per caricarlo oppure digita una chiave in **ID cliente da caricare**.

Nella galleria pubblica, l'host associa `app.customer` a `invc.invc_customer` in
**test_invoice_pg_xl**; `name` è associato a `account_name`. Le chiavi sono stringhe
di 22 caratteri, come `UOoM_JZuPLyFcrTUxRxEIQ`. Si tratta di record dimostrativi inventati,
condivisi con le griglie del database. Il salvataggio modifica il nome e l'indirizzo email del cliente.

Se la ricerca non riesce, il record precedente e l'ID caricato restano invariati. Il salvataggio usa
l'ID caricato, non la chiave richiesta senza successo. Se il nome o l'indirizzo email sono vuoti, il salvataggio viene rifiutato.
Correggi il dato e salva di nuovo: la bozza resta disponibile dopo un errore.

Il runner SQLite autonomo, se usato, inserisce le chiavi **1** e **2**. Si tratta di dati
locali di test, non del database usato dalla galleria pubblica.

La pubblicazione conferma l'accettazione; `saved` nel Bag conferma il commit.
Ricaricando, i dati vengono letti di nuovo dal database. Questo è un database dimostrativo dedicato, non
un framework di autorizzazione delle applicazioni o di risoluzione dei conflitti collaborativi.

Carica lo stesso cliente in un altro frame o in un'altra finestra connessa. Salva qui, poi ricarica
lì: entrambi usano lo stesso database, mentre ogni PageStore conserva la propria bozza. Vince
l'ultimo salvataggio riuscito.
