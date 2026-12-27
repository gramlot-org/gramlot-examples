# Campi password

**Prova:** inserisci una password inventata in un campo. L’altro la segue mentre entrambi ne mascherano il testo; questo è un esempio di binding, non un modulo di accesso.

Due campi password condividono un valore di esempio. Il browser maschera i caratteri; modificando un campo, si aggiorna anche l’altro.

**Usa:** la raccolta di input 0.3, la labelbox condivisa, Source, Data e i binding. Nessuna chiamata a endpoint, store o motore di convalida.

<details>
<summary>Altri dettagli</summary>

`passwordbox` racchiude un input password nativo. La mascheratura modifica la visualizzazione, non il valore in Data: questa lezione usa un esempio, che l’inspector può leggere. Si comporta come `textbox` per stringhe, modifiche in tempo reale e labelbox.

Tutti i controlli usano `lbl`, `lbl_position` (TL per impostazione predefinita; un puntatore lo fa seguire a Data) e i prefissi di stile condivisi `lbl_`/`box_`. Disattiva i controlli per confrontarne il comportamento comune. Le varianti di layout delle etichette si trovano in Settings (⚙), nel piè di pagina della galleria.

**Dati di esempio:** `03-passwordbox_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; i binding gestiscono le modifiche successive.

</details>
