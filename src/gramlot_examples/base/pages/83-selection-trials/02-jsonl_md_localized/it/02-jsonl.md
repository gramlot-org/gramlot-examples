<a id="ge-db-grid-05"></a>
# Prova di selezione · JSONL / HTTP

JSONL è il percorso selezionato per la selezione completa in questa lezione e nella
griglia fatture flottante. Gli iteratori TYTX preservano Date e Decimals mentre il
browser crea un Bag isolato. Solo una ricevuta di completamento valida pubblica la
nuova selezione. Le richieste annullate, non riuscite o sostituite preservano
l’ultimo Bag completato con successo.

Scegli fino a 100.000 righe di fattura. Query misura l’esecuzione e il fetch completo;
la codifica lato server misura la codifica di righe JSON TYTX. La ricezione del body
si sovrappone alla decodifica e all’inserimento lato client e non rappresenta il tempo
di rete isolato. Ready termina prima della pubblicazione di Data e del rendering.
La ricerca rimane locale ed esclude debounce e rendering.

Le precedenti lezioni sulle risposte HTTP JSON e WebSocket complete sono state
ritirate. Il loro confronto su 100.000 righe rimane una testimonianza storica in
GC-375. cachedFetch resta una pagina separata, solo Asqueel, con ricerca e
ordinamento lato server e una piccola finestra nel browser. Questo percorso JSONL è
disponibile negli host Kajenn Base locali e nell’anteprima della release.
