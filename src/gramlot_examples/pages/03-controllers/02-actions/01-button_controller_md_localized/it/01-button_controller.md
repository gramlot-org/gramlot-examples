# Esegui un controller da un pulsante

**Prova:** premi normalmente il primo pulsante, poi con Shift o Alt. Il controller annidato riceve il conteggio dei clic e i tasti modificatori; gli altri pulsanti attivano percorsi Data.

Un controller all'interno di un pulsante viene eseguito quando fai clic. Scopri come il pulsante fornisce all'azione i parametri del clic, inclusi i tasti modificatori.

**Usi:** binding dei dati e controller locali dei pulsanti.

<details>
<summary>Altri dettagli</summary>

**Obiettivo:** usare un meccanismo dichiarato per il pulsante e ispezionarne i parametri del clic.

**Prima di questa lezione:** [c02 · Controller](../01-logic/02-controller.md), [c05 · Metodi Node](../01-logic/05-node_methods.md).

## Leggi la pagina

Il primo pulsante ha un controller annidato; gli altri usano `fire` o `fire_<name>`. La precedenza dei meccanismi non è una scelta: combinarne più di uno sullo stesso pulsante è un errore. Un meccanismo rende il pulsante non di invio.

```python
button = nested.button("Press me, also with Shift or Alt", id="press")
button.dataController("this.SET('.clicks', button_counter)")
```

Questo estratto ridotto si concentra sul contatore; la pagina fornita scrive anche i tasti modificatori. Gramlot fornisce `button_counter`, i valori booleani dei modificatori e `_evt`.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python contenenti JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Fai clic sul primo pulsante tenendo premuto Shift: contatore 1 e tasti Shift.
2. Fai clic su Save tenendo premuto Alt: il risultato dice “fired with Alt”.
3. Fai clic su Save e close senza tasti modificatori: il log riceve “save, close” nell'ordine di dichiarazione.

## Modifica e verifica

Aggiungi un altro clic sul primo pulsante senza tasti modificatori.

**Risposta:** il contatore è 2 e keys diventa none. Non hai scritto una routine per incrementare il contatore né estratto tu i modificatori dall'evento del browser.

## Lo stesso esempio nelle fasi successive

Nella successiva **0.2.14** [c11 · Chiamata al clic](../../04-rpc/01-server_calls/03-call_on_click.md), lo stesso schema con un pulsante annidato usa `dataRpc` per una chiamata al server. Il framework fornisce il dispatch, la gestione delle risposte e degli errori e l'inserimento del risultato, quindi un controller del clic non deve coordinare autonomamente la richiesta. Entrambe le fasi restano esplicite: le azioni locali non implicano all'improvviso la persistenza sul server.

## Limiti e passaggio successivo

Il contatore appartiene al pulsante e sopravvive alla ricostruzione di quel nodo; un pulsante appena creato non ha la stessa identità. Non aggiungere un `action` al pulsante esistente con controller annidato.

Continua con [c07 · Eventi](../03-events/01-events.md). La [guida al data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) spiega il contratto completo.

**Dati di esempio:** `01-button_controller_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell'interfaccia inizializzano lo stato dell'interfaccia; i binding gestiscono le modifiche successive.

</details>
