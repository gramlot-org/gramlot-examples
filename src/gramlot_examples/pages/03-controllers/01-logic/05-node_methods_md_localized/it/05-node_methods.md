# Chiamare metodi su un nodo Source

**Prova:** prova SET, PUT e FIRE e confronta il valore con il contatore delle notifiche. GET legge il valore memorizzato, incluso quello scritto con un PUT silenzioso.

I pulsanti leggono e modificano Data in modi diversi. Imparerai la differenza tra scritture che notificano, scritture silenziose, letture ed eventi generati.

**Usa:** Source, Data e i metodi dei nodi locali.

<details>
<summary>Più dettagli</summary>

**Obiettivo:** distinguere tra scritture che notificano, scritture silenziose, letture ed eventi generati.

**Prima di questa lezione:** [b01 · Puntatori](../../02-binding/01-paths_and_updates/01-pointers.md), [c02 · Controller](02-controller.md), [c04 · Espressioni inline](04-inline_expressions.md).

## Leggi la pagina

Le azioni chiamano i metodi del proprio nodo Source: `SET` scrive e notifica, `GET` legge, `PUT` scrive in modo silenzioso, `FIRE` notifica anche quando il valore generato è lo stesso e poi si azzera silenziosamente. `FIRE_AFTER` pianifica un evento dopo un certo numero di millisecondi e appartiene al ciclo di vita del nodo.

Il contatore delle notifiche osserva `.value`; `.read` è solo un’istantanea visualizzata, ottenuta con GET value.

Python crea Source sul server; il suo corrispettivo JavaScript lo crea su Node/Bun o in un Worker autonomo. Binding, azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python contenenti JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Parti dal valore 0 e dal contatore delle notifiche a 0. Fai clic su PUT: il valore visualizzato resta 0.
2. Fai clic su GET value: l’istantanea mostra 10. Fai clic su SET: legge 10, scrive 11 e il valore visualizzato diventa 11; le notifiche diventano 1.
3. Genera due volte un evento “now”: i ping avanzano due volte. FIRE_AFTER segnala “later” dopo circa un secondo.

## Modifica e verifica

Ricarica la pagina e fai clic due volte su PUT, poi su GET value e infine su SET.

**Risposta:** l’istantanea mostra 20, poi il valore visualizzato diventa 21 e compare una notifica. Le scritture silenziose modificano Data anche se le viste sottoscritte non ricevono notifiche.

## Limiti e passaggio successivo

PUT non è un secondo archivio di stato e non significa che la scrittura non sia riuscita. Non usarlo quando altre viste devono aggiornarsi subito. Un evento ritardato viene annullato quando il nodo a cui appartiene viene rimosso.

Continua con [c06 · Controller a pulsanti](../02-actions/01-button_controller.md). La [guida al binding dei dati](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) spiega l’intero contratto.

**Dati di esempio:** `05-node_methods_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato della UI; i binding gestiscono le modifiche successive.

</details>
