# Regioni e separatori

**Prova:** ridimensiona Filters e Details mentre modifichi il cliente. L'area centrale occupa lo spazio rimanente e il riepilogo mostra i Data accettati.

Immagina una schermata cliente: filtri a sinistra, un modulo al centro e un riepilogo a destra. Vuoi permettere alle persone di dare più spazio al modulo senza dover chiudere ciò che stanno facendo. È qui che un **borderContainer** ti aiuta a creare il layout.

Una *region* è semplicemente una delle sue aree: top, bottom, left, right o center. L'area centrale occupa lo spazio rimanente. Non devi calcolarne la larghezza.

## Prova

Inizia trascinando la linea sottile accanto ai filtri. Questa linea è un **splitter**. Man mano che i filtri diventano più larghi, il modulo si restringe. Rilasciala nella posizione che preferisci: hai modificato il layout, non il modulo.

Ora inserisci un nome cliente di almeno due caratteri e poi esci dal campo. Guarda il riepilogo. Mostra il nuovo nome perché entrambe le aree usano lo stesso valore memorizzato. In Gramlot, questi valori condivisi si chiamano **Data**.

Per notare la differenza, inserisci una sola lettera. Il campo segnala che il nome è troppo corto, mentre il riepilogo mantiene l'ultimo nome accettato. Ridimensiona di nuovo il pannello: anche la modifica incompleta e non valida resta nel campo. Spostare un separatore non ricrea l'editor.

## Come lo realizzeresti

Per prima cosa, crea un borderContainer. Aggiungi un contentPane per ogni area di cui hai bisogno. Per un pannello a sinistra, imposta region su left, scegli una larghezza iniziale e abilita splitter. Aggiungi un altro pannello con region impostato su center per il modulo principale. Ecco il layout: non serve alcuna formula per ridimensionare l'area centrale.

Le dimensioni minime e massime mantengono utile un pannello anche se qualcuno lo trascina troppo. Chi usa la tastiera può portare il focus su uno splitter e spostarlo con i tasti freccia.

## Un'idea da ricordare

Un contenitore organizza lo spazio; i campi continuano a mantenere il proprio stato di modifica. Usa **Code** per trovare le dichiarazioni delle region, poi torna all'esempio e prova una larghezza diversa. In seguito, **Bordi annidati** mostra come un'area possa contenere a sua volta un layout.

**Dati di esempio:** `01-border_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell'interfaccia inizializzano lo stato dell'interfaccia utente; i binding gestiscono le modifiche successive.
