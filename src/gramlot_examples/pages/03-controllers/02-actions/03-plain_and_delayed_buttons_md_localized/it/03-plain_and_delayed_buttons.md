# Azioni ritardate

**Prova:** fai clic rapidamente più volte su un pulsante ritardato, poi attendi. Confronta la sua singola esecuzione raggruppata con l’azione immediata e il ripristino nativo del modulo.

Ripristina un normale modulo HTML, poi confronta la stessa azione Gramlot con e senza ritardo. Più clic ravvicinati diventano un’unica esecuzione; sotto viene mostrata la dimensione del gruppo.

**Usa:** Source, Data e azioni/controller dei pulsanti; aggiunte di core 0.2.19: `html_button` e `_delay` dei pulsanti. Nessun Web Components né chiamata a endpoint. Le lezioni precedenti mantengono l’ambito della release originale.

**Prova:** modifica Valore nativo e premi Ripristino nativo. Fai clic due volte su Azione immediata: Esecuzioni aumenta di due. Fai clic rapidamente tre volte su Azione ritardata: dopo 600 ms dall’ultimo clic, Esecuzioni aumenta di uno e Clic mostra 3. Il nuovo gruppo riparte da 1. Il controller ritardato fa lo stesso con un metodo con nome. La conferma ritardata mostra una sola domanda dopo il gruppo; Annulla non esegue l’azione.

<details>
<summary>Ulteriori dettagli</summary>

`html_button` restituisce un `<button>` nativo, senza tipo implicito né meccanismo di clic Gramlot. Qui `type="reset"` permette al browser di ripristinare un campo non associato. Usa `type="button"` per un pulsante semplice che non deve inviare un modulo; per gli eventi espliciti usa `connect_onclick`. `action`, `ask`, `fire` e `_delay` appartengono a `button`, non a `html_button`.

Sia i pulsanti immediati sia quelli ritardati vengono restituiti come `<button>`. L’esempio ritardato aggiunge solo `_delay=600`; l’azione resta invariata. Ogni clic fa ripartire il timer. L’ultimo evento fornisce i modificatori e l’azione ritardata legge i propri argomenti al momento dell’esecuzione. `_counter` è il conteggio del gruppo; un controller annidato lo riceve come `button_counter`. Senza ritardo, il contatore esistente conta tutti i clic ricevuti dal pulsante durante la sua esistenza.

Un contenitore può fornire `_delay` ereditato; uno zero esplicito sul pulsante lo rende immediato. Il ritardo del pulsante precede l’azione, ask, fire e il provider annidato. Il parametro `_delay` di un controller ritarda separatamente i trigger di Data/abbonamento. I listener espliciti per gli eventi nativi vengono comunque eseguiti a ogni clic. Rimuovere il pulsante o chiuderne la pagina annulla il lavoro in sospeso. Non viene introdotta la vecchia protezione legacy di 200 ms che disabilitava i clic immediati.

**Esercizio:** modifica solo `_delay` da 600 a 1200. **Risultato:** l’ultimo clic posticipa la stessa azione di 1,2 secondi; l’azione e la logica del conteggio non cambiano.

**Dati di esempio:** `03-plain_and_delayed_buttons_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia; i binding gestiscono le modifiche successive.

</details>
