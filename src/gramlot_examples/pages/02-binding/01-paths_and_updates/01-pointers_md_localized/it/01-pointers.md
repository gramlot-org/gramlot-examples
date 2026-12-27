# Percorsi di binding

**Prova:** confronta lo stesso valore tramite un percorso assoluto, uno relativo e un anchor. Modifica un campo e osserva cambiare solo le viste associate a quel percorso.

Campi e testo condividono gli stessi valori. Modifica un campo e verifica quale testo lo segue. Imparerai la differenza tra `^` (continua a seguire) e `=` (leggi senza sottoscrivere), e come un percorso Data individua un valore.

**Usa:** Source, Data, puntatori e binding nativo. Nessuna chiamata agli endpoint.

<details>
<summary>Ulteriori dettagli</summary>

**Obiettivo:** risolvere i percorsi Data e prevedere quali testi seguono una modifica.

**Prima di questa lezione:** [e01 · Hello World](../../00-html_svg/01-html_basics/01-hello_world.md), [e06 · Moduli](../../00-html_svg/02-native_controls/01-forms.md).

## Leggi la pagina

`^` legge e sottoscrive; `=` legge senza sottoscrivere. `datapath="settings"` rende `.caption` relativo a `settings`. Il companion omonimo `_data.tytx` inizializza i dati Data di esempio prima della prima visualizzazione.

```python
settings.textbox(lbl="Caption", value="^.caption", id="caption-field")
settings.p("=.caption", id="first-caption")
```

L’intestazione usa `^settings.caption` assoluto. `#settings.caption` usa il contesto del nodo Source con `nodeId="settings"`; `#FORM.name` usa il contesto del form più vicino. `.name?role` legge un **attributo** Data, non un attributo DOM.

Python crea Source sul server; il suo corrispettivo JavaScript lo crea su Node/Bun o in un Worker autonomo. Binding, azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python contenenti JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Inizialmente aspettati “Pointers”, Ada Lovelace e Mathematician.
2. Digita “My caption” e **esci dal campo**: l’intestazione e il riferimento simbolico cambiano, ma il paragrafo `=` dice ancora “Pointers”.
3. Cambia Role in Writer ed esci dal campo: la visualizzazione del ruolo cambia; il nome della persona no.

## Modifica e verifica

Modifica solo il paragrafo da `"=.caption"` a `"^.caption"` e ricarica; modifica di nuovo la didascalia.

**Risposta:** ora segue anche lui. La modifica di un solo carattere aggiunge una sottoscrizione, non un altro gestore di eventi. Un argomento `=` di un controller è diverso: viene letto a ogni esecuzione del controller, senza attivare quell’esecuzione.

## Lo stesso esempio nelle diverse fasi

In precedenza e01 mostrava un’intestazione letterale. Qui la dichiarazione è `pane.h1("^settings.caption")` più Data inizializzato. Quando si modifica un valore, non serve alcuna ricerca Source/`setValue` scritta dall’autore: è il puntatore a fornire quel collegamento. Lo stato iniziale e il comportamento in esecuzione sono ora separati.

## Avanzato: lo stesso nome da origini diverse (0.2.0)

La sezione aggiunta ha un `_anchor` nel contesto Data `contexts`, seguito da un figlio con `.child`. Leggi i tre paragrafi: il `.name` locale legge Inner; `#ANCHOR.name` legge Outer. `^.#parent.name` parte dal contesto Data locale risolto `contexts.child`, annulla il segmento finale e legge Outer. `#parent` è un segmento di percorso Data, non una ricerca di nodo Source. Un `^#parent.name` iniziale isolato non è la dichiarazione usata qui.

Cambia `contexts.name` in Outside in `01-pointers_data.tytx` e ricarica. **Risposta:** cambiano l’anchor e i paragrafi con percorso padre; la lettura locale resta Inner. Ora cambia `contexts.child.name`: cambia solo il paragrafo locale. Il `nodeId`, l’HTML `id` e il contesto Data sono identità distinte.

## Limiti e passo successivo

Gli input qui usano `change`, non i tasti premuti in tempo reale. Non anteporre ai percorsi Data il percorso `main` di Source. La sezione avanzata distingue `#ANCHOR` dal segmento del percorso Data `.#parent`; non trattare `#parent` come un identificatore di nodo Source.

Continua con [b02 · Percorso dati variabile](02-variable_datapath.md). La [guida al binding dei dati](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) spiega il contratto completo.

**Dati di esempio:** `01-pointers_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia; i binding gestiscono le modifiche successive.

</details>
