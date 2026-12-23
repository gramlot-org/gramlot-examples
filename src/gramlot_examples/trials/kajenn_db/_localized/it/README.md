# Galleria clienti di Kajenn e Asqueel

Questo catalogo Python facoltativo dimostra letture e salvataggi reali di clienti in un
file SQLite dedicato. Richiede le versioni rilasciate corrispondenti di Gramlot,
gramlot-py-server e gramlot-examples, con Kajenn e `kajenn-db[asqueel]`.
Non fa parte della galleria standard multipiattaforma né di quella ospitata.

Dal checkout di gramlot-py-server, con quei pacchetti installati:

```sh
python scripts/serve_kajenn_db_gallery.py --database /absolute/path/demo/customers.sqlite --port 8768
```

Apri `http://127.0.0.1:8768/py/`, espandi **Kajenn e Asqueel** e scegli
**Carica e salva un cliente** oppure **Modifica clienti tra finestre**.
Al primo avvio vengono creati i clienti 1 (Mario Rossi) e 2 (Anna Bianchi).
Gli avvii successivi conservano il database, comprese le modifiche salvate e le eliminazioni.
Usa un file dedicato alla dimostrazione; un file esistente deve già contenere questo modello.
Il modello e le pagine appartengono qui; la configurazione dell'host e l'avvio appartengono all'adapter.

## Flusso dei dati

All'avvio, il controller `list_customers` (`_onStart`) legge i primi 20 clienti
in base alla chiave in `customers.values`, le opzioni di **Cliente da caricare**, e imposta
`request.pkey` sul primo cliente in base al nome: la pagina si apre con un record caricato.
Scegliendo un nome si imposta `view.request.pkey`.

Modificando `view.request.pkey` e uscendo dal campo, la modifica viene inviata tramite
`dataBinder` a `request.pkey` nel PageStore della pagina. Il controller imposta
`customer?status` su `loading`, legge con `self.db().table('app.customer')`,
quindi imposta `customer.record`, `customer?pkey` e lo stato `loaded`.
Se il cliente non esiste, viene impostato `error` e vengono conservati l'ultimo record caricato e il relativo ID.

Il pulsante Salva pubblica `save_customer` nel proprio PageStore. Il controller sottoscritto
convalida nome e indirizzo email, imposta `saving`, aggiorna tramite Asqueel ed esegue
esplicitamente il commit prima di impostare `saved`. In caso di errore, esegue il rollback,
mantiene la bozza e inserisce l'errore in Data. La conferma della pubblicazione non indica l'esito del salvataggio;
il binder trasmette l'esito. Il salvataggio riguarda l'ultimo ID caricato, anche dopo
una ricerca non riuscita. Ricaricando, la bozza viene scartata e viene letto l'ID richiesto.

Prova il cliente 99, un nome vuoto oppure `anna@example.com` sul cliente 1. Nell'ultimo caso
viene violato il vincolo di unicità dell'indirizzo email di SQLite; ricaricando si conferma che il record salvato è invariato.

## Frame e finestre collegate

La pagina della famiglia include un iframe cliente diretto e uno annidato. Il suo collegamento
apre una finestra cliente collegata, che può aprire un'altra finestra collegata.
Tutte usano il proprio PageStore e l'unico WebSocket della galleria principale. Una finestra
genitore chiude i propri discendenti. Ogni bozza è indipendente: salva in una finestra,
quindi ricarica in un'altra per leggere il record confermato. Non c'è sincronizzazione
automatica tra bozze né controllo della concorrenza ottimistico; prevale l'ultimo
salvataggio riuscito. È un esempio di modifica dei dati nel database, non di modifica collaborativa.

I controller sono sincroni e usano l'esecuzione nativa nei worker di Kajenn e la durata di vita del database.
Il problema separato della cancellazione asincrona è tracciato in Kajenn #89 e non è
riprodotto né risolto da questo esempio.

## Verifica

`scripts/verify_kajenn_db_gallery.mjs` dell'adapter esegue la galleria reale in un
browser con un database SQLite temporaneo. Copre letture, salvataggi, ID mancanti,
convalida, rollback e ripristino delle transazioni, iframe diretti e annidati,
finestre discendenti, un solo WebSocket fisico e chiusura a cascata. `tests/kajenn/test_kajenn_db_gallery.py` dell'adapter
verifica che l'avvio non reinizializzi mai i dati esistenti.
