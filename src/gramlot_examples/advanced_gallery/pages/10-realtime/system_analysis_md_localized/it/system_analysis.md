# Monitor di sistema

> **Cosa imparerai**
>
> Un piccolo intervallo lato server emette un impulso in Data. Un normale
> dataController visita un handler in un elenco circolare fisso. L’handler
> restituisce un Bag; il controller scrive il risultato in Data e i binding
> WebSocket aggiornano le viste.

## Prova

Su Node o Bun questo esempio richiede il pacchetto facoltativo `systeminformation`. Installalo sul server con `npm install systeminformation@latest` o `bun add systeminformation@latest` e riavvia la Gallery. Il pacchetto viene caricato solo alla prima misurazione. Se manca, la pagina mostra come installarlo.

CPU, memoria, processi e attività di rete sono inizialmente aperti. Sposta,
ridimensiona o massimizza le finestre. **Aggiungi pannello** apre le altre viste.
**Ferma** disabilita le letture; **Riproduci** le riattiva. Chiudi una finestra per
fermare le relative letture, a meno che un’altra finestra aperta non abbia bisogno
dello stesso handler.

Ogni finestra usa `constrainTo` con il riferimento Source dell’area di lavoro
sotto i controlli. Le percentuali si riferiscono all’area di lavoro, quindi i
quattro pannelli iniziali condividono lo spazio disponibile e, quando ne
massimizzi uno, i controlli di campionamento restano accessibili.

**Intervallo tra i tick** indica l’intervallo tra le posizioni nell’elenco, non
quello di una scansione completa. L’elenco viene creato una volta e non viene mai
accorciato quando i pannelli si chiudono. A ogni tick si avanza di una posizione,
anche se viene saltata; dopo l’ultima, si torna alla prima. Un pannello inattivo
non fa sì che l’handler successivo venga eseguito nello stesso tick.

## Leggi le tre classi

`Page`, `PageStore` e `PsutilHandler` compaiono consecutivamente in questo modulo. Non
c’è alcun collector separato nascosto nel riquadro Code.

- `Page` compone pannelli mobili condivisi, grafici, griglie e barra degli
  strumenti. La sua mappatura `readings` specifica di quali famiglie di misurazioni
  ha bisogno ciascun pannello.
- `PageStore.main()` crea l’elenco univoco degli handler e dichiara il controller che
  osserva `clock.tick`. `clock.index` registra in Data la posizione successiva.
- `PsutilHandler` fornisce i metodi `psutil_*`. Ogni metodo raccoglie una famiglia e
  restituisce un nuovo Bag. Non scrive nei dati Data della pagina.

## Segui un tick

```text
example's asyncio interval → clock.tick → dataController
  → next position in the circular list
  → running and a related panel open?
  → handler returns Bag → controller updates metrics
  → WebSocket deltas → chartView / frameGrid
```

L’intervallo è gestito da `on_startup`, l’hook di `PageStore` per le operazioni che
durano quanto la pagina. Il server avvia l’attività nel suo event loop dopo
`main(root)`. Il server annulla l’attività quando la pagina si chiude.
`asyncio.sleep()` lascia all’event loop il tempo di procedere tra un tick e l’altro.
Il controller ordinario viene eseguito in modo sincrono quando cambia `clock.tick`.
Il core e l’integrazione server non supportano `_timing` né un servizio di timer;
non ci sono polling del browser né conferme dei campioni.

L’attività scrive in Data con `await self.run_sync(...)`. Il server esegue quella
funzione lungo lo stesso percorso e con lo stesso lock usati dai controller e
dalle modifiche ai binder. Di conseguenza, il timer e un binder non modificano
mai i dati della pagina contemporaneamente.

L’attività ha bisogno di un event loop che duri più a lungo della richiesta.
Uvicorn e Kajenn dispongono di tale loop. Flask e Django non permettono di aprire
questa lezione e mostrano l’errore
"PageStore.on_startup needs an event loop that outlives the request".

`control` contiene lo stato di esecuzione, l’intervallo, la finestra temporale
dello storico, il limite dei processi e lo stato dei pannelli.
`metrics` contiene le righe risultanti e lo stato. `clock` contiene l’impulso e
il cursore. Se una lettura non riesce, viene scritto `error` e lo stato di
esecuzione viene impostato su false. Riproduci riprende il ciclo. Una lettura
delle frequenze saltata scarta il proprio riferimento iniziale, così quando viene
riaperta non riutilizza un intervallo obsoleto.

## Bag e binding

Il browser usa `datapath='monitor'` e binding relativi. I Bag vuoti di grafici e griglie
esistono prima del primo snapshot asincrono del server, perché le griglie hanno
bisogno del proprio store quando vengono collegate. Le modifiche successive a
Data arrivano tramite `dataBinder`.

Il controller applica solo la famiglia restituita. I punti dello storico vengono
aggiunti e poi eliminati se troppo vecchi, anziché sostituire tutte le metriche.
La lettura della capacità dei dischi esamina un mount per ogni tick di utilizzo,
mantenendo gli altri mount; un tick che elenca le partizioni rimuove i mount
scomparsi. Se due pannelli usano lo stesso reader, questo compare una sola volta
nel ciclo.

## Comprendi le misurazioni

Una famiglia può richiedere diverse chiamate al sistema operativo: `process_iter`
esamina tutti i processi ed è più oneroso di una lettura della memoria. Il ciclo
cede il controllo tra un tick e l’altro, ma non può interrompere una lettura
sincrona di psutil. Le frequenze di CPU e I/O usano il tempo trascorso monotono
di ciascuna famiglia; la prima lettura e i contatori reimpostati sono
sconosciuti, non zeri effettivi. I riferimenti iniziali della CPU dei processi
usano la combinazione di PID e ora di creazione. Il 100% della CPU di un
processo equivale a un core.

Gli storici conservano 1, 5 o 15 minuti, fino a un massimo di 1.801 punti per
serie. RAM e swap vengono letti separatamente, quindi il grafico combina i valori
più recenti disponibili. La RAM è `total - available`; l’RSS dei processi può contare
più volte le pagine condivise. I totali di rete includono il loopback. Le capacità
dei mount non vengono sommate. Le connessioni globali non vengono lette.

## Esegui in locale

Installa `gramlot-examples[system-monitor]` e usa il launcher locale del monitor Python
con WebSocket abilitato. La pagina viene eseguita sui server Uvicorn e Kajenn. Misura la macchina server, non il browser. Il tempo di raccolta
esclude il trasporto e il rendering. Chiudi la pagina per annullare l’intervallo.
