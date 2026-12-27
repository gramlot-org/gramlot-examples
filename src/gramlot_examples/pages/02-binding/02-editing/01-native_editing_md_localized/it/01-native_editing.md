# Modifica i Data condivisi con campi nativi

**Prova:** modifica un campo, poi esci dal campo. Confronta i Data accettati qui sotto; attiva la modifica in tempo reale per vedere gli aggiornamenti mentre digiti.

Un modulo mostra i Data scritti da ciascun controllo. Attiva e disattiva **live**: scoprirai quando la digitazione aggiorna i Data e se ciascun controllo scrive testo, un numero o un elenco.

**Usa:** Source, Data, puntatori e binding nativo. Nessuna chiamata agli endpoint.

<details>
<summary>Più dettagli</summary>

**Obiettivo:** osservare quando un controllo scrive nei Data e quale tipo di valore scrive.

**Prima di questa lezione:** [e06 · Moduli](../../00-html_svg/02-native_controls/01-forms.md), [b01 · Puntatori](../01-paths_and_updates/01-pointers.md).

## Leggi la pagina

I campi di testo e le aree di testo scrivono stringhe; i campi numerici e gli intervalli scrivono numeri oppure null se il valore è vuoto; le date mantengono la loro rappresentazione testuale. Un menu a selezione singola scrive un valore, uno a selezione multipla scrive un elenco. Le caselle di controllo controllano `live` per gli altri campi.

```python
form.input(type=kind, value=f"^.{key}", live="^.live", id=key)
```

I valori sulla destra leggono dagli stessi percorsi. Non c’è alcun gestore dell’applicazione che raccoglie i valori degli input.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python contenenti JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Con live disattivato, digita nel campo Text senza uscire: la visualizzazione dei Data resta «Edit me». Esci dal campo: si aggiorna.
2. Attiva live e digita di nuovo: la visualizzazione segue ogni evento di input.
3. Seleziona la taglia L e modifica Topics: i Data memorizzano rispettivamente un valore e un elenco.

## Modificalo e verifica se hai capito

Svuota Number mentre live è attivo, poi inserisci 7.

**Risposta:** il controllo vuoto scrive null (la sua visualizzazione è vuota), poi il numero 7. Non scrive le stringhe `"null"` o `"7"`. Una data resta una stringa che rappresenta una data; modificarla non la trasforma in un oggetto datetime di Python.

## Lo stesso esempio nelle diverse fasi

In e06 il browser modifica solo i valori dei controlli nativi. Qui `value="^.text"` insieme all’esempio di Data sostituisce il valore letterale e collega le modifiche allo stato dell’applicazione. Per visualizzare i valori a specchio basta un altro puntatore; non serve introdurre una routine di copia per ogni controllo.

## Limiti e passaggio successivo

Usa `change`/uscire dal campo per la prova senza live; non dare per scontato che Enter si comporti allo stesso modo in tutti i controlli nativi. La convalida del browser e la presentazione dei selettori variano.

Continua con [b05 · Caselle di controllo e pulsanti di opzione](02-checkbox_radio.md). La [guida al binding dei dati](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) spiega il contratto completo.

**Dati di esempio:** `01-native_editing_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato della UI; i binding gestiscono le modifiche successive.

</details>
