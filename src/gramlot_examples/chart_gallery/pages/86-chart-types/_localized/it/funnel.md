# Imbuto

Mostra le fasi di una pipeline di vendita sotto forma di imbuto.

## Provalo

Modifica un numero nella colonna **Affari**: fai doppio clic sulla cella, digita il valore e premi Invio. L’imbuto si ridisegna con la nuova larghezza. Svuota una cella: la relativa fase scompare dall’imbuto; non viene mai visualizzata come zero. Digita `0` per visualizzare uno zero.

Le fasi mantengono l’ordine delle righe. Il grafico non le riordina.

## Leggi le dichiarazioni

- `frameGrid(storepath='.rows', rowMode='values')` e `chartFunnel(storepath='.rows', rowMode='values')` leggono lo stesso Data Bag. La modifica di una cella aggiorna quel Bag e ridisegna entrambi.
- `chartFunnel` usa `captionField` come nome della fase e una misura: `measure='deals'` le assegna un nome.
- `seriesOptions='^.options'` contiene la didascalia della misura (`Deals`) visualizzata nel tooltip.
- Un valore negativo è un errore mostrato nell’area del grafico.
- Solo il motore ECharts disegna un imbuto.

## Cosa insegna

Un tipo di grafico cambia il modo in cui vengono visualizzate le stesse righe. I dati, la griglia e i binding restano invariati.
