# Mappa ad albero

Mostra il budget di un’azienda, reparto > team > voce di costo, come rettangoli annidati.

## Prova

Seleziona un elemento padre nel selettore. La griglia mostra i suoi figli. Modifica un **Importo** di una voce di costo: cambiano il suo rettangolo e quello di ogni elemento padre sopra di esso.

Svuota un importo: la voce di costo viene esclusa. Anche un team con tutte le voci vuote viene escluso.

Seleziona **Engineering** e inserisci un importo nella riga di un team. Nell’area del grafico compare un errore che indica il nome del team: il valore di un elemento padre è la somma dei valori dei suoi figli, quindi un elemento padre non può avere la misura. Svuota la cella e il grafico torna a essere visualizzato.

Fai clic su un rettangolo per approfondire. La traccia di navigazione in basso ti permette di tornare indietro.

## Leggi le dichiarazioni

- `rowMode='attributes'` è obbligatorio. Ogni nodo contiene `name` e `amount` come attributi. `rowMode='values'` mostra un errore.
- Un nodo il cui valore è un Bag è un elemento padre e i suoi nodi annidati sono i suoi figli, a qualsiasi profondità. Ogni altro nodo è una foglia.
- `measure='amount'` indica l’unica misura. Solo le foglie la contengono. Una foglia con valore negativo mostra un errore.
- I nodi di livello superiore assumono ciascuno un colore, ereditato dai loro discendenti.
- Il grafico legge l’intero Bag annidato. Una modifica a qualsiasi livello lo ridisegna.
- Solo il motore ECharts disegna una mappa ad albero.

## Cosa insegna

Una gerarchia è un unico Bag annidato. Il grafico somma i rami. La griglia modifica un ramo alla volta, quindi ogni ramo ha la propria griglia e il selettore ne mostra una.
