# groupBox: raggruppa i campi e copia i dati

**Prova così:** Modifica il cliente, poi usa il comando di copia del gruppo. Viene copiato solo quel percorso dati; la nota nell'altro gruppo è esclusa. TYTX preserva i tipi.

Raggruppa i dati del cliente sotto un'intestazione. Copia TYTX con i relativi tipi oppure scegli JSON semplice dal menu di copia.

**Usa:** gli input e le raccolte di layout della versione 0.3, labelbox e i binding Source/Data. Non servono database, servizi per salvare moduli o endpoint.

<details>
<summary>Ulteriori dettagli</summary>

`groupBox` fornisce un'intestazione attorno ai figli Source inseriti nello slot. `lbl_variant="underline"` offre un'intestazione più discreta. `copy=True` legge il Bag corrente nel `datapath` esplicito del gruppo, inclusi i dati annidati. Per impostazione predefinita, il testo copiato negli appunti è TYTX, che preserva i tipi supportati e gli attributi dei nodi. L'opzione JSON del menu usa i valori del Bag come oggetto semplice; omette gli attributi dei nodi e può perdere le distinzioni tra i tipi. Non copia il testo visualizzato, le bozze rifiutate né i dati non correlati. Il browser deve consentire la scrittura negli appunti; se l'operazione viene negata, il messaggio viene mostrato accanto all'azione di copia senza modificare Data.

**Dati di esempio:** `06-group_box_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell'interfaccia inizializzano lo stato UI; i binding gestiscono le modifiche successive.

</details>

## Intestazione selezionabile

Apri il piccolo chevron accanto a **Nota interna** e scegli **Nota pubblica**. `lbl_values` fornisce le opzioni `code:Caption`; `lbl_value="^other.kind"` legge e scrive il codice in Data. L'intestazione mostra la relativa didascalia. La nota e il suo widget restano invariati: selezionare un'intestazione non sostituisce il contenuto. Lo stesso menu labelbox funziona con HTML standard e componenti di input. Un semplice `lbl` resta un'etichetta fissa.
