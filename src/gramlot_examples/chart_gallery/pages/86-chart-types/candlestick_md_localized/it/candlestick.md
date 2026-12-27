# Grafico a candele

Segui l’andamento di un titolo per venti giorni di negoziazione.

## Provalo

Modifica un prezzo nella griglia. La candela di quel giorno si sposta.

Svuota una cella: il giorno scompare dal grafico. Un prezzo vuoto non è un prezzo pari a zero e non viene mai disegnato.

## Leggi le dichiarazioni

- Ogni riga corrisponde a una candela. `captionField='day'` è la categoria sull’asse orizzontale, nell’ordine delle righe.
- `chartCandlestick` richiede un attributo per ogni misura: `open`, `high`, `low` e `close`. Sono tutti obbligatori: Builder rifiuta l’elemento se ne manca uno.
- `upColor` e `downColor` in `seriesOptions` della prima misura impostano i colori delle candele. Se non li specifichi, ECharts usa i propri.
- La griglia e il grafico leggono lo stesso `.rows` Bag, quindi una modifica si riflette in entrambi.
- Solo il motore ECharts disegna un grafico a candele.

## Cosa impari

Ogni attributo indica la colonna di una misura. Il tipo di grafico non considera i nomi delle colonne.
