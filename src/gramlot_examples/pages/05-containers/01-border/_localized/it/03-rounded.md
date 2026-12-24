# Bordi arrotondati e popup

**Prova:** modifica il raggio degli angoli, poi apri un popup per la data o per una scelta. Confronta i bordi dei contenitori annidati e i controlli al loro interno.

Gli angoli arrotondati possono rendere uno spazio di lavoro più accogliente, ma non dovrebbero mai intralciare un calendario, un elenco di opzioni o un messaggio di errore utile. Questo esempio ti permette di provare tutte queste cose insieme.

Il layout esterno e quello al suo interno condividono la stessa impostazione del raggio degli angoli. Vedrai che entrambi reagiscono a un unico controllo.

## Prova

Sposta lentamente **Raggio degli angoli** da zero verso 48. A zero, gli angoli sono retti. Man mano che aumenti il valore, osserva sia i bordi interni sia il contorno esterno. La pagina modifica un layout esistente, non ne carica un'altra versione.

Apri il calendario degli appuntamenti, poi apri l'elenco Delivery. Prova con un raggio degli angoli ampio e con l'editor stretto. Un popup deve rimanere utilizzabile anche quando il campo si trova vicino a un bordo arrotondato.

Inserisci un nome di una sola lettera. Il messaggio di errore compare accanto al campo non valido, senza spingere in basso i campi successivi. Puoi continuare a leggere il modulo senza perdere il segno.

Infine, ridimensiona una regione oppure chiudi un pannello a scomparsa e riaprilo. Le modifiche dovrebbero essere ancora presenti.

## Perché un cursore modifica entrambi i layout

Entrambi i contenitori leggono lo stesso valore di Data per il loro attributo di arrotondamento. Questo è un binding: invece di assegnare il raggio una volta sola, indichi al contenitore dove leggerlo. Quando il cursore modifica quel valore, si aggiornano entrambi i contenitori.

Lo sfondo arrotondato e il popup hanno funzioni diverse. Lo sfondo resta entro la forma del pannello. Il calendario e il popup delle opzioni possono comparire sopra di esso, così il bordo arrotondato non taglia le opzioni.

## Il tuo prossimo esperimento

Prova i temi Blueprint e Pillow da Settings. La presentazione cambia, ma il layout e i valori che hai inserito restano gli stessi. Poi vai a **Drawers** per scoprire come un pannello può togliersi di mezzo senza eliminare il tuo lavoro.

**Dati di esempio:** `03-rounded_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell'interfaccia inizializzano lo stato dell'interfaccia utente; i binding gestiscono le modifiche successive.
