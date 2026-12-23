# Controller dei dati

**Prova:** cambia il nome, invia una richiesta e prova l’input ritardato. Ogni sezione mostra un motivo diverso per cui può essere eseguito un controller; i contatori rendono visibili questi trigger.

Un controller reagisce alle modifiche di Data e scrive altri valori. Imparerai quando usare un controller per un’azione invece di una formula per un risultato. Il suo filtro di percorso distingue dove è avvenuta una modifica, non chi l’ha effettuata.

**Usi:** binding dei dati e controller locali.

<details>
<summary>Maggiori dettagli</summary>

**Obiettivo:** scegliere un controller per un effetto e identificarne il trigger.

**Prima di questa lezione:** [c01 · Formula](01-formula.md).

## Leggi la pagina

Un `dataController` esegue codice per produrre effetti. Nel codice inline, `this` è il suo nodo Source; `this.SET` scrive in Data usando percorsi relativi. Il primo controller scrive `.invalid`, il cui puntatore controlla l’avviso.

```python
check.dataController("this.SET('.invalid', !name.trim())", name="^.name", _init=True)
```

Il pulsante di richiesta attiva un percorso di Data, non una richiesta HTTP. Il controller di ricerca attende 400 ms dall’ultima modifica. L’orologio si attiva a `_onStart` e si ripete ogni `_timing` secondi; 0 disattiva la ripetizione.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Cancella Name: appare l’avviso; digita Ada: scompare.
2. Premi Invia una richiesta due volte: il contatore locale arriva a 2, senza chiamate al server.
3. Digita rapidamente una ricerca e poi fai una pausa: “Ricerca di …” appare dopo il debounce. Imposta Interval su 0: i successivi tick periodici si interrompono.

## Modifica e verifica

Cambia `_delay=400` in `_delay=800`, ricarica la pagina e digita un’altra query.

**Risposta:** l’ultimo testo appare dopo circa 800 ms di pausa, una sola volta; non viene contattato alcun servizio di ricerca reale. La temporizzazione dipende in modo approssimativo dalla pianificazione del browser: non è un orologio di precisione.

## Lo stesso esempio nelle diverse fasi

e13 usa lo stesso `_timing` su un controller per spostare un cerchio SVG tramite gli attributi Source. Per gli effetti ripetuti di un controller, il provider gestisce la pulizia del timer, quindi chi crea la pagina non deve specificare un handle del timer né un `clearInterval`. Qui il controller scrive in Data; il controller di e13 scrive negli attributi Source.

## Avanzato: filtra il percorso modificato (0.2.0)

La sezione facoltativa usa Logic con nome da `02-controller.js`. Due controller osservano `.filter.name` e altri due osservano il Bag `.filter.address`; ciascuna coppia differisce solo per `_userChanges`. Parti da una pagina ricaricata: tutti i contatori sono a zero.

1. Modifica Tracked name, poi esci dal campo: name_exact/name_all diventano 1/1.
2. Premi IMPOSTA il nome: entrambi diventano 2/2. Anche le scritture programmatiche nel percorso esatto vengono considerate.
3. Sostituisci il Bag contenitore: name_all diventa 3 e address_all diventa 1, mentre i contatori esatti restano a 2 e 0.
4. Modifica il campo address: address_all diventa 2; address_exact resta a 0 perché `.filter.address.city` si trova sotto il percorso osservato `.filter.address`.

Esercizio: imposta `_userChanges=True` su False in un watcher esatto, ricarica la pagina e ripeti. **Risposta:** quel watcher ora accetta gli eventi di contenitori e campi discendenti, come fa il suo watcher senza filtro. Il flag non rileva se la modifica è stata fatta da una persona o dal codice. La copia del Bag di Data usata per la sostituzione è comunque normale Data, non un archivio di stato parallelo.

## Limiti e passaggio successivo

`requests` in questa pagina conta gli eventi locali attivati. I contatori avanzati `_userChanges` sono separati da `requests`: filtrano le modifiche al percorso esatto, incluse quelle programmatiche, non distinguono tra modifiche fatte da una persona e dal codice.

Continua con [c03 · Logica con nome](03-named_logic.md). La [guida al binding dei dati](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) spiega l’intero contratto.

**Dati di esempio:** `02-controller_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato della UI; i binding gestiscono le modifiche successive.

</details>
