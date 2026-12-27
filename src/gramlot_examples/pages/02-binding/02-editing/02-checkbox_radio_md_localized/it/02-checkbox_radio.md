# Valori booleani e scelte singole

**Prova:** attiva o disattiva la casella di controllo, poi scegli un’opzione radio. Il riquadro dei risultati mostra il valore booleano e il codice selezionato memorizzati in Data.

Le caselle di controllo e i pulsanti radio controllano valori booleani. Imparerai a rappresentare le scelte sì/no e a usare i pulsanti radio per mantenere selezionata una sola opzione.

**Usi:** Source, Data, puntatori e binding nativo. Nessuna chiamata a endpoint.

<details>
<summary>Maggiori dettagli</summary>

**Obiettivo:** modellare caselle di controllo e un gruppo di pulsanti radio come dati booleani.

**Prima di questa lezione:** [b04 · Modifica nativa](01-native_editing.md).

## Leggi la pagina

Il `value` associato a una casella di controllo è booleano. Ogni pulsante radio ha un percorso booleano separato; `group="plan"` li rende mutuamente esclusivi. Il runtime fornisce il nome del gruppo DOM.

```python
row.input(type="radio", group="plan", value=f"^.plan.{key}", id=key)
```

Solo `.plan.plus` è inizializzato a true. Basic e Team iniziano con valore null; selezionandone uno, il suo valore diventa true e il percorso selezionato in precedenza diventa false.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Newsletter è selezionato, Paper invoice è disattivato e Plus è selezionato.
2. Scegli Team: Plus diventa false, Team true, Basic resta vuoto.
3. Scegli Basic: Basic diventa true, Team false, Plus resta false.

## Modifica e verifica se hai capito

Aggiungi `("pro", "Pro")` a `PLANS` e includi `plan.pro` nell’elenco delle chiavi visualizzato.

**Risposta:** il nuovo pulsante radio si unisce allo stesso gruppo. Quando lo selezioni, il suo valore diventa true e quello dell’opzione selezionata in precedenza diventa false. Non serve un ciclo manuale per impostare a false tutti i percorsi dei pulsanti radio.

## Limiti e passaggio successivo

Il valore associato a un pulsante radio non è un’enumerazione di stringhe. Non è necessario che a tutti i percorsi non selezionati sia stato assegnato il valore false. Usa il contratto `group` esistente anziché assegnare manualmente un nome nativo condiviso.

Continua con [b06 · Stile e visibilità](../03-presentation/01-style_and_visibility.md). La [guida al data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) spiega il contratto completo.

**Dati di esempio:** `02-checkbox_radio_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; i binding gestiscono le modifiche successive.

</details>
