# Pubblicare una richiesta cliente

Il browser pubblica load_customer con un argomento pkey denominato. Se ometti pageId, viene selezionato il suo PageStore. subscribe_load_customer=True attiva il controller server denominato.

1. Carica la chiave 1: appare Mario Rossi e lo stato diventa loaded.
2. Carica la chiave 2: Anna Bianchi sostituisce il record e l'ID caricato diventa 2.
3. Carica la chiave 99: lo stato diventa error, con il messaggio Customer not found. Anna e il suo ID caricato rimangono visibili.
4. Carica di nuovo la chiave 1: l'errore scompare e il record cambia.

customer.record contiene il record. customer?pkey e customer?status sono attributi del nodo; customer.error contiene l'errore applicativo. dataBinder associa quel ramo a view.customer. Il client reagisce tramite binding ordinari.

La pubblicazione ok conferma la convalida e l'accettazione prima dell'esecuzione dei subscriber; non è il risultato della ricerca. Gli errori previsti vengono intercettati esplicitamente dal controller e scritti in Data; le eccezioni impreviste vengono registrate dal server. Non esiste un percorso di errore implicito né una risposta di completamento.

I record fissi permettono di eseguire l'esempio senza un database. Sostituisci read_customer con l'accesso al database dell'applicazione. Al momento i controller vengono eseguiti in modo sincrono; il caricamento potrebbe essere troppo rapido per essere visibile.


In caso di successo, il PageStore pubblica customer_loaded nella pagina del mittente convalidata page_id.
Il dataController subscribe_customer_loaded del browser scrive il ramo della notifica,
visualizzato come **Evento server**. Nell'uso tra pagine, questo appare nel mittente,
mentre il binder aggiorna il destinatario. L'accettazione e questo evento sono indipendenti.

Anche il controller del browser legge _subscription_metadata.pageId e visualizza
**Evento server — ID PageStore**. Il server fornisce separatamente l'identità del PageStore di origine dal payload dell'applicazione; non si tratta dell'ID del browser destinatario.
