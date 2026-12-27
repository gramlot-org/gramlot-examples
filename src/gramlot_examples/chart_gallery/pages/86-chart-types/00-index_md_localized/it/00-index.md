# Grafici · Valori e tipi di grafico

> **Cosa imparerai** — Mostrare un singolo valore o una forma di dati diversa dalle righe con un elemento grafico dotato di parametri propri.

## Inizia da qui

- **Indicatori:** un singolo valore su un quadrante con lancetta, un anello di avanzamento o un arco semicircolare. Modifica il valore, l’intervallo, le soglie, la maschera e la presentazione, e osserva come gli stessi Data alimentano ogni indicatore.
- **Imbuto:** le fasi di una pipeline rappresentate da un’unica misura, nell’ordine delle righe.
- **Radar:** un poligono per riga e un asse per misura.
- **Coordinate parallele:** una polilinea per riga e un asse verticale per misura.
- **Mappa di calore:** due categorie e una misura rappresentata dal colore delle celle.
- **Sankey:** collegamenti da una colonna di origine a una colonna di destinazione, con rilevamento dei cicli.
- **Candele:** una candela per riga, ricavata da apertura, massimo, minimo e chiusura.
- **Box plot:** un riquadro per riga, ricavato da minimo, q1, mediana, q3 e massimo.
- **Mappa ad albero:** un Bag annidato di reparto, team e voce di costo, rappresentato da rettangoli annidati, con possibilità di esplorare i livelli.
- **Sunburst:** lo stesso Bag annidato, rappresentato da anelli concentrici.
- **Quando non è possibile disegnare un grafico:** rimuovi una colonna necessaria al grafico e leggi l’avviso che la sostituisce, con «Altre informazioni».

Le nove pagine dei grafici usano un elemento per ogni tipo di grafico, come `chartFunnel` o `chartCandlestick` (motore ECharts). Ogni elemento è `chartView` con un `chartType` fisso; i suoi attributi sono le colonne lette dal tipo e il Builder rifiuta quelle mancanti. Ogni pagina affianca al grafico una griglia modificabile basata sullo stesso Data Bag, così la modifica di una cella aggiorna il grafico. La mappa ad albero e il sunburst leggono un Bag annidato con `rowMode='attributes'`.

## In cosa si differenziano gli indicatori dagli elementi grafici

Gli elementi grafici, `chartView` e `chartPane`, disegnano le righe di uno store. L’indicatore disegna i Data a cui puntano: il valore del nodo è il valore, indicato da un puntatore Data come `^.cpu.load` o `^.cpu.load?percent`. Non scrive nulla.

Questa famiglia è sperimentale. Tutto ciò che trovi qui è nella raccolta `charts` del core, che il server mette a disposizione di ogni pagina.
