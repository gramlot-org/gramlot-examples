# Sankey

Mostra un budget mensile come flussi tra nodi.

## Provalo

Modifica un **Amount**. Il collegamento si allarga o si restringe. Rinomina un valore **To**: il nodo viene rinominato o ne compare uno nuovo.

Crea un ciclo, per esempio imposta **To** della riga `Savings` → `Pension` su `Salary`. Nell’area del grafico compare un errore che indica il ciclo. Annulla la modifica e il grafico ricompare.

Svuota un importo: il collegamento viene omesso, non viene mai disegnato come zero.

## Leggi le dichiarazioni

- `captionField='source'` è l’origine di un collegamento e `secondCaptionField='target'` la sua destinazione. L’unica misura, `amount`, ne determina la larghezza.
- I nodi sono i nomi distinti presenti in entrambe le colonne. Non vengono dichiarati altrove.
- Un diagramma Sankey non può rappresentare un ciclo. Il grafico lo segnala invece di rimanere vuoto.
- Anche un importo negativo è un errore.
- Solo il motore ECharts disegna un diagramma Sankey.

## Cosa insegna

Un grafico può essere costruito a partire da righe che descrivono relazioni. La griglia consente di modificare le relazioni e il grafico ricava i nodi.
