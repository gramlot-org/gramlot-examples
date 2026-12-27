# Personalizza le etichette dell’albero e gli stili delle righe

**Prova:** seleziona Notes e rinominalo. La didascalia cambia, mentre la chiave del nodo e il percorso selezionato restano invariati.

Definisci lo stile delle didascalie e delle righe usando i metadati di Bag, con stati distinti per nodi aperti, chiusi e selezionati.

## Prova

`labelAttribute="caption"` usa un attributo del nodo; se l’attributo è assente, viene usata l’etichetta del nodo. Le didascalie vuote restano vuote. Le classi predefinite per le didascalie usano `labelClassOpened` o `labelClassClosed` se non sono vuote; altrimenti usano `labelClass`. Quando selezioni un nodo, viene aggiunto `selectedLabelClass`. `node_class` definisce lo stile del contenitore del nodo. Le classi sono esposte come parti CSS, ad esempio `.styled-tree::part(caption-open)`. Apri Documents, seleziona Meeting notes e rinominalo. Il percorso selezionato rimane `documents.notes`.

**Dati di esempio:** `02-labels_and_classes_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia; i binding gestiscono le modifiche successive.
