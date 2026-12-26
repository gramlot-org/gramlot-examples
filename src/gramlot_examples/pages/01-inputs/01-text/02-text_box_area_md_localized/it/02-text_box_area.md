# Campi di testo multilinea

**Prova:** modifica una delle due note. Entrambi i campi multilinea condividono lo stesso testo; Opzioni ti permette di confrontare la modifica in tempo reale con gli aggiornamenti applicati dopo aver lasciato il campo.

Due campi multilinea condividono una nota. Attiva la modifica in tempo reale oppure disattiva i controlli, mantenendo il testo e la selezione.

**Usa:** la raccolta di input 0.3, labelbox condiviso, Source, Data e i binding. Nessuna chiamata a endpoint, store o motore di convalida.

<details>
<summary>Ulteriori dettagli</summary>

`textBoxArea` racchiude un textarea nativo; `rows` e `cols` ne impostano le dimensioni visibili. Quando la modifica in tempo reale è disattivata, lascia il campo per applicare le modifiche. Quando è attivata, il secondo campo segue ogni modifica. Il `textarea` nativo è ancora disponibile nelle lezioni HTML precedenti.

Tutti i controlli usano `lbl`, `lbl_position` (TL per impostazione predefinita; un puntatore fa sì che segua Data) e i prefissi di stile condivisi `lbl_`/`box_`. Disattiva i controlli per confrontarne il comportamento comune. Le varianti di disposizione delle etichette si trovano in Settings (⚙), nel piè di pagina della galleria.

**Dati di esempio:** `02-text_box_area_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia utente; i binding gestiscono le modifiche successive.

</details>
