# Calendari incorporati e popup

**Prova:** scegli un giorno nel calendario incorporato, poi apri il calendario popup. Entrambi i calendari e il campo di testo mostrano la stessa data.

Scegli un giorno o inserisci una data. Il calendario incorporato, il popup e il campo di solo testo condividono lo stesso valore Data. Scopri quando usare un calendario accanto alla pagina o all’interno di un campo data.

**Usa:** la raccolta di input 0.3, labelbox e i binding Data tipizzati. Nessun endpoint, store o motore di convalida.

<details>
<summary>Altri dettagli</summary>

```python
fields.dateTextBox(value="^date", lbl="With popup")
fields.dateTextBox(value="^date", lbl="Text only", calendar=False)
fields.dateCalendar(value="^date", lbl="Choose a day")
```

`dateTextBox` ha un pulsante calendario per impostazione predefinita (`calendar=True`). `dateCalendar` mostra lo stesso calendario direttamente nella pagina. Tutte e tre le dichiarazioni usano lo stesso puntatore: scegliendo o inserendo una data, si aggiornano tutte le viste. Data contiene una data civile (`D`), mai l’etichetta formattata. **Cancella** imposta il valore su null; **Oggi** e l’inserimento in linguaggio naturale usano la data locale odierna del browser. Il valore iniziale dell’esempio non imposta il giorno di riferimento. Un’applicazione può specificare esplicitamente `workdate` quando è prevista una data di lavoro diversa.

Usa le frecce per scorrere i mesi. Nella griglia dei giorni, i tasti freccia spostano la selezione di un giorno o di una settimana, Home/End spostano rispettivamente a lunedì/domenica, PageUp/PageDown cambiano mese e Invio o Spazio selezionano. La sola navigazione non modifica Data. Alt+Down apre il calendario del campo di testo; Esc lo chiude e riporta il focus al campo. La selezione nel popup conferma subito la data. Il testo non valido rimane una bozza finché non viene corretto o annullato.

Le settimane del calendario iniziano di lunedì; le etichette di mesi e giorni seguono le impostazioni locali della pagina (`it-IT` qui). **Sola lettura** blocca tutti e tre i controlli. Usa Impostazioni (⚙) nel piè di pagina della galleria per confrontare le posizioni delle etichette. Il calendario condivide il contratto `lbl_position`, `lbl_` e `box_` degli altri input. Le schede non superano i 24rem e i campi di testo i 14rem.

**Dati di esempio:** `03-date_calendar_data.tytx` fornisce il valore iniziale di Bag in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato della UI; i binding gestiscono le modifiche successive.

</details>
