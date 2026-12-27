# Memorizzazione nella cache dei frammenti remoti

**Prova:** passa da Lamp a Spotlight, poi a Chair. I primi due appartengono alla stessa categoria, quindi il contatore dei frammenti montati resta invariato fino a Chair.

Torna a **Remote** con la memorizzazione nella cache attiva. Richiedi di nuovo gli stessi contenuti e osserva il contatore dei frammenti montati: vedrai come input invariati possono riutilizzare il frammento corrente. Il contatore misura i montaggi, non le chiamate di rete.

**Usa:** associazione dati e Source remoto memorizzato nella cache. La regola della richiesta e la condizione di disponibilità `_if` sono quelle del core corrente.

<details>
<summary>Maggiori dettagli</summary>

**Obiettivo:** riutilizzare l’ultimo frammento montato quando gli input rilevanti restano invariati.

**Prima di questa lezione:** [b02 · Percorso dati variabile](../../02-binding/01-paths_and_updates/02-variable_datapath.md), [c12 · Remote](01-remote.md).

## Leggi la pagina

La scheda prodotto usa il percorso dati variabile di b02. Il frammento dipende da **category**, non dal nome del prodotto: Lamp e Spotlight appartengono entrambi alla categoria illuminazione. `_onRemote` viene eseguito dopo un montaggio riuscito.

```python
rules.remote("rules", category="^.category", _cachedRemote=True, _onRemote=ON_REMOTE)
```

**Frammenti montati** conta i montaggi riusciti, non le richieste inviate. Una richiesta non riuscita genera traffico senza incrementare il contatore, mentre una richiesta saltata tramite `_cachedRemote` non ne genera. Per verificare che una chiamata HTTP sia stata saltata, controlla gli envelope di Network con `contentType: "source"` e `name: "rules"`; non contare bootstrap/main. La modalità standalone usa invece i messaggi Worker.

Python crea Source sul server; la controparte JavaScript lo crea su Node/Bun o in un Worker standalone. Anche i metodi di endpoint/frammento vengono eseguiti lì; le associazioni e l’eventuale Logic vengono eseguite nel browser. Un Worker non è un server privato.

## Prova e prevedi il risultato

1. Attendi che vengano applicate le regole di illuminazione di Lamp: Frammenti montati = 1.
2. Scegli Spotlight: il nome del prodotto cambia, le regole restano invariate, il contatore dei montaggi rimane a 1 e non dovrebbe essere inviata un’altra chiamata per le regole.
3. Scegli Chair e attendi: il contatore dei montaggi passa a 2 e compaiono le regole di arredamento. Torna a Lamp e attendi: il contatore dei montaggi passa a 3. Questa è una cache dell’ultimo risultato, non un dizionario che conserva tutte le categorie.

## Modifica e verifica

Rimuovi solo `_cachedRemote=True` dalla dichiarazione, ricarica, attendi Lamp, poi scegli Spotlight.

**Risposta:** le stesse regole visibili vengono richieste/montate di nuovo e il contatore passa a 2. Ripristina l’attributo dopo la prova. Esamina separatamente le osservazioni sul trasporto e il contatore dei montaggi.

## Lo stesso esempio nelle varie fasi

c12 ha dichiarato la sostituzione reattiva di Source. Qui una dichiarazione `_cachedRemote=True` elimina la necessità che il codice della pagina ricordi quali input hanno prodotto il frammento visualizzato e decida se effettuare di nuovo la chiamata. Il contesto del prodotto può cambiare mentre gli input rilevanti per il frammento restano uguali.

`_cachedRemote` confronta il nome del metodo e lo **snapshot TYTX dei parametri, acquisito al momento della richiesta**, con la richiesta in corso; se non ce n’è una in corso, li confronta con il frammento montato più di recente. Un errore non sostituisce quel record; lo sostituisce invece un frammento montato da codice con `gramlot.src.remoteSource`. Modificare una Bag/un oggetto sul posto può cambiare lo snapshot successivo anche se l’identità dell’oggetto resta invariata. Riordinare le chiavi di un oggetto può produrre uno snapshot diverso e una chiamata in più; non è garantita alcuna normalizzazione che ignori l’ordine.

## Esercizi avanzati

Esegui queste prove separatamente, dopo la prova di base. Ricarica la pagina tra una modifica della sorgente e l’altra, così ogni prova parte da uno stato iniziale noto.

1. **A → B → A con ritardo.** Attendi che Lamp/illuminazione (A) venga montato. Rallenta le risposte nell’ambiente HTTP, scegli Chair/arredamento (B), poi scegli Lamp prima che B abbia terminato. Risultato previsto: la richiesta in corso non viene mai annullata. Durante l’attesa, il ritorno a Lamp non invia nulla: contrassegna soltanto il nodo. Quando arriva la risposta di B, il contrassegno la scarta: le regole di arredamento non vengono montate e `_onRemote` non viene eseguito. Il nodo legge quindi i Data correnti e valuta di nuovo `_cachedRemote`. Lamp ha gli stessi parametri del frammento montato più di recente, quindi non viene inviata alcuna richiesta. La pagina mantiene le regole di illuminazione e il contatore dei montaggi resta a 1. Osserva le due richieste `rules` in Network: il solo contatore non le mostra.
2. **Parametri mutabili.** Aggiungi un input con `value="^context.revision", default=1` e `context="=context"` alla dichiarazione remota. Dopo il montaggio di Lamp, imposta revision su 2 e spostati fuori dal campo, poi scegli Spotlight. Risultato previsto: il solo parametro `=` non attiva nulla, ma il successivo cambio di contesto legge la Bag modificata e invia una nuova chiamata per le regole. Il metodo del frammento ignora già i campi keyword/oggetto non utilizzati; il testo visibile resta uguale e il contatore dei montaggi passa a 2. Si tratta di un confronto tra snapshot, non tra oggetti identici.

Per `_if`, aggiungi una casella di spunta Data booleana e `enabled="^enabled", _if="enabled"` alla dichiarazione in una copia separata. `_if` è una condizione di disponibilità: dopo un montaggio, disattivarla non invia richieste, non annulla nulla e lascia invariati i contenuti; riattivala per riprendere. `_else` verrebbe eseguito come codice inline mentre la condizione è falsa. Verifica il ciclo di vita delle richieste tramite osservazione, senza aggiungere logica di rete o stato della cache all’applicazione.

## Limiti e passo successivo

`_onRemote` e il codice condizionale richiedono il profilo CSP inline. Un `_if` falso non invia richieste, non annulla nulla e può eseguire `_else`. In questa lezione il nome del metodo resta fisso: `remote("rules", category="^.category", ...)` varia la categoria continuando a chiamare sempre `rules`. Il nome può anche essere un puntatore, come `remote("^method", ...)`: in quel caso il metodo viene letto da Data e chi legge Source non vede più quale metodo viene eseguito. Un nome vuoto o null rifiuta la richiesta con un errore; scrivi quindi `_if` per non inviare richieste quando non è stato scelto alcun metodo. La semantica della modifica in tempo reale dell’attributo Source non rientra in questa lezione.

Continua con [c14 · Remote basato su Data](03-data_remote.md). La [guida ai contenuti remoti](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) illustra il contratto completo.

**Dati di esempio:** `02-cached_remote_data.tytx` fornisce la Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; le associazioni gestiscono le modifiche successive.

</details>
