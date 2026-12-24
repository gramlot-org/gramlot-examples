# Campi numerici

**Prova:** inserisci un numero decimale, poi del testo non valido e infine esci dal campo. Confronta la bozza modificabile con il valore numerico accettato e la sua copia formattata.

Prova a inserire un numero con la virgola, un intero e un Decimal esatto. Il testo non valido resta nel campo senza modificare Data.

**Usa:** la raccolta di input 0.3, labelbox, Data tipizzato, le impostazioni locali della pagina e la formattazione di Gramlot. Nessuna chiamata a endpoint né motore di convalida.

<details>
<summary>Ulteriori dettagli</summary>

Le impostazioni locali della pagina sono `it-IT`: inserisci `38,25`, senza separatori delle migliaia. L’importo accetta valori da 0 a 100; il campo intero rifiuta le frazioni. `dtype="N"` conserva un Decimal, anche con cifre oltre l’intervallo degli interi sicuri di JavaScript. `format="0.00"` controlla la visualizzazione, non la precisione memorizzata. Il campo Exact Decimal parte da `9007199254740993.25` e il valore memorizzato conserva tutte le cifre: in Python il valore iniziale è un `Decimal`; in JavaScript si crea lo stesso valore con `createDecimal`, importato da `@gramlot/gramlot/page`.

Prova `38x`: resta visibile con un errore, mentre il valore precedente di Data rimane invariato. Svuota un campo per assegnargli null. Premendo Invio o uscendo dal campo, la bozza valida viene salvata; premendo Escape si ripristina l’ultimo valore accettato. Con la modifica in tempo reale, ogni input completo e valido aggiorna Data. Gli input parziali o non validi non sostituiscono mai il valore.

Imposta i campi in sola lettura; prova le varianti di layout delle etichette da Settings (⚙) nel piè di pagina della galleria. Tutti i campi numerici rispettano il contratto condiviso di labelbox (`lbl_` e `box_`). Le schede restano entro 24rem.

**Dati di esempio:** `03-number_textbox_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; i binding gestiscono le modifiche successive.

</details>
