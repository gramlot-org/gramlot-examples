# Usa espressioni inline brevi

**Prova:** Modifica il nome e il punteggio. Le espressioni brevi aggiornano il saluto e il messaggio di superamento o mancato superamento direttamente a partire dagli altri attributi del loro nodo.

Le espressioni brevi calcolano ciò che un elemento visualizza direttamente dai suoi input. Imparerai a formattare un risultato locale senza aggiungere un altro campo Data calcolato.

**Usa:** associazione dei dati ed espressioni inline.

<details>
<summary>Altri dettagli</summary>

**Obiettivo:** Calcolare un valore da visualizzare localmente senza memorizzare un altro campo Data derivato.

**Prima di questa lezione:** [c01 · Formula](01-formula.md), [c03 · Logica con nome](03-named_logic.md).

## Leggi la pagina

`==` avvia un’espressione nel browser. I suoi nomi provengono da altri attributi dello stesso nodo Source: `first="^.first"`, `last="^.last"` o `score="^.score"`.

```python
result.h2("==first + ' ' + last", first="^.first", last="^.last", id="full-name")
```

Il verdetto usa score per il testo, la classe e il titolo; la barra SVG usa score × 3 per la larghezza. Il `action` del pulsante imposta `.started` dopo che `disabled` diventa false.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. Le associazioni, le azioni e l’eventuale Logic vengono eseguite nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Aspettati Ada Lovelace, punteggio 40, “Non ancora”, larghezza della barra 120 e Start disabilitato.
2. Porta il punteggio a 60: il verdetto diventa Passed e la larghezza 180.
3. Accetta le regole, poi premi Start: apparirà il testo Started.

## Modifica e verifica

Prevedi il risultato con un punteggio esattamente pari a 50, poi prova.

**Risposta:** Passed e larghezza 150, perché la condizione usa `>= 50`. Modificandolo in `> 50` cambia quel limite, non il meccanismo di associazione.

## Lo stesso esempio nelle varie fasi

Per un valore usato da una sola visualizzazione, confronta un dataFormula `.full_name` insieme a un’intestazione `^.full_name` con l’intestazione `==` qui sopra: elimina la destinazione e il provider aggiuntivi. Entrambe sono scelte della versione 0.2.0. Mantieni una formula con nome e condivisa se il risultato serve altrove; ridurre il numero di righe non è l’unico criterio.

## Limiti e passo successivo

Le espressioni e gli script inline richiedono il profilo CSP consentito e non sono codice caricato da Data. Non usare le macro SET deprecate. Un’espressione non può usare un altro attributo `==` come dipendenza calcolata; usa una formula Data quando più nodi hanno bisogno dello stesso risultato.

Per i template degli attributi, confronta [c16 · Proiezione degli attributi](../03-events/03-attribute_projection.md): lo slot `{name}` dopo il `:` di un puntatore legge un attributo dichiarato di un nodo fratello, mentre il testo ordinario `${name}` resta letterale. Nessuno dei due consente catene di attributi `==`.

Continua con [c05 · Metodi dei nodi](05-node_methods.md). La [guida alle associazioni dei dati](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) spiega l’intero contratto.

**Dati di esempio:** `04-inline_expressions_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; le associazioni gestiscono le modifiche successive.

</details>
