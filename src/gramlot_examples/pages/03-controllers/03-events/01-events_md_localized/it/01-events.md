# Gestire gli eventi del browser e dei componenti

**Prova:** fai clic su un chip, digita nel campo e sposta il puntatore sull’area dedicata. I valori visualizzati mostrano quale evento ha raggiunto ciascun nodo Source che lo dichiara.

Gli elementi dichiarano come rispondono agli eventi del browser. Imparerai dove viene gestito un evento e come il nodo Source che lo dichiara aggiorna i dati.

**Usa:** Data e gestori di eventi inline. I gruppi di eventi con nome richiedono un host di risorse Kajenn separato.

<details>
<summary>Altri dettagli</summary>

**Obiettivo:** segui un evento dichiarato fino al nodo che lo dichiara e alla scrittura dei suoi dati.

**Prima di questa lezione:** [c02 · Controller](../01-logic/02-controller.md), [c06 · Controller di pulsante](../02-actions/01-button_controller.md).

## Leggi la pagina

`connect_onclick` dichiara un listener di proprietà del nodo Source. `this` inline è il nodo che dichiara l’evento, mentre `event.target` può essere un discendente. La sezione registra l’ID del chip su cui hai fatto clic; digitando, registra la lunghezza e l’ultimo tasto premuto; al passaggio del puntatore, imposta una classe.

L’elemento input usa il proprio `event.target.value.length` solo per spiegare il payload di quell’evento, non per estrarre dati da controlli non correlati o creare uno stato parallelo per il modulo. Per lo stato normale dei campi dell’applicazione, usa un binding `value`, come in b04.

Python crea Source sul server; la controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Fai clic sul verde: la visualizzazione della sezione mostra `chip-green`, perché l’elemento figlio era il target dell’evento.
2. Digita “cat”: la lunghezza diventa 3 e l’ultimo tasto riflette l’ultimo tasto premuto.
3. Sposta il puntatore dentro e fuori dal riquadro: la sua classe cambia e poi torna a card.

## Modifica e verifica

Aggiungi `connect_onfocus="this.SET('.key', 'focused')"` all’input, ricarica la pagina e portalo in primo piano prima di digitare.

**Risposta:** come ultimo tasto compare prima focused; digitando, viene poi sostituito dal tasto dell’evento della tastiera. Lo stesso contesto Source risolve `.key`.

## Lo stesso esempio nelle diverse fasi

Per la maggior parte delle modifiche ai campi, il puntatore `value` di b04 sostituisce un gestore input-Data scritto esplicitamente. Questa lezione sugli eventi resta utile quando è importante il payload dell’evento. Entrambi sono meccanismi della versione 0.2.0, non tappe di rilascio separate.

## Limiti e passaggio successivo

Rimuovendo un nodo, vengono rimossi anche i suoi listener. I gestori con nome richiedono un `group.method` puntato da `js_requires`; un metodo Logic radice usato da `func` non è un sostituto. La galleria comune non ha un host di risorse; la lezione sui gruppi con nome si trova nel modulo genro-kajenn. Il codice inline richiede il profilo CSP permissivo.

Continua con [c08 · Storia completa](../04-complete_examples/01-end_to_end.md). La [guida al binding dei dati](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) spiega il contratto completo.

**Dati di esempio:** `01-events_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia; i binding gestiscono le modifiche successive.

</details>
