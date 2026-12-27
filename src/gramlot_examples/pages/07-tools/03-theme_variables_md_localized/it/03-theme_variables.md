# Variabili CSS del tema

Usa la ricerca della barra degli strumenti per filtrare in base al percorso o al valore della variabile. Espandi un gruppo corrispondente per vedere il nome completo della proprietà CSS e il valore calcolato sulla radice della pagina. Cambiare il tema della Gallery o la combinazione di colori aggiorna i valori mantenendo espansi gli stessi gruppi.

**Dichiarazioni con ambito** elenca le proprietà senza un valore calcolato sulla radice della pagina. I rami indicano il foglio di stile, le regole CSS che lo racchiudono e il selettore. Il valore in quel ramo è la dichiarazione CSS.

Il catalogo delle variabili fornisce i percorsi dei gruppi. Il manifest di metadati associato fornisce le didascalie, le icone e i colori delle didascalie. Per esempio, il ramo con identificatore `Material` appare come **Material Design**. Espandi **Sistema → Colori di sistema → Primario** per vedere una didascalia colorata in base al tema attuale.

Fai doppio clic su una cella **Valore**, oppure selezionala e premi **F2**. Il tipo indicato nel manifest determina se viene visualizzato un selettore di colori per i colori esadecimali a sei cifre, un cursore per l’opacità numerica, un elenco di opzioni dichiarate, suggerimenti di unità per misure semplici o un campo di testo per le espressioni CSS. Premi Invio per confermare una modifica al testo. L’anteprima aggiorna la radice della pagina o la singola dichiarazione con ambito. Ricarica la pagina per ripristinare i valori originali del tema.

La pagina usa lo standard `cssVariableEditor` di **Gramlot → systools**. Ometti `variables` per l’intero tema, passa `variables=["--gramlot-border-width"]` solo per la larghezza del bordo oppure associa `variables="^.names"` a un elenco. Un elenco vuoto non mostra righe.
