# Calcolare un valore con dataFormula

**Prova:** Modifica price o quantity e segui i risultati calcolati. Modificare solo VAT non ricalcola Gross: il puntatore = viene letto alla successiva modifica di total.

Una formula calcola un risultato a partire dai campi. Scoprirai quali input attivano un calcolo e quali vengono letti solo quando questo viene eseguito: `^` segue le modifiche, mentre `=` fornisce il valore corrente.

**Usi:** Data binding e formule.

<details>
<summary>Maggiori dettagli</summary>

**Obiettivo:** Distinguere le dipendenze di calcolo dai valori letti solo al momento dell’esecuzione.

**Prima di questa lezione:** [b01 · Puntatori](../../02-binding/01-paths_and_updates/01-pointers.md), [b03 · Setter e valori predefiniti](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b04 · Modifica nativa](../../02-binding/02-editing/01-native_editing.md).

## Leggi la pagina

Il primo `dataFormula` calcola price × quantity e assegna il risultato a `.total`; gross dipende da total, ma legge soltanto VAT. La formula per size usa `_if`/`_else`. `_init=True` viene valutato dopo l’installazione dei dati iniziali e dei valori predefiniti.

```python
pane.dataFormula(".total", "price * quantity", price="^.price", quantity="^.quantity", _init=True)
```

Una formula restituisce il risultato; è il provider a scriverlo. L’espressione JavaScript viene eseguita nel browser, anche se si trova all’interno di una stringa Python. Il percorso del risultato è semplice, non `^.total`.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker standalone. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Inizialmente, price 12.5 × quantity 4 dà total 50, gross 60 e “ordine piccolo”.
2. Modifica VAT da 0.2 a 0.1: gross resta 60.
3. Modifica quantity a 8: total diventa 100 e gross 110; size resta “ordine piccolo” perché la condizione richiede un valore **maggiore di** 100.

## Modifica e verifica di aver capito

Modifica `vat="=.vat"` in `vat="^.vat"`, ricarica e modifica solo VAT portandolo a 0.1.

**Risposta:** gross diventa subito 55. VAT è diventato un trigger. Il corpo della formula è invariato; una sola dichiarazione modifica il tracciamento delle dipendenze.

## Lo stesso esempio nelle diverse fasi

In precedenza, e05 calcolava i totali una sola volta, durante la creazione di Source. Nella versione 0.2.0, `dataFormula` dichiara cosa ricalcolare e quali percorsi attivano il calcolo. Rispetto a un controller che chiama esplicitamente `this.SET('.total', price * quantity)`, il corpo della formula restituisce soltanto `price * quantity`; è la dichiarazione della destinazione a gestire la scrittura. Si tratta di due forme della stessa release, non di una release successiva inventata.

## Limiti e passo successivo

Una formula serve a calcolare un valore derivato; per gli effetti, usa un controller. Qui VAT è una frazione (0.2), mentre più avanti c09 usa una percentuale (22): non copiare il numero senza modificarlo.

Continua con [c02 · Controller](02-controller.md). La [guida al data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) spiega il contratto completo.

**Dati di esempio:** `01-formula_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia; i binding gestiscono le modifiche successive.

</details>
