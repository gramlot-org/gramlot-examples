<a id="ge-db-grid-03"></a>
# Griglia su una query di database

> **Cosa imparerai** — Inserire il risultato di una query del server in Data e visualizzarlo in una griglia: `dataRpc` → `.selection` → griglia collegata a `.selection.rows`.

La pagina legge `invc.invoice_row` dalla copia in sola lettura di `test_invoice_pg_xl`
(60.179 fatture, 410.429 righe fattura) tramite il modello Asqueel esistente.

## Tre passaggi

1. **`dataRpc`** chiama l’endpoint `load_rows` all’avvio della pagina, quando cambia
   **Numero massimo di righe** (`limit="^.limit"`) e quando viene attivato **Ricarica** `.reload`.
   L’endpoint esegue una query e restituisce un Bag: `rows`, `count` e `requested`.
2. **`.selection`** riceve quel Bag (`result_path=".selection"`). La barra di stato
   è collegata a `.selection.requested` e `.selection.count`.
3. **La griglia** è un `frameGrid` con `storepath=".selection.rows"`. Ogni record è
   una riga i cui campi sono attributi del nodo (`rowMode="attributes"`).

Le colonne derivano dalle relazioni della riga fattura: il nome e lo stato del cliente seguono
`@invoice_id.@customer_id`, il numero e la data della fattura seguono `@invoice_id`, il codice e la descrizione
del prodotto seguono `@product_id`. Quantità, prezzo unitario e totale sono i valori
memorizzati nella riga fattura.

## Dati residenti

Tutte le righe restituite rimangono nel browser. Lo scorrimento visualizza solo la porzione visibile;
la ricerca e l’ordinamento su più colonne operano su tutte le righe caricate senza eseguire una nuova query. Scegli
da 100 a 100.000 righe (1.000 per impostazione predefinita) per vedere come la dimensione della selezione influisce
sul caricamento e sulla ricerca. Se il ricaricamento non riesce, viene segnalato l’errore e viene mantenuta
l’ultima selezione.

## Esamina il codice

In **Code**, scegli un linguaggio e segui gli stessi tre elementi. La griglia è collegata
alle righe, la barra degli strumenti in basso mostra il numero di righe caricate e l’endpoint legge
il numero di record richiesto. Sul server, la query segue le relazioni con il cliente e il prodotto.
L’ordinamento e la ricerca operano sulle righe già caricate.
