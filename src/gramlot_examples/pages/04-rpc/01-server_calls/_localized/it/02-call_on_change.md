# Chiama il server quando cambia un valore

**Prova:** Cambia più volte la quantità rapidamente. La richiesta parte dopo che smetti di digitare; confronta lo stato e il preventivo restituito.

Un campo richiede un risultato quando il suo valore cambia. Scopri come un ritardo raggruppa le modifiche ravvicinate e come la pagina distingue una richiesta in attesa dall’ultimo risultato ricevuto.

**Usa:** Data binding e chiamate reattive `dataRpc` ritardate.

<details>
<summary>Altri dettagli</summary>

**Obiettivo:** Effettuare il debounce di una chiamata a un endpoint e distinguere i valori in attesa da quelli ricevuti.

**Prima di questa lezione:** [c02 · Controller](../../03-controllers/01-logic/02-controller.md), [c09 · Endpoint](01-endpoint.md).

## Leggi la pagina

L’endpoint `quote` addebita 10 per ogni unità sotto la quantità 10 e 8 per ogni unità a partire da 10. `quantity="^.quantity"` attiva le chiamate; `_delay=500` aspetta che ci sia una pausa. `_onCalling` scrive lo stato prima dell’invio, `_onResult` dopo aver scritto `.total`.

```python
pane.dataRpc("quote", result_path=".total", quantity="^.quantity", _delay=500, _init=True,
             _onCalling="this.SET('.status', 'Asking the server for ' + quantity)",
             _onResult="this.SET('.status', 'Answered ' + result + ' for ' + quantity)")
```

Python crea Source sul server; il suo equivalente JavaScript lo crea su Node/Bun o in un Worker autonomo. Anche i metodi di Endpoint/fragment vengono eseguiti lì; i binding e qualsiasi Logic vengono eseguiti nel browser. Un Worker non è un server privato.

## Prova e prevedi il risultato

1. Aspetta «Risposta: 10 per 1».
2. Sostituisci Quantità con 12, poi smetti di digitare. Dopo la pausa e la risposta, aspettati un totale di 96 e «Risposta: 96 per 12».
3. In HTTP, controlla le chiamate `quote`; più modifiche all’interno di un’unica finestra di inattività di 500 ms vengono accorpate, ma modifiche separate da intervalli più lunghi possono generare ciascuna una chiamata.

## Modificalo e verifica da solo

Prova separatamente le quantità 9 e 10, aspettando ogni risposta.

**Risposta:** i totali sono 90 e 80. È la soglia dell’endpoint, non un espediente di visualizzazione sul client, a modificare il prezzo unitario. Una rete lenta può rendere più visibile lo stato «In attesa».

## Lo stesso esempio nelle varie fasi

c02 usava `_delay` per un effetto locale sullo stato della ricerca. c10 riutilizza quella dichiarazione per un calcolo sul server; non servono un timer aggiuntivo dell’applicazione, una chiamata fetch né una scrittura separata del risultato in Data. Il calcolo dell’endpoint rimane codice lato server.

## Limiti e passo successivo

Il debounce non garantisce una sola richiesta per qualsiasi sequenza di digitazione. `_delay` sostituisce la chiamata pianificata, mai quella in corso: è possibile avere una sola chiamata in corso alla volta, la sua risposta viene sempre scritta, il primo trigger durante la chiamata attende con i suoi argomenti e viene inviato all’arrivo della risposta, mentre i trigger successivi non fanno nulla finché ce n’è uno in attesa. Un risultato `false` da `_onCalling` non genera chiamate. Qui i callback sono inline e richiedono il profilo CSP consentito.

Continua con [c11 · Chiama al clic](03-call_on_click.md). La [guida alle chiamate al server](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) spiega il contratto completo.

**Dati di esempio:** `02-call_on_change_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia utente; i binding gestiscono le modifiche successive.

</details>
