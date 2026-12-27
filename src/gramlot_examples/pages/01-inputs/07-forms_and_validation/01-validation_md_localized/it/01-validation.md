# Valori obbligatori e lunghezza

**Prova così:** inserisci un nome di un solo carattere e spostati fuori dal campo. La bozza non valida resta visibile, mentre il valore accettato qui sotto rimane invariato; correggilo inserendo almeno due caratteri.

Prova con un nome mancante, troppo corto o troppo lungo. Scoprirai la differenza tra la bozza visibile in un campo e l’ultimo valore accettato in Data.

**Usa:** la raccolta di input 0.3, la convalida condivisa, labelbox e i binding Data. Nessun servizio per moduli/salvataggio, callback o validatori remoti.

<details>
<summary>Ulteriori dettagli</summary>

```python
fields.textbox(value="^name", lbl="Name", validate_notnull=True,
               validate_len="2:8", validate_len_error="Use 2 to 8 characters.")
```

Digita `A`, poi spostati fuori dal campo: compare il messaggio, mentre il nome accettato resta `Ada`. Prova a inserire più di otto caratteri: il testo non viene troncato. Digita `Grace` e spostati fuori dal campo: entrambe le viste Data si aggiornano e il messaggio scompare. Svuota il campo: compare il messaggio di campo obbligatorio e Data resta `Grace`.

Attiva **Convalida durante la digitazione** per usare `live=True`. Ora le stesse regole vengono applicate a ogni modifica, al termine della composizione con IME. In caso contrario, i campi di testo vengono convalidati al normale evento di modifica/perdita del focus; anche gli editor numerici/data/ora con input da tastiera confermano premendo Invio.

`validate_notnull` rifiuta null e la stringa vuota. Zero e false sono valori. `validate_len="2:8"` accetta da 2 a 8 caratteri, `"2:"` imposta solo una lunghezza minima, `":20"` solo una massima e `"4"` richiede una lunghezza esatta. La lunghezza conta le unità della stringa JavaScript, come nel PoC esistente; non conta i grafemi. Il testo facoltativo vuoto supera la regola di lunghezza, come mostra la nota. Non vengono aggiunti né rimozione degli spazi né normalizzazione.

I messaggi di errore possono essere personalizzati con `validate_notnull_error` e `validate_len_error`; sono contrassegnati come stringhe localizzabili per il futuro servizio di localizzazione. Le regole e i messaggi possono seguire i puntatori Data. La modifica successiva usa le regole correnti. Modificare un’etichetta non elimina una bozza non valida; un valore Data esterno diverso la sostituisce. La convalida non filtra le scritture eseguite direttamente dalla logica dell’applicazione.

Il messaggio condiviso alimenta anche ARIA e la convalida personalizzata nativa. Gramlot resta responsabile delle regole; `maxlength` non viene imposto, perché impedirebbe di inserire e controllare la bozza non valida. La quantità obbligatoria mostra che svuotare un editor con input da tastiera viene rifiutato, mentre zero viene accettato.

**Dati di esempio:** `01-validation_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia utente; i binding gestiscono le modifiche successive.

</details>

Un campo non valido mantiene uno sfondo rosso pallido. Il messaggio appare in sovrapposizione senza spostare gli altri campi,
poi sfuma dopo circa due secondi (nessuna animazione se è attiva la riduzione del movimento). Porta il puntatore sul campo o focalizzalo per rileggere il messaggio;
premi Escape per chiuderlo. L’errore e l’ultimo valore Data accettato restano finché il campo non viene corretto.
