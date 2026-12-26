# Campi ora

**Prova:** cambia ore e minuti, poi esci dal campo. Confronta la seconda vista: il valore memorizzato è un orario civile, non un timestamp.

Modifica un orario civile con ore, minuti e secondi facoltativi. I due campi mantengono lo stesso valore tipizzato.

**Usa:** la raccolta di input 0.3, labelbox, Data tipizzato, la lingua della pagina e la formattazione Gramlot. Nessuna chiamata agli endpoint né motore di convalida.

<details>
<summary>Ulteriori dettagli</summary>

Digita `14:35`, `14:35:20` o `14:35:20.125`. La modifica usa il formato a 24 ore; la visualizzazione usa la lingua della pagina e `format` (`short` o `medium`). Una visualizzazione compatta può nascondere i secondi, ma non li rimuove da Data. Metti il campo a fuoco per visualizzare di nuovo l’orario completo.

Python inizia con `datetime.time`; TYTX `H` contiene un orario civile, rappresentato in JavaScript il 1970-01-01 UTC. Non viene applicato alcuno scostamento di fuso orario. La mezzanotte è un valore valido; un campo vuoto scrive null. `25:00` rimane una bozza non valida senza sovrascrivere Data. Premendo Invio o uscendo dal campo si conferma la modifica; Esc la annulla. È supportata la precisione al millisecondo; questo editor non include un selettore popup dell’ora.

Rendi i campi di sola lettura; prova le varianti di layout delle etichette da Settings (⚙) nel piè di pagina della raccolta. Entrambi i controlli rispettano il contratto condiviso di labelbox (`lbl_` e `box_`). Le schede non superano i 24rem.

**Dati di esempio:** `02-time_textbox_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia; i binding gestiscono le modifiche successive.

</details>
