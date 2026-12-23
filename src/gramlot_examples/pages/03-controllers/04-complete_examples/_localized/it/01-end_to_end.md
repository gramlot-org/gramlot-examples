# Pagina connessa

**Prova:** cambia quantità e opzioni, poi richiedi un preventivo. Il totale locale si aggiorna subito a ogni modifica; l’ultimo preventivo del server resta visibile fino alla richiesta successiva andata a buon fine.

Un piccolo modulo d’ordine combina campi, un totale e un’anteprima SVG. Inizia con la **parte locale 0.2.0**, in cui binding e controller aggiornano la pagina.

Dopo **Endpoint** e **Call on click**, torna alla **sezione dei preventivi 0.2.14**. Invia gli stessi input solo quando richiedi un preventivo; se la richiesta fallisce, mantiene il preventivo precedente.

**Include:** prima binding e controller locali; più avanti, chiamate agli endpoint con `dataRpc`. La struttura dei moduli è quella della versione 0.2.5. Gli ordini non vengono salvati.

<details>
<summary>Più dettagli</summary>

**Obiettivo:** spiegare prima la pagina locale, poi riprendere gli stessi input per richiedere un risultato al server e gestire eventuali errori.

**Prima di questa lezione:** [b03 · Setter e valori predefiniti](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b05 · Checkbox e radio](../../02-binding/02-editing/02-checkbox_radio.md), [b07 · SVG associato](../../02-binding/03-presentation/02-bound_svg.md), [b08 · Freeze](../../02-binding/01-paths_and_updates/04-freeze.md), [c01 · Formula](../01-logic/01-formula.md), [c03 · Logica con nome](../01-logic/03-named_logic.md), [c06 · Controller di pulsante](../02-actions/01-button_controller.md). Questi prerequisiti servono per la fase locale. Torna alla sezione 0.2.14 solo dopo aver seguito [c09 · Endpoint](../../04-rpc/01-server_calls/01-endpoint.md) e [c11 · Call on click](../../04-rpc/01-server_calls/03-call_on_click.md).

## Leggi la pagina

Questa è la **storia locale della versione 0.2.0**, con la struttura mantenuta del modulo Logic della versione 0.2.5. Il companion di esempio inizializza la didascalia, i flag dei radio button e la scelta del regalo; i valori predefiniti inizializzano la quantità e la modifica in tempo reale. Le formule calcolano totale e raggio, mentre il controller con nome `paint` seleziona il colore. Il pulsante Press gestisce il proprio evento, mentre la barra dei comandi gestisce il blocco e lo sblocco; Logic trova i nodi `later` e `notes` tramite i rispettivi `nodeId` con `gramlot.src.builder.nodeById`.

```python
pane.dataFormula(".total", "quantity * (large ? 3 : 1) + (gift ? 5 : 0)",
                 quantity="^.quantity", large="^.size.large", gift="^.gift", _init=True)
```

La didascalia proviene da `01-end_to_end_data.tytx` prima del rendering. Non arriva in ritardo tramite la rete. Le sezioni SVG e Freeze sono approfondimenti locali facoltativi: nessuna delle due è necessaria per la successiva richiesta al server. Durante questo primo passaggio, lascia stare la sezione dei preventivi, contrassegnata separatamente: non invia richieste all’avvio né quando cambiano i campi.

Python crea Source sul server; la controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. Binding, azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python. Leggi la scheda **logic.js** della galleria (la classe Logic di `01-end_to_end.js`) insieme al sorgente Python.

## Prova e prevedi il risultato

Primo passaggio: il nucleo locale 0.2.0, usando solo le sezioni locali.

1. All’inizio, aspettati “The story of a page”, quantità 2, Small, nessun regalo, totale 2 e raggio 28.
2. Scegli Large e poi Gift wrap: il totale diventa 11, il raggio 64 e paint rende rosso il cerchio, perché il totale è maggiore di 10.
3. Premi Press tenendo premuto Shift: vedrai “Pressed 1 times” e “with Shift”. Blocca, rimuovi una nota e poi sblocca: al momento dello sblocco, l’elenco passa da due note visibili a una.

## Modifica e verifica

Ricarica la pagina e cambia la quantità in 3, uscendo dal campo, mentre Small e nessun regalo restano selezionati.

**Risposta:** totale 3 e raggio 32. Poi seleziona Large: totale 9 e raggio 56. Spiega la catena input → Data → formula → puntatore SVG; non esiste una routine esplicita per aggiornare il cerchio.

## Torna dopo c09/c11: la fase server 0.2.14

Ricarica la pagina prima di questa prova. La prima fase resta quella descritta sopra: lo stesso modulo gestisce
quantità, taglia e regalo, e la formula locale continua a determinare totale, raggio e colore.
La nuova sezione dichiara un pulsante e una visualizzazione separata per risultato ed errore:

```python
quotes.button("Request quote", type="button", id="request-quote").dataRpc(
    "quote", result_path=".quote", quantity="=.quantity",
    large="=.size.large", gift="=.gift",
    _onResult="this.SET('.quote_error', null)",
    _onError="this.SET('.quote_error', error.code + ': ' + error.message)")
```

`quote` è un metodo endpoint di Page, non di Logic nel browser. Python usa
`@endpoint`; JS usa `Page.registerEndpoint('quote')`. Rifiuta null o una
quantità inferiore a uno, poi restituisce un numero. L’host esegue questo metodo (nell’ambiente JS autonomo, l’host è il Worker). Non salva un ordine.

Gli argomenti di `=` vengono letti quando il pulsante richiede un preventivo. Non attivano
richieste quando modifichi i campi e non sono copie congelate dei valori iniziali. `result_path`
scrive in `.quote`; la visualizzazione segue `^.quote`. Una risposta riuscita cancella l’errore
precedente tramite `_onResult`. Un errore scrive in `.quote_error` tramite
`_onError` e lascia invariato l’ultimo preventivo riuscito. **Il preventivo del server è
un’istantanea, non una promessa aggiornata in tempo reale rispetto ai campi modificati.**

### Prevedi, richiedi, provoca un errore e riprova

1. Dopo il ricaricamento, il totale locale è 2 e Server quote/Request error sono vuoti.
   Non è stata eseguita alcuna chiamata all’endpoint `quote`.
2. Richiedi un preventivo: aspettati 2. Scegli Large e Gift wrap: il totale locale diventa 11,
   ma Server quote resta a 2. Richiedi di nuovo: diventa 11.
3. Imposta Quantity su 0, esci dal campo e richiedi: il totale locale è 5, il server
   mostra `application_error: Choose at least one item` e l’ultimo preventivo
   resta 11. Anche cancellando Quantity si invia null, che questo endpoint rifiuta.
4. Imposta Quantity su 3, esci dal campo e richiedi: aspettati un preventivo di 14 e un errore
   vuoto. L’SVG e i controlli locali esistenti continuano a funzionare per tutta la prova.

Se controlli il traffico di rete, conta solo `contentType: data`, `name: quote`:
il caricamento iniziale di Source è una chiamata diversa. In un ambiente Worker, la richiesta
usa il relativo trasporto, che non è necessariamente HTTP.

### Esercizio indipendente sulla modifica del sorgente

Aggiungi un costo di consegna fisso di 4 **solo al numero restituito dall’endpoint**:

```python
return quantity * (3 if large else 1) + (5 if gift else 0) + 4
```

Nell’equivalente JS, aggiungi `+ 4` all’espressione restituita da `quote`. Lascia invariati la
formula locale, la dichiarazione della richiesta e il display associato. Ricarica la pagina, scegli
Large e Gift wrap con quantità 2, poi richiedi un preventivo.

**Risposta:** il totale locale resta 11; Server quote diventa 15. Non servono un nuovo listener di eventi,
la serializzazione della richiesta o un controller che copi il risultato. Quantity 0 viene ancora rifiutato e mantiene 15. Ripristina l’endpoint originale al termine dell’esercizio.
I due calcoli vengono mantenuti intenzionalmente per confrontare l’anteprima nel client con
il risultato dell’host, non sono proposti come implementazione condivisa dei prezzi per la produzione.

## Lo stesso esempio nelle diverse fasi

| Fase | Cosa viene eseguito | Cosa scrive chi apprende |
| --- | --- | --- |
| Storia locale 0.2.0 | Binding del browser, formula, Logic con nome per paint e pulsante | Un calcolo locale; i puntatori lo riutilizzano per testo e SVG. In questa fase non esiste un preventivo del server. |
| Struttura mantenuta dei moduli 0.2.5 | Logic con nome nel browser accanto alla Page Python | Un modulo Logic condiviso per le pagine dei due linguaggi; cambia l’organizzazione, non il risultato locale precedente. |
| Estensione 0.2.14 | Un endpoint Page quando viene premuto il nuovo pulsante | Regola dell’endpoint, `dataRpc`, puntatore del risultato e callback essenziali per errore e successo. Gramlot gestisce trasporto e assegnazione del risultato. |

Mantenere la fase precedente rende visibile la responsabilità aggiunta. La pagina
successiva contiene più codice complessivo perché fa di più; il vantaggio è che chiamare
l’host non richiede di gestire manualmente le richieste né di sincronizzare a mano la visualizzazione del risultato. L’endpoint non sostituisce una formula locale già adeguata solo per rendere l’esempio più breve.

Alla versione **0.2.16**, confronta [c12 · Remote](../../04-rpc/02-remote_data/01-remote.md)
quando l’host deve costruire un frammento Source, oppure [c14 · Data remoto](../../04-rpc/02-remote_data/03-data_remote.md)
quando un valore Data deve essere caricato in modo differito al momento della lettura. Questa
azione esplicita di richiesta del preventivo ha bisogno subito di un valore, quindi usa `dataRpc`; la pagina non combina tutti e tre i meccanismi.

## Limiti e passo successivo

Questo è un esempio didattico di aritmetica, non un flusso di produzione per il salvataggio,
la prenotazione delle scorte o la gestione degli ordini. Una Page sul server è nuova per ogni richiesta; i parametri della richiesta trasportano i valori e il Data del browser contiene l’istantanea restituita. In c08 non ci sono Source remoti né resolver differiti. Le formule e i callback inline richiedono il profilo CSP indicato. La chiusura e lo smaltimento rilasciano provider e listener; la lezione non descrive ogni caso limite relativo a tempistiche, trasporto o ciclo di vita.

**Nel primo passaggio locale**, continua con [c15 · Ciclo di vita](../03-events/02-lifecycle.md), poi passa alla proiezione e allo scambio di Data prima di c09–c11.
Dopo essere tornato per l’**estensione 0.2.14**, continua con la sezione Source-auth 0.2.15, contrassegnata separatamente, di c11; poi passa a c12–c14 nella versione 0.2.16. La
[guida al data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080)
fornisce il contratto completo. Per completare queste fasi non installare pacchetti obsoleti.

**Dati di esempio:** `01-end_to_end_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; i binding gestiscono le modifiche successive.

</details>
