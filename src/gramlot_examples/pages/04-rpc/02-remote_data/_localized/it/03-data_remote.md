# Recuperare dati con dataRemote

**Prova:** confronta il menu aggiornato con Leggi valore corrente. Modificando la tabella, la vista associata si aggiorna; lo snapshot esplicito resta invariato finché non lo rileggi.

Il menu viene caricato quando si legge il suo percorso Data. Scopri come `dataRemote` fornisce valori su richiesta. Il pulsante di lettura copia il valore restituito dalla lettura. Quando scade la cache di cinque secondi, la lettura successiva effettua un’altra chiamata; la sola scadenza non ne effettua nessuna.

**Usi:** associazione di dati e resolver basato su un endpoint. È un esempio in memoria, non un servizio di database.

<details>
<summary>Più dettagli</summary>

**Obiettivo:** distinguere l’installazione del resolver, la prima lettura, la risposta e gli aggiornamenti successivi.

**Prima di questa lezione:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c10 · Chiama al cambiamento](../01-server_calls/02-call_on_change.md), [c13 · Remoto con cache](02-cached_remote.md).

## Leggi la pagina

`dataRemote` installa un resolver in `.menu`. L’installazione da sola non effettua chiamate: la chiamata avviene quando si legge il percorso, e `^.menu` del paragrafo lo legge all’avvio.

```python
pane.dataRemote(".menu", "load_menu", cacheTime=5, table="^.table")
```

`sync` è true per impostazione predefinita, come nel legacy. Su HTTP la lettura attende: una richiesta sincrona restituisce la risposta e il valore viene memorizzato nel percorso senza notificarlo ai consumer, perché chi ha effettuato la lettura lo ha già ricevuto. La pagina resta bloccata finché non arriva la risposta e i browser deprecano le richieste sincrone sul thread principale. In un Worker serverless, o con `sync=False`, la lettura non attende mai: restituisce il valore memorizzato (null prima della prima chiamata), avvia la chiamata e scrive la risposta nel percorso, notificando i consumer `^`. Il pulsante Leggi valore corrente chiama la Logic con nome: `node.GET('.menu')` legge il percorso e `node.SET('.read_value', ...)` mostra quello snapshot. Una risposta successiva aggiorna Menu; non modifica retroattivamente uno snapshot già copiato. Leggi `readMenu` nella scheda **logic.js** della galleria (la classe Logic di `03-data_remote.js`), accanto al sorgente Python.

Python crea Source sul server; il suo equivalente JavaScript lo crea su Node/Bun o in un Worker autonomo. Anche i metodi endpoint/fragment vengono eseguiti lì; le associazioni e qualsiasi Logic vengono eseguite nel browser. Un Worker non è un server privato.

## Prova e prevedi il risultato

1. All’apertura, il paragrafo legge e poi mostra “Soup, Risotto, Fish”. Lo snapshot della lettura è vuoto finché non premi il pulsante.
2. Premi Leggi valore corrente entro cinque secondi dal caricamento: lo snapshot mostra il menu memorizzato; non serve un’altra chiamata.
3. Scegli Drinks: poiché il resolver precedente aveva già effettuato una chiamata, la sua sostituzione chiama subito, in modo asincrono, e Menu diventa “Water, Lemonade, Coffee”. Lo snapshot precedente resta invariato finché non effettui un’altra lettura esplicita.

## Modificalo e verifica quanto hai capito

Per isolare **l’installazione dalla prima lettura**, rimuovi temporaneamente la dichiarazione `result.p("^.menu", id="menu")` nella tua copia modificabile. Lascia il pulsante e la visualizzazione `.read_value`.

**Risposta:** all’apertura il resolver viene installato, ma non chiama `load_menu`. Su HTTP, la prima pressione del pulsante effettua una chiamata sincrona e mostra subito il menu caricato. In un Worker, o con `sync=False`, restituisce il valore vuoto corrente e avvia una chiamata; una seconda pressione, dopo la risposta, mostra il menu. Non è stato aggiunto alla pagina alcun fetch o await esplicito.

## Lo stesso esempio nelle varie fasi

In 0.2.14, `dataRpc` attiva esplicitamente un calcolo di Page e inserisce il risultato in Data. In 0.2.16, una lettura di un percorso Data dichiarato può gestire il caricamento tramite un resolver: non devi più scrivere il coordinamento «se assente o scaduto, chiama e memorizza». Il metodo endpoint rimane lo stesso tipo di metodo Page.

Questa è una variante di Data supportato dal server, non una sostituzione automatica per ogni RPC. Scegli dataRpc per un’azione comandata o una callback di errore, remote per i contenuti Source e dataRemote per i valori letti su richiesta. Gli esercizi avanzati modificano questa stessa pagina del menu, invece di introdurre un sistema parallelo per richieste e stato.

## Esercitazione avanzata

Inizia ogni prova ricaricando la pagina e controlla solo le chiamate `load_menu` in Network su HTTP. In un ambiente Worker, le chiamate equivalenti sono messaggi.

- **Scadenza e poi lettura (5).** Attendi la prima risposta, poi aspetta più di cinque secondi senza modificare nulla. Non aspettarti chiamate attivate da un timer. Premi Leggi valore corrente: su HTTP effettua una chiamata sincrona e mostra il nuovo valore; con `sync=False`, o in un Worker, mostra subito il valore precedente e avvia un aggiornamento. Rileggi entro la finestra della cache: non serve un’altra chiamata. Con `sync=False`, leggi due volte mentre è in attesa una risposta deliberatamente ritardata: è attiva una sola chiamata.
- **Zero (0).** Nella variante dell’esercizio precedente senza consumer automatico, imposta `cacheTime=5` su 0. Su HTTP, ogni clic effettua una chiamata sincrona e mostra il risultato aggiornato. Con `sync=False`, il primo clic avvia una chiamata e restituisce un valore vuoto; quando la chiamata termina, il clic successivo mostra il risultato precedente **e avvia un’altra chiamata**. Le scritture con cache a zero non generano un evento Data, quindi un paragrafo Menu associato in modo permanente non annuncerebbe la risposta completata; non confonderlo con un errore di trasporto.
- **Una volta (`None`, JS `null` o un valore negativo).** Ripeti le letture: una chiamata per ogni resolver installato. Modifica Table dopo che il resolver ha effettuato una chiamata: l’argomento reattivo sostituisce il resolver, che chiama subito; «una volta» non significa per sempre per tutte le combinazioni di parametri.
- **Errore.** Modifica il valore definito per l’opzione Drinks impostandolo su una chiave mancante, ricarica, carica prima Dishes e poi seleziona l’opzione. Aspettati un errore nella console mentre resta visibile l’ultimo menu caricato correttamente. Ripristina l’opzione. Non viene inventata alcuna callback di errore personalizzata.
- **Condizione e ciclo di vita.** In una copia modificabile, aggiungi una casella di controllo abilitata con `value="^.enabled", default=True` e `enabled="^.enabled", _if="enabled"`. Disabilitandola, il resolver viene rimosso e l’ultimo valore viene mantenuto; una chiamata già in corso non viene annullata e scrive comunque il proprio valore. Se la riabiliti dopo una chiamata, il resolver sostitutivo chiama subito. Rimuovendo il ramo Source proprietario della dichiarazione o eliminando la pagina, la chiamata in corso viene interrotta; una chiamata interrotta non scrive alcun valore. Queste dichiarazioni condizionali usano codice inline e richiedono il profilo CSP consentito.

Queste sono prove avanzate separate, non prerequisiti per la prima lettura del menu. La sequenza di rilascio prosegue con le funzionalità future concordate; l’estensione della pagina completa e la qualificazione per l’intero ambiente sono attività pianificate a parte.

## Limiti e passaggio successivo

Su HTTP, una lettura con cache scaduta attende la risposta aggiornata; con `sync=False`, o in un Worker, una lettura non è una promessa di riceverla. `cacheTime` usa i **secondi**, a differenza dei ritardi del controller, espressi in millisecondi. `None` (null in JS) o un valore negativo significa una sola volta per istanza del resolver; 0 significa a ogni lettura esplicita (con `sync=False`, una lettura durante una chiamata non ne avvia un’altra). In caso di errore, il valore memorizzato viene mantenuto e viene indicata la dichiarazione: una lettura sincrona solleva l’errore a chi legge, mentre una chiamata asincrona lo invia alla console.

`dataRemote` accetta `_onCalling` (un risultato `false` non effettua chiamate e una lettura successiva ci riprova), ma non copiarci `_onResult` o `_onError` di dataRpc, né usarci `_init`, `_onBuilt`, `_onStart`. Per i metodi protetti è comunque necessario un ambiente che gestisca l’autenticazione. Questo menu in memoria non è un servizio di database.

Continua con la [sequenza di configurazione e rilascio](https://gramlot.readthedocs.io/en/latest/docs/public/025-try.html). La [guida ai contenuti remoti](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) spiega il contratto completo.

**Dati di esempio:** `03-data_remote_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia; le associazioni gestiscono le modifiche successive.

</details>
