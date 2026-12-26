# Pulsanti toggle e stato di selezione

**Prova:** attiva e disattiva Enabled e confronta la relativa casella di controllo. Poi prova Read only e Disabled: lo stato del comando e la possibilità di modificarlo sono aspetti distinti.

Un pulsante di comando e una casella di controllo condividono un valore booleano. Il LED e aria-pressed seguono Data.

**Usa:** componenti di comando integrati, Source, Data e il motore di azioni condiviso; l’esempio toggle usa anche input e layout. Nessun endpoint o database.

<details>
<summary>Maggiori dettagli</summary>

`toggleButton(value="^enabled")` scrive un valore booleano tramite l’adattatore Data condiviso. Il LED e aria-pressed mostrano lo stato corrente; Space e Enter attivano il pulsante interno nativo. Lo stato cambia prima dell’eventuale azione; la conferma di un’azione non annulla il cambiamento di stato. Readonly e disabled impediscono all’utente di attivare o disattivare il comando, mentre Data può comunque modificarne lo stato dall’esterno.

**Dati di esempio:** `02-toggle_button_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; i binding gestiscono le modifiche successive.

</details>
