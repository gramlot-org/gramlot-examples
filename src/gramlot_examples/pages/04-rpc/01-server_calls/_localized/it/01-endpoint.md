# Definire e chiamare un endpoint server

**Prova:** la pagina invia il prezzo e l’aliquota IVA una sola volta all’avvio. Il server restituisce l’importo lordo, che appare sotto tramite un binding dei dati.

Un endpoint riceve parametri e restituisce un valore che appare nella pagina. Scoprirai come `dataRpc` inserisce il risultato in Data, senza che tu debba gestire richieste e risposte.

**Usa:** binding dei dati e `dataRpc`. L’host esegue l’endpoint: Python, Node/Bun oppure lo standalone Worker.

<details>
<summary>Ulteriori dettagli</summary>

**Obiettivo:** seguire una chiamata dichiarativa a un endpoint, dai parametri a Data.

**Prima di questa lezione:** [c01 · Formula](../../03-controllers/01-logic/01-formula.md), [c08 · Storia end-to-end](../../03-controllers/04-complete_examples/01-end_to_end.md).

## Leggi la pagina

Un endpoint calcola un **valore**, non Source. In Python si contrassegna `with_vat` con `@endpoint`; in JavaScript si chiama `Page.registerEndpoint('with_vat')`. `dataRpc` si occupa della chiamata e di dove collocare il risultato.

```python
pane.dataRpc("with_vat", result_path=".gross", price="=.price", rate="=.rate", _init=True)
```

`=` legge i valori per la chiamata iniziale senza renderli trigger. `_init` viene eseguito dopo che sono stati impostati Data iniziali e valori predefiniti. Python riceve argomenti nominati e dichiara `**kwargs` per gli argomenti aggiuntivi definiti dall’autore; JS riceve un unico oggetto. Ogni chiamata al server crea una nuova Page, quindi i suoi campi non sono una memoria di sessione.

Entrambi gli esempi arrotondano il totale al centesimo più vicino, con i mezzi centesimi arrotondati per eccesso, usando `floor(x + 0.5) / 100`. In Python, `round` arrotonda i mezzi centesimi al pari, mentre `Math.round` li arrotonda per eccesso: con prezzo 0.5 e aliquota 1, Python `round` restituisce 0.5 e `Math.round` restituisce 0.51.

Python crea Source sul server; la controparte JavaScript lo crea su Node/Bun o in uno standalone Worker. Anche i metodi endpoint/fragment vengono eseguiti lì; i binding e qualsiasi Logic vengono eseguiti nel browser. Un Worker non è un server privato.

## Prova e prevedi il risultato

1. Aspettati Prezzo 12.5, aliquota IVA 22 e, dopo la risposta, Totale 15.25.
2. In un ambiente HTTP, filtra le richieste Network per gli envelope RPC con `name: "with_vat"`; bootstrap/main è una chiamata separata. In modalità standalone vengono usati i messaggi Worker, non HTTP.

## Modificalo e verifica da te

Modifica `invoice.price` impostandolo a 20 in `01-endpoint_data.tytx` e ricarica la pagina.

**Risposta:** il totale è 24.4, da `floor(20 * 122 + 0.5) / 100`. `result_path` indirizza il valore in Data; la visualizzazione esistente con `^.gross` si aggiorna senza un gestore separato per trasferire la risposta al DOM.

## Lo stesso esempio nelle varie fasi

Rivedi il lordo calcolato in c01. Lì la formula è gestita dal browser; qui è l’endpoint Page a gestirla e `dataRpc` dichiara la gestione del trasporto e del risultato. Questo introduce un confine server, quindi non significa che il numero totale di righe sia inferiore rispetto a una formula locale. La semplificazione consiste nell’eliminare dall’applicazione il codice per gli envelope delle richieste e l’instradamento dei risultati.

## Limiti e passaggio successivo

Questa lezione esegue una sola chiamata iniziale; non include un controllo del prezzo in tempo reale né la persistenza. L’IVA è una percentuale, a differenza dell’aliquota frazionaria usata in c01. Non dedurre che un endpoint integri accesso o database.

Continua con [c10 · Chiamata al cambiamento](02-call_on_change.md). La [guida alle chiamate server](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) spiega il contratto completo.

**Dati di esempio:** `01-endpoint_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; i binding gestiscono le modifiche successive.

</details>
