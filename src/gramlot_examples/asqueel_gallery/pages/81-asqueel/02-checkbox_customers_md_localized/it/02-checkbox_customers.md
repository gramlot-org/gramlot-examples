# Più clienti

Scegli uno stato, poi apri **Customers** e seleziona più voci. Il popup resta
aperto e il paragrafo mostra le relative chiavi, separate da virgole. Escape chiude il popup.

`dbSelect` sceglie uno stato. `checkBoxText` richiede **tutti** i clienti che corrispondono a
`condition`, passando lo stato corrente tramite `condition_state`. Questo è un
esempio di Asqueel: le condizioni SQL sono una funzionalità di Asqueel. Il server applica le regole di accesso al database.

L'elenco completo è adatto a insiemi di opzioni limitati, non alla consultazione di una
tabella ampia e senza restrizioni. Questo controllo non supporta la ricerca remota né la paginazione.

Al cambio di stato, le opzioni vengono ricaricate. I codici selezionati esistenti vengono mantenuti; quelli
assenti dalle nuove opzioni compaiono come codici nel riepilogo. Se l'applicazione richiede di cancellare la selezione al cambio di stato,
cancellala esplicitamente.

`value` contiene le chiavi, mentre il suo attributo `_dv_displayedValue` contiene le etichette
attualmente disponibili. Il contratto dei valori è lo stesso del gruppo locale di caselle di controllo.
Per usare un endpoint dell'applicazione invece del servizio database configurato, usa
`method`: restituisci `{rows, identifier, caption}` per l'elenco completo degli elementi consentiti.
