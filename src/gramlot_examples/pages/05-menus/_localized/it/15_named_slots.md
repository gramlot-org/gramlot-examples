# Slot nominati per una lista di materiali

Scegli **New row** e **Box of pens**. Compare una riga con quantità 12. Selezionala per duplicarla o eliminarla. Cerca Pads con il filtro e poi svuotalo.

Fai doppio clic sul **nome del prodotto** per aprire la Form. Usa le frecce per visitare un’altra riga. Svuota Product ed esci dal campo. Premi il semaforo rosso per individuare il campo da correggere. Inserisci un prodotto e salva. La modifica resta nella Grid fino a quando ricarichi la pagina.

## Chi riceve il comando?

| Destinatario | Slot | Effetto |
| --- | --- | --- |
| Page | `heading,*,languageSelector` | `heading_text` passa il titolo a `slot_heading`. Il selettore standard propone le lingue configurate. |
| Grid | `addrow,duprow,delrow,\|,*,searchOn` | Inserimento con valori predefiniti, comandi sulla selezione e filtro. Puoi modificare la quantità anche in linea. |
| Form collegata | `navigation,*,semaphore,\|,formcommands,locker` | Navigazione, stato di validazione, modifica e blocco del record. |

Il Builder espande i nomi degli slot quando costruisce la pagina. La barra verticale separa i gruppi e l’asterisco occupa lo spazio libero.

`navigation` comprende primo, precedente, successivo e ultimo. `formcommands` comprende elimina, aggiungi, ripristina e salva. Lo store in memoria usa `identifier="nodelabel"` per distinguere anche due righe con lo stesso nome di prodotto.
