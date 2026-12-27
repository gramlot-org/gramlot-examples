# Cambiare record

**Prova:** scegli Ada, modifica il suo nome, poi seleziona Alan e torna ad Ada. Una scheda segue il datapath selezionato; ogni record conserva i propri valori.

Una scheda può mostrare record diversi. Cambia il suo contesto Data e osserva come cambiano insieme tutti i campi: scoprirai come una variabile `datapath` evita di ricostruire la scheda.

**Usa:** Source, Data, puntatori e binding nativo. Nessuna chiamata agli endpoint.

<details>
<summary>Altri dettagli</summary>

**Obiettivo:** reindirizzare un’intera scheda modificandone il contesto Data.

**Prima di questa lezione:** [b01 · Puntatori](01-pointers.md), [b04 · Modifica nativa](../02-editing/01-native_editing.md).

## Leggi la pagina

Il `filteringSelect` memorizza una **stringa di percorso**, ad esempio `people.alan`, in `current`. Il `datapath="^current"` della scheda segue questa scelta; tutti i riferimenti `.name`, `.field` e `.born` vengono risolti all’interno del record selezionato.

```python
card = pane.article(datapath="^current", class_="card stack")
card.h2("^.name", id="name")
card.textbox(lbl="Edit the name of this record", value="^.name", id="name-field")
```

I record vengono caricati come Bag annidato da `02-variable_datapath_data.tytx`. Il `filteringSelect` usa `default="people.ada"` come contesto iniziale.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. Binding, azioni ed eventuale Logic vengono eseguiti nel browser; le stringhe Python contenenti JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Inizia con Ada Lovelace, Mathematics, 1815.
2. Scegli Alan, modifica il suo nome in “A. M. Turing” e esci dal campo.
3. Scegli Grace, poi di nuovo Alan: il suo nome modificato è ancora presente; il record di Grace non è cambiato.

## Modifica e verifica

Aggiungi una persona sotto `people` nel file Data con `name`, `field` e `born`. Aggiungi il percorso e la didascalia corrispondenti a `values`, ricarica e seleziona quella persona.

**Risposta:** il selettore scrive il nuovo percorso in `current` e la stessa scheda mostra il nuovo record. Non servono handler separati per le tre visualizzazioni o per il campo modificabile.

## Lo stesso esempio nelle fasi successive

Rispetto al contesto fisso di b01, una variabile `datapath` reindirizza insieme le stesse dichiarazioni. Nella lezione c13 successiva, per la versione 0.2.16, questa stessa tecnica seleziona un prodotto, mentre le regole remote dipendono solo dalla sua categoria.

## Limiti e passaggio successivo

Il valore selezionato deve essere un percorso Data, non un oggetto record. Il ricaricamento ricrea i record iniziali; le modifiche locali non sono persistenti. I contesti vuoti/null sono un caso avanzato relativo ai riferimenti, non un nuovo editor di record.

Continua con [b03 · Setter e valori predefiniti](03-setters_and_defaults.md). La [guida al data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) spiega il contratto completo.

**Dati di esempio:** `02-variable_datapath_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; i binding gestiscono le modifiche successive.

</details>
