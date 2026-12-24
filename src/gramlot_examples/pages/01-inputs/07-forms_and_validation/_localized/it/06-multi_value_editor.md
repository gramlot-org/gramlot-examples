# Modifica un contatore con multiValueEditor

Cambia **Titolo** in *Miglia percorse*, imposta **Conteggio** su *5* e rinomina il pulsante *Aggiungi un miglio*.
Premilo una volta. Sia l’anteprima sia l’editor mostrano *6*. Attiva **Disabilitato** per impedire un altro incremento.

## Aggiungi una proprietà

1. In **Attributi del pulsante**, rimuovi **Disabilitato** con **×**. Ora puoi premere di nuovo il pulsante.
2. Apri **Nome proprietà**, scegli `disabled` tra i suggerimenti e premi **+**. La casella di controllo ricompare perché la descrizione del campo dichiara ancora un Boolean.
3. In **Valori del contatore**, inserisci `goal` come nuovo nome della proprietà, scegli **Number** e premi **+**. Inserisci *20* nella nuova riga. Apri l’Inspector per trovare `counter.score.goal` in Data. L’anteprima mostra solo i campi che legge, quindi aggiungere un obiettivo non modifica il conteggio.

## Segui una modifica

I due editor usano parti diverse dello stesso Data Bag.

| Editor | Dove si trovano i campi | Binding nell’anteprima |
| --- | --- | --- |
| Attributi del pulsante | Attributi del nodo `.props` | `^.props?variant` |
| Valori del contatore | Figli del Bag `.score` | `^.score.count` |

Con `rowMode="attributes"`, il pulsante legge didascalia, variante e stato disabilitato da un unico nodo.
Con `rowMode="values"`, il contatore legge un valore testuale, un numero intero e un colore da tre nodi figlio.
Il pulsante scrive nello stesso `.score.count` mostrato dal secondo editor.

Ogni `fields` Bag descrive come modificare i dati. Le etichette dei nodi corrispondono ai nomi delle proprietà.
L’attributo `label` fornisce la didascalia visibile, `dtype` identifica il tipo di valore e
`widget` seleziona un controllo specifico. La variante usa un `filteringSelect` con quattro opzioni.
L’accento usa un `colorpicker`. Cambialo per ricolorare la striscia accanto al conteggio.
