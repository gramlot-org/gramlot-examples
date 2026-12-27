# Comportamento all’avvio e alla rimozione della pagina

**Prova:** confronta la traccia di avvio, congela il ramo e rimuovilo. Osserva quali aggiornamenti attendono lo scongelamento e quali operazioni di pulizia vengono eseguite alla rimozione.

Avvia e arresta un ramo, poi rimuovilo. Scoprirai quando vengono eseguite le sue azioni del ciclo di vita e quale lavoro termina con quel ramo.

**Usa:** Source, Data, controller e ciclo di vita (0.2.0); struttura dei moduli da 0.2.5.

<details>
<summary>Più dettagli</summary>

**Obiettivo:** prevedere quando si avvia un ramo e quale lavoro termina quando viene rimosso.

**Prima di questa lezione:** [c03 · Logica denominata](../01-logic/03-named_logic.md), [c06 · Controller di pulsante](../02-actions/01-button_controller.md), [b08 · Freeze](../../02-binding/01-paths_and_updates/04-freeze.md).

## Leggi la pagina

Lo stesso ramo contiene tre controller con nome. Ognuno segnala un hook diverso:

```python
observed.dataController(func="record", stage="init", _init=True)
observed.dataController(func="record", stage="built", _onBuilt=True)
observed.dataController(func="record", stage="start", _onStart=True)
```

Il companion di esempio fornisce la traccia iniziale e il conteggio dei tick prima di questi hook. `_init` installa il comportamento iniziale, `_onBuilt` viene eseguito dopo la prima build riuscita e `_onStart` dopo che il ramo è pronto. Un controller timer separato usa `_timing=1` (secondi). I ritardi degli hook, se numerici, sono espressi in millisecondi. La traccia e il conteggio dei tick sono normali dati di Data, visualizzati all’esterno del ramo rimovibile.

Inspect trova il ramo tramite il suo `nodeId` con `gramlot.src.builder.nodeById('observed')`, che genera un errore una volta rimosso il ramo, e poi usa `gramlot.dom.getDomNode(sourceNode)` e `getBaseSourceNode(domNode)` per cercare l’identità in sola lettura. Non modifica il DOM. `nodeId` individua Source; il valore HTML separato `id` individua l’elemento renderizzato.

## Prova e prevedi il risultato

1. Apri la pagina: la traccia degli hook diventa `init → built → start`. I tick di Data partono da 1 perché anche il timer usa `_onStart=True`.
2. Premi Inspect: il risultato atteso è `Source → DOM → same Source`.
3. Congela; attendi due secondi. Sia i tick di Data sia il numero già creato all’interno del ramo continuano ad aumentare. Freeze rimanda la proiezione strutturale di Source, non gli aggiornamenti del testo associato già esistente.
4. Scongela: i tre hook non vengono aggiunti di nuovo. Confronta con b08, dove le rimozioni strutturali in sospeso avvengono allo scongelamento.
5. Rimuovi il ramo e attendi due secondi: il suo DOM scompare, la traccia degli hook non cambia e i tick si fermano. La cancellazione del timer si nota dal contatore fermo; la pagina non inventa un hook di smaltimento. Ora Inspect indica `Source branch absent`. Ricarica la pagina per ripristinare il ramo originale.

## Modifica e verifica

Nella dichiarazione del timer Python, cambia `_timing=1` in 2 (oppure `_timing: 2` in JS), quindi ricarica la pagina.

**Risposta:** all’avvio viene comunque aggiunto un tick; i tick successivi sono distanziati di circa due secondi. Non cambiare `_onStart` in 2 aspettandoti secondi: il ritardo numerico usa i millisecondi.

Avanzato: congela, poi rimuovi il ramo prima di scongelare. I tick di Data si fermano anche se il DOM congelato resta visibile. Inspect indica che Source è assente. I pulsanti non trovano più il ramo di Source rimosso, quindi ricarica la pagina per azzerare questa prova. Usa il conteggio di Data come prova della pulizia, non il fatto che i vecchi pixel siano ancora visibili.

## Lo stesso esempio nelle diverse fasi

b08 ha introdotto un ramo visivo congelato. Questa lezione riprende l’esempio con osservazioni esplicite del ciclo di vita. `_timing` gestisce la pianificazione ripetuta e la cancellazione dei controller, come in e13: non serve alcun handle del timer della pagina né `clearInterval`. La ricerca di Source/DOM è diagnostica; non introduce un altro sistema di stato.

## Limiti e passo successivo

Freeze rimanda la proiezione strutturale e le operazioni di inserimento o ricostruzione; i nodi esistenti continuano a seguire Data. Rimuovere un ramo è diverso dal nasconderlo. Questa pagina usa Logic con nome; non viene inventato alcun nuovo hook del ciclo di vita o timer. Anche lo smaltimento completo della pagina termina i suoi provider. L’avvio ritardato e l’inserimento durante il congelamento sono casi avanzati del contratto, non passaggi aggiuntivi necessari per la traccia di base.

Continua con [c16 · Proiezione degli attributi](03-attribute_projection.md). La [guida al binding dei dati](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080) descrive il contratto completo.

**Dati di esempio:** `02-lifecycle_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia; i binding gestiscono le modifiche successive.

</details>
