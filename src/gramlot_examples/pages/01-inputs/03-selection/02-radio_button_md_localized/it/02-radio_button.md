# Pulsanti di opzione singoli

**Prova:** seleziona Standard, Express e Ritiro, uno alla volta. I rispettivi valori booleani sono esclusivi all'interno di un gruppo; la scelta indipendente appartiene a un altro gruppo.

Ogni pulsante di opzione è associato al proprio valore booleano. Un gruppo condiviso rende le scelte esclusive; un gruppo separato le mantiene indipendenti.

**Usa:** la raccolta di input 0.3, labelbox condiviso, Source, Data e i binding. Nessuna chiamata agli endpoint, store o motore di convalida.

<details>
<summary>Maggiori dettagli</summary>

`radioButton` usa un valore booleano per ogni controllo; `group` identifica il gruppo esclusivo all'interno del modulo Source corrente (o della pagina). Selezionando Express si scrive `express=True` e si deseleziona l'opzione selezionata dello stesso gruppo. Usa i tasti freccia per spostarti tra le opzioni oppure fai clic sulle etichette. Confronta con w03: `radioButtonText` memorizza invece un solo codice selezionato. Si tratta di due contratti di valore distinti.

Tutti i controlli usano `lbl`, `lbl_position` (TL per impostazione predefinita; un puntatore lo fa seguire a Data) e i prefissi di stile `lbl_`/`box_` condivisi. Disattiva i controlli per confrontarne il comportamento comune. Le varianti di layout delle etichette si trovano in Settings (⚙) nel piè di pagina della galleria.

**Dati di esempio:** `02-radio_button_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell'interfaccia inizializzano lo stato dell'interfaccia utente; i binding gestiscono le modifiche successive.

</details>
