# Carica un frammento Source remoto

**Prova:** scegli Lamp, Desk o Chair. Il server crea il frammento di dettaglio selezionato; la pagina sostituisce solo quella sezione.

Una scelta carica un frammento di pagina creato dall’host. Impari quando richiedere una struttura con `remote` anziché un valore con `dataRpc`. Il metodo del frammento resta invariato; i suoi parametri possono cambiare.

**Usi:** Data binding e Source remoto dichiarativo.

<details>
<summary>Altri dettagli</summary>

**Obiettivo:** scegli la sostituzione Source quando il server è proprietario della struttura del contenuto.

**Prima di questa lezione:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c11 · Al clic](../01-server_calls/03-call_on_click.md).

## Leggi la pagina

`filteringSelect` scrive `.record_id`. `remote` appartiene all’elemento details e il suo parametro prefissato segue quel valore. Python `@source` / JS `Page.registerSource('details')` dichiara un metodo di frammento che popola un elemento radice.

```python
details = pane.section("Waiting for the server", class_="card stack", id="details")
details.remote("details", record_id="^.record_id")
```

Il frammento contiene un’intestazione e un paragrafo con la disponibilità. Sostituisce il **contenuto** dell’elemento, non la sezione che lo contiene. Il contenuto precedente rimane visibile mentre è in attesa una sostituzione.

Python crea Source sul server; il suo equivalente JavaScript lo crea su Node/Bun o in un Worker autonomo. Anche i metodi Endpoint/fragment vengono eseguiti lì; i binding e l’eventuale Logic vengono eseguiti nel browser. Un Worker non è un server privato.

## Prova e prevedi il risultato

1. Dopo la prima risposta, aspettati Lamp e “3 in stock”.
2. Scegli Chair: aspettati Chair e “12 in stock”. Scegli Desk: aspettati “0 in stock”.
3. In HTTP, ispeziona `contentType: "source"`, `name: "details"`; non è presente alcun codice applicativo per fetch o per inserire elementi nel DOM.

## Modificalo e verifica

In `RECORDS`, cambia la disponibilità di Chair da 12 a 7 e ricarica la pagina, poi seleziona Chair.

**Risposta:** il frammento restituito dice “7 in stock”. Modificare la costante nel sorgente richiede di ricaricare l’host; non si tratta di un database condiviso modificabile.

## Lo stesso esempio nei vari passaggi

In 0.2.14, `dataRpc` portava un valore in un elemento di visualizzazione predefinito. In 0.2.16, `remote` può chiedere a Page di creare il contenuto di quell’elemento. Elimina dal codice della pagina la necessità di coordinare esplicitamente la richiesta e il montaggio del frammento. Non è automaticamente più breve per ogni problema: mantieni `dataRpc` per un valore quando il client possiede già la struttura.

## Esercitazione avanzata

Dopo la prova di base, seleziona un record non valido modificando il valore di un’opzione nel tuo **file sorgente** e ricaricando la pagina. Per prima cosa monta un record valido, poi seleziona quello non valido. Aspettati che il contenuto precedente rimanga visibile e che si verifichi un errore nella console. Ripristina l’opzione al termine. Non inventare una callback di errore per remote. Qui il nome del metodo è fisso; se provenisse da Data, un nome vuoto o null rifiuterebbe la richiesta con un errore, mentre `_if` (per esempio `_if="record_id"`) è il modo in cui una pagina evita di effettuare richieste quando non è stata scelta alcuna opzione.

Per i frammenti annidati, il metodo proprietario può dichiarare un altro `.remote(...)` nel Source restituito. Ogni frammento ha un proprio ciclo di vita; questa pagina non pretende di essere un’esercitazione completa sui frammenti annidati.

## Limiti e passaggio successivo

Un frammento è un Source tipizzato, non un endpoint che restituisce testo HTML. Per l’elemento può esserci una sola richiesta in corso e la relativa risposta viene sempre montata: la prima modifica durante la richiesta resta in attesa con i suoi parametri e viene inviata all’arrivo della risposta; le modifiche successive non hanno effetto finché c’è una richiesta in attesa. Di conseguenza, una risposta lenta può lasciare il contenuto indietro di una scelta rispetto al menu a tendina, fino alla risposta successiva. La rimozione dell’elemento proprietario annulla la richiesta. In caso di errore, il contenuto già montato rimane e l’errore viene segnalato nella console; remote non dispone di una callback `_onError` in stile dataRpc.

Continua con [c13 · Remote memorizzato nella cache](02-cached_remote.md). La [guida ai contenuti remote](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) spiega il contratto completo.

**Dati di esempio:** `01-remote_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti di Interface inizializzano lo stato dell’interfaccia; i binding gestiscono le modifiche successive.

</details>
