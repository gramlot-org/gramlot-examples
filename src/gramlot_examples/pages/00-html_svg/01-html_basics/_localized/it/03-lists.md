# Figli e stili

> **Cosa imparerai**
>
> Creare un contenitore con dei figli, generare un elenco con un ciclo e
> applicare stili al risultato tramite attributi separati.

## Un contenitore e i suoi figli

`section = root.section(...)` crea un contenitore. Chiamando `section.h2(...)`
aggiungi la sua intestazione; `section.ul()` aggiunge il suo elenco. Il valore
`items` restituito ti permette di aggiungere figli all'interno dell'elenco.

In Inspector, apri Source: l'intestazione e l'elenco appartengono alla sezione;
i tre elementi dell'elenco appartengono all'elenco.

## Una dichiarazione, tre elementi

Il ciclo chiama `items.li(name)` una volta per ogni nome. Aggiungi un altro nome e ricarica:
otterrai un altro elemento nell'elenco senza dover aggiungere un'altra dichiarazione.

Il ciclo crea Source quando viene creata la pagina. Non osserva le modifiche successive a Data,
come fanno i binding della lezione precedente.

## Stili come attributi

Sulla sezione, `padding` aggiunge spazio interno, `border_radius` arrotonda gli
angoli e `background` dà al gruppo una superficie visibile. Sull'intestazione,
`color` modifica solo il titolo. Gramlot traduce questi attributi in CSS.

Prova a cambiare il colore dell'intestazione da `steelblue` a `seagreen`. Ricarica e
verifica che l'elenco mantenga il proprio colore del testo.

## Confronta l'esempio e il codice affiancati

Trascina fuori dalla barra l'etichetta della scheda Esempio, Spiegazione o Codice per aprire il relativo pannello in una finestra mobile. Sposta la finestra dalla barra del titolo
e ridimensionala da un angolo per disporre l'esempio accanto a queste istruzioni
o al relativo codice.

Chiudi la finestra mobile con **×** per riportare lo stesso pannello nella sua scheda.
Scollegare e riagganciare il pannello mantiene lo stato dell'esempio in esecuzione.
