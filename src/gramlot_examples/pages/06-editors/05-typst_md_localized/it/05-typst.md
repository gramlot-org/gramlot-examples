# Typst e PDF

**Prova così:** Modifica il documento di esempio e controllane l’anteprima, poi genera il PDF. La compilazione avviene localmente; questo esempio usa font inclusi e nessun include esterno.

CodeMirror e `typstPreview` condividono la stessa stringa Data. La raccolta facoltativa `typst`
include un Worker nel browser, il compilatore e renderer WASM e font locali.
Non fa parte del set standard, quindi questa pagina la dichiara in `gramlots`
(`gramlot.collections.typst` in Python, `@gramlot/gramlot/collections/typst` in
JavaScript); le pagine che non la dichiarano non caricano mai il compilatore.
Su uno schermo ampio, il codice sorgente e l’anteprima sono affiancati; su uno stretto sono impilati.
SVG e PDF vengono generati dalla bozza corrente; un errore di sintassi disabilita il download e
mostra il messaggio diagnostico del compilatore. La stessa pagina può essere esportata per l’uso senza server.

Il primo port supporta documenti autonomi, non include dal filesystem né pacchetti
remoti. La compilazione nel browser usa Typst 0.14.2; la grammatica dell’editor supporta la sintassi
0.15, quindi un costrutto più recente può essere evidenziato ma rifiutato dal compilatore.
L’IDE aggiunge le schede Code e Preview ai documenti `.typ`; il salvataggio continua a scrivere solo
il sorgente tramite il gate di modifica remota esistente.

**Dati di esempio:** `05-typst_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato della UI; i binding gestiscono le modifiche successive.
