# Bordi annidati e layout

**Prova:** ridimensiona una regione esterna, poi una regione all’interno dell’editor. Ogni borderContainer gestisce il proprio layout in modo indipendente.

Un’intera applicazione e uno dei suoi editor raramente hanno bisogno dello stesso layout. L’applicazione può aver bisogno di navigazione e intestazione; l’editor può aver bisogno dei propri strumenti e della propria area di output. Puoi assegnare a ciascuno il proprio **borderContainer**, posizionando il container dell’editor al centro di quello dell’applicazione.

Immagina stanze all’interno di una casa: cambiare la disposizione di una stanza non richiede di ricostruire la casa.

## Prova

Trova i campi del cliente e delle note e inserisci qualcosa che riconoscerai. Ora cambia **Design esterno** da Titolo a Barra laterale. Guarda gli angoli: Titolo dà all’intestazione tutta la larghezza, mentre Barra laterale permette alla regione laterale di estendersi per tutta l’altezza. Il testo rimane nell’editor.

Poi trascina il separatore sopra l’area di output interna. Cambia solo quel layout interno. L’intestazione e la navigazione esterne continuano a far parte del container esterno.

Chiudi **Lato** usando la sua piccola maniglia, poi riaprilo. Questo particolare pannello a scomparsa ha una larghezza fissa: puoi aprirlo e chiuderlo, ma non è un separatore ridimensionabile. Un pannello a scomparsa e un separatore sono due scelte indipendenti.

## Come si combinano gli elementi

Ogni container dispone i propri figli diretti. Un figlio può essere un contentPane ordinario che contiene campi, oppure un altro borderContainer che contiene altre regioni. Il container interno deve conoscere solo i propri figli.

Il selettore del design scrive un valore Data condiviso. Il container esterno legge quel valore tramite un **binding**, una connessione che aggiorna un attributo quando cambia il relativo Data. Cambiare il design riordina la schermata esistente: non crea un nuovo modulo cliente.

## Quando è utile

Usa l’annidamento quando una sezione ha bisogno di proprie regole di layout. Evita di aggiungere un altro container solo per inserire spaziatura: basta il padding. La prossima lezione combina layout annidati, bordi arrotondati e popup.

**Dati di esempio:** `02-nested_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia utente; i binding gestiscono le modifiche successive.
