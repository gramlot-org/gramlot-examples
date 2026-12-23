# Combina testo libero e suggerimenti

**Prova:** scegli una città suggerita, poi inserisci una città che non è nell’elenco. Entrambe vengono accettate: i suggerimenti facilitano l’inserimento di testo libero, senza limitarlo.

Scegli una città suggerita o inseriscine un’altra. Due campi condividono lo stesso testo; i suggerimenti non limitano ciò che puoi scrivere.

**Usa:** la raccolta di input 0.3, labelbox, i binding Source e Data. Nessun endpoint o motore di convalida.

<details>
<summary>Ulteriori dettagli</summary>

Digita `Pa` e scegli **Parigi** dai suggerimenti. Poi digita una città che non è nell’elenco e premi Invio o esci dal campo: il nuovo testo viene accettato e appare in entrambi i controlli.

```python
fields.comboBox(value="^choice", values="Rome,Paris,Berlin", lbl="City")
```

`comboBox` memorizza il testo, inclusa la didascalia di un suggerimento scelto. Confrontalo con **Filtering select**, che accetta solo le opzioni elencate e ne memorizza i codici. Se `values` contiene coppie `code:Caption`, comboBox memorizza comunque la didascalia, non il codice.

La freccia apre tutti i suggerimenti. Su/Giù sposta la selezione; Invio o un clic la conferma. Esc annulla una bozza non confermata. Il testo vuoto scrive una stringa vuota; un valore iniziale null non modificato resta null. `live=True` abilita l’aggiornamento del testo durante la digitazione, usando lo stesso binding e la stessa gestione IME di textbox.

`values`, `lbl_position` e readonly possono seguire i puntatori Data. Modificare l’etichetta mantiene intatti l’input e la posizione del cursore. Card e campi restano compatti e usano il contratto di stile condiviso `lbl_` e `box_`.

**Dati di esempio:** `05-combo_box_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; i binding gestiscono le modifiche successive.

</details>
