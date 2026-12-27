# checkBoxText

Seleziona più valori mantenendone i **codici** in Data e visualizzandone le
**descrizioni**. Tre groupBoxes separano Inline, Popup e Hierarchy.
Un unico elemento padre limita la pagina a `34rem`, mantenendo spazio tra i gruppi; si restringe
sugli schermi più piccoli. I gruppi organizzano i controlli senza introdurre un nuovo percorso
Data, così i due controlli città continuano a condividere lo stesso valore.

Il componente adiacente `02-checkbox_text_data.tytx` fornisce i codici città iniziali e il
Bag delle opzioni vuoto; `main` dichiara solo i controlli e il caricamento remoto.

## Inline

Il primo controllo omette `popup`: il valore predefinito è `False`. Sono visibili solo le
caselle di spunta, senza campo di testo né chevron. Il comboBox Columns compatto offre 1, 2 o 3; `columns="^columns"` osserva la scelta e `cols="==Number(columns)"` converte il testo in un intero, come richiesto dal layout.
Il controllo Read only opzionale collega `readonly` in tutti e tre gli esempi.

## Popup e descrizioni modificabili

Il secondo controllo usa `popup=True`. Il chevron integrato apre le stesse opzioni.
Entrambi i controlli città collegano `value="^cities"`, quindi modificando uno si aggiorna
immediatamente anche l’altro. Il componente `code` sottostante mostra il valore Data effettivo.

`MI:Milano` associa un codice a una descrizione. Perciò, inizialmente, Data `MI,TO,CO`
viene visualizzato come `Milano,Torino,Como`. Aggiungi `,pa`, scegli Pavia o finisci di digitarlo, quindi premi Invio:
Data diventa `MI,TO,CO,PV`. Rimuovi una descrizione per rimuoverne il codice. Cancella il testo
o deseleziona tutte le città per ottenere null. Le selezioni vengono applicate subito; il testo
viene applicato premendo Invio o uscendo dal campo. Esc annulla una modifica non completata.

Le descrizioni sconosciute o ambigue restano una bozza in Source, non modificano Data
e impediscono l’accettazione del modulo. La corrispondenza non distingue maiuscole e minuscole.
Usa le caselle di spunta per le etichette duplicate o contenenti virgole. `_dv_displayedValue` sul nodo
del valore contiene le descrizioni risolte; non è la selezione memorizzata.

## Gerarchia

`hierarchical=True` riutilizza l’albero di caselle di spunta di Gramlot sul Bag originale. Questo esempio
è inline; aggiungi `popup=True` per visualizzare lo stesso albero nel popup. Seleziona **manual** e
espandilo: i relativi elementi figlio seguono la selezione, mentre **fixed** rimane selezionato
e non può essere modificato. `checkChildren=True` è il valore predefinito.

`dataRemote` carica il Bag delle opzioni tramite il piccolo endpoint. L’endpoint crea la gerarchia
e dichiara il nodo disabilitato; non serve codice applicativo per gestire le selezioni.
Il valore contiene percorsi come `manual.guide`. Usa `identifier="code"`
per assegnare codici espliciti a ogni nodo e `labelAttribute="caption"` per le etichette.
I codici nei rami non ancora caricati vengono riconosciuti dopo il caricamento. Digitare non carica
l’intera gerarchia. Vedi **Scelte gerarchiche** per un esempio con elementi figlio caricati su richiesta.

## Elenchi remoti non gerarchici

Per le opzioni di database non gerarchiche, usa `dbtable` o un endpoint `method` invece di `values`.
Viene caricato l’elenco completo delle opzioni idonee, inclusa qualsiasi condizione configurata. Vedi l’esempio
di checkbox con database; i Bag gerarchici continuano a usare `dataRemote`.
