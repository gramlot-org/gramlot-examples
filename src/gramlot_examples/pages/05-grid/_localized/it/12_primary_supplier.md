# Fornitore principale

Scegli un fornitore usando la prima colonna. **ID selezionato** mostra il valore memorizzato
in `product.primary_supplier_id`, inizialmente `SUP02`. Facendo di nuovo clic sulla stessa opzione
radio, la selezione viene mantenuta. Cerca un altro fornitore: l'ID scelto rimane invariato
anche quando la relativa riga scompare. Cancella la ricerca per vedere di nuovo selezionata la sua opzione radio.

## La dichiarazione

- `check="single"` usa un'opzione radio invece di una casella di selezione multipla.
- `checked="^product.primary_supplier_id"` associa un singolo ID scalare al record del prodotto.
- `checkedField="supplier_id"` legge l'identificativo da ogni riga dei fornitori.
- `primary` indica la colonna da visualizzare; non aggiunge campi booleani ai fornitori.

Un aggiornamento esterno di Data cambia l'opzione radio selezionata. Un valore vuoto indica che non è stata
fatta alcuna scelta. Gli ID testuali e numerici mantengono il proprio tipo: `12` e `"12"` sono diversi.
I dati di esempio sono condivisi da Python e JavaScript; non serve alcun endpoint.

L'interazione funziona anche con archivi parziali o a finestre: le selezioni non caricate vengono
mantenute e le righe caricate in seguito confrontano il proprio ID con lo stesso valore associato.
È sufficiente un solo ID, quindi questa operazione non richiede di caricare tutti i fornitori.
L'esempio usa un piccolo archivio completo per la ricerca locale. Modifica solo Data;
per salvare il prodotto, usa il normale meccanismo di invio e salvataggio dell'applicazione.
