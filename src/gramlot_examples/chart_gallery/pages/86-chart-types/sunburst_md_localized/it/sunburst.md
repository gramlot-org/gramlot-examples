# Sunburst

Mostra il budget di un’azienda, reparto > team > voce di costo, come anelli concentrici.

## Prova

Scegli un nodo padre nel selettore. La griglia mostra i figli di quel nodo. Modifica un **Amount** di una voce di costo: cambiano il suo arco e quelli di tutti i nodi genitori sopra di essa.

Svuota un importo: la voce di costo viene esclusa. Anche un team con tutte le voci vuote viene escluso.

Scegli **Engineering** e inserisci un importo nella riga di un team. Nell’area del grafico compare un errore che indica il nome del team: il valore di un nodo padre è la somma dei valori dei suoi figli, quindi un nodo padre non può avere la misura. Svuota la cella e il grafico torna a essere visualizzato.

Fai clic su un arco per ingrandirlo. Fai clic al centro per tornare indietro.

## Leggi le dichiarazioni

- `rowMode='attributes'` è obbligatorio. Ogni nodo ha `name` e `amount` come attributi. `rowMode='values'` mostra un errore.
- Un nodo il cui valore è un Bag è un nodo padre e i nodi annidati al suo interno sono i suoi figli, a qualsiasi profondità. Ogni altro nodo è una foglia.
- `measure='amount'` indica l’unica misura. Solo le foglie la contengono. Una foglia con valore negativo mostra un errore.
- Ai nodi di primo livello viene assegnato un colore ciascuno, ereditato dai discendenti. Il primo anello corrisponde al livello superiore, mentre al centro si trova la radice.
- Il grafico legge l’intero Bag annidato. Una modifica a qualsiasi profondità lo ridisegna.
- Solo il motore ECharts disegna un sunburst.

## Cosa insegna

Lo stesso Bag annidato disegna una treemap o un sunburst: cambia solo l’elemento, `chartTreemap` o `chartSunburst`. La gerarchia appartiene ai dati, non al grafico.
