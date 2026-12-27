# Editor HTML

**Prova:** Modifica il codice, poi passa ad Anteprima e Testo formattato. Le tre viste condividono una bozza; l’Anteprima mostra l’HTML senza eseguirne gli script.

`codeMirror`, `htmlPreview` e `htmlEditor` sono associati alla stessa stringa HTML in Data.
L’anteprima usa un iframe isolato senza esecuzione di script. Jodit modifica il body;
il contenuto dell’head, gli attributi del documento e i blocchi protetti del body restano intatti dopo le modifiche visive.
I blocchi protetti devono essere modificati in Code. Le modifiche apportate in Testo formattato usano la serializzazione del DOM, quindi la formattazione del codice HTML può cambiare. Nessuna delle due viste esegue Python o JavaScript.

**Dati di esempio:** `03-html_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia utente; i binding gestiscono le modifiche successive.
