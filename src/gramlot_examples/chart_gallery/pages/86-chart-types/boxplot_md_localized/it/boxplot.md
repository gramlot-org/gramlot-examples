# Boxplot

Confronta la distribuzione dei punteggi di cinque squadre.

## Provalo

Modifica una statistica nella griglia. Il box della squadra corrispondente cambia.

Fai in modo che una riga diminuisca, per esempio impostando Q1 sopra la mediana: il grafico mostra un errore che indica il nome della squadra.

Svuota una cella: la squadra scompare dal grafico.

## Leggi le dichiarazioni

- Ogni riga corrisponde a un box. `captionField='group'` è la categoria sull’asse orizzontale.
- `chartBoxplot` accetta un attributo per ogni statistica: `min`, `q1`, `median`, `q3` e `max`. Qui indicano le colonne `minimum`, `q1`, `median`, `q3` e `maximum`. Sono tutte e cinque obbligatorie.
- Il grafico non calcola le statistiche. I dati grezzi non sono accettati: chi ospita il grafico fornisce i cinque valori per ogni box.
- La griglia e il grafico leggono lo stesso `.rows` Bag, quindi una modifica si riflette su entrambi.
- Solo il motore ECharts disegna un boxplot.

## Cosa insegna

Un boxplot viene disegnato a partire da valori riassuntivi. Il calcolo di questi valori a partire dai campioni grezzi va eseguito a monte del grafico.
