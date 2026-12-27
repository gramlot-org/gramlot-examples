# Chiama il server da un pulsante

**Prova:** prenota l’articolo non disponibile, poi prova l’azione protetta. I messaggi di errore distinguono un errore dell’applicazione da una richiesta priva di autenticazione.

I pulsanti chiamano endpoint e mostrano gli errori. Imparerai a distinguere un errore dell’applicazione da una richiesta rifiutata; in entrambi i casi il risultato precedente viene mantenuto. La sezione successiva **0.2.15** confronta Source protetto con contenuto semplicemente nascosto. Questa galleria mostra il rifiuto di una richiesta anonima; la guida Kajenn illustra l’accesso autenticato.

**Usa:** chiamate a `dataRpc` avviate da pulsanti e autorizzazione degli endpoint (0.2.14); autorizzazione di Source nella parte successiva (0.2.15).

<details>
<summary>Altri dettagli</summary>

**Obiettivo:** confrontare un errore dell’applicazione e l’autorizzazione con rifiuto predefinito usando lo stesso schema di pulsante.

**Prima di questa lezione:** [c06 · Controller del pulsante](../../03-controllers/02-actions/01-button_controller.md), [c09 · Endpoint](01-endpoint.md), [c10 · Chiamata al cambiamento](02-call_on_change.md).

## Leggi la pagina

Un `dataRpc` annidato è il meccanismo di clic del pulsante. Prenota genera intenzionalmente un errore; Annulla è protetto da `auth="admin"`. `_onError` scrive in Data il codice e il messaggio di errore. Una chiamata non riuscita non sovrascrive `.reserved`.

```python
reserve.dataRpc("reserve", result_path=".reserved", item="=.item", _onError=SHOW_ERROR)
```

`error.remoteName` è il nome della classe dell’eccezione generata dal server: `OutOfStock` in entrambi i gemelli. La pagina mostra `error.code` e `error.message`.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. Anche i metodi di endpoint/frammento vengono eseguiti lì; i binding e l’eventuale Logic vengono eseguiti nel browser. Un Worker non è un server privato.

## Prova e prevedi il risultato

1. Prenota Lampada: aspettati `application_error: Lamp is out of stock`; Reserved resta vuoto.
2. Annulla nella normale galleria anonima: aspettati `not_authenticated`; Reserved resta vuoto e il metodo protetto non viene eseguito.

## Modifica e verifica

Aggiungi `stock.reserved` con valore `"unchanged"` a `03-call_on_click_data.tytx` e ripeti entrambi i tentativi non riusciti.

**Risposta:** il valore esistente rimane invariato; una chiamata non riuscita non equivale a un risultato null/false valido. Cambia invece la visualizzazione dell’errore.

## Lo stesso esempio nelle diverse fasi

In c06 un controller locale era annidato in un pulsante. In questa fase 0.2.14 si annida invece `dataRpc`: l’invio e la gestione del risultato e degli errori fanno parte del provider. Non devi scrivere un controller locale solo per creare una richiesta HTTP.

Al termine della fase degli endpoint 0.2.14, torna a [c08 · Storia completa](../../03-controllers/04-complete_examples/01-end_to_end.md) per l’estensione di citazione/risultato/errore, etichettata separatamente, prima di continuare qui sotto.

## Fase successiva: autorizzazione di Source (0.2.15)

Mantieni il tentativo con endpoint 0.2.14 descritto sopra. La sezione aggiunta dimostra una funzionalità successiva sulla stessa pagina: `auth="admin"` rimuove un paragrafo protetto dal Source restituito quando l’ambiente non dispone di un’identità autorizzata. Il paragrafo nascosto rimane in Source e nel DOM con `hidden=True`.

Sul FileServer comune, controlla la risposta Source principale e il DOM. Non dovresti trovare alcun nodo `protected-source` né il testo “Source-auth marker”; dovresti invece trovare `hidden-source`, anche se è invisibile. Esercizio: nella tua copia modificabile, rimuovi solo l’attributo `auth` del paragrafo protetto. **Risposta:** ora viene inviato e risulta visibile. Ripristina la regola dopo la prova. Nascondere un nodo non protegge il suo contenuto.

L’autorizzazione con concessione/rifiuto autenticato e una successiva richiesta anonima sono illustrate nel [percorso guidato all’autenticazione Kajenn](https://gramlot-py-server.readthedocs.io/en/latest/505-kajenn.html#gp-505-030), che usa l’integrazione esistente con l’identità del sito. Il percorso guidato verifica le richieste anonima, rifiutata, autorizzata e di nuovo anonima; la galleria comune non implementa un sistema di accesso.

## Limiti e passaggio successivo

Un adapter che tiene conto dell’identità può produrre esiti di autenticazione diversi in base ai tag dell’utente. Questa pagina dimostra il rifiuto predefinito, non l’accesso né una matrice di concessione/rifiuto autenticato. La sezione 0.2.15, etichettata separatamente, dimostra l’omissione da Source; i pulsanti degli endpoint appartengono alla fase precedente, la 0.2.14. Senza `_onError`, gli errori vengono riportati nella console.

Continua con [c12 · Remoto](../02-remote_data/01-remote.md). La [guida alle chiamate al server](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) spiega il contratto completo.

**Dati di esempio:** `03-call_on_click_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato della UI; i binding gestiscono le modifiche successive.

</details>
