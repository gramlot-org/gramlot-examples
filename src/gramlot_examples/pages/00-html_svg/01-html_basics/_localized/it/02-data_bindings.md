# Dati e binding

## Prova

Digita nel campo di testo: il paragrafo cambia immediatamente. Passa il cursore sul paragrafo
per vedere lo stesso testo come tooltip. Sposta il cursore: il paragrafo diventa più trasparente senza
cambiare testo. Il messaggio usa un testo da 48 px, così la variazione di opacità è facile da vedere.

## Perché queste righe

`default` inizializza la voce associata nella pagina nel **Data store**, un Bag,
se non ha ancora un valore; un valore esistente viene mantenuto:
`message` contiene testo e `opacity` contiene un numero. Data è lo stato corrente
della pagina; è separato dalle dichiarazioni che ne descrivono l’interfaccia.

`^message` collega una dichiarazione alla voce `message`. Nell’input HTML,
`value` legge quella voce e le modifiche dell’utente vi vengono scritte. `live=True` in Python
(`live: true` in JavaScript) scrive mentre digiti o trascini, anziché attendere l’evento change del controllo.

Anche il secondo input è normale HTML: `type="range"` lo rende un cursore.
`min`, `max` e `step` sono attributi fissi che definiscono il suo intervallo. Il suo `value`
è collegato a `opacity`, quindi spostando il cursore si aggiorna quella voce Data.
`lbl` fornisce ogni etichetta visibile e la associa automaticamente al suo input.
Non è necessario ripetere l’etichetta in un attributo ARIA.

`root.p("^message", ...)` collega il **contenuto** del paragrafo a Data.
Il suo `title="^message"` collega un **attributo HTML** alla stessa voce.
Il suo `opacity="^opacity"` collega un **attributo di stile** alla voce del cursore.
Un unico meccanismo di binding funziona per valori, contenuti e attributi: non serve alcun gestore
di eventi né un ridisegno manuale. Il cursore si ferma a 0.2, così il testo rimane visibile.

## Esplora con Inspector

Con questo esempio aperto, scegli **Inspector** nella barra laterale della galleria.
In **Data**, individua `message` e `opacity`, poi digita e trascina di nuovo: i loro valori
cambiano insieme ai controlli. In **Source**, individua i due nodi `input` e il nodo `p`.
Esamina il valore e gli attributi del paragrafo: contengono i collegamenti `^`
dichiarati nel codice.

Source descrive cosa contiene la pagina e come è collegato. Data contiene
i valori letti al momento da quei collegamenti. Questa distinzione si applica anche ai
componenti Gramlot introdotti dopo le nozioni fondamentali.
