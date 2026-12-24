# Attributi del progetto e anteprima HTML

**Prova:** Modifica il valore associato e confrontane il testo, gli attributi e l’anteprima HTML. L’anteprima è isolata e non esegue script.

Un nome compare in un saluto e in un tooltip con formattazioni diverse. Scoprirai come i template e le maschere riutilizzano un valore associato senza copiare il testo. La sezione successiva **0.2.3** mostra l’anteprima HTML in un frame isolato separato.

**Usa:** associazione dati, template espliciti per i puntatori e maschere di testo; Data in sandbox `srcdoc` solo nella parte successiva (0.2.3).

<details>
<summary>Ulteriori dettagli</summary>

**Obiettivo:** Riutilizzare un valore Data nel testo e negli attributi, poi distinguere il testo da un documento HTML isolato in sandbox.

**Prima di questa lezione:** [b01 · Puntatori](../../02-binding/01-paths_and_updates/01-pointers.md), [b06 · Stile e visibilità](../../02-binding/03-presentation/01-style_and_visibility.md), [c04 · Espressioni inline](../01-logic/04-inline_expressions.md).

## Leggi la pagina

Un template legge un altro attributo del proprio nodo Source **dopo la risoluzione del puntatore**:

```python
pane.div("Hover to read the title", customer="^.name",
         title="^.name:Customer: {customer}")
pane.p("^.name", mask="Hello, {}")
```

`:` apre il template del puntatore. `{customer}` legge l’attributo corrente di Source; `customer` resta un normale attributo DOM proiettato. Il normale `${customer}` è testo letterale. `mask` formatta il testo proiettato; non abilita l’HTML. La sintassi mantenuta usa `{}`; le versioni precedenti usavano `%s`.

La sezione successiva usa `pane.iframe(srcdoc="^.html", ...)`. L’HTML fornito da Data viene caricato con `sandbox=""`: è un documento isolato, con script, moduli e popup bloccati per impostazione predefinita. Il normale `pane.p("^.html")` mostrerebbe invece il markup come testo letterale.

## Prova e prevedi il risultato

1. Inizialmente il saluto è “Hello, Ada”; passa il puntatore sulla scheda e aspettati il titolo “Customer: Ada”.
2. Scrivi Grace: entrambi seguono lo stesso valore Data. Ispeziona la scheda: contiene sia `title` formattato sia l’attributo `customer` risolto.
3. Cancella Name: il saluto diventa vuoto; il titolo mantiene il prefisso definito nel markup.
4. Sostituisci Preview HTML con `<h2>Preview two</h2><p>Only this frame changes.</p>`. L’intestazione appare nel frame; la pagina esterna resta intatta. Ispeziona l’attributo `sandbox` dell’iframe: è presente e ha un valore vuoto.

## Modifica e verifica

Modifica la maschera in `Welcome, {}` e il titolo in `^.name:Guest: {customer}`. Lascia invariato il puntatore Data.

**Risposta:** una sola modifica a Name aggiorna comunque entrambe le destinazioni con formattazioni diverse; non servono un provider aggiuntivo né un valore Data formattato condiviso.

Esercizio separato con modifica non valida: rinomina solo lo slot del template in `{missing}`, poi ricarica. Aspettati un errore di attributo Source mancante. Ripristina il nome originale. Usa `:=` per un’espressione con slot tipizzati; il normale testo `${...}` non viene interpolato né utilizzato.

## Lo stesso esempio nelle varie fasi

e02 ha introdotto il testo letterale; b01 ha aggiunto un puntatore. La fase 0.2.0 aggiunge ora la presentazione attorno allo stesso valore, senza un controller che copi le stringhe in più output. La sezione 0.2.3 è esplicitamente successiva: un’anteprima in iframe non sostituisce il testo letterale sicuro, e il sandbox non implica la disponibilità di widget o di un’API per l’iniezione di HTML grezzo.

## Limiti e passo successivo

I template si applicano agli attributi visivi, non al testo dei nodi o alle dichiarazioni degli elementi dati. Una f-string statica di Python viene eseguita una volta sull’host. Una maschera non interpreta mai l’HTML. Per questo esercizio, mantieni il sandbox vuoto predefinito: non aggiungere autorizzazioni per gli script. Un srcdoc letterale definito nel markup ha un contratto diverso. Qui, nelle varianti JavaScript, il testo del template è racchiuso tra virgolette e non usa l’interpolazione con backtick di JS.

Continua con [c17 · Scambio di dati](../../04-rpc/03-data_exchange.md). La [guida all’associazione dati](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-130) descrive il contratto completo.

**Dati di esempio:** `03-attribute_projection_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato della UI; le associazioni gestiscono le modifiche successive.

</details>
